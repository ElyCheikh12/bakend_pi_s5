from adminnistrateur.models import  AttestationStage, ConventionStage, Etudiant, EtudiantData, EtudiantExperience, OffreEtudiant, OffreStage, Stage
from rest_framework import serializers

class OffreStageserializer(serializers.ModelSerializer):
    entreprise=serializers.CharField(source='entreprise.Entreprise_d_accueil')
    class Meta:
        model = OffreStage
        fields = [ 'id','entreprise' , 'sujet_Stage', 'description' , 'duree' , 'technologie', 'niveauDemande']
        



# class StageSerializer(serializers.ModelSerializer):
#     entrepriseName=serializers.CharField(source='offre.entreprise.raisonSociale')
#     titreOffre=serializers.CharField(source='offre.titre')
#     periode=serializers.CharField(source='offre.duree')
#     class Meta:
#         model = Stage
#         fields=['id' , 'periode' ,'entrepriseName', 'titreOffre' , 'noteEntreprise' , 'statut']

# class StageSerializer(serializers.ModelSerializer):
#     entreprise_nom = serializers.SerializerMethodField()
#     periode = serializers.CharField(source='offre.duree', read_only=True)
#     titreOffre=serializers.CharField(source='offre.sujet_Stage', read_only=True)
#     has_convention = serializers.SerializerMethodField()
#     has_attestation = serializers.SerializerMethodField()
#     attestation_url=serializers.SerializerMethodField()
#     class Meta:
#         model = Stage
#         fields = ['id',
#              'entreprise_nom', 'titreOffre', 'statut', 'periode',
#             'noteEntreprise', 'noteJury', 'noteFinale',
#             'has_convention', 'has_attestation'
# ]
   
    
#     def get_attestation_url(self, obj):

#     def get_entrepriseName(self, obj):
#         """Retourne le nom de l'entreprise depuis l'offre ou depuis entreprise_nom si pas d'offre"""
#         if obj.offre and obj.offre.entreprise:
#             return obj.offre.entreprise.Entreprise_d_accueil
#         return obj.entreprise_nom or 'Non spécifiée'
    
#     def get_has_convention(self, obj):
#         # True si la convention existe et est signée
#         return hasattr(obj, 'convention') and obj.convention.id

#     def get_has_attestation(self, obj):
#         # True si l'attestation existe
#         return hasattr(obj, 'attestation') and obj.attestation.id


class StageSerializer(serializers.ModelSerializer):
    entreprise_nom = serializers.SerializerMethodField()
    entrepriseName = serializers.SerializerMethodField()  # Ajouté pour compatibilité
    periode = serializers.CharField(source='offre.duree', read_only=True)
    titreOffre = serializers.CharField(source='offre.sujet_Stage', read_only=True)
    has_convention = serializers.SerializerMethodField()
    has_attestation = serializers.SerializerMethodField()
    attestation_url = serializers.SerializerMethodField()
    convention_url = serializers.SerializerMethodField()  # Ajouté pour téléchargement
    sujet_stage = serializers.CharField()  # Ajouté pour l'affichage
    contact_entrprise = serializers.CharField()  # Ajouté pour l'affichage
    nom_responsable_entrprise = serializers.CharField()  # Ajouté pour l'affichage
    plage_paiement = serializers.CharField(default='pas Encors connait')  # Ajouté
    remunerer = serializers.BooleanField(default=False)  # Ajouté
    commentaire = serializers.CharField(allow_blank=True, required=False)  # Ajouté
    
    # Pour l'encadrant académique
    enseignant_nom = serializers.SerializerMethodField()
    enseignant_prenom = serializers.SerializerMethodField()
    enseignant_email = serializers.SerializerMethodField()
    
    class Meta:
        model = Stage
        fields = [
            'id',
            'entreprise_nom', 
            'entrepriseName',  # Ajouté
            'titreOffre', 
            'statut', 
            'periode',
            'noteEntreprise', 
            'noteJury', 
            'noteFinale',
            'has_convention', 
            'has_attestation',
            'attestation_url',
            'convention_url',  # Ajouté
            'sujet_stage',  # Ajouté
            'contact_entrprise',  # Ajouté
            'nom_responsable_entrprise',  # Ajouté
            'plage_paiement',  # Ajouté
            'remunerer',  # Ajouté
            'commentaire',  # Ajouté
            'enseignant_nom',  # Ajouté
            'enseignant_prenom',  # Ajouté
            'enseignant_email',  # Ajouté
        ]
    
    def get_attestation_url(self, obj):
        """Retourne l'URL de téléchargement de l'attestation si elle existe"""
        if hasattr(obj, 'attestation') and obj.attestation.id:
            # Adaptez selon votre modèle d'attestation
            if hasattr(obj.attestation, 'fichier') and obj.attestation.fichier:
                request = self.context.get('request')
                if request:
                    return request.build_absolute_uri(obj.attestation.fichier.url)
                return f"http://127.0.0.1:8000{obj.attestation.fichier.url}" 
        return None
    
    def get_convention_url(self, obj):
        """Retourne l'URL de téléchargement de la convention si elle existe"""
        if hasattr(obj, 'convention') and obj.convention.id:
            # Adaptez selon votre modèle de convention
            if hasattr(obj.convention, 'fichier') and obj.convention.fichier:
                request = self.context.get('request')
                if request:
                    return request.build_absolute_uri(obj.convention.fichier.url)
                return f"http://127.0.0.1:8000{obj.convention.fichier.url}" 
        return None
    
    def get_entreprise_nom(self, obj):
        """Retourne le nom de l'entreprise"""
        if obj.offre and obj.offre.entreprise:
            return obj.offre.entreprise.Entreprise_d_accueil
        return obj.entreprise_nom or 'Non spécifiée'
    
    def get_entrepriseName(self, obj):
        """Alias pour compatibilité avec le frontend (camelCase)"""
        return self.get_entreprise_nom(obj)
    
    def get_has_convention(self, obj):
        """True si la convention existe et est signée"""
        # Vérifie si l'objet a une relation convention et si elle existe
        return hasattr(obj, 'convention') and obj.convention.id is not None
    
    def get_has_attestation(self, obj):
        """True si l'attestation existe"""
        # Vérifie si l'objet a une relation attestation et si elle existe
        return hasattr(obj, 'attestation') and obj.attestation.id is not None
    
    def get_enseignant_nom(self, obj):
        """Retourne le nom de l'enseignant encadrant"""
        if obj.enseignant:
            return obj.enseignant.nom
        return None
    
    def get_enseignant_prenom(self, obj):
        """Retourne le prénom de l'enseignant encadrant"""
        if obj.enseignant:
            return obj.enseignant.prenom
        return None
    
    def get_enseignant_email(self, obj):
        """Retourne l'email de l'enseignant encadrant"""
        if obj.enseignant:
            return obj.enseignant.email
        return None
    
    # Optionnel: Ajoutez cette méthode si vous avez besoin de l'objet enseignant complet
    def to_representation(self, instance):
        """Surcharge pour inclure l'objet enseignant si nécessaire"""
        representation = super().to_representation(instance)
        
        # Créer un objet enseignant structuré pour le frontend
        if instance.enseignant:
            representation['enseignant'] = {
                'id': instance.enseignant.id,
                'nom': instance.enseignant.nom,
                'prenom': instance.enseignant.prenom,
                'email': instance.enseignant.email,
            }
        else:
            representation['enseignant'] = None
            
        # Inclure l'ID de l'offre pour le lien
        if instance.offre:
            representation['offre'] = {
                'id': instance.offre.id,
                'sujet_Stage': instance.offre.sujet_Stage,
            }
        
        return representation
    

class EtudiantSerializer(serializers.ModelSerializer):
        class Meta:
            model = Etudiant
            fields='__all__'



# class EtudiantSerializerDetail(serializers.ModelSerializer):
#     cv = serializers.SerializerMethodField()

#     class Meta:
#         model = Etudiant
#         fields = ['id', 'nom', 'prenom', 'email', 'niveau', 'competences', 'cv']

#     def get_cv(self, obj):
#         if obj.cv:  # Vérifie si le champ cv existe
#             request = self.context.get('request')  # Récupère la requête HTTP du serializer
#             if request:
#                 # Retourne l'URL complète (ex: http://localhost:8000/media/cv.pdf)
#                 return request.build_absolute_uri(obj.cv.url)
#             # Si pas de request dans le contexte, retourne l'URL relative
#             return f"http://127.0.0.1:8000{obj.cv.url}"
#         return None


class EtudiantSerializerDetail(serializers.ModelSerializer):
    # has_stage = serializers.SerializerMethodField()
    # nom_complet=serializers.SerializerMethodField()
    # matricule=serializers.CharField(source='etudiant.matricule')
    experiences = serializers.SerializerMethodField()
    photo = serializers.SerializerMethodField()
    has_stage = serializers.SerializerMethodField()
    idEtdData = serializers.SerializerMethodField()
    cv= serializers.SerializerMethodField()

    class Meta:
        model = Etudiant
        fields = '__all__'
    def get_idEtdData(self, obj):
        # Récupère le dernier EtudiantData pour cet étudiant
        derniere_donnee = EtudiantData.objects.filter(etudiant=obj).order_by('-annee', '-id').first()
        if derniere_donnee:
            return derniere_donnee.id
        return None
    
    def get_has_stage(self, obj):
    # Récupère le dernier EtudiantData pour cet étudiant
        derniere_donnee = EtudiantData.objects.filter(etudiant=obj).order_by('-annee', '-id').first()
        if not derniere_donnee:
            return False
        # Vérifie s'il y a un stage pour ce EtudiantData
        return Stage.objects.filter(etudiant=derniere_donnee).exists()

    def get_photo(self, obj):
        if obj.photo:  # Vérifie si le champ photo existe
            request = self.context.get('request')  # Récupère la requête HTTP du serializer
            if request:
                # Retourne l'URL complète (ex: http://localhost:8000/media/photos_etudiants/photo.jpg)
                return request.build_absolute_uri(obj.photo.url)
            # Si pas de request dans le contexte, retourne l'URL relative
            return f"http://localhost:8000{obj.photo.url}"
    def get_cv(self, obj):
        if obj.cv:  # Vérifie si le champ cv existe
            request = self.context.get('request')  # Récupère la requête HTTP du serializer
            if request:
                # Retourne l'URL complète (ex: http://localhost:8000/media/cvs/cv.pdf)
                return request.build_absolute_uri(obj.cv.url)
            # Si pas de request dans le contexte, retourne l'URL relative
            return f"http://localhost:8000{obj.cv.url}"
        return None
       
    def get_experiences(self, obj):
        experiences = EtudiantExperience.objects.filter(etudiant=obj)
        return [
            {
                'titre': exp.titre,
                'description': exp.description,
                'date_debut': exp.date_debut,
                'date_fin': exp.date_fin,
                'current': exp.current
            }
            for exp in experiences
        ]
    # def get_has_stage(self, obj):
    #     # Vérifie si un stage existe pour cet étudiant
    #     return Stage.objects.filter(etudiant=obj.id).exists()
    # def get_nom_complet(self , obj):
    #     return f"{obj.etudiant.nom}  {obj.etudiant.prenom}"


class EtudiantSerializerPartage(serializers.ModelSerializer):
    # has_stage = serializers.SerializerMethodField()
    # nom_complet=serializers.SerializerMethodField()
    # matricule=serializers.CharField(source='etudiant.matricule')
    experiences = serializers.SerializerMethodField()
    photo = serializers.SerializerMethodField()

    class Meta:
        model = Etudiant
        fields = ['id', 'nom', 'cv', 'photo', 'prenom', 'email' , 'experiences' , 'competences' , 'description_generale']
    def get_photo(self, obj):
        if obj.photo:  # Vérifie si le champ photo existe
            request = self.context.get('request')  # Récupère la requête HTTP du serializer
            if request:
                # Retourne l'URL complète (ex: http://localhost:8000/media/photos_etudiants/photo.jpg)
                return request.build_absolute_uri(obj.photo.url)
            # Si pas de request dans le contexte, retourne l'URL relative
            return f"http://localhost:8000{obj.photo.url}"
        return None
    def get_experiences(self, obj):
        experiences = EtudiantExperience.objects.filter(etudiant=obj)
        return [
            {
                'titre': exp.titre,
                'description': exp.description,
                'date_debut': exp.date_debut,
                'date_fin': exp.date_fin,
                'current': exp.current
            }
            for exp in experiences
        ]



class AttestationSerializer(serializers.ModelSerializer):
    class Meta:
        model=AttestationStage
        fields='__all__'


class ConventionStageSerializer(serializers.ModelSerializer):
    class Meta:
        model=ConventionStage
        fields='__all__'


class OffreEtudiantSerializer(serializers.ModelSerializer):
    class Meta:
        model=OffreEtudiant
        fields='__all__'

        

