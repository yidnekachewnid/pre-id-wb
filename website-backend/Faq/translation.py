from Faq.models import Faq
from modeltranslation.translator import translator, TranslationOptions,register

@register(Faq)
class FaqTranslationOptions(TranslationOptions):
    fields = ('question', 'answer')