import Button from "../ui/Button"

/**
 * @author Gabriel
 * @example
 * <Lista tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
 */
export default function Lista({ tasks, onToggle, onRemove }) {
    if (tasks.length === 0) {
        return (
            <p className="py-6 text-center text-sm text-slate-500">
                Nenhuma tarefa cadastrada.
            </p>
        )
    }

    return (
        <ul className="divide-y divide-slate-200">
            {tasks.map(task => (
                <li key={task.id} className="flex items-center justify-between gap-4 py-4">
                    <label className="flex min-w-0 flex-1 items-center gap-3">
                        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} className="h-4 w-4 accent-blue-600" />

                        <span className={`break-words text-sm
                                ${task.completed
                                    ? "text-slate-400 line-through" : "text-slate-800"
                                }`}>
                            {task.title}
                        </span>
                    </label>

                    <Button variant="danger" onClick={() => onRemove(task.id)}>
                        Excluir
                    </Button>
                </li>
            ))}
        </ul>
    )
}