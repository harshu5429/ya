import { useEffect, useState } from 'react';

/**
 * FraudGuard Logo Component
 * Animated shield + cart SVG logo with scanning line effect.
 * Supports dark (default) and light variants.
 *
 * @param {object} props
 * @param {'dark'|'light'} props.variant - 'dark' (neon blue on dark) or 'light' (professional blue)
 * @param {number} props.size - Overall size in px (default 40)
 * @param {boolean} props.showText - Show "FraudGuard" brand text (default false)
 * @param {boolean} props.animate - Enable scan line animation (default true)
 * @param {string} props.className - Extra CSS classes
 */
const FraudGuardLogo = ({
  variant = 'dark',
  size = 40,
  showText = false,
  animate = true,
  className = '',
}) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const isDark = variant === 'dark';

  // Unique IDs for SVG gradients/filters (avoids clashes if rendered multiple times)
  const uid = `fg-${size}-${variant}`;

  return (
    <div className={`fraudguard-logo ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: showText ? size * 0.25 : 0 }}>
      {/* Icon */}
      <div style={{ position: 'relative', width: size, height: size }}>
        {/* Shield glow */}
        <div
          style={{
            position: 'absolute',
            inset: -(size * 0.12),
            background: isDark
              ? 'radial-gradient(ellipse at center, rgba(0,200,255,0.2) 0%, transparent 70%)'
              : 'radial-gradient(ellipse at center, rgba(0,100,200,0.15) 0%, transparent 70%)',
            animation: animate ? 'fgPulse 3s ease-in-out infinite' : 'none',
            borderRadius: '50%',
          }}
        />

        {/* Scan line */}
        {animate && (
          <div
            style={{
              position: 'absolute',
              left: size * 0.15,
              right: size * 0.15,
              height: 1.5,
              background: isDark
                ? 'linear-gradient(90deg, transparent, #00e5ff, #00e5ff, transparent)'
                : 'linear-gradient(90deg, transparent, #0077cc, #0077cc, transparent)',
              top: size * 0.25,
              animation: 'fgScan 2.4s ease-in-out infinite',
              opacity: 0.9,
              zIndex: 10,
              borderRadius: 2,
              boxShadow: isDark ? '0 0 8px #00e5ff' : '0 0 6px #0077cc',
            }}
          />
        )}

        {/* Corner accents */}
        {[
          { top: 0, left: 0, borderWidth: '1.5px 0 0 1.5px' },
          { top: 0, right: 0, borderWidth: '1.5px 1.5px 0 0' },
          { bottom: 0, left: 0, borderWidth: '0 0 1.5px 1.5px' },
          { bottom: 0, right: 0, borderWidth: '0 1.5px 1.5px 0' },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: size * 0.09,
              height: size * 0.09,
              borderColor: isDark ? '#00e5ff' : '#0077cc',
              borderStyle: 'solid',
              opacity: 0.7,
              ...pos,
            }}
          />
        ))}

        {/* SVG Shield */}
        <svg
          width={size}
          height={size}
          viewBox="0 0 160 160"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            filter: isDark
              ? 'drop-shadow(0 0 10px rgba(0,200,255,0.4))'
              : 'drop-shadow(0 0 8px rgba(0,100,200,0.35))',
            position: 'relative',
            zIndex: 5,
          }}
        >
          <defs>
            <linearGradient id={`${uid}-sg`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isDark ? '#0a3060' : '#cce8f8'} />
              <stop offset="100%" stopColor={isDark ? '#062040' : '#a8d4f0'} />
            </linearGradient>
            <linearGradient id={`${uid}-sb`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isDark ? '#00e5ff' : '#0077cc'} />
              <stop offset="100%" stopColor={isDark ? '#0055cc' : '#003388'} />
            </linearGradient>
            <linearGradient id={`${uid}-cg`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isDark ? '#ffffff' : '#003388'} />
              <stop offset="100%" stopColor={isDark ? '#00e5ff' : '#0077cc'} />
            </linearGradient>
            <filter id={`${uid}-glow`}>
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Shield body */}
          <path
            d="M80 12 L140 36 L140 90 Q140 130 80 152 Q20 130 20 90 L20 36 Z"
            fill={`url(#${uid}-sg)`}
            stroke={`url(#${uid}-sb)`}
            strokeWidth="2.5"
          />
          {/* Inner shield highlight */}
          <path
            d="M80 22 L130 42 L130 88 Q130 122 80 140 Q30 122 30 88 L30 42 Z"
            fill="none"
            stroke={isDark ? 'rgba(0,200,255,0.15)' : 'rgba(0,119,204,0.2)'}
            strokeWidth="1"
          />

          {/* Shopping cart */}
          <g filter={`url(#${uid}-glow)`}>
            <path
              d="M52 62 L56 62 L65 95 L105 95 L112 68 L62 68"
              fill="none"
              stroke={`url(#${uid}-cg)`}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M62 68 L112 68 L105 95 L65 95 Z"
              fill={isDark ? 'rgba(0,200,255,0.12)' : 'rgba(0,119,204,0.1)'}
            />
            <circle cx="72" cy="102" r="5" fill={`url(#${uid}-cg)`} />
            <circle cx="98" cy="102" r="5" fill={`url(#${uid}-cg)`} />
          </g>

          {/* Check mark & fraud X */}
          <g filter={`url(#${uid}-glow)`}>
            <path
              d="M90 73 L96 68 L103 61"
              fill="none"
              stroke={isDark ? '#00ff88' : '#008844'}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.9"
            />
            <line x1="95" y1="80" x2="105" y2="90" stroke={isDark ? '#ff4466' : '#cc2244'} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="105" y1="80" x2="95" y2="90" stroke={isDark ? '#ff4466' : '#cc2244'} strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Scan dots */}
          <circle cx="40" cy="80" r="2" fill={isDark ? '#00e5ff' : '#0077cc'} opacity="0.6" />
          <circle cx="120" cy="80" r="2" fill={isDark ? '#00e5ff' : '#0077cc'} opacity="0.6" />
        </svg>
      </div>

      {/* Optional brand text */}
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span
            style={{
              fontFamily: "'Space Grotesk', 'Rajdhani', sans-serif",
              fontWeight: 700,
              fontSize: size * 0.48,
              letterSpacing: size * 0.03,
              textTransform: 'uppercase',
              background: isDark
                ? 'linear-gradient(135deg, #ffffff 0%, #00e5ff 50%, #0077ff 100%)'
                : 'linear-gradient(135deg, #0a2a4a 0%, #0077cc 60%, #0055aa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            FraudGuard
          </span>
          <span
            style={{
              fontFamily: "'Outfit', 'Exo 2', sans-serif",
              fontWeight: 300,
              fontSize: size * 0.16,
              letterSpacing: size * 0.05,
              textTransform: 'uppercase',
              color: isDark ? '#4a7fa0' : '#5a7a9a',
              marginTop: 2,
            }}
          >
            Ecommerce · AI Security
          </span>
        </div>
      )}

      {/* Keyframe animations (injected once) */}
      <style>{`
        @keyframes fgPulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.08); }
        }
        @keyframes fgScan {
          0%   { top: ${size * 0.19}px; opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { top: ${size * 0.81}px; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default FraudGuardLogo;
