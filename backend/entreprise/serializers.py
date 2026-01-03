

from adminnistrateur.models import Entreprise, OffreEtudiant, OffreStage, Stage
from rest_framework import serializers

class EntrpriseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Entreprise
        fields = '__all__'


class OffreStageSerializer(serializers.ModelSerializer):
    candidateur = serializers.SerializerMethodField()

    class Meta:
        model = OffreStage
        fields = '__all__'

    def get_fields(self):
        fields = super().get_fields()
        request = self.context.get('request')

        if request and request.method == 'GET':
            allowed_fields = [
                'id',
                'sujet_Stage',
                'confirmation_stage',
                'niveauDemande',
                'candidateur',
                'duree'
            ]
            return {key: fields[key] for key in allowed_fields}

        return fields

    def get_candidateur(self, obj):
        return OffreEtudiant.objects.filter(offre=obj).count()





class OffreStageEtudiantSerializer(serializers.ModelSerializer):
    nom = serializers.SerializerMethodField()
    cv=serializers.SerializerMethodField()
    email=serializers.CharField(source='etudiant.etudiant.email')
    idEtd=serializers.CharField(source='etudiant.etudiant.id')
    class Meta:
        model = OffreEtudiant
        fields = ['id', 'nom', 'email' ,'cv', 'idEtd']

    def get_nom(self, obj):
            if obj.etudiant:
                return f"{obj.etudiant.etudiant.nom} {obj.etudiant.etudiant.prenom}"
            return None
    def get_cv(self, obj):
            """Retourne l'URL complète du CV"""
            if obj.etudiant.etudiant.cv:
                request = self.context.get('request')
                if request is not None:
                    return request.build_absolute_uri(obj.etudiant.etudiant.cv.url)
                # Fallback pour les cas où il n'y a pas de request
                return f"http://127.0.0.1:8000{obj.etudiant.etudiant.cv.url}"
            return None
    


class StagaireSerializer(serializers.ModelSerializer):
    name=serializers.SerializerMethodField()
    titreOffre=serializers.CharField(source='offre.titre')
    matricule=serializers.CharField(source='etudiant.matricule')
    periode=serializers.CharField(source='offre.duree')
    class Meta:
        model = Stage
        fields=['id','name' , 'periode' , 'matricule' , 'titreOffre' , 'noteEntreprise' , 'statut']

    def get_name(self, obj):
        if obj.etudiant:
            return f"{obj.etudiant.nom} {obj.etudiant.prenom}"
        return None
    
    # def get_titreOffre(self, obj):
    #     if obj.offre:
    #         return f"{obj.offre.titre} {obj.etudiant.prenom}"
    #     return None