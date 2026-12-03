import { useState, useEffect } from "react";
import Note from "./components/Note";
// import Notification from './components/Notification'
// import noteService from './services/notes'
import axios from "axios";
import Phone from "./components/Phone";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [showAll, setShowAll] = useState(true);

  const baseUrl = "/api/notes";

  const getNotes = async () => {
    try {
      const getAllNotes = await axios.get(baseUrl);      
      if (getAllNotes.data) {
        setNotes(getAllNotes.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    // noteService.getAll().then((initialNotes) => {
    //   setNotes(initialNotes);
    // });

    getNotes();
  }, []);

  const addNote = (event) => {
    event.preventDefault();
    // const noteObject = {
    //   content: newNote,
    //   important: Math.random() > 0.5,
    // };

    // noteService.create(noteObject).then((returnedNote) => {
    //   setNotes(notes.concat(returnedNote));
    //   setNewNote("");
    // });
  };

  // eslint-disable-next-line no-unused-vars
  const toggleImportanceOf = (id) => {
    // const note = notes.find((n) => n.id === id);
    // const changedNote = { ...note, important: !note.important };

    // noteService
    //   .update(id, changedNote)
    //   .then((returnedNote) => {
    //     setNotes(notes.map((note) => (note.id !== id ? note : returnedNote)));
    //   })
    //   .catch((error) => {
    //     setErrorMessage(
    //       `Note '${note.content}' was already removed from server`,
    //     );
    //     setTimeout(() => {
    //       setErrorMessage(null);
    //     }, 5000);
    //     setNotes(notes.filter((n) => n.id !== id));
    //   });
  };

  const handleNoteChange = (event) => {
    setNewNote(event.target.value);
  };

  const notesToShow = showAll ? notes : notes.filter((note) => note.important);

  console.log({ notesToShow, notes });
  return (
    <>
    <div>
      <h1>Notes</h1>
      {/* <Notification message={errorMessage} /> */}
      <div>
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? "important" : "all"}
        </button>
      </div>
      <ul>
        {notesToShow.map((note) => (
          <Note
            key={note.id}
            note={note}
            toggleImportance={() => toggleImportanceOf(note.id)}
          />
        ))}
      </ul>
      <form onSubmit={addNote}>
        <input value={newNote} onChange={handleNoteChange} />
        <button type="submit">save</button>
      </form>
    </div>

    <Phone />
    </>
  );
};

export default App;
