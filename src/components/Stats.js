function Stats({ itemsProp }) {
  // Activity 12a - Calculate total items
  const numItems = itemsProp.length;

  // Activity 12b - Calculate packed items and percentage
  const numPacked = itemsProp.filter((item) => item.packed).length;

  const percentage = numItems === 0
    ? 0
    : Math.round((numPacked / numItems) * 100);

  // Activity 12c - Conditional rendering
  return (
    <footer className="stats">
      <em>
        {numItems > 0 && numPacked === numItems
          ? "You got everything!"
          : `You have ${numItems} items in the list. You already packed ${numPacked} (${percentage}%).`}
      </em>
    </footer>
  );
}

export default Stats;