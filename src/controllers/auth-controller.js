import bcrypt from "bcrypt";
import crypto from "node:crypto";

import * as userModel from "../models/user-model.js";
import * as sessionModel from "../models/session-model.js";
import { hashToken } from "../security/auth.js";
import { sendJson, HttpError } from "../utils/http.js";

const SALT_ROUNDS = 10;
const SESSION_DURATION_DAYS = 7;

export async function register(req, res) {
    const { name, email, password } = req.body ?? {};

    if (typeof name !== "string" || !name.trim()) {
        throw new HttpError(400, "Name is required");
    }

    if (typeof email !== "string" || !email.includes("@")) {
        throw new HttpError(400, "A valid email is required");
    }

    if (typeof password !== "string" || password.length < 8) {
        throw new HttpError(400, "Password must have at least 8 characters");
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await userModel.findByEmail(normalizedEmail);

    if (existingUser) {
        throw new HttpError(409, "Email is already registered");
    }

   
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await userModel.create({
        name: name.trim(),
        email: normalizedEmail,
        passwordHash
    });

    sendJson(res, 201, user);
}

export async function login(req, res) {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
        throw new HttpError(400, "Email and password are required");
    }

    const user = await userModel.findByEmail(email.trim().toLowerCase());

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        throw new HttpError(401, "Invalid email or password");
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + SESSION_DURATION_DAYS * 24 * 60 * 60 * 1000);

    await sessionModel.create(user.id, hashToken(token), expiresAt);

    sendJson(res, 200, {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
}