import Navbar from './components/Navbar';
import Main from './pages/Main';
import Footer from './components/Footer';
import './App.css';
import './assets/css/style.css';
import './assets/css/animate.css';
import './assets/css/bootsnav.css';
import './assets/css/bootstrap.min.css';
import './assets/css/flaticon.css';
import './assets/css/font-awesome.min.css';
import './assets/css/owl.carousel.min.css';
import './assets/css/owl.theme.default.min.css';
import './assets/css/responsive.css';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <Main/>
      <Footer/>
    </div>
  );
}

export default App;
