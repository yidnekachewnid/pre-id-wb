from django.contrib import admin
# from Enrollment.models import HeroEnrollment
# from Enrollment.models import RegistrationEnrollment
# from Enrollment.models import SectionsEnrollment
# # from Enrollment.models import ValidationEnrollment
# # from Enrollment.models import DataEnrollment
# # from Enrollment.models import IdentityEnrollment
# # from Enrollment.models import InformedEnrollment
# # from Enrollment.models import InformationEnrollment
# # Register your models here.
# admin.site.register(HeroEnrollment)
# admin.site.register(RegistrationEnrollment)
# admin.site.register(SectionsEnrollment)
# # admin.site.register(ValidationEnrollment)
# # admin.site.register(DataEnrollment)
# # admin.site.register(IdentityEnrollment)
# # admin.site.register(InformedEnrollment)
# # admin.site.register(InformationEnrollment)
from Enrollment.models import Enrollments, Numbers
from modeltranslation.admin import TranslationAdmin

# @admin.register(HeroAboutUs)
# class HeroAboutUsAdmin(TranslationAdmin):
#     list_display = ("title", "colored_title", "title_1",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }

@admin.register(Enrollments)
class EnrollmentsAdmin(TranslationAdmin):
    list_display = ("title", "text")
    class Media:
         js = (
            'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
            'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
            'modeltranslation/js/tabbed_translation_fields.js',
        )
         css = {
            'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
        }
         
@admin.register(Numbers)
class NumbersAdmin(admin.ModelAdmin):
    list_display = ('id', 'registration', 'authentication', 'partners')  
         