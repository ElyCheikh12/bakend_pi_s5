from rest_framework import serializers
from .models import Enseignant, Etudiant, Entreprise, Administrateur, EtudiantData, OffreStage, Stage, ConventionStage, AttestationStage , OffreEtudiant




from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        # Ajouter des champs personnalisés
        token['user_type'] = user.user_type  # supposons que ton User model a un champ user_type
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        # Ajouter user_type dans la réponse
        data['user_type'] = self.user.user_type
        return data


# -----------------------
# Serializers utilisateurs
# -----------------------
class EtudiantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Etudiant
        fields = '__all__'


# serializers.py


class EtudiantSerializerDetail(serializers.ModelSerializer):
    cv_url = serializers.SerializerMethodField()
    stage_status = serializers.SerializerMethodField()
    competences = serializers.JSONField(default=list)
    
    class Meta:
        model = Etudiant
        fields = [
            'id', 'nom', 'prenom', 'email', 
            'matricule', 'niveau', 'competences',
            'cv_url', 'stage_status'
        ]
        extra_kwargs = {
            'user': {'write_only': True}  # Cache l'ID user dans la réponse
        }
    
    
    def get_cv_url(self, obj):
        """Retourne l'URL complète du CV"""
        if obj.cv:
            request = self.context.get('request')
            if request is not None:
                return request.build_absolute_uri(obj.cv.url)
            # Fallback pour les cas où il n'y a pas de request
            return f"http://127.0.0.1:8000{obj.cv.url}"
        return None
    
    def get_stage_status(self, obj):
        """Détermine si l'étudiant est actuellement en stage"""
        from .models import Stage
        has_current_stage = Stage.objects.filter(
            etudiant=obj,
            statut='En cours'
        ).exists()
        return 'En stage' if has_current_stage else 'Pas de stage'


class EntrepriseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Entreprise
        exclude = ['user']

class EntrepriseSerializerDetail(serializers.ModelSerializer):
    class Meta:
        model = Entreprise
        fields = ['id' , 'Entreprise_d_accueil']

class AdministrateurSerializer(serializers.ModelSerializer):
    class Meta:
        model = Administrateur
        fields = '__all__'

# -----------------------
# Serializers stages
# -----------------------
class OffreStageSerializer(serializers.ModelSerializer):
    class Meta:
        model = OffreStage
        fields = '__all__'

class OffreStageSerializerDetail(serializers.ModelSerializer):
    entreprise=serializers.CharField(source='entreprise.Entreprise_d_accueil')
    class Meta:
        model = OffreStage
        fields = ['id','sujet_Stage' , 'remunerer', 'domaine','duree','status','technologie','niveauDemande','entreprise']
        
class OffreStageEtudiantSerialize(serializers.ModelSerializer):
    etudiant = serializers.PrimaryKeyRelatedField(queryset=Etudiant.objects.all())
    offre = serializers.PrimaryKeyRelatedField(queryset=OffreStage.objects.all())
    class Meta:
        model = OffreEtudiant
        fields = '__all__'

class OffreStageEtudiantSerializer(serializers.ModelSerializer):
    etudiant = serializers.SerializerMethodField()
    cv=serializers.SerializerMethodField()

    class Meta:
        model = OffreEtudiant
        fields = ['etudiant', 'cv']

    def get_etudiant(self, obj):
        if obj.etudiant:
            return f"{obj.etudiant.nom} {obj.etudiant.prenom}"
        return None
    def get_cv(self, obj):
        if obj.etudiant and obj.etudiant.cv:
            request = self.context.get('request')
            cv_url = obj.etudiant.cv.url
            return request.build_absolute_uri(cv_url)
        return None
    
class StageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stage
        fields = '__all__'
    
    def validate(self, data):
        """
        Validation logique :
        - Si offre == null → entreprise_nom est obligatoire
        - Si offre != null → entreprise_nom est facultatif (peut être déduit de l'offre)
        """
        offre = data.get('offre')
        entreprise_nom = data.get('entreprise_nom')
        
        # Si l'instance existe déjà, utiliser les valeurs existantes si non fournies
        if self.instance:
            offre = offre if 'offre' in data else self.instance.offre
            entreprise_nom = entreprise_nom if 'entreprise_nom' in data else self.instance.entreprise_nom
        
        # Si pas d'offre, entreprise_nom est obligatoire
        if not offre and not entreprise_nom:
            raise serializers.ValidationError({
                'entreprise_nom': 'Le nom de l\'entreprise est obligatoire lorsque aucune offre n\'est associée.'
            })
        
        return data


class StageSerializerDetails(serializers.ModelSerializer):
    etudiant = serializers.SerializerMethodField()
    has_convention = serializers.SerializerMethodField()
    has_attestation = serializers.SerializerMethodField()
    matricule=serializers.CharField(source='etudiant.etudiant.matricule', read_only=True)
    entreprise=serializers.CharField(source='entreprise_nom', read_only=True)
    idProgramme=serializers.CharField(source='etudiant.idProgramme', read_only=True)
    niveau=serializers.CharField(source='etudiant.niveau', read_only=True)
    attestation_url=serializers.SerializerMethodField()
    convention_url=serializers.SerializerMethodField()
    enseignant=serializers.CharField(source='enseignant.nom', read_only=True)
    idEtdData=serializers.CharField(source='etudiant.id', read_only=True)
    annee=serializers.CharField(source='etudiant.annee', read_only=True)
    
    class Meta:
        model = Stage
        fields = ['id', 'matricule', 'entreprise', 'idProgramme',  'niveau', 'idEtdData' , 'annee',
            'etudiant',  'statut',
            'noteEntreprise', 'noteJury', 'noteFinale', 'remunerer',
            'has_convention', 'has_attestation' ,  'attestation_url' , 'convention_url' ,'sujet_stage','enseignant','contact_entrprise','nom_responsable_entrprise'
        ]

    def get_etudiant(self , obj) :
         
         return f"{obj.etudiant.etudiant.nom}  {obj.etudiant.etudiant.prenom}"
    
    def get_has_convention(self, obj):
        # True si la convention existe et est signée
        return hasattr(obj, 'convention') and obj.convention.id
    
    def get_attestation_url(self, obj):
            atts = AttestationStage.objects.filter(stage=obj.id).first()
            if atts:
                return f"http://127.0.0.1:8000{atts.fichier.url}"
            return None

    def get_convention_url(self, obj):
        conv = ConventionStage.objects.filter(stage=obj.id).first()
        if conv:
            return f"http://127.0.0.1:8000{conv.fichier.url}"
        return None


    def get_has_attestation(self, obj):
        # True si l'attestation existe
        return hasattr(obj, 'attestation') and obj.attestation.id

class ConventionStageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ConventionStage
        fields = '__all__'

class AttestationStageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AttestationStage
        fields = '__all__'

class EtudiantDataSerializer(serializers.ModelSerializer):
    matricule=serializers.CharField(source='etudiant.matricule')
    has_stage=serializers.SerializerMethodField()
    share_token=serializers.CharField(source='etudiant.share_token')
    stage_id=serializers.SerializerMethodField()
    class Meta:
        model = EtudiantData
        fields = ['id', 'stage_id', 'matricule' , 'idProgramme', 'share_token' , 'niveau' , 'has_stage']

    def get_has_stage(self, obj):
        # Vérifie si un stage existe pour cet étudiant
        return Stage.objects.filter(etudiant=obj.id).exists()
    def get_stage_id(self, obj):
        # Vérifie si un stage existe pour cet étudiant
         stage=Stage.objects.filter(etudiant=obj.id).first()
         if stage:
             return  stage.id
         return None
    



class TeacherSerializer(serializers.ModelSerializer):
    class Meta:
        model = Enseignant
        fields = '__all__'