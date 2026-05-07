import Footer from "../components/Footer";
import Header from "../components/Header";

import { Link } from "react-router";

function EmptyBasketResult() {
    return ( 
        <>
            <div className="wrapper">
                <div className="container">

                    <Header/>

                    <div className="empty-basket-result">

                        <div className="empty-basket-result-left">

                            <p>Корзина</p>

                            <div className="product">
                                <div>
                                    <div className="product-img">
                                        <div className="img-product"> 
                                            <img src="public/Image (7).png" alt="" className="prd" />
                                        </div>

                                        <div className="name-prices">
                                            <div className="product-name">
                                                <p>Apple BYZ S852I</p>
                                            </div>

                                            <div className="product-price">
                                                <p>2 927 ₸</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="things-price">
                                        <div className="product-thing">
                                            <div className="minus-img">
                                                <img src="-.png" alt="" className="minus" />
                                            </div>

                                            <p>1</p>

                                            <div className="plus-img">
                                                <img src="Ellipse 5.png" alt="" className="plus"/>
                                            </div>
                                        </div>

                                        <div className="product-price2">
                                            <p>2 927 ₸</p>
                                        </div>
                                    </div>
                                </div>
                            </div>


                            <div className="delivery">
                                <div>
                                    <div className="header-map">
                                        <p>Доставка</p>

                                        <img src="public/Rectangle 6.png" alt="" className="delivery-img" />
                                    </div>

                                    <div className="delivery-kategories">
                                        <div className="delivery-functions">
                                            <img src="public/Vector (7).png" alt="" className="delivery-logo" />

                                            <p className="delivery-price-text">Доставка курьером</p>
                                        </div>

                                        <div className="down-arrow-div">
                                            <img src="public/Vector (8).png" alt="" className="down-arrow" />
                                        </div>

                                        <div className="delivery-price">
                                            <p>499 ₸</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                        <div className="empty-basket-result-right">
                            <div className="result">
                                <div className="result-price">
                                    <p>ИТОГО</p>

                                    <p>₸ 2 927</p>
                                </div>

                                <Link to="/makingAnOrder">
                                    <div className="result-btn">
                                        <button>Перейти к оформлению</button>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>

                    <Footer/>

                </div>
            </div>
        </>
     );
}

export default EmptyBasketResult;