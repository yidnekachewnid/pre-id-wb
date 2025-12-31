# from Home.models import  HeroHome
# from Home.models import  TabOne
# from Home.models import AboutFayadaHome
# from Home.models import  TabTwo
# from Home.models import CompanyAimsHome
# from Home.models import NidPrinciplesHome
# from Home.models import UpdatesHome
from Home.models import TestimonialsHome
# from Home.models import FAQHome
from modeltranslation.translator import translator, TranslationOptions,register

# @register(HeroHome)
# class  HeroHomeTranslationOptions(TranslationOptions):
#     fields = ('title', 'subtitle', 'buttontitle', 'quote', 'registration_Title')

# @register(TabOne)
# class  TabOneTranslationOptions(TranslationOptions):
#     fields = ('title',)
# @register(AboutFayadaHome)
# class  AboutFayadaHomeTranslationOptions(TranslationOptions):
#     fields = ('title', 'description', 'subtitle',  'description_subtitle', 'button_title',  'subtitle_1', 'description_subtitle_1',  'button_title_1', 'subtitle_2', 'description_subtitle_2', 'button_title_2')

# @register(TabTwo)
# class  TabTwoTranslationOptions(TranslationOptions):
#     fields = ('title',)

# @register(CompanyAimsHome)
# class CompanyAimsHomeTranslationOptions(TranslationOptions):
#     fields = ('title_who', 'description_who', 'Learn_more_link', 'subtitle', 'description', 'subtitle_1',  'description_1',  'subtitle_2',  'description_2')
# @register(NidPrinciplesHome)
# class NidPrinciplesHomeTranslationOptions(TranslationOptions):
#     fields = ('title', 'description', 'principle', 'principle_1', 'principle_2', 'principle_3', 'principle_4', 'more_principle_link')
# @register(UpdatesHome)
# class UpdatesHomeTranslationOptions(TranslationOptions):
#     fields = ('title', 'news_title', 'news_title_1', 'news_title_2', 'learn_more_newslink')
@register(TestimonialsHome)
class  TestimonialsHomeTranslationOptions(TranslationOptions):
    fields = ('description', 'client_name', 'address')
# @register(FAQHome)
# class  FAQHomeTranslationOptions(TranslationOptions):
    # fields = ('title', 'description', 'drop_down_title', 'drop_down_description',  'drop_down_title_1',  'drop_down_description_1', 'drop_down_title_2', 'drop_down_description_2', 'drop_down_title_3', 'drop_down_description_3', 'drop_down_title_4', 'drop_down_description_4', 'drop_down_title_5', 'drop_down_description_5', 'button_title')