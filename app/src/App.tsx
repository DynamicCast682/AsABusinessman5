// import { useEffect, useState, useRef } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import ReviewsSection from './Reviews/ReviewsSection'
import React, { useEffect } from 'react';
import './App.scss'
import ReviewsSection from './Reviews/ReviewsSection';
import Search from './Search/Search';
import { root_width } from './all_vals';
import { BrowserRouter, Routes, Route, Link, useParams, useSearchParams } from 'react-router-dom';
import RealtyDetails from './Search/RealtyDetails/RealtyDetails';
import Recommendations from './Recommendations/Recommendations';
import Main from './Main';


export default function App() {
  const style = {
    width: '100%',
    heigth: '800px'
  }
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main></Main>} />
        <Route path="/recommendations" element={<Recommendations></Recommendations>} />
        <Route path="/search" element={<Search></Search>} />
        <Route path="/object/:KeyWay" element={<RealtyDetails></RealtyDetails>} />
      </Routes>
    </BrowserRouter>
  )
};
