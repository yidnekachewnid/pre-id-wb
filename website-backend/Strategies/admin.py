from django.contrib import admin
# from Strategies.models import Herostrategies
from Strategies.models import Strategies
from modeltranslation.admin import TranslationAdmin

# @admin.register(Herostrategies)
# class HerostrategiesAdmin(TranslationAdmin):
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
@admin.register(Strategies)
class StrategiesAdmin(TranslationAdmin):
    list_display = ("title","text")
    class Media:
        js = (
            'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
            'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
            'modeltranslation/js/tabbed_translation_fields.js',
        )
        css = {
            'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
        }

# admin.site.register(Herostrategies)
# admin.site.register(Strategies)
