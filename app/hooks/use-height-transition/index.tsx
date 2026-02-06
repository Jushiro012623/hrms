import React, { useEffect, useRef, useState } from "react";

export const useHeightTransition = (openSection: boolean) => {
    const ref = useRef<HTMLUListElement>(null);
    const [height, setHeight] = useState("0px");

    const updateHeight = () => {
        if (ref.current) {
            setHeight(openSection ? `${ref.current.scrollHeight}px` : "0px");
        }
    };

    useEffect(() => {
        updateHeight();
        const el = ref.current;
        if (!el) return;

        let ro: ResizeObserver | null = null;
        if (typeof ResizeObserver !== "undefined") {
            ro = new ResizeObserver(() => updateHeight());
            ro.observe(el);
        } else {
            const onResize = () => updateHeight();
            window.addEventListener("resize", onResize);
            return () => window.removeEventListener("resize", onResize);
        }
        return () => {
            if (ro && el) ro.unobserve(el);
            if (ro) ro.disconnect();
        };
    }, [openSection]);

    return [ref, height] as const;
};
