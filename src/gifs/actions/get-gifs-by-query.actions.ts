import axios from "axios"
import type { GiphyResponse } from "../interfaces/giphy.response"
import type { Gif } from "../interfaces/gif.interface"

export const getGifsByQuery = async (query: string): Promise<Gif[]> => {
    // const url = `https://api.giphy.com/v1/gifs/search?api_key=Nok1xKGfxbub0uwRhmpEmd91dH56inWr&q=${query}&limit=1&offset=0&rating=g&lang=en&bundle=messaging_non_clip`
    const axiosUrl = 'https://api.giphy.com/v1/gifs/search'
    // fetch(url)
    //     .then(respond => respond.json())
    //     .then(data => {
    //         console.log(data)
    //     })
    const response = await axios.get<GiphyResponse>(axiosUrl, {
        params: {
            q: query,
            limit: 10,
            lang: 'es',
            api_key: 'Nok1xKGfxbub0uwRhmpEmd91dH56inWr'
        }
    })

    return response.data.data.map(gif => ({
        id: gif.id,
        title: gif.title,
        url: gif.images.original.url,
        width: Number(gif.images.original.width),
        height: Number(gif.images.original.height),
    }))
}