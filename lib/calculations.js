import { convertSegmentPathToStaticExportFilename } from "next/dist/shared/lib/segment-cache/segment-value-encoding";

// Rectified Linear Unit function
function ReLU( x ) {
    return ( x > 0 ) ? x : 0;
}

// Calculates activation values for the next layer of the network
function nextActivation( vector, weightMatrix, biasVector, layer) {
    var A = vector.length, B = weightMatrix[0].length;
    if( A != weightMatrix.length ) return -1;
    var output = Array( B );

    for( let i = 0; i < B; i++ ) {
        var total = 0;
        // console.log( "total : ", total );
        for( let j = 0; j < A; j++ ) {
            // if(isNaN(biasVector[i]) ) console.log( "layer, i, j : ", layer, i, j );
            total += ( vector[j] * weightMatrix[j][i] );
        }
        total += biasVector[0][i];
        // console.log( "total : ", total, "bias : ", parseFloat(biasVector[i]) );
        output[i] = ReLU( total );
    }
    // console.log( "end" );
    return output;
}


// Performs forward pass through the network and once activation of output layer is 
// calculated, picks the value with highest confidence as predicted digit
export function predict( inputGrid, weights, biases ) {
    var activationVector = [...inputGrid];
    var weightsCount = weights.length;
    console.log( biases );
    for( let L = 0; L < weightsCount; L++ ) {
        // console.log( activationVector );
        activationVector = nextActivation( activationVector, weights[L], biases[L], L );
    }
    var output = 0, confidence = activationVector[0];
    for( let i = 1; i < activationVector.length; i++ ) {
        if( activationVector[i] > confidence ) {
            output = i;
            confidence = activationVector[i];
        }
    }
    return output;
} 








