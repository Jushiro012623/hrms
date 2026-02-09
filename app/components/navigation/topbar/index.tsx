import {
    Avatar,
    BreadcrumbItem,
    Breadcrumbs,
    Button,
    Kbd,
    Spacer,
} from "@heroui/react";

import { useTheme } from "@heroui/use-theme";
import { NavButton } from "./data";
import Icon from "~/components/svg";
import { getIcon } from "~/utils/icons-helper";
import { ThemeSwitch } from "~/components/theme-switch";
import clsx from "clsx";
import { useEffect } from "react";

const Navbar = () => {
    const { theme, setTheme } = useTheme();

    const onIconPress = (id: string) => {
        switch (id) {
            case "themeToggle":
                setTheme(theme === "light" ? "dark" : "light");
                break;
            default:
                break;
        }
    };

    useEffect(() => {
        return () => {};
    }, []);

    return (
        <nav className="h-20 w-full sticky top-0 z-50 border-b border-main-border px-10 backdrop-blur-md">
            <div className="flex-1 h-full flex justify-between">
                <div className="flex flex-col justify-center text-sm">
                    <Breadcrumbs>
                        <BreadcrumbItem>
                            <Icon
                                svg={getIcon("home")}
                                className="text-accent"
                                size={20}
                            />
                        </BreadcrumbItem>
                        <BreadcrumbItem>
                            <h1 className="text-black">Dashboard</h1>
                        </BreadcrumbItem>
                    </Breadcrumbs>
                </div>
                <div className="flex items-center gap-2 h-10 my-auto ">
                    <Button
                        isIconOnly
                        className="h-full flex-center w-auto px-2! bg-accent/20 rounded-md text-accent/40">
                        <Icon
                            svg={getIcon("magnifying")}
                            className="text-accent fill-none"
                            size={20}
                        />
                        <Spacer x={2} />
                        <Kbd
                            keys={["command"]}
                            classNames={{
                                base: "rounded-sm h-6 shadow-none border border-main-border bg-bg",
                            }}>
                            K
                        </Kbd>
                    </Button>
                    {NavButton.map(({ id, icon: svg }) => {
                        return (
                            <Button
                                key={id}
                                isIconOnly
                                onPress={() => onIconPress(id)}
                                radius="full"
                                size="sm"
                                variant="light"
                                className="h-full w-10 aspect-square! p-0 hover:bg-accent/20!">
                                {id === "themeToggle" ? (
                                    <ThemeSwitch
                                        theme={theme}
                                        className="text-accent"
                                    />
                                ) : (
                                    <Icon
                                        svg={svg}
                                        size={24}
                                        className="text-accent"
                                    />
                                )}
                            </Button>
                        );
                    })}
                    <Avatar
                        src={"/images/kimyoojung.webp"}
                        className={clsx(
                            "w-10 h-full not-first:justify-start",
                            "border-2 border-main-border shrink-0",
                            "cursor-pointer transition-[transform, color] duration-300 ease-in-out",
                            "active:scale-90 hover:scale-105  ",
                            "ring-1 ring-accent",
                        )}
                    />
                </div>
            </div>
        </nav>
    );
};

export { Navbar };
