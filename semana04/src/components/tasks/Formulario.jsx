import { useState } from "react"
import Button from "../ui/Button"
import Input from "../ui/Input"

/**
 * @author Gabriel
 * @example
 * <Formulario onAdd={addTask} />
 */
export default function Formulario({ onAdd }) {
    const [title, setTitle] = useState("")
    const [error, setError] = useState(false)

    function handleSubmit(event) {
        event.preventDefault()

        if (!title.trim()) {
            setError(true)
            return
        }

        onAdd(title.trim())
        setTitle("")
        setError(false)
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <Input id="task-title" label="Nova tarefa" placeholder="Digite o nome da tarefa" value={title} error={error} aria-invalid={error}
                onChange={(event) => {
                    setTitle(event.target.value)
                    setError(false)
                }} />

            {error && (
                <p className="text-sm text-red-600">
                    Informe uma tarefa antes de adicionar.
                </p>
            )}

            <Button type="submit">
                Adicionar tarefa
            </Button>
        </form>
    )
}