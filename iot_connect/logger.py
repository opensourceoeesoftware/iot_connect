import logging
import os

ccs = {
    'INFO':logging.INFO,
    'DEBUG':logging.DEBUG,
    'WARN':logging.WARNING,
    '':logging.INFO
}

logging.basicConfig(
    level=ccs[os.environ['LOG_LEVEL']],
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler("modbus_state_tracker.log"),  # Log to a file
        logging.StreamHandler()  # Log to the console
    ]
)
def get_logger(__name__):
    return logging.getLogger(__name__)