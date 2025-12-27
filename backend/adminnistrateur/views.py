from django.shortcuts import render

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Etudiant, Entreprise, Administrateur, OffreEtudiant, OffreStage, Stage, ConventionStage, AttestationStage
from .serializers import (
    EtudiantSerializer, EntrepriseSerializer, AdministrateurSerializer, MyTokenObtainPairSerializer, OffreStageEtudiantSerialize, OffreStageEtudiantSerializer,
    OffreStageSerializer, StageSerializer, ConventionStageSerializer, AttestationStageSerializer, StageSerializerDetails
)





# app/views.py
from rest_framework import status
from rest_framework.response import Response
from adminnistrateur.models import CustomUser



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
        return user
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)





from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import CustomUser, Entreprise
from .serializers import EntrepriseSerializer

def create_userr(data):
    """
    Crée un CustomUser et retourne l'objet créé.
    Attendu dans data:
    - username
    - email
    - password
    - user_type (etudiant / entreprise / admin)
    """
    user_type = data.get('user_type')
    if user_type not in ['etudiant', 'entreprise', 'admin']:
        raise ValueError("user_type invalide")

    user = CustomUser.objects.create_user(
        username=data.get('email'),
        password=data.get('password'),
        user_type=user_type,
    )
    return user

    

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
        try:
        # 1️⃣ Créer le CustomUser
            user = create_userr(request.data)

            # 2️⃣ Créer le profil Entreprise lié à ce CustomUser
            print(request.data)
            data ={
                   "raisonSociale": request.data['raisonSociale'],
                    "email": request.data['email'],
                    "contact": request.data['contact'],
                    "domaineActivite": request.data['domaineActivite'],
                    "user":user.id
            
            }
            serializer = EntrepriseSerializer(data=data)
            if serializer.is_valid():
                serializer.save(user=user)
                return Response({
                    "message": "Entreprise et utilisateur créés avec succès",
                    "user_id": user.id,
                    "entreprise": serializer.data
                }, status=status.HTTP_201_CREATED)
            else:
                # Si le serializer échoue, on supprime le user créé pour éviter un utilisateur orphelin
                user.delete()
                return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except ValueError as ve:
            return Response({"error": str(ve)}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        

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
    
    if not isinstance(request.data, list):
        return Response({"error": "Attendu: une liste d'objets"}, status=status.HTTP_400_BAD_REQUEST)
    print(request.data)
    serializer = OffreStageEtudiantSerialize(data=request.data, many=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    else:
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    # elif request.method == 'GET':
    #     offreStd=OffreEtudiant.objects.filter(offre_id=1).all()
    #     seri = OffreStageEtudiantSerializer(offreStd, many=True)
    #     return Response(seri.data, status=status.HTTP_201_CREATED)
    
# @api_view(['GET'])
# def offresEtudiant(request , pk):
    
#         offreStd=OffreEtudiant.objects.filter(offre_id=pk).all()
#         seri = OffreStageEtudiantSerializer(offreStd, many=True)
#         return Response(seri.data, status=status.HTTP_201_CREATED)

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
        serializer = StageSerializerDetails(stages, many=True)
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
