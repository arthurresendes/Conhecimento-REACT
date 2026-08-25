import styles from './EditPost.module.css'
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuthValue } from '../../context/AuthContext'
import { useUpdateDocument } from '../../hooks/useUpdateDocument'
import { useFetchDoc } from '../../hooks/useFetchDoc'

const EditPost = () => {
    const { id } = useParams()
    const { document: post } = useFetchDoc("posts", id)
    const [title, setTitle] = useState('')
    const [image, setImage] = useState('')
    const [body, setBody] = useState('')
    const [tags, setTags] = useState('')
    const [formError, setFormError] = useState('')
    useEffect(() => {
        if (post) {
            setTitle(post.title)
            setBody(post.body)
            setImage(post.image)
            const textTags = post.tagsArrays.join(", ")
            setTags(textTags)
        }
    }, [post])
    const { user } = useAuthValue()
    const { updateDocument, response } = useUpdateDocument("posts")
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        setFormError('')
        if (!title || !image || !tags || !body) {
            setFormError('Por favor, preencha todos os campos!')
            return
        }
        try {
            new URL(image)
        } catch (error) {
            setFormError('Imagem precisa ser uma URL')
            return
        }
        const tagsArrays = tags.split(',').map((tage) => tage.trim().toLowerCase())
        if (formError) return;
        const data = { title, image, body, tagsArrays, uid: user.uid, createdBy: user.displayName }
        updateDocument(id, data)
        navigate('/dashboard')
    }

    return (
        <div className={styles.edit_post}>
            {post && (
                <>
                    <h2>Editando post: {post.title}</h2>
                    <p>Altere os dados do post como quiser</p>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="">
                            <span>Título</span>
                            <input type="text" name="title" id="title" placeholder='Digite seu título' value={title} onChange={(e) => setTitle(e.target.value)} />
                        </label>
                        <label htmlFor="">
                            <span>URL da imagem</span>
                            <input type="text" name="image" id="image" placeholder='Insira sua imagem' value={image} onChange={(e) => setImage(e.target.value)} />
                        </label>
                        <p className={styles.preview_title}>Preview da imagem atual</p>
                        <img src={post.image} alt={post.title} className={styles.image_preview} />
                        <label htmlFor="">
                            <span>Contéudo</span>
                            <textarea name="body" id="body" placeholder='Insira seu conteúdo' value={body} onChange={(e) => setBody(e.target.value)} />
                        </label>
                        <label htmlFor="">
                            <span>Tags</span>
                            <input type="text" name="tags" id="tags" placeholder='Insira as tags separadas por vírgula' value={tags} onChange={(e) => setTags(e.target.value)} />
                        </label>
                        {!response.loading ?
                            <button className='btn'>Editar</button>
                            : <button className='btn' disabled>Aguarde..</button>}
                        {response.error && <p className='error'>{response.error}</p>}
                        {formError && <p className='error'>{formError}</p>}
                    </form>
                </>
            )}
        </div>
    )
}

export default EditPost