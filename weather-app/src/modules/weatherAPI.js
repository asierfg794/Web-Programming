// Visual Crossing Weather API
// Note: This API key is free and publicly available
// For production apps, API keys should be stored on the backend
const API_KEY = '3UTAZ378LN4QQ6F5EW6EGDBSM';
const BASE_URL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

const WeatherAPI = (() => {
    // Fetch weather data for a location
    const getWeatherData = async (location, units = 'metric') => {
        try {
            // Visual Crossing uses 'us' for Fahrenheit and 'metric' for Celsius
            const unitGroup = units === 'fahrenheit' ? 'us' : 'metric';
            
            const url = `${BASE_URL}/${encodeURIComponent(location)}?unitGroup=${unitGroup}&key=${API_KEY}&contentType=json`;
            
            const response = await fetch(url, { mode: 'cors' });
            
            if (!response.ok) {
                throw new Error(`Location not found: ${location}`);
            }
            
            const data = await response.json();
            console.log('Raw API Data:', data);
            
            return data;
        } catch (error) {
            console.error('Error fetching weather data:', error);
            throw error;
        }
    };

    // Process the raw API data into a clean format
    const processWeatherData = (rawData, units) => {
        const current = rawData.currentConditions;
        const today = rawData.days[0];
        
        return {
            location: {
                name: rawData.resolvedAddress,
                timezone: rawData.timezone
            },
            current: {
                temperature: Math.round(current.temp),
                feelsLike: Math.round(current.feelslike),
                humidity: Math.round(current.humidity),
                windSpeed: Math.round(current.windspeed),
                pressure: Math.round(current.pressure),
                visibility: Math.round(current.visibility),
                conditions: current.conditions,
                icon: current.icon,
                datetime: current.datetime
            },
            forecast: rawData.days.slice(0, 7).map(day => ({
                date: day.datetime,
                tempMax: Math.round(day.tempmax),
                tempMin: Math.round(day.tempmin),
                conditions: day.conditions,
                icon: day.icon,
                humidity: Math.round(day.humidity),
                windSpeed: Math.round(day.windspeed)
            })),
            units: units
        };
    };

    return {
        getWeatherData,
        processWeatherData
    };
})();

export default WeatherAPI;
