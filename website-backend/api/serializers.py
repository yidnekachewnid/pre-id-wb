# api/serializers.py
from rest_framework import serializers
from AboutUs.models import *
from Home.models import *
from Services.models import *
from ContactUs.models import *
from Updates.models import *
from Faq.models import *
from Resources.models import *
from benefits.models import *
from career.models import *
from galleryy.models import *
from News.models import *
from Principles.models import *
from Strategies.models import *
# from HeroSec.models import *
from credentials.models import *
from Enrollment.models import *
from locations.models import*
from blogs.models import *
from SmsLog.models import SmsLog


class HomeSerializer(serializers.ModelSerializer):
    # class Meta:
    #     model = HeroHome
    #     fields = '__all__'

    # class Meta:
    #     model = TabOne
    #     fields = '__all__'

    # class Meta:
    #     model = AboutFayadaHome
    #     fields = '__all__'

    # class Meta:
    #     model = TabTwo
    #     fields = '__all__'

    # class Meta:
    #     model = CompanyAimsHome
    #     fields = '__all__'
    
    # class Meta:
    #     model = NidPrinciplesHome
    #     fields = '__all__'
    # class Meta:
    #     model = UpdatesHome
    #     fields = '__all__'
    class Meta:
        model = TestimonialsHome
        fields = '__all__'
    # class Meta:
    #     model = FAQHome
    #     fields = '__all__'

# class HeroSecSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = HeroSection
#         fields = '__all__'

class AboutUsSerializer(serializers.ModelSerializer):
    # class Meta:
    #     model = HeroAboutUs
    #     fields = '__all__'
    class Meta:
        model = HistoryAboutUs
        fields = '__all__'
    # class Meta:
    #     model = PilotAboutUs
    #     fields = '__all__'
    # class Meta:
    #     model = EnorllmentAboutUs
    #     fields = '__all__'
    # class Meta:
    #     model = DigitalIdentityAboutUs
    #     fields = '__all__'
    # class Meta:
    #     model = VacancyCareersAboutUs
    #     fields = '__all__'
    class Meta:
        model = PartnersAboutUs
        fields = '__all__'
    
# class ServicesSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = HeroServices
#         fields = '__all__'

# class UpdatesSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = HeroUpdates
#         fields = '__all__'

class FaqSerializer(serializers.ModelSerializer):
    class Meta:
        model = Faq
        fields = '__all__'


# class ContactUsSerializer(serializers.ModelSerializer):
#     # class Meta:
#     #     model = HeroContactUs
#     #     fields = '__all__'
#     class Meta:
#         model = ContactUs_Contact
#         fields = '__all__'
#     class Meta:
#         model = ContactUs_WorkingHours
#         fields = '__all__'
    
# class benefitsSerializer(serializers.ModelSerializer):
#     # class Meta:
#     #     model = HeroBenefits
#     #     fields = '__all__'
#     class Meta:
#         model = FayadaBenefits
#         fields = '__all__'
class careerSerializer(serializers.ModelSerializer):
    # class Meta:
    #     model = HeroCareer
    #     fields = '__all__'
    # class Meta:
    #     model = SearchSortCareer
    #     fields = '__all__'
    # class Meta:
    #     model = CategoriesCareer
    #     fields = '__all__'
    class Meta:
        model = CatgorieslistsCareer
        fields = '__all__'
    # class Meta:
    #     model = ListDescriptionCareer
    #     fields = '__all__'
        
# class credentialsSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Credentials
#         fields = '__all__'

class galleryySerializer(serializers.ModelSerializer):
    # class Meta:
    #     model = HeroMedia
    #     fields = '__all__'
    # class Meta:
    #     model = Categories
    #     fields = '__all__'
    class Meta:
        model = GalleryList
        fields = '__all__'
    # class Meta:
    #     model = VideosMedia
    #     fields = '__all__'
    
class NewsSerializer(serializers.ModelSerializer):
    # class Meta:
    #     model = HeroNews
    #     fields = '__all__'
    class Meta:
        model = NewsSection
        fields = '__all__'
    # class Meta:
    #     model = TabTr
    #     fields = '__all__'
    # class Meta:
    #     model = TrendingNews
    #     fields = '__all__'
    # class Meta:
    #     model = TabEv
    #     fields = '__all__'
    class Meta:
        model = EventsNews
        fields = '__all__'

class PrinciplesSerializer(serializers.ModelSerializer):
    # class Meta:
    #     model = HeroPrinciples
    #     fields = '__all__'
    class Meta:
        model = NidPrinciples
        fields = '__all__'
    
class StrategiesSerializer(serializers.ModelSerializer):
    # class Meta:
    #     model = Herostrategies
    #     fields = '__all__'
    class Meta:
        model = Strategies
        fields = '__all__'


class ResourcesSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResourcesCategories
        fields = '__all__'
class EnrollmentSerialiezer(serializers.ModelSerializer):
    class Meta:
        model = Enrollments
        fields = '__all__'
    class Meta:
        model = Numbers
        fields = '__all__'
class LocationSerializer(serializers.ModelSerializer):
     class Meta:
        model = Locations
        fields = '__all__'
class BlogSerializer(serializers.ModelSerializer):
     class Meta:
        model = Blogs
        fields = '__all__'
     class Meta:
        model = BlogsCategory
        fields = '__all__'
     class Meta:
        model = Training
        fields = '__all__'


# class BlogCategorySerializer(serializers.ModelSerializer):
     

class SmsLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = SmsLog
        fields = ['reg_id', 'sent_status', 'timestamp']



