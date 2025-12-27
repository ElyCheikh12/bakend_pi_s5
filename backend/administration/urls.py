from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    AdministrateurViewSet,
    StageViewSet,
    NoteViewSet,
    ConventionStageViewSet,
    AttestationStageViewSet
)

router = DefaultRouter()
router.register(r'administrateurs', AdministrateurViewSet)
router.register(r'stages', StageViewSet)
router.register(r'notes', NoteViewSet)
router.register(r'conventions', ConventionStageViewSet)
router.register(r'attestations', AttestationStageViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
