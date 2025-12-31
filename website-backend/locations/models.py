from django.db import models


# Create your models here.
class Locations(models.Model):
    location_name = models.CharField(max_length=512, blank=True)
    address = models.CharField(max_length=512, blank=True)
    longitude = models.CharField(max_length=512, blank=True)
    latitude = models.CharField(max_length=512, blank=True)
    locationType = models.CharField(
        max_length=512,
        choices=(
            ("bank", "Bank"),
            ("dars", "Dars"),
            ("tele", "Ethio Tele"),
            ("mor", "MOR"),
            ("post office", "Post Office"),
            ("palace parking", "Palace Parking"),
            ("woreda", "Woreda"),
            ("mesob", "Mesob"),
        ),
        blank=True,
    )

    CHOICES = (
        ("active", "active"),
        ("inactive", "inactive"),
    )
    status = models.CharField(
        max_length=512, choices=CHOICES, default="closed", blank=True
    )

    def str(self):
        return self.status

    class Meta:
        verbose_name = "Locations"
        verbose_name_plural = "Locations"
