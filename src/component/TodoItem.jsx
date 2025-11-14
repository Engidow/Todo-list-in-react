import styles from "./Todoitem.module.css";
function TodoItem({ item, todos, setTodos }) {
  function handelingdelte(item) {
    console.log("the clik butoon is deleted for ", item);
    setTodos(todos.filter((alaab) => alaab !== item));
  }

  function handelingClick(name) {
    const updated = todos.map((todo) =>
      todo.name === name ? { ...todo, done: !todo.done } : todo
    );
    setTodos(updated);
    console.log(todos);
  }

  const className = item.done ? styles.completed : "";

  return (
    <div className={styles.item}>
      <div className={styles.itemName}>
        <span className={className} onClick={() => handelingClick(item.name)}>
          {item.name}
        </span>

        <button
          onClick={() => handelingdelte(item)}
          className={styles.deleteBtn}
        >
          x
        </button>
      </div>

      <hr className={styles.line} />
    </div>
  );
}

export default TodoItem;
