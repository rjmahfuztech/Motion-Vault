export default function HomePage() {
  return (
    <div className="animation-page">
      <div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Animation Routes</h1>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          <a href="/confetti" style={{ color: '#000', textDecoration: 'underline' }}>Confetti</a>
          <a href="/fireworks" style={{ color: '#000', textDecoration: 'underline' }}>Fireworks</a>
          <a href="/money" style={{ color: '#000', textDecoration: 'underline' }}>Money</a>
          <a href="/stars" style={{ color: '#000', textDecoration: 'underline' }}>Stars</a>
          <a href="/lasers" style={{ color: '#000', textDecoration: 'underline' }}>Lasers</a>
          <a href="/smoke" style={{ color: '#000', textDecoration: 'underline' }}>Smoke</a>
          <a href="/gifts" style={{ color: '#000', textDecoration: 'underline' }}>Gifts</a>
          <a href="/hearts" style={{ color: '#000', textDecoration: 'underline' }}>Hearts</a>
          <a href="/leaves" style={{ color: '#000', textDecoration: 'underline' }}>Leaves</a>
          <a href="/snow" style={{ color: '#000', textDecoration: 'underline' }}>Snow</a>
          <a href="/clapping" style={{ color: '#000', textDecoration: 'underline' }}>Clapping</a>
          <a href="/fire" style={{ color: '#000', textDecoration: 'underline' }}>Fire</a>
          <a href="/laughing" style={{ color: '#000', textDecoration: 'underline' }}>Laughing</a>
        </nav>
      </div>
    </div>
  );
}
