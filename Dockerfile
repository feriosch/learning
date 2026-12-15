FROM nginx:1.27-alpine
ENV PORT=8080
COPY deploy/nginx.conf.template /etc/nginx/templates/default.conf.template
# .dockerignore keeps out dotfiles.
COPY . /usr/share/nginx/html
EXPOSE 8080
