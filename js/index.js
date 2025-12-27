/* js/index.js - VERSION AVEC MÉMOIRE (PERSISTENCE) */

document.addEventListener('DOMContentLoaded', async () => {
    
    // Récupération des éléments HTML
    const searchInput = document.getElementById('search-input');
    const filterType = document.getElementById('filter-type');
    const filterStatus = document.getElementById('filter-status');
    const applyBtn = document.getElementById('apply-filters-btn');
    const resultsTitle = document.getElementById('results-title');
    const searchBtn = document.getElementById('search-btn');

    // --- 1. FONCTION POUR CHARGER L'ÉTAT PRÉCÉDENT ---
    function loadSavedState() {
        const savedQuery = sessionStorage.getItem('search_query');
        const savedType = sessionStorage.getItem('search_type');
        const savedStatus = sessionStorage.getItem('search_status');

        // Si on a une recherche sauvegardée, on remet les valeurs
        if (savedQuery || savedType || savedStatus) {
            if (savedQuery) searchInput.value = savedQuery;
            if (savedType) filterType.value = savedType;
            if (savedStatus) filterStatus.value = savedStatus;
            
            // Et on relance la recherche automatiquement
            handleSearch(false); // false = ne pas resauvegarder (évite boucle)
        } else {
            // Sinon, comportement par défaut (Tendances)
            loadTrending();
        }
    }

    async function loadTrending() {
        const topAnime = await getTopAnime();
        displayAnimeList(topAnime);
    }

    // --- 2. FONCTION DE RECHERCHE MODIFIÉE ---
    async function handleSearch(save = true) {
        const query = searchInput.value.trim();
        const type = filterType.value;
        const status = filterStatus.value;

        // SAUVEGARDE DANS LA MÉMOIRE (Session)
        if (save) {
            sessionStorage.setItem('search_query', query);
            sessionStorage.setItem('search_type', type);
            sessionStorage.setItem('search_status', status);
        }

        resultsTitle.textContent = query ? `Résultats pour "${query}"` : `Résultats filtrés (${type})`;
        
        const grid = document.getElementById('anime-grid');
        grid.innerHTML = '<p>Chargement...</p>';

        const results = await searchAnime(query, type, status);
        displayAnimeList(results);
    }

    // --- ÉVÉNEMENTS ---
    searchBtn.addEventListener('click', () => handleSearch(true));
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch(true);
    });

    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            handleSearch(true);
        });
    }

    async function setupHero() {
    const top = await getTopAnime();
    if (top && top.length > 0) {
        const anime = top[0]; // Le n°1 actuel
        const hero = document.getElementById('hero-banner');

        // Image de fond
        hero.style.backgroundImage = `url('${anime.images.jpg.large_image_url}')`;

        // Textes
        document.getElementById('hero-title').textContent = anime.title;
        document.getElementById('hero-synopsis').textContent = anime.synopsis;

        // Clic bouton
        document.getElementById('hero-btn').addEventListener('click', () => {
            window.location.href = `details.html?id=${anime.mal_id}`;
        });
    }
}
setupHero();

    // --- AU DÉMARRAGE : ON VÉRIFIE LA MÉMOIRE ---
    loadSavedState(); 
});