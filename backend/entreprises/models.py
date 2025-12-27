from django.db import models
from account.models import User


class StatutOffre(models.TextChoices):
    OUVERTE = 'OUVERTE', 'Ouverte'
    FERMEE = 'FERMEE', 'Fermée'


class Entreprise(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)

    nom = models.CharField(max_length=150)
    secteur = models.CharField(max_length=100)
    adresse = models.CharField(max_length=255)
    telephone = models.CharField(max_length=20)
    description = models.TextField()

    def __str__(self):
        return self.nom


class OffreStage(models.Model):
    entreprise = models.ForeignKey(
        Entreprise,
        on_delete=models.CASCADE,
        related_name='offres'
    )

    titre = models.CharField(max_length=150)
    description = models.TextField()
    domaine = models.CharField(max_length=100)
    date_debut = models.DateField()
    date_fin = models.DateField()
    statut = models.CharField(
        max_length=10,
        choices=StatutOffre.choices
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titre
