// Backend skeleton (Node.js + Express) - index.js
// This file is a minimal starting point. Replace mssql config with your SQL Server settings.
// To run: npm init -y; npm i express mssql cors dotenv
// Then: node index.js

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/ping', (req, res) => res.json({ ok: true, time: new Date() }));

// Sample endpoint: list ofertas (mock)
app.get('/api/ofertas', (req, res) => {
  res.json([
    { id: '1', title: 'Director/a Comercial', department: 'Comercial', location: 'Madrid', description: 'Demo' },
    { id: '2', title: 'Directora/o Financiera/o', department: 'Finanzas', location: 'Remoto', description: 'Demo' }
  ]);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Server listening on', PORT));
