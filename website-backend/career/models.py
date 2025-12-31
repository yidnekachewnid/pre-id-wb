from django.db import models
from ckeditor.fields import RichTextField
# Insert Your Model Here
# class HeroCareer(models.Model):
#       bk_image = models.ImageField(upload_to='Images/', default='Images/default_image.jpg',null=True,blank=True)
#       title = models.CharField(max_length=256,blank=True)
#       colored_title = models.CharField(max_length=256,blank=True)
#       title_1 = models.CharField(max_length=256,blank=True)
#       id = models.AutoField(primary_key=True)

# class Meta:
#         verbose_name = 'Hero Career'
#         verbose_name_plural = 'Hero Career'
# # def __str__(self):
# #         return self.title_HeroCareer

# class SearchSortCareer(models.Model):
#       sort_title1 = models.CharField(max_length=20,blank=True)
#       sort_title2 = models.CharField(max_length=20,blank=True)
#       id = models.AutoField(primary_key=True)

#       class Meta:
#         verbose_name = 'Search Sorts Career'
#         verbose_name_plural = 'Search Sorts Career'
# # def __str__(self):
# #         return self.title_SearchSortCareer

# class CategoriesCareer(models.Model):
#     title = models.CharField(max_length=40, blank=True)
#     id = models.AutoField(primary_key=True)
# #     def __str__(self):
# #         return self.title

# class Meta:
#         verbose_name = 'Categories'
#         verbose_name_plural = 'Categories'
# # def __str__(self):
# #         return self.title_CategoriesCareer
    
class CatgorieslistsCareer(models.Model):
      title = RichTextField(blank=True)
      category = RichTextField(max_length=512,blank=True)
      address = RichTextField(max_length=512,blank=True)
      qualification = RichTextField(max_length=512,blank=True)
      level = RichTextField(max_length=512,blank=True)
      salary = models.CharField(max_length=512,blank=True)
      quantity = models.CharField(max_length=512,blank=True)
      CHOICES = (
        ('open', 'open'), 
        ('closed', 'closed'),  
    )
      status = models.CharField(max_length=512, choices=CHOICES, default='closed',blank=True)
      def str(self):
        return self.status
      description = RichTextField(blank=True)
      CHOICES = (
          ('Technical Department', 'Technical Department'),  
          ('Planning and Evaluation', 'Planning and Evaluation'),  
          ('Program Department', 'Program Department'),  
          ('Communications & Knowledge Management', 'Communications & Knowledge Management'),  
          ('Final, Procurement and Operations', 'Final, Procurement and Operations'),
          
    )
      department = models.CharField(max_length=256, choices=CHOICES, default='Technical Department',blank=True)
      def str(self):
        return self.department
      id = models.AutoField(primary_key=True)

      class Meta:
           verbose_name = 'Career Category Lists'
           verbose_name_plural = 'Career Category Lists'
# def __str__(self):
#         return self.title_CatgorieslistsCareer

# class ListDescriptionCareer(models.Model):
#       description = models.TextField(max_length=520,blank=True)
#       category_type = models.CharField(max_length=36,blank=True)
#       id = models.AutoField(primary_key=True)
#          # category_type = models.ForeignKey(Categories, on_delete=models.CASCADE) 

#       class Meta:
#             verbose_name = 'List Description Career'
#             verbose_name_plural = 'List Description Career'
# # def __str__(self):
# #         return self.title_ListDescriptionCareer


    


  



