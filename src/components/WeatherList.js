import { useWeather } from "../context/WeatherContext";

function WeatherList() {
  const { weatherData, loading } = useWeather();

  if (loading) return <div className="loading">Yükleniyor...</div>;
  if (!weatherData) return null;

  return (
    <div className="weather-grid">
      {weatherData.list.map((day, index) => {
        // Tarihi alıp gün ismine çeviriyoruz (Pzt, Sal vb.)
        const date = new Date(day.dt * 1000);
        const dayName = date.toLocaleDateString("tr-TR", { weekday: "short" });

        return (
          <div key={index} className={`weather-card ${index === 0 ? "today" : ""}`}>
            <p className="day-name">{dayName}</p>
            <img 
              src={`http://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`} 
              alt="hava-durumu-ikon" 
            />
            <div className="temps">
              <span className="max-temp">{Math.round(day.main.temp_max)}°</span>
              <span className="min-temp">{Math.round(day.main.temp_min)}°</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default WeatherList;