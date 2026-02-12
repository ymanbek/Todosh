import styled from "styled-components";
import { Button } from "../Button";
import { useState } from "react";

export const TodoForm = ({onAddTodo}) => {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleSubmit = (el) => {
    el.preventDefault();
    if (text.trim() == "") {
      setError("pole ne daljno byt pustym!");
    } else {
      onAddTodo(text)
      setText("");
      setError();
    }
  };

  return (
    <StyledTodoForm onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter new todo"
        value={text}
        onChange={handleChange}
      />
      <Button>Sumbit</Button>

      {error && <StyledErrorText>{error}</StyledErrorText>}
    </StyledTodoForm>
  );
};

const StyledErrorText = styled.p`
  color: red;
`;

const StyledTodoForm = styled.form`
  & {
    margin-bottom: 30px;
  }
  & form {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 30px;
  }
  & input {
    width: 45%;
    height: 30px;
    font-size: 1.3rem;
  }
  & button {
    margin-left: 20px;
    height: 50px;
    cursor: pointer;
    background-color: beige;
    font-size: 1.5rem;
  }
  & button:hover {
    background-color: rgb(240, 240, 155);
  }
  & input {
    padding: 25px 15px;
    border: none;
    border-radius: 5px;
    outline: none;
    display: inline-block;
  }
  & button {
    padding: 10px 15px;
    border: none;
    border-radius: 5px;
  }
`;
