# import_script.py
import requests
import json
import django
import os

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'nidcms.settings')
django.setup()
from career.models import CategoriesCareer

def fetch_data_from_erpnext():
    url = 'https://api.id.gov.et/api/resource/Career?fields=["title", "title_amh", "description", "description_amh","category","category_amh","department", "department_amh","address", "address_amh", "qualification","qualification_amh", "level", "level_amh","salary", "salary_amh", "quantity", "quantity_amh", "status"]'
    headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer your_token_here',
    }
    
    response = requests.get(url, headers=headers)
    
    if response.status_code == 200:
        return response.json().get('data', [])
    else:
        print(f'Failed to retrieve data: {response.status_code}')
        print(response.text)
        return []

def import_data_to_django(data):
    for item in data:
        obj, created = CategoriesCareer.objects.get_or_create(
            field1=item.get('field1'),
            defaults={
                'field2': item.get('field2'),
                # ... other fields ...
            }
        )
        if created:
            print(f'Created: {obj}')
        else:
            print(f'Already exists: {obj}')

if __name__ == '__main__':
    data = fetch_data_from_erpnext()
    import_data_to_django(data)
