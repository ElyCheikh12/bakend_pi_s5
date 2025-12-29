from adminnistrateur.models import  Etudiant, OffreStage, Stage
from rest_framework import serializers

class OffreStageserializer(serializers.ModelSerializer):
    entreprise=serializers.CharField(source='entreprise.raisonSociale')
    class Meta:
        model = OffreStage
        fields = ['entreprise' , 'titre', 'description' , 'duree' , 'competencesRequises', 'niveauDemande']
        



class StageSerializer(serializers.ModelSerializer):
    entrepriseName=serializers.CharField(source='offre.entreprise.raisonSociale')
    titreOffre=serializers.CharField(source='offre.titre')
    periode=serializers.CharField(source='offre.duree')
    class Meta:
        model = Stage
        fields=['id' , 'periode' ,'entrepriseName', 'titreOffre' , 'noteEntreprise' , 'statut']


class EtudiantSerializer(serializers.ModelSerializer):
        class Meta:
            model = Etudiant
            fields='__all__'



class EtudiantSerializerDetail(serializers.ModelSerializer):
    cv = serializers.SerializerMethodField()

    class Meta:
        model = Etudiant
        fields = ['id', 'nom', 'prenom', 'email', 'niveau', 'competences', 'cv']

    def get_cv(self, obj):
        if obj.cv:  # Vérifie si le champ cv existe
            request = self.context.get('request')  # Récupère la requête HTTP du serializer
            if request:
                # Retourne l'URL complète (ex: http://localhost:8000/media/cv.pdf)
                return request.build_absolute_uri(obj.cv.url)
            # Si pas de request dans le contexte, retourne l'URL relative
            return f"http://127.0.0.1:8000{obj.cv.url}"
        return None
