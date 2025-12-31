# from News.models import  HeroNews
from News.models import  NewsSection
# from News.models import  TabTr
from News.models import  TrendingNews
# from News.models import  TabEv
from News.models import  EventsNews
from modeltranslation.translator import translator, TranslationOptions,register

# @register(HeroNews)
# class HeroNewsTranslationOptions(TranslationOptions):
#     fields = ('title', 'colored_title')
@register(NewsSection)
class NewsSectionTranslationOptions(TranslationOptions):
    fields = ('title', 'image',  'description', 'date', 'sub_title',)
# @register(TabTr)
# class TabTrTranslationOptions(TranslationOptions):
#     fields = ('title',)
@register(TrendingNews)
class TrendingNewsTranslationOptions(TranslationOptions):
    fields = ('title', 'description', 'date', 'sub_title')
# @register(TabEv)
# class TabEvTranslationOptions(TranslationOptions):
#     fields = ('title',)
@register(EventsNews)
class EventsNewsTranslationOptions(TranslationOptions):
    fields = ('title',  'description', 'date',  'sub_title' )