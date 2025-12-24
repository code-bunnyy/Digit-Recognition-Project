'use client';

import React from 'react';
import { IoLayers } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";
import { GoPulse } from "react-icons/go";
import { TfiLoop } from "react-icons/tfi";
import { TbTargetArrow } from "react-icons/tb";
import { RiDatabase2Fill } from "react-icons/ri";

export default function ModelDetails() {
    var data = [
        {
            icon: IoLayers,
            property: 'Number of Hidden Layers',
            value: '5'
        },
        {
            icon: BsThreeDotsVertical,
            property: 'Neurons per Hidden Layer',
            value: '16'
        },
        {
            icon: GoPulse,
            property: 'Activation Function',
            value: 'ReLU'
        },
        {
            icon: TfiLoop,
            property: 'Epochs',
            value: '25'
        },
        {
            icon: TbTargetArrow,
            property: 'Accuracy',
            value: '95.38%'
        },
        {
            icon: RiDatabase2Fill,
            property: 'Training Dataset',
            value: 'MNIST'
        }
    ]

    return (
        <div className='w-full'>
            <div className='w-full grid grid-cols-1 grid-rows-6 sm:grid-cols-2 sm:grid-rows-3 lg:grid-cols-3 lg:grid-rows-2 gap-10 sm:gap-6 md:gap-[3vw] p-8 py-16 text-gray-50
                            bg-[linear-gradient(90deg,#0d0e11_0%,#111216_8.333%,#16171a_16.667%,#1a1b1e_25%,#1e1f22_33.333%,#222326_41.667%,#26272a_50%,#292a2e_58.333%,#2c2d31_66.667%,#2f3034_75%,#313236_83.333%,#333439_91.667%,#34353a_100%)]'
            >
                {
                    data.map((property_data, index) => (
                        <div className='flex flex-col items-center p-6 '
                            key={`model-detail-number-${index}`}
                        >
                            <property_data.icon className='w-8 h-8 mb-2' />
                            <div className='text-md md:text-lg'>
                                {property_data.property}
                            </div>
                            <div className='text-md md:text-lg font-bold'>
                                {property_data.value}
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
