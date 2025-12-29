from django.shortcuts import render
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.permissions import IsAuthenticated

from adminnistrateur.models import Entreprise, OffreEtudiant, OffreStage, Stage
from entreprise.serializers import EntrpriseSerializer, OffreStageEtudiantSerializer, OffreStageSerializer, StagaireSerializer
from rest_framework.pagination import PageNumberPagination


class StandardResultsSetPagination(PageNumberPagination):
    page_size = 10  # Nombre d'éléments par page
    page_size_query_param = 'page_size'
    max_page_size = 100


    def get_paginated_response(self, data):
            return Response({
                'results': data,
                'pagination': {
                    'count': self.page.paginator.count,
                    'total_pages': self.page.paginator.num_pages,
                    'current_page': self.page.number,
                    'page_size': self.page_size,
                    'next': self.get_next_link(),
                    'previous': self.get_previous_link(),
                }
            })

@api_view(['GET', 'POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def offres_list(request):

    user = request.user

    # ✅ Vérifier que l'utilisateur est une entreprise
    if user.user_type != "entreprise":
        return Response(
            {"error": "Accès réservé aux entreprises"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        # ✅ Récupérer l'entreprise liée à l'utilisateur
        entreprise = Entreprise.objects.get(user=user)
    except Entreprise.DoesNotExist:
        return Response(
            {"error": "Profil entreprise non trouvé"},
            status=status.HTTP_404_NOT_FOUND
        )

    # ================== GET ==================
    if request.method == 'GET':
        
        offres = OffreStage.objects.filter(entreprise=user.entreprise)
        serializer = OffreStageSerializer(offres, many=True)
        return Response(serializer.data)

    # ================== POST ==================
    elif request.method == 'POST':
        data = {
            "titre":request.data['titre'],
        "description":request.data['description'],
        "duree":request.data['duree'],
        "competencesRequises":request.data['competencesRequises'],
        "niveauDemande":request.data['niveauDemande'],
        "entreprise":user.entreprise.id
        }
        print(data)
        serializer = OffreStageSerializer(data=data)
        if serializer.is_valid():
            serializer.save(entreprise=entreprise)
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def etudiantIntersedOffre(request , pk):
    if request.method == 'GET':
        offreStd=OffreEtudiant.objects.filter(offre_id=pk).all()
        seri = OffreStageEtudiantSerializer(offreStd, many=True)
        return Response(seri.data, status=status.HTTP_201_CREATED)
    



@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def acceptedStudentsOffre(request, pk):
    try:
        # Récupérer l'étudiant lié à l'offre
        offrestd = OffreEtudiant.objects.get(id=pk)

        # Vérifier si un stage existe déjà pour cet étudiant et cette offre
        if Stage.objects.filter(etudiant=offrestd.etudiant, offre=offrestd.offre).exists():
            return Response({"error": "Stage déjà créé pour cet étudiant"}, status=status.HTTP_400_BAD_REQUEST)

        # Créer le stage
        stage = Stage.objects.create(
            offre=offrestd.offre,
            etudiant=offrestd.etudiant,
            statut='En attente'  # statut par défaut
        )

        return Response({
            "message": "Stage créé avec succès",
            "stage_id": stage.id,
            "etudiant": stage.etudiant.nom,
            "offre": stage.offre.titre
        }, status=status.HTTP_201_CREATED)

    except OffreEtudiant.DoesNotExist:
        return Response({"error": "OffreEtudiant non trouvée"}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)






@api_view(['GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def getStagaire(request):
    if request.method == 'GET':
        user = request.user
        if user.user_type != "entreprise":
          return Response(
            {"error": "Accès réservé aux entreprises"},
            status=status.HTTP_403_FORBIDDEN
        )

        try:
            # ✅ Récupérer l'entreprise liée à l'utilisateur
            entreprise = Entreprise.objects.get(user=user)
            # offreStd=OffreEtudiant.objects.filter(offre_id=pk).all()
            stagaire=Stage.objects.filter(offre__entreprise=entreprise ,statut="En attente" )
            paginator = StandardResultsSetPagination()
            result_page = paginator.paginate_queryset(stagaire, request)
        
            # Sérialiser les données
            serializer = StagaireSerializer(result_page, many=True)
        
            return paginator.get_paginated_response(serializer.data)
        except Entreprise.DoesNotExist:
            return Response(
                {"error": "Profil entreprise non trouvé"},
                status=status.HTTP_404_NOT_FOUND
            )
        



@api_view(['PUT' , 'GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def entreprise(request):
    if request.method == 'PUT':
            try:
               user=Entreprise.objects.get(user=request.user)
               entreprise = Entreprise.objects.get(pk=user.id)
            except Entreprise.DoesNotExist:

               return Response(
                    {"error": "Entreprise introuvable"},
                    status=status.HTTP_404_NOT_FOUND
                )

            ser = EntrpriseSerializer(entreprise, data=request.data)

            if ser.is_valid():
                ser.save()
                return Response(ser.data, status=status.HTTP_200_OK)

    elif request.method == 'GET':
        entr=Entreprise.objects.get(user=request.user)
        ser=EntrpriseSerializer(entr, many=False)
        return Response(ser.data, status=status.HTTP_201_CREATED)

        
        # seri = OffreStageEtudiantSerializer(offreStd, many=True)
        # return Response(seri.data, status=status.HTTP_201_CREATED)



@api_view(['PUT' , 'GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def addnoteEntreprise(request , pk):
    if request.method == 'PUT':
        stage=Stage.objects.get(pk=pk)

        stage.noteEntreprise=request.data['note']
        stage.save()
        ser=StagaireSerializer(stage , many=False)
        return Response(ser.data)