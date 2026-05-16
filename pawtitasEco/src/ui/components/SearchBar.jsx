import { useState } from 'react';
import { AppContext } from '../../application/context/AppContext';
import { useContext } from 'react';

export function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const { products } = useContext(AppContext);

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <form onSubmit={handleSearch} className="w-full">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Busca pañales para tu mascota..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input input-bordered flex-1"
        />
        <button type="submit" className="btn btn-primary">
          🔍 Buscar
        </button>
      </div>
    </form>
  );
}
