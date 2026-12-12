import db from "../config/db.js";

const songColumns = `
    id,
    title,
    release_year AS releaseYear,
    duration_seconds AS durationSeconds,
    file_path AS filePath,
    artist_id AS artistId
`;

export async function findAll(artistId) {
    if (artistId) {
        const [songs] = await db.execute(
            `SELECT ${songColumns} FROM songs WHERE artist_id = ? ORDER BY id ASC`,
            [artistId]
        );

        return songs;
    }

    const [songs] = await db.execute(
        `SELECT ${songColumns} FROM songs ORDER BY id ASC`
    );

    return songs;
}

export async function findById(id) {
    const [songs] = await db.execute(
        `SELECT ${songColumns} FROM songs WHERE id = ?`,
        [id]
    );

    return songs[0] || null;
}

export async function create(song) {
    const { title, releaseYear, durationSeconds, filePath, artistId } = song;

    const [result] = await db.execute(
        `INSERT INTO songs
        (title, release_year, duration_seconds, file_path, artist_id)
        VALUES (?, ?, ?, ?, ?)`,
        [title, releaseYear, durationSeconds, filePath, artistId]
    );

    return findById(result.insertId);
}

export async function update(id, song) {
    const { title, releaseYear, durationSeconds, filePath, artistId } = song;

    await db.execute(
        `UPDATE songs
        SET
            title = ?,
            release_year = ?,
            duration_seconds = ?,
            file_path = ?,
            artist_id = ?
        WHERE id = ?`,
        [title, releaseYear, durationSeconds, filePath, artistId, id]
    );

    return findById(id);
}

export async function remove(id) {
    const [result] = await db.execute(
        "DELETE FROM songs WHERE id = ?",
        [id]
    );

    return result.affectedRows > 0;
}

export async function findAllWithArtist() {
    const [songs] = await db.execute(
        `SELECT
            s.id,
            s.title,
            s.release_year AS releaseYear,
            s.duration_seconds AS durationSeconds,
            a.name AS artist
        FROM songs s
        INNER JOIN artists a
            ON s.artist_id = a.id
        ORDER BY s.id ASC`
    );

    return songs;
}