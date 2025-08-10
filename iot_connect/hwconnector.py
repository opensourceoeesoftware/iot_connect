from pymodbus.client import ModbusTcpClient
from logger import get_logger
import time
class ModbusClientTCP:
    def __init__(self, config):
        self.client = None
        self.logger = get_logger(__name__)
        self.config = config


    def read_coils(self):
        resp = []
        try:
            #read on signal
            self.client = ModbusTcpClient(self.config.modbus_tcp_server, self.config.modbus_tcp_port)
            response = self.client.read_coils(self.config.modbus_tcp_on_register, 1,slave=self.config.modbus_tcp_slave_id)
            if response.isError():
                self.logger.error("Connection %s Modbus read error at address %d",self.config.name, self.config.modbus_tcp_on_register)
                self.client.close()
                return None
            resp.append(response.bits[0])
            #read start
            response = self.client.read_coils(self.config.modbus_tcp_start_register, 1,slave=self.config.modbus_tcp_slave_id)
            if response.isError():
                self.logger.error("Modbus read error at address %d", self.config.modbus_tcp_start_register)
                self.client.close()
                return None
            resp.append(response.bits[0])
            #read fault
            response = self.client.read_coils(self.config.modbus_tcp_fault_register, 1,slave=self.config.modbus_tcp_slave_id)
            if response.isError():
                self.logger.error("Modbus read error at address %d", self.config.modbus_tcp_fault_register)
                self.client.close()
                return None
            resp.append(response.bits[0])
            self.client.close()
            return resp
        except Exception as e:
            self.logger.error("Modbus communication error: %s", e)
            self.client.close()
            return None

    def close(self):
        self.client.close()

class ModbusClientRTU:
    def __init__(self):
        pass  # Placeholder for RTU implementation

    def read_coils(self, address, count):
        pass  # Placeholder for RTU implementation

    def close(self):
        pass  # Placeholder for RTU implementation

class Connector:
    def __init__(self,config):
        self.logger = get_logger(__name__)
       
        construction_map = {
            "MODBUS TCP" : ModbusClientTCP,
            "MODBUS RTU" : ModbusClientRTU
        }
        self.connector = construction_map[config.connexion_type](config)
    
    def get_data(self):

        return self.connector.read_coils()
    def close(self):
        self.connector.close()