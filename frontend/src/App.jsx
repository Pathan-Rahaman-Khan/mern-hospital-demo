import React from 'react';
import { useEffect, useState } from "react";

const API = (import.meta.env.VITE_API_URL || "https://mern-hospital-demo-y1s9.onrender.com").replace(/\/$/, "");

export default function App() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", gender: "Female", phone: "", reason: "" });
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadPatients() {
    try {
      const response = await fetch(`${API}/api/patients`);
      if (!response.ok) throw new Error("API request failed");
      setPatients(await response.json());
    } catch {
      setMessage("Cannot connect to the API. Check backend URL and deployment.");
    }
  }

  useEffect(() => { loadPatients(); }, []);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function addPatient(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(`${API}/api/patients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not save patient");
      setPatients([data, ...patients]);
      setForm({ name: "", age: "", gender: "Female", phone: "", reason: "" });
      setMessage("Patient added successfully.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function deletePatient(id) {
    if (!window.confirm("Delete this demo patient?")) return;
    try {
      const response = await fetch(`${API}/api/patients/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete patient");
      setPatients(patients.filter(patient => patient._id !== id));
      setMessage("Patient deleted.");
    } catch (error) { setMessage(error.message); }
  }

  const visible = patients.filter(p =>
    `${p.name} ${p.phone} ${p.reason}`.toLowerCase().includes(search.toLowerCase())
  );

  return <main className="shell">
    <header className="hero">
      <div><span className="eyebrow">MERN STACK DEMO</span><h1>Hospital Patient Desk</h1>
      <p>A simple full-stack patient registration application.</p></div>
      <div className="count"><strong>{patients.length}</strong><span>Patients</span></div>
    </header>

    {message && <div className="message" role="status">{message}</div>}

    <section className="panel">
      <h2>Register a patient</h2>
      <form onSubmit={addPatient} className="form">
        <label>Patient name<input name="name" value={form.name} onChange={update} placeholder="e.g. Asha Kumar" required maxLength="80" /></label>
        <label>Age<input name="age" type="number" min="0" max="120" value={form.age} onChange={update} placeholder="Age" required /></label>
        <label>Gender<select name="gender" value={form.gender} onChange={update}><option>Female</option><option>Male</option><option>Other</option></select></label>
        <label>Phone<input name="phone" value={form.phone} onChange={update} placeholder="Phone number" required maxLength="20" /></label>
        <label className="wide">Reason for visit<input name="reason" value={form.reason} onChange={update} placeholder="General check-up" maxLength="300" /></label>
        <button disabled={busy}>{busy ? "Saving..." : "Add patient"}</button>
      </form>
    </section>

    <section className="panel">
      <div className="list-head"><div><h2>Patient records</h2><p>Records saved in MongoDB.</p></div>
        <input className="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search patients..." />
      </div>
      {visible.length === 0 ? <p className="empty">No patient records found. Add a demo patient above.</p> :
        <div className="table-wrap"><table><thead><tr><th>Name</th><th>Age</th><th>Gender</th><th>Phone</th><th>Reason</th><th></th></tr></thead>
        <tbody>{visible.map(p => <tr key={p._id}><td>{p.name}</td><td>{p.age}</td><td>{p.gender}</td><td>{p.phone}</td><td>{p.reason || "—"}</td><td><button className="delete" onClick={() => deletePatient(p._id)}>Delete</button></td></tr>)}</tbody></table></div>}
      <button className="refresh" onClick={loadPatients}>Refresh records</button>
    </section>
    <footer>Learning project only · Do not enter real patient or medical information.</footer>
  </main>;
}
