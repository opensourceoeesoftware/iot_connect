#!/usr/bin/env python
import os
def init_django():
    import django
    from django.conf import settings

    if settings.configured:
        return

    settings.configure(
        INSTALLED_APPS=[
            'db',
        ],
        DATABASES={
            'default': {
                'ENGINE': 'django.db.backends.postgresql',
                'NAME': os.getenv('POSTGRES_DB','iot_connect'),
                'USER': os.getenv('POSTGRES_USER','postgres'),
                'PASSWORD':  os.getenv('POSTGRES_PASSWORD','password'),
                'HOST': os.getenv('DB_HOST','db'),
                'PORT': os.getenv('DB_PORT','5432'),
            }
        },

        TIME_ZONE = 'Europe/Berlin',
        USE_TZ = True

    )

    django.setup()


if __name__ == "__main__":
    from django.core.management import execute_from_command_line

    init_django()
    execute_from_command_line()