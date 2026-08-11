import React from 'react'
import styles from './Home.module.css'
import { useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'


const Home = () => {
    const [query, setQuery] = useState('')
    const [posts] = useState([])

    const handleSubmit = (e) => {
        e.preventDefault()
    }

    return (
        <div className={styles.home}>
            <h1>Veja nossos posts mais recenters</h1>
            <form action="" className={styles.search_form}>
                <input type="text" name="" id="" placeholder='Busque por tags' onChange={(e) => setQuery(e.target.value)} value={query} />
                <button className='btn btn-dark'>Pesquisar</button>
            </form>
            <div>
                <h1>Posts...</h1>
                {posts && posts.length === 0 && (
                    <div className={styles.noposts}>
                        <p>Não foram encontrado os posts</p>
                        <Link to='/post/create' className='btn'>Criar primeiro post</Link>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Home