import React from "react";

type SVGComponent = React.FC<React.SVGProps<SVGSVGElement>>;

const icons = import.meta.glob<SVGComponent>(
    "../../../assets/icons/*.svg",
    {
        query: "?react",
        eager: true,
        import: "default",
    }
);

const getIcon = (name: string): SVGComponent => {
    const path = `../../../assets/icons/${name}.svg`;
    const icon = icons[path];
    if (!icon) {
        return () => null;
    }
    return icon;
};

export const MENU_ITEMS = [
    {
        id: "1",
        section: 'overview',
        link: [
            {
                label: "Dashboard",
                icon: getIcon("dashboard"),
                href: "/dashboard",
                active: true,
                children: [],
            },
            {
                label: "Calendar",
                icon: getIcon("calendar"),
                href: "/calendar",
                active: false,
                children: [],
            },
        ]
    },
    {
        id: "2",
        section: 'management',
        link: [
            {
                label: "Employee",
                icon: getIcon("users"),
                href: "/users",
                active: false,
                children: [],
            },
            {
                label: "Department",
                icon: getIcon("department"),
                href: "/departments",
                active: false,
                children: [],
            },
            {
                label: "Chat",
                icon: getIcon("chat"),
                href: "/chat",
                active: false,
                children: [],
            },
            {
                label: "Attachments",
                icon: getIcon("folder"),
                href: "/files",
                active: false,
                children: [],
            },
            {
                label: "Company Leave",
                icon: getIcon("document"),
                href: "/leave-requests",
                active: false,
                children: [],
            },
        ]
    },
    {
        id: "3",
        section: 'misc',
        link: [
            {
                label: "Roles & Permissions",
                icon: getIcon("key"),
                href: "/roles",
                active: false,
                children: [],
            },
        ]
    },

];