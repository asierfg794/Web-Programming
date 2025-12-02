function createHomePage() {
    const homeDiv = document.createElement('div');
    homeDiv.classList.add('home-container');

    const heading = document.createElement('h1');
    heading.textContent = 'Welcome to La Bella Italia';
    
    const heroImage = document.createElement('div');
    heroImage.classList.add('hero-image');
    heroImage.textContent = '🍝 Restaurant Image 🍝';

    const description = document.createElement('p');
    description.textContent = 'Discover authentic Italian cuisine in the heart of the city. Since 1985, we have been serving traditional nonna recipes with the freshest ingredients.';

    const description2 = document.createElement('p');
    description2.textContent = 'Our expert chefs prepare each dish with passion and dedication, ensuring an unforgettable dining experience. Come and enjoy the true Italy!';
    
    const hours = document.createElement('p');
    hours.innerHTML = '<strong>Hours:</strong> Monday to Sunday, 12:00 PM - 11:00 PM';

    homeDiv.appendChild(heading);
    homeDiv.appendChild(heroImage);
    homeDiv.appendChild(description);
    homeDiv.appendChild(description2);
    homeDiv.appendChild(hours);
    
    return homeDiv;
}

export default createHomePage;
