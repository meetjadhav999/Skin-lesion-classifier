"""
Django settings for the Skin Lesion Classification backend.
Includes: token-based user authentication, a SQLite database for user accounts
and scan history, and media file storage for uploaded images + Grad-CAM heatmaps.
"""

from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

# ===== Security =====
# Replace with a real secret key and set DEBUG = False before any real deployment.
SECRET_KEY = 'django-insecure-change-this-before-deploying-skin-lesion-demo'
DEBUG = True
ALLOWED_HOSTS = ['localhost', '127.0.0.1']

# ===== Applications =====
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'rest_framework.authtoken',
    'corsheaders',
    'classifier',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'skin_lesion_django.urls'
WSGI_APPLICATION = 'skin_lesion_django.wsgi.application'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

# ===== Database =====
# SQLite is enough here -- it stores user accounts and scan history records
# (the actual images live on disk under MEDIA_ROOT, referenced by file path).
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator', 'OPTIONS': {'min_length': 6}},
]

# ===== REST Framework =====
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.TokenAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ],
}

# ===== CORS =====
# Allowing all origins for local development since your frontend's dev port
# wasn't specified. Restrict this to your actual frontend origin
# (e.g. CORS_ALLOWED_ORIGINS = ["http://localhost:3000"]) before deploying anywhere public.
CORS_ALLOW_ALL_ORIGINS = True

# ===== Media files (uploaded images + Grad-CAM heatmaps) =====
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# ===== File upload settings =====
DATA_UPLOAD_MAX_MEMORY_SIZE = 10 * 1024 * 1024  # 10 MB

# ===== Misc =====
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
USE_TZ = True
STATIC_URL = 'static/'
