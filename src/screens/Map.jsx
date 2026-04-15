import mapImage from '../assets/images/map/map.png'

function MapScreen({ selectedCharacter, locations, onSelectLocation, onBack }) {
  const interactiveLocations = locations.map((location) => ({
    ...location,
    onClick: () => onSelectLocation(location.id),
  }))

  return (
    <section className="screen map-screen">
      <header className="map-top-bar">
        <button className="secondary-btn" onClick={onBack}>
          חזרה
        </button>
      </header>

      <div
        className="map-board"
        style={{ backgroundImage: `url(${mapImage})` }}
      >
        <div className="map-hotspot-layer">
          {interactiveLocations.map((location) => (
            <button
              key={`${location.id}-hotspot`}
              className="map-hotspot"
              style={{
                left: `${location.hotspot.x}%`,
                top: `${location.hotspot.y}%`,
                width: `${location.hotspot.width}%`,
                height: `${location.hotspot.height}%`,
              }}
              aria-label={`כניסה ל${location.name}`}
              onClick={location.onClick}
            />
          ))}
        </div>

        <div className="map-label-layer">
          {interactiveLocations.map((location) => (
            <button
              key={`${location.id}-label`}
              className="map-location-pill"
              style={{
                left: `${location.labelPosition.x}%`,
                top: `${location.labelPosition.y}%`,
              }}
              onClick={location.onClick}
              aria-label={`כניסה ל${location.name}`}
            >
              {location.label}
            </button>
          ))}
        </div>

        <figure className="map-character" aria-label={`הדמות ${selectedCharacter.name}`}>
          <img src={selectedCharacter.image} alt={selectedCharacter.name} />
        </figure>
      </div>
    </section>
  )
}

export default MapScreen
