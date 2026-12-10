import { useRef, useState, useCallback } from "react"
import { getGifsByQuery } from "../actions/get-gifs-by-query.actions"
import type { Gif } from "../interfaces/gif.interface"

export const useGifs = () => {
    const [gifs, setGifs] = useState<Gif[]>([])
    const [previousSearches, setPreviousSearches] = useState<string[]>([])
    const gifsCache = useRef<Record<string, Gif[]>>({})

    const handleSearchClicked = (text: string) => {
        // if (gifsCache.current[text]) {
        //     setGifs(gifsCache.current[text])
        //     return
        // }
        const cached = gifsCache.current[text]
        if (cached) setGifs(cached)
    }

    const handleSearch = useCallback(async (query: string = '') => {
        const cleanQuery = query.trim().toLowerCase()
        console.log("Se ejecuto handle search de Custom container")
        if (cleanQuery.length === 0) return

        // if (previousSearches.includes(cleanQuery)) return
        // Usa el caché como fuente de verdad, no previousSearches
        if (gifsCache.current[cleanQuery]) {
            setGifs(gifsCache.current[cleanQuery])
            return
        }

        setPreviousSearches(prev => [cleanQuery, ...prev.slice(0, 6)])
        const gifsResponse = await getGifsByQuery(cleanQuery)
        gifsCache.current[cleanQuery] = gifsResponse
        setGifs(gifsResponse)
        console.log("Gifs cache", gifsCache)
    }, [])

    return ({
        gifs,
        previousSearches,
        handleSearchClicked,
        handleSearch
    })


}