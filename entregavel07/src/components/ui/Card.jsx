
/**
 * @author Gabriel
 * @example
 * <Card title="Projeto">Descrição</Card>
 */
export default function Card({
    title,
    children,
    style
}) {
    return (
        <article style={style}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm ">
            {title && (
                <h3 className="mb-3 text-lg font-semibold">
                    {title}
                </h3>
            )}
            {children}
        </article>
    )
}
