

from adminnistrateur.models import Entreprise, OffreEtudiant, OffreStage, Stage
from rest_framework import serializers

class EntrpriseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Entreprise
        fields = '__all__'

class OffreStageSerializer(serializers.ModelSerializer):
    class Meta:
        model = OffreStage
        fields = '__all__'


class OffreStageEtudiantSerializer(serializers.ModelSerializer):
    nom = serializers.SerializerMethodField()
    cv=serializers.SerializerMethodField()
    email=serializers.CharField(source='etudiant.email')
    class Meta:
        model = OffreEtudiant
        fields = ['id', 'nom', 'email' ,'cv']

    def get_nom(self, obj):
        if obj.etudiant:
            return f"{obj.etudiant.nom} {obj.etudiant.prenom}"
        return None
    def get_cv(self, obj):
        if obj.etudiant and obj.etudiant.cv:
            request = self.context.get('request')
            cv_url = obj.etudiant.cv.url
            return request.build_absolute_uri(cv_url)
        return None
    


class StagaireSerializer(serializers.ModelSerializer):
    name=serializers.SerializerMethodField()
    titreOffre=serializers.CharField(source='offre.titre')
    class Meta:
        model = Stage
        fields=['id','name' , 'titreOffre' , 'noteEntreprise' , 'statut']

    def get_name(self, obj):
        if obj.etudiant:
            return f"{obj.etudiant.nom} {obj.etudiant.prenom}"
        return None
    
    # def get_titreOffre(self, obj):
    #     if obj.offre:
    #         return f"{obj.offre.titre} {obj.etudiant.prenom}"
    #     return None