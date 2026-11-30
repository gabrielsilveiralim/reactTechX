
/**
 * @author Gabriel
 * @example
 * <Input label="Nome" id="nome" error={true} />
 */
export default function Input({
    style,
    label,
    id,
    type = "text",
    placeholder,
    error = false,
    ...props
}) {
    return (
        <div className="flex flex-col gap-2">
            {label && (
                <label htmlFor={id} className="text-sm font-medium text-slate-700">
                    {label}
                </label>
            )}

            <input {...props} id={id} type={type}  style={style} placeholder={placeholder}
                className={` w-full px-4 py-2 rounded-lg border outline-none transition-colors focus:ring-2
                    ${error
                        ? "border-red-500 focus:ring-red-100" : "border-slate-300 focus:border-blue-500 focus:ring-blue-100" }`} />
        </div>
    )
}
