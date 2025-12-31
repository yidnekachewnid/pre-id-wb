# from Strategies.models import  Herostrategies
from Strategies.models import  Strategies
from modeltranslation.translator import translator, TranslationOptions,register

# @register(Herostrategies)
# class HerostrategiesTranslationOptions(TranslationOptions):
#     fields = ('title',)
@register(Strategies)
class StrategiesTranslationOptions(TranslationOptions):
    fields = ('title', 'text',)
