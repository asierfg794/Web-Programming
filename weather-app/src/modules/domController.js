const DOMController = (() => {
    const elements = {
        loading: document.getElementById('loading'),
        error: document.getElementById('error'),
        weatherContent: document.getElementById('weather-content'),
        searchForm: document.getElementById('search-form'),
        locationInput: document.getElementById('location-input'),
        celsiusBtn: document.getElementById('celsius-btn'),
        fahrenheitBtn: document.getElementById('fahrenheit-btn')
    };

    const showLoading = () => {
        elements.loading.classList.remove('hidden');
        elements.error.classList.add('hidden');
        elements.weatherContent.classList.add('hidden');
    };

    const hideLoading = () => {
        elements.loading.classList.add('hidden');
    };

    const showError = (message) => {
        elements.error.classList.remove('hidden');
        elements.error.querySelector('.error-message').textContent = message;
        elements.weatherContent.classList.add('hidden');
        elements.loading.classList.add('hidden');
    };

    const showWeatherContent = () => {
        elements.weatherContent.classList.remove('hidden');
        elements.error.classList.add('hidden');
        elements.loading.classList.add('hidden');
    };

    const getLocationInput = () => {
        return elements.locationInput.value.trim();
    };

    const clearLocationInput = () => {
        elements.locationInput.value = '';
    };

    const setActiveUnit = (unit) => {
        if (unit === 'celsius') {
            elements.celsiusBtn.classList.add('active');
            elements.fahrenheitBtn.classList.remove('active');
        } else {
            elements.fahrenheitBtn.classList.add('active');
            elements.celsiusBtn.classList.remove('active');
        }
    };

    return {
        elements,
        showLoading,
        hideLoading,
        showError,
        showWeatherContent,
        getLocationInput,
        clearLocationInput,
        setActiveUnit
    };
})();

export default DOMController;
