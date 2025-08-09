import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox({ onWeatherFetched }) {
    const [city, setCity] = useState("");

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "";

    const getWeatherInfo = async () => {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();

        let result = {
            city: city,
            temp: jsonResponse.main?.temp,
            tempMin: jsonResponse.main?.temp_min,
            tempMax: jsonResponse.main?.temp_max,
            humidity: jsonResponse.main?.humidity,
            feelsLike: jsonResponse.main?.feels_like,
            weather: jsonResponse.weather?.[0]?.description
        };

        onWeatherFetched(result); 
    };

    const handleChange = (event) => {
        setCity(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!city) return;
        getWeatherInfo();
        setCity("");
    };

    return (
        <div className='searchBox'>
            <form onSubmit={handleSubmit}>
                <TextField
                    id="city"
                    label="City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                />
                <br /><br />
                <Button variant="contained" type="submit">
                    Search
                </Button>
            </form>
        </div>
    );
}
