from django.urls import path
from . import views
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
urlpatterns = [

    
    path('api/token/', views.MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('user_profil/' , views.user_profile),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('create_user/', views.create_user),
    path('envoyeMessage/attestation/<int:pk>/' , views.sendMessageAttestation),
    path('envoyeMessage/convention/<int:pk>/' , views.sendMessageConvention),
    
    # path('me/' , views.me),

    # Étudiants

    path('etudiants/', views.etudiants_list),
    path('etudiants/<int:pk>/', views.etudiant_detail),

    # Entreprises
    path('entreprises/', views.entreprises_list),
    path('entreprises/<int:pk>/', views.entreprise_detail),
 path('entreprises_reaison_id/', views.entreprises_reaison_id),
    
     
    # Administrateurs
    path('administrateurs/', views.administrateurs_list),
    path('administrateurs/<int:pk>/', views.administrateur_detail),

    # Offres
    path('offres/', views.offres_list),
    path('offresEntreprise/', views.offresEntreprise),
    path('offresEtudiant/', views.offresEtudiant),
    # path('offresEtudiant/<int:pk>/', views.offresEtudiant),
    path('offres/<int:pk>/status/', views.update_offer_status, name='update-offer-status'),
    
    path('offres/<int:pk>/', views.offre_detail),


    # Stages
    path('stages/', views.stages_list),
    path('stages/<int:pk>/', views.stage_detail),

    # Conventions
    path('conventions/', views.conventions_list),
    path('conventions/<int:pk>/', views.convention_detail),

    # Attestations
    path('attestations/', views.attestations_list),
    path('attestations/<int:pk>/', views.attestation_detail),

    path('importer_etudiants/' , views.importer_etudiant) ,
    path('getStudentsSpecialiteNiveau/<niveau>/' , views.getStudentsSpecialiteNiveau) ,
    path('offers/<int:pk>/assign_students/', views.assign_students_to_offer),
    path('stage/<int:pk>/assign_students/' , views.assign_students_to_stages),
    path('assign_students_to_stage_with_company/' , views.assign_students_to_stage_with_company),

    path('sendEmailToEntreprise/' , views.sendEmailToEntreprise),
    path('statistique_par_specialite/', views.statistique_par_specialite) ,
    
    path('years/', views.get_years_available) ,
    path('export_unplaced_students_cv/' , views.export_unplaced_students_cv),
    path('importer_Entreprise/' , views.importer_Entreprise) ,
    path('importer_Teacher/' , views.importer_Teacher) ,
    path('teachers/' , views.get_teachers) ,
    path('teachers/<int:pk>/' , views.get_teacher_stages) ,
     path('assignerTeacherToStudents/' , views.assignerTeacherToStudents) ,

    

]
