from Resources.models import  ResourcesCategories
from modeltranslation.translator import translator, TranslationOptions,register

@register(ResourcesCategories)
class ResourcesCategoriesTranslationOptions(TranslationOptions):
    fields = ('title', 'description',)