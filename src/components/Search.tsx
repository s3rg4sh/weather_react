import * as React from "react";
import '../styles/search.scss';
import '../styles/loader.scss';
import {useEffect, useState} from "react";
import {getCity} from "../api/city";
import {Cities} from "../types";
import {Weather} from "../types";
import {WeatherCard} from "./cards";
import {getWeather} from "../api/weather";
import {ErrorMessage} from "../types";

export const Search: React.FC = () => {
    const [city, setCity] = useState('');
    const [cities, setCities] = useState<Cities | []>([]);
    const [isloading, setIsloading] = useState<boolean>(false);
    const [isError, setIsError] = useState<boolean>(false);
    const [weather, setWeather] = useState<Weather | null>(null);
    const [coords, setCoords] = useState<[number, number] | []>([]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setCity(e.target.value);
    }

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsloading(true);
        setIsError(false);
        setWeather(null);
        getCity(city)
            .then(result => {
                console.log(result);
                setCities(result as Cities);
                result.length <=0 && setIsError(true);
            })
            .catch(error => {console.error(ErrorMessage.addCityError, error)})
            .finally(() => setIsloading(false));
    }

    useEffect(() => {
        if (coords.length <= 1) return;
        setIsloading(true);
        setCities([]);
        setCity('');
        if (!!coords[0] && !!coords[1]) {
            getWeather(coords[0], coords[1])
                .then(result => {
                    setWeather(result as Weather);
                })
                .catch(error => {
                    throw Error(error)
                })
                .finally(() => {
                    setIsloading(false);
                });
        }
    }, [coords])

    return (
        <form className='search' onSubmit={handleSubmit} method='post'>
            <div className='search__bar'>
                <input
                    name='search'
                    className='search__input'
                    type='text'
                    placeholder='Type your city...'
                    value={city}
                    onChange={(e) => handleChange(e)}
                />
                <button type='submit' className='search__button'>🔎</button>
            </div>
            {isloading && <div className="loader" />}
            {(cities.length > 0 && !isloading)  &&
                <ul className='search__list'>
                    {cities.map(city => (
                        <li className='search__list__item' key={city.lon + city.lat}>
                            <a
                                className='search__list__item__link'
                                onClick={() => setCoords([city.lat, city.lon])}
                            >
                                {city.country} | {city.name} | {city.state}
                            </a>
                        </li>
                    ))}
                </ul>
            }
            {isError && <p>Found no cities 😕 Please, try again</p>}
            {weather && <WeatherCard weather={weather}/>}
        </form>
    )
}
