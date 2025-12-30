import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
export default () => {
  const [t, setT] = useState([]);
  const [v, setV] = useState("");
  const tok = localStorage.getItem("token");
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/tasks", {
        headers: { authorization: tok },
      })
      .then((r) => setT(r.data));
  }, []);
  const a = async () => {
    const r = await axios.post(
      "http://localhost:5000/api/tasks",
      { title: v },
      { headers: { authorization: tok } }
    );
    setT([...t, r.data]);
    setV("");
  };
  return (
    <div className="card">
      <h2>Tasks</h2>
      <input
        placeholder="New task"
        value={v}
        onChange={(e) => setV(e.target.value)}
      />
      <button onClick={a}>Add</button>
      <ul>
        {t.map((x) => (
          <li key={x._id}>{x.title}</li>
        ))}
      </ul>
    </div>
  );
};
