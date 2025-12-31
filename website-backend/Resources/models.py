from django.db import models

# Create your models here.
# from django.db import models
from ckeditor.fields import RichTextField

class ResourcesCategories(models.Model):
    title = RichTextField(blank=True)
    document = models.CharField(max_length=512,blank=True)
    CHOICES = (
            ('MoU', 'MoU'),  
            ('Decks', 'Decks'),  
            ('Policies and Strategies', 'Policies and Strategies'),  
            ('Publications', 'Publications'),  
            ('Specifications', 'Specifications'),  
            ('Law', 'Law'),  
            ('Manuals', 'Manuals'),
            ('Procurement', 'Procurement'),  
        )
    category = models.CharField(max_length=512, choices=CHOICES, default='MoU',)
    def str(self):
        return self.category
    description = RichTextField(blank=True)
    view = models.CharField(max_length=512,blank=True)
    image = models.ImageField(upload_to='Images/',null=True,blank=True)
    date = models.DateField(null=True, blank=True) 
    id = models.AutoField(primary_key=True)

    class Meta:
        verbose_name = 'Resources Categories'
        verbose_name_plural = 'Resources Categories'

