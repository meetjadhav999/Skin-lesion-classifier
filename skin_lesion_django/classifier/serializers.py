from django.contrib.auth.models import User
from rest_framework import serializers

from .models import ScanRecord


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("That username is already taken.")
        return value

    def create(self, validated_data):
        return User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password'],
        )


class ScanRecordSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    heatmap_url = serializers.SerializerMethodField()

    class Meta:
        model = ScanRecord
        fields = [
            'id', 'image_url', 'heatmap_url', 'dx_code', 'prediction',
            'risk', 'note', 'confidence_pct', 'class_probabilities', 'created_at',
        ]

    def get_image_url(self, obj):
        request = self.context.get('request')
        if not obj.image:
            return None
        return request.build_absolute_uri(obj.image.url) if request else obj.image.url

    def get_heatmap_url(self, obj):
        request = self.context.get('request')
        if not obj.heatmap:
            return None
        return request.build_absolute_uri(obj.heatmap.url) if request else obj.heatmap.url
