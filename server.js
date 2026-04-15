const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let data = [
    { id: 1, m: "TP-Link Archer C6", status: "ON" },
    { id: 2, m: "Asus RT-AX58U", status: "OFF" }
];

app.get('/api/routers', (req, res) => {
    res.json(data);
});

app.post('/api/routers', (req, res) => {
    const { m } = req.body;
    if (!m || m.length < 3) {
        return res.status(400).json({ error: "Помилка: назва занадто коротка" });
    }
    const n = { id: Date.now(), m, status: "OFF" };
    data.push(n);
    res.status(201).json(n);
});

app.patch('/api/routers/:id', (req, res) => {
    const item = data.find(r => r.id === parseInt(req.params.id));
    if (item) {
        item.status = item.status === "ON" ? "OFF" : "ON";
        res.json(item);
    } else {
        res.status(404).send();
    }
});

app.listen(3000);