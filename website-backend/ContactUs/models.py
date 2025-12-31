# from django.db import models
# from ckeditor.fields import RichTextField
# # # Create your models here.
# # class HeroContactUs(models.Model):
# #     bk_image = models.ImageField(upload_to='Images/', default='default_Image.jpg', null=True, blank=True)
# #     title = models.CharField(max_length=36,blank=True)
# #     colored_title = models.CharField(max_length=36,blank=True)
# #     id = models.AutoField(primary_key=True)
   
#     # class Meta:
#     #     verbose_name = 'Hero Contact Us'
#     #     verbose_name_plural = 'Hero Contact Us'
    
#     # def __str__(self):
#     #     return self.HeroContactUs

# class ContactUs_Contact(models.Model):
#     title_contact = RichTextField(blank=True)
#     subtitle_address = RichTextField(blank=True)
#     address = RichTextField(blank=True)
#     subtitle_phone =RichTextField(blank=True)
#     phone_number = RichTextField(blank=True)
#     subtitle_Email = RichTextField(blank=True)
#     Email = RichTextField(blank=True)
#     title_working_hours = RichTextField(blank=True)
#     id = models.AutoField(primary_key=True)

#     class Meta:
#         verbose_name = 'Contact Section'
#         verbose_name_plural = 'Contact Section'

#     # def __str__(self):
#     #     return self.title_contact  

# class ContactUs_WorkingHours(models.Model):
#     title_workingHours = RichTextField(blank=True)
#     week_day = RichTextField(blank=True)
#     work_starting_time  = RichTextField(blank=True)
#     work_finishing_time = RichTextField(blank=True)
#     id = models.AutoField(primary_key=True)
    
#     # subtitle_day2=models.CharField(max_length=36, blank=True,null=True)
#     # time_started2= models.CharField(max_length=8 , blank=True,null=True)
#     # time_finished2= models.CharField(max_length=8 , blank = True,null=True)
    
#     # subtitle_day3=models.CharField(max_length=36 ,  blank=True,null=True)
#     # time_started3= models.CharField(max_length=8 , blank=True,null=True)
#     # time_finished3= models.CharField(max_length=8 , blank = True,null=True)
    
#     # subtitle_day4=models.CharField(max_length= 36 , blank=True,null=True)
#     # time_started4= models.CharField(max_length= 8 , blank=True,null=True)
#     # time_finished4= models.CharField(max_length= 8 ,blank = True,null=True)

#     # subtitle_day5=models.CharField(max_length= 36 ,blank=True,null=True)
#     # time_started5= models.CharField(max_length= 8 ,blank = True,null=True)
#     # time_finished5= models.CharField(max_length= 8 ,blank = True,null=True)
    
#     class Meta:
#         verbose_name = 'Working Hours'
#         verbose_name_plural = 'Working Hours'

#     # def __str__(self):
#     #     return self.title_working_hours




#     # class Meta:
#     #     verbose_name = 'Hero Section'
#     #     verbose_name_plural = 'Hero Section'
