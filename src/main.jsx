import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router"

import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import Layout from './Layout'
import Cases from './pages/Cases'

import EmptyBasket from './pages/EmptyBasket'
import Wireless from './pages/Wireless'
import Earphone from './pages/Earphone'
import EmptyBasketResult from './pages/EmptyBasketResult'
import MakingAnOrder from './pages/MakingAnOrder'
import MakingAnOrderFinish from './pages/MakingAnOrderFinish'

import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Layout/>}>
          <Route
            index
            element={<Home/>}
          />

          <Route
            path="/emptyBasket"
            element={<EmptyBasket/>}
          />

          <Route
            path="/cases"
            element={<Cases/>}
          />

          <Route
            path="/earphone"
            element={<Earphone/>}
          />

          <Route
            path="/wireless"
            element={<Wireless/>}
          />

          <Route
            path="/emptyBasketResult"
            element={<EmptyBasketResult/>}
          />

          <Route
            path="/makingAnOrder"
            element={<MakingAnOrder/>}
          />

          <Route
            path="/makingAnOrderFinish"
            element={<MakingAnOrderFinish/>}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
