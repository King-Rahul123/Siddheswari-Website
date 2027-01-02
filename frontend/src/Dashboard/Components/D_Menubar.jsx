
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    DEMO_CART_KEY,
    DEMO_SESSION_KEY,
} from "../../utils/demoSession";

/* =========================================
   SIDEBAR MENU CONFIGURATION
========================================= */

const menuItems = [
    {
        label: "Dashboard",
        icon: "fas fa-home",
        path: "/dashboard",
    },
    {
        id: "master",
        label: "Master",
        icon: "fas fa-database",
        children: [
            {
                label: "Ledger",
                icon: "fas fa-book",
                path: "/dashboard/ledger",
            },
            {
                label: "Product",
                icon: "fas fa-box",
                path: "/dashboard/products",
            },
            {
                label: "Company",
                icon: "fas fa-building",
                path: "/dashboard/companies",
            },
        ],
    },
    {
        id: "transaction",
        label: "Transaction",
        icon: "fas fa-exchange-alt",
        children: [
            {
                label: "Sale",
                icon: "fas fa-file-invoice",
                path: "/dashboard/sale",
            },
            {
                label: "Purchase",
                icon: "fas fa-shopping-cart",
                path: "/dashboard/purchase-sale?tab=purchase",
            },
            {
                label: "Receipt",
                icon: "fas fa-receipt",
                path: "/dashboard/payment",
            },
        ],
    },
    {
        id: "accounts",
        label: "Accounts",
        icon: "fas fa-wallet",
        children: [
            {
                label: "Cash Book",
                icon: "fas fa-money-bill-wave",
            },
            {
                label: "GST",
                icon: "fas fa-percent",
            },
            {
                label: "UPI Entry",
                icon: "fas fa-mobile-alt",
            },
            {
                label: "Cheque Entry",
                icon: "fas fa-money-check",
            },
            {
                label: "Expenses",
                icon: "fas fa-file-invoice-dollar",
            },
        ],
    },
    {
        label: "Staff Management",
        icon: "fas fa-user-tie",
        path: "/dashboard/staff",
    },
    {
        label: "Reports & Analytics",
        icon: "fas fa-chart-bar",
        path: "/dashboard/analytics",
    },
    {
        label: "Settings",
        icon: "fas fa-cog",
        path: "/dashboard/profile",
    },
];

/* =========================================
   COMMON STYLES
========================================= */

const linkBase =
    "flex items-center gap-3 w-full px-3 py-3 rounded-lg text-sm transition-all duration-200";

const activeStyle =
    "bg-teal-600 text-white font-semibold shadow-md";

const inactiveStyle =
    "text-slate-300 hover:bg-white/10 hover:text-white";

const childBase =
    "flex items-center gap-3 px-3 py-2.5 rounded-md text-[13px] transition-all duration-200";

/* =========================================
   MAIN COMPONENT
========================================= */

export default function D_Menubar({
    mobileMenubarOpen,
    setMobileMenubarOpen,
}) {
    const location = useLocation();
    const navigate = useNavigate();

    const [menuOverride, setMenuOverride] = useState(null);

    /* ---------- ACTIVE ROUTE ---------- */

    const isActivePath = (path) => {
        if (!path) return false;

        const [pathname, search] = path.split("?");

        if (
            pathname === "/dashboard/ledger" &&
            location.pathname.startsWith("/dashboard/ledger/")
        ) {
            return search === "tab=party";
        }

        if (location.pathname !== pathname) {
            return false;
        }

        if (!search) return true;

        const targetTab = new URLSearchParams(search).get("tab");

        let currentTab = new URLSearchParams(
            location.search
        ).get("tab");

        if (!currentTab) {
            const defaultTabs = {
                "/dashboard/registerbook": "shop",
                "/dashboard/purchase-sale": "purchase",
                "/dashboard/ledger": "party",
            };

            currentTab = defaultTabs[pathname];
        }

        return targetTab === currentTab;
    };

    /* ---------- AUTOMATIC MENU EXPANSION ---------- */

    const activeParent = menuItems.find((menu) =>
        menu.children?.some((child) =>
            isActivePath(child.path)
        )
    )?.id;

    const routeKey = location.pathname + location.search;

    const openMenu =
        menuOverride?.route === routeKey
            ? menuOverride.id
            : activeParent || null;

    const toggleMenu = (id) => {
        setMenuOverride({
            route: routeKey,
            id: openMenu === id ? null : id,
        });
    };

    /* ---------- CLOSE MOBILE MENU ---------- */

    useEffect(() => {
        setMobileMenubarOpen(false);
    }, [
        location.pathname,
        location.search,
        setMobileMenubarOpen,
    ]);

    useEffect(() => {
        if (!mobileMenubarOpen) return;

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setMobileMenubarOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, [mobileMenubarOpen, setMobileMenubarOpen]);

    /* ---------- LOGOUT ---------- */

    const handleLogout = () => {
        sessionStorage.removeItem(DEMO_SESSION_KEY);
        sessionStorage.removeItem(DEMO_CART_KEY);

        setMobileMenubarOpen(false);
        navigate("/login");
    };

    /* =========================================
       SHARED SIDEBAR CONTENT
    ========================================= */

    const renderSidebar = (isMobile = false) => (
        <>
            {/* BRAND HEADER */}

            <div className="px-5 py-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center text-white shadow-lg">
                        {/* <i className="fas fa-clinic-medical text-lg"></i> */}
                        <img src="/assets/Maa Kali.png" alt="" />
                    </div>

                    <div className="min-w-0 flex-1">
                        <h2 className="text-sm font-bold text-white">
                            Siddheswari
                        </h2>

                        <p className="text-[11px] text-slate-400">
                            Distributor Management
                        </p>
                    </div>

                    {isMobile && (
                        <button
                            type="button"
                            aria-label="Close menu"
                            onClick={() =>
                                setMobileMenubarOpen(false)
                            }
                            className="h-8 w-8 rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
                        >
                            <i className="fas fa-times"></i>
                        </button>
                    )}
                </div>
            </div>

            {/* NAVIGATION */}

            <nav className="flex-1 overflow-y-auto overscroll-contain no-scrollbar px-3 py-4">
                <p className="px-3 mb-3 text-[10px] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                    Main Menu
                </p>

                <div className="space-y-1.5">
                    {menuItems.map((menu) => {
                        /* SINGLE LINK */

                        if (!menu.children) {
                            const active = isActivePath(menu.path);

                            return (
                                <Link
                                    key={menu.label}
                                    to={menu.path}
                                    aria-current={
                                        active ? "page" : undefined
                                    }
                                    onClick={() =>
                                        setMobileMenubarOpen(false)
                                    }
                                    className={`${linkBase} ${
                                        active
                                            ? activeStyle
                                            : inactiveStyle
                                    }`}
                                >
                                    <i
                                        className={`${menu.icon} w-5 text-center`}
                                    ></i>

                                    <span>{menu.label}</span>
                                </Link>
                            );
                        }

                        /* DROPDOWN MENU */

                        const expanded = openMenu === menu.id;

                        const parentActive = menu.children.some(
                            (child) => isActivePath(child.path)
                        );

                        return (
                            <div key={menu.id}>
                                <button
                                    type="button"
                                    aria-expanded={expanded}
                                    onClick={() =>
                                        toggleMenu(menu.id)
                                    }
                                    className={`${linkBase} justify-between ${
                                        parentActive
                                            ? "bg-teal-500/10 text-teal-300 font-semibold"
                                            : expanded
                                            ? "bg-white/10 text-white"
                                            : inactiveStyle
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <i
                                            className={`${menu.icon} w-5 text-center`}
                                        ></i>

                                        <span className="text-left">
                                            {menu.label}
                                        </span>
                                    </div>

                                    <i
                                        className={`fas fa-chevron-down text-[10px] transition-transform duration-300 ${
                                            expanded
                                                ? "rotate-180"
                                                : ""
                                        }`}
                                    ></i>
                                </button>

                                {/* SUBMENU */}

                                <div
                                    className={`grid transition-all duration-300 ${
                                        expanded
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"
                                    }`}
                                    inert={!expanded}
                                >
                                    <div className="overflow-hidden">
                                        <div className="ml-5 pl-3 mt-1.5 mb-2 space-y-1 border-l border-slate-700">
                                            {menu.children.map(
                                                (child) => {
                                                    const active =
                                                        isActivePath(
                                                            child.path
                                                        );

                                                    /* FUTURE MODULE */

                                                    if (!child.path) {
                                                        return (
                                                            <div
                                                                key={
                                                                    child.label
                                                                }
                                                                title="Coming Soon"
                                                                className={`${childBase} text-slate-500 cursor-not-allowed`}
                                                            >
                                                                <i
                                                                    className={`${child.icon} w-4 text-center text-xs`}
                                                                ></i>

                                                                <span className="flex-1">
                                                                    {
                                                                        child.label
                                                                    }
                                                                </span>

                                                                <i className="fas fa-lock text-[9px]"></i>
                                                            </div>
                                                        );
                                                    }

                                                    /* AVAILABLE MODULE */

                                                    return (
                                                        <Link
                                                            key={
                                                                child.label
                                                            }
                                                            to={
                                                                child.path
                                                            }
                                                            aria-current={
                                                                active
                                                                    ? "page"
                                                                    : undefined
                                                            }
                                                            onClick={() =>
                                                                setMobileMenubarOpen(
                                                                    false
                                                                )
                                                            }
                                                            className={`${childBase} ${
                                                                active
                                                                    ? activeStyle
                                                                    : inactiveStyle
                                                            }`}
                                                        >
                                                            <i
                                                                className={`${child.icon} w-4 text-center text-xs`}
                                                            ></i>

                                                            <span>
                                                                {
                                                                    child.label
                                                                }
                                                            </span>
                                                        </Link>
                                                    );
                                                }
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </nav>

            {/* LOGOUT FOOTER */}

            <div className="px-4 py-4 border-t border-white/10">
                <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 bg-red-500/10 hover:bg-red-600 hover:text-white transition-all duration-200"
                >
                    <i className="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </button>

                <p className="mt-3 text-center text-[10px] text-slate-500">
                    Siddheswari Management System
                </p>
            </div>
        </>
    );

    /* =========================================
       MOBILE BOTTOM NAVIGATION
    ========================================= */

    const bottomMenu = [
        {
            label: "Home",
            icon: "fas fa-home",
            path: "/dashboard",
        },
        {
            label: "Sales",
            icon: "fas fa-file-invoice",
            path: "/dashboard/sale",
        },
        {
            label: "Products",
            icon: "fas fa-box",
            path: "/dashboard/products",
        },
        {
            label: "Accounts",
            icon: "fas fa-wallet",
            path: "/dashboard/ledger",
        },
    ];

    /* =========================================
       RETURN
    ========================================= */

    return (
        <>
            {/* DESKTOP SIDEBAR */}

            <aside className="hidden md:flex fixed top-0 left-0 h-screen w-72 flex-col bg-slate-950 text-white shadow-xl z-50">
                {renderSidebar()}
            </aside>

            {/* MOBILE BACKDROP */}

            <div
                onClick={() => setMobileMenubarOpen(false)}
                className={`md:hidden fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
                    mobileMenubarOpen
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                }`}
            ></div>

            {/* MOBILE SIDEBAR */}

            <aside
                inert={!mobileMenubarOpen}
                className={`md:hidden fixed top-0 right-0 h-[100dvh] w-72 max-w-[85vw] flex flex-col bg-slate-950 text-white shadow-2xl z-[70] transition-transform duration-300 ${
                    mobileMenubarOpen
                        ? "translate-x-0"
                        : "translate-x-full"
                }`}
            >
                {renderSidebar(true)}
            </aside>

            {/* MOBILE BOTTOM NAVIGATION */}

            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-950 border-t border-slate-800 shadow-xl z-50 pb-[env(safe-area-inset-bottom)]">
                <nav className="flex items-center justify-around px-2 py-2">
                    {bottomMenu.map((item) => {
                        const active =
                            item.label === "Accounts"
                                ? location.pathname.startsWith(
                                      "/dashboard/ledger"
                                  ) ||
                                  location.pathname ===
                                      "/dashboard/payment"
                                : isActivePath(item.path);

                        return (
                            <Link
                                key={item.label}
                                to={item.path}
                                className={`flex flex-col items-center justify-center gap-1.5 min-w-14 px-2 py-2 rounded-lg transition-all ${
                                    active
                                        ? "bg-teal-600/15 text-teal-400"
                                        : "text-slate-400 hover:text-white"
                                }`}
                            >
                                <i
                                    className={`${item.icon} text-lg`}
                                ></i>

                                <span className="text-[10px] font-medium">
                                    {item.label}
                                </span>
                            </Link>
                        );
                    })}

                    <button
                        type="button"
                        aria-label="Open navigation menu"
                        onClick={() =>
                            setMobileMenubarOpen(true)
                        }
                        className="flex flex-col items-center justify-center gap-1.5 min-w-14 px-2 py-2 rounded-lg text-slate-400 hover:text-white transition-all"
                    >
                        <i className="fas fa-bars text-lg"></i>

                        <span className="text-[10px] font-medium">
                            More
                        </span>
                    </button>
                </nav>
            </div>
        </>
    );
}
