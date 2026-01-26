class AllowMediaIframeMiddleware:
    """
    Middleware pour autoriser l'affichage des fichiers média dans des iframes.
    Cela permet de visualiser les PDF et documents directement dans le navigateur.
    """
    
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        
        # Autoriser uniquement les fichiers média dans des iframes
        if request.path.startswith('/media/'):
            # SAMEORIGIN = autoriser uniquement depuis le même domaine
            response['X-Frame-Options'] = 'SAMEORIGIN'
            
            # Autoriser l'affichage dans les iframes depuis localhost
            response['Content-Security-Policy'] = (
                "frame-ancestors 'self' "
                "http://localhost:3000 "
                "http://127.0.0.1:3000 "
                "http://localhost:5173 "
                "http://127.0.0.1:5173"
            )
            
            # Permettre le CORS pour les fichiers média
            origin = request.META.get('HTTP_ORIGIN', '')
            if origin in [
                'http://localhost:3000',
                'http://127.0.0.1:3000',
                'http://localhost:5173',
                'http://127.0.0.1:5173'
            ]:
                response['Access-Control-Allow-Origin'] = origin
                response['Access-Control-Allow-Credentials'] = 'true'
        
        return response