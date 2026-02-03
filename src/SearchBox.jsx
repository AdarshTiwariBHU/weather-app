import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';

export default function SearchBox({ updateInfo }){
   
     let [city, setCity] = useState("");
     let [error, setError] = useState(false);

    const API_LINK = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "e4ad629126ccea3dd76894dbbc29e3c4";
   
    let getWeatherInfo = async () => {

        try{
       let response = await fetch(`${API_LINK}?q=${city}&appid=${API_KEY}&units=metric`);
       let jsonResponse = await response.json();
       console.log(jsonResponse);
       let result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
       }
       console.log(result);
       return result;
    } catch (err) {
       setError(true);
       throw err;
       }
    };

    let handleChange = (evt) => {
      setCity(evt.target.value);
    };

    let handleSubmit = async (evt) => {
        try{
            evt.preventDefault();
       console.log(city);
       setCity("");
         setError(false);
      let newInfo = await getWeatherInfo();
      updateInfo(newInfo);

        } catch (err) {
            setError("Could not fetch weather data. Please try again.");
            console.error(err);
        }
       
    };
    return (
        <div className='SearchBox'>
           
            <form onSubmit={handleSubmit}>
                <TextField 
                id="city" 
                label="City Name" 
                variant="outlined" 
                required 
                value={city}
                onChange={handleChange}
                />
                <br></br>
                <br></br>
                <Button variant="contained" type="search">
                 Search
               </Button>
                {error && <p style={{color: "red"}}>no such city found</p>}
            </form>
        </div>
    );
}