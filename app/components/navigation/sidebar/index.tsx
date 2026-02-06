import useLocalStorage from "~/hooks/use-local-storage";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { MENU_ITEMS } from "./links";
import SidebarView from "./component";

const Sidebar = () => {
    const [isWideSidebar, setIsWideSidebar] = useLocalStorage(
        "sidebar-open",
        true,
    );

    const sidebarRef = useRef(null);

    const [openSections, setOpenSections] = useState<string[]>(
        MENU_ITEMS.map((menu) => menu.id),
    );

    const toggleSection = (id: string) => {
        setOpenSections((prev) => {
            if (prev.includes(id)) {
                return prev.filter((item) => item !== id);
            }
            return [...prev, id];
        });
    };

    const sidebarHooks = {
        isWideSidebar,
        openSections,
        toggleSection,
        setIsWideSidebar,
        sidebarRef,
    };

    return <SidebarView {...sidebarHooks} />;
};

export default Sidebar;
