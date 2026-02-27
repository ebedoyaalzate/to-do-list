import { useState } from 'react';
import { INITIAL_TODO } from '../constants/todo';

function useTodo() {
  const [todos, setTodos] = useState(INITIAL_TODO);
  return { todos, setTodos };
}

export default useTodo;
