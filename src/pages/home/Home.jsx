import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Carrinho from "../carrinho/Carrinho";
import Contato from "../contato/Contato";
import Lancamentos from "../lancamentos/Lancamentos";
import Layout from "../Layout/layout";
import Liquidacao from "../Liquidacao/Liquidacao";
import Loja from "../loja/loja";
import Novidades from "../novidades/Novidades";
import QuemSomos from "../quem-somos/QuemSomos";
function Home() {
  return (
    <div>
      <h1>Menu</h1>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="Carrinho" element={<Carrinho />} />
            <Route path="Contato" element={<Contato />} />
            <Route path="Lançamentos" element={<Lancamentos />} />
            <Route path="Liquidação" element={<Liquidacao />} />
            <Route path="Loja" element={<Loja />} />
            <Route path="Novidades" element={<Novidades />} />
            <Route path="Quem Somos" element={<QuemSomos />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
 
export default Home;
 