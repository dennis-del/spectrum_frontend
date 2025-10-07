import Footer from '../../components/common/Footer'
import Hero from '../../components/common/Hero'
import Live_Market from '../../components/common/Live_Market'
import Navbar from '../../components/common/Navbar'
import Reports from '../../components/common/Reports'
import Review from '../../components/common/Review'
import Service from '../../components/common/Service'

const Home = () => {
  return (
    <>
     <Navbar />
     <Hero />
     <Live_Market />
     <Service />
     <Reports />
     <Review />
     <Footer />
    </>
  )
}

export default Home