const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let routers = [
    { id: 1, m: "TP-Link Archer C6", status: "ON" },
    { id: 2, m: "Asus RT-AX58U", status: "OFF" }
];

app.get('/api/routers', (req, res) => {
    res.json(routers);
});

app.post('/api/routers', (req, res) => {
    const newItem = {
        id: Date.now(),
        m: req.body.m,
        status: "OFF"
    };
    routers.push(newItem);
    res.status(201).json(newItem);
});

app.patch('/api/routers/:id', (req, res) => {
    const id = parseInt(req.params.id);
    routers = routers.map(r => 
        r.id === id ? { ...r, status: r.status === "ON" ? "OFF" : "ON" } : r
    );
    res.sendStatus(204);
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});