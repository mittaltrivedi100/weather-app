import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox({ info }) {
    let weatherIcon = <i className="fa-solid fa-cloud"></i>; // default

    if (info.weather && info.weather.toLowerCase().includes("cloud")) {
        weatherIcon = <i className="fa-solid fa-cloud"></i>;
    } else if (info.weather && info.weather.toLowerCase().includes("rain")) {
        weatherIcon = <i className="fa-solid fa-cloud-showers-heavy"></i>;
    } else if (info.weather && (info.weather.toLowerCase().includes("sun") || info.weather.toLowerCase().includes("clear"))) {
        weatherIcon = <i className="fa-solid fa-sun"></i>;
    } else if (info.weather && info.weather.toLowerCase().includes("snow")) {
        weatherIcon = <i className="fa-solid fa-snowflake"></i>;
    }

    return (
        <div className="infoBox">
            <Card className="infoCard">
                <div className="weatherIcon" style={{ fontSize: "60px", textAlign: "center", marginTop: "15px" }}>
                    {weatherIcon}
                </div>
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div" className="cityName">
                        {info.city || "Search a city"}
                    </Typography>
                    {info.temp && (
                        <Typography variant="body2" className="weatherDetails" component="span">
                            <p>🌡 Temperature: {info.temp}°C</p>
                            <p>💧 Humidity: {info.humidity}%</p>
                            <p>⬇ Minimum: {info.tempMin}°C</p>
                            <p>⬆ Maximum: {info.tempMax}°C</p>
                            <p>🌤 {info.weather} | Feels like: {info.feelsLike}°C</p>
                        </Typography>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
