import React from 'react';
import GuessPegs from './GuessPegs'
import GuessScore from './GuessScore'

const GuessRow = props => (
    <div className='component'>
        Guess Row {props.num}
        <GuessPegs />
        <GuessScore />
    </div>
);

export default GuessRow;