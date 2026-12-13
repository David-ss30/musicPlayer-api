import db from "../config/db.js";

export async function create(userId, tokenHash, expiresAt) {
    const [result] = await db.execute(
        "INSERT INTO sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)",
        [userId, tokenHash, expiresAt]
    );

    return result.insertId;
}

export async function findActiveByTokenHash(tokenHash) {
    const [sessions] = await db.execute(
        `SELECT
            s.user_id,
            u.name,
            u.email,
            u.role
        FROM sessions s
        INNER JOIN users u
            ON s.user_id = u.id
        WHERE s.token_hash = ?
            AND s.expires_at > NOW()`,
        [tokenHash]
    );

    return sessions[0] || null;
}