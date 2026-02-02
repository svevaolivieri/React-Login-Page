import { useState } from "react";
import ModalMessage from "./ModalMessage";
import { validate } from "../utils/Validazione";

function Signin({ onGoToLogin }) {
    const [formData, setFormData] = useState({
        nome: '', cognome: '', username: '', email: '', eta: '', password: ''
    });

    const [errors, setErrors] = useState({});

    const [modal, setModal] = useState(null);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };


    const handleSubmit = () => {

        const errori = validate(formData)

        if (Object.keys(errori).length > 0) {
            setErrors(errori);
            return;
        }

        localStorage.setItem("utente", JSON.stringify(formData));
        setModal("Operazione riuscita");
        setFormData({
            nome: "",
            cognome: "",
            username: "",
            email: "",
            eta: "",
            password: "",
        });



    }

    return (
        <>
            <section>
                <h3>Registrazione</h3>
                {Object.keys(formData).map((field) => (
                    <div key={field}>
                        <input
                            name={field}
                            placeholder={field}
                            value={formData[field]}
                            onChange={handleChange}
                            type={field}
                        />
                        {errors[field] && <p className="error">{errors[field]}</p>}
                    </div>
                ))}

                <button onClick={handleSubmit}>Registrati</button>
                <p>
                    Hai già un account ? Effettua il {""}
                    <a className="link" onClick={onGoToLogin}>
                        Login
                    </a>
                </p>

                {modal && (
                    <ModalMessage
                        messaggio={modal}
                        onClose={() => setModal(null)}
                    />
                )}            </section>
        </>
    );

}

export default Signin;