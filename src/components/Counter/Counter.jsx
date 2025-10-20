import React, { useState, useCallback } from "react";
import ChildButton from "./ChildButton";

const Counter = () => {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        setCount((prev) => prev + 1);
    }, []);
     console.log("ререндер Counter");
    return (
        <div style={{ padding: 15}}>
            <h3>Счётчик: {count}</h3>
            <ChildButton onClick={handleClick} label="Увеличить счётчик" />
        </div>
    );
};

export default Counter;


