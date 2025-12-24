'use client';

import React from 'react';

import CodeBlock from './CodeBlock';
import CodePageTextBlock from './CodePageTextBlock';

export default function CodePage() {
    return (
        <div className='flex flex-col items-center w-full min-h-screen'>
            <div className='w-[85%] lg:w-220 min-h-screen pb-28'>
                <CodePageTextBlock
                    Heading='Importing Required Libraries'
                >
                    <b>NumPy</b> is imported to handle numerical operations and array-based computations efficiently.
                    The <b>json</b> module is used to read, write, and manipulate data in <b>JSON</b> format.
                    <b>Pandas</b> is imported to work with structured data using DataFrames for easy analysis and processing.
                </CodePageTextBlock>
                <CodeBlock
                    code={`import numpy as np
import json
import pandas as pd`}
                />

                <CodePageTextBlock Heading='Loading CSV Data'>
                    Read the <code className="px-1 bg-gray-200 border border-gray-300 rounded">.csv</code> file into a DataFrame for analysis.
                </CodePageTextBlock>

                <CodeBlock
                    code={`train_data = pd.read_csv('/path/to/your/data.csv')`}
                />


                <CodePageTextBlock Heading='Defining Neural Network Layers'>
                    We specify the size of each layer in the network and calculate the total number of layers for building the model.
                </CodePageTextBlock>

                <CodeBlock
                    code={`layer_sizes = [784, 16, 16, 16, 16, 16, 10]
number_of_layers = len(layer_sizes)`}
                />



                <CodePageTextBlock Heading='Initializing Weights and Biases'>
                    We create empty lists for weights and biases. For each layer, weights are initialized randomly with proper scaling, and biases are set to zeros. This prepares the network for forward and backward passes.
                </CodePageTextBlock>

                <CodeBlock
                    code={`weights = []
biases = []
for i in range(number_of_layers - 1):
    in_dim  = layer_sizes[i]
    out_dim = layer_sizes[i + 1]
    weights.append(np.random.randn(in_dim, out_dim) * np.sqrt(1 / in_dim))
    biases.append(np.zeros((1, out_dim)))`}
                />


                
                <CodePageTextBlock Heading='Defining ReLU Activation'>
                    <b>ReLU (Rectified Linear Unit)</b> sets all negative values to zero and keeps positive values unchanged. It introduces <b>non-linearity</b>, helping the neural network learn complex patterns.
                </CodePageTextBlock>

                <CodeBlock
                    code={`def ReLU( array ):
  l = array.shape[1]
  output = np.zeros((1, l))
  for i in range(l):
    output[0, i] = max(0, array[0, i])
  return output`}
                />



                <CodePageTextBlock Heading='Setting Training Parameters'>
                        We define the <b>Learning Rate (LR)</b> to control how fast the network learns. The <code className="px-1 bg-gray-200 border border-gray-300 rounded">training_rows</code> determines how much data we use from whole dataset per epoch. The <b>Normalization Value (255)</b> scales input pixel values to a <b>0–1</b> range. Finally, <code className="px-1 bg-gray-200 border border-gray-300 rounded">number_of_epochs</code> sets how many times the network sees the full dataset during training.
                </CodePageTextBlock>

                <CodeBlock
                    code={`LR = 0.04 # Learning Rate
training_rows = 35000  # datapoint from row 0 to "training_rows" are used for training the model, rest of the datapoints are used for testing.
normalization_value = 255
number_of_epochs = 25`}
                />


                        
                <CodePageTextBlock Heading='Training the Neural Network'>
                    For each epoch and training sample, we create a target output showing the correct digit. The input pixel values are scaled to a <b>0–1</b> range. We pass the data through all layers using <b>ReLU</b> activation. Then we calculate the error and send it backward to adjust the weights and biases, so the network learns to predict digits correctly.
                </CodePageTextBlock>
                
                <CodeBlock 
                    code={`for epoch in range(number_of_epochs):
  for row in range(0, training_rows):
    y = np.zeros((1, 10))  # Expected output vector
    y[0, train_data.iloc[row, 0]] = 1
    a = [np.zeros((1, layer_sizes[0]))]

    # Scaling input pixel values to a 0–1 range
    for i in range(1, 785): 
      a[0][0, i - 1] = train_data.iloc[row, i] / normalization_value

    # Forward Pass
    for L in range(number_of_layers - 1):
      new_mat = ( a[L] @ weights[L] ) + biases[L]
      a.append( new_mat )
      a[L + 1] = ReLU( a[L + 1] )
    
    grad_c = np.zeros((1, 10)) # Gradient of Cost Function w.r.t. output layer activation values
    z = (a[number_of_layers - 1] > 0).astype(float) # Gradient of activation function at computed activation values
    for i in range(10):
      grad_c[0, i] = (2/10)* (a[number_of_layers - 1][0, i] - y[0, i])

    # Back-Propagation to calculate gradient of cost function w.r.t weights and adjusting weights using these gradients
    for L in range(number_of_layers - 2, -1, -1):
      c_dot_z = (z * grad_c);
      grad_w = (a[L].T) @ c_dot_z
      grad_c = c_dot_z @ weights[L].T
      weights[L] =  weights[L] - ( LR * grad_w ) # Updating weight matrices
      biases[L] = biases[L] - ( LR * c_dot_z ) # Updating bias vectors
      z = (a[L] > 0).astype(float)`}
                />



                <CodePageTextBlock Heading='Evaluating the Neural Network'>
                    We iterate through the data points that were not used for training. Each input is normalized and passed through the network using <b>ReLU</b> activation. The digit with the highest output value is selected as the prediction. We compare it with the actual digit and count correct and incorrect predictions. Finally, we print the number of correct and incorrect predictions along with the model’s accuracy.
                </CodePageTextBlock>

                <CodeBlock 
                    code={`test_result = [0, 0] # [incorrect prediction, correct prediction]

# Iterating through the datapoints which were not used in training the model, 
# and predicting the output using the calculated weights and biases
for row in range(training_rows, train_data_rows):
  actual_digit = train_data.iloc[row, 0]
  a = np.zeros((1, 784))
  for i in range(1, 785):
    a[0, i - 1] = train_data.iloc[row, i] / normalization_value # Normalizing the data point pixels

  # Calculating activation of each layer (including output layer)
  for L in range( number_of_layers - 1 ):
    a = ( a @ weights[L] ) + biases[L]
    a = ReLU( a )

  # Picking out the digit with highest confidence score
  predicted_value = 0
  prediction_confidence = a[0, 0]
  for i in range(1, 10):
    if prediction_confidence < a[0, i]:
      predicted_value = i
      prediction_confidence = a[0, i]

  # Checking if predicted value is matched with actual label, 
  # if yes marking it as correct prediction, other wise as incorrect prediction
  if( predicted_value == actual_digit ):
    test_result[1] += 1
  else:
    test_result[0] += 1

# Printing the calculated results
print(f"After {number_of_epochs} Epochs:")
print( "Incorrect Predictions : ", test_result[0], "Correct Predictions : ", test_result[1] )
print( "Model Accuracy : ", ( test_result[1] * 100 ) / ( test_result[0] + test_result[1] ) )`}
                />




                <CodePageTextBlock Heading='Saving the Trained Model'>
                    We convert the weights and biases of the network to lists and store them in a dictionary. This dictionary is then saved as a <code className="px-1 bg-gray-200 border border-gray-300 rounded">.json</code> file, so the trained model can be reloaded later for predictions or further analysis.
                </CodePageTextBlock>
                
                <CodeBlock
                    code={`model = {
    "weights": [w.tolist() for w in weights],
    "biases":  [b.tolist() for b in biases]
}

with open("model.json", "w") as f:
    json.dump(model, f)`}
                />

            </div>
        </div>
    )
}
