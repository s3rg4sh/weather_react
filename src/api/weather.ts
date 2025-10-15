import {client} from "../utils/fetchClient";
import {Weather} from "../types";

const API_KEY = '7eaa20b1e9282b14d8c9fe735b473f84';

export const getWeather = async (lat: number, lon: number) => {
    return await client.get<Weather>(`data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
}
