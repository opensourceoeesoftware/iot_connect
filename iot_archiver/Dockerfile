FROM python:3.8-slim-buster

RUN pip install --upgrade pip
COPY . /iot_archiver
WORKDIR /iot_archiver
RUN pip install -r requirements.txt --default-timeout=100