
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.scss'
import React from 'react'
import Header from './Header.tsx'
import Footer from './Footer.tsx'
import MainImage from './MainPage/MainImage.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
ReactDOM.createRoot(document.querySelector('header')!).render(
  <React.StrictMode>
    <Header />
  </React.StrictMode>,
)

// ReactDOM.createRoot(document.querySelector('.MainImage')!).render(
//   <React.StrictMode>
//     <MainImage />
//   </React.StrictMode>,
// )


ReactDOM.createRoot(document.querySelector('footer')!).render(
  <React.StrictMode>
    <Footer />
  </React.StrictMode>,
)
