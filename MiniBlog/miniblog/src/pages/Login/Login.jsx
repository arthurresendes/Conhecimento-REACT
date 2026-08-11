import React from 'react'
import { useState, useEffect } from 'react'
import styles from './Login.module.css'
import { useAuthentication } from '../../hooks/useAuthentication'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    // login para validar informações
    const { login, error: authError, loading } = useAuthentication()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        const user = {
            email,
            password
        }
        const res = await login(user)
        console.log(user)
    }

    useEffect(() => {
        if (authError) {
            setError(authError)
        }
    }, [authError])

    return (
        <div className={styles.login}>
            <h1>Entrar</h1>
            <p>Faça o login para poder utilizar o sistema.</p>
            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="email">
                    <span>Email: </span>
                    <input type="email" name="email" id="" required placeholder='Email do usuário' value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>

                <label htmlFor="password">
                    <span>Senha: </span>
                    <input type="password" name="password" id="" required placeholder='Senha do usuário' value={password} onChange={(e) => setPassword(e.target.value)} />
                </label>
                {!loading ?
                    <button className='btn'>Entrar</button>
                    : <button className='btn' disabled>Aguarde..</button>}
            </form>
            {error && (
                <p className="error">{error}</p>
            )}
        </div>
    )
}

export default Login