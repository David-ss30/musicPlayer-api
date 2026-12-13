import db from "../config/db.js";

export async function findByEmail(email) {
    const [users] = await db.execute(
        "SELECT id, name, email, password_hash, role FROM users WHERE email = ?",
        [email]
    );

    return users[0] || null;
}

export async function findById(id) {
    const [users] = await db.execute(
        "SELECT id, name, email, role FROM users WHERE id = ?",
        [id]
    );

    return users[0] || null;
}

export async function create(user) {
    const { name, email, passwordHash } = user;

    const [result] = await db.execute(
        "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
        [name, email, passwordHash, "user"]
    );

    return findById(result.insertId);
}