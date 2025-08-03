const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { getShortlist } = require('./openaiUtils');
const app = express();
app.use(cors());
app.use(express.json());

app.post('/shortlist', async (req, res) => {
    const { job_desc, cvs } = req.body;
    try {
        const result = await getShortlist(job_desc, cvs);
        res.json({ shortlisted: result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

if (process.env.NODE_ENV !== 'test') {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
}
module.exports = app;
