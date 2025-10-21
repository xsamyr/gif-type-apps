import { useState } from 'react';

export const useCounter = (initialValue: number = 10) => {
    const [counter, setCounter] = useState(initialValue);

    const handleAdd = () => {
        setCounter(counter + 1);
    }
    const handleSubstract = () => {
        setCounter(prev => prev - 1);
    }
    const handleReset = () => {
        setCounter(initialValue);
    }

    return {
        //Values
        counter,
        //methods ,/actions
        handleAdd,
        handleSubstract,
        handleReset,
    }
}
