FROM registry.cn-beijing.aliyuncs.com/51cto/saas-nginx:v1.0
LABEL maintainer="HANZHENKUN <hanzk@51cto.com>"
RUN ln -sf /usr/share/zoneinfo/Asia/Shanghai /etc/localtime && \
    echo "Asia/Shanghai" > /etc/timezone && \
    mkdir -p /data/log/nginx/
COPY StCfNr2M1R.txt /data/website/
ADD frontend.tar.gz /data/website/
CMD ["nginx", "-g", "daemon off;"]