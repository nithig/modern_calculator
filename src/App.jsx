import React, { useEffect } from 'react'

const App = () => {
    useEffect(() => {
        const inputField = document.getElementById('input');
        const outputField = document.getElementById('output');

        inputField.focus();

        inputField.addEventListener('input', () => {
            inputField.value = inputField.value.replace(/[a-zA-Z]/g, '');
            outputField.value = '';
        });

        inputField.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                performCalc();
            }
        });

        // Cleanup listeners on unmount
        return () => {
            inputField.removeEventListener('input', () => {
                outputField.value = '';
            });
            inputField.removeEventListener('keydown', () => {});
        };
    }, []);

    const handleClick = (e) => {
        const inputField = document.getElementById('input');
        inputField.value += e.target.innerText;
    }

    const performCalc = () => {
        const inputField = document.getElementById('input');
        const outputField = document.getElementById('output');
        const operation = inputField.value;

        if (!operation.trim()) {
            outputField.value = "";
            return;
        }
        outputField.value = eval(operation);
    }

    const handleClear = () => {
        const inputField = document.getElementById('input');
        const outputField = document.getElementById('output');
        inputField.value = '';
        outputField.value = '';
    }

    return (
        <div className='App'>
            <header className='App-header'>
                <h1>Calculator</h1>
            </header>
            <div className="fields">
                <input id="input" className='input-1' type="text" placeholder="" />
                <input id="output" className='input-2' type="text" placeholder="" disabled />
            </div>
            <div className='buttons'>
                <button onClick={handleClick} className='btn'>/</button>
                <button onClick={handleClick} className='btn'>*</button>
                <button onClick={handleClick} className='btn'>-</button>
                <button onClick={handleClick} className='btn'>+</button>
                <button onClick={handleClick} className='btn'>1</button>
                <button onClick={handleClick} className='btn'>2</button>
                <button onClick={handleClick} className='btn'>3</button>
                <button onClick={handleClick} className='btn'>4</button>
                <button onClick={handleClick} className='btn'>5</button>
                <button onClick={handleClick} className='btn'>6</button>
                <button onClick={handleClick} className='btn'>7</button>
                <button onClick={handleClick} className='btn'>8</button>
                <button onClick={handleClick} className='btn'>9</button>
                <button onClick={handleClick} className='btn'>0</button>
                <button onClick={handleClear} className='btn'>C</button>
                <button onClick={performCalc} className='btn'>=</button>
            </div>
        </div>
    )
}

export default App