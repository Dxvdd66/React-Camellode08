import { useState } from "react"

export const useForm = (initialForm = {}) => {

    const [formState, setFormState] = useState(initialForm)

    const oninputchange = ({target}) =>{
        const {name, value} = target;
        setFormState({
            ...formState,
            [name]: value
        })
    }
}

    const resetField = (field) => {
        setFormState({
            ...formState,
            [field]: ""
        })
    }

    return {
        ...formState,
        oninputchange,
        resetfield
    }