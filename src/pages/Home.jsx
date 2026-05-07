import { Link } from 'react-router';
import Header from '../components/Header';
import Banner from '../pages/Banner';
import Cases from '../pages/Cases';
import Earphone from '../pages/Earphone'
import Wireless from '../pages/Wireless'
import Footer from '../components/Footer'

function Home() {
    return(
        <>
            <div className="wrapper">
                <div className="container">

                    <Header />

                    <Banner />

                    <Cases />

                    <Earphone />

                    <Wireless />

                    <Footer />
                    
                </div>
            </div>
        </>
    )
}

export default Home;
