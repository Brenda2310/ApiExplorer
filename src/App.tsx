import "./App.css";
import { useEffect, useState } from "react";
import type { Digimon } from "./types/Digimon";
import { fetchDigimons } from "./services/digimonService";
import { CustomMain } from "./components/CustomMain";
import { CustomHeader } from "./components/CustomHeader";
import { CustomFooter } from "./components/CustomFooter";

function App() {
  const [allDigimons, setAllDigimons] = useState<Digimon[]>([]);
  const [digimons, setDigimons] = useState<Digimon[]>([]);
  const [previousSearches, setPreviousSearches] = useState<string[]>([]);

  useEffect(() => {
    async function getDigimons() {
      const data = await fetchDigimons();
      setAllDigimons(data);
      setDigimons(data);
    }
    getDigimons();
  }, []);

  const handleSearch = (query: string) => {
    query = query.trim().toLowerCase();

    if (query.length === 0) {
      setDigimons(allDigimons);
      return;
    }

    const filtered = allDigimons.filter((d) =>
      d.name.toLowerCase().includes(query)
    );
    setDigimons(filtered);

    if (previousSearches.includes(query)) return;
    const current = previousSearches.slice(0, 7);
    current.unshift(query);
    setPreviousSearches(current);
  };


  return (
    <>
      <CustomHeader title="Digimon Explorer" subtitle="Explorá tus Digimons favoritos"/>
      <CustomMain digimons={digimons} onSearch={handleSearch} previousSearches={previousSearches} />
      <CustomFooter />
    </>
  );
}

export default App;
