import type { Digimon } from "../types/Digimon";

interface CardItemProps {
    digimon: Digimon;
}

export const CardItem = ({ digimon }: CardItemProps) => {
    return (
        <div className="card">
            <h3>{digimon.name}</h3>
            <div className="card-img-wrapper">
            <img src={digimon.img} alt={`Imagen de ${digimon.name}`}/>
            </div>
            <p>Nivel: {digimon.level}</p>
        </div>
    );
};