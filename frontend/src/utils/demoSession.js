export const DEMO_SESSION_KEY = "siddheswari:demo-session";
export const DEMO_CART_KEY = "siddheswari:demo-cart";

export function isDemoSignedIn() {
    return sessionStorage.getItem(DEMO_SESSION_KEY) === "signed-in";
}
