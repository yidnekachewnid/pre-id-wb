from django.http import HttpResponseForbidden

class RestrictAdminMiddleware:
    ALLOWED_NETWORKS = ["127.0.0", "10.50.50","10.60.60","10.10.1"]

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        ip = self.get_client_ip(request)
        network_id = ".".join(ip.split(".")[:3])
        if request.path.startswith('/5C44mVB5sf2bJxSxhI6Cg76eOUb2mgp5Jk0T5zL8H29TYo8mXU/login/') and network_id not in self.ALLOWED_NETWORKS:
            return HttpResponseForbidden(".")
        return self.get_response(request)

    def get_client_ip(self, request):
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        return ip
