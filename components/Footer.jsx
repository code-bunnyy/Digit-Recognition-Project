'use client';

import React from 'react'

export default function Footer() {
    return (
        <div className='w-full px-14 sm:px-28 lg:px-36 py-20 text-gray-900 bg-[linear-gradient(315deg,#abccff_0%,#bccdff_16.667%,#d8ccff_33.333%,#f4c9f7_50%,#ffc5f0_66.667%,#ffc0ed_83.333%,#ffbaed_100%)]'>
            <div>
                <div className='text-[0.75rem] sm:text-sm lg:text-md font-semibold leading-tight'>
                    Built with <b>Next.js</b> & <b>Tailwind CSS</b> by
                </div>
                <div className='text-[1.85rem] sm:text-[2.5rem] lg:text-6xl leading-8 sm:leading-12 lg:leading-16 font-extrabold'>
                    AKHILENDRA OJHA
                </div>

                <div className='text-[0.75rem] sm:text-sm lg:text-md leading-tight'>
                    Gmail:
                    <span className="pl-2 text-blue-600">akhilendraojhacontact@gmail.com</span>
                </div>

                <div className='text-[0.75rem] sm:text-sm lg:text-md leading-tight'>
                    LeetCode:
                    <a
                        href="https://leetcode.com/ojha_akhil/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pl-2 text-blue-600 no-underline hover:text-blue-700 transition-colors duration-50"
                    >
                        @ojha_akhil
                    </a>
                </div>
            </div>
        </div>
    )
}
