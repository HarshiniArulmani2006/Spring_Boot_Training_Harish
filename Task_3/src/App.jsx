import { useState, useEffect, useMemo } from "react";
// CHILD COMPONENT
function Child(props) {
  return (
    <div>
      <h2>Child Component</h2>
      <h3>Number from Parent: {props.number}</h3>
      <h3>Double Number: {props.doubleNumber}</h3>
      <h3>Message: {props.message}</h3>
    </div>
  );
}
// PARENT COMPONENT
function App() {
  // 1. useState
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);
  // 2. useEffect
  const [message, setMessage] = useState("Welcome!");
  useEffect(() => {
    setMessage("Number changed to " + number);
  }, [number]);
  // 3. useMemo
  const doubleNumber = useMemo(() => {
    return calculateDouble(number);
  }, [number]);
  // Theme styling
  const themeStyles = {
    backgroundColor: dark ? "green" : "white",
    color: dark ? "white" : "green",
    padding: "20px"
  };
  return (
    <div style={themeStyles}>
      <h1>Home Page</h1>
      <h3>Enter Number:</h3>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />
      <br /><br />
      <button onClick={() => setDark((prevDark) => !prevDark)}>
        Theme Change
      </button>
      <h2>Parent Component Output</h2>
      <h3>Number: {number}</h3>
      <h3>Double Number: {doubleNumber}</h3>
      <h3>{message}</h3>
      <hr />
      {/* Passing data through Props */}
      <Child
        number={number}
        doubleNumber={doubleNumber}
        message={message}
      />
    </div>
  );
}
function calculateDouble(num) {
  for (let i = 0; i < 1000000000; i++) {
  }
  return num * 2;
}
export default App;