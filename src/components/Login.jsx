import { useState } from "react";
import ModalMessage from "../components/ModalMessage";

import { usernameValido, passwordValida } from "../utils/Validazione";

function Login({ onGoToRegister }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [modal, setModal] = useState('');
    const handleLogin = (e) => {
        e.preventDefault();

        const utenteSalvato = JSON.parse(localStorage.getItem('utente'));

        if (!usernameValido(username) || !passwordValida(password)) {
            setModal("Formato credenziali non valido");

        }
        if (utenteSalvato && utenteSalvato.username === username && utenteSalvato.password === password
        ) {
            setModal("Operazione riuscita");

        } else {
            setModal("Utenza inesistente");
        }
    }
    return (
        <>
            <section>
                <form onSubmit={handleLogin}>
                    <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type="submit" onClick={handleLogin}>Login</button>
                </form>
                <p>
                    Non hai un account? Allora {''}
                    <a href="#" className="link" onClick={onGoToRegister}>
                    Registrati
                </a>
                </p>
                {modal && (
                    <ModalMessage
                        messaggio={modal}
                        onClose={() => setModal(null)}
                    />
                )}
            </section >
        </>
    )
}
export default Login;


