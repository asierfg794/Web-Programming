import { format, parseISO } from 'date-fns';

const WeatherDisplay = (() => {
    // Map Visual Crossing weather icons to emojis
    const getWeatherEmoji = (icon) => {
        const iconMap = {
            'snow': '❄️',
            'rain': '🌧️',
            'fog': '🌫️',
            'wind': '💨',
            'cloudy': '☁️',
            'partly-cloudy-day': '⛅',
            'partly-cloudy-night': '🌙',
            'clear-day': '☀️',
            'clear-night': '🌙',
            'thunderstorm': '⛈️',
            'hail': '🌨️',
            'sleet': '🌨️'
        };
        
        return iconMap[icon] || '🌤️';
    };

    // Get weather theme class for body background
    const getWeatherTheme = (conditions) => {
        const conditionsLower = conditions.toLowerCase();
        
        if (conditionsLower.includes('clear') || conditionsLower.includes('sunny')) {
            return 'clear';
        } else if (conditionsLower.includes('cloud')) {
            return 'clouds';
        } else if (conditionsLower.includes('rain') || conditionsLower.includes('drizzle')) {
            return 'rain';
        } else if (conditionsLower.includes('snow') || conditionsLower.includes('sleet')) {
            return 'snow';
        } else if (conditionsLower.includes('thunder') || conditionsLower.includes('storm')) {
            return 'thunderstorm';
        }
        
        return '';
    };

    // Update the UI with weather data
    const displayWeather = (weatherData) => {
        // Update location and date
        document.getElementById('location-name').textContent = weatherData.location.name;
        document.getElementById('current-date').textContent = format(new Date(), 'EEEE, MMMM d, yyyy');

        // Update current weather
        const unitSymbol = weatherData.units === 'fahrenheit' ? '°F' : '°C';
        const speedUnit = weatherData.units === 'fahrenheit' ? 'mph' : 'km/h';
        const visibilityUnit = weatherData.units === 'fahrenheit' ? 'mi' : 'km';

        document.getElementById('temperature').textContent = `${weatherData.current.temperature}${unitSymbol}`;
        document.getElementById('feels-like').textContent = `Feels like ${weatherData.current.feelsLike}${unitSymbol}`;
        document.getElementById('weather-description').textContent = weatherData.current.conditions;
        document.getElementById('weather-icon').textContent = getWeatherEmoji(weatherData.current.icon);

        // Update weather details
        document.getElementById('humidity').textContent = `${weatherData.current.humidity}%`;
        document.getElementById('wind-speed').textContent = `${weatherData.current.windSpeed} ${speedUnit}`;
        document.getElementById('pressure').textContent = `${weatherData.current.pressure} mb`;
        document.getElementById('visibility').textContent = `${weatherData.current.visibility} ${visibilityUnit}`;

        // Update background theme
        const theme = getWeatherTheme(weatherData.current.conditions);
        document.body.className = theme;

        // Display forecast
        displayForecast(weatherData.forecast, unitSymbol);
    };

    const displayForecast = (forecast, unitSymbol) => {
        const forecastContainer = document.getElementById('forecast-container');
        forecastContainer.innerHTML = '';

        forecast.forEach((day, index) => {
            const date = parseISO(day.date);
            const dayName = index === 0 ? 'Today' : format(date, 'EEE');
            const dateFormatted = format(date, 'MMM d');

            const forecastCard = document.createElement('div');
            forecastCard.classList.add('forecast-card');
            
            forecastCard.innerHTML = `
                <div class="forecast-date">${dayName}</div>
                <div class="forecast-date">${dateFormatted}</div>
                <div class="forecast-icon">${getWeatherEmoji(day.icon)}</div>
                <div class="forecast-temps">
                    <div class="forecast-temp-max">${day.tempMax}${unitSymbol}</div>
                    <div class="forecast-temp-min">${day.tempMin}${unitSymbol}</div>
                </div>
                <div class="forecast-condition">${day.conditions}</div>
            `;

            forecastContainer.appendChild(forecastCard);
        });
    };

    return {
        displayWeather,
        getWeatherEmoji,
        getWeatherTheme
    };
})();

export default WeatherDisplay;
