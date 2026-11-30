FROM node:22-alpine AS build
# Work inside the /app folder of this temporary build
# container.
WORKDIR /app
# Copy the dependency lists first so the install step can be
# cached.
COPY package.json package-lock.json ./
# Install ALL dependencies - build tools such as Vite are
# needed here.
RUN npm ci
# Copy the React source code into /app.
COPY . .
# Turn the React code into plain HTML, CSS and JS files in
# /app/dist.
RUN npm run build
 
# ---------- Stage 2: serve the files with Nginx ----------
# A second FROM starts a brand-new, tiny image with the Nginx
# web server. Nothing from Stage 1 comes along unless we copy
# it explicitly.
FROM nginx:alpine
# Replace Nginx's default settings with our nginx.conf
# (section 3.3): it serves the React files and forwards /api
# requests to the server.
COPY nginx.conf /etc/nginx/conf.d/default.conf
# --from=build: take the finished files from Stage 1 and place
# them in the folder where Nginx looks for website files.
# (Create React App users: change /app/dist to /app/build.)
COPY --from=build /app/dist /usr/share/nginx/html
# Nginx listens on port 80, the normal port for web traffic.
# No CMD needed: the Nginx base image already knows how to
# start Nginx.
EXPOSE 80
