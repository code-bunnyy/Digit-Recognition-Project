'use client';

import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { LuCopy, LuCheck } from 'react-icons/lu';


export default function CodeBlock({ code, className }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className={`flex flex-col w-full rounded-2xl py-1 ${className}`}>
            <div className="flex items-center justify-between w-full min-h-11 bg-gray-700 text-[0.75rem] md:text-[0.9rem] px-6 py-1 pt-2 md:px-8 md:py-2 md:pt-3 rounded-t-2xl">
                <div className="text-gray-200">Python</div>

                <div className='p-2 hover:bg-gray-600 hover:scale-[1.05] rounded-sm cursor-pointer'
                    onClick={handleCopy}
                >
                    <div className="relative p-2" >
                        <LuCopy
                            className={`absolute inset-0 h-3.5 w-3.5 md:h-4 md:w-4 text-gray-200
                                transition-all duration-200 ease-in-out
                                ${copied ? 'opacity-0 scale-75' : 'opacity-100 scale-100'}`}
                        />

                        <LuCheck
                            className={`absolute inset-0 h-3.5 w-3.5 md:h-4 md:w-4 text-gray-200
                                transition-all duration-200 ease-in-out
                                ${copied ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}
                        />
                    </div>
                </div>
            </div>

            <div className="px-5 md:px-8 py-5 text-sm md:text-[1rem] bg-gray-900 rounded-b-2xl min-h-10">
                <SyntaxHighlighter
                    language="python"
                    style={oneDark}
                    customStyle={{
                        margin: 0,
                        padding: 0,
                        background: 'transparent',
                        overflowX: 'auto',         // keep horizontal scroll
                        scrollbarWidth: 'none',    // Firefox
                    }}
                    codeTagProps={{ style: { textShadow: 'none' } }}
                >
                    {code}
                </SyntaxHighlighter>
            </div>
        </div>
    );
}
