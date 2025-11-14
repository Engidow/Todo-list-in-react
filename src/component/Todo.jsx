import { useState } from "react";
import Form from "./form";
import Footer from "./Footer";
import Todolist from "./Todolist";

function Todo() {
  const [todos, setTodos] = useState([]);
  const completedtask = todos.filter((todo) => todo.done).length;
  const Totaltodos = todos.length;
  return (
    <div>
      <Form todos={todos} setTodos={setTodos} />
      <Todolist todos={todos} setTodos={setTodos} />
      <Footer completedtask={completedtask} Totaltodos={Totaltodos} />
    </div>
  );
}

export default Todo;
