FROM python:3.11.9

#COPY . /app
COPY requirements.txt /app/requirements.txt

WORKDIR /app

RUN pip install --no-cache-dir -r requirements.txt

# EXPOSE 50123

ENTRYPOINT ["python", "-u", "main.py"]