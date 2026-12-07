import { GifsContainer } from "./GifsContainer"
import { PreviousSearches } from "./PreviousSearches"
import { SearchContainer } from "./SearchContainer"
import { useState } from "react"
import { getGifsByQuery } from "../../gifs/actions/get-gifs-by-query.actions"
import type { Gif } from "../../gifs/interfaces/gif.interface"

export function CustomContainer() {
    console.log("Se renderizo Custom Container")
    const [gifs, setGifs] = useState<Gif[]>([])
    const [previousSearches, setPreviousSearches] = useState<string[]>([])

    const handleSearchClicked = (text: string) => {
        console.log(text)
    }

    const handleSearch = async (query: string) => {
        const cleanQuery = query.trim().toLowerCase()
        console.log("Se ejecuto handle search de Custom container")
        console.log(cleanQuery)
        if (cleanQuery.length === 0) return
        if (previousSearches.includes(cleanQuery)) return
        setPreviousSearches([cleanQuery, ...previousSearches.slice(0, 6)])
        const gifsResponse = await getGifsByQuery(query)
        console.log(gifsResponse)
        setGifs(gifsResponse)
    }

    return (
        <main>
            <SearchContainer onQuery={handleSearch} />
            <PreviousSearches searches={previousSearches} onSearchClicked={handleSearchClicked} />
            <GifsContainer gifs={gifs} />
        </main>
    )
}