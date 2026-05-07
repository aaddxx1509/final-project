import { Link } from "react-router";

function Header() {
    return (
        <>
            <div>
                <div className="header">
                    <div className="logo-post">

                        <div className="logo">
                            <Link to="/">
                                    <p className="logo-text">QPICK</p>
                            </Link>
                        </div>

                        <div className="post">
                            <div className="phone">
                                <img src="public/Vector.png" alt="" className="phone-photo" />
                            </div>

                            <p>Выбрать модель телефона</p>

                            <img src="public/Vector (1).png" alt="foto" className="arrow" />
                        </div>

                    </div>

                    <div className="desc-top">
                        <img src="public/Vector (15).png" alt="foto" className="favourites"/>

                        <Link to="/emptyBasketResult">
                            <img src="public/Vector (16).png" alt="" className="basket" />
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header;