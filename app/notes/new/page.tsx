import { Suspense } from "react"
import { createNote } from "../../actions/notes"
import { getUsers } from "../../services/users"

const UserSelect = async () => {
    const users = await getUsers()

    return (
        <select name="userId" required>
            {users.map((user) => (
                <option key={user.id} value={user.id}>
                    {user.name}
                </option>
            ))}
        </select>
    )
}

const NewNote = () => {
    return (
        <div>
            <h2>Create a new note</h2>
            <form action={createNote}>
                <div>
                    <label>
                        Content
                        <input type="text" name="content" required />
                    </label>
                </div>
                <div>
                    <label>
                        User
                        <Suspense fallback={<span> loading users...</span>}>
                            <UserSelect />
                        </Suspense>
                    </label>
                </div>
                <div>
                    <label>
                        <input type="checkbox" name="important" />
                        Important
                    </label>
                </div>
                <button type="submit">Create</button>
            </form>
        </div>
    )
}

export default NewNote
