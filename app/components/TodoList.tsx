import { Todo } from '../Interfaces/todo';

interface Props {
  todos: Todo[];
  onDeleteTodo: (id: number) => void;
}

const TodoList = ({ todos, onDeleteTodo }: Props) => {
  return (
    <div>
      {todos.map((todo) => (
        <div key={todo.id}>
          {todo.title}
          <button onClick={() => onDeleteTodo(todo.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
