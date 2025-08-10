FROM python:3.8-slim-buster

RUN pip install --upgrade pip
COPY . /backend 
WORKDIR /backend/
RUN pip install -r requirements.txt --default-timeout=100