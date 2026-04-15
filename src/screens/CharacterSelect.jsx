function CharacterSelect({ characters, onSelectCharacter }) {
  return (
    <section className="screen character-select-screen">
      <header className="character-select-header">
        <h1>בחרו דמות</h1>
        <p>קליק קטן, ונכנסים לשחק בעולם בלי משימות.</p>
      </header>

      <div className="character-grid">
        {characters.map((character, index) => (
          <button
            key={character.id}
            className="character-card"
            onClick={() => onSelectCharacter(character.id)}
            style={{ '--card-index': index }}
          >
            <img src={character.image} alt={character.name} />
            <span className="character-name">{character.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default CharacterSelect
