from django.shortcuts import get_object_or_404, render

# Create your views here.

from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.permissions import IsAuthenticated

from adminnistrateur.models import AttestationStage, ConventionStage, Etudiant, EtudiantData, EtudiantExperience, OffreEtudiant, OffreStage, Stage
from adminnistrateur.utils import StandardResultsSetPagination, validate_file_upload
from etudiant.serializers import AttestationSerializer, ConventionStageSerializer, EtudiantExperienceSerializer, EtudiantSerializer, EtudiantSerializerDetail, EtudiantSerializerPartage, OffreEtudiantSerializer, OffreStageserializer, StageSerializer
    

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
        dernier_etdata = EtudiantData.objects.filter(etudiant=et).order_by('-annee').first()

        queryset = Stage.objects.filter(etudiant=dernier_etdata).prefetch_related(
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
    


@api_view(['PUT'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def update_skills(request):
    try:
        etudiant = Etudiant.objects.get(user=request.user)
        competences = request.data.get('competences')
        if not isinstance(competences, list):
            return Response({"error": "Les compétences doivent être une liste"}, status=status.HTTP_400_BAD_REQUEST)
        
        etudiant.competences = competences
        etudiant.save()
        return Response({"competences": etudiant.competences}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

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


@api_view(['PUT', 'DELETE'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def manage_experience(request, pk):
    try:
        etudiant = Etudiant.objects.get(user=request.user)
        experience = get_object_or_404(EtudiantExperience, pk=pk, etudiant=etudiant)
    except Etudiant.DoesNotExist:
        return Response({"error": "Profil étudiant introuvable"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'PUT':
        serializer = EtudiantExperienceSerializer(experience, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        experience.delete()
        return Response({"message": "Expérience supprimée"}, status=status.HTTP_200_OK)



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

        # 4. Création du stage avec tous les champs disponibles - Alignement des clés frontend/backend
        stage = Stage.objects.create(
            etudiant=etd_data,
            entreprise_nom=request.data.get('entreprise', request.data.get('entreprise_nom', '')),
            nom_responsable_entrprise=request.data.get('nom_responsable_entrprise', request.data.get('responsable_nom', '')),
            sujet_stage=request.data.get('sujet_stage', 'Stage non spécifié'),
            contact_entrprise=request.data.get('contact_entrprise', request.data.get('contact', '')),
            commentaire=request.data.get('commentaire', ''),
            remunerer=request.data.get('remunere', False)
        )

        return Response(
            {
                "message": "Stage déclaré avec succès. L'administration sera informée.",
                "stage_id": stage.id
            },
            status=status.HTTP_201_CREATED
        )

    except Etudiant.DoesNotExist:
        return Response(
            {"error": "Profil étudiant introuvable"},
            status=status.HTTP_404_NOT_FOUND
        )







@api_view(['PUT'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def update_document_stage(request , stage_id):
    """
    Met à jour ou crée une convention ou une attestation de stage
    """
    # stage_id = request.data.get('stage_id')
    document_type = request.data.get('document_type')  # 'convention' | 'attestation'
    file = request.FILES.get('file')

    if not stage_id or not document_type or not file:
        return Response(
            {'error': 'stage_id, document_type et file sont requis'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        stage = Stage.objects.get(id=stage_id)
    except Stage.DoesNotExist:
        return Response({'error': 'Stage introuvable'}, status=status.HTTP_404_NOT_FOUND)

    if document_type == 'convention':
        convention, created = ConventionStage.objects.update_or_create(
            stage=stage,
            defaults={'fichier': file}
        )
        return Response({
            'success': True,
            'message': 'Convention de stage mise à jour'
        })

    elif document_type == 'attestation':
        attestation, created = AttestationStage.objects.update_or_create(
            stage=stage,
            defaults={'fichier': file}
        )
        return Response({
            'success': True,
            'message': 'Attestation de stage mise à jour'
        })

    return Response(
        {'error': 'Type de document invalide'},
        status=status.HTTP_400_BAD_REQUEST
    )



@api_view(['DELETE'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def delete_document_stage(request, stage_id):
    document_type = request.GET.get('type')  # 'attestation' | 'convention'

    if document_type not in ['attestation', 'convention']:
        return Response(
            {'error': 'Type de document invalide'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        stage = Stage.objects.get(id=stage_id)
    except Stage.DoesNotExist:
        return Response({'error': 'Stage introuvable'}, status=status.HTTP_404_NOT_FOUND)

    if document_type == 'convention':
        ConventionStage.objects.filter(stage=stage).delete()
        message = 'Convention supprimée'

    else:
        AttestationStage.objects.filter(stage=stage).delete()
        message = 'Attestation supprimée'

    return Response({
        'success': True,
        'message': message
    })



@api_view(['PUT'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def update_plage_paiement(request, stage_id):
    """
    Met à jour si le stage est rémunéré ou non
    """
    plage_paiement = request.data.get('plage_paiement')  # 'oui' | 'non'

    # if plage_paiement not in ['oui', 'non']:
    #     return Response(
    #         {'error': 'plagePaiement doit être "oui" ou "non"'},
    #         status=status.HTTP_400_BAD_REQUEST
    #     )

    try:
        stage = Stage.objects.get(id=stage_id)
    except Stage.DoesNotExist:
        return Response({'error': 'Stage introuvable'}, status=status.HTTP_404_NOT_FOUND)

    if stage.remunerer:
        stage.plage_paiement=plage_paiement
    
    stage.save()

    return Response({
        'success': True,
        'remunerer': stage.remunerer
    })

