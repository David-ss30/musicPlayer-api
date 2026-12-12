import fs from "node:fs";
import path from "node:path";

import * as songModel from "../models/song-model.js";
import * as artistModel from "../models/artist-model.js";
import { sendJson, HttpError, parseId } from "../utils/http.js";

export async function getSongs(req, res, url) {
    const artist = url.searchParams.get("artist");

    if (artist !== null && (!Number.isInteger(Number(artist)) || Number(artist) <= 0)) {
        throw new HttpError(400, "Invalid artist filter");
    }

    const songs = await songModel.findAll(artist === null ? undefined : Number(artist));

    sendJson(res, 200, songs);
}

export async function getSongsWithArtist(req, res) {
    const songs = await songModel.findAllWithArtist();

    sendJson(res, 200, songs);
}

export async function getSongById(req, res) {
    const id = parseId(req.params.id);
    const song = await songModel.findById(id);

    if (!song) {
        throw new HttpError(404, "Song not found");
    }

    sendJson(res, 200, song);
}

export async function streamSong(req, res) {
    const id = parseId(req.params.id);
    const song = await songModel.findById(id);

    if (!song) {
        throw new HttpError(404, "Song not found");
    }

    const storagePath = path.join(process.cwd(), "storage");
    const filePath = path.join(process.cwd(), song.filePath);

    if (!filePath.startsWith(storagePath) || !fs.existsSync(filePath)) {
        throw new HttpError(404, "Audio file not found");
    }

    res.writeHead(200, { "Content-Type": "audio/mpeg" });

    fs.createReadStream(filePath)
        .on("error", () => res.destroy())
        .pipe(res);
}

export async function createSong(req, res) {
    await validateSong(req.body);

    const song = await songModel.create(getSongData(req.body));

    sendJson(res, 201, song);
}

export async function updateSong(req, res) {
    const id = parseId(req.params.id);
    const existing = await songModel.findById(id);

    if (!existing) {
        throw new HttpError(404, "Song not found");
    }

    await validateSong(req.body);

    const song = await songModel.update(id, getSongData(req.body));

    sendJson(res, 200, song);
}

export async function deleteSong(req, res) {
    const id = parseId(req.params.id);
    const deleted = await songModel.remove(id);

    if (!deleted) {
        throw new HttpError(404, "Song not found");
    }

    sendJson(res, 200, { message: "Song deleted" });
}

function getSongData(body) {
    return {
        title: body.title.trim(),
        releaseYear: body.releaseYear,
        durationSeconds: body.durationSeconds,
        filePath: body.filePath,
        artistId: body.artistId
    };
}

async function validateSong(song) {
    if (!song || typeof song !== "object" || Array.isArray(song)) {
        throw new HttpError(400, "Invalid song data");
    }

    const { title, releaseYear, durationSeconds, filePath, artistId } = song;

    if (typeof title !== "string" || !title.trim()) {
        throw new HttpError(400, "Title is required");
    }

    if (title.trim().length > 50) {
        throw new HttpError(400, "Title must have at most 50 characters");
    }

    if (!Number.isInteger(releaseYear) || releaseYear < 1900) {
        throw new HttpError(400, "releaseYear must be a valid year");
    }

    if (!Number.isInteger(durationSeconds) || durationSeconds <= 0) {
        throw new HttpError(400, "durationSeconds must be a positive integer");
    }

    if (typeof filePath !== "string" || !filePath.startsWith("storage/")) {
        throw new HttpError(400, "filePath must start with storage/");
    }

    if (!Number.isInteger(artistId) || artistId <= 0) {
        throw new HttpError(400, "artistId must be a positive integer");
    }

    const artist = await artistModel.findById(artistId);

    if (!artist) {
        throw new HttpError(400, "Artist not found");
    }
}