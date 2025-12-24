'use client';

import Image from "next/image";

import { useEffect, useState } from "react";
import { predict } from "../lib/calculations";
import { BsInfoCircle } from "react-icons/bs";


import { useSelector, useDispatch } from 'react-redux';
import { updateGridValues } from '@/store/gridValuesSlice';
import { updatePredictedValue } from "@/store/predictedValues";


export default function PlayBox() {

    const dispatch = useDispatch();

    const gridValues = useSelector(state => state.gridValues);
    const [isDrawing, setIsDrawing] = useState(false);
    const predictedValue = useSelector(state => state.predictedValue);
    const [model, setModel] = useState(null);


    const emptyGrid = () => {
        return gridValues.every(num => num == 0);
    }

    // Fetch model.json once when the component mounts
    useEffect(() => {
        fetch("/model.json")
            .then(res => res.json())
            .then(data => setModel(data))
            .catch(err => console.error("Failed to load model:", err));
    }, []);

    // Resets the grid values
    const resetGrid = () => {
        dispatch(updatePredictedValue(-1));
        dispatch(updateGridValues(Array(28 * 28).fill(0)));
    }

    const arrayToGridIndex = (i) => {
        return [Math.floor(i / 28), i % 28];
    }

    const gridToArrayIndex = (i, j) => {
        return 28 * i + j;
    }

    const validIndex = (i, j) => {
        return i >= 0 && i < 28 && j >= 0 && j < 28;
    }

    const editGrid = (grid, i, j) => {
        for (let x = i - 1; x <= i + 1; x++) {
            for (let y = j - 1; y <= j + 1; y++) {
                if (!validIndex(x, y)) continue;
                var distance = (x - i) ** 2 + (y - j) ** 2;
                var new_value = (distance == 0) ? 1 : (distance == 1) ? 0.6 : 0.3;
                var idx = gridToArrayIndex(x, y);
                grid[idx] = Math.max(grid[idx], new_value);
            }
        }
    }

    const handleMouseDown = (index) => {
        setIsDrawing(true);
        updateCell(index);
    };

    const handleMouseUp = () => {
        setIsDrawing(false);
    };

    const handleMouseEnter = (index) => {
        if (isDrawing) updateCell(index);
    };

    const updateCell = (index) => {
        const newGrid = [...gridValues];
        const [i, j] = arrayToGridIndex(index);
        editGrid(newGrid, i, j);
        dispatch(updateGridValues(newGrid));
    };

    const handlePredict = () => {
        if (!model) return;
        const { weights, biases } = model;
        var result = predict(gridValues, weights, biases); // your predict function
        dispatch(updatePredictedValue(result));
    };

    return (
        <div
            className="relative w-full h-auto md:h-150 lg:h-180 pb-10 lg:pb-20 aspect-square flex justify-center items-center bg-white"
            onMouseUp={handleMouseUp}
        >
            <div className="h-auto md:h-[93%] w-290 relative z-10 p-4">
                <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="w-full h-full flex flex-col items-center justify-evenly">
                        <div className="w-full lg:w-[90%] aspect-square flex">
                            <div className="aspect-square w-full h-full p-[0.2rem] border-3 rounded-[0.4rem]">
                                <div className="aspect-square w-full h-full grid gap-[0.05rem] grid-cols-28 grid-rows-28">
                                    {gridValues.map((value, index) => (
                                        <div
                                            key={`draw-board-box-number-${index}`}
                                            className="w-full h-full"
                                            style={{
                                                backgroundColor: `rgb(${value * 255}, ${value * 255}, ${value * 255})`,
                                            }}
                                            onMouseDown={() => handleMouseDown(index)}
                                            onMouseEnter={() => handleMouseEnter(index)}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="flex items-center justify-center w-full h-full">
                        <div className="flex flex-col gap-5 lg:gap-10 w-[95%]">
                            <div className="flex flex-col gap-1 lg:gap-2 text-lg lg:text-2xl font-bold">
                                Steps:
                                <div className="flex flex-col text-[0.85rem] lg:text-[1rem] font-semibold">
                                    <div>1. Draw the digit inside the grid.</div>
                                    <div>2. Click the “Recognize” button to see the digit predicted by the model.</div>
                                    <div>3. Click the “Reset” button to clear the grid and draw again.</div>
                                </div>
                            </div>

                            <div className="text-xl lg:text-3xl font-semibold">
                                {
                                    predictedValue == -1 ? (
                                        <div>Draw a Digit to Recognize</div>
                                    ) : (
                                        <div>Recognized Digit is : <span className="text-blue-500">{predictedValue}</span> </div>
                                    )
                                }

                            </div>

                            <div className="w-full h-[10%] flex items-center justify-center gap-6 sm:gap-12 lg:gap-16">
                                <button
                                    className={`px-6 py-1 rounded-[0.45rem] 
                                                ${emptyGrid() ? "bg-red-400 cursor-not-allowed" : "bg-red-600 cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-100"} text-white font-semibold
                                                shadow-md`}
                                    onClick={emptyGrid() ? null : resetGrid}
                                >
                                    Reset
                                </button>

                                <button
                                    className={`px-6 py-1 rounded-[0.45rem] 
                                                ${emptyGrid() ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-100"} text-white font-semibold
                                                shadow-md`}
                                    onClick={emptyGrid() ? null : handlePredict}
                                >
                                    Recognise
                                </button>
                            </div>

                            <div className="flex flex-col gap-2 text-lg lg:text-xl text-black font-bold">
                                <div className="flex items-center gap-2">
                                    <BsInfoCircle />
                                    Model Limitations:
                                </div>

                                <div className="flex flex-col text-[0.85rem] lg:text-[1rem] font-semibold">
                                    <div className="text-green-800">1. The model recognizes digits 0, 2, 3, 4, and 6 with good accuracy.</div>
                                    <div className="text-black">2. Digit 1 is recognized reasonably well.</div>
                                    <div className="text-red-600">3. The model performs poorly on digits 5, 7, 8 and 9.</div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}






function DefaultData() {
    return (
        <div></div>
    )
}




