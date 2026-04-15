function MapScreen({ selectedCharacter, locations, onSelectLocation, onBack }) {
  return (
    <section className="screen map-screen">
      <header className="screen-top-bar">
        <button className="secondary-btn" onClick={onBack}>
          החלפת דמות
        </button>
        <div className="selected-pill">
          <img src={selectedCharacter.image} alt={selectedCharacter.name} />
          <span>{selectedCharacter.name}</span>
        </div>
      </header>

      <div className="map-board">
        <div className="map-path map-path-1" />
        <div className="map-path map-path-2" />
        <div className="map-path map-path-3" />

        {locations.map((location) => (
          <button
            key={location.id}
            className="map-location"
            style={{
              left: `${location.mapPosition.x}%`,
              top: `${location.mapPosition.y}%`,
            }}
            onClick={() => onSelectLocation(location.id)}
          >
            <span className="location-emoji">{location.icon}</span>
            <span>{location.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default MapScreen
