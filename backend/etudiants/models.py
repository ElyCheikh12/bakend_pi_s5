from django.db import models
from account.models import User
from entreprises.models import Entreprise


class Etudiant(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)

    nom = models.CharField(max_length=100)
    prenom = models.CharField(max_length=100)
    niveau = models.CharField(max_length=50)
    specialite = models.CharField(max_length=100)
    telephone = models.CharField(max_length=20)
    cv_path = models.CharField(max_length=255)

    def __str__(self):
        return f"{self.prenom} {self.nom}"


class PartageProfil(models.Model):
    etudiant = models.ForeignKey(
        Etudiant,
        on_delete=models.CASCADE
    )
    entreprise = models.ForeignKey(
        Entreprise,
        on_delete=models.CASCADE
    )
    date_partage = models.DateField()

    def __str__(self):
        return f"{self.etudiant} -> {self.entreprise}"
