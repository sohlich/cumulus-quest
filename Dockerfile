# Zero npm dependencies: node:sqlite is built into Node 24.
FROM node:24-alpine
ENV NODE_ENV=production \
    PORT=8080 \
    DB_PATH=/data/quest.db \
    NODE_NO_WARNINGS=1
WORKDIR /app
COPY package.json server.js ./
COPY content ./content
COPY public ./public
# COPY keeps host file modes; make sources readable by the non-root user even if
# they are 0600/0700 on the build machine.
RUN chmod -R a+rX /app && mkdir -p /data && chown -R node:node /data
USER node
EXPOSE 8080
VOLUME ["/data"]
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
CMD ["node", "server.js"]
