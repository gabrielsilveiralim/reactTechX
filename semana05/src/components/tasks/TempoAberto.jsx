import { useEffect, useState } from "react"

/**
 * @author Gabriel
 * @example
 * <TempoAberto />
 */
export default function TempoAberto() {
    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prev => prev + 1)
        }, 1000)

        return () => {
            clearInterval(interval)
        }
    }, [])

    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60

    const formattedTime = [
        String(minutes).padStart(2, "0"),
        String(remainingSeconds).padStart(2, "0")
    ].join(":")

    return (
        <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-slate-600">
                Tempo com a página aberta
            </span>

            <span className="font-mono text-lg font-semibold text-blue-600">
                {formattedTime}
            </span>
        </div>
    )
}