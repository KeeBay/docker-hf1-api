# Docker HF1 Mini App

Egyszerű TypeScript + Express webalkalmazás a Felhőalapú számítástechnika gyakorlat 1. házi feladatához.

## Környezeti változók
- `PORT` (alapértelmezett: `3000`)
- `APP_MESSAGE` (alapértelmezett: `Hello Docker!`)
- `APP_ENV` (alapértelmezett: `production`)

## Végpontok
- `GET /` – egyszerű üdvözlő HTML oldal az aktuális üzenettel, környezettel és időbélyeggel
- `GET /health` – állapot-ellenőrzés (`{"status":"ok"}`)
