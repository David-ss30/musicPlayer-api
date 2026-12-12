import db from "../config/db.js";

export async function findAll() {
    const [artists] = await db.execute(
        "SELECT id, name, country FROM artists ORDER BY id ASC"
    );

    return artists;
}

export async function findById(id) {
    const [artists] = await db.execute(
        "SELECT id, name, country FROM artists WHERE id = ?",
        [id]
    );

    return artists[0] || null;
}

export async function create(artist) {
    const { name, country } = artist;

    const [result] = await db.execute(
        "INSERT INTO artists (name, country) VALUES (?, ?)",
        [name, country]
    );

    return findById(result.insertId);
}

export async function update(id, artist) {
    const { name, country } = artist;

    await db.execute(
        "UPDATE artists SET name = ?, country = ? WHERE id = ?",
        [name, country, id]
    );

    return findById(id);
}

export async function remove(id) {
    const [result] = await db.execute(
        "DELETE FROM artists WHERE id = ?",
        [id]
    );

    return result.affectedRows > 0;
}