// src/App.jsx
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import About from './Components/About'
import VolunteerForm from './Components/VolunteerForm'
import './styles.css';

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <VolunteerForm />
    </>
  )
}

export default App
