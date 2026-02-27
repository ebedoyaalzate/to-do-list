'use client';

import TodoList from './components/TodoList';
import SideBar from './components/SideBar';
import './page.css';
import useTodo from './hooks/useTodo';
import { Todo } from './Interfaces/todo';

export default function Home() {
  const { todos, setTodos } = useTodo();

  const handleAddTodo = (todo: Todo) => {
    setTodos((prevTodos) => [...prevTodos, todo]);
  };

  const handleDeleteTodo = (id: number) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return (
    <div className='flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black'>
      <main className='flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start'>
        <TodoList todos={todos} onDeleteTodo={handleDeleteTodo} />
        <SideBar onAddTodo={handleAddTodo} />
      </main>
    </div>
  );
}
