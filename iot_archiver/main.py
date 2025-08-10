import json
import datetime
import requests
import redis
from db.models import OEEDataCollector, DataArchive
from logger import get_logger

# Logger setup
logger = get_logger(__name__)

# Redis setup
REDIS_HOST = "redis"
REDIS_PORT = 6379
REDIS_DB = 0
REDIS_CHANNEL = "updates"

redis_client = redis.StrictRedis(host=REDIS_HOST, port=REDIS_PORT, db=REDIS_DB)

def send_data_to_server(endpoint_url, auth_token, payload):
    """
    Send data to the server via HTTPS.

    :param endpoint_url: Server URL
    :param auth_token: Authentication token
    :param payload: Data payload to send
    """
    headers = {
        "Authorization": f"Token {auth_token}",
        "Content-Type": "application/json",
    }
    try:
        response = requests.post(endpoint_url, headers=headers, json=payload, timeout=10)
        response.raise_for_status()  # Raise an exception for HTTP errors
        logger.info(f"Data successfully sent to {endpoint_url}")
        return True
    except requests.RequestException as e:
        logger.error(f"Failed to send data to {endpoint_url}: {e}")
        return str(e)  # Return the error message as a string

def archive_data(data_collector, payload, error_message):
    """
    Save the payload to the DataArchive model.

    :param data_collector: OEEDataCollector object
    :param payload: Data payload to archive
    :param error_message: Description of the failure
    """
    try:
        DataArchive.objects.create(
            oee_data_collector=data_collector,
            payload=payload,
            error_message=error_message,
        )
        logger.warning(f"Data archived for OEE DataCollector: {data_collector.name}")
    except Exception as e:
        logger.error(f"Failed to save data to archive: {e}")

def process_message(message):
    """
    Process incoming message from Redis.

    :param message: Message received from Redis channel
    """
    try:
        data = json.loads(message)
        logger.debug(f"Received data: {data}")

        # Fetch the OEEDataCollector object based on some identifier in the payload
        reference = data.get("connection")
        if not reference:
            logger.error("No reference provided in data")
            return

        try:
            data_collector = OEEDataCollector.objects.get(connection__id=reference)
        except OEEDataCollector.DoesNotExist:
            logger.warning(f"No OEEDataCollector found with reference: {reference}")
            return

        # Send data to the server
        endpoint_url = data_collector.endpoint_url
        auth_token = data_collector.endpoint_auth_token
        error_message = send_data_to_server(endpoint_url, auth_token, data)
        if error_message is not True:
            # Archive the data if sending failed
            archive_data(data_collector, data, error_message)

    except json.JSONDecodeError:
        logger.error("Failed to decode message as JSON")
    except Exception as e:
        logger.error(f"Unexpected error processing message: {e}", exc_info=True)

def subscribe_to_channel():
    """Subscribe to the Redis channel and process incoming messages."""
    pubsub = redis_client.pubsub()
    pubsub.subscribe(REDIS_CHANNEL)
    logger.info(f"Subscribed to Redis channel: {REDIS_CHANNEL}")

    for message in pubsub.listen():
        if message["type"] == "message":
            process_message(message["data"])

if __name__ == "__main__":
    try:
        subscribe_to_channel()
    except KeyboardInterrupt:
        logger.debug("Shutting down Redis subscriber.")
    except Exception as e:
        logger.critical(f"Unexpected error: {e}", exc_info=True)
