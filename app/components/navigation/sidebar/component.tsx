import { useEffect, useState } from "react";
import {
    Avatar,
    Button,
    Image,
    Tooltip,
    User,
    type MenuItemProps,
} from "@heroui/react";
import clsx from "clsx";
import { SlArrowLeft } from "react-icons/sl";
import { config } from "~/config";
import { MENU_ITEMS } from "./links";
import { IoIosArrowForward } from "react-icons/io";
import { useHeightTransition } from "~/hooks/use-height-transition";
import Icon from "~/components/svg";
import type { MenuItems, SidebarHooks } from "./types";
import { getIcon } from "~/utils/icons-helper";

const ToggleButton = ({
    isWideSidebar,
    setIsWideSidebar,
}: {
    isWideSidebar: boolean;
    setIsWideSidebar: (value: boolean) => void;
}) => (
    <div className="bg-bg">
        <button
            onClick={() => setIsWideSidebar(!isWideSidebar)}
            className={clsx(
                "absolute top-4 right-0 translate-x-1/2",
                "border border-main-border rounded-full bg-bg shadow-sm hover:opacity-100!",
                "transition-transform z-999 min-w-7! w-7! h-7! ",
                !isWideSidebar && "rotate-180",
                "flex-center cursor-pointer",
            )}>
            <SlArrowLeft size={7} className="text-dark" />
        </button>
    </div>
);

const SidebarHeader = () => {
    return (
        <header className={clsx("flex-items h-20 px-4 ")}>
            <Icon
                svg={getIcon("logo")}
                size={100}
                className={"dark:text-white"}
            />
        </header>
    );
};

const SidebarBody = ({
    isWideSidebar,
    openSections,
    toggleSection,
}: Omit<SidebarHooks, "setIsWideSidebar" | "sidebarRef">) => {
    return (
        <nav className="flex-1 px-3 pt-2 flex flex-col gap-y-3 pb-10 overflow-y-auto overflow-x-hidden custom-scrollbar @container">
            {MENU_ITEMS.map((menu) => (
                <MenuSection
                    key={menu.id}
                    menu={menu}
                    isWideSidebar={isWideSidebar}
                    isOpen={openSections.includes(menu.id)}
                    onToggle={() => toggleSection(menu.id)}
                />
            ))}
        </nav>
    );
};

const MenuSection = ({
    menu,
    isWideSidebar,
    isOpen,
    onToggle,
}: {
    menu: MenuItems;
    isWideSidebar: SidebarHooks["isWideSidebar"];
    isOpen: boolean;
    onToggle: () => void;
}) => {
    const [sectionRef, sectionHeight] = useHeightTransition(isOpen);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsReady(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const fullHeight = sectionRef.current?.scrollHeight
        ? `${sectionRef.current.scrollHeight}px`
        : "0px";
    return (
        <div className="flex flex-col">
            <button
                type="button"
                className={clsx(
                    "cursor-pointer group flex items-center text-xs font-semibold text-gray-400 mb-2 transition-default",
                    isWideSidebar
                        ? "opacity-100 px-1"
                        : "opacity-0 m-0 overflow-hidden pointer-events-none",
                )}
                onClick={onToggle}>
                <IoIosArrowForward
                    size={12}
                    className={clsx(
                        "transition-transform duration-300 ease-in-out",
                        isOpen ? "rotate-90" : "rotate-0",
                    )}
                />
                <span className="ml-2 uppercase text-xs tracking-tight group-hover:translate-x-1 transition-transform duration-100">
                    {menu.section}
                </span>
            </button>

            <ul
                ref={sectionRef}
                className={clsx(
                    "space-y-1",
                    isReady
                        ? "transition-[height] duration-300 ease-in-out"
                        : "transition-none",
                )}
                style={{
                    height: isWideSidebar ? sectionHeight : fullHeight,
                    overflow: "hidden",
                }}>
                {menu.link.map((item: any) => (
                    <li key={item.label} className="flex justify-center">
                        <Tooltip
                            isDisabled={isWideSidebar}
                            key={item.id}
                            placement="right"
                            className="text-xs bg-accent text-white"
                            content={item.label}>
                            <Button
                                fullWidth
                                variant="light"
                                radius="sm"
                                className={clsx(
                                    "gap-0 justify-start transition-default text-accent min-w-0 ",
                                    item.active
                                        ? "bg-accent/30 font-bold hover:bg-accent/30!"
                                        : "hover:bg-accent/20!",
                                    "@max-[52px]:justify-center!",
                                )}>
                                <div
                                    className={clsx(
                                        "shrink-0 flex items-center justify-center",
                                    )}>
                                    <Icon svg={item.icon} className="w-5 h-5" />
                                </div>

                                {/* Restored Styling: Using width/opacity transition instead of hidden */}
                                <span
                                    className={clsx(
                                        "text-sm whitespace-nowrap overflow-hidden transition-[max-width,opacity,margin] duration-300 ease-in-out",
                                        isWideSidebar
                                            ? "ml-4 w-auto opacity-100"
                                            : "ml-0 w-0 opacity-0",
                                        item.active
                                            ? "text-accent "
                                            : "text-black ",
                                    )}>
                                    {item.label}
                                </span>
                            </Button>
                        </Tooltip>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const SidebarFooter = ({
    isWideSidebar,
}: Pick<SidebarHooks, "isWideSidebar">) => {
    return (
        <footer className="px-4 py-5 text-xs text-gray-400 flex-items w-full overflow-hidden">
            <Avatar
                src={"/images/kimyoojung.webp"}
                className={clsx(
                    "w-11 h-11 not-first:justify-start",
                    "border-2 border-main-border shrink-0",
                    "ring-1 ring-accent",
                )}
            />
            <div
                className={clsx(
                    isWideSidebar ? "opacity-100" : "opacity-0",
                    "transition-default",
                )}>
                <h3 className="ml-2 mt-1 font-medium text-black">
                    BMW SUPERADMIN
                </h3>
                <p className="ml-2 text-xs text-gray-500">
                    bmw.europe@gmail.com
                </p>
            </div>
        </footer>
    );
};

const SidebarView = (props: SidebarHooks) => {
    return (
        <aside
            aria-label="Sidebar Navigation"
            className={clsx(
                " relative flex flex-col border-e border-main-border shrink-0 transition-[width] duration-500",
                // Fix height to 100% and enable vertical scrolling
                "h-screen ",
                props.isWideSidebar ? "lg:w-xs w-60" : "w-[4.80rem]",
            )}>
            <div className="w-full flex flex-col h-full">
                <ToggleButton {...props} />
                <SidebarHeader />
                <SidebarBody {...props} />
                <SidebarFooter {...props} />
            </div>
        </aside>
    );
};

export default SidebarView;
