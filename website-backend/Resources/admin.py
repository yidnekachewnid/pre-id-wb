from django.contrib import admin

# Register your models here.
# from django.contrib import admin
from Resources.models import ResourcesCategories
from modeltranslation.admin import TranslationAdmin

@admin.register(ResourcesCategories)
class ResourcesCategoriesAdmin(TranslationAdmin):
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
