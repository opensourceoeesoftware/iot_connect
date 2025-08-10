FROM python:3.8-slim-buster

RUN pip install --upgrade pip
COPY . /iot_connect
WORKDIR /iot_connect
RUN pip install -r requirements.txt --default-timeout=100