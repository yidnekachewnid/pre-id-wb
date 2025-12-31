from django.db import models
from ckeditor.fields import RichTextField
# Insert Your Model Here

# class HeroNews(models.Model):
#     bk_image = models.ImageField(upload_to='Images/', default='default_Image.jpg',null=True,blank=True)
#     title = models.CharField(max_length=50,blank=True)
#     colored_title = models.CharField(max_length=50,blank=True)
#     id = models.AutoField(primary_key=True)
# #     subtitle = models.TextField(max_length=100, null=True, blank=True)
# class Meta:
#         verbose_name = 'Hero News'
#         verbose_name_plural = 'Hero News'


# def __str__(self):
#         return self.title_HeroNews

class NewsSection(models.Model):
     image = models.ImageField(upload_to='Images/',null=True,blank=True)
     title = models.TextField(blank=True)
     description = RichTextField(blank=True)
     date = models.CharField(max_length=512,blank=True)
     TYPES = (
        ('News', 'News'), 
        ('Press', 'Press'),  
         ('Tender', 'Tender'),  
          ('Webinar', 'Webinar'),  
     )
     type = models.CharField(max_length=512, choices=TYPES, default='News', blank=True)

     sub_title = models.CharField(max_length=512,blank=True)
     CHOICES = (
        ('open', 'open'), 
        ('closed', 'closed'),  
     )
     status = models.CharField(max_length=512, choices=CHOICES, default='closed',blank=True)
     document = models.CharField(max_length=512,blank=True)
     id = models.AutoField(primary_key=True)
     class Meta:
        verbose_name = 'News Section'
        verbose_name_plural = 'News Section'
     
   #   def __str__(self):
   #      return self.title_ImageSection

# class TabTr(models.Model):
#      title = models.CharField(max_length=36)
#      id = models.AutoField(primary_key=True)
#      class Meta:
#         verbose_name = 'Trending Tab'
#         verbose_name_plural = 'Trending Tab'

   #   def __str__(self):
   #      return self.title_TabTr

class TrendingNews(models.Model):
     image = models.ImageField(upload_to='Images/',null=True,blank=True)
     title = models.TextField(blank=True)
     description = RichTextField(blank=True)
     date = models.CharField(max_length=512,blank=True)
     type = models.CharField(max_length=512)
     sub_title = models.CharField(max_length=512,blank=True)
     CHOICES = (
        ('open', 'open'), 
        ('closed', 'closed'),  
     )
     status = models.CharField(max_length=512, choices=CHOICES, default='closed',blank=True)
     document = models.CharField(max_length=512,blank=True)
     id = models.AutoField(primary_key=True)
     class Meta:
        verbose_name = 'Trending News'
        verbose_name_plural = 'Trending News'
        
   #   def __str__(self):
   #      return self.title_TrendingNews

# class TabEv(models.Model):
#      title = models.CharField(max_length=36,blank=True)
#      id = models.AutoField(primary_key=True)
#      class Meta:
#         verbose_name = 'Events Tab'
#         verbose_name_plural = 'Events Tab'

   #   def __str__(self):
   #      return self.title_TabEv 

class EventsNews(models.Model):
      image = models.ImageField(upload_to='Images/',null=True,blank=True)
      title = models.TextField(blank=True)
      description = RichTextField(blank=True)
      date = models.CharField(max_length=512,blank=True)
      type = models.CharField(max_length=512,blank=True)
      sub_title = models.CharField(max_length=512,blank=True)
      id = models.AutoField(primary_key=True)
    
      class Meta:
               verbose_name = 'Event Section '
               verbose_name_plural = 'Event Section'
     
   #   def __str__(self):
   #      return self.title_Events  

