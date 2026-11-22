import { Suspense } from "react"
import Link from "next/link"
import { getNotes } from "../services/notes"

type SearchParams = Promise<{ important?: string }>

const NotesContent = async ({ searchParams }: { searchParams: SearchParams }) => {
    const { important } = await searchParams
    const showImportant = important === "true"
    const allNotes = getNotes()
    const notes = showImportant
        ? allNotes.filter((note) => note.important)
        : allNotes

    return (
        <>
            <div>
                <Link href={showImportant ? "/notes" : "/notes?important=true"}>
                    {showImportant ? "show all" : "show important only"}
                </Link>
            </div>
            <ul>
                {notes.map((note) => (
                    <li key={note.id}>
                        <Link href={`/notes/${note.id}`}>{note.content}</Link>
                        {note.important && <strong> (important)</strong>}
                    </li>
                ))}
            </ul>
        </>
    )
}

const Notes = ({ searchParams }: { searchParams: SearchParams }) => {
    return (
        <div>
            <h2>Notes</h2>
            <Suspense fallback={<p>Loading notes...</p>}>
                <NotesContent searchParams={searchParams} />
            </Suspense>
        </div>
    )
}

export default Notes
