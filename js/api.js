/* js/api.js - VERSION CORRIGÉE 400 BAD REQUEST */

const BASE_URL = "https://api.jikan.moe/v4";

/**
 * Récupère le top anime
 */
async function getTopAnime() {
    try {
        const url = `${BASE_URL}/top/anime?filter=bypopularity&limit=12`;
        console.log("📡 Appel API (Top):", url);
        
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
        
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error("❌ Erreur Top Anime:", error);
        return [];
    }
}

/**
 * Recherche intelligente (Anime ou Manga)
 * @param {string} query - Le texte (ex: "Naruto")
 * @param {string} category - "anime" ou "manga" (vient de ton menu déroulant)
 * @param {string} status - "airing", "complete"...
 */
async function searchAnime(query, category = 'anime', status = '') {
    try {
        // CORRECTION ICI : 
        // On utilise la catégorie (anime/manga) directement dans l'URL de base
        // au lieu de l'ajouter en paramètre "?type="
        let url = new URL(`${BASE_URL}/${category}`);
        
        // On ajoute le texte de recherche
        if (query) url.searchParams.append('q', query);
        
        // On ajoute le statut seulement s'il est défini
        if (status) url.searchParams.append('status', status);
        
        // Limite pour ne pas surcharger
        url.searchParams.append('limit', 12);

        // Debug : Affiche l'URL finale dans la console pour vérifier
        console.log("📡 Appel API (Recherche):", url.toString());

        const response = await fetch(url);
        
        // Si erreur 400 ou autre, on l'attrape ici
        if (!response.ok) {
            const errorDetails = await response.json();
            console.error("Détails erreur API:", errorDetails);
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error("❌ Erreur Recherche:", error);
        return [];
    }
}

/**
 * Récupère les détails (Anime OU Manga)
 * @param {number} id 
 * @param {string} type - 'anime' ou 'manga'
 */
async function getAnimeDetails(id, type = 'anime') {
    try {
        // On utilise la variable 'type' dans l'URL
        const response = await fetch(`${BASE_URL}/${type}/${id}/full`);
        
        if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error("❌ Erreur Détails:", error);
        return null;
    }
}