import React, {useState, useEffect} from "react";

function App() {
  const [userName, setUserName] = useState("Guest");
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    document.title = `Welcome, ${userName}`;
  }, [userName]);

  useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users/1")
     .then((response) => response.json())
     .then(data => {
      setUserData(data);
     }). catch(error => console.error("Error fetching user:", error));
    }, []);

    useEffect(() => { 
      const handleWindowClick = () => {
        console.log("Window clicked!");
      };
      // Add event listener
      window.addEventListener("click", handleWindowClick);
      
      // Cleanup function to remove event listener
      return () => {
        window.removeEventListener("click", handleWindowClick);
      };
    }, []);
  return (
    <div>
      <h1>Hello, {userNam}!</h1>
      <input
      type ="text"
      value = {userName}
      onChange = {(e) => setUserName} />

      {userData && (
        <div>
          <h2>User Info </h2>
          <p>Name: {userData.name}</p>
          <p>Email: {userData.email}</p>
        </div>
      )}
    </div>
  );
}

export default App;