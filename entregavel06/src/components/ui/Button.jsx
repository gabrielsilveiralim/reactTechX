
const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-slate-200 text-slate-800 hover:bg-slate-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
    success: "bg-green-600 text-white hover:bg-green-700"
}

/**
 * @author Gabriel
 * @example
 * <Button variant="primary">Adicionar</Button>
 */
export default function Button({
    style,
    variant = "primary",
    type = "button",
    disabled = false,
    onClick,
    className = "",
    children
}) {
    return (
        <button type={type} style={style} disabled={disabled} onClick={onClick}
            className={` px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant] || variants.primary} ${className}`}>
            {children}
        </button>
    )
}
