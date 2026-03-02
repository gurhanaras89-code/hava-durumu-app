import "./App.css";
import Dropdown from "./components/Dropdown";
import WeatherList from "./components/WeatherList";

function App() {
  return (
    <div className="App">
      <div className="container">
        <h1>Türkiye Hava Durumu</h1>
        <Dropdown />
        <WeatherList />
      </div>
    </div>
  );
}

export default App;