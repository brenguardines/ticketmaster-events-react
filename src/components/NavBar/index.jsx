import { useState } from "react";

const NavBar = ({ onSearch }) => {
    const [search, setSearch] = useState('');

    const handleInputChange = (evt) => {
        setSearch(evt.target.value);
    };

    const hanldeInputKeyDown = (evt) => {
        if (evt.key === 'Enter'){
            onSearch(search);
        }
    };

    return (
        <div>
            <p>Mi Boleteria</p>
            <input
                placeholder="Busca tu evento favorito"
                onChange={handleInputChange}
                onKeyDown={hanldeInputKeyDown}
                value={search}
            />
        </div>
    );
}

export default NavBar;