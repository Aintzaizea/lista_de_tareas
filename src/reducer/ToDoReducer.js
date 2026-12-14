
/* cuando son pura lógica (js), los nombres deben ir como camelCase  */
export const todoReducer = (state= [], action) => {
    switch (action.type) { // Aquí evaluamos QUÉ ACCIÓN nos piden hacer (action.type)
        case '[TODO] add todo':
            // action.payload es el objeto { id, tarea, descripcion, done, date }
            return [...state, action.payload];

        case '[TODO] delete todo':
            // action.payload es el id de la tarea a borrar
            return state.filter ((todo) => todo.id !== action.payload);

        case '[TODO] toggle todo':
            // action.payload es el id de la tarea a marcar/desmarcar
            return state.map ((todo) => todo.id === action.payload ? {...todo, done: !todo.done} : todo);

    
        default: return state;
    }
};