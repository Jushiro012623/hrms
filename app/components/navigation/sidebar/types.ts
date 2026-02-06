export type MenuItems = {
    id: string;
    section: string;
    link: {
        label: string;
        icon: React.FC<React.SVGProps<SVGSVGElement>>;
        href: string;
        active: boolean;
        children: MenuSubItems[] | null;
    }[];
}

export type MenuSubItems = {
    id: string;
    link: {
        label: string;
        href: string;
        active: boolean;
    }[];
}
export interface SidebarHooks {
    isWideSidebar: boolean;
    openSections: string[];
    toggleSection: (id: string) => void;
    // useLocalStorage usually returns the same signature as React.Dispatch
    setIsWideSidebar: React.Dispatch<React.SetStateAction<boolean>>;
    sidebarRef: React.RefObject<HTMLUListElement | null>;
}