import React, { useState, useEffect, useCallback } from 'react';
import CharacterCard from './CharacterCard';
import type { Character, ApiResponse } from '../types/types';
import './CharacterList.css';

const API_URL = 'https://rickandmortyapi.com/api/character';

const CharacterList: React.FC = () => {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [nextPageUrl, setNextPageUrl] = useState<string | null>(API_URL);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCharacters = useCallback(async (url: string) => {
        if (!url) return;

        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Błąd HTTP: ${response.status}`);
            }
            const data: ApiResponse = await response.json();

            setCharacters(prev => [...prev, ...data.results]);
            setNextPageUrl(data.info.next);

        } catch (err) {
            if (err instanceof Error) {
                setError(`Nie udało się pobrać danych: ${err.message}`);
            } else {
                setError('Wystąpił nieznany błąd.');
            }
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCharacters(API_URL);
    }, [fetchCharacters]);


    const handleLoadMore = () => {
        if (nextPageUrl) {
            fetchCharacters(nextPageUrl);
        }
    };

    return (
        <div className="character-list-container">
            {error && <p className="error-message">❌ {error}</p>}

            <div className="character-grid">
                {characters.map((character) => (
                    <CharacterCard key={character.id} character={character} />
                ))}
            </div>

            <div className="pagination-area">
                {isLoading && <p className="loading-message">Loading...</p>}

                {nextPageUrl && !isLoading && (
                    <button onClick={handleLoadMore} className="load-more-button">
                        Load More
                    </button>
                )}

                {!nextPageUrl && !isLoading && characters.length > 0 && (
                    <p className="no-more-data">That's all characters.</p>
                )}
            </div>
        </div>
    );
};

export default CharacterList;