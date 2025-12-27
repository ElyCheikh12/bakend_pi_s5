from rest_framework import serializers
from .models import Administrateur, Stage, Note, ConventionStage, AttestationStage

class AdministrateurSerializer(serializers.ModelSerializer):
    class Meta:
        model = Administrateur
        fields = '__all__'

class StageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stage
        fields = '__all__'

class NoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Note
        fields = '__all__'

class ConventionStageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ConventionStage
        fields = '__all__'

class AttestationStageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AttestationStage
        fields = '__all__'
