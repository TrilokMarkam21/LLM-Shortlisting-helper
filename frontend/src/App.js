import React, { useState } from 'react';

function App() {
  const [jd, setJd] = useState('');
  const [cvs, setCvs] = useState('');
  const [results, setResults] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const cvArr = cvs.split('---');
    const res = await fetch('http://localhost:5000/shortlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ job_desc: jd, cvs: cvArr })
    });
    setResults(await res.json());
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Binocs AI Role Shortlisting Demo (MERN)</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={jd}
          onChange={e => setJd(e.target.value)}
          placeholder="Job Description"
          rows={5} cols={60}
        /><br />
        <textarea
          value={cvs}
          onChange={e => setCvs(e.target.value)}
          placeholder="CVs, each separated by ---"
          rows={10} cols={60}
        /><br />
        <button type="submit">Shortlist</button>
      </form>
      <pre>{results && JSON.stringify(results, null, 2)}</pre>
    </div>
  );
}

export default App;
