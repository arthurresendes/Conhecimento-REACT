import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router-dom"

const Contador = () => {
    const navigate = useNavigate()
    const [cont, setCont] = useState(0)
    const [nome, setNome] = useState("")
    const inputRef = useRef()

    useEffect(() => {
        inputRef.current.focus()
    }, [])

    const direcionar = () => {
        navigate('/mensagem')
    }
    return (
        <div>
            <h1>UseState</h1>
            <h2>Contador: </h2>
            <button disabled={cont == 0} onClick={() => setCont(cont - 1)}>Remover</button>
            {cont && (
                <p>{cont}</p>
            )}
            <button onClick={() => setCont(cont + 1)}>Adicionar</button>
            <hr />

            <h1>UseRef</h1>
            <label htmlFor="nome">Digite seu nome: </label>
            <input ref={inputRef} type="text" name="nome" id="nome" onChange={(e) => setNome(e.target.value)} />
            {nome && (
                <p>{nome}</p>
            )}
            <hr />

            <h1>UseNavigate</h1>
            <button onClick={direcionar}>Ir para mensagem useEffect</button>
        </div>
    )
}

export default Contador