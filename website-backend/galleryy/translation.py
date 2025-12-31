# # from media.models import HeroMedia
# from media.models import Categories
# # from media.models import ImagesMedia
from galleryy.models import GalleryList
from modeltranslation.translator import translator, TranslationOptions,register

@register(GalleryList)
class HeroMediaTranslationOptions(TranslationOptions):
    fields = ('caption', 'title')
# @register(Categories)
# class CategoriesTranslationOptions(TranslationOptions):
#     fields = ('categories_title',)
# # @register(ImagesMedia)
# # class ImagesMediaTranslationOptions(TranslationOptions):
# #     fields = ('title', 'read_more_link', 'description', 'categories_type', 'category_type')
# # @register(VideosMedia)
# # class  VideosMediaTranslationOptions(TranslationOptions):
# #     fields = ('categories_type', 'category_type')
