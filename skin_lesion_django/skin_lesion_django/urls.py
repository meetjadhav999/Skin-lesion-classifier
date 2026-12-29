from django.contrib import admin
from django.conf import settings
from django.conf.urls.static import static
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('classifier.urls')),
]

if settings.DEBUG:
    # Serves uploaded images and Grad-CAM heatmaps from MEDIA_ROOT during local development.
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
