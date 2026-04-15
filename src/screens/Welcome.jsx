import welcomeImage from '../assets/images/Welcome.png'

function Welcome({ onStart }) {
  return (
    <section className="screen welcome-screen">
      <div className="welcome-content">
        <div className="welcome-hero">
          <img src={welcomeImage} alt="פנסיה מוקדמת" />
        </div>

        <button className="welcome-start-btn" onClick={onStart}>
          התחל
        </button>
      </div>
    </section>
  )
}

export default Welcome
