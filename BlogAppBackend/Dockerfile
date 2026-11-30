
# A Dockerfile is a recipe. Docker reads it top to bottom to
# build an image.
# Lines starting with # are comments - Docker ignores them.
# FROM: start from a ready-made base image that already has
# Node.js 22.
# "alpine" is a very small Linux, so the final image stays
# light.
FROM node:22-alpine
# WORKDIR: create the folder /backend inside the container and
# move into it (like running "cd /backend"). Every command below
# runs in this folder.
WORKDIR /backend
# COPY <from your project> <to the container>. Copy ONLY
# package.json and package-lock.json first. Docker caches each
# step, so if these files have not changed, the slow install
# step below is reused on the next build instead of running
# again.
COPY package.json package-lock.json ./
# RUN: execute a command while the image is being BUILT.
# npm ci = clean install of the exact versions in
# package-lock.json.
# --omit=dev skips devDependencies (test tools etc.) not
# needed in production.
RUN npm ci --omit=dev
# Now copy the rest of the source code: "." (your folder) ->
# "." (/app). Anything listed in .dockerignore (node_modules,
# .env, .git) is skipped.
COPY . .
# EXPOSE: notes that the app listens on port 5000 inside the
# container.
# It does NOT open the port to the internet - it is
# documentation only.
EXPOSE 3000
# CMD: the command that runs when the container STARTS (not at
# build time).
# Change server.js if your entry file has a different name.
CMD ["node", "app.js"]
