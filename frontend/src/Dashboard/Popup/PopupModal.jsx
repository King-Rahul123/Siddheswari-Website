import { useEffect } from "react";

export default function PopupModal({
    title,
    onClose,
    children,
    sizeClassName = "max-w-4xl",
    titleClassName = "text-2xl",
    lockBodyScroll = false,
}) {
    useEffect(() => {
        if (!lockBodyScroll) return undefined;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = "auto"; };
    }, [lockBodyScroll]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 pb-10 md:pb-0">
            <div className={`max-h-130 w-full overflow-y-auto rounded-xl bg-white p-6 shadow-xl md:max-h-180 ${sizeClassName}`}>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className={`${titleClassName} font-bold text-slate-800`}>{title}</h2>
                    <button type="button" aria-label="Close popup" onClick={onClose} className="text-2xl leading-none text-slate-500 hover:text-black">&times;</button>
                </div>
                {children}
            </div>
        </div>
    );
}
