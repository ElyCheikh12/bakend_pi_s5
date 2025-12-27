from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import EntrepriseViewSet, OffreStageViewSet

router = DefaultRouter()
router.register(r'entreprises', EntrepriseViewSet)
router.register(r'offres', OffreStageViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
