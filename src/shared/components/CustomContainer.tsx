import { GifsContainer } from "../../gifs/components/GifsContainer"
import { PreviousSearches } from "./PreviousSearches"
import { SearchContainer } from "./SearchContainer"
import { useGifs } from "../../gifs/hooks/useGifs"

export function CustomContainer() {
    const { gifs, previousSearches, handleSearchClicked, handleSearch } = useGifs()
    console.log("Se renderizo Custom Container")

    return (
        <main>
            <SearchContainer onQuery={handleSearch} />
            <PreviousSearches searches={previousSearches} onSearchClicked={handleSearchClicked} />
            <GifsContainer gifs={gifs} />
        </main>
    )
}