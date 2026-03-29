import {createSlice} from "@reduxjs/toolkit";

const weatherSlice = createSlice({
    name: "weather",
    initialState: {
        weatherInfo: {},
        message: 'Enter city name'
    },
    reducers: {
        setWeather: (state, action) => {
            state.weatherInfo = action.payload || '';
        },
        setMessage: (state, action) => {
            state.message = action.payload || '';
        }
    }
})

export const {setWeather, setMessage} = weatherSlice.actions;
export default weatherSlice.reducer;
