import {useState} from "react"

export const AgregarTarea = ({AgregarTarea}) => {
    const [inputValue, setImputValue] = useState("")
    const onInputChange = (event) => {
        setImputValue(event.target.value)
    }
    const onSubmit = (event) => {
        event.preventDefault()
        AgregarTarea( (arreglo) => [...arreglo,{nombre: inputvalue, visto: false}])
        setInputValue("")
    }
    return (
        <form onSubmit={onsubmit}>
            <input type="text"
            placeholder="Ingrese una tarea"
            value={inputValue}
            onChange={onimputchange}
        />
        </form>
    )
}