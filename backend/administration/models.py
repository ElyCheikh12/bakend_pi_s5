from django.db import models
from account.models import User
from etudiants.models import Etudiant
from entreprises.models import Entreprise, OffreStage


class Administrateur(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)

    nom = models.CharField(max_length=100)
    prenom = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.prenom} {self.nom}"


class StatutStage(models.TextChoices):
    EN_COURS = 'EN_COURS', 'En cours'
    TERMINE = 'TERMINE', 'Terminé'
    ARCHIVE = 'ARCHIVE', 'Archivé'


class Stage(models.Model):
    etudiant = models.ForeignKey(Etudiant, on_delete=models.CASCADE)
    entreprise = models.ForeignKey(Entreprise, on_delete=models.CASCADE)
    offre_stage = models.ForeignKey(OffreStage, on_delete=models.CASCADE)

    date_debut = models.DateField()
    date_fin = models.DateField()
    statut = models.CharField(
        max_length=15,
        choices=StatutStage.choices
    )

    def __str__(self):
        return f"Stage {self.id}"


class StatutConvention(models.TextChoices):
    SOUMISE = 'SOUMISE', 'Soumise'
    VALIDEE = 'VALIDEE', 'Validée'
    REFUSEE = 'REFUSEE', 'Refusée'


class ConventionStage(models.Model):
    stage = models.OneToOneField(Stage, on_delete=models.CASCADE)

    fichier_path = models.CharField(max_length=255)
    date_soumission = models.DateField()
    statut = models.CharField(
        max_length=10,
        choices=StatutConvention.choices
    )


class AttestationStage(models.Model):
    stage = models.OneToOneField(Stage, on_delete=models.CASCADE)

    fichier_path = models.CharField(max_length=255)
    date_soumission = models.DateField()


class Note(models.Model):
    stage = models.OneToOneField(Stage, on_delete=models.CASCADE)

    note_entreprise = models.FloatField()
    note_jury = models.FloatField()
    commentaire = models.TextField()
