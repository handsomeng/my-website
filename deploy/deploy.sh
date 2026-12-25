#!/usr/bin/env bash
# 把主页发布到阿里云。用法：bash deploy/deploy.sh
# 发之前把线上那份留成上一版（my-website.prev），发完检查不通就自动换回。
set -euo pipefail
cd "$(dirname "$0")/.."
HOST=121.196.162.204
KEY="$HOME/.ssh/laojiahuo_ecs"
SSH=(ssh -i "$KEY" -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=20 "root@$HOST")

npm run build
[ -s dist/index.html ] || { echo "构建产物里没有首页，停止发布" >&2; exit 1; }

"${SSH[@]}" 'set -e; mkdir -p /var/www/my-website /var/www/my-website.prev; rsync -a --delete /var/www/my-website/ /var/www/my-website.prev/'
rsync -rltz --delete-after --exclude '.DS_Store' -e "ssh -i $KEY -o IdentitiesOnly=yes -o BatchMode=yes" dist/ "root@$HOST:/var/www/my-website/"
"${SSH[@]}" 'chown -R root:root /var/www/my-website && chmod -R u=rwX,go=rX /var/www/my-website'

want=$(shasum -a 256 dist/index.html | cut -d' ' -f1)
got=$("${SSH[@]}" "curl -fsS -m 10 --resolve handsomeng.com:443:127.0.0.1 https://handsomeng.com/ | sha256sum | cut -d' ' -f1" || true)
if [ "$want" != "$got" ]; then
  echo "发布后首页对不上，换回上一版" >&2
  "${SSH[@]}" 'rsync -a --delete /var/www/my-website.prev/ /var/www/my-website/'
  exit 1
fi
echo "发布完成，首页已核对一致：https://handsomeng.com"
