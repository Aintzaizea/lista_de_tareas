import { TareaIndividual }  from "./TareaIndividual.jsx"


export const ConjuntoTareas = ({ todos, handleDeleteTodo, handleToggleTodo }) => {
  return (
    <div>
      <h2>Mostrar tareas</h2>
      <ul>
        {todos.map((item) => (
          <li key={item.id}>
            <TareaIndividual
              item={item}
              handleDeleteTodo={handleDeleteTodo}
              handleToggleTodo={handleToggleTodo}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

/*<div>
        <h2>Mostrar tareas</h2>
        <ul>
            <li><TareaIndividual/></li>
        </ul>
  </div>*/
