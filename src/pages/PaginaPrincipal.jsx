import { ConjuntoTareas } from "../componentes/ConjuntoTareas"
import { Form } from "../componentes/Form"
export const PaginaPrincipal = () => {



    return (

        <>
            <h1>Lista de tareas</h1>
            <Form/>
            <section>
                <ConjuntoTareas/>
            </section>
            
        </>

    )
}

