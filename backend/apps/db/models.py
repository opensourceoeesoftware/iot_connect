# -*- coding: utf-8 -*-
from __future__ import unicode_literals

from django.db import models
import datetime
CONNEXIONS_TYPES =( 
    ("MODBUS TCP", "MODBUS TCP"), 
) 
AUTH_TYPES =( 
    ("Token", "Token"), 
) 
class AModel(models.Model):
    id = models.AutoField(primary_key=True)
    created_at = models.DateTimeField(default=datetime.datetime.now, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True

# define models here
class Post(AModel):
    title = models.CharField(default="test",max_length=100)

class Connection(AModel):
    name = models.CharField(default="connection 1",max_length=500)
    reference = models.CharField(default="ref 1",max_length=500)
    connexion_type = models.CharField(default="MODBUS TCP",max_length=100,choices=CONNEXIONS_TYPES)
    data_debounce_delay = models.IntegerField(default=0.5)
    line_id = models.CharField(default="line_id",max_length=500)
    #modbus tcp parameter
    modbus_tcp_server = models.CharField(default="localhost",max_length=500)
    modbus_tcp_port = models.IntegerField(default=502)
    modbus_tcp_slave_id = models.IntegerField(default=0)
    modbus_tcp_on_register = models.IntegerField(default=0)
    modbus_tcp_start_register = models.IntegerField(default=1)
    modbus_tcp_fault_register = models.IntegerField(default=2)

    def __str__(self):
        return self.name + ' - ' + self.reference

class DataCollector(AModel):

    name = models.CharField(default="data collector 1",max_length=500)
    reference = models.CharField(default="ref 1",max_length=500)
    connection = models.ForeignKey(Connection,blank=True,on_delete=models.CASCADE)
    endpoint_url = models.CharField(default="localhost",max_length=500)
    data_collector_port = models.IntegerField(default=80)
    endpoint_auth_token = models.CharField(default="Token",max_length=500)

    def __str__(self):
        return self.name + ' - ' + self.reference

class OEEDataCollector(AModel):

    name = models.CharField(default="oee data collector 1",max_length=500)
    reference = models.CharField(default="ref 1",max_length=500)
    connection = models.ForeignKey(Connection,blank=True,on_delete=models.CASCADE)
    endpoint_url = models.CharField(default="localhost",max_length=500)
    data_collector_port = models.IntegerField(default=80)
    endpoint_auth_token = models.CharField(default="Token",max_length=500)

    def __str__(self):
        return self.name + ' - ' + self.reference

class Sensor(AModel):

    name = models.CharField(default="sensor",max_length=500)
    connection = models.ForeignKey(Connection,blank=True,on_delete=models.CASCADE)
    is_coil = models.BooleanField(default=False)
    sensor_address = models.IntegerField(default=80)
    

    def __str__(self):
        return self.name
class DataArchive(models.Model):
    """
    Model to store archived data when sending to the server fails.
    """
    data_collector = models.ForeignKey("DataCollector", on_delete=models.CASCADE,blank=True,null=True)
    oee_data_collector = models.ForeignKey("OEEDataCollector", on_delete=models.CASCADE,blank=True,null=True)
    timestamp = models.DateTimeField(auto_now_add=True)
    payload = models.JSONField()  # Stores the failed payload as JSON
    error_message = models.TextField()  # Error description for failure
    is_sync = models.BooleanField(default=False)

    def __str__(self):
        name = self.id
        if self.data_collector != None:
            name = self.data_collector.name
        if self.oee_data_collector != None:
            name = self.oee_data_collector.name
        date = self.timestamp.strftime('%m/%d/%Y, %H:%M:%S')
        return f"Archive for {name} at {date}"