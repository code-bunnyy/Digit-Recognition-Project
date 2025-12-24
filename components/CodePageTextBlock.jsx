'use client';

import React from 'react'

export default function CodePageTextBlock({
    Heading = '',
    children = null,
    className
}) {
    return (
        <div className={`w-full min-h-20 pt-5 pb-2 md:pt-8 md:pb-3 ${className}`}>
            {Heading &&
                <div className='text-2xl md:text-3xl font-bold py-1'>{Heading}</div>
            }

            {children &&
                <div className='text-sm md:text-md font-medium pl-0.5 leading-tight'>{children}</div>
            }
        </div>
    )
}
