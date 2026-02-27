import { Todo } from '../Interfaces/todo';
import { useRef, useState } from 'react';

interface Props {
  onAddTodo: (todo: Todo) => void;
}

const SideBar = ({ onAddTodo }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState('');

  const handleAddTodo = () => {
    //if (inputRef.current) {
      onAddTodo({
        id: Date.now(),
        title,
        description: '',
        status: 'pending',
      });
      setTitle('');
    //}
  };

  return (
    <>
      <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} className='bg-white text-black' />
      <button type='button' onClick={handleAddTodo} className='bg-black text-white'>
        Add
      </button>
    </>
  );
};

export default SideBar;
