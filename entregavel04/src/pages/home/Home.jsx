import { useEffect, useState } from "react"
import Header from "../../components/header/Header"
import Footer from "../../components/footer/Footer"
import Card from "../../components/ui/Card"
import Formulario from "../../components/tasks/Formulario"
import Lista from "../../components/tasks/Lista"
import TempoAberto from "../../components/tasks/TempoAberto"
import "../../styles/index.css"

export default function Home() {
    const [tasks, setTasks] = useState([])
    const [nextId, setNextId] = useState(1)

    function addTask(title) {
        const newTask = {
            id: nextId,
            title,
            completed: false
        }

        setTasks(prev => [...prev, newTask])
        setNextId(prev => prev + 1)
    }

    function toggleTask(id) {
        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        )
    }

    function removeTask(id) {
        setTasks(prev =>
            prev.filter(task => task.id !== id)
        )
    }

    const pending = tasks.filter(
        task => !task.completed
    ).length

    const completed = tasks.filter(
        task => task.completed
    ).length

    useEffect(() => {
        document.title = `${pending} tarefas pendentes | DevComponents`

        return () => {
            document.title = "DevComponents"
        }
    }, [pending])

    return (
        <>
            <div className="flex min-h-screen flex-col">
                <Header />

                <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
                    <section className="mb-10">

                        <h1 className="mt-4 text-3xl font-bold">
                            Gerenciador de Tarefas
                        </h1>

                        <p className="mt-2 text-slate-600">
                            Aplicação com estado compartilhado,
                            lifting state up e useEffect.
                        </p>
                    </section>

                    <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                        <Card titulo="Total de tarefas">
                            <p className="text-3xl font-bold text-slate-900">
                                {tasks.length}
                            </p>
                        </Card>

                        <Card titulo="Pendentes">
                            <p className="text-3xl font-bold text-amber-600">
                                {pending}
                            </p>
                        </Card>

                        <Card titulo="Concluídas">
                            <p className="text-3xl font-bold text-green-600">
                                {completed}
                            </p>
                        </Card>
                    </section>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        <section className="lg:col-span-1">
                            <Card titulo="Adicionar tarefa" descricao="Cadastre uma nova atividade">
                                <Formulario onAdd={addTask} />
                            </Card>

                            <div className="mt-6">
                                <Card titulo="Tempo de utilização">
                                    <TempoAberto />
                                </Card>
                            </div>
                        </section>

                        <section className="lg:col-span-2">
                            <Card titulo="Minhas tarefas" descricao="Gerencie suas atividades pendentes e concluídas">
                                <Lista tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
                            </Card>
                        </section>
                    </div>
                </main>

                <Footer />
            </div>
        </>
    )
}