from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from django.core.cache import cache

# Import from the actual model locations
from Home.models import TestimonialsHome
from AboutUs.models import HistoryAboutUs, PartnersAboutUs
from career.models import CatgorieslistsCareer
from galleryy.models import GalleryList
from News.models import NewsSection, TrendingNews, EventsNews
from Principles.models import NidPrinciples
from Strategies.models import Strategies
from Resources.models import ResourcesCategories
from blogs.models import Blogs
from Faq.models import Faq
from Enrollment.models import Enrollments
from locations.models import Locations

# Dictionary mapping models to their cache keys
CACHE_KEYS = {
    TestimonialsHome: 'testimonials_home',
    HistoryAboutUs: 'history_about_us',
    PartnersAboutUs: 'partners_about_us',
    CatgorieslistsCareer: 'career_categories',
    GalleryList: 'gallery_list',
    NewsSection: 'news_image_section',
    TrendingNews: 'trending_news',
    EventsNews: 'events_news',
    NidPrinciples: 'nid_principles_detail',
    Strategies: 'strategies_detail',
    ResourcesCategories: 'resources_categories',
    Blogs: 'blog_detail',
    Faq: 'faq',
    Enrollments: 'enrollments_detail',
    Locations: 'locations_detail'
}

@receiver([post_save, post_delete])
def invalidate_cache(sender, **kwargs):
    """
    Signal receiver to invalidate cache when a model is saved or deleted
    """
    if sender in CACHE_KEYS:
        cache_key = CACHE_KEYS[sender]
        cache.delete(cache_key) 