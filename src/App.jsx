import { useMemo, useState } from 'react'
import CharacterSelect from './screens/CharacterSelect'
import MapScreen from './screens/Map'
import SceneScreen from './screens/Scene'
import HomeScene from './screens/HomeScene'
import Welcome from './screens/Welcome'
import { characters } from './data/characters'
import { locations } from './data/locations'
import './App.css'

function App() {
  const [screen, setScreen] = useState('welcome')
  const [selectedCharacterId, setSelectedCharacterId] = useState(null)
  const [selectedLocationId, setSelectedLocationId] = useState(null)

  const selectedCharacter = useMemo(
    () => characters.find((character) => character.id === selectedCharacterId) ?? null,
    [selectedCharacterId],
  )

  const selectedLocation = useMemo(
    () => locations.find((location) => location.id === selectedLocationId) ?? null,
    [selectedLocationId],
  )

  const handleSelectCharacter = (characterId) => {
    setSelectedCharacterId(characterId)
    setSelectedLocationId(null)
    setScreen('map')
  }

  const handleStartGame = () => {
    setScreen('character-select')
  }

  const handleSelectLocation = (locationId) => {
    setSelectedLocationId(locationId)
    setScreen('scene')
  }

  const handleBackToCharacterSelect = () => {
    setSelectedCharacterId(null)
    setSelectedLocationId(null)
    setScreen('character-select')
  }

  const handleBackToMap = () => {
    setSelectedLocationId(null)
    setScreen('map')
  }

  return (
    <main className="app-shell">
      {screen === 'welcome' && <Welcome onStart={handleStartGame} />}

      {screen === 'character-select' && (
        <CharacterSelect
          characters={characters}
          onSelectCharacter={handleSelectCharacter}
        />
      )}

      {screen === 'map' && selectedCharacter && (
        <MapScreen
          selectedCharacter={selectedCharacter}
          locations={locations}
          onSelectLocation={handleSelectLocation}
          onBack={handleBackToCharacterSelect}
        />
      )}

      {screen === 'scene' && selectedCharacter && selectedLocation && (
        selectedLocation.id === 'home' ? (
          <HomeScene
            key={`${selectedCharacter.id}-${selectedLocation.id}`}
            character={selectedCharacter}
            onBack={handleBackToMap}
          />
        ) : (
          <SceneScreen
            key={`${selectedCharacter.id}-${selectedLocation.id}`}
            character={selectedCharacter}
            location={selectedLocation}
            onBack={handleBackToMap}
          />
        )
      )}
    </main>
  )
}

export default App
