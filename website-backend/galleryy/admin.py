from django.contrib import admin
# from media.models import HeroMedia
# from media.models import Categories
# from media.models import VideosMedia
from galleryy.models import GalleryList
from modeltranslation.admin import TranslationAdmin


@admin.register(GalleryList)
class GalleryListAdmin(TranslationAdmin):
    list_display = ("title","caption")
    class Media:
        js = (
            'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
            'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
            'modeltranslation/js/tabbed_translation_fields.js',
        )
        css = {
            'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
        }
        
# @admin.register(Categories)
# class  CategoriesAdmin(TranslationAdmin):
#     list_display = ("categories_title",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
# # @admin.register(GalleryListMedia)
# # class  GalleryListMediaAdmin(TranslationAdmin):
# #     list_display = ("image_url",)
# #     class Media:
# #         js = (
# #             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
# #             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
# #             'modeltranslation/js/tabbed_translation_fields.js',
# #         )
# #         css = {
# #             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
# @admin.register(VideosMedia)
# class VideosMediaAdmin(TranslationAdmin):
#     list_display = ("categories_type",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
# admin.site.register(GalleryList)
# admin.site.register(Categories)
# admin.site.register(ImagesMedia)
# admin.site.register(VideosMedia)
