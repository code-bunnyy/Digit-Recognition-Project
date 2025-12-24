'use client';

import React from 'react';
import PlayBox from './PlayBox';
import ModelDetails from './ModelDetails';

export default function FrontPage() {
    return (
        <div className='w-full'>
            <PlayBox />
            <ModelDetails />
        </div>
    )
}
