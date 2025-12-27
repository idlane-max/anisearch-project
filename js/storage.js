/* js/storage.js
   Gère la sauvegarde (LocalStorage) et les Notifications (Toasts)
*/

const STORAGE_KEY = 'anisearch_favorites';

/**
 * Récupère toute la liste des favoris
 */
function getFavorites() {
    const favorites = localStorage.getItem(STORAGE_KEY);
    return favorites ? JSON.parse(favorites) : [];
}

/**
 * Vérifie si un animé est déjà dans la liste
 */
function isFavorite(id) {
    const favorites = getFavorites();
    return favorites.some(anime => anime.mal_id === id); 
}

/**
 * Ajoute ou Supprime un animé (Toggle)
 */
function toggleFavorite(anime) {
    let favorites = getFavorites();
    
    const index = favorites.findIndex(f => f.mal_id === anime.mal_id);
    let message = "";

    if (index === -1) {
        // AJOUT
        favorites.push(anime);
        message = `"${anime.title}" ajouté à ta liste !`;
    } else {
        // SUPPRESSION
        favorites.splice(index, 1);
        message = `"${anime.title}" retiré de ta liste.`;
    }

    // Sauvegarde
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    updateMenuCount();

    // Appel de la notification
    showToast(message);
}

/**
 * Met à jour le compteur dans le menu
 */
function updateMenuCount() {
    const countSpan = document.getElementById('count-favoris');
    if (countSpan) {
        const favorites = getFavorites();
        countSpan.textContent = `(${favorites.length})`;
    }
}

/**
 * --- FONCTION showToast DÉPLACÉE ICI ---
 * Affiche une petite notification en bas de l'écran
 */
function showToast(message) {
    // On cherche la div #toast
    let toast = document.getElementById("toast");
    
    // Si la div n'existe pas dans le HTML, on la crée dynamiquement (Sécurité)
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        document.body.appendChild(toast);
    }

    // Affichage
    toast.textContent = message;
    toast.className = "show";
    
    // Disparait après 3 secondes
    setTimeout(function(){ 
        toast.className = toast.className.replace("show", ""); 
    }, 3000);
}

// Lancer la mise à jour du compteur au chargement
document.addEventListener('DOMContentLoaded', updateMenuCount);