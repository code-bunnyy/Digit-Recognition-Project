import { createSlice } from '@reduxjs/toolkit'

const predictedValueSlice = createSlice( {
    name: 'predicted_value',
    initialState: -1,
    reducers: {
        updatePredictedValue: (state, action) => {
            return action.payload;
        }    
    }
} );


export const { updatePredictedValue } = predictedValueSlice.actions;
export default predictedValueSlice.reducer;