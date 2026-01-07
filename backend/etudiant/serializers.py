from adminnistrateur.models import  AttestationStage, ConventionStage, Etudiant, EtudiantData, EtudiantExperience, OffreEtudiant, OffreStage, Stage
from rest_framework import serializers

class OffreStageserializer(serializers.ModelSerializer):
    entreprise=serializers.CharField(source='entreprise.raisonSociale')
    class Meta:
        model = OffreStage
        fields = [ 'id','entreprise' , 'sujet_Stage', 'description' , 'duree' , 'technologie', 'niveauDemande']
        



# class StageSerializer(serializers.ModelSerializer):
#     entrepriseName=serializers.CharField(source='offre.entreprise.raisonSociale')
#     titreOffre=serializers.CharField(source='offre.titre')
#     periode=serializers.CharField(source='offre.duree')
#     class Meta:
#         model = Stage
#         fields=['id' , 'periode' ,'entrepriseName', 'titreOffre' , 'noteEntreprise' , 'statut']

class StageSerializer(serializers.ModelSerializer):
    entrepriseName = serializers.CharField(source='offre.entreprise.raisonSociale', read_only=True)
    periode = serializers.CharField(source='offre.duree', read_only=True)
    titreOffre=serializers.CharField(source='offre.titre', read_only=True)
    has_convention = serializers.SerializerMethodField()
    has_attestation = serializers.SerializerMethodField()
    class Meta:
        model = Stage
        fields = ['id',
             'entrepriseName', 'titreOffre', 'statut', 'periode',
            'noteEntreprise', 'noteJury', 'noteFinale',
            'has_convention', 'has_attestation'
]
   
    
    def get_has_convention(self, obj):
        # True si la convention existe et est signée
        return hasattr(obj, 'convention') and obj.convention.id

    def get_has_attestation(self, obj):
        # True si l'attestation existe
        return hasattr(obj, 'attestation') and obj.attestation.id


class EtudiantSerializer(serializers.ModelSerializer):
        class Meta:
            model = Etudiant
            fields='__all__'



# class EtudiantSerializerDetail(serializers.ModelSerializer):
#     cv = serializers.SerializerMethodField()

#     class Meta:
#         model = Etudiant
#         fields = ['id', 'nom', 'prenom', 'email', 'niveau', 'competences', 'cv']

#     def get_cv(self, obj):
#         if obj.cv:  # Vérifie si le champ cv existe
#             request = self.context.get('request')  # Récupère la requête HTTP du serializer
#             if request:
#                 # Retourne l'URL complète (ex: http://localhost:8000/media/cv.pdf)
#                 return request.build_absolute_uri(obj.cv.url)
#             # Si pas de request dans le contexte, retourne l'URL relative
#             return f"http://127.0.0.1:8000{obj.cv.url}"
#         return None


class EtudiantSerializerDetail(serializers.ModelSerializer):
    # has_stage = serializers.SerializerMethodField()
    # nom_complet=serializers.SerializerMethodField()
    # matricule=serializers.CharField(source='etudiant.matricule')
    experiences = serializers.SerializerMethodField()
    photo = serializers.SerializerMethodField()
    has_stage = serializers.SerializerMethodField()
    idEtdData = serializers.SerializerMethodField()
    cv= serializers.SerializerMethodField()

    class Meta:
        model = Etudiant
        fields = '__all__'
    def get_idEtdData(self, obj):
        # Récupère le dernier EtudiantData pour cet étudiant
        derniere_donnee = EtudiantData.objects.filter(etudiant=obj).order_by('-annee', '-id').first()
        if derniere_donnee:
            return derniere_donnee.id
        return None
    
    def get_has_stage(self, obj):
    # Récupère le dernier EtudiantData pour cet étudiant
        derniere_donnee = EtudiantData.objects.filter(etudiant=obj).order_by('-annee', '-id').first()
        if not derniere_donnee:
            return False
        # Vérifie s'il y a un stage pour ce EtudiantData
        return Stage.objects.filter(etudiant=derniere_donnee).exists()

    def get_photo(self, obj):
        if obj.photo:  # Vérifie si le champ photo existe
            request = self.context.get('request')  # Récupère la requête HTTP du serializer
            if request:
                # Retourne l'URL complète (ex: http://localhost:8000/media/photos_etudiants/photo.jpg)
                return request.build_absolute_uri(obj.photo.url)
            # Si pas de request dans le contexte, retourne l'URL relative
            return f"http://localhost:8000{obj.photo.url}"
    def get_cv(self, obj):
        if obj.cv:  # Vérifie si le champ photo existe
            request = self.context.get('request')  # Récupère la requête HTTP du serializer
            if request:
                # Retourne l'URL complète (ex: http://localhost:8000/media/photos_etudiants/photo.jpg)
                return request.build_absolute_uri(obj.photo.url)
            # Si pas de request dans le contexte, retourne l'URL relative
            return f"http://localhost:8000{obj.cv.url}"
       
    def get_experiences(self, obj):
        experiences = EtudiantExperience.objects.filter(etudiant=obj)
        return [
            {
                'titre': exp.titre,
                'description': exp.description,
                'date_debut': exp.date_debut,
                'date_fin': exp.date_fin,
                'current': exp.current
            }
            for exp in experiences
        ]
    # def get_has_stage(self, obj):
    #     # Vérifie si un stage existe pour cet étudiant
    #     return Stage.objects.filter(etudiant=obj.id).exists()
    # def get_nom_complet(self , obj):
    #     return f"{obj.etudiant.nom}  {obj.etudiant.prenom}"


class EtudiantSerializerPartage(serializers.ModelSerializer):
    # has_stage = serializers.SerializerMethodField()
    # nom_complet=serializers.SerializerMethodField()
    # matricule=serializers.CharField(source='etudiant.matricule')
    experiences = serializers.SerializerMethodField()
    photo = serializers.SerializerMethodField()

    class Meta:
        model = Etudiant
        fields = ['id', 'nom', 'cv', 'photo', 'prenom', 'email' , 'experiences' , 'competences' , 'description_generale']
    def get_photo(self, obj):
        if obj.photo:  # Vérifie si le champ photo existe
            request = self.context.get('request')  # Récupère la requête HTTP du serializer
            if request:
                # Retourne l'URL complète (ex: http://localhost:8000/media/photos_etudiants/photo.jpg)
                return request.build_absolute_uri(obj.photo.url)
            # Si pas de request dans le contexte, retourne l'URL relative
            return f"http://localhost:8000{obj.photo.url}"
        return None
    def get_experiences(self, obj):
        experiences = EtudiantExperience.objects.filter(etudiant=obj)
        return [
            {
                'titre': exp.titre,
                'description': exp.description,
                'date_debut': exp.date_debut,
                'date_fin': exp.date_fin,
                'current': exp.current
            }
            for exp in experiences
        ]



class AttestationSerializer(serializers.ModelSerializer):
    class Meta:
        model=AttestationStage
        fields='__all__'


class ConventionStageSerializer(serializers.ModelSerializer):
    class Meta:
        model=ConventionStage
        fields='__all__'


class OffreEtudiantSerializer(serializers.ModelSerializer):
    class Meta:
        model=OffreEtudiant
        fields='__all__'

        

