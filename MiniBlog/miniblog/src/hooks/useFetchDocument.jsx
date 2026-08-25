import { useState, useEffect } from "react";
import { db } from "../firebase/config";
import { collection, query, orderBy, where, onSnapshot } from "firebase/firestore";

export const useFetchDocument = (docCollection, search = null, uid = null) => {
    const [documents, setDocuments] = useState(null)
    const [error, setError] = useState('')
    const [cancelled, setCancelled] = useState(false)
    const [loading, setLoading] = useState(null)

    useEffect(() => {
        async function loadData() {
            if (cancelled) return

            setLoading(true)
            const collectionRef = await collection(db, docCollection)
            try {
                let q
                if (search) {
                    q = await query(collectionRef, where("tagsArrays", "array-contains", search), orderBy('createdAt', 'desc'))
                } else if (uid) {
                    q = await query(collectionRef, where("uid", "==", uid), orderBy('createdAt', 'desc'))
                } else {
                    q = await query(collectionRef, orderBy('createdAt', 'desc'))
                }
                await onSnapshot(q, (querySnapShot) => {
                    setDocuments(querySnapShot.docs.map((doc) => ({
                        id: doc.id,
                        ...doc.data(),
                    })))
                })
            } catch (error) {
                console.log(error)
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [docCollection, search, uid, cancelled])

    useEffect(() => {
        return () => setCancelled(true)
    }, [])

    return { documents, loading, error }

}