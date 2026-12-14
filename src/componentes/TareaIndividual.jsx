import './TareaIndividual.css';

export const TareaIndividual = ({ item, handleDeleteTodo, handleToggleTodo }) => {
  const {id, tarea, descripcion, done, date}= item;


    /*<div>
      
        <h5>Cocina</h5>
        <p>limpiar cocina</p>
    </div>*/
    
  return (
    <div className="tarea-item">
      <span className={done ? 'tarea-texto finalizada' : 'tarea-texto'}>
        <strong>{tarea}</strong> - {descripcion}
      </span>

      <div className="tarea-botones">
        <button
          onClick={() => handleToggleTodo(id)}
          className={done ? 'btn btn-finalizada' : 'btn btn-pendiente'}
        >
          {done ? 'Finalizada' : 'Pendiente'}
        </button>

        <button
          onClick={() => handleDeleteTodo(id)}
          className="btn btn-eliminar"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
