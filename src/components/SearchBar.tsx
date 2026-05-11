import { useState } from 'react';

interface SearchBarProps {
    onSearch: (search: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
    const [inputValue, setInputValue] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); 
        onSearch(inputValue.trim());
    };

    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="text" 
                placeholder="Buscar Digimon por nombre..." 
                value={inputValue}
                onChange={handleChange} 
            />
            <button type="submit">Buscar</button>
        </form>
    );
};