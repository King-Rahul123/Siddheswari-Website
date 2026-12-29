import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { readInventory, saveInventory } from "../data/products";
import { DEMO_CART_KEY, isDemoSignedIn } from "../utils/demoSession";

export default function Store() {
    const navigate = useNavigate();
    const [inventory, setInventory] = useState(readInventory);
    const [cart, setCart] = useState(() => {
        const savedCart = sessionStorage.getItem(DEMO_CART_KEY);
        return savedCart ? JSON.parse(savedCart) : {};
    });
    const [search, setSearch] = useState("");
    const [company, setCompany] = useState("all");
    const [cartOpen, setCartOpen] = useState(false);
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [orderReference, setOrderReference] = useState("");
    const [stockError, setStockError] = useState("");

    useEffect(() => {
        const refreshInventory = () => setInventory(readInventory());
        window.addEventListener("siddheswari:inventory-updated", refreshInventory);
        window.addEventListener("storage", refreshInventory);
        return () => {
            window.removeEventListener("siddheswari:inventory-updated", refreshInventory);
            window.removeEventListener("storage", refreshInventory);
        };
    }, []);

    useEffect(() => {
        if (!cartOpen) return undefined;
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setCartOpen(false);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [cartOpen]);

    const companies = useMemo(
        () => ["all", ...new Set(inventory.map((product) => product.company))],
        [inventory],
    );
    const visibleProducts = useMemo(() => inventory.filter((product) => (
        product.stock > 0
        && (company === "all" || product.company === company)
        && `${product.name} ${product.company}`.toLowerCase().includes(search.trim().toLowerCase())
    )), [company, inventory, search]);
    const cartItems = inventory.filter((product) => cart[product.id] > 0);
    const cartCount = cartItems.reduce((total, product) => total + cart[product.id], 0);
    const cartTotal = cartItems.reduce((total, product) => total + product.mrp * cart[product.id], 0);

    const updateQuantity = (product, quantity) => {
        const nextQuantity = Math.max(0, Math.min(product.stock, quantity));
        setCart((currentCart) => {
            const nextCart = { ...currentCart };
            if (nextQuantity === 0) delete nextCart[product.id];
            else nextCart[product.id] = nextQuantity;
            return nextCart;
        });
    };

    const beginCheckout = () => {
        if (!isDemoSignedIn()) {
            sessionStorage.setItem(DEMO_CART_KEY, JSON.stringify(cart));
            navigate("/login", { state: { from: "/products" } });
            return;
        }
        setCheckoutOpen(true);
    };

    const placeDemoOrder = (event) => {
        event.preventDefault();
        const latestInventory = readInventory();
        const unavailableProduct = latestInventory.find((product) => (cart[product.id] || 0) > product.stock);
        if (unavailableProduct) {
            setInventory(latestInventory);
            setStockError(`${unavailableProduct.name} now has only ${unavailableProduct.stock} available.`);
            return;
        }

        const reference = `SD-${Date.now().toString().slice(-6)}`;
        const updatedInventory = latestInventory.map((product) => ({
            ...product,
            stock: product.stock - (cart[product.id] || 0),
        }));
        saveInventory(updatedInventory);
        setInventory(updatedInventory);
        setCart({});
        setStockError("");
        sessionStorage.removeItem(DEMO_CART_KEY);
        setCheckoutOpen(false);
        setOrderReference(reference);
    };

    return (
        <main className="min-h-screen bg-[#f6f8f7] pb-16">
            <section className="bg-[radial-gradient(circle_at_85%_10%,rgba(45,212,191,.2),transparent_25rem),linear-gradient(135deg,#082f2b,#115e59)] text-white">
                <div className="mx-auto max-w-7xl px-5 py-12 md:py-16 lg:px-8">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Siddheswari online store</p>
                    <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">Products for your practice</h1>
                            <p className="mt-3 max-w-2xl leading-7 text-teal-50/80">Browse available products and build an order request. This UI preview shares sample stock in this browser only.</p>
                        </div>
                        <a href="#product-list" className="rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-teal-950 hover:bg-amber-200">Browse products <i className="fas fa-arrow-down ml-2"></i></a>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3 text-sm">
                        <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2"><i className="fas fa-boxes-stacked mr-2 text-amber-300"></i>{inventory.length} products</span>
                        <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2"><i className="fas fa-truck-fast mr-2 text-amber-300"></i>Order request preview</span>
                    </div>
                </div>
            </section>

            <div className={`mx-auto max-w-7xl py-8 pl-5 pr-5 lg:pl-8 ${cartOpen ? "lg:pr-[410px]" : "lg:pr-8"}`}>
                {orderReference && (
                    <div role="status" className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                        <p><i className="fas fa-circle-check mr-2"></i>Demo order request <strong>{orderReference}</strong> created. This preview does not send the order to the store.</p>
                        <button onClick={() => setOrderReference("")} className="rounded-lg px-3 py-1.5 text-sm font-semibold hover:bg-emerald-100" aria-label="Dismiss confirmation">Dismiss</button>
                    </div>
                )}
                {stockError && (
                    <div role="alert" className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900">
                        <i className="fas fa-triangle-exclamation mr-2"></i>{stockError} Please review your order quantities.
                    </div>
                )}

                <section id="product-list" className="scroll-mt-24">
                        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
                            <label className="relative flex-1">
                                <span className="sr-only">Search products</span>
                                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search product or company" className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-500 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/10" />
                            </label>
                            <label>
                                <span className="sr-only">Filter by company</span>
                                <select value={company} onChange={(event) => setCompany(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm outline-none focus:border-teal-700 sm:w-52">
                                    {companies.map((item) => <option key={item} value={item}>{item === "all" ? "All companies" : item}</option>)}
                                </select>
                            </label>
                        </div>

                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-slate-900">Available products</h2>
                            <span className="text-sm text-slate-500">{visibleProducts.length} shown</span>
                        </div>
                        {visibleProducts.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                                <i className="fas fa-magnifying-glass mb-3 text-2xl text-slate-300"></i>
                                <p className="font-semibold text-slate-700">No available products found</p>
                                <p className="mt-1 text-sm text-slate-500">Try another search or company filter.</p>
                            </div>
                        ) : (
                            <div className={`grid gap-4 ${cartOpen ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"}`}>
                                {visibleProducts.map((product) => {
                                    const quantity = cart[product.id] || 0;
                                    return (
                                        <article key={product.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="grid h-12 w-12 place-items-center rounded-xl bg-teal-50 text-lg text-teal-800"><i className="fas fa-pills"></i></div>
                                                <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${product.stock <= 20 ? "bg-amber-50 text-amber-800" : "bg-emerald-50 text-emerald-800"}`}>
                                                    {product.stock <= 20 ? "Limited stock" : "In stock"}
                                                </span>
                                            </div>
                                            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-teal-700">{product.company}</p>
                                            <h3 className="mt-1 min-h-12 text-lg font-bold leading-6 text-slate-900">{product.name}</h3>
                                            <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
                                                <div>
                                                    <p className="text-xs text-slate-500">MRP</p>
                                                    <p className="text-xl font-bold text-slate-900">₹{product.mrp.toFixed(2)}</p>
                                                </div>
                                                <p className="text-xs text-slate-500">{product.stock} units available</p>
                                            </div>
                                            {quantity === 0 ? (
                                                <button onClick={() => updateQuantity(product, 1)} className="mt-4 w-full rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-900">
                                                    <i className="fas fa-cart-plus mr-2"></i>Add to order
                                                </button>
                                            ) : (
                                                <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 p-1.5">
                                                    <button onClick={() => updateQuantity(product, quantity - 1)} aria-label={`Remove one ${product.name}`} className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"><i className="fas fa-minus"></i></button>
                                                    <span className="text-sm font-bold text-slate-800">{quantity} in order</span>
                                                    <button onClick={() => updateQuantity(product, quantity + 1)} disabled={quantity >= product.stock} aria-label={`Add one ${product.name}`} className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"><i className="fas fa-plus"></i></button>
                                                </div>
                                            )}
                                        </article>
                                    );
                                })}
                            </div>
                        )}
                </section>
            </div>

            {!cartOpen && (
                <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    aria-label={`Open your order, ${cartCount} items`}
                    title="Open your order"
                    className="fixed bottom-6 right-6 z-40 grid h-16 w-16 place-items-center rounded-full bg-teal-800 text-white shadow-[0_12px_35px_rgba(8,47,43,.35)] hover:scale-105 hover:bg-teal-900 focus-visible:outline-white"
                >
                    <i className="fas fa-cart-shopping text-xl"></i>
                    <span className="absolute -right-1 -top-1 grid h-7 min-w-7 place-items-center rounded-full border-2 border-white bg-amber-300 px-1 text-xs font-extrabold text-teal-950">{cartCount}</span>
                </button>
            )}

            {cartOpen && (
                <>
                    <div className="fixed inset-0 z-40 bg-slate-950/35 md:hidden" onClick={() => setCartOpen(false)} aria-hidden="true"></div>
                    <aside aria-label="Your order" className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[390px] flex-col border-l border-slate-200 bg-white shadow-2xl">
                        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">Your order</h2>
                                <p className="mt-0.5 text-xs text-slate-500">{cartCount} {cartCount === 1 ? "item" : "items"}</p>
                            </div>
                            <button type="button" onClick={() => setCartOpen(false)} aria-label="Close your order" className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200">
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        {cartItems.length === 0 ? (
                            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                                <i className="fas fa-basket-shopping text-4xl text-slate-300"></i>
                                <p className="mt-4 font-semibold text-slate-700">Your order is empty</p>
                                <p className="mt-1 text-sm text-slate-500">Add products to start an order.</p>
                                <button type="button" onClick={() => setCartOpen(false)} className="mt-5 rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-900">Continue shopping</button>
                            </div>
                        ) : (
                            <>
                                <ul className="flex-1 space-y-4 overflow-y-auto p-5">
                                    {cartItems.map((product) => (
                                        <li key={product.id} className="rounded-xl border border-slate-100 p-3">
                                            <div className="flex justify-between gap-3">
                                                <div>
                                                    <p className="font-semibold text-slate-800">{product.name}</p>
                                                    <p className="mt-1 text-xs text-slate-500">₹{product.mrp.toFixed(2)} each</p>
                                                </div>
                                                <p className="font-bold text-slate-800">₹{(cart[product.id] * product.mrp).toFixed(2)}</p>
                                            </div>
                                            <div className="mt-3 flex items-center gap-3">
                                                <button type="button" onClick={() => updateQuantity(product, cart[product.id] - 1)} aria-label={`Remove one ${product.name}`} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"><i className="fas fa-minus text-xs"></i></button>
                                                <span className="min-w-6 text-center text-sm font-bold text-slate-800">{cart[product.id]}</span>
                                                <button type="button" onClick={() => updateQuantity(product, cart[product.id] + 1)} aria-label={`Add one ${product.name}`} disabled={cart[product.id] >= product.stock} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"><i className="fas fa-plus text-xs"></i></button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                <div className="border-t border-slate-100 bg-white p-5">
                                    <div className="flex justify-between font-bold text-slate-900">
                                        <span>Estimated total</span><span>₹{cartTotal.toFixed(2)}</span>
                                    </div>
                                    <p className="mt-2 text-xs leading-5 text-slate-500">Final availability and pricing would be confirmed by the store.</p>
                                    <button type="button" onClick={beginCheckout} className="mt-4 w-full rounded-xl bg-amber-300 px-4 py-3 text-sm font-bold text-teal-950 hover:bg-amber-200">
                                        {isDemoSignedIn() ? "Continue to order" : "Sign in to place order"} <i className="fas fa-arrow-right ml-2"></i>
                                    </button>
                                </div>
                            </>
                        )}
                    </aside>
                </>
            )}

            {checkoutOpen && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
                    <form onSubmit={placeDemoOrder} className="my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl md:p-8">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">Order details</p>
                                <h2 className="mt-2 text-2xl font-bold text-slate-900">Where should we contact you?</h2>
                            </div>
                            <button type="button" onClick={() => setCheckoutOpen(false)} aria-label="Close order details" className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200"><i className="fas fa-times"></i></button>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-slate-500">Submitting creates a demo confirmation only; it does not transmit an order to the store.</p>
                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">Shop name<input required name="shopName" autoComplete="organization" className="rounded-xl border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/10" /></label>
                            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">Contact number<input required name="phone" type="tel" autoComplete="tel" className="rounded-xl border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/10" /></label>
                            <label className="grid gap-1.5 text-sm font-semibold text-slate-700 sm:col-span-2">Delivery address<textarea required name="address" rows="3" autoComplete="street-address" className="resize-y rounded-xl border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/10"></textarea></label>
                        </div>
                        <div className="mt-6 flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                            <button type="button" onClick={() => setCheckoutOpen(false)} className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">Back to products</button>
                            <button type="submit" className="rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white hover:bg-teal-900">Submit demo order · ₹{cartTotal.toFixed(2)}</button>
                        </div>
                    </form>
                </div>
            )}
        </main>
    );
}
