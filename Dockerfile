FROM nginx:alpine

# Remove default nginx static files
RUN rm -rf /usr/share/nginx/html/*

# Copy website files
COPY website/ /usr/share/nginx/html/

# Copy custom nginx config (adds /nginx_status endpoint for monitoring)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
