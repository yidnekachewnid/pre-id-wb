from django.contrib import admin
from AboutUs.models import HistoryAboutUs
from AboutUs.models import PartnersAboutUs
from modeltranslation.admin import TranslationAdmin


@admin.register(HistoryAboutUs)
class HistoryAboutUsAdmin(TranslationAdmin):
    list_display = ("date", "event", "year",)
    class Media:
         js = (
            'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
            'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
            'modeltranslation/js/tabbed_translation_fields.js',
        )
         css = {
            'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
        }


admin.site.register(PartnersAboutUs)

