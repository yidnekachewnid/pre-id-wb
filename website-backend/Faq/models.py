from django.db import models
from ckeditor.fields import RichTextField
# Create your models here.
class Faq(models.Model):
    question = RichTextField(blank=True)
    answer = RichTextField(blank=True)
    type = models.TextField(blank=True)
    number = models.IntegerField(blank=True)

    class Meta:
        verbose_name = 'Faq'
        verbose_name_plural = 'Faq'
