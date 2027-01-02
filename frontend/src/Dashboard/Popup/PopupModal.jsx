import { useEffect, useId } from "react";

export default function PopupModal({
    title,
    onClose,
    children,
    sizeClassName = "max-w-4xl",
    titleClassName = "text-2xl",
    lockBodyScroll = false,
}) {
    const titleId = useId();

    useEffect(() => {
        if (!lockBodyScroll) return undefined;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = previousOverflow; };
    }, [lockBodyScroll]);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6">
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className={`max-h-[calc(100dvh-1.5rem)] w-full overflow-y-auto rounded-2xl bg-white shadow-2xl sm:max-h-[calc(100dvh-3rem)] ${sizeClassName}`}
            >
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
                    <h2 id={titleId} className={`${titleClassName} font-bold text-slate-900`}>{title}</h2>
                    <button
                        type="button"
                        aria-label="Close popup"
                        onClick={onClose}
                        className="grid h-10 w-10 place-items-center rounded-xl text-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-100"
                    >
                        &times;
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}
