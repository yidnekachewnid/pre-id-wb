docker build -t website .
docker tag website nidp/website
docker push nidp/website 