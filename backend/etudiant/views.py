from django.shortcuts import render

# Create your views here.

from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.permissions import IsAuthenticated

from adminnistrateur.models import Etudiant, OffreStage, Stage
from etudiant.serializers import EtudiantSerializer, EtudiantSerializerDetail, OffreStageserializer, StageSerializer

@api_view(['PUT' , 'GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def getOffers(request):
    if request.method == 'GET':

        offers=OffreStage.objects.all()
        ser=OffreStageserializer(offers , many=True)
        return Response(ser.data , status.HTTP_200_OK)
    



@api_view(['GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def getStage(request):
    if request.method == 'GET':
         et=Etudiant.objects.get(user=request.user)
         stage=Stage.objects.filter(etudiant=et).all()

         ser=StageSerializer(stage , many=True)
         return Response(ser.data , status.HTTP_200_OK)
    


@api_view(['GET', 'PUT'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def profil(request):

    try:
        etudiant = Etudiant.objects.get(user=request.user)
        print(request.data)
    except Etudiant.DoesNotExist:
        return Response(
            {"error": "Profil étudiant introuvable"},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.method == 'GET':
        serializer = EtudiantSerializerDetail(etudiant)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
    elif request.method == 'PUT':
        serializer = EtudiantSerializer(
            etudiant,
            data=request.data,
            partial=True  # 🔥 important
        )

        if serializer.is_valid():
            s=serializer.save()
            serializer = EtudiantSerializerDetail(s)
           
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



            