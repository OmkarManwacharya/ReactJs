import './App.css'
import NavBar from './Components/NavBar'
import TextForm from './Components/TextForm'

function App() {
  return (
    <>
    <NavBar title='Formatify'/>
    <div className='container'>

      <TextForm heading = "Enter text to anaylyze"/>
    </div>
    </>
  );
}

export default App; 