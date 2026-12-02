
// Activity 10b and 11b - Receive and pass functions
function PackingList({ itemsProp, onDeleteItem, onUpdateItem }) {
  return (
    <div className="list">
      <ul>
        {itemsProp.map((item) => (
          <Item
            item={item}
            key={item.id}
            onDeleteItem={onDeleteItem}
            onUpdateItem={onUpdateItem}
          />
        ))}
      </ul>
    </div>
  );
}

function Item({ item, onDeleteItem, onUpdateItem }) {
  return (
    <li>
      {/* Activity 11c - Controlled checkbox */}
      <input
        type="checkbox"
        checked={item.packed}
        onChange={() => onUpdateItem(item.id)}
      />

      <span
        style={{
          textDecoration: item.packed ? "line-through" : "none",
        }}
      >
        {item.description} ({item.quantity})
      </span>

      {/* Activity 10c - Delete button */}
      <button onClick={() => onDeleteItem(item.id)}>❌</button>
    </li>
  );
}

export default PackingList;
