# -*- coding: utf-8 -*-
from __future__ import unicode_literals
from django.db import models
from django.contrib import admin
from .models import Connection,DataCollector,OEEDataCollector,Sensor,DataArchive
from django.contrib.auth.models import User
# Register your models here.

class ConnectionAdmin(admin.ModelAdmin):

    use_new_methode = models.BooleanField(default=True)
    white_marker = models.BooleanField(default=True)
    kernel_matrix_max = models.IntegerField(default=75)
    kernel_matrix_step = models.IntegerField(default=4)
    fieldsets = (
        
    ('General', {
      
        'fields': ['name','reference','connexion_type','data_debounce_delay','line_id']
    }),
    ("MODBUS TCP Parameters",{
        "fields":["modbus_tcp_server","modbus_tcp_port","modbus_tcp_slave_id",'modbus_tcp_on_register','modbus_tcp_start_register',\
                  'modbus_tcp_fault_register']}),
    
    
)
admin.site.register(Connection,ConnectionAdmin)
admin.site.register(DataCollector)
admin.site.register(OEEDataCollector)
admin.site.register(Sensor)
admin.site.register(DataArchive)
