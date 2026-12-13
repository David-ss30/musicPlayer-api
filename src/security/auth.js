import crypto from "node:crypto";

import * as sessionModel from "../models/session-model.js";
import { HttpError } from "../utils/http.js";

export function hashToken(token) {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
}

export async function authenticate(req) {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
        throw new HttpError(401, "Authentication required");
    }

    const token = authorization.slice(7).trim();
    const session = await sessionModel.findActiveByTokenHash(hashToken(token));

    if (!session) {
        throw new HttpError(401, "Invalid or expired session");
    }

    req.user = {
        id: session.user_id,
        name: session.name,
        email: session.email,
        role: session.role
    };

    return req.user;
}

export function requireAdmin(req) {
    if (req.user.role !== "admin") {
        throw new HttpError(403, "Admin permission required");
    }
}