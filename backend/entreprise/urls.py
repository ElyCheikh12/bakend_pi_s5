
from django.urls import path

from entreprise import views

urlpatterns =[
  
  path('offers/', views.offres_list),
  path('etudiantIntersedOffre/<int:pk>/', views.etudiantIntersedOffre, name='offres-etudiant'),
    path('acceptedStudentsOffre/<int:pk>/', views.acceptedStudentsOffre, name='offres-etudiant'),
    path('stages/' , views.getStagaire ),
    path('entreprise/' , views.entreprise ),
    path('addnoteEntreprise/<int:pk>/' , views.addnoteEntreprise),
   



  
 ]