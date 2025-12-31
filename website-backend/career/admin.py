from django.contrib import admin
# from career.models import  HeroCareer
# from career.models import  SearchSortCareer
# from career.models import  CategoriesCareer
from career.models import  CatgorieslistsCareer
# from career.models import  ListDescriptionCareer
from modeltranslation.admin import TranslationAdmin

# @admin.register(HeroCareer)
# class  HeroCareerAdmin(TranslationAdmin):
#     list_display = ("title", "colored_title", "title_1",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
# @admin.register(SearchSortCareer)
# class SearchSortCareer(TranslationAdmin):
#     list_display = ("sort_title1","sort_title2")
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
# @admin.register(CategoriesCareer)
# class  CategoriesCareerAdmin(TranslationAdmin):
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
@admin.register(CatgorieslistsCareer)
class CatgorieslistsCareerAdmin(TranslationAdmin):
    list_display = ("title", "category", "address",  "qualification",  "level",  "salary",  "quantity",  "description",  "department",)
    class Media:
        js = (
            'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
            'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
            'modeltranslation/js/tabbed_translation_fields.js',
        )
        css = {
            'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
}
# @admin.register(ListDescriptionCareer)
# class ListDescriptionCareerCareerAdmin(TranslationAdmin):
#     list_display = ("description","category_type",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }

# # admin.site.register(HeroCareer)
# admin.site.register(SearchSortCareer)
# admin.site.register(CategoriesCareer)
# admin.site.register(CatgorieslistsCareer)
# admin.site.register(ListDescriptionCareer)

