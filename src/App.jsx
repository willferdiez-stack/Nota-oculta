import './App.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { Outlet, ScrollRestoration } from "react-router";

function App() {
  return (
    <>
      <Header />
      <ScrollRestoration />
      <Outlet />
      <Footer />
    </>
  );
}

export default App;