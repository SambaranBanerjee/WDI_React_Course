import PropTypes from "prop-types";
import { useState } from "react";
const appTitle = "counter Application"; //variable in JS
function formatMessage(action, newValue) {
  //functions in JS
  return `${action} (new count: ${newValue})`;
}
const demoArray = [1, 2, 3, 4, 5]; //Array in JS
const squared = demoArray.map((n) => n * n); //map in JS
const squaredMessage = formatMessage("Squared values", squared);
console.log("Squared array example:", squaredMessage);
//PROPS ARE NOTHING BUT WE ARE GOING TO IN THE FORM OF PARENT TO CHILD .
function ActionButton({ label, onClick, color }) {
  return (
    <button
      onClick={onClick}
      style={{
        margin: "10px",
        padding: "20px",
        backgroundColor: color,
        color: "white",
        border: "none",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}
ActionButton.propTypes = {
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
  color: PropTypes.string.isRequired,
};

//History component
function HistoryList({ items }) {
  if (items.length === 0) {
    return <p>No such history found.</p>;
  }
  return (
    <ul style={{ textAlign: "left", margin: "20px auto", width: "200px" }}>
      {items.map((entry, index) => (
        <li key={index}>{entry}</li>
      ))}
    </ul>
  );
}

HistoryList.propTypes = {
  items: PropTypes.array.isRequired,
};
export default function App() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);
  const [showHistory] = useState(true);
  const increment = () => {
    const newValue = count + 1;
    setCount(newValue);
    setHistory([...history, formatMessage("+1", newValue)]);
  };
  const decrement = () => {
    const newValue = count - 1;
    setCount(newValue);
    setHistory([...history, formatMessage("-1", newValue)]);
  };
  const reset = () => {
    setCount(0);
    setHistory([...history, reset, "reset to 0"]);
  };
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{appTitle}</h1>
      <h2>{count}</h2>
      <div>
        <ActionButton label="increment" onClick={increment} color="green" />
        <ActionButton label="decrement" onClick={decrement} color="red" />
        <ActionButton label="Reset" onClick={reset} color="blue" />
      </div>
      {showHistory && <HistoryList items={history} />}
    </div>
  );
}
