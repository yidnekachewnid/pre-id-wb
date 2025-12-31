FROM node:14-alpine AS build-stage
WORKDIR /app
COPY .env ./
COPY . .
RUN npm install --force
RUN npm run  build


FROM nginx:alpine
COPY /nginx/nginx.conf /etc/nginx/nginx.conf
EXPOSE 8080
COPY --from=build-stage /app/build/ /usr/share/nginx/html
CMD ["nginx", "-g", "daemon off;"]

                                            