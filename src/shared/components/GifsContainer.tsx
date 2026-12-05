import { GifCard } from "./GifCard"
import type { Gif } from "../../mock-data/gifs.mock"
import { useState } from "react"

interface GifsContProps {
    gifsArr?: Gif[]
}


export function GifsContainer({ gifsArr = [] }: GifsContProps) {
    const [gifs, setGifs] = useState(gifsArr)
    return (
        <section className="gifsContainer">
            {
                gifs.map(gif => (
                    <GifCard key={gif.id} url={gif.url} title={gif.title}
                        width={gif.width} height={gif.height}
                    />
                ))
            }
        </section>
    )
}