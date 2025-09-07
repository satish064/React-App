

export default function TodoInput(props) {
  const { handleAddTodo, setNewValue, newValue } = props;

  return (
    <header>
      <input type="text" value={newValue} onInput={(e) => setNewValue(e.target.value)} placeholder="enter your todos..." />
      <button
        onClick={() => {
          handleAddTodo(newValue)
          setNewValue('');
        }}
      >
        Add
      </button>
    </header>
  );
}
