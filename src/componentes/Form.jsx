
export const Form = () => {
    const handleSubmit = async (ev) => {
        ev.preventDefault();
        ev.target.reset();
    }



    return (
        <div>
            <h2>Añadir tarea</h2>
            <form onSubmit={handleSubmit} action="">
                <input type="textarea" name="tarea" id="tarea" placeholder="tarea" />
                <textarea name="descripcion" id="descripcion" placeholder="descripción" />
                <button type="submit">Añadir</button>
            </form>
        </div>
    )
}
