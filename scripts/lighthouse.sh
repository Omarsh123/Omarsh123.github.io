#!/usr/bin/env bash
# Lighthouse (mobile preset) on every page. Needs `npm run preview` running and Chrome installed.
# Usage: bash scripts/lighthouse.sh [base-url]
export MSYS_NO_PATHCONV=1
BASE="${1:-http://localhost:4321}"
: "${CHROME_PATH:=C:/Program Files/Google/Chrome/Application/chrome.exe}"; export CHROME_PATH
mkdir -p lighthouse
for p in ${PAGES:-/ /work/smile-time/ /work/dental-lab/ /work/cotton-heaven/ /work/exam-scheduler/ /work/darkroom-studio/}; do
  n=$(echo "$p" | tr '/' '_')
  npx -y lighthouse@12 "$BASE$p" --quiet --chrome-flags="--headless=new" --output=json --output=html --output-path="lighthouse/r$n" >/dev/null 2>&1
  node -e "const r=require('./lighthouse/r$n.report.json');const c=r.categories;console.log('$p'.padEnd(28),Object.values(c).map(x=>x.id.slice(0,4)+':'+Math.round(x.score*100)).join(' '),' LCP',r.audits['largest-contentful-paint'].displayValue,' CLS',r.audits['cumulative-layout-shift'].displayValue)"
done
