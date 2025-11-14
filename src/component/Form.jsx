import { useState } from "react";
import styles from "./form.module.css";
function Form({ todos, setTodos }) {
  // const [todo, setTodo] = useState("");
  const [todo, setTodo] = useState({ name: "", done: false });

  function handleSubmit(e) {
    e.preventDefault();
    setTodos([...todos, todo]);
    setTodo({ name: "", done: false });
  }
  return (
    <form className={styles.Todoform} onSubmit={handleSubmit}>
      <input
        className={styles.inputka}
        onChange={(e) => setTodo({ name: e.target.value, done: false })}
        value={todo.name}
        type="text"
        placeholder="Enter Todo Item"
      />
      <button className={styles.btn} type="submit">
        Add
      </button>
    </form>
  );
}

export default Form;
