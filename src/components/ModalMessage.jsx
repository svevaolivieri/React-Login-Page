import { useEffect } from 'react';
function ModalMessage({ messaggio, onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();

        }, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="divModalMessage">
            <p>{messaggio}</p>
        </div>
    );
};

export default ModalMessage; 