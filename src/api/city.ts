import {client} from "../utils/fetchClient";
import {Cities} from "../types";

const API_KEY = '7eaa20b1e9282b14d8c9fe735b473f84';

export const getCity = async (city: string) => {
    return await client.get<Cities>(`geo/1.0/direct?q='${city}'&limit=5&appid=${API_KEY}`)
}
