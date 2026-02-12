import { FaCheck, FaEdit } from "react-icons/fa";
import { RiDeleteBin2Line, RiTodoFill } from "react-icons/ri";
import styled from "styled-components";
export const TodoItem = ({ todo, onToggleTodo }) => {
  const { id, value, date, isCompleted } = todo;
  return (
    <StyledTodoItem
      key={id}
      className={isCompleted === true ? "completedTodo" : ""}
    >
      <StyledTodoIcon className="todoIcon" />
      <StyledTodoText>{value}</StyledTodoText>
      <StyledTodoDate>{date}</StyledTodoDate>

      <StyledDeleteIcon className="deleteIcon" />
      <StyledEditIcon />
      <StyledCheckIcon className="checkIcon" onClick={() => onToggleTodo(id)} />
    </StyledTodoItem>
  );
};

const StyledTodoItem = styled.div`
  display: flex;
  align-items: center;
  padding: 10px 20px;
  margin: 15px 0;
  font-size: 1.5rem;
  border-radius: 5px;
  border: 2px solid #555;
  color: #112d49;
  background-color: #fbfef9;

  &.completedTodo {
    background-color: unset;
    border-color: gray;
    color: gray;
  }

  &.completedTodo .todoIcon,
  &.completedTodo .checkIcon,
  &.completedTodo .deleteIcon {
    color: gray;
  }
`;

const StyledTodoText = styled.p`
  width: 100%;
  text-align: left;
`;
const StyledTodoDate = styled.p`
  font-size: 15px;
  color: gray;
`;

const StyledTodoIcon = styled(RiTodoFill)`
  font-size: 30px;
  margin-right: 10px;
  color: teal;
`;

const StyledDeleteIcon = styled(RiDeleteBin2Line)`
  cursor: pointer;
  padding: 0 7px;
  font-size: 45px;
  transition: 0.3s;

  &:hover {
    color: red;
    cursor: pointer;
    transform: scale(1.1);
  }
`;

const StyledEditIcon = styled(FaEdit)`
  cursor: pointer;
  padding: 0 7px;
  font-size: 43px;
  transition: 0.3s;

  &:hover {
    color: blue;
    cursor: pointer;
    transform: scale(1.1);
  }
`;

const StyledCheckIcon = styled(FaCheck)`
  cursor: pointer;
  padding: 0 7px;
  font-size: 43px;
  transition: 0.3s;

  &:hover {
    color: green;
    cursor: pointer;
    transform: scale(1.1);
  }
`;
