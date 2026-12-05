import { GifsContainer } from "./GifsContainer"
import { PreviousSearches } from "./PreviousSearches"
import { SearchContainer } from "./SearchContainer"
import { mockGifs } from "../../mock-data/gifs.mock"
import { useState } from "react"
import { getGifsByQuery } from "../../gifs/actions/get-gifs-by-query.actions"

export function CustomContainer() {
    console.log("Se renderizo Custom Container")
    const [previousSearches, setPreviousSearches] = useState(['Goku', 'Saitama', 'Vegueta'])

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
        const gifs = await getGifsByQuery(query)
        console.log(gifs)
    }

    return (
        <main>
            <SearchContainer onQuery={handleSearch} />
            <PreviousSearches searches={previousSearches} onSearchClicked={handleSearchClicked} />
            <GifsContainer gifsArr={mockGifs} />
        </main>
    )
}