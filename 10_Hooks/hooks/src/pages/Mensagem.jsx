import { useEffect, useState, useReducer } from "react"

const Mensagem = () => {
    const [msg, setMsg] = useState("")
    const [number, dispatch] = useReducer((state, action) => {
        return Math.random(state)
    })

    useEffect(() => {
        setMsg("useEffect utilizado ao carregar página")
    }, [msg])
    return (
        <div>
            <h1>UseEffect</h1>
            {msg && (
                <p>{msg}</p>
            )}
            <hr />
            <h1>UseReducer</h1>
            <p>Número: {number}</p>
            <button onClick={dispatch}>Alterar número</button>
        </div>
    )
}

export default Mensagem