import { useState } from "react"

const useFetch = <T>(fetchFunction:  () => Promise<T>, autoFetch = true) => {
    const [data,SetData] = useState<T | null>(null)
    const [loading, setLoading] = useState(false)
    const [error,setError] = useState<Error | null>()


    const fetchData = async () => {
        try {
            
        } catch (error) {
            
        }
    }
}