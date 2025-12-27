from rest_framework import serializers
from .models import Etudiant, Entreprise, Administrateur, OffreStage, Stage, ConventionStage, AttestationStage , OffreEtudiant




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

class EntrepriseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Entreprise
        fields = '__all__'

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


class StageSerializerDetails(serializers.ModelSerializer):
    etudiant = serializers.CharField(source='etudiant.nom', read_only=True)
    entreprise = serializers.CharField(source='offre.entreprise.raisonSociale', read_only=True)
    periode = serializers.CharField(source='offre.duree', read_only=True)
    has_convention = serializers.SerializerMethodField()
    has_attestation = serializers.SerializerMethodField()

    class Meta:
        model = Stage
        fields = [
            'etudiant', 'entreprise', 'statut', 'periode',
            'noteEntreprise', 'noteJury', 'noteFinale',
            'has_convention', 'has_attestation'
        ]

    def get_has_convention(self, obj):
        # True si la convention existe et est signée
        return hasattr(obj, 'convention') and obj.convention.estSignee

    def get_has_attestation(self, obj):
        # True si l'attestation existe
        return hasattr(obj, 'attestation') and obj.attestation.fichier

class ConventionStageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ConventionStage
        fields = '__all__'

class AttestationStageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AttestationStage
        fields = '__all__'
