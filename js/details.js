/* js/details.js
   Gère l'affichage des détails d'un seul animé
*/

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Récupérer l'ID ET le TYPE dans l'URL
    const params = new URLSearchParams(window.location.search);
    const animeId = params.get('id');
    // Si pas de type défini, on suppose que c'est un anime par défaut
    const type = params.get('type') || 'anime'; 

    if (!animeId) { window.location.href = 'index.html'; 
        return; 
    }

    // 2. Récupérer les infos via l'API en précisant le type
    const anime = await getAnimeDetails(animeId, type);

    // ... Le reste du code ne change pas ...

    // 3. Afficher les infos dans le HTML
    const container = document.getElementById('anime-details');

    if (anime) {
        // --- Préparation des données ---

        const genres = anime.genres.map(g => g.name).join(', ');
        
        // Gestion du bouton favoris
        const isFav = isFavorite(anime.mal_id);
        const btnText = isFav ? "Retirer de ma liste" : "Ajouter à ma liste";
        const btnClass = isFav ? "remove-btn" : "add-btn"; 

        // --- NOUVEAU CODE INTEGRÉ ICI : GESTION LECTURE VS STREAMING ---
        
        // On vérifie si c'est un truc à LIRE (Manga, Roman...) ou à VOIR
        const isReadingMaterial = ['Manga', 'Novel', 'One-shot', 'Manhwa', 'Manhua'].includes(anime.type);
        
        // Le titre de la section change dynamiquement
        const sectionTitle = isReadingMaterial ? "Informations / Liens" : "Où regarder ?";
        
        // ... (Code précédent pour sectionTitle) ...

        let linksHTML = ''; // On part d'une chaine vide

        // 1. D'abord les liens OFFICIELS de l'API (Crunchyroll, Netflix...)
        if (!isReadingMaterial && anime.streaming && anime.streaming.length > 0) {
            linksHTML += anime.streaming.map(site => 
                `<a href="${site.url}" target="_blank" class="platform-tag video-tag">${site.name}</a>`
            ).join('');
        } else if (isReadingMaterial && anime.external && anime.external.length > 0) {
            linksHTML += anime.external.map(site => 
                `<a href="${site.url}" target="_blank" class="platform-tag reading-tag">${site.name}</a>`
            ).join('');
        }

        // 2. ENSUITE, on ajoute tes liens PERSO (FrAnime & Anime-Sama)
        // On encode le titre pour qu'il passe bien dans une URL (les espaces deviennent %20)
        const queryTitle = encodeURIComponent(anime.title);

        // Si c'est un ANIME (pas un manga), on ajoute les boutons streaming fr
        if (!isReadingMaterial) {
            linksHTML += `
                <a href="https://franime.fr/?s=${queryTitle}" target="_blank" class="platform-tag franime">
                    <i class="fas fa-play"></i> FrAnime
                </a>
                <a href="https://www.google.com/search?q=site:anime-sama.fr+${queryTitle}" target="_blank" class="platform-tag animesama">
                    <i class="fas fa-play"></i> Anime-Sama
                </a>
            `;
        }

        // Si la liste est toujours vide après tout ça
        if (linksHTML === '') {
            linksHTML = '<p>Aucun lien trouvé.</p>';
        }

        // ... code existant ...

    // Gestion du Trailer
    let trailerHTML = '';
    if (anime.trailer && anime.trailer.embed_url) {
        trailerHTML = `
            <div class="trailer-container">
                <h3>Bande-annonce</h3>
                <iframe 
                    src="${anime.trailer.embed_url}" 
                    title="Trailer" 
                    frameborder="0" 
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>
        `;
    }
        // ... (Suite du code: Injection HTML) ...

        // --- Injection du HTML ---
        container.innerHTML = `
            <div class="details-left">
                <img src="${anime.images.jpg.large_image_url}" alt="${anime.title}">
                <button id="fav-btn" class="action-btn ${btnClass}">
                    <i class="fas fa-heart"></i> ${btnText}
                </button>
            </div>
            
            <div class="details-right">
                <h1>${anime.title}</h1>
                <div class="meta-info">
                    <span>${anime.year || '?'}</span> • 
                    <span>${anime.type}</span> • 
                    <span>${anime.episodes || anime.chapters || '?'} chap/éps</span> • 
                    <span>⭐ ${anime.score || 'N/A'}</span>
                </div>
                ${trailerHTML}
                <p class="synopsis">${anime.synopsis || 'Pas de synopsis.'}</p>
                <p class="meta-info"><strong>Genres :</strong> ${genres}</p>
                
                <div class="streaming-section">
                    <h3>${sectionTitle}</h3> <div class="platforms">
                        ${linksHTML} </div>
                </div>
            </div>
        `;

        // 4. LOGIQUE DU BOUTON FAVORIS (inchangée)
        const favBtn = document.getElementById('fav-btn');
        favBtn.addEventListener('click', () => {
            toggleFavorite(anime); // Fonction de storage.js
            
            // Mise à jour visuelle immédiate du bouton sans recharger
            const nowFav = isFavorite(anime.mal_id);
            favBtn.innerHTML = nowFav 
                ? '<i class="fas fa-heart"></i> Retirer de ma liste' 
                : '<i class="fas fa-heart"></i> Ajouter à ma liste';
            
            // Toggle classe CSS pour changer la couleur si besoin
            favBtn.classList.toggle('remove-btn');
            favBtn.classList.toggle('add-btn');
        });

    } else {
        container.innerHTML = '<p>Erreur lors du chargement.</p>';
    }
});