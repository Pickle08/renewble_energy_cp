export default function SectionLabel({
    label,
    dark = false,
    blur = false,
    noSlash = false,
    className = "",
}) {
    const textColor = dark ? "text-white/76" : "text-ink/76";
    const accent = dark ? "text-white" : "text-primary";

    if (blur) {
        return (
            <div
                className={`blur-pill inline-flex items-center gap-1 ${className}`}>
                <p className={`label-tiny font-semibold ${accent}`}>{label}</p>
            </div>
        );
    }

    return (
        <div
            className={`inline-flex items-center gap-[0.2rem] py-1 ${className}`}>
            {!noSlash && <p className={`label-tiny ${textColor}`}>/</p>}
            <p className={`label-tiny ${textColor}`}>{label}</p>
        </div>
    );
}
