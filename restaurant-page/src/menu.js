function createMenuPage() {
    const menuDiv = document.createElement('div');
    menuDiv.classList.add('menu-container');

    const heading = document.createElement('h2');
    heading.textContent = 'Our Menu';
    menuDiv.appendChild(heading);

    const menuItems = [
        {
            name: 'Spaghetti Carbonara',
            price: '$12.99'
        },
        {
            name: 'Pizza Margherita',
            price: '$14.99'
        },
        {
            name: 'Lasagna Bolognese',
            price: '$15.99'
        },
        {
            name: 'Risotto ai Funghi',
            price: '$13.99'
        },
        {
            name: 'Tiramisu',
            price: '$7.99'
        },
        {
            name: 'Ossobuco alla Milanese',
            price: '$18.99'
        }
    ];

    menuItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.classList.add('menu-item');

        const itemName = document.createElement('h3');
        itemName.textContent = item.name;

        const itemDescription = document.createElement('p');
        itemDescription.textContent = item.description;

        const itemPrice = document.createElement('div');
        itemPrice.classList.add('price');
        itemPrice.textContent = item.price;

        menuItem.appendChild(itemName);
        menuItem.appendChild(itemDescription);
        menuItem.appendChild(itemPrice);

        menuDiv.appendChild(menuItem);
    });

    return menuDiv;
}

export default createMenuPage;
