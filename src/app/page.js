'use client';

import { React } from "react";
import FrontPage from "../../components/FrontPage";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";

export default function Home() {

    return (
        <div className="w-full">
            <NavBar />
            <FrontPage />
            <Footer />
        </div>
    );
}

