function createContactPage() {
    const contactDiv = document.createElement('div');
    contactDiv.classList.add('contact-container');

    const heading = document.createElement('h2');
    heading.textContent = 'Contact us';
    
    const contactInfo = document.createElement('div');
    contactInfo.classList.add('contact-info');

    const phone = document.createElement('p');
    phone.innerHTML = '<strong>📞 Telephone:</strong> +34 123 456 789';

    const email = document.createElement('p');
    email.innerHTML = '<strong>📧 Email:</strong> info@labellaitalia.com';

    const address = document.createElement('p');
    address.innerHTML = '<strong>📍 Address:</strong> Calle de Roma, 25, Madrid, España';

    const hours = document.createElement('p');
    hours.innerHTML = '<strong>🕐 Hours:</strong><br>Monday to Friday: 12:00 - 23:00<br>Saturday and Sunday: 13:00 - 00:00';

    const reservation = document.createElement('p');
    reservation.innerHTML = '<strong>💡 Reservations:</strong> It is recommended to make a reservation, especially on weekends. Call us or send us an email!';

    contactInfo.appendChild(phone);
    contactInfo.appendChild(email);
    contactInfo.appendChild(address);
    contactInfo.appendChild(hours);
    contactInfo.appendChild(reservation);

    contactDiv.appendChild(heading);
    contactDiv.appendChild(contactInfo);

    return contactDiv;
}

export default createContactPage;
