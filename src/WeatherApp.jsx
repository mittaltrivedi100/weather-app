import { useState } from 'react';
import SearchBox from './SearchBox';
import InfoBox from './infoBox';


export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({});

    return (
        <div>
            <h2>Weather App</h2>
            <SearchBox onWeatherFetched={setWeatherInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}
