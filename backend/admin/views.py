from django.shortcuts import render

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Etudiant, Entreprise, Administrateur, OffreEtudiant, OffreStage, Stage, ConventionStage, AttestationStage
from .serializers import (
    EtudiantSerializer, EntrepriseSerializer, AdministrateurSerializer, MyTokenObtainPairSerializer, OffreStageEtudiantSerializer,
    OffreStageSerializer, StageSerializer, ConventionStageSerializer, AttestationStageSerializer
)





# app/views.py
from rest_framework import status
from rest_framework.response import Response
from admin.models import CustomUser



from rest_framework_simplejwt.views import TokenObtainPairView

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer
    
@api_view(['POST'])
def create_user(request):
    """
    Crée un CustomUser et son profil automatiquement.
    Attendu dans request.data:
    - username
    - email
    - password
    - user_type (etudiant / entreprise / admin)
    - first_name (optionnel)
    - last_name (optionnel)
    """
    data = request.data
    user_type = data.get('user_type')
    if user_type not in ['etudiant', 'entreprise', 'admin']:
        return Response({"error": "user_type invalide"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        user = CustomUser.objects.create_user(
            username=data.get('username'),
            password=data.get('password'),
            user_type=user_type,
        )
        # Le profil est créé automatiquement si tu as configuré le signal post_save
        return Response({"message": f"{user_type} créé avec succès", "user_id": user.id}, status=status.HTTP_201_CREATED)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)


# -----------------------
# CRUD Administrateur
# -----------------------
@api_view(['GET', 'POST'])
def administrateurs_list(request):
    if request.method == 'GET':
        admins = Administrateur.objects.all()
        serializer = AdministrateurSerializer(admins, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = AdministrateurSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def administrateur_detail(request, pk):
    try:
        admin = Administrateur.objects.get(pk=pk)
    except Administrateur.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = AdministrateurSerializer(admin)
        return Response(serializer.data)
    elif request.method == 'PUT':
        serializer = AdministrateurSerializer(admin, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        admin.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)










# -----------------------
# CRUD Étudiant
# -----------------------
@api_view(['GET', 'POST'])
def etudiants_list(request):
    if request.method == 'GET':
        etudiants = Etudiant.objects.all()
        serializer = EtudiantSerializer(etudiants, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = EtudiantSerializer(data=request.data , many=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def etudiant_detail(request, pk):
    try:
        etudiant = Etudiant.objects.get(pk=pk)
    except Etudiant.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = EtudiantSerializer(etudiant)
        return Response(serializer.data)
    elif request.method == 'PUT':
        serializer = EtudiantSerializer(etudiant, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        etudiant.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# -----------------------
# CRUD Entreprise
# -----------------------
@api_view(['GET', 'POST'])
def entreprises_list(request):
    if request.method == 'GET':
        entreprises = Entreprise.objects.all()
        serializer = EntrepriseSerializer(entreprises, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = EntrepriseSerializer(data=request.data , many=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def entreprise_detail(request, pk):
    try:
        entreprise = Entreprise.objects.get(pk=pk)
    except Entreprise.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = EntrepriseSerializer(entreprise)
        return Response(serializer.data)
    elif request.method == 'PUT':
        serializer = EntrepriseSerializer(entreprise, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        entreprise.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# -----------------------
# CRUD OffreStage
# -----------------------
@api_view(['GET', 'POST'])
def offres_list(request):
    if request.method == 'GET':
        offres = OffreStage.objects.all()
        serializer = OffreStageSerializer(offres, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = OffreStageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
@api_view(['GET']) 
def offresEntreprise(request):
    if request.method == 'GET':
        entreprise=Entreprise.objects.get(pk=1)
        offres = OffreStage.objects.filter(entreprise=entreprise).all()
        serializer = OffreStageSerializer(offres, many=True)
        return Response(serializer.data)
    

@api_view(['POST'])
def offresEtudiant(request):
    if request.method == 'POST':
        # etudiant=Etudiant.objects.all()
        # offres = OffreStage.objects.filter(pk=1).all()
        seri=OffreStageEtudiantSerializer(data=request.data, many=True)
        if seri.is_valid():
            seri.save()
            return Response(seri.data)
        else:
            return Response(seri.errors, status=status.HTTP_400_BAD_REQUEST)
    # elif request.method == 'GET':
    #     offreStd=OffreEtudiant.objects.filter(offre_id=1).all()
    #     seri = OffreStageEtudiantSerializer(offreStd, many=True)
    #     return Response(seri.data, status=status.HTTP_201_CREATED)
    
@api_view(['GET'])
def offresEtudiant(request , pk):
    
        offreStd=OffreEtudiant.objects.filter(offre_id=pk).all()
        seri = OffreStageEtudiantSerializer(offreStd, many=True)
        return Response(seri.data, status=status.HTTP_201_CREATED)

@api_view(['GET', 'PUT', 'DELETE'])
def offre_detail(request, pk):
    try:
        offre = OffreStage.objects.get(pk=pk)
    except OffreStage.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = OffreStageSerializer(offre)
        return Response(serializer.data)
    elif request.method == 'PUT':
        serializer = OffreStageSerializer(offre, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        offre.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# -----------------------
# CRUD Stage
# -----------------------
@api_view(['GET', 'POST'])
def stages_list(request):
    if request.method == 'GET':
        stages = Stage.objects.all()
        serializer = StageSerializer(stages, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = StageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def stage_detail(request, pk):
    try:
        stage = Stage.objects.get(pk=pk)
    except Stage.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = StageSerializer(stage)
        return Response(serializer.data)
    elif request.method == 'PUT':
        serializer = StageSerializer(stage, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        stage.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# -----------------------
# CRUD ConventionStage
# -----------------------
@api_view(['GET', 'POST'])
def conventions_list(request):
    if request.method == 'GET':
        conventions = ConventionStage.objects.all()
        serializer = ConventionStageSerializer(conventions, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = ConventionStageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def convention_detail(request, pk):
    try:
        convention = ConventionStage.objects.get(pk=pk)
    except ConventionStage.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = ConventionStageSerializer(convention)
        return Response(serializer.data)
    elif request.method == 'PUT':
        serializer = ConventionStageSerializer(convention, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        convention.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# -----------------------
# CRUD AttestationStage
# -----------------------
@api_view(['GET', 'POST'])
def attestations_list(request):
    if request.method == 'GET':
        attestations = AttestationStage.objects.all()
        serializer = AttestationStageSerializer(attestations, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = AttestationStageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def attestation_detail(request, pk):
    try:
        attestation = AttestationStage.objects.get(pk=pk)
    except AttestationStage.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = AttestationStageSerializer(attestation)
        return Response(serializer.data)
    elif request.method == 'PUT':
        serializer = AttestationStageSerializer(attestation, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        attestation.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
