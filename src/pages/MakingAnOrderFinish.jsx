import { Link } from "react-router";

import Header from "../components/Header";
import Footer from "../components/Footer";

function MakingAnOrderFinish() {
    return ( 
        <>
            <div className="wrapper">
                <div className="contaner">

                    <Header/>

                    <div className="making-an-order-finish">
                        <div>
                            <div className="making-an-order-finish-text">
                                <p>Номер вашего заказа №123123, с Вами свяжется наш менеджер.</p>
                            </div>
                        </div>
                    </div>

                    <Footer/>

                </div>
            </div>
        </>
     );
}

export default MakingAnOrderFinish;