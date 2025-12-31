from blogs.models import Blogs
from blogs.models import BlogsCategory
from blogs.models import Training
from modeltranslation.translator import translator, TranslationOptions,register

@register(Blogs)
class BlogsTranslationOptions(TranslationOptions):
    fields = ('author', 'title',  'description', 'published', 'read_time', 'category', 'favorite', 'bookmarked', 'cover')

@register(BlogsCategory)
class BlogsCategoryTranslationOptions(TranslationOptions):
    fields = ('title')

@register(Training)
class BlogsCategoryTranslationOptions(TranslationOptions):
    fields = ('title', 'description')