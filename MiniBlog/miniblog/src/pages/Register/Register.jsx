import React from 'react'
import { useState, useEffect } from 'react'
import styles from './Register.module.css'
import { useAuthentication } from '../../hooks/useAuthentication'

const Register = () => {
    const [displayName, setDisplayName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')

    const { createUser, error: authError, loading } = useAuthentication()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        const user = {
            displayName,
            email,
            password
        }
        if (password !== confirPassword) {
            setError('As senhas precisam ser iguais.')
            return
        }
        const res = await createUser(user)
        console.log(user)
    }

    useEffect(() => {
        if (authError) {
            setError(authError)
        }
    }, [authError])


    return (
        <div className={styles.register}>
            <h1>Cadastre-se para postar</h1>
            <p>Crie seu usuário e compartilhe suas histórias</p>
            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="">
                    <span>Nome: </span>
                    <input type="text" name="displayName" id="" required placeholder='Nome do usuário' value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
                </label>
                <label htmlFor="email">
                    <span>Email: </span>
                    <input type="email" name="email" id="" required placeholder='Email do usuário' value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>

                <label htmlFor="password">
                    <span>Senha: </span>
                    <input type="password" name="password" id="" required placeholder='Senha do usuário' value={password} onChange={(e) => setPassword(e.target.value)} />
                </label>

                <label htmlFor="displayPassword">
                    <span>Confirmar Senha: </span>
                    <input type="password" name="confirmPassword" id="" required placeholder='Confirme sua senha' value={confirPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                </label>
                {!loading ?
                    <button className='btn'>Cadastrar</button>
                    : <button className='btn' disabled>Aguarde..</button>}
            </form>
            {error && (
                <p className="error">{error}</p>
            )}
        </div>
    )
}

export default Register