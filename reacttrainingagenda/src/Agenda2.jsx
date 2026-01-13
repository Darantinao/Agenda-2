import React, { useState } from 'react';

function Agenda2() {

    const [name, setName] = useState('Guest');
    const [age, setAge] = useState(0);
    const [isEmployed, setIsEmployed] = useState(false);

    const [counter, setCounter] = useState(0);
    
    const updateName = () => {
        setName('Michael');
    }
    
    const updateAge = () => {
        setAge(age + 1);
    }
    
    const toggleEmploymentStatus = () => {
        setIsEmployed(!isEmployed);
    }

    const incrementCounter = () => {
        setCounter(counter + 1);
    }
    const decrementCounter = () => {
        setCounter(counter - 1);
    }
    const resetCounter = () => {
        setCounter(0);
    }

    return (
        <div className = 'card'>
            <h1>Agenda 2</h1>
                <p>Name: {name}</p>
                <button onClick={updateName}>Click Me</button>
                <p>Age: {age}</p>
                <button onClick={updateAge}>Click Me</button>
                <p>Employed: {isEmployed ? 'Yes' : 'No'}</p>
                <button onClick={toggleEmploymentStatus}>Toggle Employment Status</button>

                <p>Counter: {counter}</p>
                <button onClick={decrementCounter}>Decrement</button>
                <button onClick={resetCounter}>Reset</button>
                <button onClick={incrementCounter}>Increment</button>
        </div>
    );
}
export default Agenda2;