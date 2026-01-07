"""
Utilitaires communs pour l'application adminnistrateur
"""
import logging
from rest_framework.response import Response
from rest_framework import status
from rest_framework.pagination import PageNumberPagination

logger = logging.getLogger(__name__)


class StandardResultsSetPagination(PageNumberPagination):
    """
    Classe de pagination standardisée pour toutes les vues
    """
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100

    def get_paginated_response(self, data):
        return Response({
            'results': data,
            'pagination': {
                'count': self.page.paginator.count,
                'total_pages': self.page.paginator.num_pages,
                'current_page': self.page.number,
                'page_size': self.page_size,
                'next': self.get_next_link(),
                'previous': self.get_previous_link(),
            }
        })


def handle_exception(e, context=None):
    """
    Gestion centralisée des exceptions avec logging
    """
    error_message = str(e)
    logger.error(f"Error: {error_message}", exc_info=True, extra={'context': context})
    
    return Response(
        {
            'error': 'Une erreur est survenue lors du traitement de votre demande.',
            'detail': error_message if logger.level <= logging.DEBUG else None
        },
        status=status.HTTP_500_INTERNAL_SERVER_ERROR
    )


def validate_file_upload(file, allowed_extensions=None, max_size_mb=10):
    """
    Valide un fichier uploadé
    
    Args:
        file: Le fichier à valider
        allowed_extensions: Liste des extensions autorisées (ex: ['.pdf', '.doc'])
        max_size_mb: Taille maximale en MB
    
    Returns:
        tuple: (is_valid, error_message)
    """
    if allowed_extensions is None:
        allowed_extensions = ['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg']
    
    # Vérifier l'extension
    file_name = file.name.lower()
    if not any(file_name.endswith(ext) for ext in allowed_extensions):
        return False, f'Type de fichier non autorisé. Types acceptés: {", ".join(allowed_extensions)}'
    
    # Vérifier la taille
    max_size_bytes = max_size_mb * 1024 * 1024
    if file.size > max_size_bytes:
        return False, f'Fichier trop volumineux. Taille maximale: {max_size_mb}MB'
    
    return True, None
