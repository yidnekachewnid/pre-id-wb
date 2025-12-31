from django.db import models
from ckeditor.fields import RichTextField

# Insert Your Model Here

# class Herostrategies(models.Model):
#     bk_image = models.ImageField(upload_to='Images/', default='default_Image.jpg', null=True, blank=True)
#     title = models.CharField(max_length=60,blank=True)
#     id = models.AutoField(primary_key=True)

#     class Meta:
#         verbose_name = 'Hero Strategies'
#         verbose_name_plural = 'Hero Strategies'

# def __str__(self):
#     return self.Herostrategies


class Strategies(models.Model):
    title = RichTextField(blank=True)
    text = RichTextField(blank=True)
    image_url = models.ImageField(
        upload_to="Images/", null=True, blank=True
    )
    # id = models.CharField(max_length=200,)
    id = models.AutoField(primary_key=True)

    class Meta:
        verbose_name = "Strategies"
        verbose_name_plural = "Strategies"

    # def __str__(self):
    #     return self.Strategies
