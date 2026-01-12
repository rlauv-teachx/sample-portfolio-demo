import { useState } from "react";

// Hobby data with icons (placeholder icons for now)
const hobbies = [
    { id: "wordle", name: "Wordle", icon: "W" },
    { id: "vgen", name: "VGen", icon: "V" },
    { id: "other", name: "Other", icon: "•" },
];

function Hobbies() {
    const [activeHobby, setActiveHobby] = useState("wordle");
    const [showAdminModal, setShowAdminModal] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        // TODO: Implement proper authentication
        // This is a placeholder - actual auth should be server-side
        console.log("Admin login attempted");
        setIsAdmin(false); // Placeholder - will be setIsAdmin(true) when auth is implemented
        setShowAdminModal(false);
    };

    const getActiveHobbyName = () => {
        const hobby = hobbies.find((h) => h.id === activeHobby);
        return hobby ? hobby.name : "";
    };

    return (
        <main className="hobbies-page">
            <header>
                <h1>My Hobbies & Daily Activities</h1>
            </header>

            <div className="hobbies-layout">
                {/* Left Sidebar - Hobby List */}
                <aside className="hobby-sidebar">
                    <h2>Activities</h2>
                    <ul className="hobby-list">
                        {hobbies.map((hobby) => (
                            <li
                                key={hobby.id}
                                className={`hobby-list-item ${activeHobby === hobby.id ? "active" : ""}`}
                                onClick={() => setActiveHobby(hobby.id)}
                            >
                                <div className="hobby-icon">{hobby.icon}</div>
                                <span>{hobby.name}</span>
                            </li>
                        ))}
                    </ul>
                </aside>

                {/* Main Content Area */}
                <div className="hobby-content">
                    <h2>{getActiveHobbyName()}</h2>

                    <div className="activity-list">
                        <p className="placeholder">
                            [{getActiveHobbyName()} feed integration - to be
                            implemented]
                        </p>
                    </div>
                </div>
            </div>

            {/* Admin Toggle Button */}
            <button
                className="admin-toggle"
                onClick={() => setShowAdminModal(true)}
                title="Admin"
            >
                ⚙
            </button>

            {/* Admin Modal */}
            {showAdminModal && (
                <div
                    className="admin-modal-overlay"
                    onClick={() => setShowAdminModal(false)}
                >
                    <div
                        className="admin-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {!isAdmin ? (
                            <>
                                <h2>Admin Login</h2>
                                <form onSubmit={handleLogin}>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        placeholder="Enter admin password"
                                    />
                                    <div className="admin-modal-buttons">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowAdminModal(false)
                                            }
                                        >
                                            Cancel
                                        </button>
                                        <button type="submit">Login</button>
                                    </div>
                                </form>
                            </>
                        ) : (
                            <>
                                <h2>Add New Entry</h2>
                                <form onSubmit={(e) => e.preventDefault()}>
                                    <input
                                        type="text"
                                        placeholder="Entry title"
                                    />
                                    <textarea placeholder="Entry content"></textarea>
                                    <div className="admin-modal-buttons">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowAdminModal(false)
                                            }
                                        >
                                            Cancel
                                        </button>
                                        <button type="submit">Add Entry</button>
                                    </div>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}
        </main>
    );
}

export default Hobbies;
