import React from "react"
import { IoIosBook } from "react-icons/io"
import { countText } from "../countText"
import "./LibraryOpener.css"

interface Props {
    bookCount: number,
    showLibrary: () => void,
    libraryOpen: boolean,
    toggleRef: React.Ref<HTMLButtonElement>
}

const LibraryOpener: React.FC<Props> = ({ bookCount, showLibrary, libraryOpen, toggleRef }) => {
    return(
        <div className="library-opener">
            <button
                type="button"
                className="mylibrary"
                onClick={showLibrary}
                aria-expanded={libraryOpen}
                aria-controls="mitt-bibliotek"
                ref={toggleRef}
            >
                <IoIosBook className="bookicon" aria-hidden="true" focusable="false"/>
                <span className="bookcount" aria-hidden="true">{bookCount}</span>
                Mitt bibliotek
                <span className="visually-hidden">, {countText(bookCount)}</span>
            </button>
        </div>
    )
}

export default LibraryOpener
