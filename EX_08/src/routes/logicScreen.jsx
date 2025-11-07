import { useForm } from "../hooks/useForm"; // Assuming this is the correct path for the custom hook
import { UsuarioContext } from "../context/usuarioContext";
import { useContext } from "react";

export const LoginScreen = () => {

    const initialForm = {
        nombre: '',
        tecnologia: '',
        email: '',
        redes: '',
    }

    const {formState, nombre, tecnologia, email, redes, onInputChange, onResetForm} = useForm(initialForm);
    const {setUsuario} = useContext(UsuarioContext);

    const onSubmit = (e) => {
        e.preventDefault();
        setUsuario(formState);
        onResetForm();
    }

    return (
        <>
            <form className="container" onSubmit={onSubmit}>
                <div className="mb-3">
                    <label htmlFor="nombre" className="form-label">Nombre</label>
                    <input type="text" className="form-control" name="nombre" value={nombre} onChange={onInputChange} />
                </div>

                <div className="mb-3">
                    <label htmlFor="tecnologia" className="form-label">Tecnologia</label>
                    <input type="text" className="form-control" name="tecnologia" value={tecnologia} onChange={onInputChange} />
                </div>

                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" name="email" value={email} onChange={onInputChange} />
                </div>

                <div className="mb-3">
                    <label htmlFor="redes" className="form-label">Redes</label>
                    <input type="text" className="form-control" name="redes" value={redes} onChange={onInputChange} />
                </div>

                <button type="submit" className="btn btn-primary">Registrar</button>
            </form>
        </>
    )
}