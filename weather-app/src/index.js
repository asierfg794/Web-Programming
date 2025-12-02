import './styles.css';
import WeatherAPI from './modules/weatherAPI.js';
import WeatherDisplay from './modules/weatherDisplay.js';
import DOMController from './modules/domController.js';

class WeatherApp {
    constructor() {
        this.currentUnits = 'celsius';
        this.currentLocation = 'London';
        this.currentWeatherData = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadWeather(this.currentLocation);
    }

    setupEventListeners() {
        // Search form submission
        DOMController.elements.searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const location = DOMController.getLocationInput();
            
            if (location) {
                this.loadWeather(location);
            }
        });

        // Unit toggle buttons
        DOMController.elements.celsiusBtn.addEventListener('click', () => {
            if (this.currentUnits !== 'celsius') {
                this.currentUnits = 'celsius';
                DOMController.setActiveUnit('celsius');
                if (this.currentLocation) {
                    this.loadWeather(this.currentLocation);
                }
            }
        });

        DOMController.elements.fahrenheitBtn.addEventListener('click', () => {
            if (this.currentUnits !== 'fahrenheit') {
                this.currentUnits = 'fahrenheit';
                DOMController.setActiveUnit('fahrenheit');
                if (this.currentLocation) {
                    this.loadWeather(this.currentLocation);
                }
            }
        });
    }

    async loadWeather(location) {
        try {
            // Show loading state
            DOMController.showLoading();

            // Fetch weather data
            const rawData = await WeatherAPI.getWeatherData(location, this.currentUnits);

            // Process the data
            const weatherData = WeatherAPI.processWeatherData(rawData, this.currentUnits);
            console.log('Processed Weather Data:', weatherData);

            // Store current data
            this.currentWeatherData = weatherData;
            this.currentLocation = location;

            // Display the weather
            WeatherDisplay.displayWeather(weatherData);

            // Show weather content
            DOMController.showWeatherContent();

        } catch (error) {
            console.error('Error loading weather:', error);
            DOMController.showError(
                `Unable to fetch weather data for "${location}". Please check the city name and try again.`
            );
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new WeatherApp();
});
