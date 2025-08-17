import React, {useState} from "react";
import "./style.css";

export default function App() {
  const [items, setItems] = useState([])
  const [input, setInput] = useState("")

  const handler = () => {
    if(input.length <= 0) return;
    setItems([...items, input]);
    setInput("")
  }
  const deleteItem = (index) => {
    console.log("deleted")
    const updatedItems = items.filter((_, i) => i !== index); 
    setItems(updatedItems);
  }

  return (
    <div>
      <h3>Item List</h3>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter item"
          data-testid="input-field"
        />
        <button onClick={handler}>
          Add Item
        </button>
        <ul>
          {items.map((item, index) => (
            <li key={index} >
              {item}
              <button class= "btn" onClick={() => deleteItem(index)}>Delete</button>
            </li>
          ))}
        </ul>
    </div>
  );
}
