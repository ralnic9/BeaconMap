# Sistem Indoor Localization cu ESP32 si Aplicatie Web

Aplicatie web pentru vizualizarea unui sistem de localizare indoor bazat pe BLE, folosind module ESP32 configurate ca beacon-uri si scanner-e fixe pentru colectarea valorilor RSSI.

## Tehnologii

- React
- Vite
- CSS

## Functionalitati curente

- dashboard pentru monitorizarea sistemului
- harta indoor cu zone, beacon-uri si scanner-e
- afisarea pozitiei estimate
- tabel cu masuratori RSSI
- panou cu evenimente si stare sistem

## Rulare locala

```bash
npm install
npm run dev
```

## Build productie

```bash
npm run build
```

## Directie urmatoare

- conectare la backend real
- preluare date live de la scanner-ele ESP32
- persistenta masuratorilor
- istoric si analiza a pozitiilor estimate
