from django.db import models

from django.db import models

import uuid

from django.contrib.auth.models import AbstractUser
from django.db import models

from django.contrib.auth.models import AbstractUser
from django.db import models
from django.contrib.auth.models import Group, Permission

class CustomUser(AbstractUser):
    USER_TYPE_CHOICES = (
        ('etudiant', 'Étudiant'),
        ('entreprise', 'Entreprise'),
        ('admin', 'Administrateur'),
    )
    user_type = models.CharField(max_length=20, choices=USER_TYPE_CHOICES)
    
    # Évite les conflits avec auth.User
    groups = models.ManyToManyField(
        Group,
        verbose_name='groups',
        blank=True,
        related_name='customuser_set',  # <--- ici
        related_query_name='customuser'
    )
    user_permissions = models.ManyToManyField(
        Permission,
        verbose_name='user permissions',
        blank=True,
        related_name='customuser_permissions_set',  # <--- ici
        related_query_name='customuser_permissions'
    )


# -----------------------------------
# Étudiant
# -----------------------------------

class Etudiant(models.Model):
    nom = models.CharField(max_length=100)
    prenom = models.CharField(max_length=100)
    photo= models.ImageField(upload_to='photos_etudiants/', null=True, blank=True)
    email = models.EmailField(unique=True , max_length=100)
    matricule=models.CharField(unique=True , max_length=100)
    niveau = models.CharField(max_length=10, choices=[('L1','L1'),('L2','L2'),('L3','L3')])
    competences = models.JSONField(default=list)
    cv = models.FileField(upload_to='cvs/' , null=True, blank=True)
    user = models.OneToOneField(CustomUser, on_delete=models.CASCADE, related_name='etudiant')
    description_generale = models.TextField(
        blank=True,
        null=True
    )
    share_token = models.UUIDField(default=uuid.uuid4, unique=True, editable=False)  # <- ajouté



class EtudiantExperience(models.Model):
    etudiant = models.ForeignKey(Etudiant, on_delete=models.CASCADE, related_name='experiences')
    titre = models.CharField(max_length=200)            
    description = models.TextField()
    date_debut = models.DateField()
    date_fin = models.DateField(null=True, blank=True)  
    current = models.BooleanField(default=False)       

    def __str__(self):
        return self.titre

class EtudiantData(models.Model):
    etudiant = models.ForeignKey(
        Etudiant,
        on_delete=models.CASCADE,
        related_name='donnees'
    )
    idProgramme = models.CharField(max_length=100)
    moyenne = models.FloatField()
    annee = models.IntegerField()
    niveau = models.IntegerField(choices=[(1,'L1'), (2,'L2'), (3,'L3')])
    
    class Meta:
        unique_together = ('etudiant', 'annee')  # Pas deux données pour la même année


# -----------------------------------
# Entreprise
# -----------------------------------
class Entreprise(models.Model):
    Entreprise_d_accueil=models.CharField(max_length=200)
    Nom_premiere_personne_responsable=models.CharField(max_length=200)
    tel=models.CharField(max_length=200)
    email = models.EmailField(unique=True)
    fonction = models.CharField(max_length=50)
    commentaire = models.CharField(max_length=100)
    accord_Convention=models.CharField(max_length=100)
    user = models.OneToOneField(CustomUser, on_delete=models.CASCADE, related_name='entreprise')


    def __str__(self):
        return self.Entreprise_d_accueil

# -----------------------------------
# Administrateur
# -----------------------------------
class Administrateur(models.Model):
    nom = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    user = models.OneToOneField(CustomUser, on_delete=models.CASCADE, related_name='admin')


    def __str__(self):
        return self.nom

# -----------------------------------
# Offre de stage
# -----------------------------------
class OffreStage(models.Model):
    sujet_Stage  = models.CharField(max_length=200)
    description = models.TextField()
    duree = models.CharField(max_length=50)
    technologie = models.JSONField(default=list)
    confirmation_stage=models.BooleanField(default=True)  
    delivrables_attendus=models.TextField( null=True , blank=True)
    nbre_stagaire=models.IntegerField()
    REMUNERATION_CHOICES = [
        ('remunere', 'Rémunéré (Avec gratification)'),
        ('non_remunere', 'Non rémunéré (Sans gratification)'),
        ('a_negocier', 'À négocier (À discuter avec l\'entreprise)'),
    ]
    remunerer = models.CharField(max_length=50, choices=REMUNERATION_CHOICES, default='non_remunere')
    comment_Postuler = models.TextField()
    commentaires = models.TextField()
    domaine = models.JSONField(default=list)
    niveauDemande = models.CharField(max_length=10, choices=[('1', 'L1'), ('2', 'L2'), ('3', 'L3')])
    entreprise = models.ForeignKey(Entreprise, on_delete=models.CASCADE, related_name='offres')
    date_creation = models.DateField(auto_now_add=True, null=True)
    status = models.CharField(max_length=10, choices=[('Public', 'Public'), ('Prive', 'Prive')], default='Prive')

    def __str__(self):
        return self.sujet_Stage
    
class OffreEtudiant(models.Model):
    etudiant = models.ForeignKey(EtudiantData, on_delete=models.CASCADE, related_name='offres_etudiant')
    offre = models.ForeignKey(OffreStage, on_delete=models.CASCADE, related_name='offres_etudiant')


class Enseignant (models.Model):
    nom = models.CharField(max_length=200)
    prenom=models.CharField(max_length=200)

# -----------------------------------
# Stage
# -----------------------------------
class Stage(models.Model):
    STATUT_CHOICES = [
        ('En attente', 'En attente'),
        ('En cours', 'En cours'),
        ('Terminé', 'Terminé'),
        ('Archivé', 'Archivé')
    ]
    etudiant = models.OneToOneField(EtudiantData, on_delete=models.CASCADE, related_name='stages')
    entreprise_nom = models.CharField(
        max_length=255,
        null=True,
        blank=True
    )
    offre= models.ForeignKey(OffreStage, null=True, on_delete=models.CASCADE, related_name='offre')
    statut = models.CharField(max_length=20, choices=STATUT_CHOICES, default='En attente')
    sujet_stage=models.CharField(max_length=150)
    enseignant=models.ForeignKey(Enseignant , null=True,
        blank=True ,on_delete=models.CASCADE, related_name='enseignant')
    remunerer=models.BooleanField(default=False)
    contact_entrprise=models.CharField(max_length=150)
    commentaire=models.CharField(max_length=150)
    nom_responsable_entrprise=models.CharField(max_length=150)
    plage_paiement=models.CharField(max_length=150 , default='pas Encors connait')
    noteEntreprise = models.FloatField(null=True, blank=True)
    noteJury = models.FloatField(null=True, blank=True)
    noteFinale = models.FloatField(null=True, blank=True)

    def calculerNoteFinale(self):
        if self.noteEntreprise is not None and self.noteJury is not None:
            self.noteFinale = (self.noteEntreprise + self.noteJury) / 2
            self.save()
        return self.noteFinale

    def archiverStage(self):
        self.statut = 'Archivé'
        self.save()

    def __str__(self):
        if self.offre:
            return f"{self.etudiant} - {self.offre.sujet_Stage}"
        elif self.entreprise_nom:
            return f"{self.etudiant} - {self.entreprise_nom}"
        else:
            return f"{self.etudiant} - Stage"

# -----------------------------------
# Convention de stage
# -----------------------------------
class ConventionStage(models.Model):
    stage = models.OneToOneField(Stage, on_delete=models.CASCADE, related_name='convention')
    fichier = models.FileField(upload_to='conventions/')
    estSignee = models.BooleanField(default=False)

# -----------------------------------
# Attestation de stage
# -----------------------------------
class AttestationStage(models.Model):
    stage = models.OneToOneField(Stage, on_delete=models.CASCADE, related_name='attestation')
    fichier = models.FileField(upload_to='attestations/')
    dateDepot = models.DateField(auto_now_add=True)

