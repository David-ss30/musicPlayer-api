import * as artistModel from "../models/artist-model.js";
import { sendJson, HttpError, parseId } from "../utils/http.js";

export async function getArtists(req, res) {
    const artists = await artistModel.findAll();

    sendJson(res, 200, artists);
}

export async function getArtistById(req, res) {
    const id = parseId(req.params.id);
    const artist = await artistModel.findById(id);

    if (!artist) {
        throw new HttpError(404, "Artist not found");
    }

    sendJson(res, 200, artist);
}

export async function createArtist(req, res) {
    validateArtist(req.body);

    const artist = await artistModel.create({
        name: req.body.name.trim(),
        country: req.body.country.trim()
    });

    sendJson(res, 201, artist);
}

export async function updateArtist(req, res) {
    const id = parseId(req.params.id);
    const existing = await artistModel.findById(id);

    if (!existing) {
        throw new HttpError(404, "Artist not found");
    }

    validateArtist(req.body);

    const artist = await artistModel.update(id, {
        name: req.body.name.trim(),
        country: req.body.country.trim()
    });

    sendJson(res, 200, artist);
}

export async function deleteArtist(req, res) {
    const id = parseId(req.params.id);

    let deleted;

    try {
        deleted = await artistModel.remove(id);
    } catch (error) {
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            throw new HttpError(409, "Artist has songs and cannot be deleted");
        }

        throw error;
    }

    if (!deleted) {
        throw new HttpError(404, "Artist not found");
    }

    sendJson(res, 200, { message: "Artist deleted" });
}

function validateArtist(artist) {
    if (!artist || typeof artist !== "object" || Array.isArray(artist)) {
        throw new HttpError(400, "Invalid artist data");
    }

    const { name, country } = artist;

    if (typeof name !== "string" || !name.trim()) {
        throw new HttpError(400, "Name is required");
    }

    if (name.trim().length > 50) {
        throw new HttpError(400, "Name must have at most 50 characters");
    }

    if (typeof country !== "string" || !country.trim()) {
        throw new HttpError(400, "Country is required");
    }

    if (country.trim().length > 100) {
        throw new HttpError(400, "Country must have at most 100 characters");
    }
}