FROM python:3.15-slim

WORKDIR /pimbook

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

ENTRYPOINT ["bash"]
