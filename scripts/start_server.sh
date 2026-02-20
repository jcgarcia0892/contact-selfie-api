#!/bin/bash
cd /var/www/my-nestjs-app
pm2 delete my-api || true
pm2 start dist/main.js --name my-api
