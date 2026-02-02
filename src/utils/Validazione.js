export const nomeValido = (nome) => /^[a-zA-Z\s]+$/.test(nome.trim());

export const usernameValido = (username) =>
    username.length >= 5 && !isNaN(username[1]) && !isNaN(username[4]);

export const passwordValida = (password) =>
    password.length === 8 && /[A-Z]/.test(password) &&
    /[0-9]/.test(password) &&
    /^[a-zA-Z0-9]+$/.test(password);

export const emailValida = (email) =>
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$/.test(email);

export const etaValida = (eta) => !isNaN(eta) && eta >= 22 && eta <= 100


export const validate = (formData) => {
    const err = {};

    if (!formData.nome) err.nome = "Il nome è obbligatorio";
    else if (!nomeValido(formData.nome))
        err.nome = "Il nome può contenere solo lettere";

    if (formData.cognome && !nomeValido(formData.cognome))
        err.cognome = "Il cognome può contenere solo lettere";

    if (!formData.username) err.username = "Username obbligatorio";
    else if (!usernameValido(formData.username))
        err.username = "Minimo 5 caratteri, 2° e 5° devono essere numeri";

    if (!formData.email) err.email = "Email obbligatoria";
    else if (!emailValida(formData.email)) err.email = "formato email non valido";

    if (!formData.eta) err.eta = "Età obbligatoria";
    else if (!etaValida(formData.eta)) err.eta = "Devi avere almeno 22 anni";

    if (!formData.password) err.password = "Password obbligatoria";
    else if (!passwordValida(formData.password))
        err.password = "8 caratteri, 1 maiuscola, 1 numero, nessun simbolo";

   

    return err;
};