import {
    getSongs,
    getSongsWithArtist,
    getSongById,
    streamSong,
    createSong,
    updateSong,
    deleteSong
} from "../controllers/song-controller.js";

export const songRoutes = [
    {
        method: "GET",
        path: "/songs",
        handler: getSongs
    },
    {
        method: "GET",
        path: "/songs/details",
        handler: getSongsWithArtist
    },
    {
        method: "GET",
        path: "/songs/:id",
        handler: getSongById
    },
    {
        method: "GET",
        path: "/songs/:id/stream",
        handler: streamSong
    },
    {
        method: "POST",
        path: "/songs",
        handler: createSong,
        adminOnly: true
    },
    {
        method: "PUT",
        path: "/songs/:id",
        handler: updateSong,
        adminOnly: true
    },
    {
        method: "DELETE",
        path: "/songs/:id",
        handler: deleteSong,
        adminOnly: true
    }
];