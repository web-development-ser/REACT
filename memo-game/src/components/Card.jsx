import React, { useState } from "react";

// children, icon... - Recebemos na função tudo que é passado para o componente ao ser chamado:
export const Card = ({ card, onClick }) => {
    return (
        <button style={style} onClick={() => onClick(card)}>
            {card.showing ? card.icon : '?'}
        </button>
    );
};

const style = {
    backgroundColor: '#676767',
    fontSize: '3em',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '16px',
    border: '1px solid #1A1A1A',
    cursor: 'pointer'
};