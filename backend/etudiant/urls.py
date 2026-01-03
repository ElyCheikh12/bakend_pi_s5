from django.urls import  path

from etudiant import views


urlpatterns = [
    path('offers/' , views.getOffers),
    path('stages/' , views.getStage),
    path('profil/' , views.profil),
    path('profilPartage/<int:pk>/' , views.profilPartage),
    path('uploadFileAttestationConvention/' , views.uploadFileAttestationConvention),
    path('postuleroffre/<int:pk>/' , views.postuler_offre),
    path('experiences/bulk_create/' , views.bulk_create_experiences),
    path('addStudentToStage/' , views.addStudentToStage)
    
]