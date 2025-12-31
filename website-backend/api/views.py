from django.shortcuts import render
from django.utils import timezone
from django.http import HttpResponse, HttpResponseForbidden, JsonResponse
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.renderers import JSONRenderer
from django.core.cache import cache
from django.views.decorators.cache import cache_page, never_cache
from django.utils.decorators import method_decorator
from .serializers import *
import pandas as pd
import requests
import os
import hashlib
import redis
import datetime
import re
from django.core.files.base import ContentFile
from django.views.decorators.csrf import csrf_exempt
import json
from retrying import retry
import logging
from decouple import config
from datetime import timedelta
import urllib3
from django.db.models import Q

# Suppress only the single InsecureRequestWarning from urllib3 needed
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger()

# Create a file handler
file_handler = logging.FileHandler('sms_send.txt')
file_handler.setLevel(logging.WARNING)

# Create a formatter for the file handler
formatter = logging.Formatter('%(asctime)s - %(levelname)s - %(message)s')
file_handler.setFormatter(formatter)

# Add the file handler to the root logger
logger.addHandler(file_handler)

# Initialize Redis
r = redis.Redis(host='redis', port=6379, db=0)

@method_decorator(cache_page(60 * 15), name='dispatch')
class TestimonialsHomeView(APIView):
    serializer_class = HomeSerializer
    renderer_classes = [JSONRenderer]
    
    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'testimonials_home'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        detail = list(
            {
                "description": detail.description if detail.description != "nan" else "",
                "client_name": detail.client_name if detail.client_name != "nan" else "",
                "address": detail.address if detail.address != "nan" else "",
                "description_amh": detail.description_am if detail.description_am != "nan" else "", 
                "clientname_amh": detail.client_name_am if detail.client_name_am != "nan" else "",
                "address_amh": detail.address_am if detail.address_am != "nan" else "",
                "description_om": detail.description_om if detail.description_om != "nan" else "",
                "clientname_om": detail.client_name_om if detail.client_name_om != "nan" else "",
                "address_om": detail.address_om if detail.address_om != "nan" else "",
                "description_ti": detail.description_ti if detail.description_ti != "nan" else "",
                "clientname_ti": detail.client_name_ti if detail.client_name_ti != "nan" else "",
                "address_ti": detail.address_ti if detail.address_ti != "nan" else "",
                "description_aa": detail.description_aa if detail.description_aa != "nan" else "",
                "clientname_aa": detail.client_name_aa if detail.client_name_aa != "nan" else "",
                "address_aa": detail.address_aa if detail.address_aa != "nan" else "",
                "description_sid": detail.description_sid if detail.description_sid != "nan" else "",
                "clientname_sid": detail.client_name_sid if detail.client_name_sid != "nan" else "",
                "address_sid": detail.address_sid if detail.address_sid != "nan" else "",
            }
            for detail in TestimonialsHome.objects.order_by('-id').iterator()
        )

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)

@method_decorator(cache_page(60 * 15), name='dispatch')
class HistoryAboutUsView(APIView):
    serializer_class = AboutUsSerializer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'history_about_us'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)
      
        detail = list(
            {
                "date": detail.date, 
                "event": detail.event, 
                "year": detail.year, 
                "date_amh": detail.date_am, 
                "event_amh": detail.event_am, 
                "year_amh": detail.year_am,
                "date_om": detail.date_om,
                "event_om": detail.event_om,
                "year_om": detail.year_om,
                "date_ti": detail.date_ti,
                "event_ti": detail.event_ti,
                "year_ti": detail.year_ti,
                "date_aa": detail.date_aa,
                "event_aa": detail.event_aa,
                "year_aa": detail.year_aa,
                "date_sid": detail.date_sid,
                "event_sid": detail.event_sid,
                "year_sid": detail.year_sid,
            }
            for detail in HistoryAboutUs.objects.order_by('-id').iterator()
        )

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)

@method_decorator(cache_page(60 * 15), name='dispatch')
class PartnersAboutUsView(APIView):
    serializer_class = AboutUsSerializer
        
    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'partners_about_us'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        detail = list(
            {
                "logo": detail.logo.url,
                "partner_name": detail.partner_name,
            }
            for detail in PartnersAboutUs.objects.order_by('-id').iterator()
        )

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)

@method_decorator(cache_page(60 * 15), name='dispatch')
class CareerCatgorieslistsView(APIView):
    serializer_class = careerSerializer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'career_categories'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

         

        detail = list(
            {
                "title": detail.title if detail.title != "nan" else "", 
                "category": detail.category if detail.category != "nan" else "", 
                "address": detail.address if detail.address != "nan" else "", 
                "qualification": detail.qualification if detail.qualification != "nan" else "", 
                "level": detail.level if detail.level != "nan" else "", 
                "salary": detail.salary if detail.salary != "nan" else "", 
                "quantity": detail.quantity if detail.quantity != "nan" else "",
                "description": detail.description if detail.description != "nan" else "", 
                "department": detail.department if detail.department != "nan" else "",
                "status": detail.status if detail.status != "nan" else "",
                "title_amh": detail.title_am if detail.title_am != "nan" else "", 
                "category_amh": detail.category_am if detail.category_am != "nan" else "", 
                "address_amh": detail.address_am if detail.address_am != "nan" else "", 
                "qualification_amh": detail.qualification_am if detail.qualification_am != "nan" else "", 
                "level_amh": detail.level_am if detail.level_am != "nan" else "", 
                "salary_amh": detail.salary_am if detail.salary_am != "nan" else "", 
                "quantity_amh": detail.quantity_am if detail.quantity_am != "nan" else "",
                "description_amh": detail.description_am if detail.description_am != "nan" else "", 
                "department_amh": detail.department_am if detail.department_am != "nan" else "",
                "title_om": detail.title_om if detail.title_om != "nan" else "",
                "category_om": detail.category_om if detail.category_om != "nan" else "",
                "address_om": detail.address_om if detail.address_om != "nan" else "",
                "qualification_om": detail.qualification_om if detail.qualification_om != "nan" else "",
                "level_om": detail.level_om if detail.level_om != "nan" else "",
                "salary_om": detail.salary_om if detail.salary_om != "nan" else "",
                "quantity_om": detail.quantity_om if detail.quantity_om != "nan" else "",
                "description_om": detail.description_om if detail.description_om != "nan" else "",
                "department_om": detail.department_om if detail.department_om != "nan" else "",
                "title_ti": detail.title_ti if detail.title_ti != "nan" else "",
                "category_ti": detail.category_ti if detail.category_ti != "nan" else "",
                "address_ti": detail.address_ti if detail.address_ti != "nan" else "",
                "qualification_ti": detail.qualification_ti if detail.qualification_ti != "nan" else "",
                "level_ti": detail.level_ti if detail.level_ti != "nan" else "",
                "salary_ti": detail.salary_ti if detail.salary_ti != "nan" else "",
                "quantity_ti": detail.quantity_ti if detail.quantity_ti != "nan" else "",
                "description_ti": detail.description_ti if detail.description_ti != "nan" else "",
                "department_ti": detail.department_ti if detail.department_ti != "nan" else "",
                "title_aa": detail.title_aa if detail.title_aa != "nan" else "",
                "category_aa": detail.category_aa if detail.category_aa != "nan" else "",
                "address_aa": detail.address_aa if detail.address_aa != "nan" else "",
                "qualification_aa": detail.qualification_aa if detail.qualification_aa != "nan" else "",
                "level_aa": detail.level_aa if detail.level_aa != "nan" else "",
                "salary_aa": detail.salary_aa if detail.salary_aa != "nan" else "",
                "quantity_aa": detail.quantity_aa if detail.quantity_aa != "nan" else "",
                "description_aa": detail.description_aa if detail.description_aa != "nan" else "",
                "department_aa": detail.department_aa if detail.department_aa != "nan" else "",
                "title_sid": detail.title_sid if detail.title_sid != "nan" else "",
                "category_sid": detail.category_sid if detail.category_sid != "nan" else "",
                "address_sid": detail.address_sid if detail.address_sid != "nan" else "",
                "qualification_sid": detail.qualification_sid if detail.qualification_sid != "nan" else "",
                "level_sid": detail.level_sid if detail.level_sid != "nan" else "",
                "salary_sid": detail.salary_sid if detail.salary_sid != "nan" else "",
                "quantity_sid": detail.quantity_sid if detail.quantity_sid != "nan" else "",
                "description_sid": detail.description_sid if detail.description_sid != "nan" else "",
                "department_sid": detail.department_sid if detail.department_sid != "nan" else "",
            }
            for detail in CatgorieslistsCareer.objects.order_by('-id').iterator()
        )

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)

@method_decorator(cache_page(60 * 15), name='dispatch')
class GalleryListView(APIView):
    serializer_class = galleryySerializer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'gallery_list'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)
        
        detail = list(
            {
                "image_url": detail.image_url.url if detail.image_url != "nan" else "", 
                "video_url": detail.video_url if detail.video_url != "nan" else "", 
                "caption": detail.caption if detail.caption != "nan" else "", 
                "type": detail.type if detail.type != "nan" else "", 
                "title": detail.title if detail.title != "nan" else "",
                "caption_amh": detail.caption_am if detail.caption_am != "nan" else "", 
                "title_amh": detail.title_am if detail.title_am != "nan" else "",
                "image_type": detail.image_type if detail.image_type != "nan" else "",
                "count": detail.count if detail.count else ""
            }
            for detail in GalleryList.objects.order_by('-id').iterator()
        )

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)

@method_decorator(never_cache, name='dispatch')
class NewsImageSectionView(APIView):
    serializer_class = NewsSerializer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")

        try:
            page = int(request.GET.get('page', 1))
            page_size = int(request.GET.get('page_size', 6))
        except ValueError:
            page, page_size = 1, 10

        if page < 1:
            page = 1
        if page_size < 1:
            page_size = 10

        # Filtering
        type_filter = request.GET.get('type')
        title_filter = request.GET.get('title')
        print(f"Type filter: {type_filter}, Title filter: {title_filter}")

        queryset = NewsSection.objects.order_by('-id')
        if type_filter:
            queryset = queryset.filter(type=type_filter)
        if title_filter:
            queryset = queryset.filter(title__icontains=title_filter)

        total_count = queryset.count()
        total_pages = (total_count + page_size - 1) // page_size
        start = (page - 1) * page_size
        end = start + page_size

        # Fields param (list)
        fields_param = request.GET.getlist('fields')
        requested_fields = set(fields_param) if fields_param else None

        # Fields requiring special processing (e.g., .url access)
        special_fields = {
            "image", "image_amh", "image_om", "image_ti", "image_aa", "image_sid"
        }
        requires_special_handling = requested_fields and (requested_fields & special_fields)

        if requested_fields and not requires_special_handling:
            # Efficient DB query using only required fields
            page_queryset = list(queryset.values(*requested_fields)[start:end])
        else:
            # Full object query needed for image field `.url`
            page_queryset = queryset[start:end]
            detail = []
            for obj in page_queryset:
                data = {
                    "image": obj.image.url if obj.image else "",
                    "title": obj.title,
                    "description": obj.description,
                    "date": obj.date,
                    "type": obj.type,
                    "sub_title": obj.sub_title,
                    "document": obj.document,
                    "status": obj.status,
                    "title_amh": obj.title_am,
                    "description_amh": obj.description_am,
                    "date_amh": obj.date_am,
                    "sub_title_amh": obj.sub_title_am,
                    "image_amh": obj.image_am.url if obj.image_am else "",
                    "title_om": obj.title_om,
                    "description_om": obj.description_om,
                    "date_om": obj.date_om,
                    "sub_title_om": obj.sub_title_om,
                    "image_om": obj.image_om.url if obj.image_om else "",
                    "title_ti": obj.title_ti,
                    "description_ti": obj.description_ti,
                    "date_ti": obj.date_ti,
                    "sub_title_ti": obj.sub_title_ti,
                    "image_ti": obj.image_ti.url if obj.image_ti else "",
                    "title_aa": obj.title_aa,
                    "description_aa": obj.description_aa,
                    "date_aa": obj.date_aa,
                    "sub_title_aa": obj.sub_title_aa,
                    "image_aa": obj.image_aa.url if obj.image_aa else "",
                    "title_sid": obj.title_sid,
                    "description_sid": obj.description_sid,
                    "date_sid": obj.date_sid,
                    "sub_title_sid": obj.sub_title_sid,
                    "image_sid": obj.image_sid.url if obj.image_sid else "",
                }
                # Filter fields if specified
                if requested_fields:
                    data = {k: v for k, v in data.items() if k in requested_fields}
                detail.append(data)
            page_queryset = detail

        response_data = {
            'count': total_count,
            'total_pages': total_pages,
            'current_page': page,
            'page_size': page_size,
            'results': page_queryset
        }

        # cache.set(cache_key, response_data, timeout=60*5)
        return Response(response_data)

@method_decorator(cache_page(60 * 15), name='dispatch')
class TrendingNewsView(APIView):
    serializer_class = NewsSerializer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'trending_news'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        # Pagination parameters
        try:
            page = int(request.GET.get('page', 1))
            page_size = int(request.GET.get('page_size', 10))
        except ValueError:
            page = 1
            page_size = 10
        if page < 1:
            page = 1
        if page_size < 1:
            page_size = 10

        # Filter by type if provided
        type_filter = request.GET.get('type')
        queryset = TrendingNews.objects.order_by('-date')
        if type_filter:
            queryset = queryset.filter(type=type_filter)

        total_count = queryset.count()
        total_pages = (total_count + page_size - 1) // page_size
        start = (page - 1) * page_size
        end = start + page_size
        page_queryset = queryset[start:end]

        detail = list(
            {
                "image": detail.image.url, 
                "title": detail.title,
                "description": detail.description, 
                "date": detail.date,  
                "type": detail.type, 
                "sub_title": detail.sub_title,
                "title_amh": detail.title_am, 
                "description_amh": detail.description_am, 
                "date_amh": detail.date_am, 
                "sub_title_amh": detail.sub_title_am,
                "title_om": detail.title_om,
                "description_om": detail.description_om,
                "date_om": detail.date_om,
                "sub_title_om": detail.sub_title_om,
                "title_ti": detail.title_ti,
                "description_ti": detail.description_ti,
                "date_ti": detail.date_ti,
                "sub_title_ti": detail.sub_title_ti,
                "title_aa": detail.title_aa,
                "description_aa": detail.description_aa,
                "date_aa": detail.date_aa,
                "sub_title_aa": detail.sub_title_aa,
                "title_sid": detail.title_sid,
                "description_sid": detail.description_sid,
                "date_sid": detail.date_sid,
                "sub_title_sid": detail.sub_title_sid,
            }
            for detail in page_queryset
        )

        response_data = {
            'count': total_count,
            'total_pages': total_pages,
            'current_page': page,
            'page_size': page_size,
            'results': detail
        }

        # cache.set(cache_key, response_data, timeout=60*5)
        return Response(response_data)

@method_decorator(cache_page(60 * 15), name='dispatch')
class EventsNewsView(APIView):
    serializer_class = NewsSerializer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'events_news'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        # Pagination parameters
        try:
            page = int(request.GET.get('page', 1))
            page_size = int(request.GET.get('page_size', 10))
        except ValueError:
            page = 1
            page_size = 10
        if page < 1:
            page = 1
        if page_size < 1:
            page_size = 10

        # Filter by type if provided
        type_filter = request.GET.get('type')
        queryset = EventsNews.objects.order_by('-date')
        if type_filter:
            queryset = queryset.filter(type=type_filter)

        total_count = queryset.count()
        total_pages = (total_count + page_size - 1) // page_size
        start = (page - 1) * page_size
        end = start + page_size
        page_queryset = queryset[start:end]

        detail = list(
            {
                "image": detail.image.url if detail.image != "nan" else "", 
                "title": detail.title if detail.title != "nan" else "",
                "description": detail.description if detail.description != "nan" else "", 
                "date": detail.date if detail.date != "nan" else "",  
                "type": detail.type if detail.type != "nan" else "", 
                "sub_title": detail.sub_title if detail.sub_title != "nan" else "",
                "title_amh": detail.title_am if detail.title_am != "nan" else "", 
                "description_amh": detail.description_am if detail.description_am != "nan" else "", 
                "date_amh": detail.date_am if detail.date_am != "nan" else "", 
                "sub_title_amh": detail.sub_title_am if detail.sub_title_am != "nan" else "",
                "title_om": detail.title_om if detail.title_om != "nan" else "",
                "description_om": detail.description_om if detail.description_om != "nan" else "",
                "date_om": detail.date_om if detail.date_om != "nan" else "",
                "sub_title_om": detail.sub_title_om if detail.sub_title_om != "nan" else "",
                "title_ti": detail.title_ti if detail.title_ti != "nan" else "",
                "description_ti": detail.description_ti if detail.description_ti != "nan" else "",
                "date_ti": detail.date_ti if detail.date_ti != "nan" else "",
                "sub_title_ti": detail.sub_title_ti if detail.sub_title_ti != "nan" else "",
                "title_aa": detail.title_aa if detail.title_aa != "nan" else "",
                "description_aa": detail.description_aa if detail.description_aa != "nan" else "",
                "date_aa": detail.date_aa if detail.date_aa != "nan" else "",
                "sub_title_aa": detail.sub_title_aa if detail.sub_title_aa != "nan" else "",
                "title_sid": detail.title_sid if detail.title_sid != "nan" else "",
                "description_sid": detail.description_sid if detail.description_sid != "nan" else "",
                "date_sid": detail.date_sid if detail.date_sid != "nan" else "",
                "sub_title_sid": detail.sub_title_sid if detail.sub_title_sid != "nan" else "",
            }
            for detail in page_queryset
        )

        response_data = {
            'count': total_count,
            'total_pages': total_pages,
            'current_page': page,
            'page_size': page_size,
            'results': detail
        }

        # cache.set(cache_key, response_data, timeout=60*5)
        return Response(response_data)

@method_decorator(cache_page(60 * 15), name='dispatch')
class NidPrinciplesDetailView(APIView):
    serializer_class = PrinciplesSerializer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'nid_principles_detail'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        detail = list(
            {
                "title": detail.title, 
                "description": detail.description, 
                "title_amh": detail.title_am, 
                "description_amh": detail.description_am,
                "title_om": detail.title_om,
                "description_om": detail.description_om,
                "title_ti": detail.title_ti,
                "description_ti": detail.description_ti,
                "title_aa": detail.title_aa,
                "description_aa": detail.description_aa,
                "title_sid": detail.title_sid,
                "description_sid": detail.description_sid,
            }
            for detail in NidPrinciples.objects.order_by('-id').iterator()
        )

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)

@method_decorator(cache_page(60 * 15), name='dispatch')
class StrategiesdetailView(APIView):
    serializer_class = StrategiesSerializer
    
    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'strategies_detail'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        

        detail = list(
            {
                "title": detail.title, 
                "text": detail.text, 
                "title_amh": detail.title_am, 
                "text_amh": detail.text_am,
                "title_om": detail.title_om,
                "text_om": detail.text_om,
                "title_ti": detail.title_ti,
                "text_ti": detail.text_ti,
                "title_aa": detail.title_aa,
                "text_aa": detail.text_aa,
                "title_sid": detail.title_sid,
                "text_sid": detail.text_sid,
                "image_url": detail.image_url.url if hasattr(detail.image_url, 'url') else detail.image_url
            }
            for detail in Strategies.objects.order_by('-id').iterator()
        )

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)


@method_decorator(cache_page(60 * 15), name='dispatch')  # Cache for 15 minutes
class ResourcesCategoriesView(APIView):
    serializer_class = ResourcesSerializer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'resources_categories'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        

        detail = [{
            "title": detail.title if detail.title != "nan" else "", 
            "description": detail.description if detail.description != "nan" else "",
            "document": detail.document if detail.document != "nan" else "", 
            "category": detail.category if detail.category != "nan" else "", 
            "view": detail.view if detail.view != "nan" else "", 
            "image": detail.image.url if detail.image != "nan" else "",
            "date": detail.date if detail.date != "nan" else "",
            "title_amh": detail.title_am if detail.title_am != "nan" else "", 
            "description_amh": detail.description_am if detail.description_am != "nan" else "",  
            "title_ti": detail.title_ti if detail.title_ti != "nan" else "",
            "description_ti": detail.description_ti if detail.description_ti != "nan" else "",
            "title_aa": detail.title_aa if detail.title_aa != "nan" else "",
            "description_aa": detail.description_aa if detail.description_aa != "nan" else "",
        } for detail in ResourcesCategories.objects.order_by('-date')]

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)


class FaqView(APIView):
    serializer_class = FaqSerializer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'faq'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        

        detail = list(
            {
                "question": detail.question if detail.question != "nan" else "", 
                "answer": detail.answer if detail.answer != "nan" else "", 
                "type": detail.type if detail.type != "nan" else "", 
                "number": detail.number if detail.number != "nan" else "",
                "question_amh": detail.question_am if detail.question_am != "nan" else "", 
                "answer_amh": detail.answer_am if detail.answer_am != "nan" else "",
                "question_om": detail.question_om if detail.question_om != "nan" else "",
                "answer_om": detail.answer_om if detail.answer_om != "nan" else "",
                "question_ti": detail.question_ti if detail.question_ti != "nan" else "",
                "answer_ti": detail.answer_ti if detail.answer_ti != "nan" else "",
                "question_aa": detail.question_aa if detail.question_aa != "nan" else "",
                "answer_aa": detail.answer_aa if detail.answer_aa != "nan" else "",
                "question_sid": detail.question_sid if detail.question_sid != "nan" else "",
                "answer_sid": detail.answer_sid if detail.answer_sid != "nan" else "",
            }
            for detail in Faq.objects.order_by('-id').iterator()
        )

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)

@method_decorator(cache_page(60 * 15), name='dispatch')
class EnrollmentsDetailView(APIView):
    serializer_class = EnrollmentSerialiezer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'enrollments_detail'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        

        detail = list(
            {
                "title": detail.title, 
                "text": detail.text, 
                "image_url": detail.image_url.url, 
                "title_amh": detail.title_am, 
                "text_amh": detail.text_am,
                "title_om": detail.title_om,
                "text_om": detail.text_om,
                "title_ti": detail.title_ti,
                "text_ti": detail.text_ti,
                "title_aa": detail.title_aa,
                "text_aa": detail.text_aa,
                "title_sid": detail.title_sid,
                "text_sid": detail.text_sid,
            }
            for detail in Enrollments.objects.order_by('-id').iterator()
        )

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)


@method_decorator(never_cache, name='dispatch')  # Cache for 15 mins
class NumbersDetailView(APIView):
    serializer_class = EnrollmentSerialiezer  # Optional, in case you switch to serializer-based

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")

        # cache_key = 'numbers_detail'
        # cached_response = cache.get(cache_key)
        # if cached_response:
        #     return Response(cached_response)

        details = list(
            {
                "id": obj.id,
                "registration": obj.registration,
                "authentication": obj.authentication,
                "partners": obj.partners,
            }
            for obj in Numbers.objects.order_by('-id').iterator()
        )

        # Optional: Cache result for 5 mins
        # cache.set(cache_key, details, timeout=60 * 5)

        return Response(details)

@method_decorator(cache_page(60 * 15), name='dispatch')
class LocationsDetailView(APIView):
    serializer_class = EnrollmentSerialiezer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'locations_detail'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        

        detail = list(
            {
                "location_name": detail.location_name if detail.location_name != "nan" else "", 
                "address": detail.address if detail.address != "nan" else "", 
                "longitude": detail.longitude if detail.longitude != "nan" else "", 
                "latitude": detail.latitude if detail.latitude != "nan" else "", 
                "status": detail.status if detail.status else "",
                "locationType": detail.locationType if detail.locationType else "",
            }
            for detail in Locations.objects.order_by('-id').iterator()
        )

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)

@method_decorator(cache_page(60 * 15), name='dispatch')
class BlogDetailView(APIView):
    serializer_class = BlogSerializer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'blog_detail'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        

        blogs = list(
            {
                "author": blog.author,
                "blogData": {
                    "title": blog.title,
                    "description": blog.description,
                    "readTime": blog.read_time,
                    "category": blog.category,
                    "published": blog.published.strftime("%b %d, %Y"),
                    "favorite": blog.favorite,
                },
                "bookmarked": blog.bookmarked,
                "cover": blog.cover,
            }
            for blog in Blogs.objects.order_by('-id').iterator()
        )

        # cache.set(cache_key, blogs, timeout=60*5)
        return Response(blogs)


@method_decorator(cache_page(60 * 15), name='dispatch')
class TrainingView(APIView):
    serializer_class = BlogSerializer

    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'training_list'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        # Get filter parameters
        type_filter = request.GET.get('type')
        title_filter = request.GET.get('title')

        # Base queryset
        queryset = Training.objects.order_by('-id')

        # Apply filters if provided
        if type_filter:
            queryset = queryset.filter(type=type_filter)
        if title_filter:
            queryset = queryset.filter(title__icontains=title_filter)

        detail = list(
            {
                "title": detail.title if detail.title != None else "",
                "url": detail.url if detail.url != None else "",
                "description": detail.description if detail.description != None else "",
                "type": detail.type if detail.type != None else "",
                "title_amh": detail.title_am if detail.title_am != None else "",
                "description_amh": detail.description_am if detail.description_am != None else "",
                "title_om": detail.title_om if detail.title_om != None else "",
                "description_om": detail.description_om if detail.description_om != None  else "",
                "title_ti": detail.title_ti if detail.title_ti != None else "",
                "description_ti": detail.description_ti if detail.description_ti != None  else "",
                "title_aa": detail.title_aa if detail.title_aa != None else "",
                "description_aa": detail.description_aa if detail.description_aa != None else "",
                "title_sid": detail.title_sid if detail.title_sid != None else "",
                "description_sid": detail.description_sid if detail.description_sid != None else "",
            }
            for detail in queryset
        )

        # cache.set(cache_key, detail, timeout=60*5)
        return Response(detail)

def download_logos(request):
    # Path to your ZIP file
    zip_file_path = '/home/administrator/webcms/idet-cms/frontend/build/logos.zip'
    zip_filename = os.path.basename(zip_file_path)

    # Open the file for reading in binary mode
    with open(zip_file_path, 'rb') as fh:
        # Set up the response object
        response = HttpResponse(fh.read(), content_type="application/zip")
        # Set the Content-Disposition header to prompt a download
        response['Content-Disposition'] = 'attachment; filename="{}"'.format(zip_filename)
        return response
def upload_to_flask_api(request):
    if request.method == "POST":
        # Extract data from the Django form or request.POST
        data = {
            'institution': request.POST.get('institution'),
            'org': request.POST.get('org'),
            'repName': request.POST.get('repName'),
            'phoneNumber': request.POST.get('phoneNumber'),
            'emailAddress': request.POST.get('emailAddress'),
            'headQuarter': request.POST.get('headQuarter'),
            # Add other fields as needed
        }

def generate_hash(full_name, phone_number):
    combined = f"{full_name}{phone_number}"
    hash_object = hashlib.sha256(combined.encode())
    return hash_object.hexdigest()

# Function to check if the hash exists in Redis
def check_redis(hash_string):
    return r.exists(hash_string)

# Function to insert the hash into Redis with a TTL of 24 hours
def insert_into_redis(hash_string):
    r.set(hash_string, "exists")
    r.expire(hash_string, timedelta(hours=168))
@retry(stop_max_attempt_number=5, wait_fixed=2000)
def get_reg_id(phone_number):
     # API endpoint URL
    url = "https://search-by-phone.apps.fayda.et/search"
    try:
        logger.info("fetching rid for" + phone_number)
        # Making the API call with unverified SSL
        response = requests.post(url, phone_number, verify=False)
       

        # Checking if the request was successful
        if response.status_code == 200:
            # Parsing the response JSON
            print(response)
            response_data = response.json()
            if len(response_data) == 0:
                return {"error": f"No regid found " + phone_number}
            else:
                return {"reg_id": response_data}
        else:
            return {"error": f"Request failed  please try again"}
    except Exception as e:
        return {"error": f"Unknown error occurred please try again"}

@retry(stop_max_attempt_number=5, wait_fixed=2000)
def resend_sms(regIds):
    if not isinstance(regIds, list):
        regIds = [regIds]
    if len(regIds) != 1:
        results = []
        for regId in regIds:
            logger.info("sending sms for " + regId)
            # API endpoint URL
            url = "https://fayda-services-apis.apps.fayda.et/api/resendSms"

            # Request body
            payload = {
                "userId": "website",
                "regId": regId
            }

            try:
                # Making the API call
                response = requests.post(url, json=payload, headers={'Content-Type': 'application/json'}, verify=False)

                # Checking if the request was successful
                if response.status_code == 200:
                    # Parsing the response JSON
                    response_data = response.json()
                    logger.info(response_data)

                    # Checking if the API call was successful
                    if response_data["message"] == "Message resent successfully.":
                        results.append({"regId": regId, "success": "SMS sent successfully"})
                    elif response_data["error"] == "SMS has been sent for this regId in the past 24 hours. Please try again later.":
                        results.append({"regId": regId, "success": "SMS has been sent for this regId in the past 24 hours. Please try again later."})
                    else:
                        results.append({"regId": regId, "error": response_data["error"]})
                else:
                    results.append({"regId": regId, "error": "Unknown error occurred"})
            except Exception as e:
                results.append({"regId": regId, "error": "Unknown error occurred"})

        return results

    else:
        regId = regIds[0]
        logger.info("sending sms for " + regId)
        # API endpoint URL
        url = "https://fayda-services-apis.apps.fayda.et/api/resendSms"

        # Request body
        payload = {
            "userId": "website",
            "regId": regId
        }

        try:
            # Making the API call
            response = requests.post(url, json=payload, headers={'Content-Type': 'application/json'}, verify=False)

            # Checking if the request was successful
            if response.status_code == 200:
                # Parsing the response JSON
                response_data = response.json()
                logger.info(response_data)

                # Checking if the API call was successful
                if response_data["message"] == "Message resent successfully.":
                    return {"success": "SMS sent successfully"}
                elif response_data["error"] == "SMS has been sent for this regId in the past 24 hours. Please try again later.":
                    return {"success": "SMS has been sent for this regId in the past 24 hours. Please try again later."}
                else:
                    return {"error": response_data["error"]}
            else:
                return {"error": "Unknown error occurred"}

        except Exception as e:
            return {"error": "Unknown error occurred"}

def verify_captcha(captcha_value):
    if not captcha_value:
        return {"success": False, "error": "Captcha token is missing", "score": 0.0}

    verify_url = 'https://www.google.com/recaptcha/api/siteverify'
    payload = {
        'secret': '6LcMKi0qAAAAAD2b_-ddwbgWyiyVdqGu7QWBni3c',  # Replace with your actual secret key
        'response': captcha_value
    }

    try:
        response = requests.post(verify_url, data=payload)
        if response.status_code == 200:
            response_data = response.json()
            if response_data.get('success'):
                score = response_data.get('score', 0.0)
                threshold = 0.5  # Define a threshold for acceptable scores

                if score >= threshold:
                    return {"success": True, "score": score}
                else:
                    return {"success": False, "error": "Captcha verification failed due to low score", "score": score}
            else:
                return {"success": False, "error": "Invalid captcha token", "score": 0.0}
        else:
            return {"success": False, "error": "Failed to verify captcha token", "score": 0.0}
    except requests.exceptions.RequestException as e:
        return {"success": False, "error": f"Error during captcha verification: {str(e)}", "score": 0.0}


@csrf_exempt
def get_regId_with_phone_number(request):
    if request.method == 'POST':
        data = json.loads(request.body.decode('utf-8'))
        
        # phone_number = data.get('phone_number')

        # Call the function to get regId
        result = get_reg_id(data.get('phone_number'))

        # Return the result as JSON response
        return JsonResponse(result, safe=False)

@csrf_exempt
def resend_sms_regId(request):
    if request.method == 'POST':
        data = json.loads(request.body.decode('utf-8'))

        # Retrieve the regId from the JSON data
        regId = data.get('regId')

        print("Received regId:", regId)

        # Call the function to make the API call with regId
        result = resend_sms(regId)

        # Return the result as JSON response
        return JsonResponse(result, safe=False)

@csrf_exempt
def send_to_grievance_sheet(data, isList):
    logger.info("Sending to grievance form")
    sheetUrl = "https://script.google.com/macros/s/AKfycbwZFBgOKB6NS8R-XIFHpenmA--1Blh3stdaVq9cR8p9fbmBMJzHRurQtoaFOoxIMSvX/exec"
    url = "https://grievance-escalation-backend.apps.fayda.et/help/grievance/submit"
    
    # Check if registration_id exists in data
    logger.info(data)
    if not data.get("reg_id"):
        return {"success": "Registration ID not found for this registration, please wait and try again later"}
    
    # Prepare the payload for the API call
    payload = {
        "level": "L2",
        "issue": "Resend SMS",
        "grievanceSubmittedFrom": "Help Page",
        "rid": data.get("reg_id")
    }
    
    try:
        logger.info("Sent API")
        response = requests.post(url, json=payload, headers={'Content-Type': 'application/json'}, verify=False)
        logger.info(response.text)
        
        if isList:
            return {"success": "Multiple registrations found for this phone and some failed to send sms. We will process your request promptly. For any requests, we are available from Monday to Saturday 8:30am-5:30pm"} 
        else:
            return {"success": "Unable to send sms for this registration. We will process your request promptly. For any requests, we are available from Monday to Saturday 8:30am-5:30pm"}
    except requests.exceptions.RequestException as e:
        return {"error": str(e)}


@csrf_exempt
def test_form(request):
    return JsonResponse(
        {"message": "working"},
        status=400
    )


def form_submission(request):
    pattern = r"^1000110291\d{5}2024\d{10}$|^30000\d{24}$"
    if request.method == 'POST':
        # Extract form data from request
        data = json.loads(request.body.decode('utf-8'))

        # Extract form data from JSON data
        full_name = data.get('full_name')
        issue_type = "sms not recieved"
        phone_number = data.get('phone_number')
        registration_id = data.get('registration_id')
        registration_location = data.get('registration_location')
        registration_date = data.get('registration_date')
        captcha_token = data.get('captcha_token')

        # Validate phone_number
        if not phone_number.startswith('09') or len(phone_number) != 10:
            return JsonResponse({"error": "Please enter a valid 10-digit phone number starting with '09'."}, status=400)

        # Validate registration_id
        if registration_id and (not registration_id.isdigit() or len(registration_id) != 29):
            return JsonResponse({"error": "Please enter a 29-digit numeric character for registration ID."}, status=400)

        # Verify captcha token (you need to implement this)
        captcha_token = data.pop('captcha_token', None)
        if not verify_captcha(captcha_token):
            return JsonResponse({"error": "Invalid captcha token."}, status=400)

        # Generate hash for the full name and phone number
        hash_string = generate_hash(full_name, phone_number)

        # Check if the hash exists in Redis
        if check_redis(hash_string):
            logger.info(phone_number + ' already submmitted')
            return JsonResponse({"success": "You've submitted data in the past 24 hours. Please be patient"})

        # Depending on the issue_type, call different functions
        if issue_type != "No id on mini":
            
            if registration_id:
                isList = False
                # Call resend_sms function with registration_id
                resend_api_response = resend_sms(registration_id)
                if resend_api_response.get('error'):
                    send_to_grievance_sheet_response = send_to_grievance_sheet(data, isList)
                    if send_to_grievance_sheet_response.get('error'):
                        return JsonResponse({"error": send_to_grievance_sheet_response['error']}, status=400)
                    logger.info(send_to_grievance_sheet_response['success'])
                    insert_into_redis(hash_string)
                    SmsLog.objects.create(reg_id=registration_id, sent_status=False, timestamp=timezone.now())
                    return JsonResponse({"success": send_to_grievance_sheet_response['success']}, status=200)    
                logger.info(resend_api_response)
                insert_into_redis(hash_string)
                SmsLog.objects.create(reg_id=registration_id, sent_status=True, timestamp=timezone.now())
                return JsonResponse({"success":  resend_api_response['success']}, status=200)
            else:
                # Call get_reg_id function with phone_number
                get_reg_id_response = get_reg_id(phone_number)
                logger.error(get_reg_id_response.get('error'))
                logger.info(get_reg_id_response.get('reg_id'))
                if get_reg_id_response.get('error'):
                    isList = False
                    send_to_grievance_sheet_response = send_to_grievance_sheet(data, isList)
                    if send_to_grievance_sheet_response.get('error'):
                        return JsonResponse({"error": send_to_grievance_sheet_response['error']}, status=400)
                    logger.info(send_to_grievance_sheet_response['success'])
                    insert_into_redis(hash_string)
                    SmsLog.objects.create(reg_id=phone_number, sent_status=False, timestamp=timezone.now())
                    return JsonResponse({"success": send_to_grievance_sheet_response['success']}, status=200)       
                else:
                    logger.info("Sending sms for " + phone_number + " with regids " + ", ".join(get_reg_id_response.get('reg_id')))
                    logger.info(get_reg_id_response.get('reg_id'))
                    valid_reg_ids = [
                        reg_id for reg_id in get_reg_id_response.get('reg_id') 
                        if not re.match(pattern, reg_id)
                    ]
                    if not valid_reg_ids:
                        SmsLog.objects.create(reg_id=phone_number, sent_status=False, timestamp=timezone.now())
                        return JsonResponse({"error": "Unable to send sms for this registration. We will process your request promptly. For any requests, we are available from Monday to Saturday 8:30am-5:30pm"}, status=400) 
                    resend_api_response = resend_sms(valid_reg_ids)
                    if isinstance(resend_api_response, list):
                        isList = True                      
                        failed_reg_ids = []
                        for response in resend_api_response:
                            if response.get('error'):
                                failed_reg_ids.append(response.get('regId'))
                        
                        if failed_reg_ids:
                            for reg_id in failed_reg_ids:
                                data['reg_id'] = reg_id
                                send_to_grievance_sheet_response = send_to_grievance_sheet(data, isList)
                                if send_to_grievance_sheet_response.get('error'):
                                    logger.error(f"Failed to send to grievance sheet for reg_id {reg_id}: {send_to_grievance_sheet_response['error']}")
                                else:
                                    logger.info(f"Successfully sent to grievance sheet for reg_id {reg_id}")
                            
                            insert_into_redis(hash_string)
                            SmsLog.objects.create(reg_id=phone_number, sent_status=False, timestamp=timezone.now())
                            return JsonResponse({"success": "Some SMS failed to send. We will process your request promptly. For any requests, we are available from Monday to Saturday 8:30am-5:30pm"}, status=200)

                        insert_into_redis(hash_string)
                        SmsLog.objects.create(reg_id=phone_number, sent_status=True, timestamp=timezone.now())
                        return JsonResponse({"success": "All SMS resent successfully"}, status=200)
                    else:
                        isList = False
                        if resend_api_response.get('error'):
                            send_to_grievance_sheet_response = send_to_grievance_sheet(data, isList)
                            if send_to_grievance_sheet_response.get('error'):
                                return JsonResponse({"error": send_to_grievance_sheet_response['error']}, status=400)
                            logger.info(send_to_grievance_sheet_response['success'])
                            insert_into_redis(hash_string)
                            SmsLog.objects.create(reg_id=phone_number, sent_status=False, timestamp=timezone.now())
                            return JsonResponse({"success": send_to_grievance_sheet_response['success']}, status=200)  
                        # logger.info(resend_api_response['success'])
                        insert_into_redis(hash_string)
                        SmsLog.objects.create(reg_id=phone_number, sent_status=True, timestamp=timezone.now())
                        return JsonResponse({"success":  resend_api_response['success']}, status=200)

        else:
            send_to_grievance_sheet_response = send_to_grievance_sheet(data)
            if send_to_grievance_sheet_response.get('error'):
                    return JsonResponse({"error": send_to_grievance_sheet_response['error']}, status=400)
            SmsLog.objects.create(reg_id=phone_number, sent_status=False, timestamp=timezone.now())
        # Update last submission time
        # last_submission_time[phone_number] = current_time
        # request.session['last_submission_time'] = last_submission_time

        # return JsonResponse({"message": "Form submitted successfully"})
    else:
        return JsonResponse({"error": "Invalid request method"}, status=405)

def count_occurrences(span):
    LOG_FILE_PATH = 'sms_send.log'
    TARGET_PHRASE = 'Message resent successfully.'

    now = datetime.datetime.now()
    count = 0
  
    with open(LOG_FILE_PATH, 'r') as file:
        lines = file.readlines()
        for line in lines:
            match = re.search(r'(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})', line)
            if match:
                log_time = datetime.datetime.strptime(match.group(1), '%Y-%m-%d %H:%M:%S')
                if span == 'daily' and log_time.date() == now.date() - timedelta(days=1):
                    if TARGET_PHRASE in line:
                        count += 1
                elif span == 'weekly' and (now - log_time).days < 7:
                    if TARGET_PHRASE in line:
                        count += 1
                elif span == 'monthly' and (now - log_time).days < 30:
                    if TARGET_PHRASE in line:
                        count += 1
    return count

@csrf_exempt
def get_sms_resent(request):
    if request.method == 'GET':
        custom_header = request.headers.get('X-Custom-Header')
        if not custom_header or custom_header != '6aHPUgAVGBNC1sFBkkmb0qaJHi7Y56jd8PFNRpzasHmY5anZ3EYGG7zjBIK8T67LUjQaTKdXl5MkyMfGg1ug03qrz4KOksAofxXiMlIdiSwx3TqYyaFoOwveo0XHRsZY':
            return JsonResponse({'error': 'Missing or invalid custom header'}, status=400)

        span = request.GET.get('span', 'daily')
        if span not in ['daily', 'weekly', 'monthly']:
            return JsonResponse({'error': 'Invalid span. Use daily, weekly, or monthly.'}, status=400)

        count = count_occurrences(span)
        return JsonResponse({'span': span, 'count': count})
    else:
        return JsonResponse({"error": "Invalid request method"}, status=405)

@method_decorator(cache_page(60 * 15), name='dispatch')  # Cache for 15 minutes
class SmsLogView(APIView):
    def get(self, request):
        logs = SmsLog.objects.all().order_by('-timestamp')
        serializer = SmsLogSerializer(logs, many=True)
        return Response(serializer.data)

@method_decorator(cache_page(60 * 15), name='dispatch')  # Cache for 15 minutes
class SmsLogFilterView(APIView):
    def get(self, request):
        # Check for custom header
        custom_header = request.headers.get('X-Custom-Header')
        if not custom_header or custom_header != '6aHPUgAVGBNC1sFBkkmb0qaJHi7Y56jd8PFNRpzasHmY5anZ3EYGG7zjBIK8T67LUjQaTKdXl5MkyMfGg1ug03qrz4KOksAofxXiMlIdiSwx3TqYyaFoOwveo0XHRsZY':
            return Response({"error": "Missing or invalid custom header"}, status=400)

        # Get the 'span' parameter from the query string
        span = request.GET.get('span', 'daily')
        now = timezone.localtime(timezone.now())  # Convert to local time

        if span == 'daily':
            start_date = now - timezone.timedelta(days=1)
        elif span == 'weekly':
            start_date = now - timezone.timedelta(weeks=1)
        elif span == 'monthly':
            start_date = now - timezone.timedelta(days=30)
        else:
            return Response({"error": "Invalid span. Use 'daily', 'weekly', or 'monthly'."}, status=400)

        # Filter logs within the date range
        logs_count = SmsLog.objects.filter(sent_status=True, timestamp__range=(start_date, now)).count()
        print(f"Filtering logs from: {start_date} to {now}, Found: {logs_count} logs")

        return Response({'span': span, 'count': logs_count})

@method_decorator(never_cache, name='dispatch')
class TotalRegistrationsView(APIView):
    def get(self, request):
        user_agent = request.META.get('HTTP_USER_AGENT', '').lower()
        if request.META.get('HTTP_X_REQUESTED_WITH') != 'nid-website':
            if 'curl' not in user_agent and 'postman' not in user_agent:
                return HttpResponseForbidden(".")
            
        cache_key = 'total_registrations'
        cached_response = cache.get(cache_key)
        if cached_response:
            return Response(cached_response)

        try:
            # Fetch data from external API
            url = "https://dashboards.fayda.et/public/question/ae0d1f90-c131-4b9d-9fac-8a2bf81b783f.json"
            response = requests.get(url, verify=False)  # verify=False since we're already doing this in other endpoints
            response.raise_for_status()  # Raises an HTTPError for bad responses
            
            data = response.json()
            if data and isinstance(data, list) and len(data) > 0:
                total = data[0].get('Sum of Total', 0)
                result = {'total_registrations': total}
                
                # Cache the result
                # cache.set(cache_key, result, timeout=60*5)  # Cache for 5 minutes
                return Response(result)
            else:
                return Response({'error': 'Invalid data format from external API'}, status=400)
                
        except requests.RequestException as e:
            logger.error(f"Error fetching total registrations: {str(e)}")
            return Response({'error': 'Failed to fetch total registrations'}, status=500)
        except (KeyError, IndexError, ValueError) as e:
            logger.error(f"Error processing total registrations data: {str(e)}")
            return Response({'error': 'Error processing data'}, status=500)
