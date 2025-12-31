# middleware.py

import socket
from django.conf import settings
from django.core.exceptions import PermissionDenied

class AdminIPRestrictionMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        # Get the client's IP address from the request object
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')

        # Check if the request path is for the admin site and the IP is not in the allowed list
        if request.path.startswith('/5C44mVB5sf2bJxSxhI6Cg76eOUb2mgp5Jk0T5zL8H29TYo8mXU/') and ip not in settings.ALLOWED_ADMIN_IPS:
            raise PermissionDenied  # Return a '403 Forbidden' response

        # Otherwise, continue on to the next middleware or view
        response = self.get_response(request)
        return response
