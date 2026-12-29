from django.contrib.auth.models import User
from django.db import models


class ScanRecord(models.Model):
    """One uploaded image + its prediction result, tied to the user who uploaded it."""

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='scans')
    image = models.ImageField(upload_to='uploads/%Y/%m/%d/')
    heatmap = models.ImageField(upload_to='heatmaps/%Y/%m/%d/', blank=True, null=True)

    dx_code = models.CharField(max_length=10)
    prediction = models.CharField(max_length=100)
    risk = models.CharField(max_length=20)
    note = models.TextField()
    confidence_pct = models.FloatField()
    class_probabilities = models.JSONField()    

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} — {self.prediction} ({self.confidence_pct}%) @ {self.created_at:%Y-%m-%d %H:%M}"
