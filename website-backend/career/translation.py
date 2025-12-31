# from career.models import HeroCareer
# from career.models import SearchSortCareer
# from career.models import CategoriesCareer
from career.models import CatgorieslistsCareer
# from career.models import ListDescriptionCareer
from modeltranslation.translator import translator, TranslationOptions,register

# @register(HeroCareer)
# class  HeroCareerTranslationOptions(TranslationOptions):
#     fields = ('title', 'colored_title', 'title_1')
# @register(SearchSortCareer)
# class  SearchSortCareerTranslationOptions(TranslationOptions):
#     fields = ('sort_title1', 'sort_title2')
# @register(CategoriesCareer)
# class CategoriesCareerTranslationOptions(TranslationOptions):
#     fields = ('title',)
@register(CatgorieslistsCareer)
class  CatgorieslistsCareerTranslationOptions(TranslationOptions):
    fields = ('title', 'category', 'address',  'qualification',  'level',  'salary',  'quantity',  'description',  'department',)
# @register(ListDescriptionCareer)
# class  ListDescriptionCareerTranslationOptions(TranslationOptions):
#     fields = ('description', 'category_type')