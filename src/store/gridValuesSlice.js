import { createSlice } from '@reduxjs/toolkit'

const gridValuesSlice = createSlice( {
    name: 'grid_values',
    initialState: Array(28 * 28).fill(0),
    reducers: {
        updateGridValues: (state, action) => {
            return action.payload;
        }    
    }
} );


export const { updateGridValues } = gridValuesSlice.actions;
export default gridValuesSlice.reducer;





