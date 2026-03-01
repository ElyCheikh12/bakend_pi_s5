from django.core.mail import EmailMessage

import logging
from django.conf import settings
from django.shortcuts import render
from django.db.models import Max

from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny  # pour tester sans auth

from adminnistrateur.authentication import CookieJWTAuthentication
from .serializers import EtudiantSerializerDetail, TeacherSerializer
from .models import Enseignant, Etudiant, Entreprise, Administrateur, OffreEtudiant, OffreStage, Stage, ConventionStage, AttestationStage, EtudiantData
from .serializers import (
    EntrepriseSerializerDetail, EtudiantDataSerializer, EtudiantSerializer, EntrepriseSerializer, AdministrateurSerializer, MyTokenObtainPairSerializer, OffreStageEtudiantSerialize, OffreStageEtudiantSerializer,
    OffreStageSerializer, OffreStageSerializerDetail, StageSerializer, ConventionStageSerializer, AttestationStageSerializer, StageSerializerDetails
)
from django.db.models import Q, Exists

from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.permissions import IsAuthenticated
from django.db.models import OuterRef, Subquery

from django.shortcuts import get_object_or_404
from django.core.mail import send_mail
from adminnistrateur.models import CustomUser
from rest_framework_simplejwt.views import TokenObtainPairView
from .utils import StandardResultsSetPagination, handle_exception, validate_file_upload

logger = logging.getLogger(__name__)


class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer
    
    # def post(self, request, *args, **kwargs):
    #     response = super().post(request, *args, **kwargs)
        
    #     # Récupérer les tokens depuis la réponse
    #     access_token = response.data.get('access')
    #     refresh_token = response.data.get('refresh')
        
    #     if access_token:
    #         # Créer une réponse personnalisée avec cookies HTTP-only
    #         custom_response = self.get_response_with_cookies(
    #             access_token, 
    #             refresh_token,
    #             response.data
    #         )
    #         return custom_response
        
    #     return response
    
    # def get_response_with_cookies(self, access_token, refresh_token, data):
    #     from django.http import JsonResponse
        
    #     response = JsonResponse({
    #         'success': True,
    #         'message': 'Connexion réussie',
    #         'user': data.get('user'),
    #         'user_type': data.get('user_type')
    #     })
        
    #     # Cookie HTTP-only pour le token d'accès
    #     response.set_cookie(
    #         key='access_token',
    #         value=access_token,
    #         httponly=True,
    #         secure=settings.DEBUG is False,  # True en production
    #         samesite='Lax',
    #         max_age=60*60*24,  # 24 heures (par défaut de Simple JWT)
    #         path='/'
    #     )
        
    #     # Cookie HTTP-only pour le refresh token
    #     response.set_cookie(
    #         key='refresh_token',
    #         value=refresh_token,
    #         httponly=True,
    #         secure=settings.DEBUG is False,
    #         samesite='Lax',
    #         max_age=60*60*24*7,  # 7 jours (par défaut de Simple JWT)
    #         path='/api/token/refresh/'  # Limiter au endpoint de refresh
    #     )
        
    #     # Cookie pour user_type (accessible en frontend)
    #     response.set_cookie(
    #         key='user_type',
    #         value=data.get('user_type', ''),
    #         httponly=False,
    #         secure=settings.DEBUG is False,
    #         samesite='Lax',
    #         max_age=60*60*24,
    #         path='/'
    #     )
        
    #     return response


@api_view(['GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def user_profile(request):
    """
    Récupère le profil de l'utilisateur connecté.
    """
    user = request.user
    user_type = user.user_type

    profile_data = {
        "username": user.username,
        "user_type": user_type,
    }

    return Response(profile_data, status=status.HTTP_200_OK)
    
@api_view(['POST'])
@authentication_classes([])  # pas d'authentification
@permission_classes([])
def create_user(request):
    """
    Crée un CustomUser et son profil automatiquement.
    Réservé aux administrateurs uniquement.
    Attendu dans request.data:
    - username
    - email
    - password
    - user_type (etudiant / entreprise / admin)
    - first_name (optionnel)
    - last_name (optionnel)
    """
    try:
        data = request.data
        user_type = data.get('user_type')
        if user_type not in ['etudiant', 'entreprise', 'admin']:
            return Response({"error": "user_type invalide"}, status=status.HTTP_400_BAD_REQUEST)

        if not data.get('username') or not data.get('password'):
            return Response({"error": "username et password sont requis"}, status=status.HTTP_400_BAD_REQUEST)

        user = CustomUser.objects.create_user(
            username=data.get('username'),
            password=data.get('password'),
            user_type=user_type,
        )
        logger.info(f"User created: {user.username} (type: {user_type})")
        return Response({"message": "Utilisateur créé avec succès", "user_id": user.id}, status=status.HTTP_201_CREATED)
    except Exception as e:
        logger.error(f"Error creating user: {str(e)}", exc_info=True)
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)


# @api_view(["GET"])
# @authentication_classes([CookieJWTAuthentication])
# @permission_classes([IsAuthenticated])
# def me(request):
#     return Response({
#         "user_type": request.user.user_type
#     })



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
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def administrateurs_list(request):
    """
    Liste et crée des administrateurs.
    Réservé aux administrateurs uniquement.
    """
    try:
        if request.method == 'GET':
            admins = Administrateur.objects.all()
            serializer = AdministrateurSerializer(admins, many=True)
            return Response(serializer.data)
        elif request.method == 'POST':
            serializer = AdministrateurSerializer(data=request.data)
            if serializer.is_valid():
                serializer.save()
                logger.info(f"Administrateur créé: {serializer.data.get('nom')}")
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        return handle_exception(e, context={'view': 'administrateurs_list'})

@api_view(['GET', 'PUT', 'DELETE'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def administrateur_detail(request, pk):
    """
    Détail, modification et suppression d'un administrateur.
    Réservé aux administrateurs uniquement.
    """
    try:
        admin = get_object_or_404(Administrateur, pk=pk)
    except Administrateur.DoesNotExist:
        return Response({"error": "Administrateur introuvable"}, status=status.HTTP_404_NOT_FOUND)

    try:
        if request.method == 'GET':
            serializer = AdministrateurSerializer(admin)
            return Response(serializer.data)
        elif request.method == 'PUT':
            serializer = AdministrateurSerializer(admin, data=request.data)
            if serializer.is_valid():
                serializer.save()
                logger.info(f"Administrateur modifié: {admin.nom}")
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        elif request.method == 'DELETE':
            admin.delete()
            logger.info(f"Administrateur supprimé: {admin.nom}")
            return Response(status=status.HTTP_204_NO_CONTENT)
    except Exception as e:
        return handle_exception(e, context={'view': 'administrateur_detail', 'pk': pk})










# -----------------------
# CRUD Étudiant
# -----------------------



@api_view(['GET', 'POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def etudiants_list(request):
    # Récupérer les paramètres
    if request.method == 'GET':
        level = request.GET.get('level', '').strip()
        stage_filter = request.GET.get('stage', '').strip().lower()  # true / false
        search = request.GET.get('search', '').strip()
        specialite = request.GET.get('specialite', '').strip()
        page_size = request.GET.get('page_size', '10').strip()
        speciality=request.GET.get('speciality', '').strip()
        semester=request.GET.get('semester', '').strip()
        # Dernière année pour chaque étudiant
        latest_annee = EtudiantData.objects.filter(
            etudiant=OuterRef('etudiant')
        ).order_by('-annee').values('annee')[:1]

        queryset = EtudiantData.objects.filter(
            annee=Subquery(latest_annee)
        ).select_related('etudiant')

        # Filtrer par spécialité
        if specialite:
            queryset = queryset.filter(idProgramme=specialite)

        if speciality:
            queryset = queryset.filter(idProgramme=speciality)
        # Filtrer par niveau
        if level:
            queryset = queryset.filter(niveau=level)
        

        if semester:
            # Mapping semester → niveau
            semester_to_niveau = {
                'S2': 1,
                'S4': 2,
                'S6': 3
            }
            niveau = semester_to_niveau.get(semester)
            if niveau:
                queryset = queryset.filter(niveau=niveau)
            else:
                # Si semester n'est pas dans la liste (ex: '' ou valeur invalide)
                # Ne pas filtrer
                pass

        # Filtrer par stage en cours
        if stage_filter in ['true', 'false']:
            stage_en_cours = Stage.objects.filter(
                etudiant=OuterRef('pk')
            )
            queryset = queryset.annotate(has_stage=Exists(stage_en_cours))
            if stage_filter == 'true':
                queryset = queryset.filter(has_stage=True)
            elif stage_filter == 'false':
                queryset = queryset.filter(has_stage=False)

        # Filtre recherche
        if search:
            queryset = queryset.filter(
                Q(etudiant__nom__icontains=search) |
                Q(etudiant__prenom__icontains=search) |
                Q(etudiant__email__icontains=search) |
                Q(etudiant__matricule__icontains=search)
            )

        # Pagination
        paginator = StandardResultsSetPagination()
        paginator.page_size = int(page_size) if page_size.isdigit() else 10
        result_page = paginator.paginate_queryset(queryset, request)

        # Sérialisation
        serializer = EtudiantDataSerializer(result_page, many=True, context={'request': request})

        return paginator.get_paginated_response(serializer.data)

    
    elif request.method == 'POST':
        serializer = EtudiantSerializer(
            data=request.data,
            context={'request': request}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    


@api_view(['GET', 'PUT', 'DELETE'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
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
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def entreprises_list(request):
    if request.method == 'GET':
        entreprises = Entreprise.objects.all()

        # Parcourir tous les paramètres reçus
        filterable_fields = [
            'Entreprise_d_accueil',
            'Nom_premiere_personne_responsable',
            'tel',
            'email',
            'fonction',
            'commentaire',
            'accord_Convention'
        ]

        filters = {}
        for field in filterable_fields:
            value = request.GET.get(field)
            if value:
                # Utiliser icontains pour filtre partiel
                filters[f"{field}__icontains"] = value

        if filters:
            entreprises = entreprises.filter(**filters)

        # Recherche globale sur raisonSociale, email, domaineActivite
        # search = request.GET.get('search', '')
        # if search:
        #     entreprises = entreprises.filter(
        #         Q(raisonSociale__icontains=search) |
        #         Q(email__icontains=search) |
        #         Q(domaineActivite__icontains=search)
        #     )

        # Pagination
        paginator = StandardResultsSetPagination()
        result_page = paginator.paginate_queryset(entreprises, request)
        serializer = EntrepriseSerializer(result_page, many=True)
        
        return paginator.get_paginated_response(serializer.data)

    elif request.method == 'POST':
        try:
        # 1️⃣ Créer le CustomUser
            user = create_userr(request.data)

            # 2️⃣ Créer le profil Entreprise lié à ce CustomUser
            print(request.data)
            data ={
                   "Entreprise_d_accueil": request.data.get('Entreprise_d_accueil', request.data.get('raisonSociale', '')),
                    "email": request.data['email'],
                    "tel": request.data.get('tel', request.data.get('contact', '')),
                    "Nom_premiere_personne_responsable": request.data.get('Nom_premiere_personne_responsable', ''),
                    "fonction": request.data.get('fonction', ''),
                    "commentaire": request.data.get('commentaire', ''),
                    "accord_Convention": request.data.get('accord_Convention', ''),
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

@api_view(['GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def entreprises_reaison_id(request):
    if request.method == 'GET':
        entreprises = Entreprise.objects.all()
        serializer = EntrepriseSerializerDetail(entreprises, many=True)
        return Response(serializer.data)      

@api_view(['GET', 'PUT', 'DELETE'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def entreprise_detail(request, pk):
    try:
        entreprise = Entreprise.objects.get(pk=pk)
    except Entreprise.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        from django.db.models.functions import ExtractYear
        from django.db.models import Count, Avg
        from django.core.paginator import Paginator
        
        # 0. Paramètres de filtrage et pagination
        # Stagiaires
        annee_filter = request.GET.get('annee')
        niveau_filter = request.GET.get('niveau')
        specialite_filter = request.GET.get('specialite')
        page_number = request.GET.get('page', 1)
        
        # Offres
        o_annee_filter = request.GET.get('o_annee')
        o_status_filter = request.GET.get('o_status')
        o_remunerer_filter = request.GET.get('o_remunerer')
        o_page_number = request.GET.get('o_page', 1)
        
        page_size = request.GET.get('page_size', 10)

        # 1. Offres par année (global pour charts)
        offres_par_annee = entreprise.offres.annotate(
            annee_val=ExtractYear('date_creation')
        ).values('annee_val').annotate(count=Count('id')).order_by('-annee_val')

        # 2. Statistiques des stagiaires par année et niveau
        stages_base = Stage.objects.filter(offre__entreprise=entreprise)
        
        stats_raw = stages_base.values('etudiant__annee', 'etudiant__niveau').annotate(
            count=Count('id')
        ).order_by('-etudiant__annee', 'etudiant__niveau')
        
        stats_dict = {}
        for item in stats_raw:
            yr = item['etudiant__annee']
            if yr not in stats_dict:
                stats_dict[yr] = {'annee': yr, 'total': 0, 'niveaux': [], 'moyenne_note': 0}
            
            stats_dict[yr]['niveaux'].append({
                'niveau': f"L{item['etudiant__niveau']}", 
                'count': item['count']
            })
            stats_dict[yr]['total'] += item['count']

        avg_notes = stages_base.values('etudiant__annee').annotate(avg=Avg('noteFinale'))
        for item in avg_notes:
            yr = item['etudiant__annee']
            if yr in stats_dict:
                stats_dict[yr]['moyenne_note'] = round(item['avg'], 2) if item['avg'] else 0

        # 3. Liste filtrée et paginée des stagiaires
        stages_filtered = stages_base
        if annee_filter:
            stages_filtered = stages_filtered.filter(etudiant__annee=annee_filter)
        if niveau_filter:
            stages_filtered = stages_filtered.filter(etudiant__niveau=niveau_filter)
        if specialite_filter:
            stages_filtered = stages_filtered.filter(etudiant__idProgramme=specialite_filter)

        paginator_stagiaires = Paginator(stages_filtered.select_related('etudiant__etudiant', 'offre').order_by('-etudiant__annee'), page_size)
        try:
            page_obj_stagiaires = paginator_stagiaires.get_page(page_number)
        except:
            page_obj_stagiaires = paginator_stagiaires.get_page(1)

        stagiaires_list = []
        for s in page_obj_stagiaires:
            stagiaires_list.append({
                'id': s.id,
                'nom': f"{s.etudiant.etudiant.nom} {s.etudiant.etudiant.prenom}",
                'annee': s.etudiant.annee,
                'niveau': f"L{s.etudiant.niveau}",
                'specialite': s.etudiant.idProgramme,
                'sujet': s.sujet_stage,
                'note': s.noteFinale,
                'statut': s.statut
            })

        # 4. Liste filtrée et paginée des offres
        offres_filtered = entreprise.offres.all()
        if o_annee_filter:
            offres_filtered = offres_filtered.filter(date_creation__year=o_annee_filter)
        if o_status_filter:
            offres_filtered = offres_filtered.filter(status=o_status_filter)
        if o_remunerer_filter:
            # Traiter 'false'/'true' ou les enums
            if o_remunerer_filter.lower() == 'true':
                offres_filtered = offres_filtered.filter(remunerer='remunere')
            elif o_remunerer_filter.lower() == 'false':
                offres_filtered = offres_filtered.filter(remunerer='non_remunere')
            else:
                offres_filtered = offres_filtered.filter(remunerer=o_remunerer_filter)

        paginator_offres = Paginator(offres_filtered.order_by('-date_creation'), page_size)
        try:
            page_obj_offres = paginator_offres.get_page(o_page_number)
        except:
            page_obj_offres = paginator_offres.get_page(1)

        offres_data = []
        for offre in page_obj_offres:
            offres_data.append({
                'id': offre.id,
                'sujet_Stage': offre.sujet_Stage,
                'annee': offre.date_creation.year if offre.date_creation else None,
                'status': offre.status,
                'remunerer': offre.remunerer,
                'description': offre.description,
                'niveauDemande': offre.niveauDemande
            })
        
        # 5. Liste des spécialités uniques pour les filtres
        specialtes_disponibles = list(stages_base.values_list('etudiant__idProgramme', flat=True).distinct())
        annees_disponibles = list(stages_base.values_list('etudiant__annee', flat=True).distinct().order_by('-etudiant__annee'))
        offres_annees_disponibles = list(entreprise.offres.annotate(y=ExtractYear('date_creation')).values_list('y', flat=True).distinct().order_by('-y'))

        serializer = EntrepriseSerializer(entreprise)
        data = serializer.data
        data['nombre_offres'] = entreprise.offres.count()
        data['total_stagiaires'] = stages_base.count()
        
        data['offres_details'] = {
            'results': offres_data,
            'pagination': {
                'count': paginator_offres.count,
                'total_pages': paginator_offres.num_pages,
                'current_page': page_obj_offres.number,
                'page_size': int(page_size),
                'has_next': page_obj_offres.has_next(),
                'has_previous': page_obj_offres.has_previous(),
            }
        }
        
        data['stagiaires_details'] = {
            'results': stagiaires_list,
            'pagination': {
                'count': paginator_stagiaires.count,
                'total_pages': paginator_stagiaires.num_pages,
                'current_page': page_obj_stagiaires.number,
                'page_size': int(page_size),
                'has_next': page_obj_stagiaires.has_next(),
                'has_previous': page_obj_stagiaires.has_previous(),
            }
        }
        data['statistiques_annuelles'] = {
            'offres': list(offres_par_annee),
            'stagiaires_breakdown': list(stats_dict.values())
        }
        data['filtres_disponibles'] = {
            'specialtes': specialtes_disponibles,
            'annees': annees_disponibles,
            'offres_annees': offres_annees_disponibles,
            'niveaux': ['L1', 'L2', 'L3']
        }
        return Response(data)
    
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
# @api_view(['GET', 'POST'])
# def offres_list(request):
#     if request.method == 'GET':
#         offres = OffreStage.objects.all()
#         serializer = OffreStageSerializerDetail(offres, many=True)
#         return Response(serializer.data)
#     elif request.method == 'POST':
#         serializer = OffreStageSerializer(data=request.data)
#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data, status=status.HTTP_201_CREATED)
#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def offres_list(request):
    if request.method == 'GET':
        # Récupérer tous les paramètres de requête
        params = request.query_params
        
        # Initialiser le queryset
        offres = OffreStage.objects.all().select_related('entreprise')
        
        # Appliquer les filtres
        # Filtre par entreprise (raisonSociale)
        entreprise_filter = params.get('entreprise', '').strip()
        if entreprise_filter:
            offres = offres.filter(
                Q(entreprise__id=entreprise_filter)
            )
        
        # Filtre par statut
        status_filter = params.get('status', '').strip()
        if status_filter:
            offres = offres.filter(status__iexact=status_filter)
        
        # Filtre par niveau
        niveau_filter = params.get('niveau', '').strip()
        if niveau_filter:
            offres = offres.filter(niveauDemande__iexact=niveau_filter)
        
        # Filtre de recherche globale
        search_filter = params.get('search', '').strip()
        if search_filter:
            offres = offres.filter(
                Q(titre__icontains=search_filter) |
                Q(description__icontains=search_filter) |
                Q(competencesRequises__icontains=search_filter)
            )
        
        # Trier par date de création (plus récent d'abord)
        offres = offres.order_by('-id')
        
        # Pagination
        paginator = StandardResultsSetPagination()
        
        # Gérer la taille de page
        page_size = params.get('page_size')
        if page_size:
            try:
                paginator.page_size = int(page_size)
            except ValueError:
                pass
        
        # Paginer le queryset
        result_page = paginator.paginate_queryset(offres, request)
        
        # Sérialiser les données
        serializer = OffreStageSerializerDetail(result_page, many=True)
        
        # Retourner la réponse paginée
        return paginator.get_paginated_response(serializer.data)
    
    elif request.method == 'POST':
        print(request.data)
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
    
@api_view(['PUT'])
# @permission_classes([IsAuthenticated])
def update_offer_status(request, pk):
    
    try:
        print(request.data
              )
        offre = get_object_or_404(OffreStage, pk=pk)
        
        
        new_status = request.data.get('status')
        
        if new_status not in ['public', 'prive']:
            return Response(
                {'error': 'Le statut doit être "public" ou "prive".'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        offre.status = new_status
        offre.save()
        
        serializer = OffreStageSerializerDetail(offre)
        return Response({
            'message': f'Statut mis à jour avec succès en "{new_status}".',
            'offre': serializer.data
        }, status=status.HTTP_200_OK)
        
    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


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
        print(offre)
        print(request.data)
        data=request.data
        data['entreprise']=offre.entreprise.id
        serializer = OffreStageSerializer(offre, data=data)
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
from django.db.models import Max, Subquery, OuterRef , F



@api_view(['GET'])
def stages_list(request):
    # 🔹 Dernière année globale
    last_year = EtudiantData.objects.aggregate(max_year=Max('annee'))['max_year']

    queryset = Stage.objects.select_related('etudiant').prefetch_related('etudiant')

    # 🔹 Filtrer uniquement les stages de la dernière année
    if last_year:
        queryset = queryset.filter(etudiant__annee=last_year)

    # 🔹 Filtres GET
    matricule = request.GET.get('matricule')
    statut = request.GET.get('status')
    documentType = request.GET.get('documentType')
    speciality = request.GET.get('speciality')
    semester = request.GET.get('semester')  # Ajout du filtre semester
    search = request.GET.get('search')  # Ajout du filtre de recherche globale
    student = request.GET.get('student')  # Filtre par nom d'étudiant

    # 🔹 Filtre par semester (convertir S2, S4, S6 en niveau)
    if semester:
        # Mapping semester → niveau
        semester_to_niveau = {
            'S2': 1,
            'S4': 2,
            'S6': 3
        }
        niveau = semester_to_niveau.get(semester)
        if niveau:
            queryset = queryset.filter(etudiant__niveau=niveau)
        else:
            # Si semester n'est pas dans la liste (ex: '' ou valeur invalide)
            # Ne pas filtrer
            pass

    # 🔹 Filtre par spécialité
    if speciality:
        queryset = queryset.filter(etudiant__idProgramme=speciality)

    # 🔹 Filtre par matricule
    if matricule:
        queryset = queryset.filter(etudiant__etudiant__matricule=matricule)

    # 🔹 Filtre par statut
    if statut:
        queryset = queryset.filter(statut=statut)

    # 🔹 Filtre par nom d'étudiant (student)
    if student:
        queryset = queryset.filter(
            Q(etudiant__etudiant__nom__icontains=student) |
            Q(etudiant__etudiant__prenom__icontains=student)
        )

    # 🔹 Filtre de recherche globale (search)
    if search:
        queryset = queryset.filter(
            Q(etudiant__etudiant__nom__icontains=search) |
            Q(etudiant__etudiant__prenom__icontains=search) |
            Q(etudiant__etudiant__matricule__icontains=search) |
            Q(entreprise__icontains=search) |
            Q(sujet_stage__icontains=search)
        )

    # 🔹 Filtre par type de document
    if documentType:
        if documentType == 'convention':
            queryset = queryset.filter(convention__isnull=False)
        elif documentType == 'attestation':
            queryset = queryset.filter(attestation__isnull=False)
        elif documentType == 'without_convention':
            queryset = queryset.filter(convention__isnull=True)
        elif documentType == 'without_attestation':
            queryset = queryset.filter(attestation__isnull=True)

    # 🔹 Pagination
    paginator = StandardResultsSetPagination()
    result_page = paginator.paginate_queryset(queryset, request)

    serializer = StageSerializerDetails(result_page, many=True)
    return paginator.get_paginated_response(serializer.data)

@api_view(['DELETE'])
def stage_detail(request, pk):
    try:
        stage = Stage.objects.get(id=pk)
    except Stage.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    # if request.method == 'GET':
    #     serializer = StageSerializer(stage)
    #     return Response(serializer.data)
    # elif request.method == 'PUT':
    #     serializer = StageSerializer(stage, data=request.data)
    #     if serializer.is_valid():
    #         serializer.save()
    #         return Response(serializer.data)
    #     return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    if request.method == 'DELETE':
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










from rest_framework.parsers import JSONParser

@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def sendMessageAttestation(request, pk):
    try:
        stage = Stage.objects.select_related('etudiant__etudiant').get(pk=pk)
    except Stage.DoesNotExist:
        return Response({"error": "Stage introuvable"}, status=status.HTTP_404_NOT_FOUND)

    etudiant = stage.etudiant.etudiant

    if not etudiant.email:
        return Response({"error": "L'étudiant n'a pas d'adresse email"}, status=status.HTTP_400_BAD_REQUEST)

    # 🔹 Récupérer le body envoyé par le frontend
    body_text = request.data.get('body', '').strip()
    if not body_text:
        return Response({"error": "Le message est vide"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        send_mail(
            subject="Attestation de stage",
            message=f"Bonjour {etudiant.prenom},\n\n{body_text}\n\nCordialement,\nL'administration",
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[etudiant.email],
            fail_silently=False,
        )
    except Exception as e:
        return Response({"error": f"Erreur lors de l'envoi de l'email : {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    return Response({"message": "Email d’attestation envoyé avec succès"}, status=status.HTTP_200_OK)




@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def sendMessageConvention(request, pk):
    try:
        stage = Stage.objects.select_related('etudiant__etudiant').get(pk=pk)
    except Stage.DoesNotExist:
        return Response({"error": "Stage introuvable"}, status=status.HTTP_404_NOT_FOUND)

    etudiant = stage.etudiant.etudiant
    if not etudiant.email:
        return Response({"error": "L'étudiant n'a pas d'adresse email"}, status=status.HTTP_400_BAD_REQUEST)

    # 🔹 Récupérer le body envoyé par le frontend
    body_text = request.data.get('body', '').strip()
    if not body_text:
        return Response({"error": "Le message est vide"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        send_mail(
            subject="Convention de stage",
            message=f"Bonjour {etudiant.prenom},\n\n{body_text}\n\nCordialement,\nL'administration",
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[etudiant.email],
            fail_silently=False,
        )
    except Exception as e:
        return Response({"error": f"Erreur lors de l'envoi de l'email : {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    return Response({"message": "Email de convention envoyé avec succès"}, status=status.HTTP_200_OK)





import pandas as pd
from django.contrib.auth.hashers import make_password
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import CustomUser, Etudiant, EtudiantData

@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def importer_etudiant(request):
    """
    Importe des étudiants depuis un fichier Excel.
    Réservé aux administrateurs uniquement.
    """
    file = request.FILES.get('file')
    if not file:
        return Response({"error": "Aucun fichier fourni"}, status=status.HTTP_400_BAD_REQUEST)
    
    # Valider le fichier
    is_valid, error_message = validate_file_upload(file, allowed_extensions=['.xlsx', '.xls'], max_size_mb=10)
    if not is_valid:
        return Response({"error": error_message}, status=status.HTTP_400_BAD_REQUEST)

    try:
        df = pd.read_excel(file)

        for _, row in df.iterrows():
            matricule = str(row['matricule']).strip()
            nom_prenom = str(row['nom_prenom']).strip()
            idProgramme = str(row['idProgramme']).strip()
            moyenne = float(row['moyenne'])
            annee = int(row['annee'])
            niveau = int(row['niveau'])

           

            # Créer ou récupérer l'utilisateur
            email = f"{matricule}@supnum.mr"
            user, created_user = CustomUser.objects.get_or_create(
                username=matricule,
                defaults={
                    'email': email,
                    'password': make_password(matricule),
                    'user_type': 'etudiant',
                    'first_name': nom_prenom,
                   
                }
            )

            # Créer ou récupérer l'étudiant
            etudiant, created_etudiant = Etudiant.objects.get_or_create(
                matricule=matricule,
                defaults={
                    'nom': nom_prenom,
                    'prenom': nom_prenom,
                    'email': email,
                    'niveau': f"L{niveau}",
                    'user': user,
                }
            )

            # Créer les données pour l'année
            EtudiantData.objects.get_or_create(
                etudiant=etudiant,
                annee=annee,
                defaults={
                    'idProgramme': idProgramme,
                    'moyenne': moyenne,
                    'niveau': niveau
                }
            )

        logger.info(f"Importation terminée: {len(df)} étudiants traités")
        return Response({"success": "Importation terminée avec succès"})

    except Exception as e:
        logger.error(f"Erreur lors de l'importation: {str(e)}", exc_info=True)
        return Response({"error": "Erreur lors de l'importation. Veuillez vérifier le format du fichier."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)



@api_view(['POST'])
def getStudentsSpecialiteNiveau(request  , niveau):
    if request.method== 'POST':
        specialite = request.data.get('specialite')  # attention, juste 'specialite', pas 'specialite[]'
        print(request.data)
        if specialite and isinstance(specialite, list) and isinstance(specialite[0], list):
             specialite = specialite[0]
        print(f"specialite  01  {specialite}")
        if not specialite:
           return Response({"error": "Liste de spécialités manquante"}, status=400)
        
        last_year = EtudiantData.objects.aggregate(Max('annee'))['annee__max']
        etd = EtudiantData.objects.filter(annee=last_year  , idProgramme__in=specialite, niveau=niveau).all()
        ser=EtudiantDataSerializer(etd , many=True)
        print(ser.data)
        return Response(ser.data)


@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def assign_students_to_offer(request, pk):
    """
    Assigner des étudiants à une offre pour que l'entreprise puisse voir leur CV.
    """
    print(request.data)
    student_ids = request.data.get('student_ids', []) or request.data.get('student_ids[]', [])

    print(student_ids)

    if not student_ids:
        return Response({"error": "Aucun étudiant sélectionné"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        offre = OffreStage.objects.get(pk=pk)
    except OffreStage.DoesNotExist:
        return Response({"error": "Offre introuvable"}, status=status.HTTP_404_NOT_FOUND)

    created = []
    for student_id in student_ids:
        try:
            etudiant = EtudiantData.objects.get(id=student_id)
        except EtudiantData.DoesNotExist:
            continue

        # Créer l'enregistrement si n'existe pas déjà
        obj, created_flag = OffreEtudiant.objects.get_or_create(
            etudiant=etudiant,
            offre=offre
        )
        if created_flag:
            created.append(obj.id)

    return Response({
        "message": f"{len(created)} étudiants assignés à l'offre",
        "offre_etudiant_ids": created
    }, status=status.HTTP_201_CREATED)

@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def assign_students_to_stages(request, pk):
    """
    Assigner des étudiants à un stage spécifique.
    """
    print(request.data)
    # student_ids = request.data.get('student_ids', [])
    student_ids = request.data.get('student_ids', []) or request.data.get('student_ids[]', [])

    if not student_ids:
        return Response({"error": "Aucun étudiant sélectionné"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        offrestage = OffreStage.objects.get(pk=pk)
    except OffreStage.DoesNotExist:
        return Response({"error": "Stage introuvable"}, status=status.HTTP_404_NOT_FOUND)

    created = []
    for student_id in student_ids:
        try:
            etudiant = EtudiantData.objects.get(id=student_id)
        except EtudiantData.DoesNotExist:
            continue

        # Créer l'enregistrement si n'existe pas déjà
        obj, created_flag = Stage.objects.get_or_create(
            etudiant=etudiant,
            offre=offrestage,
            sujet_stage=offrestage.sujet_Stage,
            entreprise_nom=offrestage.entreprise.Entreprise_d_accueil,
            remunerer=offrestage.remunerer,
            contact_entrprise=offrestage.entreprise.email,
            nom_responsable_entrprise=offrestage.entreprise.Nom_premiere_personne_responsable,          
        )
        if created_flag:
            created.append(obj.id)

    return Response({
        "message": f"{len(created)} étudiants assignés au stage",
        "stage_etudiant_ids": created
    }, status=status.HTTP_201_CREATED)



from django.db import transaction
@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def assign_students_to_stage_with_company(request):
    data = request.data
    print(data)
    student_ids = request.data.get('studentIds') or request.data.get('studentIds[]', [])
    company_name = request.data.get('companyName')

    # Vérifications simples
    if not student_ids or not isinstance(student_ids, list):
        return Response({'error': 'studentIds doit être une liste non vide'}, status=status.HTTP_400_BAD_REQUEST)
    if not company_name:
        return Response({'error': 'Le nom de l\'entreprise est requis'}, status=status.HTTP_400_BAD_REQUEST)

    etudiants = EtudiantData.objects.filter(id__in=student_ids)
    if etudiants.count() != len(student_ids):
        return Response({'error': 'Certains étudiants n\'existent pas'}, status=status.HTTP_400_BAD_REQUEST)

    stages_created = []
    failed_students = []

    with transaction.atomic():
        for etudiant in etudiants:
            try:
                # Vérifier si un stage existe déjà
                if Stage.objects.filter(etudiant=etudiant).exists():
                    etudiant_name = f"{etudiant.etudiant.nom} {etudiant.etudiant.prenom}"
                    failed_students.append({
                        'student_id': etudiant.id,
                        'name': etudiant_name,
                        'error': 'Un stage existe déjà pour cet étudiant'
                    })
                    continue

                # Créer le stage
                stage = Stage.objects.create(
                    etudiant=etudiant,
                    entreprise_nom=company_name
                )
                stages_created.append(stage)

            except Exception as e:
                failed_students.append({
                    'student_id': etudiant.id,
                    'name': f"{etudiant.etudiant.nom} {etudiant.etudiant.prenom}",
                    'error': str(e)
                })

    # Préparer la réponse
    if failed_students:
        return Response({
            'success': True,
            'message': f"{len(stages_created)} étudiants assignés, {len(failed_students)} échecs",
            'stages_created': StageSerializer(stages_created, many=True).data,
            'failed_students': failed_students
        }, status=status.HTTP_207_MULTI_STATUS)

    return Response({
        'success': True,
        'message': f"{len(stages_created)} étudiants assignés en stage chez {company_name}",
        'stages_created': StageSerializer(stages_created, many=True).data
    }, status=status.HTTP_201_CREATED)






@api_view(['POST'])
def sendEmailToEntreprise(request):
    """
    Envoyer un email à une entreprise avec TO, CC, CCI, sujet et corps.
    """
    data = request.data
    print(f"request data : {data}")

    # Récupération sécurisée des champs
    def get_first_or_list(key, default=None):
        """
        Si c'est une liste de QueryDict, retourne les éléments convertis en str
        """
        val = data.getlist(key) if hasattr(data, 'getlist') else data.get(key, default)
        if val is None:
            return []
        if isinstance(val, list):
            return [str(v) for v in val]
        return [str(val)]

    to_list = get_first_or_list('to') or get_first_or_list('to[]')
    cc_list = get_first_or_list('cc') or get_first_or_list('cc[]')
    cci_list = get_first_or_list('cci') or get_first_or_list('cci[]')
    students=data.get('students' , []) or  data.get('students[]' , [])
    
    etdata=EtudiantData.objects.filter(id__in=students)

    links = []
    for etd in etdata:
        # chaque étudiant a un share_token unique
        link = f"http://localhost:3000/partage-profil/{etd.etudiant.share_token}"
        links.append({"etudiant": f"{etd.etudiant.prenom} {etd.etudiant.nom}", "link": link})
    
    # subject et body doivent être des strings
    subject = data.get('subject', '')
    if isinstance(subject, list):  # QueryDict renvoie parfois ['Objet']
        subject = subject[0]

    body = data.get('body', '')
    if isinstance(body, list):
        body = body[0]

    # Vérification minimale
    if not to_list or not subject or not body:
        return Response({"error": "Les champs 'to', 'subject' et 'body' sont obligatoires."},
                        status=status.HTTP_400_BAD_REQUEST)
    
    try:
        body_with_links = data.get('body', '') + "\n\n" + "\n".join([f"{l['etudiant']}: {l['link']}" for l in links])
        email = EmailMessage(
            subject=subject,
            body=body_with_links,
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=to_list,
            cc=cc_list,
            bcc=cci_list,
        )
        email.send(fail_silently=False)

        return Response({"message": "Email envoyé avec succès !"}, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({"error": f"Erreur lors de l'envoi de l'email: {str(e)}"},
                        status=status.HTTP_500_INTERNAL_SERVER_ERROR)




# @api_view(['GET'])
# def statistque(request):
#     if request.method =='GET':
#         last_year = EtudiantData.objects.aggregate(Max('annee'))['annee__max']

#         semester= request.data.get('semester')
#         if semester =='S4':
#             std=EtudiantData.objects.filter(niveau=2) # dernie anne ajouter pour etduiant data
#         if semester =='S6':
#             std=EtudiantData.objects.filter(niveau=3) # dernie anne ajouter pour etduiant data
#         if semester =='S2':
#             std=EtudiantData.objects.filter(niveau=1) # dernie anne ajouter pour etduiant data
        


# from django.db.models import Count

# @api_view(['GET'])
# @permission_classes([AllowAny])
# def statistique_par_specialite(request):
#     semester = request.query_params.get('semester')

#     if semester == 'S2':
#         niveau = 1
#     elif semester == 'S4':
#         niveau = 2
#     elif semester == 'S6':
#         niveau = 3
#     else:
#         return Response(
#             {"error": "Semester invalide (S2, S4, S6)"},
#             status=400
#         )
#     last_year = EtudiantData.objects.aggregate(Max('annee'))['annee__max']
    
#     etudiants = EtudiantData.objects.filter(annee=last_year , niveau=niveau).select_related('etudiant').prefetch_related('stages')

#     stats = etudiants.values('idProgramme').annotate(
#         total=Count('id'),
#         avec_stage=Count('id', filter=Q(stages__isnull=False)),
#         sans_stage=Count('id', filter=Q(stages__isnull=True)),
#     )

#     result = []

#     for s in stats:
#         programme = s['idProgramme']
#         total = s['total']
#         avec_stage = s['avec_stage']

#         pourcentage = round((avec_stage / total) * 100, 2) if total > 0 else 0

#         # Détails étudiants par spécialité
#         etudiants_details = []
#         etudiants_prog = etudiants.filter(idProgramme=programme)

#         for e in etudiants_prog:
#             stage = getattr(e, 'stages', None)

#             etudiants_details.append({
#                 "id": e.id,
#                 "nom": e.etudiant.nom,
#                 "prenom": e.etudiant.prenom,
#                 "annee": e.annee,
#                 "moyenne": e.moyenne,
#                 "stage": {
#                     "existe": stage is not None,
#                     "statut": stage.statut if stage else "Pas de stage",
#                     "entreprise": stage.entreprise_nom if stage else None
#                 }
#             })

#         result.append({
#             "specialite": programme,
#             "total_etudiants": total,
#             "avec_stage": s['avec_stage'],
#             "sans_stage": s['sans_stage'],
#             "pourcentage_avec_stage": pourcentage,
#             "etudiants": etudiants_details
#         })

#     return Response(result)



# from django.db.models import Count, Q, Max

# @api_view(['GET'])
# @permission_classes([AllowAny])
# def statistique_par_specialite(request):
#     semester = request.query_params.get('semester')  # S2, S4, S6 ou None

#     # 1️⃣ récupérer la dernière année disponible
#     last_year = EtudiantData.objects.aggregate(Max('annee'))['annee__max']
#     if not last_year:
#         return Response({"error": "Aucune donnée d'étudiant trouvée."}, status=404)

#     # 2️⃣ filtrer par année
#     etudiants = EtudiantData.objects.filter(
#         annee=last_year
#     ).select_related('etudiant').prefetch_related('stages')

#     # 3️⃣ filtrer par semestre si fourni
#     niveau_map = {'S2': 1, 'S4': 2, 'S6': 3}
#     if semester:
#         niveau = niveau_map.get(semester)
#         if not niveau:
#             return Response({"error": "Semestre invalide (S2, S4, S6)"}, status=400)
#         etudiants = etudiants.filter(niveau=niveau)

#     # 4️⃣ définir les semestres à traiter
#     semestres = [1, 2, 3] if not semester else [niveau]

#     result = []

#     for niv in semestres:
#         etudiants_sem = etudiants.filter(niveau=niv)

#         stats = etudiants_sem.values('idProgramme').annotate(
#             total=Count('id'),
#             avec_stage=Count('id', filter=Q(stages__isnull=False)),
#             sans_stage=Count('id', filter=Q(stages__isnull=True)),
#         )

#         for s in stats:
#             programme = s['idProgramme']
#             total = s['total']
#             avec_stage = s['avec_stage']
#             pourcentage = round((avec_stage / total) * 100, 2) if total > 0 else 0

#             data = {
#                 "semestre": f"S{niv*2}",  # S2, S4, S6
#                 "specialite": programme,
#                 "total_etudiants": total,
#                 "avec_stage": avec_stage,
#                 "sans_stage": s['sans_stage'],
#                 "pourcentage_avec_stage": pourcentage
#             }

#             # 🔹 Ajouter les détails uniquement si un semestre est choisi
#             if semester:
#                 etudiants_details = []
#                 etudiants_prog = etudiants_sem.filter(idProgramme=programme)
#                 for e in etudiants_prog:
#                     stage = getattr(e, 'stages', None)
#                     etudiants_details.append({
#                         "matricule": e.etudiant.matricule if hasattr(e.etudiant, 'matricule') else None,
#                         "nom": e.etudiant.nom,
#                         "prenom": e.etudiant.prenom,
#                         "specialite": e.idProgramme,
#                         "has_stage": stage is not None
#                     })
#                 data["etudiants"] = etudiants_details

#             result.append(data)

#     return Response(result)


from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from django.db.models import Count, Q, Max

# @api_view(['GET'])
# @permission_classes([AllowAny])
# def statistique_par_specialite(request):
#     semester = request.query_params.get('semester')  # S2, S4, S6 ou None
#     specialite_filter = request.query_params.get('specialite')  # DSI, RSS, TWIN, AUTRE ou None

#     # 1️⃣ récupérer la dernière année disponible
#     last_year = EtudiantData.objects.aggregate(Max('annee'))['annee__max']
#     if not last_year:
#         return Response({"error": "Aucune donnée d'étudiant trouvée."}, status=404)

#     # 2️⃣ filtrer par année
#     etudiants = EtudiantData.objects.filter(
#         annee=last_year
#     ).select_related('etudiant').prefetch_related('stages')

#     # 3️⃣ filtrer par semestre si fourni
#     niveau_map = {'S2': 1, 'S4': 2, 'S6': 3}
#     if semester:
#         niveau = niveau_map.get(semester)
#         if not niveau:
#             return Response({"error": "Semestre invalide (S2, S4, S6)"}, status=400)
#         etudiants = etudiants.filter(niveau=niveau)

#     # 4️⃣ filtrer par spécialité si fourni
#     if specialite_filter:
#         etudiants = etudiants.filter(idProgramme=specialite_filter)

#     # 5️⃣ définir les semestres à traiter
#     semestres = [1, 2, 3] if not semester else [niveau]

#     result = []
#     # t = {"annee": last_year}
#     # result.append(t)

#     for niv in semestres:
#         etudiants_sem = etudiants.filter(niveau=niv)

#         stats = etudiants_sem.values('idProgramme').annotate(
#             total=Count('id'),
#             avec_stage=Count('id', filter=Q(stages__isnull=False)),
#             sans_stage=Count('id', filter=Q(stages__isnull=True)),
#         )

#         for s in stats:
#             programme = s['idProgramme']
#             total = s['total']
#             avec_stage = s['avec_stage']
#             pourcentage = round((avec_stage / total) * 100, 2) if total > 0 else 0

#             data = {
#                 "semestre": f"S{niv*2}",  # S2, S4, S6
#                 "specialite": programme,
#                 "total_etudiants": total,
#                 "avec_stage": avec_stage,
#                 "sans_stage": s['sans_stage'],
#                 "pourcentage_avec_stage": pourcentage,
#                 "annee":last_year
#             }

#             # 🔹 Ajouter les détails uniquement si un semestre est choisi
#             if semester:
#                 etudiants_details = []
#                 etudiants_prog = etudiants_sem.filter(idProgramme=programme)
#                 for e in etudiants_prog:
#                     stage = getattr(e, 'stages', None)
#                     etudiants_details.append({
#                         "matricule": e.etudiant.matricule if hasattr(e.etudiant, 'matricule') else None,
#                         "specialite": e.idProgramme,
#                         "has_stage": stage is not None
#                     })
#                 data["etudiants"] = etudiants_details

#             result.append(data)

#     return Response(result)

from django.db.models import Count, Q
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from .models import EtudiantData

@api_view(['GET'])
@permission_classes([AllowAny])
def statistique_par_specialite(request):
    semester = request.query_params.get('semester')  # S2, S4, S6 ou None
    specialite_filter = request.query_params.get('specialite')  # DSI, RSS, DWM ou None
    year_filter = request.query_params.get('year')  # Année spécifique ou None

    # 1️⃣ Récupérer toutes les années disponibles
    all_years = EtudiantData.objects.order_by('-annee').values_list('annee', flat=True).distinct()
    
    if not all_years:
        return Response({"error": "Aucune donnée d'étudiant trouvée."}, status=404)
    
    # 2️⃣ Déterminer l'année cible
    if year_filter:
        # Utiliser l'année spécifiée
        try:
            target_year = int(year_filter)
            if target_year not in all_years:
                return Response({"error": f"Année {year_filter} non trouvée."}, status=400)
        except ValueError:
            return Response({"error": "Année invalide."}, status=400)
    else:
        # Prendre la dernière année par défaut
        target_year = all_years[0]

    # 3️⃣ Filtrer par cette année
    etudiants = EtudiantData.objects.filter(
        annee=target_year
    ).select_related('etudiant').prefetch_related('stages')

    # 4️⃣ Filtrer par semestre si fourni
    niveau_map = {'S2': 1, 'S4': 2, 'S6': 3}
    if semester:
        niveau = niveau_map.get(semester)
        if not niveau:
            return Response({"error": "Semestre invalide (S2, S4, S6)"}, status=400)
        etudiants = etudiants.filter(niveau=niveau)

    # 5️⃣ Filtrer par spécialité si fourni
    if specialite_filter:
        etudiants = etudiants.filter(idProgramme=specialite_filter)

    # 6️⃣ Définir les semestres à traiter
    semestres = [1, 2, 3] if not semester else [niveau_map.get(semester)]

    result = []
    
    for niv in semestres:
        etudiants_sem = etudiants.filter(niveau=niv)
        
        # Vérifier s'il y a des étudiants dans ce semestre
        if not etudiants_sem.exists():
            continue
            
        stats = etudiants_sem.values('idProgramme').annotate(
            total=Count('id'),
            avec_stage=Count('id', filter=Q(stages__isnull=False)),
            sans_stage=Count('id', filter=Q(stages__isnull=True)),
        )

        for s in stats:
            programme = s['idProgramme']
            total = s['total']
            avec_stage = s['avec_stage']
            pourcentage = round((avec_stage / total) * 100, 2) if total > 0 else 0
            
            data = {
                "semestre": f"S{niv*2}",  # S2, S4, S6
                "specialite": programme,
                "total_etudiants": total,
                "avec_stage": avec_stage,
                "sans_stage": s['sans_stage'],
                "pourcentage_avec_stage": pourcentage,
                "annee": target_year  # Retourner l'année utilisée
            }

            # Ajouter les détails uniquement si un semestre est choisi
            if semester:
                etudiants_details = []
                etudiants_prog = etudiants_sem.filter(idProgramme=programme)
                for e in etudiants_prog:
                    stage = getattr(e, 'stages', None)  # Vérifier s'il y a au moins un stage
                    etudiants_details.append({
                        "matricule": e.etudiant.matricule if hasattr(e.etudiant, 'matricule') else None,
                        "specialite": e.idProgramme,
                        "has_stage":  stage is not None
                    })
                data["etudiants"] = etudiants_details

            result.append(data)

    # Ajouter la liste des années disponibles dans la réponse
    response_data = {
        "data": result,
        "metadata": {
            "annee_courante": target_year,
            "annees_disponibles": list(all_years),
            "total_groupes": len(result),
            "filtres_appliques": {
                "semestre": semester,
                "specialite": specialite_filter,
                "annee": year_filter
            }
        }
    }

    return Response(response_data)

# Nouvelle vue pour récupérer uniquement les années disponibles
@api_view(['GET'])
@permission_classes([AllowAny])
def get_years_available(request):
    years = EtudiantData.objects.order_by('-annee').values_list('annee', flat=True).distinct()
    return Response(list(years))


import os
import zipfile
from io import BytesIO
from django.http import HttpResponse
from django.utils.timezone import now
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from .models import EtudiantData


@api_view(['GET'])
@permission_classes([AllowAny])
def export_unplaced_students_cv(request):
    last_year = now().year - 1

    semester = request.GET.get('semester')
    specialite = request.GET.get('specialite')

    # 🔹 Étudiants de l'année précédente SANS stage
    queryset = EtudiantData.objects.filter(
        annee=last_year,
        stages__isnull=True
    )

    # 🔹 Filtres dynamiques
    niveau_map = {'S2': 1, 'S4': 2, 'S6': 3}
    if semester:
        niveau = niveau_map.get(semester)
        if not niveau:
            return Response({"error": "Semestre invalide (S2, S4, S6)"}, status=400)
        queryset = queryset.filter(niveau=niveau)

    if specialite:
        queryset = queryset.filter(idProgramme=specialite)

    zip_buffer = BytesIO()

    with zipfile.ZipFile(zip_buffer, 'w', zipfile.ZIP_DEFLATED) as zip_file:
        for etud_data in queryset.select_related('etudiant'):
            etud = etud_data.etudiant
            if etud.cv:
                ext = os.path.splitext(etud.cv.name)[1]
                filename = f"{etud.matricule}_{etud_data.idProgramme}{ext}"
                zip_file.writestr(filename, etud.cv.read())

    zip_buffer.seek(0)

    response = HttpResponse(zip_buffer, content_type='application/zip')
    response['Content-Disposition'] = (
        f'attachment; filename=etudiants_sans_stage_{last_year}.zip'
    )
    return response



# @api_view(['GET'])
# @permission_classes([AllowAny])
# def export_unplaced_students_cv(request):
#     last_year = now().year - 1

#     etudiants_last_year = EtudiantData.objects.filter(annee=last_year)
#     etudiants_sans_stage = etudiants_last_year.filter(stages__isnull=True)

#     zip_buffer = BytesIO()
#     with zipfile.ZipFile(zip_buffer, 'w') as zip_file:
#         for etud_data in etudiants_sans_stage:
#             etud = etud_data.etudiant
#             if etud.cv:
#                 ext = os.path.splitext(etud.cv.name)[1]
#                 filename = f"{etud.matricule}_{etud_data.idProgramme}{ext}"
#                 zip_file.writestr(filename, etud.cv.read())

#     zip_buffer.seek(0)
#     response = HttpResponse(zip_buffer, content_type='application/zip')
#     response['Content-Disposition'] = f'attachment; filename=etudiants_sans_stage_{last_year}.zip'
#     return response


@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def importer_Entreprise(request):
    """
    Importe des entreprises depuis un fichier Excel.
    Réservé aux administrateurs uniquement.
    """
    file = request.FILES.get('file')
    if not file:
        return Response({"error": "Aucun fichier fourni"}, status=status.HTTP_400_BAD_REQUEST)
    
    # Valider le fichier
    is_valid, error_message = validate_file_upload(file, allowed_extensions=['.xlsx', '.xls'], max_size_mb=10)
    if not is_valid:
        return Response({"error": error_message}, status=status.HTTP_400_BAD_REQUEST)

    try:
        df = pd.read_excel(file)

        # Normalisation des colonnes
        df.columns = df.columns.str.strip()                    # supprime espaces début/fin
        df.columns = df.columns.str.replace("’", "'")         # apostrophe spéciale → simple '
        df.columns = df.columns.str.replace("\u200b", "")     # supprime caractères invisibles

        # Colonnes attendues
        required_columns = [
            "Entreprise d'accueil",
            "Nom de la première personne responsable",
            "Tel",
            "Email",
            "Fonction",
            "Commentaire",
            "Accord Convention"
        ]

        for col in required_columns:
            if col not in df.columns:
                return Response({"error": f"Colonne manquante: {col}"}, status=status.HTTP_400_BAD_REQUEST)

        for _, row in df.iterrows():
            Entreprise_d_accueil = str(row.get("Entreprise d'accueil", "")).strip()
            Nom_premiere_personne_responsable = str(row.get('Nom de la première personne responsable', '')).strip()
            tel = str(row.get('Tel', '')).strip()
            email = str(row.get('Email', '')).strip()
            fonction = str(row.get('Fonction', '')).strip()
            commentaire = str(row.get('Commentaire', '')).strip()
            accord_Convention = str(row.get('Accord Convention', '')).strip()

            if not email:
                continue  # on ignore les lignes sans email

            # Créer ou récupérer l'utilisateur
            user, created_user = CustomUser.objects.get_or_create(
                username=email,
                defaults={
                    'email': email,
                    'password': make_password(email),
                    'user_type': 'entreprise',
                    'first_name': Nom_premiere_personne_responsable,
                }
            )

            # Créer ou récupérer l'entreprise
            entreprise, created_entreprise = Entreprise.objects.get_or_create(
                email=email,
                defaults={
                    'Entreprise_d_accueil': Entreprise_d_accueil,
                    'Nom_premiere_personne_responsable': Nom_premiere_personne_responsable,
                    'email': email,
                    'tel': tel,
                    'fonction': fonction,
                    'commentaire': commentaire,
                    'accord_Convention': accord_Convention,
                    'user': user,
                }
            )

        logger.info(f"Importation terminée: {len(df)} entreprises traitées")
        return Response({"success": "Importation terminée avec succès"})

    except Exception as e:
        logger.error(f"Erreur lors de l'importation: {str(e)}", exc_info=True)
        return Response({"error": "Erreur lors de l'importation. Veuillez vérifier le format du fichier."},
                        status=status.HTTP_500_INTERNAL_SERVER_ERROR)








@api_view(['POST'])
def importer_Teacher(request):
    """
    Importer les enseignants depuis un fichier Excel contenant uniquement la colonne 'nom'.
    """
    # Vérifier qu’un fichier est présent
    excel_file = request.FILES.get('file')
    if not excel_file:
        return Response({'error': 'Fichier requis'}, status=400)

    try:
        # Lire le fichier Excel
        df = pd.read_excel(excel_file)

        # Vérifier que la colonne 'nom' existe
        if 'nom' not in df.columns:
            return Response({'error': "La colonne 'nom' est requise"}, status=400)

        # Ajouter chaque enseignant dans la base si il n'existe pas déjà
        created = 0
        for nom in df['nom']:
            nom = str(nom).strip()  # Nettoyer les espaces
            if nom and not Enseignant.objects.filter(nom__iexact=nom).exists():
                Enseignant.objects.create(nom=nom)
                created += 1

        # Retourner tous les enseignants
        enseignants = list(Enseignant.objects.values('id', 'nom'))

        return Response({
            'message': f'{created} enseignants ajoutés',
            'results': enseignants,
            'pagination': {'count': len(enseignants)}
        })

    except Exception as e:
        return Response({'error': str(e)}, status=500)





@api_view(['GET', 'POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def get_teachers(request):
    # Récupérer les paramètres
    if request.method == 'GET':
        # level = request.GET.get('level', '').strip()
        # stage_filter = request.GET.get('stage', '').strip().lower()  # true / false
        # search = request.GET.get('search', '').strip()
        # specialite = request.GET.get('specialite', '').strip()

        # Dernière année pour chaque étudiant
        # latest_annee = EtudiantData.objects.filter(
        #     etudiant=OuterRef('etudiant')
        # ).order_by('-annee').values('annee')[:1]

        # queryset = EtudiantData.objects.filter(
        #     annee=Subquery(latest_annee)
        # ).select_related('etudiant')

        # Filtrer par spécialité
        # if specialite:
        #     queryset = queryset.filter(idProgramme=specialite)

        # Filtrer par niveau
        # if level:
        #     queryset = queryset.filter(niveau=level)

        # Filtrer par stage en cours
        # if stage_filter in ['true', 'false']:
        #     stage_en_cours = Stage.objects.filter(
        #         etudiant=OuterRef('pk')
        #     )
        #     queryset = queryset.annotate(has_stage=Exists(stage_en_cours))
        #     if stage_filter == 'true':
        #         queryset = queryset.filter(has_stage=True)
        #     elif stage_filter == 'false':
        #         queryset = queryset.filter(has_stage=False)

        # Filtre recherche
        # if search:
        #     queryset = queryset.filter(
        #         Q(etudiant__nom__icontains=search) |
        #         Q(etudiant__prenom__icontains=search) |
        #         Q(etudiant__email__icontains=search) |
        #         Q(etudiant__matricule__icontains=search)
        #     )
        teachers= Enseignant.objects.all()
        # Pagination
        # paginator = StandardResultsSetPagination()
        # result_page = paginator.paginate_queryset(teachers, request)

        # Sérialisation
        serializer = TeacherSerializer(teachers, many=True, context={'request': request})

        # return paginator.get_paginated_response(serializer.data)
        return Response(serializer.data)
    if request.method == 'POST':
         ser=TeacherSerializer(data=request.data)
         if ser.is_valid():
             ser.save()
             return Response(ser.data)
         else :
             return Response(ser.errors)
    




@api_view(['GET'])
def get_teacher_stages(request, pk):
    """
    Récupère le nombre de stages encadrés par un enseignant et les détails par année.
    """
    try:
        teacher = Enseignant.objects.get(pk=pk)
    except Enseignant.DoesNotExist:
        return Response({"error": "Enseignant non trouvé"}, status=status.HTTP_404_NOT_FOUND)
    
    # Récupère tous les stages encadrés par cet enseignant
    stages = Stage.objects.filter(enseignant=teacher)

    # Nombre total de stages encadrés
    total_stages = stages.count()

    # Détails par année
    stages_by_year = stages.values('etudiant__annee').annotate(nb_stages=Count('id'))

    # On transforme pour avoir un format plus clair
    details_par_annee = [
        {"annee": entry['etudiant__annee'], "nombre_stages": entry['nb_stages']}
        for entry in stages_by_year
    ]

    return Response({
        "enseignant": f"{teacher.nom} {teacher.prenom}",
        "total_stages_encadres": total_stages,
        "details_par_annee": details_par_annee,
    })








@api_view(['POST'])
def assignerTeacherToStudents(request):
    try:
        print(request.data)  # pour debug

        # PAS de 'payload', on récupère directement
        students = request.data.get('students', [])
        teacher_id = request.data.get('teacher')

        if not students or not teacher_id:
            return Response(
                {"error": "students et teacher sont requis"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Vérifier que l'enseignant existe
        try:
            enseignant = Enseignant.objects.get(id=teacher_id)
        except Enseignant.DoesNotExist:
            return Response(
                {"error": "Enseignant introuvable"},
                status=status.HTTP_404_NOT_FOUND
            )

        updated_stages = []
        errors = []

        for item in students:
            stage_id = item.get('idStage')

            if not stage_id:
                errors.append({"error": "idStage manquant"})
                continue

            try:
                stage = Stage.objects.get(id=stage_id)
                stage.enseignant = enseignant
                stage.save()
                updated_stages.append(stage_id)
            except Stage.DoesNotExist:
                errors.append({
                    "stage_id": stage_id,
                    "error": "Stage introuvable"
                })

        return Response(
            {
                "message": "Affectation terminée",
                "enseignant": enseignant.nom,
                "stages_mis_a_jour": list(set(updated_stages)),  # éviter doublons
                "erreurs": errors
            },
            status=status.HTTP_200_OK
        )

    except Exception as e:
        return Response(
            {"error": str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
