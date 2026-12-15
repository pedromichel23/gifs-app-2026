interface GifProps {
    url: string;
    title: string;
    width: number;
    height: number;
}

export function GifCard({ url, title, width, height }: GifProps) {
    return (
        <article className="gifCard">
            <img src={url} alt={title} />
            <h3>{title}</h3>
            <p>{width}x{height} (1.5mb) </p>
        </article>
    )
}