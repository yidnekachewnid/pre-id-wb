# api/urls.py
from django.urls import path, re_path
from django.conf import settings
from django.conf.urls.static import static
from .views import *
from . import views
from .views import SmsLogFilterView

urlpatterns = [
    # path('wel/', HomeView.as_view(), name="something"),
    # path('test/', AboutUsView.as_view(), name='getaboutushero'),
    # Home page paths go here
    #  path('Home/', HomeView.as_view(), name='Home-HeroSection'),
    #  path('Home/TabOne', TabOneView.as_view(), name='Home-TabOne'),
    #  path('Home/AboutFayada', AboutFayadaHomeView.as_view(), name='Home-AboutFayada'),
    #  path('Home/TabTwo', TabTwoView.as_view(), name='Home-TabTwo'),
    #  path('Home/CompanyAims', CompanyAimsHomeView.as_view(), name='Home-CompanyAims'),
    #  path('Home/NidPrinciples', NidPrinciplesHomeView.as_view(), name='Home-NidPrinciples'),
    #  path('Home/Updates', UpdatesHomeView.as_view(), name='Home-Updates'),
    path("Home/Testimonials", TestimonialsHomeView.as_view(), name="Home-Testimonials"),
    #  path('Home/FAQ', FAQHomeView.as_view(), name='Home-FAQ'),
    #  HeroSection page paths go here
    # path('HeroSec/', HeroSecView.as_view(), name='Hero_Section'),
    # About Us page paths go here
    #  path('AboutUs/', AboutUsView.as_view(), name='AboutUs-HeroSection '),
    path("AboutUs/History", HistoryAboutUsView.as_view(), name="AboutUs-History"),
    #  path('AboutUs/Pilot', PilotAboutUsView.as_view(), name='AboutUs-Pilot'),
    #  path('AboutUs/Enorllment', EnorllmentAboutUsView.as_view(), name='AboutUs-Enorllment'),
    #  path('AboutUs/DigitalIdentity', DigitalIdentityAboutUsView.as_view(), name='AboutUs-DigitalIdentity'),
    #  path('AboutUs/VacancyCareers', VacancyCareersAboutUsView.as_view(), name='AboutUs-VacancyCareers'),
    path("AboutUs/Partners", PartnersAboutUsView.as_view(), name="AboutUs-Partners"),
    # benefits page paths go here
    #  path('benefits/', benefitsView.as_view(), name='benefits-HeroSection'),
    #  path('benefits/Fayada', FayadaBenefitsView.as_view(), name='benefits-Fayada'),
    # # career page paths go here
    # #  path('career/', careerView.as_view(), name='career-HeroSection'),
    #  path('career/SearchSort', CareerSearchSortView.as_view(), name='career-SearchSort'),
    #  path('career/Categories', CareerCategoriesView.as_view(), name='career-Categories'),
    path(
        "career/Catgorieslists",
        CareerCatgorieslistsView.as_view(),
        name="career-Catgorieslists",
    ),
    #  path('career/ListDescription', CareerListDescriptionView.as_view(), name='career-ListDescription'),
    # # ContactUs page paths go here
    # # path('ContactUs/', ContactUsView.as_view(), name='ContactUs-HeroSection'),
    # path('ContactUs/Contact', ContactUs_ContactView.as_view(), name='ContactUs-Contact'),
    # path('ContactUs/WorkingHours', ContactUs_WorkingHoursView.as_view(), name='ContactUs-WorkingHours'),
    # Faq page paths go here
    path("Faq/", FaqView.as_view(), name="Faq"),
    # media page paths go here
    #  path('media/', mediaView.as_view(), name='media-HeroSection '),
    #  path('media/Categories', CategoriesMediaView.as_view(), name='media-Categories'),
    path("galleryy/", GalleryListView.as_view(), name="Gallery"),
    #  path('media/Videos', VideosMediaView.as_view(), name='media - Videos '),
    path("upload_to_flask_api/", views.upload_to_flask_api, name="upload_to_flask_api"),
    path("verify_captcha/", views.verify_captcha, name="verify_captcha"),
    #  News page paths go here
    # path('News/', NewsView.as_view(), name='News - HeroSection '),
    path("News/NewsSection", NewsImageSectionView.as_view(), name="News-NewsSection"),
    # path('News/TrendingTab', TrendingTabView.as_view(), name='News-TrendingTab'),
    path("News/TrendingNews", TrendingNewsView.as_view(), name="News-TrendingNews"),
    # path('News/TabEvents', TabEventsView.as_view(), name='News-TabEvents'),
    path("News/EventsNews", EventsNewsView.as_view(), name="News-EventsNews"),
    # Principles page paths go here
    # path('Principles/', PrinciplesView.as_view(), name='Principles-HeroSection '),
    path(
        "Principles/NidPrinciplesDetail",
        NidPrinciplesDetailView.as_view(),
        name="Principles-NidPrinciplesDetail",
    ),
    # Resources page paths go here
    path(
        "Resources/Categories",
        ResourcesCategoriesView.as_view(),
        name="Resources-Categories",
    ),
    # Strategies page paths go here
    #  path('Strategies/', StrategiesView.as_view(), name='Strategies-HeroSection '),
    path(
        "Strategies/Strategiesdetail",
        StrategiesdetailView.as_view(),
        name="Strategies-Strategiesdetail",
    ),
    path("enrollment-numbers/", NumbersDetailView.as_view(), name="enrollment-numbers"),
    path("training/", TrainingView.as_view(), name="training"),
    # # Services page paths go here
    #  path('Services/', AboutUsView.as_view(), name='getaboutushero'),
    #  path('Updates/', AboutUsView.as_view(), name='getaboutushero'),
    #  # ontactUs page paths go here
    #  path('ContactUs/', AboutUsView.as_view(), name='getaboutushero'),\
    # credentials page paths go here
    #  path('credentials/', credentialsView.as_view(), name='Credentials'),
    # Enrollments page paths go here
    path("Enrollment/", EnrollmentsDetailView.as_view(), name="Enrollment"),
    # Locations page paths go here
    path("Locations/", LocationsDetailView.as_view(), name="Locations"),
    path("Blogs/", BlogDetailView.as_view(), name="Blogs"),
    path("logos/", download_logos, name="download_logos"),
    path("get_regId/", get_regId_with_phone_number, name="get_regId_with_phone_number"),
    path("resend_regId/", resend_sms_regId, name="resend_sms_regId"),
    path("verify_captcha/", verify_captcha, name="verify_captcha"),
    path("submit_form/", form_submission, name="form_submission"),
    path("test/", test_form, name="form_submission"),
    # path('getSMSResent', SmsLogFilterView.as_view(), name='get_sms_resent'),
    # path('sms-logs/<str:period>/', SmsLogFilterView.as_view(), name='sms-log-filter'),
    path("sms-logs/", SmsLogView.as_view(), name="sms-log-view"),
    path("getSMSResent", SmsLogFilterView.as_view(), name="sms-log-filter-view"),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
