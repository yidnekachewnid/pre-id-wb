"""
URL configuration for nidcms project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import TemplateView
from django.contrib.staticfiles.views import serve
from django.views.decorators.cache import never_cache
from django.urls import path, re_path
from django.shortcuts import render

# import base64, secrets, io
# from PIL import Image
# from django.core.files.base import ContentFile
# def get_image_from_data_url( data_url, resize=True, base_width=600 ):

#     # getting the file format and the necessary dataURl for the file
#     _format, _dataurl       = data_url.split(';base64,')
#     # file name and extension
#     _filename, _extension   = secrets.token_hex(20), _format.split('/')[-1]

#     # generating the contents of the file
#     file = ContentFile( base64.b64decode(_dataurl), name=f"{_filename}.{_extension}")

#     # resizing the image, reducing quality and size
#     if resize:

#         # opening the file with the pillow
#         image = Image.open(file)
#         # using BytesIO to rewrite the new content without using the filesystem
#         image_io = io.BytesIO()

#         # resize
#         w_percent    = (base_width/float(image.size[0]))
#         h_size       = int((float(image.size[1])*float(w_percent)))
#         image        = image.resize((base_width,h_size), Image.ANTIALIAS)

#         # save resized image
#         image.save(image_io, format=_extension)

#         # generating the content of the new image
#         file = ContentFile( image_io.getvalue(), name=f"{_filename}.{_extension}" )

#     # file and filename
#     return file, ( _filename, _extension )

# # import io
# # import base64
# # # from byte_array import byte_data
# # b = base64.b64decode(byte_data)
# # # print(b)
# # img = Image.open(io.Bytes.IO(b))
# # img.show()
# # img.save('')
# # print(img.size)
# # print(img.height)
# # print(img.width)
# # print(img.format)
# # print(img.mode)


from api.views import *



# def render_react(request):
#     return render(request, "index.html")

# admin.autodiscover()
# admin.site.login_form = AuthenticationForm
urlpatterns = [
    path('5C44mVB5sf2bJxSxhI6Cg76eOUb2mgp5Jk0T5zL8H29TYo8mXU/', admin.site.urls),
    path('', include('api.urls'))

] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT) + static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)


# import io
# import base64
# from byte_array import byte_data
# b = base64.b64decode(byte_data)
# # print(b)
# img = Image.open(io.Bytes.IO(b))
# img.show()
# img.save('Nid pic.png')
# print(img.size)
# print(img.height)
# print(img.width)
# print(img.format)
# print(img.mode)
