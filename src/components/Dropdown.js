import { useWeather } from "../context/WeatherContext";

const cities = ["Istanbul", "Ankara", "Izmir", "Bursa", "Antalya", "Adana", "Trabzon", "Eskisehir"];

function Dropdown() {
  // Context'ten şehir bilgisini ve şehri değiştiren fonksiyonu alıyoruz
  const { city, setCity } = useWeather();

  const handleChange = (e) => {
    setCity(e.target.value); // Seçilen şehri Context'e gönderiyoruz
  };

  return (
    <div className="dropdown-container">
      <select value={city} onChange={handleChange} className="city-select">
        {cities.map((cityName) => (
          <option key={cityName} value={cityName}>
            {cityName}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Dropdown;