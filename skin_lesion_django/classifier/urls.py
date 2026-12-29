from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health_check, name='health-check'),
    path('auth/register/', views.register, name='register'),
    path('auth/login/', views.login, name='login'),
    path('predict/', views.predict, name='predict'),
    path('explain/', views.explain, name='explain'),
    path('history/', views.history, name='history'),
    path('history/<int:scan_id>/', views.history_detail, name='history-detail'),
]
