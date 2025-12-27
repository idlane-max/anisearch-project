/* js/watchlist.js
   Affiche les favoris stockés
*/

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('watchlist-grid');
    const favorites = getFavorites(); // Vient de storage.js

    grid.innerHTML = '';

    if (favorites.length === 0) {
        grid.innerHTML = '<p>Ta liste est vide. Va chercher des animés ! 🕵️‍♂️</p>';
        return;
    }

    // On réutilise la même logique d'affichage que pour l'accueil
    favorites.forEach(anime => {
        const card = document.createElement('div');
        card.classList.add('anime-card');

        // Note: Ici on pourrait ajouter un petit bouton "poubelle" directement sur la carte
        card.innerHTML = `
            <span class="score-badge">⭐ ${anime.score || '?'}</span>
            <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
            <div class="card-info">
                <h3>${anime.title}</h3>
                <p>Sauvegardé ❤️</p>
            </div>
        `;

        // Clic -> direction détails
        card.addEventListener('click', () => {
            window.location.href = `details.html?id=${anime.mal_id}`;
        });

        grid.appendChild(card);
    });
});