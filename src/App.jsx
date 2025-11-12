import { use, useState } from "react"


function App() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoggedIn, setLoggedIn] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    try {
      if (username === "raviteja" && password === "7008") {
        setLoggedIn(true);
      } else {
        throw Error
      }
    } catch (error) {
      setError("Incorrect Password");
      setUsername("");
      setPassword("");
    }
  }

  const handleLogout = () => {
    setLoggedIn(false);
  }

 return (
  <div className="app-container">
    {isLoggedIn ? (
      <div className="loggedin">
        <h1>Welcome {username.toUpperCase()}</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>
    ) : (
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button>Login</button>
        <p>{error}</p>
      </form>
    )}
  </div>
);

}

export default App
