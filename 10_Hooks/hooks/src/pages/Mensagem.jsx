import { useEffect, useState, useReducer, useCallback } from "react"

const Mensagem = () => {
    const [msg, setMsg] = useState("useEffect utilizado ao carregar página")
    const [show, setShow] = useState(false)
    useEffect(() => {
        console.log(msg)
        setShow(true)
    }, [msg])

    const guardarClick = useCallback(() => {
        console.log("Foi clicado no botão")
    }, [])

    const [number, dispatch] = useReducer((state, action) => {
        return Math.random(state)
    }, 0)

    const initialState = { count: 0 }

    const reducer = (state, action) => {
        switch (action.type) {
            case "INCREMENTAR":
                return { count: state.count + 1 }
            case "DECREMENTAR":
                return { count: state.count - 1 }
            case "ZERAR":
                return { count: 0 }
            default:
                return state
        }
    }

    const [count, dispatchCount] = useReducer(reducer, initialState)

    return (
        <div>
            <h1>UseEffect</h1>
            {show && (
                <p>{msg}</p>
            )}
            <hr />
            <h1>UseReducer</h1>
            <p>Número: {number}</p>
            <button onClick={() => { dispatch(); guardarClick(); }}>Alterar número</button>
            <h3>UseReducer pt 2</h3>
            <p>{count.count}</p>
            <button onClick={() => dispatchCount({ type: "INCREMENTAR" })}>Incrementar</button>
            <button onClick={() => dispatchCount({ type: "DECREMENTAR" })}>Decrementar</button>
            <button onClick={() => dispatchCount({ type: "ZERAR" })}>Zerar</button>
        </div >
    )
}

export default Mensagem