const tg = window.Telegram.WebApp;
tg.expand();

// Данные игр (в реальном проекте это бы приходило с сервера)
const gamesData = [
    {id: 1, name: "Cyberpunk 2077", genre: "action", developer: "CD Projekt Red", price: 59, rating: 86, year: 2020, platform: "PC/PS/XBOX", hours: 25, style: "RPG шутер"},
    {id: 2, name: "The Sims 4", genre: "sim", developer: "Maxis", price: 0, rating: 70, year: 2014, platform: "PC/PS/XBOX", hours: 100, style: "Жизненный симулятор"},
    {id: 3, name: "FIFA 23", genre: "sports", developer: "EA Sports", price: 69, rating: 78, year: 2022, platform: "PC/PS/XBOX", hours: 50, style: "Футбол"},
    {id: 4, name: "DOOM Eternal", genre: "action", developer: "id Software", price: 39, rating: 88, year: 2020, platform: "PC/PS/XBOX", hours: 15, style: "Шутер"},
    {id: 5, name: "Microsoft Flight Simulator", genre: "sim", developer: "Asobo Studio", price: 59, rating: 90, year: 2020, platform: "PC/XBOX", hours: 200, style: "Авиасимулятор"},
    {id: 6, name: "NBA 2K23", genre: "sports", developer: "Visual Concepts", price: 59, rating: 75, year: 2022, platform: "PC/PS/XBOX", hours: 40, style: "Баскетбол"},
    {id: 7, name: "Stardew Valley", genre: "sim", developer: "ConcernedApe", price: 15, rating: 89, year: 2016, platform: "Все платформы", hours: 80, style: "Ферма"},
    {id: 8, name: "Call of Duty: Modern Warfare II", genre: "action", developer: "Infinity Ward", price: 69, rating: 76, year: 2022, platform: "PC/PS/XBOX", hours: 8, style: "Шутер"}
];

function searchGames() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const genreFilter = document.getElementById('genreFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    const ratingFilter = document.getElementById('ratingFilter').value;
    
    let filteredGames = gamesData.filter(game => {
        const matchesSearch = game.name.toLowerCase().includes(searchTerm);
        const matchesGenre = !genreFilter || game.genre === genreFilter;
        
        let matchesPrice = true;
        if (priceFilter === 'budget') matchesPrice = game.price <= 50;
        else if (priceFilter === 'medium') matchesPrice = game.price > 50 && game.price <= 100;
        else if (priceFilter === 'premium') matchesPrice = game.price > 100;
        
        let matchesRating = true;
        if (ratingFilter === 'excellent') matchesRating = game.rating >= 85;
        else if (ratingFilter === 'good') matchesRating = game.rating >= 70 && game.rating < 85;
        else if (ratingFilter === 'average') matchesRating = game.rating >= 60 && game.rating < 70;
        
        return matchesSearch && matchesGenre && matchesPrice && matchesRating;
    });
    
    displayResults(filteredGames);
}

function applyFilters() {
    searchGames();
}

function getGenreName(genre) {
    const genres = {
        'action': '🎯 Экшен',
        'sim': '🏗️ Симулятор', 
        'sports': '⚽ Спорт'
    };
    return genres[genre] || genre;
}

function getRatingClass(rating) {
    if (rating >= 85) return 'excellent';
    if (rating >= 70) return 'good';
    return 'average';
}

function displayResults(games) {
    const resultsDiv = document.getElementById('results');
    
    if (games.length === 0) {
        resultsDiv.innerHTML = '<div class="no-results">🎮 Игры не найдены</div>';
        return;
    }
    
    resultsDiv.innerHTML = games.map(game => `
        <div class="game-card">
            <div class="game-name">
                ${game.name}
                <span class="rating ${getRatingClass(game.rating)}">${game.rating}/100</span>
            </div>
            <div class="game-info">👨‍💻 Разработчик: ${game.developer}</div>
            <div class="game-info">
                <span class="genre-tag">${getGenreName(game.genre)}</span>
                📅 ${game.year} | 📱 ${game.platform}
            </div>
            <div class="game-info">⏱️ ${game.hours} часов | ⚔️ ${game.style}</div>
            <div class="price">💵 ${game.price === 0 ? 'Бесплатно' : game.price + '$'}</div>
        </div>
    `).join('');
}

// Показываем все игры при загрузке
displayResults(gamesData);