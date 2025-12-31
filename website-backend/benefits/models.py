# from django.db import models
# from ckeditor.fields import RichTextField
# #  Insert Your model Here

# # class HeroBenefits(models.Model):
# #     bk_image = models.ImageField(upload_to='Images/', default='default_Image.jpg', null=True, blank=True)
# #     title = models.CharField(max_length=50, blank=True)
# #     id = models.AutoField(primary_key=True)

# # class Meta:
# #             verbose_name = 'Hero Benefits'
# #             verbose_name_plural = 'Hero Benefits'
# # def __str__(self):
# #         return self.title_HeroBenefits

# class FayadaBenefits(models.Model):
#     title = RichTextField(blank=True)
#     subtitle = RichTextField(blank=True)
#     description =  RichTextField(blank=True)
#     subtitle_1 = RichTextField(blank=True)
#     description_1 =  RichTextField(blank=True)
#     button_pre = models.CharField(max_length=254,blank=True)
#     button_nex = models.CharField(max_length=254,blank=True)
#     id = models.AutoField(primary_key=True)

# class Meta:
#         verbose_name = 'Fayada Benefits'
#         verbose_name_plural = 'Fayada Benefits'

# # def __str__(self):
# #         return self.title_FayadaBenefits