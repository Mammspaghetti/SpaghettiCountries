import { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from 'react-leaflet';

import './App.css';

type Country = {
  name: string;
  flag: string;
  population: number;
  capital: string;
  region: string;
  latlng: [number, number];
};

function FlyToCountry({ country }: { country: Country | null }) {
  const map = useMap();

  if (country) {
    map.flyTo(country.latlng, 5, {
      duration: 1,
    });
  }

  return null;
}

function App() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [selectedCountry, setSelectedCountry] =
    useState<Country | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/countries/formatted')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur lors du chargement des pays');
        }

        return response.json();
      })
      .then((data: Country[]) => setCountries(data))
      .catch((error) => console.error(error));
  }, []);

  const filteredCountries = countries
    .filter((country) => country.latlng)
    .filter((country) =>
      country.name.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Countries</h1>
          <span>{countries.length} pays</span>
        </div>

        <input
          className="search"
          type="text"
          placeholder="Rechercher un pays..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="country-list">
          {filteredCountries.map((country) => (
            <button
              className={`country-item ${
                selectedCountry?.name === country.name
                  ? 'selected'
                  : ''
              }`}
              key={country.name}
              onClick={() => setSelectedCountry(country)}
            >
              <img
                src={country.flag}
                alt={`Drapeau ${country.name}`}
              />

              <div>
                <strong>{country.name}</strong>
                <small>{country.region}</small>
              </div>
            </button>
          ))}
        </div>
      </aside>

      <main className="map-container">
        <MapContainer
          center={[30, 0]}
          zoom={2}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <FlyToCountry country={selectedCountry} />

          {countries
            .filter((country) => country.latlng)
            .map((country) => (
              <Marker
                key={country.name}
                position={country.latlng}
                eventHandlers={{
                  click: () => setSelectedCountry(country),
                }}
              >
                <Popup>
                  <div className="popup">
                    <img
                      className="popup-flag"
                      src={country.flag}
                      alt={`Drapeau ${country.name}`}
                    />

                    <h2>{country.name}</h2>

                    <p>
                      <strong>Capitale</strong>
                      <br />
                      {country.capital}
                    </p>

                    <p>
                      <strong>Région</strong>
                      <br />
                      {country.region}
                    </p>

                    <p>
                      <strong>Population</strong>
                      <br />
                      {country.population.toLocaleString('fr-FR')}
                    </p>
                  </div>
                </Popup>
              </Marker>
            ))}
        </MapContainer>
      </main>
    </div>
  );
}

export default App;