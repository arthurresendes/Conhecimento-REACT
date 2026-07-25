import React from 'react'
import { useState, useEffect } from 'react'

const Register = () => {
    return (
        <div>
            <h1>Cadastre-se para postar</h1>
            <p>Crie seu usuário e compartilhe suas histórias</p>
            <form action="">
                <label htmlFor="">
                    <span>Nome: </span>
                    <input type="text" name="displayName" id="" required placeholder='Nome do usuário' />
                </label>
                <label htmlFor="email">
                    <span>Email: </span>
                    <input type="email" name="email" id="" required placeholder='Email do usuário' />
                </label>

                <label htmlFor="password">
                    <span>Senha: </span>
                    <input type="password" name="password" id="" required placeholder='Senha do usuário' />
                </label>

                <label htmlFor="displayPassword">
                    <span>Confirmar Senha: </span>
                    <input type="password" name="confirmPassword" id="" required placeholder='Confirme sua senha' />
                </label>
                <button className='btn'>Cadastrar</button>
            </form>
        </div>
    )
}

export default Register