import React, { useState } from "react"
import { IoIosAddCircle } from "react-icons/io"
import "./BookOverview.css"

interface Props {
    cover:string, addToLibrary: (i:number) => void,
    number:number, title:string, published:string, inLibrary:boolean
}

const BookOverview: React.FC<Props> = ({ cover, addToLibrary, number, title, published, inLibrary }) => {
    // Teksten som vises kort over omslaget etter et klikk, eller null når den er skjult
    const [feedback, setFeedback] = useState<string | null>(null)
    // Som før: etter et museklikk skjules overlegget til musepekeren forlater omslaget
    const [overlaySuppressed, setOverlaySuppressed] = useState<boolean>(false)

    const add = ():void => {
        setFeedback(inLibrary ? "Allerede i biblioteket!" : "Lagt til i biblioteket!")
        addToLibrary(number)
        setOverlaySuppressed(true)
    }

    return(
        <li className="books">
            <div className="coversection" onMouseLeave={() => setOverlaySuppressed(false)}>
                <img className="cover" src={cover} alt="" />
                <div className={`coveroverlay${overlaySuppressed ? " is-suppressed" : ""}`}>
                    <button
                        type="button"
                        className="addbtn"
                        title="Legg til i bibliotek"
                        aria-label={`Legg ${title} til i biblioteket`}
                        onClick={add}
                    >
                        <IoIosAddCircle aria-hidden="true" focusable="false"/>
                    </button>
                </div>
                <div
                    className={`addedoverlay${feedback ? " is-visible" : ""}`}
                    onAnimationEnd={() => setFeedback(null)}
                    aria-hidden="true"
                >
                    <p className="added">{feedback}</p>
                </div>
            </div>
            <h2 className="title">{title}</h2>
            <p className="published"><b>{published}</b></p>
        </li>
    )}

export default BookOverview
