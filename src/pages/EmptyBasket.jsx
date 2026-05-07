import Header from "../components/Header";
import Footer from "../components/Footer";

import { Link } from "react-router";

function EmptyBasket() {
    return ( 
        <>
            <div className="wrapper">
                <div className="container">
                    <Header />

                        <div className="empty-basket">

                            <div className="cods">
                                <div className="empty-b-img">
                                    <img src="public/Иллюстрация.png" alt="emp-b" className="emp-basket-img" />
                                </div>

                                <div className="texts-button">
                                    <p className="basket-emp-header">
                                        Корзина пуста
                                    </p>

                                    <p className="basket-emp-text">
                                        Но это никогда не поздно исправить :)
                                    </p>

                                    <Link to="/">
                                        <button className="basket-emp-btn">
                                            <p>В каталог товаров</p>
                                        </button>
                                    </Link>
                                </div>
                            </div>

                        </div>

                    <Footer />

                </div>
            </div>
        </>
     );
}

export default EmptyBasket;