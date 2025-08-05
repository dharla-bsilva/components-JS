import React from "react";
import Mochilas from "./Mochilas";
import MochilasdeCarga from "./Mochilas-de-carga";
import MochilasdeViagem from "./Mochilas-de-viagem";
 
function Loja() {
  return (
    <div>
      <h2>Loja</h2>
      <Mochilas />
      <MochilasdeCarga />
      <MochilasdeViagem />
    </div>
  );
}
 
export default Loja;