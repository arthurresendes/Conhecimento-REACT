import { useState, useEffect } from "react";
import { db } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";

export const useFetchDoc = (docCollection, id) => {
    const [document, setDocument] = useState(null)
    const [error, setError] = useState('')
    const [cancelled, setCancelled] = useState(false)
    const [loading, setLoading] = useState(null)

    useEffect(() => {
        async function loadDoc() {
            if (cancelled) return
            setLoading(true)
            try {
                const docRef = await doc(db, docCollection, id)
                const docSnap = await getDoc(docRef)
                setDocument(docSnap.data())
            } catch (error) {
                console.log(error)
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        loadDoc()
    }, [docCollection, id, cancelled])

    useEffect(() => {
        return () => setCancelled(true)
    }, [])

    return { document, loading, error }

}