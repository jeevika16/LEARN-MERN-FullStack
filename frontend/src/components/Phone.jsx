import axios from "axios";
import { useState } from "react";

const Phone = () => {
  const [name, setName] = useState("");
  const [number, setNumber] = useState(null);

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "https://learn-mern-fullstack.onrender.com/api/persons",
        {
          name,
          number,
        },
      );
      console.log(response)
    } catch (error) {
      console.log(error.response.data.error);
    }
  };

  return (
    <div>
      <h3>Phonebook</h3>
      <p>add new</p>

      <div>
        <label>name</label>
        <input
          type="text"
          name="name"
          onChange={(e) => setName(e.target.value)}
        ></input>
      </div>
      <div>
        <label>number</label>
        <input
          type="number"
          name="number"
          onChange={(e) => setNumber(e.target.value)}
        ></input>
      </div>
      <button onClick={() => handleSubmit()}>Submit</button>
    </div>
  );
};

export default Phone;
