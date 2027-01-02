export const DELIVERY_ROUTES_STORAGE_KEY = "siddheswari:delivery-routes";

export function readDeliveryRoutes() {
    const storedRoutes = localStorage.getItem(DELIVERY_ROUTES_STORAGE_KEY);
    if (storedRoutes === null) return [];

    const routes = JSON.parse(storedRoutes);
    if (!Array.isArray(routes) || routes.some((route) => typeof route !== "string")) {
        throw new Error("Saved delivery routes must be a list of route names.");
    }

    return routes;
}

export function addDeliveryRoute(routeName) {
    const route = routeName.trim();
    if (!route) {
        throw new Error("A delivery route name is required.");
    }

    const routes = readDeliveryRoutes();
    const existingRoute = routes.find(
        (savedRoute) => savedRoute.toLowerCase() === route.toLowerCase()
    );

    if (existingRoute) {
        return { routes, route: existingRoute, added: false };
    }

    const updatedRoutes = [...routes, route];
    localStorage.setItem(
        DELIVERY_ROUTES_STORAGE_KEY,
        JSON.stringify(updatedRoutes)
    );

    return { routes: updatedRoutes, route, added: true };
}
