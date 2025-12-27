/* js/dom.js */

/**
 * Affiche une liste de cartes d'animés dans la grille
 * @param {Array} animeList - La liste des animés reçue de l'API
 */
function displayAnimeList(animeList) {
    const grid = document.getElementById('anime-grid');
    
    // 1. On vide la grille
    grid.innerHTML = '';

    // 2. Vérification : Si aucun résultat
    if (!animeList || animeList.length === 0) {
        grid.innerHTML = '<p>Aucun résultat trouvé 😢</p>';
        return;
    }

    // 3. Boucle sur chaque animé
    animeList.forEach(anime => {
        const card = document.createElement('div');
        card.classList.add('anime-card');

        // Données
        const title = anime.title_english || anime.title;
        const image = anime.images.jpg.large_image_url || anime.images.jpg.image_url;
        const year = anime.year || 'Année inconnue';
        const score = anime.score || '?';

        // HTML
        card.innerHTML = `
            <span class="score-badge">⭐ ${score}</span>
            <img src="${image}" alt="${title}">
            <div class="card-info">
                <h3>${title}</h3>
                <p>${year} • ${anime.type}</p>
            </div>
        `;

        // Clic
        card.addEventListener('click', () => {
            const isManga = ['Manga', 'Novel', 'One-shot', 'Manhwa', 'Manhua', 'Light Novel'].includes(anime.type);
            const category = isManga ? 'manga' : 'anime';
            window.location.href = `details.html?id=${anime.mal_id}&type=${category}`;
        });

        grid.appendChild(card);
    });
} // <--- FERMETURE DE displayAnimeList ICI

// --- SORTIR LA FONCTION showToast ICI (En dehors de l'autre) ---
function showToast(message) {
    const toast = document.getElementById("toast");
    if(toast) {
        toast.textContent = message;
        toast.className = "show";
        
        // Disparait après 3 secondes
        setTimeout(function(){ toast.className = toast.className.replace("show", ""); }, 3000);
    } else {
        alert(message); 
    }
}