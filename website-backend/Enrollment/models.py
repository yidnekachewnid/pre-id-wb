from django.db import models
from ckeditor.fields import RichTextField
# # Create your models here.
# class HeroEnrollment(models.Model):
#         title = models.CharField(max_length=50)
#         bk_image = models.ImageField(upload_to='images/')
class Enrollments(models.Model):
        image_url = models.ImageField(upload_to='Images/', default='default_Image.jpg',null=True,blank=True)
        title = RichTextField(max_length=512,blank=True)
        text = RichTextField(blank=True) 
        id = models.AutoField(primary_key=True)
        class Meta:
                verbose_name = 'Enrollments'
                verbose_name_plural = 'Enrollments'

class Numbers(models.Model):
        registration = models.CharField(max_length=512,blank=True)
        authentication = models.CharField(max_length=512, blank=True)
        partners = models.CharField(max_length=512, blank=True)  
        id = models.AutoField(primary_key=True)
        class Meta:
                verbose_name = 'Numbers'
                verbose_name_plural = 'Numbers'
# class SectionsEnrollment(models.Model):
#         title = models.CharField(max_length=50)
#         description = models.CharField(max_length=256)
#         image = models.ImageField(upload_to='images/')
#         image_postion = models.CharField(max_length=50)
# # class ValidationEnrollment(models.Model):
# #         l_image = models.ImageField(upload_to='images/')
# #         title = models.CharField(max_length=50)
# #         description = models.CharField(max_length=256)
# # class DataEnrollment(models.Model):
# #         title = models.CharField(max_length=50)
# #         description = models.CharField(max_length=256)
# #         r_image = models.ImageField(upload_to='images/')
# # class IdentityEnrollment(models.Model):
# #         l_image = models.ImageField(upload_to='images/')
# #         title = models.CharField(max_length=50)
# #         description = models.CharField(max_length=256)
# # class InformedEnrollment(models.Model):
# #         title = models.CharField(max_length=50)
# #         description = models.CharField(max_length=256)
# #         r_image = models.ImageField(upload_to='images/')
# # class InformationEnrollment(models.Model):
# #         l_image = models.ImageField(upload_to='images/')
# #         title = models.CharField(max_length=50)
# #         description = models.CharField(max_length=256)
        