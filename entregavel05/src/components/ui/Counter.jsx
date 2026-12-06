import { useState } from "react"
import Button from "./Button"

/**
 * @author Gabriel
 * @example
 * <Counter />
 */
export default function Counter() {
    const [count, setCount] = useState(0)

    return (
        <div className="flex flex-wrap items-center gap-4">
            <Button variant="secondary" onClick={() => setCount(prev => prev - 1)}>
                -
            </Button>

            <span className="text-2xl font-bold">
                {count}
            </span>

            <Button onClick={() => setCount(prev => prev + 1)}>
                +
            </Button>

            <Button variant="secondary" onClick={() => setCount(0)}>
                Resetar
            </Button>
        </div>
    )
}
