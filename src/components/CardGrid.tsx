import type { Digimon } from "../types/Digimon";
import { CardItem } from "./CardItem";

interface CardGridProps {
    digimons: Digimon[];
}

export const CardGrid = ({ digimons }: CardGridProps) => {
    if (digimons.length === 0) {
        return <p>No se encontraron Digimons.</p>;
    }
    
    return (
        <div className="card-grid">
            {digimons.map((digimon) => (
                <CardItem
                    key={digimon.name}
                    digimon={digimon}
                />
            ))}
        </div>
    );
};