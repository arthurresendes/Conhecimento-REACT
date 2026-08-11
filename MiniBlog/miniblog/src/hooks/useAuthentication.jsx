import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, signOut } from 'firebase/auth'
import { useState, useEffect } from 'react'
import { db } from '../firebase/config'

export const useAuthentication = () => {
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(null)
    const [cancelled, setCancelled] = useState(false)
    // Método do firebase de auth
    const auth = getAuth()

    function checkIfIsCancelled() {
        if (cancelled) {
            return;
        }
    }
    // Criação de user, passando o auth, email e password
    const createUser = async (data) => {
        checkIfIsCancelled()
        setLoading(true)
        setError(null)
        try {
            const { user } = await createUserWithEmailAndPassword(auth, data.email, data.password)
            await updateProfile(user, { displayName: data.displayName })
            setLoading(false)
            return user
        } catch (error) {
            console.log(error.message)
            console.log(typeof error.message)

            let systemErrorMessage
            if (error.message.includes('Password')) {
                systemErrorMessage = 'A senha precisa conter pelo menos 6 caracteres'
            } else if (error.message.includes('email-already')) {
                systemErrorMessage = 'E-mail já cadastrado'
            } else {
                systemErrorMessage = 'Ocorreu um erro, por favor tenta mais tarde'
            }
            setLoading(false)
            setError(systemErrorMessage)
        }
    }

    //Deslogando com o signOut metodo do firebase, deslogando o auth
    const logout = () => {
        checkIfIsCancelled()
        signOut(auth)
    }
    //Verifica se esta logado com o metodo do firebase signInWithEmailAndPassword
    const login = async (data) => {
        checkIfIsCancelled()
        setLoading(true)
        setError('')

        try {
            await signInWithEmailAndPassword(auth, data.email, data.password)
        } catch (error) {
            let systemErrorMessage
            if (error.code === 'auth/invalid-credential') {
                systemErrorMessage = 'Erro ao entrar, tente novamente'
            } else if (error.message.includes('user-not-found') || error.code === 'auth/user-not-found') {
                systemErrorMessage = 'Usuário não encontrado'
            } else if (error.message.includes('wrong-password') || error.code === 'auth/wrong-password') {
                systemErrorMessage = 'Senha incorreta'
            } else {
                systemErrorMessage = 'Ocorreu um erro, tente mais tarde'
            }

            setError(systemErrorMessage)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        return () => setCancelled(true)
    }, [])

    return {
        auth, createUser, error, loading, logout, login
    }
}