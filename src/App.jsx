import { useState } from 'react'
import './App.css'

const initialDictionary = [
  { word: "React", meaning: "A JavaScript library for building user interfaces." },
  { word: "Component", meaning: "A reusable building block in React." },
  { word: "State", meaning: "An object that stores data for a component." }
]

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [definition, setDefinition] = useState('')

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setDefinition("Word not found in the dictionary.")
      return
    }

    const foundWord = initialDictionary.find(
      item => item.word.toLowerCase() === searchTerm.toLowerCase().trim()
    )

    if (foundWord) {
      setDefinition(foundWord.meaning)
    } else {
      setDefinition("Word not found in the dictionary.")
    }
  }

  return (
    <div className="App">
      <h1>Dictionary App</h1>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for a word"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>
      <div className="definition-container">
        <h3>Definition:</h3>
        <p>{definition}</p>
      </div>
    </div>
  )
}

export default App
