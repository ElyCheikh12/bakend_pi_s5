from django.shortcuts import get_object_or_404, render

# Create your views here.

from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.permissions import IsAuthenticated

from adminnistrateur.models import Etudiant, EtudiantData, EtudiantExperience, OffreEtudiant, OffreStage, Stage
from adminnistrateur.utils import StandardResultsSetPagination
from etudiant.serializers import AttestationSerializer, ConventionStageSerializer, EtudiantSerializer, EtudiantSerializerDetail, EtudiantSerializerPartage, OffreEtudiantSerializer, OffreStageserializer, StageSerializer
    

@api_view(['PUT' , 'GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def getOffers(request):
    if request.method == 'GET':
        offers=OffreStage.objects.all()
        ser=OffreStageserializer(offers , many=True)
        paginator = StandardResultsSetPagination()
        result_page = paginator.paginate_queryset(offers, request)
        
        # Sérialiser les données
        serializer = OffreStageserializer(result_page, many=True)

        # Retourner la réponse paginée
        return paginator.get_paginated_response(serializer.data)    



@api_view(['GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def getStage(request):
    if request.method == 'GET':
        et=Etudiant.objects.get(user=request.user)
        queryset = Stage.objects.filter(etudiant=et).prefetch_related(
            'convention', 'attestation'
              )
        
        

    


        paginator = StandardResultsSetPagination()
        result_page = paginator.paginate_queryset(queryset, request)
        
        # Sérialiser les données
        serializer = StageSerializer(result_page, many=True)
        
        # Retourner la réponse paginée
        return paginator.get_paginated_response(serializer.data)
        

        #  ser=StageSerializer(stage , many=True)
        #  return Response(ser.data , status.HTTP_200_OK)
    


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
        etudiant_data = (
        EtudiantData.objects
        .filter(etudiant=etudiant)
        .order_by('-annee', '-id')  # si plusieurs pour la même année, on prend le dernier créé
        .first()
    )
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



@api_view(['GET'])
def profilPartage(request , etd):
    try:
        etudiant = Etudiant.objects.get(share_token=etd)
        print(request.data)
    except Etudiant.DoesNotExist:
        return Response(
            {"error": "Profil étudiant introuvable"},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.method == 'GET':
        serializer = EtudiantSerializerPartage(etudiant)
        return Response(serializer.data, status=status.HTTP_200_OK)
    



@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def uploadFileAttestationConvention(request):
    """
    Upload d'attestation ou convention de stage.
    L'étudiant ne peut uploader que pour ses propres stages.
    """
    if request.method == 'POST':
        try:
            stage_id = request.data.get('stageId')
            document_type = request.data.get('documentType')
            file = request.FILES.get('file')

            if not stage_id or not document_type or not file:
                return Response({
                    'error': 'Données manquantes: stageId, documentType et file sont requis'
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # Valider le fichier
            is_valid, error_message = validate_file_upload(
                file, 
                allowed_extensions=['.pdf', '.doc', '.docx'], 
                max_size_mb=10
            )
            if not is_valid:
                return Response({
                    'error': error_message
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # Vérifier que le stage appartient à l'étudiant connecté
            try:
                etudiant = Etudiant.objects.get(user=request.user)
                stage = get_object_or_404(Stage, id=stage_id)
                
                # Vérifier que le stage appartient à cet étudiant
                if stage.etudiant.etudiant != etudiant:
                    return Response({
                        'error': 'Vous n\'avez pas l\'autorisation d\'uploader pour ce stage'
                    }, status=status.HTTP_403_FORBIDDEN)
            except Etudiant.DoesNotExist:
                return Response({
                    'error': 'Profil étudiant introuvable'
                }, status=status.HTTP_404_NOT_FOUND)
            
            stage = get_object_or_404(Stage, id=stage_id)

            if document_type == 'attestation':
                data = {
                    'stage': stage.id,
                    'fichier': file
                }
                ser = AttestationSerializer(data=data)
                if ser.is_valid():
                    ser.save()
                    return Response({
                        'message': "Attestation uploadée avec succès",
                        'success': True
                    }, status=status.HTTP_200_OK)
                else:
                    return Response({
                        'errors': ser.errors,
                        'success': False
                    }, status=status.HTTP_400_BAD_REQUEST)
                    
            elif document_type == 'convention':
                data = {
                    'stage': stage.id,
                    'fichier': file
                }
                ser = ConventionStageSerializer(data=data)
                if ser.is_valid():
                    ser.save()
                    stage.statut = 'Archivé'
                    stage.save(update_fields=['statut'])

                    return Response({
                        'message': "Convention uploadée avec succès",
                        'success': True
                    }, status=status.HTTP_200_OK)
                else:
                    return Response({
                        'errors': ser.errors,
                        'success': False
                    }, status=status.HTTP_400_BAD_REQUEST)
            else:
                return Response({
                    'error': 'documentType doit être "attestation" ou "convention"',
                    'success': False
                }, status=status.HTTP_400_BAD_REQUEST)
                
        except Stage.DoesNotExist:
            return Response({
                'error': 'Stage non trouvé',
                'success': False
            }, status=status.HTTP_404_NOT_FOUND)
        
        except Exception as e:
            return Response({
                'error': f'Erreur lors du téléchargement: {str(e)}',
                'success': False
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)



@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def postuler_offre(request, pk):

    try:
        offre = OffreStage.objects.get(pk=pk)
    except OffreStage.DoesNotExist:
        return Response(
            {"message": "Offre introuvable"},
            status=status.HTTP_404_NOT_FOUND
        )

    try:
        etudiant = Etudiant.objects.get(user=request.user)
    except Etudiant.DoesNotExist:
        return Response(
            {"message": "Étudiant introuvable"},
            status=status.HTTP_404_NOT_FOUND
        )

    deja_postule = OffreEtudiant.objects.filter(
        etudiant=etudiant,
        offre=offre
    ).exists()

    if deja_postule:
        return Response(
            {"message": "Vous avez déjà postulé à cette offre"},
            status=status.HTTP_200_OK
        )

    data = {
        "etudiant": etudiant.id,
        "offre": offre.id
    }

    serializer = OffreEtudiantSerializer(data=data)

    if serializer.is_valid():
        serializer.save()
        return Response(
            {"message": "Candidature envoyée avec succès"},
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['POST'])
@authentication_classes([JWTAuthentication])
def bulk_create_experiences(request):
    if request.method == 'POST':
        try:
            etudiant = Etudiant.objects.get(user=request.user)
        except Etudiant.DoesNotExist:
            return Response(
                {"error": "Profil étudiant introuvable"},
                status=status.HTTP_404_NOT_FOUND
            )

        experiences_data = request.data
        print(experiences_data)
        print(experiences_data['experiences'])
        experiences_instances = []

        for exp_data in experiences_data['experiences']:
            experience = EtudiantExperience(
                etudiant=etudiant,
                titre=exp_data.get('titre'),
                description=exp_data.get('description'),
                date_debut=exp_data.get('date_debut'),
                date_fin=exp_data.get('date_fin'),
                current=exp_data.get('current', False)
            )
            experiences_instances.append(experience)

        EtudiantExperience.objects.bulk_create(experiences_instances)

        return Response(
            {"message": f"{len(experiences_instances)} expériences ajoutées avec succès."},
            status=status.HTTP_201_CREATED
        )



@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def addStudentToStage(request):
    try:
        # 1. Étudiant connecté
        etudiant = Etudiant.objects.get(user=request.user)

        # 2. Dernier EtudiantData (année courante)
        etd_data = (
            EtudiantData.objects
            .filter(etudiant=etudiant)
            .order_by('-annee', '-id')
            .first()
        )

        if not etd_data:
            return Response(
                {"error": "Aucune donnée académique trouvée pour cet étudiant"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # 3. Vérifier s’il a déjà un stage
        if Stage.objects.filter(etudiant=etd_data).exists():
            return Response(
                {"error": "Un stage existe déjà pour cette année"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # 4. Création du stage
        Stage.objects.create(
            etudiant=etd_data,
            entreprise_nom=request.data.get('entreprise')
        )

        return Response(
            {"message": "Stage déclaré avec succès. L'administration sera informée."},
            status=status.HTTP_201_CREATED
        )

    except Etudiant.DoesNotExist:
        return Response(
            {"error": "Profil étudiant introuvable"},
            status=status.HTTP_404_NOT_FOUND
        )
