
import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

function App() {
  // Activity 9a - Lift the state up
  const [items, setItems] = useState([]);

  // Activity 9c - Add a new item
  function handleAddItems(item) {
    setItems((items) => [...items, item]);
  }

  // Activity 10a - Delete an item
  function handleDeleteItem(id) {
    setItems((items) => items.filter((item) => item.id !== id));
  }

  // Activity 11a - Update the packed status
  function handleUpdateItem(id) {
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  return (
    <div className="app">
      <Logo />

      <Form onAddItems={handleAddItems} />

      <PackingList
        itemsProp={items}
        onDeleteItem={handleDeleteItem}
        onUpdateItem={handleUpdateItem}
      />

      <Stats itemsProp={items} />
    </div>
  );
}

export default App;
