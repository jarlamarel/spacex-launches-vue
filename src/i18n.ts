import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    title: 'SpaceX Launches',
    filterByYear: 'Filter by year',
    allYears: 'All years',
    allRockets: 'All rockets',
    allSites: 'All sites',
    searchPlaceholder: 'Search a mission...',
    sort: 'Sort',
    dateRecent: 'Date (most recent)',
    dateOld: 'Date (oldest)',
    nameAZ: 'Mission (A-Z)',
    nameZA: 'Mission (Z-A)',
    seeFavorites: 'See favorites',
    seeAll: 'See all',
    noLaunch: 'No launch found for this year',
    previous: 'Previous',
    next: 'Next',
    page: 'Page',
    of: 'of',
    loading: 'Loading launches...',
    details: 'Details',
    date: 'Date',
    year: 'Year',
    rocket: 'Rocket',
    site: 'Launch Site',
    back: 'Back to list',
    video: 'Watch launch video',
    addFavorite: 'Add to favorites',
    removeFavorite: 'Remove from favorites',
    noDetails: 'No details available.'
  },
  fr: {
    title: 'Lancements SpaceX',
    filterByYear: 'Filtrer par année',
    allYears: 'Toutes les années',
    allRockets: 'Toutes les fusées',
    allSites: 'Tous les sites',
    searchPlaceholder: 'Rechercher une mission...',
    sort: 'Trier',
    dateRecent: 'Date (plus récent)',
    dateOld: 'Date (plus ancien)',
    nameAZ: 'Mission (A-Z)',
    nameZA: 'Mission (Z-A)',
    seeFavorites: 'Voir favoris',
    seeAll: 'Voir tout',
    noLaunch: 'Aucun lancement trouvé pour cette année',
    previous: 'Précédent',
    next: 'Suivant',
    page: 'Page',
    of: 'sur',
    loading: 'Chargement des lancements...',
    details: 'Détails',
    date: 'Date',
    year: 'Année',
    rocket: 'Fusée',
    site: 'Site de lancement',
    back: 'Retour à la liste',
    video: 'Voir la vidéo du lancement',
    addFavorite: 'Ajouter aux favoris',
    removeFavorite: 'Retirer des favoris',
    noDetails: 'Aucun détail disponible.'
  }
}

const i18n = createI18n({
  legacy: false,
  locale: 'fr',
  fallbackLocale: 'en',
  messages
})

export default i18n 