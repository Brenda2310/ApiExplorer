import type { Digimon } from "../types/Digimon";
import { SearchBar } from "./SearchBar";
import { CardGrid } from "./CardGrid";
import { TagHistory } from "./TagHistory";

interface CustomMainProps {
    digimons: Digimon[];
    onSearch: (value: string) => void;
    previousSearches: string[];
}

export const CustomMain = ({ digimons, onSearch, previousSearches }: CustomMainProps) => {
    return (
        <main>
            <SearchBar onSearch={onSearch} />
            <TagHistory previousSearches={previousSearches} onTagClick={onSearch} />
            <CardGrid digimons={digimons} />
        </main>
    );
};