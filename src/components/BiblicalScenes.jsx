import React, { useState, useEffect } from 'react';

// Garden of Eden Scene (Level 1)
export const CreationScene = () => (
  <div className="biblical-scene creation-scene">
    <svg width="100%" height="200" viewBox="0 0 800 200" className="scene-background">
      {/* Sky gradient */}
      <defs>
        <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#87CEEB" />
          <stop offset="100%" stopColor="#98FB98" />
        </linearGradient>
        <linearGradient id="groundGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#90EE90" />
          <stop offset="100%" stopColor="#228B22" />
        </linearGradient>
      </defs>
      
      {/* Sky */}
      <rect width="800" height="120" fill="url(#skyGradient)" />
      
      {/* Ground */}
      <rect y="120" width="800" height="80" fill="url(#groundGradient)" />
      
      {/* Tree of Knowledge */}
      <g transform="translate(650, 60)">
        <rect x="-5" y="30" width="10" height="40" fill="#8B4513" />
        <circle cx="0" cy="30" r="25" fill="#228B22" />
        <circle cx="-8" cy="25" r="3" fill="#FF0000" opacity="0.8" />
        <circle cx="8" cy="35" r="3" fill="#FF0000" opacity="0.8" />
        <circle cx="0" cy="20" r="3" fill="#FF0000" opacity="0.8" />
      </g>
      
      {/* Garden flowers */}
      <g className="flowers">
        <circle cx="100" cy="160" r="4" fill="#FF69B4" />
        <circle cx="200" cy="155" r="4" fill="#FFB6C1" />
        <circle cx="300" cy="165" r="4" fill="#FF1493" />
        <circle cx="500" cy="158" r="4" fill="#FF69B4" />
      </g>
      
      {/* Rivers */}
      <path d="M 0 140 Q 200 130 400 140 Q 600 150 800 140" stroke="#4169E1" strokeWidth="3" fill="none" opacity="0.7" />
      
      {/* Sun */}
      <circle cx="700" cy="40" r="20" fill="#FFD700" opacity="0.8" />
      
      {/* Clouds */}
      <ellipse cx="150" cy="30" rx="25" ry="10" fill="white" opacity="0.7" />
      <ellipse cx="400" cy="25" rx="30" ry="12" fill="white" opacity="0.7" />
    </svg>
  </div>
);

// Red Sea Crossing Scene (Level 2)
export const ExodusScene = () => (
  <div className="biblical-scene exodus-scene">
    <svg width="100%" height="200" viewBox="0 0 800 200" className="scene-background">
      <defs>
        <linearGradient id="desertSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE4B5" />
          <stop offset="100%" stopColor="#DEB887" />
        </linearGradient>
        <linearGradient id="seaWater" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4682B4" />
          <stop offset="100%" stopColor="#191970" />
        </linearGradient>
      </defs>
      
      {/* Desert sky */}
      <rect width="800" height="100" fill="url(#desertSky)" />
      
      {/* Parted Red Sea - Left wall */}
      <rect x="0" y="100" width="300" height="100" fill="url(#seaWater)" />
      
      {/* Parted Red Sea - Right wall */}
      <rect x="500" y="100" width="300" height="100" fill="url(#seaWater)" />
      
      {/* Dry path in the middle */}
      <rect x="300" y="100" width="200" height="100" fill="#D2B48C" />
      
      {/* Water walls effect */}
      <path d="M 300 100 L 300 200" stroke="#87CEEB" strokeWidth="8" opacity="0.6" />
      <path d="M 500 100 L 500 200" stroke="#87CEEB" strokeWidth="8" opacity="0.6" />
      
      {/* Egyptian pyramids in distance */}
      <polygon points="50,100 80,60 110,100" fill="#CD853F" opacity="0.6" />
      <polygon points="120,100 140,75 160,100" fill="#CD853F" opacity="0.6" />
      
      {/* Cloud pillar */}
      <rect x="400" y="20" width="20" height="80" fill="#F5F5F5" opacity="0.8" />
      <ellipse cx="410" cy="20" rx="15" ry="8" fill="#F5F5F5" opacity="0.8" />
      
      {/* Desert sand dunes */}
      <path d="M 600 100 Q 650 90 700 100 Q 750 110 800 100 L 800 200 L 600 200 Z" fill="#F4A460" opacity="0.5" />
    </svg>
  </div>
);

// Valley of Elah Scene (Level 3)
export const DavidGoliathScene = () => (
  <div className="biblical-scene david-scene">
    <svg width="100%" height="200" viewBox="0 0 800 200" className="scene-background">
      <defs>
        <linearGradient id="battleSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B0C4DE" />
          <stop offset="100%" stopColor="#778899" />
        </linearGradient>
      </defs>
      
      {/* Cloudy sky */}
      <rect width="800" height="120" fill="url(#battleSky)" />
      
      {/* Valley ground */}
      <rect y="120" width="800" height="80" fill="#9ACD32" />
      
      {/* Hills in background */}
      <path d="M 0 120 Q 100 80 200 120 Q 300 90 400 120 Q 500 85 600 120 Q 700 95 800 120 L 800 200 L 0 200 Z" fill="#8FBC8F" />
      
      {/* Israelite camp (left) */}
      <g transform="translate(50, 140)">
        <polygon points="0,20 10,0 20,20" fill="#8B4513" />
        <polygon points="30,25 40,5 50,25" fill="#8B4513" />
        <polygon points="15,30 25,10 35,30" fill="#8B4513" />
      </g>
      
      {/* Philistine camp (right) */}
      <g transform="translate(700, 135)">
        <polygon points="0,25 12,0 24,25" fill="#696969" />
        <polygon points="30,30 42,5 54,30" fill="#696969" />
        <polygon points="15,35 27,10 39,35" fill="#696969" />
      </g>
      
      {/* Stream in the valley */}
      <path d="M 0 170 Q 200 165 400 170 Q 600 175 800 170" stroke="#4169E1" strokeWidth="4" fill="none" opacity="0.8" />
      
      {/* Smooth stones in stream */}
      <ellipse cx="350" cy="170" rx="3" ry="2" fill="#D3D3D3" />
      <ellipse cx="380" cy="172" rx="3" ry="2" fill="#D3D3D3" />
      <ellipse cx="420" cy="168" rx="3" ry="2" fill="#D3D3D3" />
      
      {/* Battle banners */}
      <g transform="translate(100, 100)">
        <line x1="0" y1="0" x2="0" y2="40" stroke="#8B4513" strokeWidth="2" />
        <rect x="0" y="0" width="20" height="12" fill="#4169E1" />
      </g>
      
      <g transform="translate(680, 95)">
        <line x1="0" y1="0" x2="0" y2="45" stroke="#8B4513" strokeWidth="2" />
        <rect x="0" y="0" width="20" height="12" fill="#8B0000" />
      </g>
    </svg>
  </div>
);

// Calvary/Golgotha Scene (Level 4)
export const CrucifixionScene = () => (
  <div className="biblical-scene crucifixion-scene">
    <svg width="100%" height="200" viewBox="0 0 800 200" className="scene-background">
      <defs>
        <linearGradient id="darkSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2F4F4F" />
          <stop offset="100%" stopColor="#696969" />
        </linearGradient>
      </defs>
      
      {/* Dark sky during crucifixion */}
      <rect width="800" height="120" fill="url(#darkSky)" />
      
      {/* Rocky hill of Golgotha */}
      <path d="M 0 120 Q 200 100 400 120 Q 600 110 800 120 L 800 200 L 0 200 Z" fill="#A0522D" />
      
      {/* Rocky outcrops */}
      <ellipse cx="150" cy="140" rx="20" ry="8" fill="#8B4513" />
      <ellipse cx="650" cy="145" rx="25" ry="10" fill="#8B4513" />
      <ellipse cx="400" cy="135" rx="15" ry="6" fill="#8B4513" />
      
      {/* Jerusalem city walls in distance */}
      <rect x="600" y="100" width="150" height="20" fill="#D2B48C" opacity="0.7" />
      <rect x="620" y="90" width="10" height="30" fill="#D2B48C" opacity="0.7" />
      <rect x="650" y="85" width="12" height="35" fill="#D2B48C" opacity="0.7" />
      <rect x="680" y="88" width="10" height="32" fill="#D2B48C" opacity="0.7" />
      
      {/* Three crosses on hill */}
      <g transform="translate(350, 110)">
        <line x1="0" y1="0" x2="0" y2="40" stroke="#8B4513" strokeWidth="3" />
        <line x1="-12" y1="10" x2="12" y2="10" stroke="#8B4513" strokeWidth="3" />
      </g>
      
      <g transform="translate(400, 105)">
        <line x1="0" y1="0" x2="0" y2="45" stroke="#8B4513" strokeWidth="4" />
        <line x1="-15" y1="12" x2="15" y2="12" stroke="#8B4513" strokeWidth="4" />
      </g>
      
      <g transform="translate(450, 110)">
        <line x1="0" y1="0" x2="0" y2="40" stroke="#8B4513" strokeWidth="3" />
        <line x1="-12" y1="10" x2="12" y2="10" stroke="#8B4513" strokeWidth="3" />
      </g>
      
      {/* Dark clouds */}
      <ellipse cx="200" cy="40" rx="40" ry="15" fill="#2F2F2F" opacity="0.8" />
      <ellipse cx="500" cy="35" rx="50" ry="18" fill="#2F2F2F" opacity="0.8" />
      <ellipse cx="700" cy="45" rx="35" ry="12" fill="#2F2F2F" opacity="0.8" />
    </svg>
  </div>
);

// Garden Tomb Scene (Level 5)
export const ResurrectionScene = () => (
  <div className="biblical-scene resurrection-scene">
    <svg width="100%" height="200" viewBox="0 0 800 200" className="scene-background">
      <defs>
        <linearGradient id="dawnSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE4E1" />
          <stop offset="50%" stopColor="#FFA07A" />
          <stop offset="100%" stopColor="#87CEEB" />
        </linearGradient>
        <radialGradient id="holyLight" cx="50%" cy="30%">
          <stop offset="0%" stopColor="#FFFACD" opacity="0.8" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      
      {/* Dawn sky */}
      <rect width="800" height="120" fill="url(#dawnSky)" />
      
      {/* Holy light radiating */}
      <circle cx="400" cy="60" r="80" fill="url(#holyLight)" />
      
      {/* Garden ground */}
      <rect y="120" width="800" height="80" fill="#90EE90" />
      
      {/* Rocky tomb entrance */}
      <g transform="translate(350, 100)">
        <ellipse cx="50" cy="50" rx="60" ry="30" fill="#A0522D" />
        <ellipse cx="50" cy="50" rx="45" ry="25" fill="#2F2F2F" />
        
        {/* Rolled away stone */}
        <circle cx="10" cy="70" r="18" fill="#808080" />
        <circle cx="10" cy="70" r="15" fill="#A9A9A9" />
      </g>
      
      {/* Garden plants and flowers */}
      <g className="garden-plants">
        <rect x="100" y="150" width="3" height="20" fill="#228B22" />
        <circle cx="101" cy="148" r="4" fill="#FF69B4" />
        
        <rect x="200" y="155" width="3" height="15" fill="#228B22" />
        <circle cx="201" cy="153" r="3" fill="#FFB6C1" />
        
        <rect x="600" y="145" width="3" height="25" fill="#228B22" />
        <circle cx="601" cy="143" r="5" fill="#FF1493" />
        
        <rect x="700" y="160" width="3" height="12" fill="#228B22" />
        <circle cx="701" cy="158" r="3" fill="#FF69B4" />
      </g>
      
      {/* Olive trees */}
      <g transform="translate(150, 120)">
        <rect x="-2" y="20" width="4" height="25" fill="#8B4513" />
        <ellipse cx="0" cy="20" rx="15" ry="8" fill="#556B2F" />
      </g>
      
      <g transform="translate(650, 125)">
        <rect x="-2" y="15" width="4" height="30" fill="#8B4513" />
        <ellipse cx="0" cy="15" rx="18" ry="10" fill="#556B2F" />
      </g>
      
      {/* Morning sun rays */}
      <g transform="translate(400, 60)">
        <line x1="0" y1="-40" x2="0" y2="-60" stroke="#FFD700" strokeWidth="2" opacity="0.6" />
        <line x1="28" y1="-28" x2="40" y2="-40" stroke="#FFD700" strokeWidth="2" opacity="0.6" />
        <line x1="40" y1="0" x2="60" y2="0" stroke="#FFD700" strokeWidth="2" opacity="0.6" />
        <line x1="28" y1="28" x2="40" y2="40" stroke="#FFD700" strokeWidth="2" opacity="0.6" />
        <line x1="-28" y1="-28" x2="-40" y2="-40" stroke="#FFD700" strokeWidth="2" opacity="0.6" />
        <line x1="-40" y1="0" x2="-60" y2="0" stroke="#FFD700" strokeWidth="2" opacity="0.6" />
      </g>
    </svg>
  </div>
);

// Additional Creation Scene
const CreationScene2 = () => (
  <div className="biblical-scene creation-scene">
    <svg width="800" height="200" viewBox="0 0 800 200">
      {/* Different Garden Layout */}
      <rect width="800" height="200" fill="url(#creationGradient)" />
      
      {/* Tree of Life (center) */}
      <g transform="translate(400, 80)">
        <rect x="-8" y="40" width="16" height="60" fill="#8B4513" />
        <circle cx="0" cy="40" r="35" fill="#228B22" />
        <circle cx="0" cy="40" r="25" fill="#32CD32" />
      </g>
      
      {/* Additional Trees */}
      <g transform="translate(200, 90)">
        <rect x="-4" y="30" width="8" height="40" fill="#8B4513" />
        <circle cx="0" cy="30" r="20" fill="#228B22" />
      </g>
      
      <g transform="translate(600, 85)">
        <rect x="-6" y="35" width="12" height="50" fill="#8B4513" />
        <circle cx="0" cy="35" r="25" fill="#228B22" />
      </g>
      
      {/* River flowing through */}
      <path d="M0,150 Q200,140 400,150 T800,150" stroke="#4169E1" strokeWidth="8" fill="none" opacity="0.7" />
    </svg>
  </div>
);

// Additional Exodus Scene
const ExodusScene2 = () => (
  <div className="biblical-scene exodus-scene">
    <svg width="800" height="200" viewBox="0 0 800 200">
      {/* Red Sea Parted */}
      <rect width="800" height="200" fill="url(#redSeaGradient)" />
      
      {/* Parted Waters */}
      <rect x="0" y="0" width="300" height="200" fill="#1E90FF" opacity="0.8" />
      <rect x="500" y="0" width="300" height="200" fill="#1E90FF" opacity="0.8" />
      
      {/* Dry Land Path */}
      <rect x="300" y="50" width="200" height="100" fill="#D2691E" opacity="0.9" />
      
      {/* People Crossing */}
      <g transform="translate(320, 80)">
        <circle cx="0" cy="0" r="3" fill="#8B4513" />
        <rect x="-2" y="0" width="4" height="8" fill="#FF6347" />
      </g>
      
      <g transform="translate(350, 85)">
        <circle cx="0" cy="0" r="3" fill="#8B4513" />
        <rect x="-2" y="0" width="4" height="8" fill="#4169E1" />
      </g>
    </svg>
  </div>
);

// Additional David vs Goliath Scene
const DavidGoliathScene2 = () => (
  <div className="biblical-scene david-scene">
    <svg width="800" height="200" viewBox="0 0 800 200">
      {/* Valley of Elah */}
      <rect width="800" height="200" fill="url(#valleyGradient)" />
      
      {/* Hills on sides */}
      <polygon points="0,200 0,100 150,80 150,200" fill="#8B7355" opacity="0.8" />
      <polygon points="650,200 650,80 800,100 800,200" fill="#8B7355" opacity="0.8" />
      
      {/* Central valley */}
      <rect x="150" y="120" width="500" height="80" fill="#90EE90" opacity="0.7" />
      
      {/* David with sling */}
      <g transform="translate(300, 150)">
        <circle cx="0" cy="0" r="4" fill="#8B4513" />
        <rect x="-2" y="0" width="4" height="12" fill="#4169E1" />
        <line x1="5" y1="-2" x2="15" y2="-5" stroke="#8B4513" strokeWidth="2" />
      </g>
      
      {/* Goliath */}
      <g transform="translate(600, 140)">
        <circle cx="0" cy="0" r="6" fill="#8B4513" />
        <rect x="-3" y="0" width="6" height="16" fill="#8B0000" />
        <rect x="-8" y="8" width="16" height="4" fill="#C0C0C0" />
      </g>
    </svg>
  </div>
);

// Additional Crucifixion Scene
const CrucifixionScene2 = () => (
  <div className="biblical-scene crucifixion-scene">
    <svg width="800" height="200" viewBox="0 0 800 200">
      {/* Golgotha Hill */}
      <rect width="800" height="200" fill="url(#golgothaGradient)" />
      
      {/* Hill shape */}
      <polygon points="300,200 350,120 450,120 500,200" fill="#8B7355" opacity="0.8" />
      
      {/* Three crosses */}
      <g transform="translate(350, 100)">
        <line x1="0" y1="0" x2="0" y2="60" stroke="#8B4513" strokeWidth="4" />
        <line x1="-15" y1="15" x2="15" y2="15" stroke="#8B4513" strokeWidth="4" />
      </g>
      
      <g transform="translate(400, 95)">
        <line x1="0" y1="0" x2="0" y2="70" stroke="#8B4513" strokeWidth="5" />
        <line x1="-18" y1="20" x2="18" y2="20" stroke="#8B4513" strokeWidth="5" />
      </g>
      
      <g transform="translate(450, 100)">
        <line x1="0" y1="0" x2="0" y2="60" stroke="#8B4513" strokeWidth="4" />
        <line x1="-15" y1="15" x2="15" y2="15" stroke="#8B4513" strokeWidth="4" />
      </g>
    </svg>
  </div>
);

// Additional Resurrection Scene
const ResurrectionScene2 = () => (
  <div className="biblical-scene resurrection-scene">
    <svg width="800" height="200" viewBox="0 0 800 200">
      {/* Empty Tomb */}
      <rect width="800" height="200" fill="url(#tombGradient)" />
      
      {/* Rocky tomb entrance */}
      <g transform="translate(350, 80)">
        <ellipse cx="50" cy="50" rx="80" ry="40" fill="#A0522D" opacity="0.8" />
        <ellipse cx="50" cy="50" rx="60" ry="30" fill="#2F2F2F" opacity="0.9" />
        <rect x="20" y="30" width="60" height="40" fill="#2F2F2F" />
      </g>
      
      {/* Rolled away stone */}
      <g transform="translate(280, 90)">
        <circle cx="0" cy="0" r="15" fill="#696969" />
      </g>
      
      {/* Garden plants */}
      <g transform="translate(200, 140)">
        <rect x="-1" y="10" width="2" height="15" fill="#228B22" />
        <ellipse cx="0" cy="10" rx="4" ry="3" fill="#32CD32" />
      </g>
    </svg>
  </div>
);

// Scene collections for each level
const levelScenes = {
  1: [CreationScene, CreationScene2],
  2: [ExodusScene, ExodusScene2],
  3: [DavidGoliathScene, DavidGoliathScene2],
  4: [CrucifixionScene, CrucifixionScene2],
  5: [ResurrectionScene, ResurrectionScene2]
};

// Scene selector component with random selection
export const BiblicalScene = ({ level, sceneIndex = null }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const availableScenes = levelScenes[level] || levelScenes[1];
  
  // Initialize scene selection only once when level changes
  useEffect(() => {
    if (sceneIndex !== null) {
      setSelectedIndex(sceneIndex);
    } else if (selectedIndex === null) {
      // Randomly select a scene only once when component mounts or level changes
      setSelectedIndex(Math.floor(Math.random() * availableScenes.length));
    }
  }, [level, sceneIndex, selectedIndex, availableScenes.length]);
  
  // If no scene is selected yet, return null to prevent flickering
  if (selectedIndex === null || !availableScenes[selectedIndex]) {
    return null;
  }
  
  const SceneComponent = availableScenes[selectedIndex];
  return <SceneComponent />;
};

// Export scene collections for Content Manager
export { levelScenes };
