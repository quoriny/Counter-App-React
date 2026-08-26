import {useState} from 'react'

function Counter(){
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    }

    const decrement = () => {
        setCount(count - 1);
    }

    const reset = () => {
        setCount(0);
    }

    return(
        <div className="container">
            <p id="counter">{count}</p>

            <div id='btn-container'>
                <button onClick={increment} className="btn">Increment</button>
                <button onClick={reset} className="btn">Reset</button>
                <button onClick={decrement} className="btn">Decrement</button>
            </div>
        </div>
    );
}

export default Counter