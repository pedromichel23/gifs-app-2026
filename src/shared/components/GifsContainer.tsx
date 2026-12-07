import { GifCard } from "./GifCard"
import type { Gif } from "../../gifs/interfaces/gif.interface"

interface GifsContProps {
    gifs?: Gif[]
}


export function GifsContainer({ gifs = [] }: GifsContProps) {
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