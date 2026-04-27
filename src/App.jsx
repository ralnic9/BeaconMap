import './App.css'

const beacons = [
  {
    id: 'ESP32-B01',
    label: 'Beacon Intrare',
    zone: 'Lobby',
    battery: '91%',
    interval: '450 ms',
    x: 15,
    y: 22,
  },
  {
    id: 'ESP32-B02',
    label: 'Beacon Sala 1',
    zone: 'Laborator Embedded',
    battery: '88%',
    interval: '500 ms',
    x: 64,
    y: 24,
  },
  {
    id: 'ESP32-B03',
    label: 'Beacon Sala 2',
    zone: 'Coridor Nord',
    battery: '95%',
    interval: '700 ms',
    x: 82,
    y: 60,
  },
]

const scanners = [
  { id: 'SCAN-A', label: 'Scanner A', zone: 'Lobby', x: 8, y: 78, rssi: -58 },
  { id: 'SCAN-B', label: 'Scanner B', zone: 'Laborator Embedded', x: 50, y: 16, rssi: -64 },
  { id: 'SCAN-C', label: 'Scanner C', zone: 'Coridor Nord', x: 88, y: 82, rssi: -61 },
]

const roomZones = [
  { name: 'Lobby', className: 'lobby', note: 'Acces principal si check-in' },
  { name: 'Laborator Embedded', className: 'lab', note: 'Noduri ESP32 si gateway MQTT' },
  { name: 'Coridor Nord', className: 'hall', note: 'Traseu de tranzit' },
  { name: 'Camera Server', className: 'server', note: 'Backend si baza de date' },
]

const measurements = [
  {
    scanner: 'SCAN-A',
    beacon: 'ESP32-B01',
    rssi: '-58 dBm',
    distance: '2.1 m',
    timestamp: '13:42:10',
  },
  {
    scanner: 'SCAN-B',
    beacon: 'ESP32-B02',
    rssi: '-64 dBm',
    distance: '3.4 m',
    timestamp: '13:42:11',
  },
  {
    scanner: 'SCAN-C',
    beacon: 'ESP32-B03',
    rssi: '-61 dBm',
    distance: '2.8 m',
    timestamp: '13:42:11',
  },
  {
    scanner: 'SCAN-B',
    beacon: 'ESP32-B01',
    rssi: '-71 dBm',
    distance: '5.0 m',
    timestamp: '13:42:12',
  },
]

const eventFeed = [
  {
    time: '13:42:13',
    title: 'Pozitie actualizata',
    detail: 'Dispozitivul mobil a fost estimat in zona Laborator Embedded.',
  },
  {
    time: '13:42:10',
    title: 'Pachet BLE receptionat',
    detail: 'Beacon-ul ESP32-B03 a transmis advertising cu putere stabila.',
  },
  {
    time: '13:41:58',
    title: 'Sincronizare backend',
    detail: 'Setul de masuratori a fost salvat in baza de date pentru analiza.',
  },
]

const pipeline = [
  'ESP32 beacon emite pachete BLE advertising',
  'Scanner-ele fixe colecteaza RSSI in timp real',
  'Backend-ul estimeaza pozitia prin trilaterare ponderata',
  'Aplicatia web afiseaza harta si indicatorii sistemului',
]

const estimatedPosition = { x: 57, y: 42, zone: 'Laborator Embedded', confidence: '94%' }

function App() {
  const strongestScanner = [...scanners].sort((left, right) => right.rssi - left.rssi)[0]
  const averageRssi = Math.round(
    scanners.reduce((sum, scanner) => sum + scanner.rssi, 0) / scanners.length,
  )

  return (
    <div className="app-shell">
      <header className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Dizertatie • Localizare Indoor • BLE + ESP32</p>
          <h1>Panou web pentru vizualizarea unui sistem indoor bazat pe beacon-uri ESP32</h1>
          <p className="hero-text">
            Interfata afiseaza planul cladirii, pozitia estimata, intensitatea semnalului RSSI
            si starea beacon-urilor folosite in scenariul de localizare indoor.
          </p>
          <div className="hero-actions">
            <button type="button">Vizualizare live</button>
            <button type="button" className="secondary">
              Export date
            </button>
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-card__header">
            <span className="status-dot"></span>
            Sistem activ
          </div>
          <div className="hero-card__stats">
            <article>
              <strong>3</strong>
              <span>Beacon-uri ESP32</span>
            </article>
            <article>
              <strong>3</strong>
              <span>Scanner-e fixe</span>
            </article>
            <article>
              <strong>{estimatedPosition.confidence}</strong>
              <span>Incredere estimare</span>
            </article>
          </div>
          <div className="signal-card">
            <span>Zona detectata</span>
            <strong>{estimatedPosition.zone}</strong>
            <p>Scanner dominant: {strongestScanner.label}</p>
          </div>
        </div>
      </header>

      <section className="metrics-grid" aria-label="indicatori sistem">
        <article className="metric-card accent">
          <span>RSSI mediu</span>
          <strong>{averageRssi} dBm</strong>
          <p>Stabil pe ultimele 15 secunde</p>
        </article>
        <article className="metric-card">
          <span>Latenta uplink</span>
          <strong>168 ms</strong>
          <p>ESP32 scanner catre backend</p>
        </article>
        <article className="metric-card">
          <span>Algoritm activ</span>
          <strong>Weighted Trilateration</strong>
          <p>Cu filtrare RSSI pe fereastra mobila</p>
        </article>
        <article className="metric-card">
          <span>Precizie estimata</span>
          <strong>1.8 m</strong>
          <p>In scenariul curent de test</p>
        </article>
      </section>

      <main className="dashboard-grid">
        <section className="map-panel">
          <div className="panel-heading">
            <div>
              <p className="section-kicker">Harta indoor</p>
              <h2>Dispunere beacon-uri si scanner-e</h2>
            </div>
            <div className="legend">
              <span>
                <i className="legend-dot beacon"></i> Beacon ESP32
              </span>
              <span>
                <i className="legend-dot scanner"></i> Scanner fix
              </span>
              <span>
                <i className="legend-dot position"></i> Pozitie estimata
              </span>
            </div>
          </div>

          <div className="floor-map">
            <div className="grid-lines" aria-hidden="true"></div>
            {roomZones.map((room) => (
              <article key={room.name} className={`room-card ${room.className}`}>
                <strong>{room.name}</strong>
                <span>{room.note}</span>
              </article>
            ))}

            {beacons.map((beacon) => (
              <button
                key={beacon.id}
                type="button"
                className="marker beacon-marker"
                style={{ left: `${beacon.x}%`, top: `${beacon.y}%` }}
                aria-label={`${beacon.label} in zona ${beacon.zone}`}
              >
                <span>{beacon.id}</span>
              </button>
            ))}

            {scanners.map((scanner) => (
              <button
                key={scanner.id}
                type="button"
                className="marker scanner-marker"
                style={{ left: `${scanner.x}%`, top: `${scanner.y}%` }}
                aria-label={`${scanner.label} in zona ${scanner.zone}`}
              >
                <span>{scanner.id}</span>
              </button>
            ))}

            <div
              className="marker estimated-marker"
              style={{ left: `${estimatedPosition.x}%`, top: `${estimatedPosition.y}%` }}
              aria-label={`Pozitie estimata in ${estimatedPosition.zone}`}
            >
              <span>Target</span>
            </div>
          </div>
        </section>

        <aside className="side-panel">
          <section className="info-card">
            <p className="section-kicker">Pozitie curenta</p>
            <h2>{estimatedPosition.zone}</h2>
            <ul className="detail-list">
              <li>
                <span>Coordonate relative</span>
                <strong>
                  X: {estimatedPosition.x}%, Y: {estimatedPosition.y}%
                </strong>
              </li>
              <li>
                <span>Incredere</span>
                <strong>{estimatedPosition.confidence}</strong>
              </li>
              <li>
                <span>Ultima actualizare</span>
                <strong>13:42:13</strong>
              </li>
            </ul>
          </section>

          <section className="info-card">
            <p className="section-kicker">Flux sistem</p>
            <div className="pipeline-list">
              {pipeline.map((step, index) => (
                <article key={step}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </article>
              ))}
            </div>
          </section>
        </aside>
      </main>

      <section className="bottom-grid">
        <section className="table-panel">
          <div className="panel-heading">
            <div>
              <p className="section-kicker">Masuratori</p>
              <h2>Ultimele pachete receptionate</h2>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Scanner</th>
                  <th>Beacon</th>
                  <th>RSSI</th>
                  <th>Distanta estimata</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {measurements.map((measurement) => (
                  <tr key={`${measurement.scanner}-${measurement.beacon}-${measurement.timestamp}`}>
                    <td>{measurement.scanner}</td>
                    <td>{measurement.beacon}</td>
                    <td>{measurement.rssi}</td>
                    <td>{measurement.distance}</td>
                    <td>{measurement.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="stack-panel">
          <article className="info-card">
            <p className="section-kicker">Beacon-uri</p>
            <div className="device-list">
              {beacons.map((beacon) => (
                <article key={beacon.id} className="device-card">
                  <div>
                    <strong>{beacon.label}</strong>
                    <span>{beacon.zone}</span>
                  </div>
                  <div>
                    <strong>{beacon.battery}</strong>
                    <span>{beacon.interval}</span>
                  </div>
                </article>
              ))}
            </div>
          </article>

          <article className="info-card">
            <p className="section-kicker">Evenimente recente</p>
            <div className="event-feed">
              {eventFeed.map((event) => (
                <article key={`${event.time}-${event.title}`}>
                  <span>{event.time}</span>
                  <strong>{event.title}</strong>
                  <p>{event.detail}</p>
                </article>
              ))}
            </div>
          </article>
        </section>
      </section>
    </div>
  )
}

export default App
