import { useReducer } from "react"
const initialState = []

const TareasReducer = (state = initialState, action = {}) => {
    switch (action.type) {
        case '[TAREAS] Agregar Tarea':
            return [
                ...state,
                action.payload
            ];

        case '[TAREAS] Finalizar Tarea':
            return state.map(tarea => {
                if (tarea.id === action.payload) {
                    return {
                        ...tarea,
                        finalizada: !tarea.finalizada
                    }
                }
                return tarea;
            });

        case '[TAREAS] Eliminar Tarea':
            return state.filter(tarea => tarea.id !== action.payload);

        case '[TAREAS] Borrar Tareas':
            return initialState; 

        default:
            return state;
    }
}

export const listaTareas = () => {

    const [tareas, dispatch, resetField] = useReducer(TareasReducer, initialState)
    const {tareaForm, onInputChange, onResetForm} = useForm({
        tarea: ''
    });

    const agregarTarea = (event) => {
        event.preventDefault();
        if (tareaForm.tarea.length <= 1) return;

        const nuevaTarea = {
            id: new Date().getTime(),
            tarea: tareaForm.tarea,
            finalizada: false,
        };

        const action = {
            type: '[TAREAS] Agregar Tarea',
            payload: nuevaTarea
        }

        dispatch(action);
        onResetForm(); 
    }

    const finalizarTarea = ((id) => {
        const action = {
            type: '[TAREAS] Finalizar Tarea',
            payload: id
        }
        dispatch(action);
    })

    const eliminarTarea = ((id) => {
        const action = {
            type: '[TAREAS] Eliminar Tarea',
            payload: id
        }
        dispatch(action);
    })

    const reset = (() => {
        const action = {
            type: '[TAREAS] Borrar Tareas',
        }
        dispatch(action);
    })

return (
        <>
            <form onSubmit={agregarTarea}>
                <label htmlFor="agregarTarea">Agregar Tarea</label>
                <input 
                    type="text" 
                    className="form-control" 
                    name="tarea" 
                    placeholder="Ingrese tarea" 
                    value={tareaForm.tarea} 
                    onChange={onInputChange} 
                />
                <button type="submit" className="btn btn-primary">Submit</button>
                <button type="button" className="btn btn-danger" onClick={reset}>Borrar</button>
            </form>

            <ul className="list-group">
                {
                    tareas.map( (item) => (
                        <li key={item.id} className="list-group-item d-flex justify-content-between">
                            {item.tarea}
                            <div>
                                <input 
                                    type="checkbox" 
                                    checked={item.finalizada} 
                                    onChange={() => finalizarTarea(item)} 
                                />
                                <button onClick={() => eliminarTarea(item)}>
                                    Eliminar
                                </button>
                            </div>
                        </li>
                    ))
                }
            </ul>
        </>
    )
}