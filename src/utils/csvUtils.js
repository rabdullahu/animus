/**
 * Utility functions for converting between Anime objects and CSV strings.
 */

const HEADERS = [
    'id',
    'title',
    'englishTitle',
    'coverImage',
    'status',
    'score',
    'episodesWatched',
    'totalEpisodes',
    'description',
    'startDate',
    'endDate',
    'genres',
    'rewatchCount',
    'isFavorite',
    'dateAdded'
];

/**
 * Converts an array of anime objects to a CSV string.
 */
export const animeListToCSV = (animeList) => {
    if (!animeList || animeList.length === 0) return '';

    const rows = animeList.map(anime => {
        return HEADERS.map(header => {
            let value = anime[header];

            // Handle special cases
            if (header === 'genres' && Array.isArray(value)) {
                value = value.join(';');
            }

            if (value === null || value === undefined) {
                value = '';
            }

            // Escape quotes and wrap in quotes if contains comma, newline or quotes
            const stringValue = String(value);
            if (stringValue.includes(',') || stringValue.includes('\n') || stringValue.includes('"')) {
                return `"${stringValue.replace(/"/g, '""')}"`;
            }
            return stringValue;
        }).join(',');
    });

    return [HEADERS.join(','), ...rows].join('\n');
};

/**
 * Converts a CSV string to an array of anime objects.
 */
export const csvToAnimeList = (csvString) => {
    if (!csvString) return [];

    const lines = csvString.trim().split('\n');
    if (lines.length < 2) return [];

    const headers = lines[0].split(',').map(h => h.trim());
    const dataLines = lines.slice(1);

    return dataLines.map(line => {
        // Simple CSV parser that handles quoted values
        const values = [];
        let current = '';
        let inQuotes = false;

        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            if (char === '"') {
                if (inQuotes && line[i + 1] === '"') {
                    current += '"';
                    i++;
                } else {
                    inQuotes = !inQuotes;
                }
            } else if (char === ',' && !inQuotes) {
                values.push(current);
                current = '';
            } else {
                current += char;
            }
        }
        values.push(current);

        const anime = {};
        headers.forEach((header, index) => {
            let value = values[index];

            // Type conversion
            if (['score', 'episodesWatched', 'totalEpisodes', 'rewatchCount'].includes(header)) {
                value = value === '' ? 0 : parseFloat(value);
            } else if (header === 'isFavorite') {
                value = value.toLowerCase() === 'true';
            } else if (header === 'genres') {
                value = value ? value.split(';') : [];
            }

            anime[header] = value;
        });

        // Ensure ID and dateAdded exist
        if (!anime.id) anime.id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
        if (!anime.dateAdded) anime.dateAdded = new Date().toISOString();

        return anime;
    });
};
