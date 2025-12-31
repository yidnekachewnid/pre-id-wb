from django.contrib import admin
# from News.models import HeroNews
from News.models import NewsSection
# from News.models import TabTr
from News.models import TrendingNews
# from News.models import TabEv
from News.models import EventsNews
from modeltranslation.admin import TranslationAdmin

# @admin.register(HeroNews)
# class HeroNewsAdmin(TranslationAdmin):
#     list_display = ("title","colored_title")
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
# from modeltranslation.admin import TranslationAdmin

@admin.register(NewsSection)
class NewsSectionAdmin(TranslationAdmin):
    list_display = ("title", "date", )
    class Media:
        js = (
            'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
            'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
            'modeltranslation/js/tabbed_translation_fields.js',
        )
        css = {
            'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
        }


# @admin.register(TabTr)
# class TabTrAdmin(TranslationAdmin):
#     list_display = ("title",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }


@admin.register(TrendingNews)
class TrendingNewsAdmin(TranslationAdmin):
    list_display = ( "title",  "date", )
    class Media:
        js = (
            'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
            'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
            'modeltranslation/js/tabbed_translation_fields.js',
        )
        css = {
            'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
        }


# @admin.register(TabEv)
# class TabEvAdmin(TranslationAdmin):
#     list_display = ("title",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }


@admin.register(EventsNews)
class EventsNewsAdmin(TranslationAdmin):
    list_display = ("title",  "date",)
    class Media:
        js = (
            'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
            'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
            'modeltranslation/js/tabbed_translation_fields.js',
        )
        css = {
            'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
        }
# admin.site.register(HeroNews)
# admin.site.register(ImageSection)
# admin.site.register(TabTr)
# admin.site.register(TrendingNews)
# admin.site.register(TabEv)
# admin.site.register( EventsNews)

