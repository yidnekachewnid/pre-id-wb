
from AboutUs.models import HistoryAboutUs

from modeltranslation.translator import translator, TranslationOptions,register


@register(HistoryAboutUs)
class  HistoryAboutUsTranslationOptions(TranslationOptions):
    fields = ('date', 'event', 'year')
