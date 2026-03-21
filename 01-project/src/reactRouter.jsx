import React from "react";
import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import { Home } from "./home";
import { About } from "./about";

export function Reactrouter () {
    return (
        <BrowserRouter>
            {/* <Link to="/" >Home</Link>
            <Link to="/about">About</Link> */}

            <Routes>
                <Route path="/" element={<Home/>}>Home</Route>
                <Route path="/about" element={<About/>}>About</Route>
            </Routes>
        </BrowserRouter>
    )
}