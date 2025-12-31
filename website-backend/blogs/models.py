from django.db import models
from ckeditor.fields import RichTextField

class BlogsCategory(models.Model):
    id = models.AutoField(primary_key=True)
    title = models.CharField(max_length=255)

    class Meta:
        verbose_name = 'Blogs Category'
        verbose_name_plural = 'Blogs Categories'


class Blogs(models.Model):
    # image = models.ImageField(upload_to='Images/', default='default_Image.jpg',null=True,blank=True)
    # title = models.TextField(blank=True)
    # description = RichTextField(blank=True)
    # date = models.CharField(max_length=512,blank=True)
    # type = models.CharField(max_length=512,blank=True)
    # sub_title = models.CharField(max_length=512,blank=True)
    # document = models.CharField(max_length=512,blank=True)
    id = models.AutoField(primary_key=True)
    #profile = models.URLField()
    author = models.CharField(max_length=255)    
    title = models.CharField(max_length=255)
    description = models.TextField()
    read_time = models.CharField(max_length=20)
    category = models.ForeignKey(BlogsCategory, on_delete=models.CASCADE)
    published = models.DateField()
    favorite = models.BooleanField(default=False)

    bookmarked = models.BooleanField(default=False)
    cover = models.ImageField(upload_to='Images/', default='default_Image.jpg',null=True,blank=True)
    class Meta:
        verbose_name = 'Blogs'
        verbose_name_plural = 'Blogs'
    def __str__(self):
        return self.title

class Training(models.Model):
    title = models.CharField(max_length=255)
    url = models.URLField()
    description = models.TextField()
    type = models.CharField(max_length=100)
    
    class Meta:
        verbose_name = 'Training'
        verbose_name_plural = 'Trainings'

    def __str__(self):
        return self.title 
# class BlogsCategory(models.Model):
#     id = models.AutoField(primary_key=True)
#     title = models.CharField(max_length=255)
#     class Meta:
#         verbose_name = 'Blogs Category'
#         verbose_name_plural = 'Blogs Category'
