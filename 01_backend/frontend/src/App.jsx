import React from "react";
import axios from "axios";
import { useState } from "react";

const App = () => {
  let [username, setUsername] = useState("");
  let [age, setAge] = useState("");
  let [city, setCity] = useState("");

  async function getRes() {
    // const res = await fetch("http://localhost:3000");
    // let data = await res.json();

    axios
      // .get("http://localhost:3000")
      .post("http://localhost:3000",{
        username,
        age,
        city
      })
      .then((e) => {
        console.log(e.data);
      })
      .catch((e) => {
        console.log(e)
      });
  }
  return (
    <div>
      <input
        type="text"
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="text"
        value={age}
        placeholder="age"
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        type="text"
        value={city}
        placeholder="city"
        onChange={(e)=>setCity(e.target.value)}
      />
      <button onClick={() => getRes()}>Send</button>
    </div>
  );
};

export default App;