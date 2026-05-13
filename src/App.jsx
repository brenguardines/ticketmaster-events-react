import { useState } from 'react'
import NavBar from './components/NavBar'
import Events from './components/Events'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const handleNavBarSearch = (term) => {
    setSearchTerm(term);
  };

  console.log(searchTerm, 10);

  return (
    <>
      <NavBar onSearch={handleNavBarSearch}/>
      <Events searchTerm={searchTerm}/>
    </>
  )
}

export default App
