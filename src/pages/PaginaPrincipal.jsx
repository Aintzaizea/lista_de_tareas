import { ConjuntoTareas } from "../componentes/ConjuntoTareas.jsx";
import { Form } from "../componentes/Form.jsx";
import { useTodoList } from "../hooks/useTodoList";


export const PaginaPrincipal = () => {
    const { todos, handleNewTodo, handleDeleteTodo, handleToggleTodo } = useTodoList();

    return (

        <>
            <h1>Lista de tareas</h1>
            <Form handleNewTodo={handleNewTodo} />
            <section>
                <ConjuntoTareas
                    todos={todos}
                    handleDeleteTodo={handleDeleteTodo}
                    handleToggleTodo={handleToggleTodo}
                />
            </section>
        </>
    );
            
}

/*<h1>Lista de tareas</h1>
            <Form/>
            <section>
                <ConjuntoTareas/>
            </section>*/