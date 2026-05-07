import { Link } from "react-router";

function Footer() {
    return ( 
        <>
            <div className="wrapper">
                <div className="container">
                        <div className="footer">

                            <div className="logo">
                                <div className="logo-text">QPICK</div>
                            </div>

                            <div className="links-text-languages">
                                <div className="link">
                                    <a href="#">Избранное</a>
                                    
                                    <Link to="/emptyBasket">
                                        <a href="#">Корзина</a>
                                    </Link>

                                    <a href="#">Контакты</a>
                                </div>

                                <div className="link-text">
                                    <p>Условия сервиса</p>

                                    <div className="languages">
                                        <img src="public/RU.png" alt="" className="lan" />

                                        <p className="language">Каз</p>
                                        <p className="language-2">Рус</p>
                                        <p className="language">Eng</p>
                                    </div>
                                </div>

                            </div>

                            <div className="contacts">
                                <img src="public/VK.png" alt="" className="con-img" />

                                <img src="public/Instagram.png" alt="" className="con-img" />

                                <img src="public/Telegram.png" alt="" className="con-img" />

                                <img src="public/Whatsapp.png" alt="" className="con-img" />
                            </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer;