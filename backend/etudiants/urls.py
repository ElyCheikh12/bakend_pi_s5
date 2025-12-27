from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import EtudiantViewSet, PartageProfilViewSet

router = DefaultRouter()
router.register(r'etudiants', EtudiantViewSet)
router.register(r'partages', PartageProfilViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
