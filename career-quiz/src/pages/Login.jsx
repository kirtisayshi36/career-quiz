import { useState } from "react";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");
  return (
    <div className="card center">
      <h1>PathFinder</h1>
      <p>Find the business career that fits you.</p>
      <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) onLogin(name.trim()); }}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your first name" />
        <button className="btn" type="submit">Start</button>
      </form>
    </div>
  );
}
