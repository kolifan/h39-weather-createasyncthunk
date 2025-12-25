import {api_key, base_url} from "../../utils/constants.ts";
import {createAsyncThunk} from "@reduxjs/toolkit";

export const fetchWeather = createAsyncThunk(
    'weather/fetch',
    async (city: string, {rejectWithValue}) => {
        const responce = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`);
        if (!responce.ok) {
            return rejectWithValue('Enter correct city name');
        }
        const data = await responce.json();
        return {
                country: data.sys.country,
                city: data.name,
                temp: data.main.temp,
                pressure: data.main.pressure,
                sunset: data.sys.sunset * 1000
        };
    }
)
