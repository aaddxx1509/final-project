import Header from "../components/Header";
import Footer from "../components/Footer";

import { Link } from "react-router";

function MakingAnOrder() {
    return ( 
        <>
            <div className="wrapper">
                <div className="container">

                    <Header/>

                    <div className="making-order">

                        <div className="order-left">
                            <div className="delivery-order">

                                <div className="order-delivery-price">
                                    <p className="order-delivery-text">
                                        Доставка курьером
                                    </p>

                                    <p className="order-price">
                                        499 ₸
                                    </p>
                                </div>

                                <div className="order-delivery-img">
                                    <img src="public/Rectangle 6 (1).png" alt="" className="delivery-img2" />
                                </div>
                            </div>

                            <div className="address">
                                <div className="address-text-logo">
                                    <img src="public/Vector (9).png" alt="" className="address-logo-img" />

                                    <div className="address-text">
                                        <p>Адрес доставки</p>
                                    </div>
                                </div>

                                <div className="address-city-street">
                                    <input type="text" placeholder="Город" className="input"/> <img src="" alt="" className="down-arrow-address" />

                                    <img src="public/Vector (10).png" alt="" className="address-down-arrow" />

                                    <input type="text" placeholder="Улица / Район" className="input2"/> <img src="public/Vector (11).png" alt="" className="address-redaction1" />
                                </div>

                                <div className="home-flat-entrance">
                                    <div className="address2">
                                        <input type="text" placeholder="Дом" className="input3"/> <img src="public/Vector (11).png" alt="" className="address-redaction2" />

                                        <input type="text" placeholder="Подъезд" className="input3"/> <img src="public/Vector (11).png" alt="" className="address-redaction3" />
                                    </div>

                                    <input type="text" placeholder="Квартира" className="input3"/> <img src="public/Vector (11).png" alt="" className="address-redaction4" />
                                </div>

                            </div>
                        </div>

                        <div className="order-right">
                            <div className="order-result">
                                <div className="all-order">

                                    <div className="all-order-heading">
                                        <p>Ваш заказ</p>
                                    </div>

                                    <div className="all-order-things">
                                        <div className="thing1">
                                            <p>1x</p>

                                            <p>Наушники Apple BYZ S852I</p>

                                            <p>₸ 2 927</p>
                                        </div>

                                        <div className="things-div">
                                            <div className="thing2">
                                                <p>Доставка</p>

                                                <p>₸ 2 927</p>
                                            </div>

                                            <div className="thing2">
                                                <p>К оплате</p>

                                                <p>₸ 2 927</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>


                                <div className="payment-metod">
                                    <p className="payment-text">Способ оплаты</p>

                                    <div className="text-img">
                                        <div className="text-img1">
                                            <img src="public/Vector (12).png" alt="" className="visa-img" />

                                            <p className="text1">Счет на kaspi.kz</p>
                                        </div>

                                        <img src="public/Vector (14).png" alt="" className="arrow-down"/>
                                    </div>

                                    <div className="text-img">
                                        <div className="text-img1">
                                            <img src="public/Vector (13).png" alt="" className="text-img-photo2"/>

                                            <p className="text2">Есть промокод?</p>
                                        </div>

                                        <img src="public/Vector (10).png" alt="" className="arrow-right"/>
                                    </div>
                                </div>


                                <div className="tel-number">
                                    <p>Номер получателя</p>

                                    <div>
                                        <input type="text" className="tel-number-input" placeholder="+7 ___ ___ ___"/>

                                        <img src="public/Vector (11).png" alt="" className="address-redactionn" />
                                    </div>
                                </div>

                                <div className="finish-order">
                                    <Link to="/makingAnOrderFinish">
                                        <button className="to-finish-order">Закончить оформление</button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Footer/>
                </div>
            </div>
        </>
     );
}

export default MakingAnOrder;