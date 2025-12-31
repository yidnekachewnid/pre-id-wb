# from Principles.models import   HeroPrinciples
from Principles.models import   NidPrinciples
from modeltranslation.translator import translator, TranslationOptions,register

# @register(HeroPrinciples)
# class  HeroPrinciplesTranslationOptions(TranslationOptions):
#     fields = ('title', 'colored_title', 'description')
@register(NidPrinciples)
class NidPrinciplesTranslationOptions(TranslationOptions):
    fields = ('title', 'description')
