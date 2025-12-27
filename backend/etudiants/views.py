from rest_framework import viewsets
from .models import Etudiant, PartageProfil
from .serializers import EtudiantSerializer, PartageProfilSerializer

class EtudiantViewSet(viewsets.ModelViewSet):
    queryset = Etudiant.objects.all()
    serializer_class = EtudiantSerializer

class PartageProfilViewSet(viewsets.ModelViewSet):
    queryset = PartageProfil.objects.all()
    serializer_class = PartageProfilSerializer
