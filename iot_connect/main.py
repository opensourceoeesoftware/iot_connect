import time
import datetime
import redis
import json
from db.models import Connection, Sensor
from hwconnector import Connector
from logger import get_logger
import os
logger = get_logger(__name__)

SLEEP_TIME = os.getenv('SLEEP_TIME',1)
SLEEP_TIME = int(SLEEP_TIME)
# Initialize Redis client
redis_client = redis.StrictRedis(host="redis", port=6379, db=0)
redis_channel = "updates"

# State transition handling


state_sequences = {
    'off': ['off', 'on'],
    'on': ['on', 'off', 'run', 'out of order'],
    'run': ['run', 'stop', 'fault'],
    'stop': ['stop', 'run'],
    'fault': ['fault', 'resume fault'],
    'resume fault': ['resume fault', 'fault'],
    'out of order': ['out of order', 'resume out of order'],
    'resume out of order': ['resume out of order', 'out of order'],
}

def determine_state(current_state, on_off, run_stop, fault_signal):
    # Map the digital inputs to a tuple for easier comparison
    signals = (on_off, run_stop, fault_signal)
    
    # Transition logic based on current signals and state
    if signals == (0, 0, 0):
        if current_state == 'out of order':
            return 'resume out of order'
        return 'off'
    elif signals == (1, 0, 0):
        if current_state == 'off':
            return 'on'
        elif current_state == 'run' or current_state == 'resume fault':
            return 'stop'
        elif current_state == 'failure':
            return 'resume failure'
        return 'on'
    elif signals == (1, 1, 0):
        if current_state == 'on':
            return 'run'
        elif current_state == 'fault':
            return 'resume fault'
        return 'run'
    elif signals == (1, 0, 1):
        return 'failure'
    elif signals == (1, 1, 1):
        return 'fault'
    elif signals == (0, 0, 1):
        return 'out of order'
   
    
    # Default to current state if no transition is detected
    return current_state

def fetch_connections():
    """Fetch all active connections from the database."""
    try:
        connections = [c for c in Connection.objects.all() ]
        return connections
    except Exception as e:
        logger.error(f"Error fetching connections: {e}")
        return []


def fetch_sensors():
    """Fetch all sensors from the database."""
    try:
        return Sensor.objects.all()
    except Exception as e:
        logger.error(f"Error fetching sensors: {e}")
        return []


def process_connection(connection,current_state,previous_signals):
    try:
        logger.debug(f"Processing connection: {connection}")
        connector = Connector(connection)
        signals = connector.get_data()
        if signals is None:
            logger.warning("Modbus read failed, trying again in 1s...")
            time.sleep(SLEEP_TIME)
            signals = connector.get_data()
            if signals is None:
                logger.warning("Modbus read failed, sending off")

                if current_state != 'off':
                    current_state = 'off'
                    data = {
                            "TS": datetime.datetime.now().isoformat(),
                            "state": current_state,
                            "machine":connection.line_id,
                            "connection":connection.id
                            
                        }
                    redis_client.publish(redis_channel, json.dumps(data))
                

            return ["off",[0,0,0]]
            

        # Debounce signals
        if signals != previous_signals:
            time.sleep(connection.data_debounce_delay)
            signals = connector.get_data()
            if signals != previous_signals:
                previous_signals = signals

                # Determine new state
                on_off, run_stop, fault_signal = signals
                new_state = determine_state(current_state, on_off, run_stop, fault_signal)

                if new_state != current_state:
                    logger.info("connexion %s change detected: %s -> %s",connection.name, current_state, new_state)
                    current_state = new_state
                    data = {
                        "TS": datetime.datetime.now().isoformat(),
                        "state": current_state,
                        "machine":connection.line_id,
                        "connection":connection.id
                        
                    }
                    redis_client.publish(redis_channel, json.dumps(data))
        return [current_state,previous_signals]
    except :

        logger.error(f"Error processing connection {connection.name}")

def main():
    """Main loop for processing connections."""
    state_map = {}
    connections = fetch_connections()
    if not connections:
        logger.warning("No connections found.")
    for connection in connections:
        state_map[connection.name] = ['off',[0,0,0]]
    logger.warning(state_map)
    
    
    try:
        logger.info("Starting data collection service.")
        while True:
            logger.debug(f"Running at {datetime.datetime.now().isoformat()}")

            connections = fetch_connections()
        
            if not connections:
                logger.warning("No connections found.")

            for connection in connections:
                if connection.name in state_map:
                    pass
                else:
                    state_map[connection.name] = ['off',[0,0,0]]
            

            for connection in connections:
                current_state = state_map[connection.name][0]
                previous_signals = state_map[connection.name][1]

                state_map[connection.name] = process_connection(connection,current_state,previous_signals)

                # process_connection(connection)
                logger.debug(state_map[connection.name])
                time.sleep(SLEEP_TIME)
            time.sleep(SLEEP_TIME)
    except KeyboardInterrupt:
        logger.info("Shutting down service gracefully.")
    except Exception as e:
        logger.critical(f"Unexpected error: {e}", exc_info=True)


if __name__ == "__main__":
    main()
