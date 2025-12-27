from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/account/', include('account.urls')),
    path('api/etudiants/', include('etudiants.urls')),
    path('api/entreprises/', include('entreprises.urls')),
    path('api/administration/', include('administration.urls')),
]
