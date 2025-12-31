from Enrollment.models import Enrollments
# from AboutUs.models import PartnersAboutUs
from modeltranslation.translator import translator, TranslationOptions,register

# @register(HeroAboutUs)
# class HeroAboutUsTranslationOptions(TranslationOptions):
#     fields = ('title', 'colored_title', 'title_1')
@register(Enrollments)
class  EnrollmentsTranslationOptions(TranslationOptions):
    fields = ('title','text')
