export const picks = [
 ['Home Alone', 'Film', 'Cozy', 'A holiday comedy with slapstick, family chaos, and a surprising amount of heart.', '/movie/771-odin-doma'],
 ['My Neighbor Totoro', 'Anime film', 'Cozy', 'A quiet countryside adventure for an evening when nothing needs to explode.', '/movie/8392-moi-sosed-totoro'],
 ['The Office', 'Series', 'Cozy', 'Cringe comedy and familiar faces when you only have time for an episode.', '/series/2316-ofis'],
 ['Slow Horses', 'Series', 'Tense', 'A spy thriller with sharp dialogue and more shabby offices than glossy gadgets.', '/series/95480-medlennye-loshadi'],
 ['The Dark Knight', 'Film', 'Tense', 'A crime thriller in a superhero costume, with the stakes rising scene by scene.', '/movie/155-temnyi-rytsar'],
 ['Attack on Titan', 'Anime series', 'Tense', 'A high-pressure survival story that keeps revising what you think you know.', '/series/1429-ataka-titanov'],
 ['Interstellar', 'Film', 'Transportive', 'An expansive science-fiction adventure with a very personal story at its center.', '/movie/157336-interstellar'],
 ['Frieren: Beyond Journey’s End', 'Anime series', 'Transportive', 'A fantasy road trip about what happens after the heroes have already won.', '/series/209867-friren-provozhayushchaya-v-poslednii-put'],
 ['Spirited Away', 'Anime film', 'Transportive', 'A vivid, strange bathhouse fantasy that rewards getting lost in its details.', '/movie/129-unesennye-prizrakami'],
];
export const filterPicks = (items, mood = '', format = '') => items.filter(([, kind, feeling]) => (!mood || feeling === mood) && (!format || (format === 'Anime' ? kind.startsWith('Anime ') : kind === format)));
export const randomPick = (items, random = Math.random) => items.length ? items[Math.floor(random() * items.length)] : undefined;
