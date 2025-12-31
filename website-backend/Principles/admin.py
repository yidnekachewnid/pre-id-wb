from django.contrib import admin
# from Principles.models import HeroPrinciples
from Principles.models import NidPrinciples
from modeltranslation.admin import TranslationAdmin

# @admin.register( HeroPrinciples)
# class  HeroPrinciplesAdmin(TranslationAdmin):
#     list_display = ("title","colored_title","description")
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
@admin.register( NidPrinciples)
class  NidPrinciplesAdmin(TranslationAdmin):
    list_display = ("title","description")
    class Media:
        js = (
            'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
            'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
            'modeltranslation/js/tabbed_translation_fields.js',
        )
        css = {
            'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
        }
# admin.site.register(HeroPrinciples)
# admin.site.register(NidPrinciples)
