
export const Form = ({ handleNewTodo }) => {
    const handleSubmit = async (ev) => {
        ev.preventDefault();

        /*capturar imput de tarea individual y otro de descripicion*/
        const tarea = ev.target.tarea.value.trim();
        const descripcion = ev.target.descripcion.value.trim();

        if (!tarea) return;

        handleNewTodo(tarea, descripcion);
        ev.target.reset();
    };



    return (
        <div>
            <h2>Añadir tarea</h2>
            <form onSubmit={handleSubmit} action="">
                <input type="text" name="tarea" id="tarea" placeholder="tarea" />
                <textarea name="descripcion" id="descripcion" placeholder="descripción" />
                <button type="submit">Añadir</button>
            </form>
        </div>
    )
}
