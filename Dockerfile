FROM python:3.13-slim

COPY . /pimbook
WORKDIR "/pimbook"

RUN pip3 install --no-cache-dir -r requirements.txt

ENTRYPOINT ["bash"]
