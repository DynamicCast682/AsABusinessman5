FROM python:3.11.9


COPY requirements.txt /app/requirements.txt

WORKDIR /app

RUN pip install --no-cache-dir -r requirements.txt

# CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "10000"]
ENTRYPOINT ["python", "-u", "main.py"]