import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar/Navbar.jsx';
import Home from './components/Home/Home.jsx';
import Footer from './components/Footer/Footer.jsx';
import RegisterPage from './components/RegisterPage/RegisterPage.jsx';
import LoginPage from './components/LoginPage/LoginPage.jsx';

function App() {

  return (
    <>
      <Navbar />
      {/*<Home />*/}
      {/*<RegisterPage />*/}
      <LoginPage />
      <Footer />
    </>
  )
}

export default App
