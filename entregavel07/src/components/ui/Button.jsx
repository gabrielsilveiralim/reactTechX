
const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-slate-200 text-white hover:bg-slate-300 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
}

/**
 * @author Gabriel
 * @example
 * <Button onClick={handleClick}>Clique aqui</Button>
 */
export default function Button({
    style,
    onClick,
    children,
    variant = "primary",
    type = "button"
}) {
    return (
        <button type={type} style={style} onClick={onClick}
            className={`rounded-lg px-5 py-2.5 font-medium transition-colors ${variants[variant] || variants.primary}`}>
            {children}
        </button>
    )
}
