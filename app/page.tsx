'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './page.module.css';

interface Snowflake {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  opacity: number;
}

interface SnowMound {
  x: number;
  height: number;
  width: number;
}

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  sparklePhase: number;
}

interface Sleigh {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  duration: number;
  delay: number;
}

export default function Home() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);
  const [snowMounds, setSnowMounds] = useState<SnowMound[]>([]);
  const [stars, setStars] = useState<Star[]>([]);
  const [sleighs, setSleighs] = useState<Sleigh[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const groundSnowRef = useRef<Map<number, number>>(new Map());

  // Initialize stars
  useEffect(() => {
    const starArray: Star[] = [];
    for (let i = 0; i < 100; i++) {
      starArray.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 60,
        size: Math.random() * 2 + 1,
        sparklePhase: Math.random() * Math.PI * 2,
      });
    }
    setStars(starArray);
  }, []);

  // Star sparkle animation
  useEffect(() => {
    const interval = setInterval(() => {
      setStars(prev => prev.map(star => ({
        ...star,
        sparklePhase: star.sparklePhase + 0.1,
      })));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Initialize snowflakes
  useEffect(() => {
    const flakes: Snowflake[] = [];
    for (let i = 0; i < 150; i++) {
      flakes.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 2,
        speed: Math.random() * 0.5 + 0.2,
        drift: Math.random() * 0.3 - 0.15,
        opacity: Math.random() * 0.5 + 0.5,
      });
    }
    setSnowflakes(flakes);
  }, []);

  // Initialize sleighs
  useEffect(() => {
    const createSleigh = (id: number) => {
      const direction = Math.random() > 0.5 ? 1 : -1;
      const startX = direction > 0 ? -20 : 120;
      const endX = direction > 0 ? 120 : -20;
      const startY = Math.random() * 30 + 10;
      const endY = startY + (Math.random() * 20 - 10);

      return {
        id,
        startX,
        startY,
        endX,
        endY,
        duration: Math.random() * 10 + 15,
        delay: Math.random() * 5,
      };
    };

    setSleighs([createSleigh(0), createSleigh(1), createSleigh(2)]);

    const interval = setInterval(() => {
      setSleighs(prev => {
        const newSleighs = [...prev];
        const randomIndex = Math.floor(Math.random() * newSleighs.length);
        newSleighs[randomIndex] = createSleigh(Date.now() + randomIndex);
        return newSleighs;
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  // Animate snowflakes
  useEffect(() => {
    const interval = setInterval(() => {
      setSnowflakes(prev => prev.map(flake => {
        let newY = flake.y + flake.speed;
        let newX = flake.x + flake.drift;

        if (newY > 100) {
          const xPos = Math.floor(flake.x * 10);
          const currentHeight = groundSnowRef.current.get(xPos) || 0;
          groundSnowRef.current.set(xPos, Math.min(currentHeight + 0.5, 15));

          return {
            ...flake,
            y: -5,
            x: Math.random() * 100,
          };
        }

        if (newX > 100) newX = 0;
        if (newX < 0) newX = 100;

        return { ...flake, y: newY, x: newX };
      }));

      const mounds: SnowMound[] = [];
      groundSnowRef.current.forEach((height, x) => {
        mounds.push({
          x: x / 10,
          height,
          width: 1.2,
        });
      });
      setSnowMounds(mounds);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.container}>
      {/* Stars */}
      <div className={styles.stars}>
        {stars.map(star => (
          <div
            key={star.id}
            className={styles.star}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: 0.5 + Math.sin(star.sparklePhase) * 0.5,
            }}
          />
        ))}
      </div>

      {/* Moon */}
      <div className={styles.moon} />

      {/* Sleighs */}
      {sleighs.map(sleigh => (
        <div
          key={sleigh.id}
          className={styles.sleighContainer}
          style={{
            animation: `fly${sleigh.startX < 0 ? 'Right' : 'Left'} ${sleigh.duration}s linear ${sleigh.delay}s infinite`,
            left: `${sleigh.startX}%`,
            top: `${sleigh.startY}%`,
          }}
        >
          <svg width="200" height="80" viewBox="0 0 200 80" className={styles.sleigh}>
            {/* Reindeer */}
            <g transform="translate(10, 20)">
              <ellipse cx="15" cy="25" rx="8" ry="10" fill="#8B4513" />
              <ellipse cx="12" cy="18" rx="5" ry="6" fill="#8B4513" />
              <circle cx="10" cy="16" r="2" fill="#000" />
              <circle cx="8" cy="17" r="1" fill="#fff" />
              <line x1="10" y1="10" x2="7" y2="5" stroke="#654321" strokeWidth="2" />
              <line x1="14" y1="10" x2="17" y2="5" stroke="#654321" strokeWidth="2" />
              <line x1="10" y1="35" x2="10" y2="42" stroke="#654321" strokeWidth="2" />
              <line x1="20" y1="35" x2="20" y2="42" stroke="#654321" strokeWidth="2" />
              <ellipse cx="6" cy="18" rx="1" ry="1.5" fill="#ff0000" />
            </g>

            <g transform="translate(35, 22)">
              <ellipse cx="15" cy="25" rx="8" ry="10" fill="#8B4513" />
              <ellipse cx="12" cy="18" rx="5" ry="6" fill="#8B4513" />
              <circle cx="10" cy="16" r="2" fill="#000" />
              <line x1="10" y1="10" x2="7" y2="5" stroke="#654321" strokeWidth="2" />
              <line x1="14" y1="10" x2="17" y2="5" stroke="#654321" strokeWidth="2" />
              <line x1="10" y1="35" x2="10" y2="42" stroke="#654321" strokeWidth="2" />
              <line x1="20" y1="35" x2="20" y2="42" stroke="#654321" strokeWidth="2" />
            </g>

            <g transform="translate(60, 20)">
              <ellipse cx="15" cy="25" rx="8" ry="10" fill="#8B4513" />
              <ellipse cx="12" cy="18" rx="5" ry="6" fill="#8B4513" />
              <circle cx="10" cy="16" r="2" fill="#000" />
              <line x1="10" y1="10" x2="7" y2="5" stroke="#654321" strokeWidth="2" />
              <line x1="14" y1="10" x2="17" y2="5" stroke="#654321" strokeWidth="2" />
              <line x1="10" y1="35" x2="10" y2="42" stroke="#654321" strokeWidth="2" />
              <line x1="20" y1="35" x2="20" y2="42" stroke="#654321" strokeWidth="2" />
            </g>

            {/* Sleigh body */}
            <g transform="translate(100, 30)">
              <path d="M 0 20 Q 0 10 10 10 L 50 10 L 50 30 Q 45 35 35 35 L 10 35 Q 0 35 0 25 Z" fill="#8B0000" stroke="#600" strokeWidth="2" />
              <rect x="10" y="12" width="38" height="18" fill="#A00" />
              <ellipse cx="15" cy="37" rx="6" ry="3" fill="#FFD700" />
              <ellipse cx="45" cy="37" rx="6" ry="3" fill="#FFD700" />

              {/* Santa */}
              <circle cx="30" cy="15" r="5" fill="#FFE4C4" />
              <rect x="25" y="20" width="10" height="8" fill="#ff0000" rx="2" />
              <path d="M 27 10 L 27 13 L 33 13 L 33 10 Q 30 8 27 10" fill="#ff0000" />
              <rect x="26" y="12" width="8" height="2" fill="#fff" />
              <circle cx="28" cy="15" r="0.8" fill="#000" />
              <circle cx="32" cy="15" r="0.8" fill="#000" />

              {/* Gifts */}
              <rect x="38" y="18" width="6" height="6" fill="#00aa00" />
              <rect x="38.5" y="18" width="5" height="1" fill="#FFD700" />
              <rect x="40.5" y="18" width="1" height="6" fill="#FFD700" />
            </g>

            {/* Reins */}
            <line x1="30" y1="50" x2="100" y2="45" stroke="#654321" strokeWidth="1" strokeDasharray="2,2" />
            <line x1="55" y1="52" x2="105" y2="47" stroke="#654321" strokeWidth="1" strokeDasharray="2,2" />
            <line x1="80" y1="50" x2="110" y2="45" stroke="#654321" strokeWidth="1" strokeDasharray="2,2" />
          </svg>
        </div>
      ))}

      {/* Pine Trees */}
      <div className={styles.trees}>
        <div className={styles.tree} style={{ left: '10%', bottom: '12%' }}>
          <div className={styles.treeTop}>
            <div className={styles.triangle}></div>
            <div className={styles.triangle} style={{ top: '30%' }}></div>
            <div className={styles.triangle} style={{ top: '60%' }}></div>
          </div>
          <div className={styles.treeTrunk}></div>
        </div>

        <div className={styles.tree} style={{ left: '25%', bottom: '10%', transform: 'scale(0.8)' }}>
          <div className={styles.treeTop}>
            <div className={styles.triangle}></div>
            <div className={styles.triangle} style={{ top: '30%' }}></div>
            <div className={styles.triangle} style={{ top: '60%' }}></div>
          </div>
          <div className={styles.treeTrunk}></div>
        </div>

        <div className={styles.tree} style={{ left: '75%', bottom: '10%', transform: 'scale(0.9)' }}>
          <div className={styles.treeTop}>
            <div className={styles.triangle}></div>
            <div className={styles.triangle} style={{ top: '30%' }}></div>
            <div className={styles.triangle} style={{ top: '60%' }}></div>
          </div>
          <div className={styles.treeTrunk}></div>
        </div>

        <div className={styles.tree} style={{ left: '88%', bottom: '12%', transform: 'scale(1.1)' }}>
          <div className={styles.treeTop}>
            <div className={styles.triangle}></div>
            <div className={styles.triangle} style={{ top: '30%' }}></div>
            <div className={styles.triangle} style={{ top: '60%' }}></div>
          </div>
          <div className={styles.treeTrunk}></div>
        </div>
      </div>

      {/* Snowflakes */}
      <div className={styles.snow}>
        {snowflakes.map(flake => (
          <div
            key={flake.id}
            className={styles.snowflake}
            style={{
              left: `${flake.x}%`,
              top: `${flake.y}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
            }}
          />
        ))}
      </div>

      {/* Snow mounds on ground */}
      <div className={styles.groundSnow}>
        {snowMounds.map((mound, idx) => (
          <div
            key={idx}
            className={styles.snowMound}
            style={{
              left: `${mound.x}%`,
              width: `${mound.width}%`,
              height: `${mound.height}px`,
            }}
          />
        ))}
      </div>

      {/* Ground */}
      <div className={styles.ground} />

      {/* Content */}
      <div className={styles.content}>
        <h1 className={styles.title}>
          🎅 Visit Santa at the North Pole! ⛄
        </h1>
        <p className={styles.subtitle}>
          Last-Minute Adventure to Santa's Magical Workshop!
        </p>
        <div className={styles.features}>
          <div className={styles.feature}>
            <span className={styles.emoji}>🎁</span>
            <p>Meet Santa & His Elves</p>
          </div>
          <div className={styles.feature}>
            <span className={styles.emoji}>🦌</span>
            <p>Feed the Reindeer</p>
          </div>
          <div className={styles.feature}>
            <span className={styles.emoji}>🏠</span>
            <p>Tour Santa's Workshop</p>
          </div>
          <div className={styles.feature}>
            <span className={styles.emoji}>❄️</span>
            <p>Play in Real Snow</p>
          </div>
        </div>
        <button className={styles.button}>
          Book Your Adventure Now! 🎄
        </button>
        <p className={styles.info}>
          Limited spots available! Perfect for kids 7-11 years old.
        </p>
      </div>
    </div>
  );
}
