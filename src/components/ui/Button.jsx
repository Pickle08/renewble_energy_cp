import { NavLink } from "react-router-dom";
import ArrowRight from "./ArrowRight";

const VARIANTS = {
    primary: "bg-primary text-white",
    secondary: "border border-white/32 text-white bg-transparent",
    "secondary-light": "border border-ink/20 text-primary bg-transparent",
    naked: "text-primary",
};

const BASE =
    "group inline-flex items-center justify-center rounded-pill px-5 py-3 font-sans text-sm font-semibold transition-all duration-[0.4s] ease-ecovista";

export default function Button({
    children,
    to,
    href,
    variant = "primary",
    type = "button",
    fullWidth = false,
    disabled = false,
    arrow = true,
    className = "",
    ...props
}) {
    const classes = `${BASE} ${VARIANTS[variant]} ${fullWidth ? "w-full" : ""} ${
        disabled ? "cursor-not-allowed opacity-60" : ""
    } ${className}`;

    const inner = (
        <>
            {variant !== "naked" && (
                <span className="swap">
                    <span className="s-a">{children}</span>
                    <span className="s-b">{children}</span>
                </span>
            )}

            {variant === "naked" ? (
                <span className="swap">
                    <span className="s-a">{children}</span>
                    <span className="s-b">{children}</span>
                </span>
            ) : (
                arrow && (
                    <span className="swap-ic h-4 w-4">
                        <ArrowRight className="s-a h-4 w-4" />
                        <ArrowRight className="s-b h-4 w-4" />
                    </span>
                )
            )}
        </>
    );

    if (to) {
        return (
            <NavLink to={to} className={classes} {...props}>
                {inner}
            </NavLink>
        );
    }

    if (href) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={classes}
                {...props}>
                {inner}
            </a>
        );
    }

    return (
        <button type={type} disabled={disabled} className={classes} {...props}>
            {inner}
        </button>
    );
}
