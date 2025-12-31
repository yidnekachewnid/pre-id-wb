from django.db import models
from django.core.validators import MaxValueValidator
from ckeditor.fields import RichTextField
#  Insert Your model Here
class HistoryAboutUs(models.Model):
    # title = RichTextField(blank=True)
    date = models.CharField(max_length=512,blank=True)
    event = RichTextField(blank=True)
    year =  models.IntegerField(validators=[MaxValueValidator(100000)])
    id = models.AutoField(primary_key=True)

    class Meta:
            verbose_name = 'History About Us'
            verbose_name_plural = 'History About Us'
            
class PartnersAboutUs(models.Model):
    logo = models.ImageField(upload_to='Images/', default='default_image.jpg',null=True,blank=True)
    partner_name=RichTextField(max_length=512,blank=True)
    id = models.AutoField(primary_key=True)
    
    class Meta:
            verbose_name = 'Partners About Us'
            verbose_name_plural = 'Partners About Us'
   
