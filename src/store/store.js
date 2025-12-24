import { configureStore } from '@reduxjs/toolkit';
import gridValuesReducer from './gridValuesSlice';
import predictedValueReducer from './predictedValues';

export const store = configureStore({
    reducer: { 
        gridValues: gridValuesReducer,
        predictedValue: predictedValueReducer    
    },
})
