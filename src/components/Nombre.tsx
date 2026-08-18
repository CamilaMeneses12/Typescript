import { useState } from "react";

function NameReveal() {
    const [nombres, setNombres] = useState<number[]>([]);

    const handleClick = () => {
        setNombres([...nombres, nombres.length]);
    };

    return (
        <div className="text-center mt-4">
            <button className="btn btn-primary" onClick={handleClick}>
                Mostrar nombre
            </button>

            <div className="mt-3">
                {nombres.map((id) => (
                    <h3 key={id}>Camila Rojas</h3>
                ))}
            </div>
        </div>
    );
}

export default NameReveal;