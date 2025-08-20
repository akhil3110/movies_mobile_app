import { useEffect, useState } from "react"

const useFetch = <T>(fetchFunction:  () => Promise<T>, autoFetch = true) => {
    const [data,SetData] = useState<T | null>(null)
    const [loading, setLoading] = useState(false)
    const [error,setError] = useState<Error | null>()


    const fetchData = async () => {
        try {
            setLoading(true)
            setError(null)

            const result =  await fetchFunction();
            SetData(result)

        } catch (error) {
            setError(error instanceof Error ? error : new Error("An errror Accured"))
        } finally {
            setLoading(false)
        }
    }

    const reset = () => {
        SetData(null)
        setLoading(false)
        setError(null)
    }


    useEffect(() => {
        if(autoFetch){
            fetchData()
        }
    },[])


    return {
        data,
        loading,
        error,
        refetch: fetchData,
        reset
    }
}


export default useFetch