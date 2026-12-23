import os
from django.conf import settings
from django.utils import translation
from django.db.models import Q
from django.utils import timezone
from .models import Advertisement

def web_name(request):
    return {
        'baseurl': 'http://127.0.0.1:8000/',
        'web_name': 'LosariPost - Tegas, Cepat dan Berimbang',
        'webname': 'LosariPost',
        'address': 'Makassar',
        'telp': '0877 7579 5886',
        'fax': '(0411) 889464',
        'website': 'http://losaripost@admin.com',
        'email': 'losaripost@gmail.com',
        'instagram': '@losaripost',
        'created_by': 'hermantoXYZ',
    }

# def versioned_static(request):
#     import time
#     return {
#         'STATIC_VERSION': int(time.time())
#     }

def versioned_static(request):
    return {
        'STATIC_VERSION': '1.2'
    }



def ads_context(request):
    now = timezone.now()
    ads = Advertisement.objects.filter(
        is_active=True,
        start_date__lte=now
    ).filter(
        Q(end_date__isnull=True) | Q(end_date__gte=now)
    )

    return {
        'ads_header': ads.filter(position='header'),
        'ads_sidebar': ads.filter(position='sidebar'),
        'ads_in_article': ads.filter(position='in_article'),
        'ads_footer': ads.filter(position='footer'),
        'ads_popup': ads.filter(position='popup').first(),
    }