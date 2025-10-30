FROM python:3.12-slim 
 
RUN apt-get update && \ 
  apt-get install -y gcc libpq-dev && \ 
  apt clean && \ 
  rm -rf /var/cache/apt/* 
 
ENV PYTHONDONTWRITEBYTECODE=1 \ 
  PYTHONUNBUFFERED=1 \ 
  PYTHONIOENCODING=utf-8 

COPY /requirements.txt /tmp/requirements.txt 

RUN pip install -U pip && \ 
  pip install -r /tmp/requirements.txt 

COPY ./ ./src/

WORKDIR /src

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "80"]