import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

// 1. Bir kutu (Context) oluşturuyoruz. Veriler bu kutunun içinde duracak.
const WeatherContext = createContext();

// 2. Bu kutuyu diğer bileşenlere dağıtacak olan "Sağlayıcı" (Provider) fonksiyonu.
export const WeatherProvider = ({ children }) => {
  const [city, setCity] = useState("Istanbul"); // Varsayılan şehir
  const [weatherData, setWeatherData] = useState(null); // API'den gelecek veri
  const [loading, setLoading] = useState(true); // Yükleniyor durumu

  const API_KEY = "19385ad998178f79403236c913479398";

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {
        // Senin API Key'inle 5 günlük (3 saatlik aralıklı) veriyi çekiyoruz
        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&lang=tr&appid=${API_KEY}`
        );
        
        // API her gün için 8 tane veri gönderiyor (3 saatte bir). 
        // Biz sadece her günün öğlen saat 12:00 verisini alıp 5 güne düşürüyoruz.
        const daily = res.data.list.filter((item) => item.dt_txt.includes("12:00:00"));
        
        setWeatherData({
          cityName: res.data.city.name,
          list: daily,
        });
      } catch (error) {
        console.error("Hava durumu verisi çekilirken hata oluştu:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]); // Şehir her değiştiğinde bu fonksiyon tekrar çalışacak.

  // Diğer bileşenlerin kullanabileceği değerleri buraya yazıyoruz
  const values = { city, setCity, weatherData, loading };

  return (
    <WeatherContext.Provider value={values}>
      {children}
    </WeatherContext.Provider>
  );
};

// 3. Verileri kullanmak istediğimizde çağıracağımız özel bir kanca (hook)
export const useWeather = () => useContext(WeatherContext);