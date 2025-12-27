from rest_framework import viewsets
from .models import Administrateur, Stage, Note, ConventionStage, AttestationStage
from .serializers import (
    AdministrateurSerializer,
    StageSerializer,
    NoteSerializer,
    ConventionStageSerializer,
    AttestationStageSerializer
)

class AdministrateurViewSet(viewsets.ModelViewSet):
    queryset = Administrateur.objects.all()
    serializer_class = AdministrateurSerializer

class StageViewSet(viewsets.ModelViewSet):
    queryset = Stage.objects.all()
    serializer_class = StageSerializer

class NoteViewSet(viewsets.ModelViewSet):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer

class ConventionStageViewSet(viewsets.ModelViewSet):
    queryset = ConventionStage.objects.all()
    serializer_class = ConventionStageSerializer

class AttestationStageViewSet(viewsets.ModelViewSet):
    queryset = AttestationStage.objects.all()
    serializer_class = AttestationStageSerializer
