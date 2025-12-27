from rest_framework import serializers
from .models import Etudiant, PartageProfil

class EtudiantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Etudiant
        fields = '__all__'

class PartageProfilSerializer(serializers.ModelSerializer):
    class Meta:
        model = PartageProfil
        fields = '__all__'
