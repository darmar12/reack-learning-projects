import { useState, useEffect } from 'react';
import './index.css';

const KEY = '9ed25195e11d4859947102643242211';

function App() {
  const [currentCity, setCurrentCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [errorData, setErrorData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [coard, setCoard] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setErrorData('Геолокация не поддерживаетяс в вашем барузере!');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCoard({ latitude, longitude });
        return;
      },
      (error) => {
        setErrorData(error.message);
      },
    );
  }, []);

  useEffect(() => {
    if (!currentCity.trim() && !coard) {
      setWeatherData(null);
      setErrorData(null);
      return;
    }
    const controller = new AbortController();
    const signal = controller.signal;
    async function getWeatherData() {
      setLoading(true);
      try {
        const query = currentCity.trim() ? currentCity : `${coard.latitude},${coard.longitude}`;
        const res = await fetch(`http://api.weatherapi.com/v1/current.json?key=${KEY}&q=${query}`, {
          signal,
        });

        const data = await res.json();

        if (data.error) {
          throw new Error(data.error.message);
        }

        setWeatherData(data);
        setErrorData(null);
      } catch (err) {
        setErrorData(err.message);
        setWeatherData(null);
      } finally {
        setLoading(false);
      }
    }
    getWeatherData();
    return () => controller.abort();
  }, [currentCity, coard]);

  function showError() {
    return <p>{errorData}</p>;
  }

  function showLoading() {
    return <p>Loading...</p>;
  }

  function showWeatherData() {
    return (
      <div className="weather-card">
        <h2>
          {weatherData?.location?.name}, {weatherData?.location?.country}
        </h2>
        <img src={weatherData?.current?.condition?.icon} alt="icon" className="weather-icon" />
        <p className="temperature">{Math.round(weatherData?.current?.temp_c)}°C</p>
        <p className="condition">{weatherData?.current?.condition?.text}</p>
        <div className="weather-details">
          <p>Humidity: {weatherData?.current?.humidity}%</p>
          <p>Wind: {weatherData?.current?.wind_mph} m/s</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="widget-container">
        <div className="weather-card-container">
          <h1 className="app-title">Weather Widget</h1>
          <div className="search-container">
            <input
              type="text"
              placeholder="Enter city name"
              className="search-input"
              value={currentCity}
              onChange={(e) => setCurrentCity(e.target.value)}
            />
          </div>
        </div>
        {loading && showLoading()}
        {errorData && showError()}
        {!errorData && !loading && weatherData && showWeatherData()}
      </div>
    </div>
  );
}

export default App;
