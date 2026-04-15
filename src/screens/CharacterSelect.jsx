function CharacterSelect({ characters, onSelectCharacter }) {
  return (
    <section className="screen character-select-screen">
      <header>
        <h1>בחרו דמות</h1>
        <p>קליק קטן, ונכנסים לשחק בעולם בלי משימות.</p>
      </header>

      <div className="character-grid">
        {characters.map((character) => (
          <button
            key={character.id}
            className="character-card"
            onClick={() => onSelectCharacter(character.id)}
          >
            <img src={character.image} alt={character.name} />
            <span>{character.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default CharacterSelect
