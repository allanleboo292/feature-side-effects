import React, {useState, useEffect} from "react";

function App() {
  const [userName, setUserName] = useState("Guest");

  useEffect(() => {
    document.title = `Welcome, ${userName}`;
  }, [userName]);
  return (
    <div>
      <h1>Hello, {userNam}!</h1>
      <input
      type ="text"
      value = {userName}
      onChange = {(e) => setUserName} />
    </div>
  );
}

export default App;