from django.db import models
from django.core.validators import MaxValueValidator
from ckeditor.fields import RichTextField
# from ckeditor.fields import RICHTEXTFIELD 
# Insert Your Model Here

# class HeroPrinciples(models.Model):
#     bk_image = models.ImageField(upload_to='Images/', default='default_Image.jpg',null=True,blank=True)
#     title = models.CharField(max_length=36,blank=True)
#     colored_title = models.CharField(max_length=240,blank=True)
#     description = RichTextField(blank=True)
#     id = models.AutoField(primary_key=True)
    
#     class Meta:
#         verbose_name = 'Hero Principles'
#         verbose_name_plural = 'Hero Principles'
#     # def __str__(self):
    #     return self.title_HeroPrinciples

class NidPrinciples(models.Model):
    # principle_numbers = models.IntegerField(default=0)
    title = RichTextField(max_length=512,blank=True)
    description = RichTextField(blank=True)
    # dropdown_button = models.CharField(max_length=36)
    id = models.AutoField(primary_key=True)

    class Meta:
            verbose_name = 'Nid Principles'
            verbose_name_plural = 'Nid Principles'
    # def __str__(self):
    #     return self.title_NidPrinciples
     
     


