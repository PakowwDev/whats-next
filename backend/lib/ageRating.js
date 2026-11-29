// =====================================================
// Normalisation des classifications par âge
// Chaque API utilise son propre système : on les ramène
// à un format unique pour l'affichage.
// =====================================================

// Format de sortie :
// { value: 16, label: '16+', system: 'PEGI', note: '...' }
// value = 0 signifie "tous publics"

function build(value, system, note) {
  return {
    value,
    label: value === 0 ? 'Tous publics' : `${value}+`,
    system,
    note
  };
}

// -----------------------------------------------------
// TMDB — films (visa d'exploitation français)
// -----------------------------------------------------
const TMDB_FR_MOVIE = {
  'U':  build(0,  'CNC', 'Tous publics'),
  'TP': build(0,  'CNC', 'Tous publics'),
  '10': build(10, 'CNC', 'Déconseillé aux moins de 10 ans'),
  '12': build(12, 'CNC', 'Interdit aux moins de 12 ans'),
  '16': build(16, 'CNC', 'Interdit aux moins de 16 ans'),
  '18': build(18, 'CNC', 'Interdit aux moins de 18 ans')
};

// -----------------------------------------------------
// TMDB — repli sur la classification américaine
// -----------------------------------------------------
const TMDB_US = {
  'G':     build(0,  'MPAA', 'Tous publics'),
  'TV-G':  build(0,  'US TV', 'Tous publics'),
  'TV-Y':  build(0,  'US TV', 'Jeune public'),
  'TV-Y7': build(7,  'US TV', 'À partir de 7 ans'),
  'PG':    build(10, 'MPAA', 'Accord parental souhaitable'),
  'TV-PG': build(10, 'US TV', 'Accord parental souhaitable'),
  'PG-13': build(13, 'MPAA', 'Déconseillé aux moins de 13 ans'),
  'TV-14': build(14, 'US TV', 'Déconseillé aux moins de 14 ans'),
  'R':     build(16, 'MPAA', 'Réservé à un public averti'),
  'NC-17': build(18, 'MPAA', 'Interdit aux moins de 18 ans'),
  'TV-MA': build(18, 'US TV', 'Réservé à un public adulte')
};

export function normalizeTmdb(certification, country) {
  if (!certification) return null;
  const code = certification.trim().toUpperCase();
  if (country === 'FR') return TMDB_FR_MOVIE[code] || null;
  return TMDB_US[code] || null;
}

// -----------------------------------------------------
// IGDB — classifications par organisme
// organization : 1=ESRB, 2=PEGI, 3=CERO, 4=USK,
//                5=GRAC, 6=CLASS_IND, 7=ACB
// rating_category : identifiant du niveau, propre à
//                   chaque organisme
// -----------------------------------------------------
const IGDB_PEGI = {
  8:  build(3,  'PEGI', 'Convient à tous les âges'),
  9:  build(7,  'PEGI', 'À partir de 7 ans'),
  10: build(12, 'PEGI', 'À partir de 12 ans'),
  11: build(16, 'PEGI', 'À partir de 16 ans'),
  12: build(18, 'PEGI', 'Réservé aux adultes')
};

const IGDB_ESRB = {
  2: build(0,  'ESRB', 'Jeune public'),
  3: build(0,  'ESRB', 'Tous publics'),
  4: build(10, 'ESRB', 'À partir de 10 ans'),
  5: build(13, 'ESRB', 'À partir de 13 ans'),
  6: build(17, 'ESRB', 'À partir de 17 ans'),
  7: build(18, 'ESRB', 'Réservé aux adultes')
};

export function normalizeIgdb(ageRatings) {
  if (!Array.isArray(ageRatings) || ageRatings.length === 0) return null;

  // PEGI d'abord : c'est la classification européenne
  const pegi = ageRatings.find(r => r.organization === 2);
  if (pegi && IGDB_PEGI[pegi.rating_category]) {
    return IGDB_PEGI[pegi.rating_category];
  }

  // Sinon ESRB, en repli
  const esrb = ageRatings.find(r => r.organization === 1);
  if (esrb && IGDB_ESRB[esrb.rating_category]) {
    return IGDB_ESRB[esrb.rating_category];
  }

  return null;
}

// -----------------------------------------------------
// Jikan — classification MyAnimeList
// Le champ est une phrase : "R - 17+ (violence & profanity)"
// -----------------------------------------------------
export function normalizeJikan(rating) {
  if (!rating) return null;
  const code = rating.split('-')[0].trim().toUpperCase();

  const table = {
    'G':   build(0,  'MyAnimeList', 'Tous publics'),
    'PG':  build(0,  'MyAnimeList', 'Jeune public'),
    'PG13': build(13, 'MyAnimeList', 'Déconseillé aux moins de 13 ans'),
    'R':   build(17, 'MyAnimeList', 'Réservé à un public averti'),
    'R+':  build(17, 'MyAnimeList', 'Contenu suggestif'),
    'RX':  build(18, 'MyAnimeList', 'Contenu pour adultes')
  };

  // "PG-13" devient "PG" après le découpage : on vérifie la chaîne entière
  if (rating.toUpperCase().startsWith('PG-13')) return table['PG13'];

  return table[code] || null;
}