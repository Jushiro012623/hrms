import { useState, useEffect, type FC } from "react";
import { VisuallyHidden } from "@react-aria/visually-hidden";
import { useSwitch, type SwitchProps } from "@heroui/switch";
import clsx from "clsx";
import { GoLightBulb, GoMoon } from "react-icons/go";
import Icon from "../svg";
import { getIcon } from "~/utils/icons-helper";

export interface ThemeSwitchProps {
    className?: string;
    classNames?: SwitchProps["classNames"];
    theme: string;
}

export const ThemeSwitch: FC<ThemeSwitchProps> = ({
    className,
    classNames,
    theme,
}) => {
    const [isMounted, setIsMounted] = useState(false);

    const { Component, isSelected, getBaseProps, getInputProps } = useSwitch({
        isSelected: theme === "light",
    });

    useEffect(() => {
        setIsMounted(true);
    }, []); // Fixed: empty dependency array to prevent loop

    if (!isMounted) return <div className="w-6 h-6" />;

    return (
        <Component
            {...getBaseProps({
                className: clsx(
                    "px-px transition-opacity hover:opacity-80 cursor-pointer",
                    className,
                    classNames?.base,
                ),
            })}>
            <VisuallyHidden>
                <input {...getInputProps()} />
            </VisuallyHidden>

            {/* THIS WRAPPER IS THE KEY */}
            <div className="relative w-6 h-6 overflow-hidden">
                <Icon
                    svg={getIcon("moon")}
                    size={24}
                    className={clsx(
                        "text-accent absolute left-1/2 -translate-x-1/2 transition-all duration-500 ease-in-out",
                        // If selected (light), move moon UP and hide. If not (dark), center it.
                        isSelected
                            ? "top-0 -translate-y-full opacity-0"
                            : "top-1/2 -translate-y-1/2 opacity-100",
                    )}
                />

                <Icon
                    svg={getIcon("sun")}
                    size={24}
                    className={clsx(
                        "text-accent absolute left-1/2 -translate-x-1/2 transition-all duration-500 ease-in-out",
                        // If selected (light), center sun. If not (dark), move sun DOWN and hide.
                        isSelected
                            ? "top-1/2 -translate-y-1/2 opacity-100"
                            : "top-full translate-y-0 opacity-0",
                    )}
                />
            </div>
        </Component>
    );
};
