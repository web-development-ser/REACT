import React, { useState } from "react";
import { Card } from "./Card";

const icons = [
    '🤑', '🧑‍💻', '😍', '😊', '😎', '😶‍🌫️', '😬', '😰'
];

const getCards = () => {
    console.log("Teste")
    // Pega essa array - duplica (...):
    return [...icons, ...icons]
        // Embaralha os valores:
        .sort(() => Math.random() - 0.5)
        .map((icon, index) => ({
            index,
            icon,
            showing: false,
            select: false,
            matched: false
        }));
};

export const Board = () => {
    // <Card icon={123}>A</Card> Passando props entre compoenentes.
    const [cards, setCards] = useState(getCards());

    function onClick (card) {
        const cardIndex = cards.findIndex(c => c.index === card.index);
        cards[cardIndex].showing = !cards[cardIndex].showing;
        setCards([...cards]);
    };

    return (
        <div style={style}>
            <button style={styleResetButton} onClick={() => setCards(getCards())}>
                Recomeçar
            </button>
            {
                cards.map((card, index) => <Card key={index} card={card} onClick={onClick} />)
            }
        </div>
    );
};

const style = {
    backgroundColor: '#2F2F2F',
    flexGrow: 1, // Oculpa todo o espaço disponivel.
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gridTemplateRows: 'repeat(4, 1fr)',
    gap: '1em',
    padding: '1em'
};

const styleResetButton = {
    position: 'absolute',
    right: '1em',
    top: '1em',
    padding: '1em',
    borderRadius: '8px',
    cursor: 'pointer'

};