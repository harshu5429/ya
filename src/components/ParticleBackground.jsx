const PARTICLES = [
  { size: 3,  x: 10,  y: 20,  color: '#f59e0b', delay: 0,    duration: 8 },
  { size: 2,  x: 25,  y: 60,  color: '#fbbf24', delay: 1.5,  duration: 10 },
  { size: 4,  x: 40,  y: 15,  color: '#10b981', delay: 3,    duration: 7 },
  { size: 2,  x: 60,  y: 75,  color: '#f59e0b', delay: 0.8,  duration: 12 },
  { size: 3,  x: 75,  y: 35,  color: '#fcd34d', delay: 2,    duration: 9 },
  { size: 5,  x: 85,  y: 65,  color: '#10b981', delay: 1,    duration: 11 },
  { size: 2,  x: 15,  y: 80,  color: '#fbbf24', delay: 3.5,  duration: 8 },
  { size: 3,  x: 90,  y: 10,  color: '#f59e0b', delay: 0.5,  duration: 13 },
  { size: 2,  x: 50,  y: 45,  color: '#34d399', delay: 2.5,  duration: 6 },
  { size: 4,  x: 35,  y: 90,  color: '#fbbf24', delay: 1.2,  duration: 9 },
  { size: 1,  x: 70,  y: 55,  color: '#f59e0b', delay: 4,    duration: 7 },
  { size: 3,  x: 5,   y: 50,  color: '#10b981', delay: 0.3,  duration: 10 },
  { size: 2,  x: 95,  y: 40,  color: '#fbbf24', delay: 2.8,  duration: 11 },
  { size: 4,  x: 55,  y: 20,  color: '#f59e0b', delay: 1.7,  duration: 8  },
  { size: 2,  x: 20,  y: 70,  color: '#fcd34d', delay: 3.2,  duration: 9  },
];

const ParticleBackground = ({ count = PARTICLES.length }) => {
  const dots = PARTICLES.slice(0, count);
  return (
    <div className="particles-container">
      {dots.map((p, i) => (
        <div
          key={i}
          className="particle-dot"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.x}%`,
            top: `${p.y}%`,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: 0.45,
          }}
        />
      ))}
    </div>
  );
};

export default ParticleBackground;
