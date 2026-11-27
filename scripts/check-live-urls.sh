#!/bin/bash

slugs=(
  "seo-services-in-rajouri-garden"
  "seo-services-in-delhi"
  "seo-services-greater-noida"
  "seo-services-ghaziabad"
  "seo-services-faridabad"
  "seo-services-gurugram"
  "seo-services-noida"
  "voice-search-seo-rajouri-garden-delhi"
  "voice-search-seo-delhi"
  "voice-search-seo-greater-noida"
  "voice-search-seo-ghaziabad"
  "voice-search-seo-faridabad"
  "voice-search-seo-gurugram"
  "voice-search-seo-noida"
  "content-marketing-rajouri-garden-delhi"
  "content-marketing-delhi"
  "content-marketing-greater-noida"
  "content-marketing-ghaziabad"
  "content-marketing-faridabad"
  "content-marketing-gurugram"
  "content-marketing-noida"
  "aeo-geo-services-rajouri-garden-delhi"
  "aeo-geo-services-delhi"
  "aeo-geo-services-greater-noida"
  "aeo-geo-services-ghaziabad"
  "aeo-geo-services-faridabad"
  "aeo-geo-services-gurugram"
  "aeo-geo-services-noida"
)

for slug in "${slugs[@]}"; do
  url="https://www.highhorse.in/${slug}"
  resp=$(curl -sL -o /tmp/page_body.html -w "%{http_code}" "$url" 2>/dev/null)
  title=$(grep -oP '(?<=<title>)[^<]+' /tmp/page_body.html 2>/dev/null | head -1)
  metadesc=$(grep -oP '(?<=name="description" content=")[^"]+' /tmp/page_body.html 2>/dev/null | head -1)
  robots=$(grep -oP '(?<=name="robots" content=")[^"]+' /tmp/page_body.html 2>/dev/null | head -1)
  noindex="no"
  if echo "$robots" | grep -qi "noindex"; then
    noindex="yes"
  fi
  # check sitemap
  insitemap="no"
  if grep -q "/${slug}<" /tmp/sitemap-urls.txt 2>/dev/null || grep -q "/${slug}$" /tmp/sitemap-urls.txt 2>/dev/null; then
    insitemap="yes"
  fi
  echo "SLUG=${slug}|STATUS=${resp}|TITLE=${title}|METADESC=${metadesc}|NOINDEX=${noindex}|SITEMAP=${insitemap}"
done
