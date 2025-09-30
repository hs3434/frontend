---
category:
- software
- socks5
cover: image.png
date: 2024-06-06 12:58:10
tags:
- socks5
- Dante
title: 使用 Dante 配置 socks5
---

```shell
# install
apt install dante-server
# config
vi /etc/danted.conf
# enable
systemctl start danted
systemctl enable danted
# firewall
ufw allow 1080
``````shell
# install
apt install dante-server
# config
vi /etc/danted.conf
# enable
systemctl start danted
systemctl enable danted
# firewall
ufw allow 1080
```