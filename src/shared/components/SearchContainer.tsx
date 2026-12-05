import { useEffect, useState, type KeyboardEvent } from "react";

interface SearchContainerProps {
    onQuery: (query: string) => void;
}

export function SearchContainer({ onQuery }: SearchContainerProps) {
    const [query, setQuery] = useState('')

    // Patron Debounce
    useEffect(() => {
        if (query.trim().length === 0) return
        console.log("Se ejecuto use effect")
        const timeOutId = setTimeout(() => {
            console.log("Se ejecuto onQuery de useEffect")
            onQuery(query)
        }, 850)

        return () => {
            clearTimeout(timeOutId)
        }
    }, [query, onQuery])

    const handleSearch = () => {
        console.log("Se ejecuto handle search")
        console.log("Se ejecuto onQuery de hableSearch de useEffect")
        onQuery(query)
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key == 'Enter') {
            handleSearch()
        }
    }

    return (
        <section className="searchContainer">
            <input
                type="text"
                placeholder="Buscar gifs"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleKeyDown}
            />
            <button onClick={handleSearch}>Buscar</button>
        </section>
    )
}