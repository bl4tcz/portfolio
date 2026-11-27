#!/usr/bin/env bash
# Notifies IndexNow (Bing, Yandex, Seznam, Naver; Bing feeds ChatGPT/Copilot search)
# that the site changed. Run after a production deploy.
set -euo pipefail
KEY="36f04c57220fb096a899926601477631"
HOST="dev.criollolabs.com"
curl -sS -o /dev/null -w "IndexNow HTTP %{http_code}\n" -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" \
  -d "{\"host\":\"$HOST\",\"key\":\"$KEY\",\"keyLocation\":\"https://$HOST/$KEY.txt\",\"urlList\":[
    \"https://$HOST/en\",\"https://$HOST/es\",
    \"https://$HOST/llms.txt\",\"https://$HOST/llms-full.txt\",
    \"https://$HOST/Bryant_Caballero.pdf\",\"https://$HOST/Bryant_Caballero_ES.pdf\"]}"
