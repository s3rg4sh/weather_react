import * as React from "react";
import '../../styles/weather-card.scss'
import {Weather} from "../../types";


type Props = {
    weather: Weather,
}

export const WeatherCard: React.FC<Props> = ({weather}) => {
    return (
        <div className='weather-card'>
            <h1 className='weather-card__title'>Forecast for {weather.name}</h1>
            {weather.weather.map(data => (
                <div className='weather-card__header' key={data.id}><img
                    src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`} className='weather-card__header__img'/>
                    <h2 className='weather-card__header__title'>
                        {data.main} - {data.description}
                    </h2>
                </div>))}
            <div className='weather-card__condition'>
                Min 🧊: {weather.main.temp_min} Max 🔥: {weather.main.temp_max}
            </div>
            <div className='weather-card__condition'>
                Temperature outside 🌡️: {weather.main.temp} by Celsius
            </div>
            <div className='weather-card__condition'>
                Feels like 🌬️: {weather.main.feels_like} by Celsius
            </div>
            <div className='weather-card__condition'>
                Humidity 💧: {weather.main.humidity}
            </div>
            <div className='weather-card__condition'>
                Sunrise ☀️: {new Date(weather.sys.sunrise).toLocaleTimeString()}
            </div>
            <div className='weather-card__condition'>
                Sunset 🌙: {new Date(weather.sys.sunset).toLocaleTimeString()}
            </div>
            <div className='weather-card__condition'>
                Visibility 👁️: {weather.visibility / 100}%
            </div>

        </div>
    )
}
