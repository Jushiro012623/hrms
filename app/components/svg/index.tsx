import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
    svg: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    size?: number;
    color?: string;
}

const Icon: React.FC<IconProps> = ({
    svg: Svg,
    size = 24,
    color = "",
    ...props
}) => {
    return (
        <Svg
            width={size}
            height={size}
            fill={color} // Maps to paths using fill="currentColor"
            style={{ color }} // Helps CSS inheritance
            {...props}
        />
    );
};

export default Icon;
