function App() {
    const [loggedIn, setLoggedIn] = React.useState(false);
    const [username, setUsername] = React.useState("");
    const [condition, setCondition] = React.useState("");
    const [medication, setMedication] = React.useState("");
    const [allergy, setAllergy] = React.useState("");
    const [records, setRecords] = React.useState([]);

    function handleLogin() {
        if (username.trim() === "") {
            alert("Enter username to continue");
            return;
        }
        setLoggedIn(true);
    }

    function saveRecord() {
        if (!condition || !medication || !allergy) {
            alert("Fill all fields before saving!");
            return;
        }

        const newRecord = { condition, medication, allergy };
        setRecords([...records, newRecord]);

        setCondition("");
        setMedication("");
        setAllergy("");
    }

    return (
        <div className="container">
            {!loggedIn ? (
                <>
                    <h1>Patient Login</h1>
                    <input
                        type="text"
                        placeholder="Enter Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <button onClick={handleLogin}>Login</button>
                </>
            ) : (
                <>
                    <h1>Patient Dashboard</h1>
                    <p><strong>Welcome:</strong> {username}</p>

                    <h3 className="section-title">Enter Health Record</h3>
                    <input
                        type="text"
                        placeholder="Health Condition"
                        value={condition}
                        onChange={(e) => setCondition(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Medication"
                        value={medication}
                        onChange={(e) => setMedication(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Allergy"
                        value={allergy}
                        onChange={(e) => setAllergy(e.target.value)}
                    />
                    <button onClick={saveRecord}>Save Record</button>

                    <h3 className="section-title">Saved Records</h3>
                    {records.map((rec, index) => (
                        <div key={index} className="record-card">
                            <div className="record-title">Health Record #{index + 1}</div>
                            <p><strong>Condition:</strong> {rec.condition}</p>
                            <p><strong>Medication:</strong> {rec.medication}</p>
                            <p><strong>Allergy:</strong> {rec.allergy}</p>
                        </div>
                    ))}
                </>
            )}
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById("root"));
