import { useReducer } from 'react';
import { useLocalStorage} from './useLocalStorage.js';
import {todoReducer} from '../reducer/todoReducer.js';

const inicio = () => {
    return JSON.parse (localStorage.getItem('todos')) || [];

};

export const useTodoList = () => {
    const [todos, dispatch] = useReducer(todoReducer, [], inicio);

    useLocalStorage ('todos', todos);

    const handleNewTodo = (tarea, descripcion) => {
    const nuevaTarea = {
      id: Date.now(),
      tarea,
      descripcion,
      done: false,
      date: new Date().toLocaleDateString(),
    };

    dispatch({
      type: '[TODO] add todo',
      payload: nuevaTarea,
    });
  };

    const handleDeleteTodo = (id) => {
        dispatch({
            type:'[TODO] delete todo',
            payload: id,
        });
    };

    const handleToggleTodo = (id) => {
        dispatch({
            type:'[TODO] toggle todo',
            payload: id,
        });
    };

    return{
        todos,
        handleNewTodo,
        handleDeleteTodo,
        handleToggleTodo,
    };
};
