from django.db import models
from ckeditor.fields import RichTextField


class GalleryList(models.Model):
      image_url = models.ImageField(upload_to='Images/', null=True, blank=True)
      video_url =  models.CharField(max_length=512,blank=True)
      caption = RichTextField(blank=True)  
      CHOICES = (
        ('Image', 'Image'),  
        ('Video', 'Video'), 
        ('Podcast', 'Podcast'), 
      )
      IMAGE_CHOICES =(
         ('Field Work', 'field_work'),
         ('Office Work', 'office_work'),
          ('Tele', 'tele')
      )
      type = models.CharField(max_length=20, choices=CHOICES, default='images',)
      count = models.CharField(max_length=512,blank=True)
      image_type=models.CharField(max_length=25, choices=IMAGE_CHOICES, default='',)
      def str(self):
        return self.type
      title = models.CharField(max_length=512,blank=True)
      id = models.AutoField(primary_key=True)
    

      class Meta:
        verbose_name = 'Gallery List'
        verbose_name_plural = 'Gallery List'

