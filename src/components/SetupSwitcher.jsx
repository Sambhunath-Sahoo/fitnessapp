export default function SetupSwitcher({ setup, setSetup }) {
  return (
    <div className="setup-switcher">
      <button
        className={`setup-option${setup === 'home' ? ' active' : ''}`}
        onClick={() => setSetup('home')}
      >
        🏠 Home
      </button>
      <button
        className={`setup-option${setup === 'gym' ? ' active' : ''}`}
        onClick={() => setSetup('gym')}
      >
        🏋️ Gym
      </button>
    </div>
  )
}
