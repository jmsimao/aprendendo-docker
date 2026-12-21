FROM mongo:latest
VOLUME ./mongodb/data/db:/data/db
ENV MONGO_INITDB_ROOT_USERNAME=admin   
ENV MONGO_INITDB_ROOT_PASSWORD=admin
EXPOSE 27017
CMD ["mongod"]

# Docker build 
# docker build -t mongo:latest .

# Docker run
# docker run --name mongodb-container-01 --rm -d -p 27017:27017 -v ./data/db:/data/db mongo:latest

# Docker logs
# docker logs mongodb-container-01 -f 
















