// src/components/RandomNumber.tsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/store";

const RandomNumber: React.FC = () => {
  const numbers = useSelector((state: RootState) => state.randomNumbers);
  const dispatch = useDispatch();

  const handleGenerate = () => {
    const random = Math.floor(Math.random() * 100); // số từ 0 - 99
    dispatch({ type: "ADD_RANDOM_NUMBER", payload: random });
  };

  return (
    <div>
      <h2>{JSON.stringify(numbers)}</h2>
      <button onClick={handleGenerate}>Generate Random Number</button>
    </div>
  );
};

export default RandomNumber;
