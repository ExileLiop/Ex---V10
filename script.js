const { useState, useEffect } = React;

function App() {
    const [list, setList] = useState([]);
    const [name, setName] = useState("");

    const getIt = async () => {
        try {
            const res = await fetch('http://localhost:3000/api/routers');
            const d = await res.json();
            setList(d);
        } catch (e) { console.error(e); }
    };

    useEffect(() => { getIt(); }, []);

    const send = async (e) => {
        e.preventDefault();
        if(!name.trim()) return;
        
        const res = await fetch('http://localhost:3000/api/routers', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ m: name })
        });

        if (res.ok) {
            getIt();
            setName("");
        }
    };

    const upd = async (id) => {
        await fetch(`http://localhost:3000/api/routers/${id}`, { method: 'PATCH' });
        getIt();
    };

    return (
        <div className="app-container">
            <h2>Керування роутерами</h2>
            <form className="form-group" onSubmit={send}>
                <input 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="Назва пристрою..."
                />
                <button className="add-btn" type="submit">Додати</button>
            </form>
            <div>
                {list.length > 0 ? list.map(i => (
                    <div key={i.id} className="router-card">
                        <span>{i.m}</span>
                        <button 
                            onClick={() => upd(i.id)} 
                            className={`status-btn ${i.status === 'ON' ? 'on' : 'off'}`}
                        >
                            {i.status}
                        </button>
                    </div>
                )) : <div style={{textAlign:'center'}}>Дані відсутні</div>}
            </div>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);