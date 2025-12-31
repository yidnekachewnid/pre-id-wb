from django.contrib import admin
# from Home.models import HeroHome
# from Home.models import TabOne
# from Home.models import AboutFayadaHome
# from Home.models import TabTwo
# from Home.models import CompanyAimsHome
# from Home.models import NidPrinciplesHome
# from Home.models import UpdatesHome
from Home.models import TestimonialsHome
# from Home.models import FAQHome
from modeltranslation.admin import TranslationAdmin
# @admin.register(HeroHome)
# class  HeroHomeAdmin(TranslationAdmin):
#     list_display = ("title", "subtitle", "buttontitle", "quote", "registration_Title",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
# @admin.register(TabOne)
# class  TabOneAdmin(TranslationAdmin):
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
# @admin.register(AboutFayadaHome)
# class  AboutFayadaHomeAdmin(TranslationAdmin):
#     list_display = ("title", "description", "subtitle",  "description_subtitle", "button_title",  "subtitle_1", "description_subtitle_1",  "button_title_1", "subtitle_2", "description_subtitle_2", "button_title_2",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
# @admin.register(TabTwo)
# class TabTwoAdmin(TranslationAdmin):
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


# @admin.register(CompanyAimsHome)
# class  CompanyAimsHomeAdmin(TranslationAdmin):
#     list_display = ("title_who", "description_who", "Learn_more_link", "subtitle", "description", "subtitle_1",  "description_1",  "subtitle_2",  "description_2")
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
# @admin.register(NidPrinciplesHome)
# class NidPrinciplesHomeAdmin(TranslationAdmin):
#     list_display = ("title", "description", "principle", "principle_1", "principle_2", "principle_3", "principle_4", "more_principle_link",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
# @admin.register(UpdatesHome)
# class UpdatesHomeAdmin(TranslationAdmin):
#     list_display = ("title", "news_title", "news_title_1", "news_title_2", "learn_more_newslink",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }
@admin.register(TestimonialsHome)
class TestimonialsHomeAdmin(TranslationAdmin):
    list_display = ("description","client_name","address")
    class Media:
        js = (
            'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
            'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
            'modeltranslation/js/tabbed_translation_fields.js',
        )
        css = {
            'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
        }
# @admin.register(FAQHome)
# class FAQHomeAdmin(TranslationAdmin):
#     list_display = ("title", "description", "drop_down_title", "drop_down_description",  "drop_down_title_1",  "drop_down_description_1", "drop_down_title_2", "drop_down_description_2", "drop_down_title_3", "drop_down_description_3", "drop_down_title_4", "drop_down_description_4", "drop_down_title_5", "drop_down_description_5", "button_title",)
#     class Media:
#         js = (
#             'http://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js',
#             'http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js',
#             'modeltranslation/js/tabbed_translation_fields.js',
#         )
#         css = {
#             'screen': ('modeltranslation/css/tabbed_translation_fields.css',),
#         }



# # admin.site.register(HeroHome)
# # admin.site.register(AboutFayadaHome)
# # admin.site.register(CompanyMottoHome)
# # admin.site.register(NidPrinciplesHome)
# # admin.site.register(UpdatesHome)
# # admin.site.register(TestimonialsHome)
# # admin.site.register(FAQHome)

