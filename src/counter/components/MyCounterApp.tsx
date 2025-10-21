
import { useCounter } from "../hooks/useCounter"

export const MyCounterApp = () => {
    const { handleAdd, handleReset, handleSubstract, counter } = useCounter(5)

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1>Counter:{counter}</h1>
            <div style={{ display: 'flex', gap: '10px', marginTop: 20 }}>
                <button onClick={handleAdd}>+1</button>
                <button onClick={handleSubstract}>-1</button>
                <button onClick={handleReset}>Reset</button>

            </div>
        </div>
    )
}
