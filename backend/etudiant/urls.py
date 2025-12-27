from django.urls import  path

from etudiant import views


urlpatterns = [
    path('offers/' , views.getOffers),
    path('stages/' , views.getStage),
     path('profil/' , views.profil),
    
]