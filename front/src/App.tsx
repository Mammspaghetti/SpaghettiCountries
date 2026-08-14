import { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from 'react-leaflet';

type Country = {
  name: string;
  population: number;
  capital: string;
  region: string;
  latlng: [number, number];
};

function App() {
  const [countries, setCountries] = useState<Country[]>([]);

  useEffect(() => {
    fetch('http://localhost:3000/countries/formatted')
      .then((response) => response.json())
      .then((data) => setCountries(data));
  }, []);

  return (
    <MapContainer
      center={[30, 0]}
      zoom={2}
      style={{ height: '600px', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {countries
        .filter((country) => country.latlng)
        .map((country) => (
          <Marker
            key={country.name}
            position={country.latlng}
          >
            <Popup>
              <strong>{country.name}</strong>
              <br />
              Capitale : {country.capital}
              <br />
              Population : {country.population.toLocaleString()}
            </Popup>
          </Marker>
        ))}
    </MapContainer>
  );
}

export default App;