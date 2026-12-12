import {
    getArtists,
    getArtistById,
    createArtist,
    updateArtist,
    deleteArtist
} from "../controllers/artist-controller.js";

export const artistRoutes = [
    {
        method: "GET",
        path: "/artists",
        handler: getArtists
    },
    {
        method: "GET",
        path: "/artists/:id",
        handler: getArtistById
    },
    {
        method: "POST",
        path: "/artists",
        handler: createArtist,
        adminOnly: true
    },
    {
        method: "PUT",
        path: "/artists/:id",
        handler: updateArtist,
        adminOnly: true
    },
    {
        method: "DELETE",
        path: "/artists/:id",
        handler: deleteArtist,
        adminOnly: true
    }
];