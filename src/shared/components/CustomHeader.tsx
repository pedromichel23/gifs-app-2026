interface CustomHeaderProps {
    title: string;
    description?: string;
}

export function CustomHeader({ title, description }: CustomHeaderProps) {
    return (
        <header className="contentCenter">
            <h1>{title}</h1>
            {description && <p>{description}</p>}
        </header>
    )
}