from django.urls import  path

from etudiant import views


urlpatterns = [
    path('offers/' , views.getOffers),
    path('stages/' , views.getStage),
    path('profil/' , views.profil),
    path('profilPartage/<etd>/' , views.profilPartage),
    path('uploadFileAttestationConvention/' , views.uploadFileAttestationConvention),
    path('postuleroffre/<int:pk>/' , views.postuler_offre),
    path('experiences/bulk_create/' , views.bulk_create_experiences),
    path('addStudentToStage/' , views.addStudentToStage) ,
    path('stages/<int:stage_id>/update-document/', views.update_document_stage),
    path('stages/<int:stage_id>/delete-document/',views. delete_document_stage),
    path('stages/<int:stage_id>/update-plage-paiement/',views. update_plage_paiement),
    
]