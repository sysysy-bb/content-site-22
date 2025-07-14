#!/bin/bash

cp -r /dianyi/app/content_site/content-site-tmp/* /dianyi/app/content_site/content-site/
mkdir -p /dianyi/app/content_site/ /dianyi/log/content-site/ /dianyi/app/content_site/server/log/
cd /dianyi/app/content_site/server/ && nohup node ./index.js >> /dianyi/log/node-server.log 2>&1 &
nginx -g 'daemon off;'

#npm install
#npm run start:ssr
