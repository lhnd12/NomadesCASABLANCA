const menuData = [
    { id: 1, cat: 'mixology', name: 'Oud Smoked Negroni', price: '180', img: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=2070', size: 'tall' },
    { id: 2, cat: 'cuisine', name: 'Wagyu Gold Tartare', price: '450', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974', size: 'short' },
    { id: 3, cat: 'cigars', name: 'Cohiba Behike 52', price: '1200', img: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070', size: 'medium' },
    // ... Repeat or add more objects to reach 20+
];

const grid = document.getElementById('menu-grid');

function renderMenu(filter = 'all') {
    grid.innerHTML = '';
    const filtered = filter === 'all' ? menuData : menuData.filter(item => item.cat === filter);

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = `vault-card ${item.size}`;
        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="card-info">
                <span>${item.cat.toUpperCase()}</span>
                <h3>${item.name}</h3>
                <p>${item.price} MAD</p>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Initial Render
renderMenu();

// Filter Logic
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        e.target.classList.add('active');
        renderMenu(e.target.dataset.filter);
    });
});