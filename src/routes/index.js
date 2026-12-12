import { sendJson, readJsonBody } from "../utils/http.js";
import { artistRoutes } from "./artist-routes.js";
import { songRoutes } from "./song-routes.js";
import { authRoutes } from "./auth-routes.js";
import { authenticate, requireAdmin } from "../security/auth.js";

const routes = [
    {
        method: "GET",
        path: "/",
        handler: async (req, res) => {
            sendJson(res, 200, { message: "Welcome to Music Player API!" });
        }
    },

    ...artistRoutes,
    ...songRoutes,
    ...authRoutes
];

function matchPath(routePath, requestPath) {
    const routeParts = routePath.split("/").filter(Boolean);
    const requestParts = requestPath.split("/").filter(Boolean);

    if (routeParts.length !== requestParts.length) {
        return null;
    }

    const params = {};

    for (let i = 0; i < routeParts.length; i++) {
        const routePart = routeParts[i];
        const requestPart = requestParts[i];

        if (routePart.startsWith(":")) {
            params[routePart.slice(1)] = requestPart;
        } else if (routePart !== requestPart) {
            return null;
        }
    }

    return params;
}

export async function handleRoutes(req, res) {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const requestPath = url.pathname;

    const matchingRoutes = routes
        .map((route) => ({
            route,
            params: matchPath(route.path, requestPath)
        }))
        .filter((item) => item.params !== null);

    if (matchingRoutes.length === 0) {
        sendJson(res, 404, { error: "Route not found" });
        return;
    }

    const matchedRoute = matchingRoutes.find(
        (item) => item.route.method === req.method
    );

    if (!matchedRoute) {
        const allowedMethods = [
            ...new Set(matchingRoutes.map((item) => item.route.method))
        ];

        sendJson(res, 405, { error: "Method not allowed" }, {
            Allow: allowedMethods.join(", ")
        });
        return;
    }

    req.params = matchedRoute.params;

    if (matchedRoute.route.adminOnly) {
        await authenticate(req);
        requireAdmin(req);
    }

    if (["POST", "PUT"].includes(req.method)) {
        req.body = await readJsonBody(req);
    }

    await matchedRoute.route.handler(req, res, url);
}