import React from 'react'
import styles from './CreatePost.module.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthValue } from '../../context/AuthContext'
import { useInsertDocument } from '../../hooks/useInsertDocument'

const CreatePost = () => {
    const [title, setTitle] = useState('')
    const [image, setImage] = useState('')
    const [body, setBody] = useState('')
    const [tags, setTags] = useState([])
    const [formError, setFormError] = useState('')
    const { insertDocument, response } = useInsertDocument('posts')
    const { user } = useAuthValue()

    const handleSubmit = (e) => {
        e.preventDefault()
        setFormError('')
        insertDocument({ title, image, body, tags, uid: user.uid, createdBy: user.displayName })
    }
    return (
        <div className={styles.create_post}>
            <h2>Criar post</h2>
            <p>Escreva sobre o que quiser e compartilhe o seu conhecimento</p>

            <form onSubmit={handleSubmit}>
                <label htmlFor="">
                    <span>Título</span>
                    <input type="text" name="title" id="title" placeholder='Digite seu título' value={title} onChange={(e) => setTitle(e.target.value)} />
                </label>
                <label htmlFor="">
                    <span>URL da imagem</span>
                    <input type="text" name="image" id="image" placeholder='Insira sua imagem' value={image} onChange={(e) => setImage(e.target.value)} />
                </label>
                <label htmlFor="">
                    <span>Contéudo</span>
                    <textarea name="body" id="body" placeholder='Insira seu conteúdo' value={body} onChange={(e) => setBody(e.target.value)} />
                </label>
                <label htmlFor="">
                    <span>Tags</span>
                    <input type="text" name="tags" id="tags" placeholder='Insira as tags separadas por vírgula' value={tags} onChange={(e) => setTags(e.target.value)} />
                </label>
                {!response.loading ?
                    <button className='btn'>Cadastrar</button>
                    : <button className='btn' disabled>Aguarde..</button>}
                {response.error && <p className='error'>{response.error}</p>}
            </form>
        </div>
    )
}

export default CreatePost