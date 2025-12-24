'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { GoHome } from "react-icons/go";
import { BiCodeAlt } from "react-icons/bi";

export default function NavBar({ className }) {

    const pathname = usePathname();
    const activeRouteColor = "text-blue-600";
    const inactiveRouteColor = "text-gray-400";

    return (
        <div className={`${className} sticky top-0 left-0 z-20 flex items-center justify-center w-full h-12 bg-linear-to-r from-[#fdfbfb] to-[#ebedee] border-b-gray-500`}>
            <div className='flex items-center justify-between w-[85%] xl:w-280 h-full'>
                <div className='w-32 h-[80%] md:h-full'>
                    <Link href={"/"}>
                        <Image
                            src="/Images/app_icon.svg"
                            alt="icon"
                            width={512}
                            height={200}
                            className="h-full"
                        />
                    </Link>
                </div>

                <div className='flex items-center gap-6 sm:gap-10 xl:gap-15 h-full text-[0.9rem] md:text-[1.1rem] font-[400] pr-8'>
                    <Link href={"/"} className={`cursor-pointer flex items-center gap-1.5 ${pathname == "/" ? activeRouteColor : inactiveRouteColor}`}>
                        <GoHome className='w-5 h-5 sm:w-4 sm:h-4' strokeWidth={0.8} />
                        <div className='hidden sm:block'>Home</div>
                    </Link>
                    <Link href={"/code"} className={`cursor-pointer flex items-center gap-1.5 ${pathname == "/code" ? activeRouteColor : inactiveRouteColor}`}>
                        <BiCodeAlt className='w-5 h-5 sm:w-4 sm:h-4' strokeWidth={0.8} />
                        <div className='hidden sm:block'>Code</div>
                    </Link>
                </div>
            </div>
        </div>
    )
}
