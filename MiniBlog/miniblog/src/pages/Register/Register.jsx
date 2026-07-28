import React from 'react'
import { useState, useEffect } from 'react'
import styles from './Register.module.css'

const Register = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')
        const user = {
            name,
            email,
            password
        }
        if (password !== confirPassword) {
            setError('As senhas precisam ser iguais.')
            return
        }

        console.log(user)
    }


    return (
        <div className={styles.register}>
            <h1>Cadastre-se para postar</h1>
            <p>Crie seu usuário e compartilhe suas histórias</p>
            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="">
                    <span>Nome: </span>
                    <input type="text" name="displayName" id="" required placeholder='Nome do usuário' value={name} onChange={(e) => setName(e.target.value)} />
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
                <button className='btn'>Cadastrar</button>
            </form>
            {error && (
                <p className="error">{error}</p>
            )}
        </div>
    )
}

export default Register