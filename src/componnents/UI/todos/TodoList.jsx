import styled from "styled-components";
import { TodoItem } from "./TodoItem";

export const TodoList = ({ todos, onToggleTodo}) => {
  return (
    <StyledTodoList>
      {todos.map((todo) => (
        <TodoItem todo={todo} key={todo.id} onToggleTodo={onToggleTodo}/>
      ))}
    </StyledTodoList>
  );
};

const StyledTodoList = styled.div`
  & {
    padding: 10px;
  }
`;
