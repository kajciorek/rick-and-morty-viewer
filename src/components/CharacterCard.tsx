import React from 'react';
import type { Character } from '../types/types';
import './CharacterCard.css';

interface CharacterCardProps {
    character: Character;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
    const getStatusClass = (status: Character['status']) => {
        switch (status) {
            case 'Alive':
                return 'status-alive';
            case 'Dead':
                return 'status-dead';
            default:
                return 'status-unknown';
        }
    };

    return (
        <div className="character-card">
            <img src={character.image} alt={character.name} className="character-image" />
            <div className="character-details">
                <h2 className="character-name">{character.name}</h2>

                <div className="status-indicator">
                    <span className={`status-dot ${getStatusClass(character.status)}`}></span>
                    <span className="status-text">{character.status} - {character.species}</span>
                </div>

                <div className="detail-section">
                    <span className="detail-label">Last known location:</span>
                    <p className="detail-value">{character.location.name}</p>
                </div>

                <div className="detail-section">
                    <span className="detail-label">First seen in:</span>
                    <p className="detail-value">{character.origin.name}</p>
                </div>
            </div>
        </div>
    );
};

export default CharacterCard;