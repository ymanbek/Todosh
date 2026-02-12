import styled from "styled-components";

import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { useState } from "react";
import { TodoActions } from "./TodoActions";

export const TodoApp = () => {
  const [todos, setTodos] = useState([]);

  const handleAddTodo = (text) => {
    const newTodo = {
      value: text,
      date: new Date().toLocaleDateString(),
      isCompleted: false,
      id: crypto.randomUUID(),
    };
    setTodos([...todos, newTodo]);
  };

  const handleToggleTodo = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            isCompleted: !todo.isCompleted,
            date: new Date().toLocaleString(),
          };
        }
        return todo;
      })
    );
  };

  const completedTodoCount = todos.filter((todo) => {
    return todo.isCompleted;
  }).length;

  return (
    <StyledTodoApp>
      <h1>Todo App</h1>

      <TodoForm onAddTodo={handleAddTodo} />

      {!!todos.length && <TodoActions />}

      <TodoList todos={todos} onToggleTodo={handleToggleTodo} />

      {completedTodoCount > 0 && (
        <h2>
          You have to completed {completedTodoCount}
          {completedTodoCount > 1 ? " todos" : " todo"}
        </h2>
      )}
    </StyledTodoApp>
  );
};

const StyledTodoApp = styled.div`
  & {
    text-align: center;
    max-width: 600px;
    margin: 0 auto;
  }

  h1 {
    font-size: 2.2rem;
    magin: 25px 0 40px 0;
  }
`;
