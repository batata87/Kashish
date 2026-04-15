function Character({ character }) {
  return (
    <figure className="scene-character" aria-label={`הדמות ${character.name}`}>
      <img src={character.image} alt={character.name} />
      <figcaption>{character.name}</figcaption>
    </figure>
  )
}

export default Character
