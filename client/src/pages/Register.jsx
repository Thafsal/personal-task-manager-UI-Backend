import React from "react";
import { useState } from "react";
import axios from "axios";
export default () => {
  const [e, setE] = useState("");
  const [p, setP] = useState("");
  const r = async () => {
    await axios.post("http://localhost:5000/api/auth/register", {
      email: e,
      password: p,
    });
    location = "/";
  };
  return (
    <div className="card">
      <h2>Register</h2>
      <input placeholder="Email" onChange={(e) => setE(e.target.value)} />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setP(e.target.value)}
      />
      <button onClick={r}>Register</button>
    </div>
  );
};
