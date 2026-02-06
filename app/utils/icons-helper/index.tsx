
type SVGComponent = React.FC<React.SVGProps<SVGSVGElement>>;

export const icons = import.meta.glob<SVGComponent>(
    "../../assets/icons/*.svg",
    {
        query: "?react",
        eager: true,
        import: "default",
    }
);

export const getIcon = (name: string): SVGComponent => {
    const path = `../../assets/icons/${name}.svg`;
    const icon = icons[path];
    if (!icon) {
        return () => null;
    }
    return icon;
};