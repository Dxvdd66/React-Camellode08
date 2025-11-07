import {useState} from 'react'
import { AgregarTarea } from './components/AgregarTarea'

const Items = ({nombre, visto}) => {
  return (
    <li classname="blanco">{nombre} {visto ? "✅":"❌"}</li>
  )
}

export const ListadoApp = () => {
  const addTask = () => {
    setArreglo([...arreglo, {nombre: "Tarea nueva", visto: false}])
  }
  let ListadoSecciones =[
    {nombre: "Instalaciones necesarias", visto: true},
    {nombre: "Uso de vite", visto: true},
    {nombre: "Componentes", visto: true},
    {nombre: "Variables en JSX", visto: true},
    {nombre: "Props", visto: true},
    {nombre: "Eventos", visto: true},
    {nombre: "useState", visto: true},
    {nombre: "Redux", visto: false},
    {nombre: "customHooks", visto: false},
  ]
  const [arreglo, setArreglo] = useState(listadoSecciones)

  return (
    <>
    <h1>Listado de temas del curso</h1>
    <ol>
      {arreglo.map( (item => <Items key={item.nombre} nombre={item.nombre} visto={item.visto}></Items>))}
    </ol>
  
  <button onClick={()=> addTask}>Agregar Tarea</button>

  </>
  )
}
