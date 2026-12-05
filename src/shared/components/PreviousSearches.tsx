interface PrevSearProps {
    searches: string[];
    onSearchClicked: (text: string) => void;
}

export function PreviousSearches({ searches, onSearchClicked }: PrevSearProps) {
    return (
        <section className="previousSearches">
            <h2>Busquedas previas</h2>
            <ul className="previousSearchesList">
                {
                    searches.map(search => <li key={search} onClick={() => onSearchClicked(search)}>{search}</li>)
                }
            </ul>
        </section>
    )
}