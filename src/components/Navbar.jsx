import { Link } from "react-router";
import Layout from './Layout'

function Navbar() {
    return ( 
        <>
            <div className="wrapper">
                <div className="container">
                    <Link to="/">
                Главная
            </Link>

            <Link to="/cases">
                Чехлы
            </Link>

            <Link to="/earphone">
                Наушники
            </Link>
            
            <Link to="/wireless">
                Беспроводные наушники
            </Link>

            <Link to="/emptybusket">
                Пустая корзина
            </Link>

            <Link to="/basket">
                Корзина
            </Link>

            <Link to="/design">
                Оформление заказа / итог
            </Link>
                </div>
            </div>
        </>
     );
}

export default Navbar;