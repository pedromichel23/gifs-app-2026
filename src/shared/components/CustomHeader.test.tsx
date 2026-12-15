import { describe, expect, test } from "vitest"
import { render, screen } from "@testing-library/react"
import { CustomHeader } from "./CustomHeader"

describe('CustomHeader', () => {
    const title = 'Test Title'
    test('should render the title correctly', () => {
        render(<CustomHeader title={title} />)
        expect(screen.getByText(title)).toBeDefined()
    })

    test('should render the description correctly', () => {
        const description = 'Test Description'
        render(<CustomHeader title={title} description={description} />)
        // screen.debug()
        expect(screen.getByText(description)).toBeDefined()
        expect(screen.getByRole('paragraph')).toBeDefined()
        expect(screen.getByRole('paragraph').innerHTML).toBe(description)
    })

    test('should not render the description when not provided', () => {
        const { container } = render(<CustomHeader title={title} />)
        // screen.debug()
        const headerElement = container.querySelector('.contentCenter')

        const h1 = headerElement?.querySelector('h1')
        expect(h1?.innerHTML).toBe(title)

        const p = headerElement?.querySelector('p')
        expect(p).toBeNull()


    })
})