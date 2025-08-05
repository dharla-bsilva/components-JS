import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/carrinho">Carrinho</Link>
          </li>
          <li>
            <Link to="/contato">Contato</Link>
          </li>
          <li>
            <Link to="/lancamento">Lançamentos</Link>
          </li>
          <li>
            <Link to="/liquidação">Liquidação</Link>
          </li>
          <li>
            <Link to="/Mochilas">Mochilas</Link>
          </li>
          <li>
            <Link to="/Mochilas de carga">Mochilas de carga</Link>
          </li>
          <li>
            <Link to="/Mochilas de viagem">Mochilas de viagem</Link>
          </li>
          <li>
            <Link to="/novidades">Novidades</Link>
          </li>
          <li>
            <Link to="/quem somos">Quem Somos</Link>
          </li>
        </ul>
      </nav>

      <Outlet />
    </>
  )
};

export default Layout;