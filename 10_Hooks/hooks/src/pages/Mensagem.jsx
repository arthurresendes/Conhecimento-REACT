import { useEffect, useState } from "react"

const Mensagem = () => {
    const [msg, setMsg] = useState("")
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
        </div>
    )
}

export default Mensagem