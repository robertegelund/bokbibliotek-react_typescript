import React, {useState, useRef, useEffect, ChangeEvent, KeyboardEvent} from 'react'
import { IoIosSearch, IoMdCloseCircle } from "react-icons/io"
import BookOverview from "./BookOverview"
import MyLibrary from "./MyLibrary"
import LibraryOpener from "./LibraryOpener"
import knausbooks from "../data/knausbooks"
import { countText } from "../countText"
import "./BookDataAndSearch.css"

interface BookData {
    title: string, cover: string, published:string, description:string
}

type LibraryState = "closed" | "open" | "closing"

const BookDataAndSearch: React.FC = () => {
    const [books, setBooks] = useState<BookData[]>(knausbooks)
    const [libraryBooks, setLibraryBooks] = useState<BookData[]>([])
    const [libraryState, setLibraryState] = useState<LibraryState>("closed")
    const [status, setStatus] = useState<string>("")

    const toggleRef = useRef<HTMLButtonElement>(null)
    const closeRef = useRef<HTMLButtonElement>(null)
    const returnFocus = useRef<boolean>(false)

    const libraryVisible = libraryState !== "closed"
    const isLibraryEmpty = libraryBooks.length === 0

    // Flytt fokus inn i biblioteket når det åpnes, og tilbake til knappen når det lukkes.
    // Gjøres etter render, fordi resten av siden er inert mens biblioteket er åpent.
    useEffect(() => {
        if (libraryState === "open") closeRef.current?.focus()
        if (libraryState === "closed" && returnFocus.current) {
            returnFocus.current = false
            toggleRef.current?.focus()
        }
    }, [libraryState])

    const bookSearch = (e:ChangeEvent<HTMLInputElement>) => {
        // Bruker verdien i feltet direkte, slik at treffene alltid stemmer med det som er skrevet
        const searchString = e.currentTarget.value.toLowerCase()
        const result = knausbooks.filter(knausbook => knausbook.title.toLowerCase().includes(searchString))
        setBooks(result)
        setStatus(`${countText(result.length)} funnet`)
    }

    const showLibrary = ():void => setLibraryState("open")
    const hideLibrary = ():void => setLibraryState("closing")

    const onLibraryAnimationEnd = ():void => {
        if (libraryState === "closing") {
            returnFocus.current = true
            setLibraryState("closed")
        }
    }

    const onLibraryKeyDown = (e: KeyboardEvent<HTMLElement>):void => {
        if (e.key === "Escape") hideLibrary()
    }

    // Tittelen er unik i knausbooks og brukes som bokens identitet
    const isInLibrary = (title:string):boolean => libraryBooks.some(libraryBook => libraryBook.title === title)

    const addToLibrary = (i:number):void => {
        const book = books[i]
        // Samme bok skal bare ligge én gang i biblioteket
        if (isInLibrary(book.title)) {
            setStatus(`${book.title} er allerede i biblioteket.`)
            return
        }
        setLibraryBooks( prev => [...prev, book ] );
        setStatus(`${book.title} er lagt til i biblioteket. Du har ${countText(libraryBooks.length + 1)} i biblioteket.`)
    }

    const removeFromLibrary = (i:number):void => {
        const libraryCopy = [...libraryBooks]
        const [removed] = libraryCopy.splice(i, 1)
        setLibraryBooks(libraryCopy)
        setStatus(`${removed.title} er slettet fra biblioteket. Du har ${countText(libraryCopy.length)} i biblioteket.`)
        // Knappen som ble trykket forsvinner, så fokus flyttes til lukkeknappen
        closeRef.current?.focus()
    }

    return(
        <>
            <main className="bookoverview" inert={libraryVisible}>
                <h1 className="visually-hidden">Karl Ove Knausgårds bøker</h1>
                <div className="searchsection">
                    <LibraryOpener
                        showLibrary={showLibrary}
                        bookCount={libraryBooks.length}
                        libraryOpen={libraryVisible}
                        toggleRef={toggleRef}
                    />
                    <div className="searchbar" role="search">
                        <IoIosSearch className="searchicon" aria-hidden="true" focusable="false"/>
                        <label htmlFor="booksearch" className="visually-hidden">Søk på bok</label>
                        <input id="booksearch" className="booksearch" type="text" placeholder="Søk på bok" onChange={bookSearch} />
                    </div>
                </div>

                <ul className="bookcontainer" aria-label="Bøker">
                    {
                        books.map( (book, i) =>
                            <BookOverview key={book.title} number={i} cover={book.cover} published={book.published} title={book.title} inLibrary={isInLibrary(book.title)} addToLibrary={addToLibrary} />
                    )}
                </ul>
            </main>

            <section
                id="mitt-bibliotek"
                className={`librarycontainer is-${libraryState}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="mitt-bibliotek-tittel"
                hidden={!libraryVisible}
                onAnimationEnd={onLibraryAnimationEnd}
                onKeyDown={onLibraryKeyDown}
            >
                <h2 id="mitt-bibliotek-tittel" className="visually-hidden">Mitt bibliotek</h2>
                <button type="button" className="xclose" onClick={hideLibrary} ref={closeRef} aria-label="Lukk biblioteket">
                    <IoMdCloseCircle aria-hidden="true" focusable="false"/>
                </button>

                {isLibraryEmpty && <p className="library-empty">Ditt bibliotek er tomt</p>}

                <ul className="librarylist">
                    {
                        libraryBooks.map( (libraryBook, i) =>
                            <MyLibrary key={libraryBook.title} number={i} cover={libraryBook.cover} title={libraryBook.title} removeFromLibrary={removeFromLibrary} />
                    )}
                </ul>
            </section>

            <p className="visually-hidden" role="status">{status}</p>
        </>
    )}

export default BookDataAndSearch
