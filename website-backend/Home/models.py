from django.db import models
from django.core.validators import MaxValueValidator
from ckeditor.fields import RichTextField
# Insert Your Model Here
# class HeroHome(models.Model):
#     bk_file = models.FileField(upload_to='uploads/', default='default_file.jpg',null=True,blank=True)
#     title = RichTextField(blank=True)
#     subtitle = models.TextField(max_length=256,blank=True)
#     buttontitle = models.CharField(max_length=50,blank=True)
#     quote = RichTextField(blank=True)
#     registration_Number = models.IntegerField(default=0,blank=True)
#     registration_Title = models.CharField(max_length=36, default='default value',blank=True)
#     id = models.AutoField(primary_key=True)

#     class Meta:
#         verbose_name = 'Hero Home'
#         verbose_name_plural = 'Hero Home'
#     def __str__(self):
#         return self.titleHeroHome
# class TabOne(models.Model):
#     title = models.CharField(max_length=36,blank=True)
#     id = models.AutoField(primary_key=True)

#     class Meta:
#         verbose_name = 'About Fayada Tab'
# #         verbose_name_plural = 'About Fayada Tab'
# class AboutFayadaHome(models.Model):
#     title = RichTextField(blank=True)
#     description = RichTextField(blank=True)
#     subtitle = RichTextField(blank=True)
#     description_subtitle = RichTextField(blank=True)
#     button_title = models.CharField(max_length=50,blank=True)
#     subtitle_1 = RichTextField(blank=True)
#     description_subtitle_1 = RichTextField(blank=True)
#     button_title_1 = models.CharField(max_length=50,blank=True)
#     subtitle_2 = RichTextField(blank=True)
#     description_subtitle_2 = RichTextField(blank=True)
#     button_title_2 = models.CharField(max_length=50,blank=True)
#     id = models.AutoField(primary_key=True)


# class Meta:
#         verbose_name = 'About Fayada Home'
#         verbose_name_plural = 'About Fayada Home'
# def __str__(self):
#         return self.title_AboutFayadaHome
# class TabTwo(models.Model):
#     title = models.CharField(max_length=36)
#     id = models.AutoField(primary_key=True)

#     class Meta:
#         verbose_name = 'Company Aims Tab'
#         verbose_name_plural = 'Company Aims Tab'

# class CompanyAimsHome(models.Model):
#     title_who = RichTextField(blank=True)
#     description_who = RichTextField(blank=True)
#     Learn_more_link = models.CharField(max_length=50,blank=True)
#     subtitle = RichTextField(blank=True)
#     description = RichTextField(blank=True)
#     subtitle_1 = RichTextField(blank=True)
#     description_1 = RichTextField(blank=True)
#     subtitle_2 = RichTextField(blank=True)
#     description_2 = RichTextField(blank=True)
#     id = models.AutoField(primary_key=True)

#     class Meta:
#         verbose_name = 'Company Aims Home'
#         verbose_name_plural = 'Company Aims Home'
# def __str__(self):
#         return self.title_CompanyMotto
# class NidPrinciplesHome(models.Model):
#     bk_image = models.ImageField(upload_to='Images/', default='default_Image.jpg', null=True, blank=True)
#     title = RichTextField(blank=True)
#     description = RichTextField(blank=True)
#     principle = models.TextField(max_length=256,blank=True)
#     principle_1 = models.TextField(max_length=256,blank=True)
#     principle_2 = models.TextField(max_length=256,blank=True)
#     principle_3 = models.TextField(max_length=256,blank=True)
#     principle_4 = models.TextField(max_length=256,blank=True)
#     more_principle_link = models.CharField(max_length=50,blank=True)
#     id = models.AutoField(primary_key=True) 

# class Meta:
#         verbose_name = 'Nid Principles Home'
#         verbose_name_plural = 'Nid Principles Home'

# def __str__(self):
#         return self.title_NidPrinciplesHome
# class UpdatesHome(models.Model):
#     title = RichTextField(blank=True)
#     news_title = models.CharField(max_length=256,blank=True)
#     news_title_1 = models.CharField(max_length=256,blank=True)
#     news_title_2 = models.CharField(max_length=256,blank=True)
#     learn_more_newslink = models.CharField(max_length=50,blank=True)
#     id = models.AutoField(primary_key=True)

# class Meta:
#         verbose_name = 'Updates Home'
#         verbose_name_plural = 'Updates Home'

# def __str__(self):
#         return self.title_UpdatesHome
class TestimonialsHome(models.Model):
    # title = RichTextField(blank=True)
    description = RichTextField(blank=True)
    client_name =  RichTextField(max_length=512,blank=True)
    address =  RichTextField(max_length=512,blank=True)
    id = models.AutoField(primary_key=True)
    class Meta:
        verbose_name = 'Testimonials Home'
        verbose_name_plural = 'Testimonials Home'

#     def __str__(self):
#         return self.TestimonialsHome
# class FAQHome(models.Model):
#     title = RichTextField(blank=True)
#     description = RichTextField(blank=True)
#     drop_down_title = models.CharField(max_length=240,blank=True)
#     drop_down_description = RichTextField(blank=True)
#     drop_down_title_1 = models.CharField(max_length=240,blank=True)
#     drop_down_description_1 = RichTextField(blank=True)  
#     drop_down_title_2 = models.CharField(max_length=240,blank=True)
#     drop_down_description_2 = RichTextField(blank=True)
#     drop_down_title_3 = models.CharField(max_length=240,blank=True)
#     drop_down_description_3 = RichTextField(blank=True)
#     drop_down_title_4 = models.CharField(max_length=240,blank=True)
#     drop_down_description_4 = RichTextField(blank=True)
#     drop_down_title_5 = models.CharField(max_length=240,blank=True)
#     drop_down_description_5 = RichTextField(blank=True)
#     button_title = models.CharField(max_length=60,blank=True)
#     id = models.AutoField(primary_key=True)
# class Meta:
#         verbose_name = 'FAQ Home'
#         verbose_name_plural = 'FAQ Home'

# def __str__(self):
#         return self.title_FAQHome
# class ConnectUsHome(models.Model):
#     title = models.CharField(max_length=36)
#     subtitle = models.TextField(max_length=50)
#     form_field_name = models.CharField(max_length=36)
#     form_field_emailaddress = models.CharField(max_length=36)
#     form_field_comments = models.CharField(max_length=36)
#     buttontitle = models.CharField(max_length=36)
