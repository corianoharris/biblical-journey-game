import React, { useState, useEffect } from 'react';
import { BiblicalScene } from './BiblicalScenes';
import { CharacterTooltip } from './CharacterDialogue';
import { getMotivationalMessage } from '../data/characterDialogues';

// User Character SVG - African American Child
export const UserCharacter = ({ position = 0, isMoving = false }) => (
  <div 
    className={`character user-character ${isMoving ? 'moving' : ''}`}
    style={{ left: `${position}%` }}
  >
    <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
      {/* Body */}
      <ellipse cx="30" cy="45" rx="15" ry="25" fill="#FFB3E6" stroke="#FF99E0" strokeWidth="2"/>
      
      {/* Head */}
      <circle cx="30" cy="20" r="12" fill="#D2B48C" stroke="#C19A6B" strokeWidth="2"/>
      
      {/* Hair (curly/textured) */}
      <g fill="#4A4A4A">
        <circle cx="22" cy="12" r="3" opacity="0.8"/>
        <circle cx="26" cy="10" r="3" opacity="0.8"/>
        <circle cx="30" cy="9" r="3" opacity="0.8"/>
        <circle cx="34" cy="10" r="3" opacity="0.8"/>
        <circle cx="38" cy="12" r="3" opacity="0.8"/>
        <circle cx="20" cy="16" r="2.5" opacity="0.8"/>
        <circle cx="40" cy="16" r="2.5" opacity="0.8"/>
        <circle cx="24" cy="14" r="2" opacity="0.8"/>
        <circle cx="36" cy="14" r="2" opacity="0.8"/>
      </g>
      
      {/* Eyes */}
      <circle cx="26" cy="17" r="2" fill="#2C3E50"/>
      <circle cx="34" cy="17" r="2" fill="#2C3E50"/>
      <circle cx="26" cy="17" r="0.8" fill="#FFFFFF"/>
      <circle cx="34" cy="17" r="0.8" fill="#FFFFFF"/>
      
      {/* Smile */}
      <path d="M 25 23 Q 30 27 35 23" stroke="#2C3E50" strokeWidth="1.5" fill="none"/>
      
      {/* Arms */}
      <ellipse cx="15" cy="35" rx="4" ry="12" fill="#D2B48C" transform="rotate(-20 15 35)"/>
      <ellipse cx="45" cy="35" rx="4" ry="12" fill="#D2B48C" transform="rotate(20 45 35)"/>
      
      {/* Legs */}
      <ellipse cx="22" cy="65" rx="4" ry="12" fill="#FFB3E6"/>
      <ellipse cx="38" cy="65" rx="4" ry="12" fill="#FFB3E6"/>
      
      {/* Cape (for heroic effect) */}
      <path d="M 20 30 Q 15 35 18 50 Q 30 45 42 50 Q 45 35 40 30" fill="#B3E5FF" opacity="0.9"/>
    </svg>
  </div>
);

// Adam Character (Creation)
export const AdamCharacter = ({ position = 0, isMoving = false }) => (
  <div 
    className={`character biblical-character ${isMoving ? 'moving' : ''}`}
    style={{ left: `${position}%` }}
  >
    <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
      {/* Body */}
      <ellipse cx="30" cy="45" rx="15" ry="25" fill="#9370DB" stroke="#6A0DAD" strokeWidth="2"/>
      
      {/* Head */}
      <circle cx="30" cy="20" r="12" fill="#F4C2A1" stroke="#D4A574" strokeWidth="2"/>
      
      {/* Beard */}
      <path d="M 22 25 Q 30 32 38 25 Q 35 30 30 32 Q 25 30 22 25" fill="#DDA0DD"/>
      
      {/* Eyes */}
      <circle cx="26" cy="17" r="2" fill="#2C3E50"/>
      <circle cx="34" cy="17" r="2" fill="#2C3E50"/>
      
      {/* Arms */}
      <ellipse cx="15" cy="35" rx="4" ry="12" fill="#D2B48C" transform="rotate(-10 15 35)"/>
      <ellipse cx="45" cy="35" rx="4" ry="12" fill="#D2B48C" transform="rotate(10 45 35)"/>
      
      {/* Legs */}
      <ellipse cx="22" cy="65" rx="4" ry="12" fill="#9370DB"/>
      <ellipse cx="38" cy="65" rx="4" ry="12" fill="#9370DB"/>
      
      {/* Apple in hand */}
      <circle cx="12" cy="30" r="3" fill="#FF0000"/>
    </svg>
  </div>
);

// Moses Character (Exodus)
export const MosesCharacter = ({ position = 0, isMoving = false }) => (
  <div 
    className={`character biblical-character ${isMoving ? 'moving' : ''}`}
    style={{ left: `${position}%` }}
  >
    <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
      {/* Robe */}
      <ellipse cx="30" cy="45" rx="18" ry="28" fill="#4A4A4A" stroke="#2C2C2C" strokeWidth="2"/>
      
      {/* Head */}
      <circle cx="30" cy="18" r="12" fill="#D2B48C" stroke="#C19A6B" strokeWidth="2"/>
      
      {/* Long beard */}
      <path d="M 20 22 Q 30 35 40 22 Q 38 40 30 42 Q 22 40 20 22" fill="#FFFFFF"/>
      
      {/* Eyes */}
      <circle cx="26" cy="15" r="2" fill="#2C3E50"/>
      <circle cx="34" cy="15" r="2" fill="#2C3E50"/>
      
      {/* Staff */}
      <line x1="50" y1="10" x2="50" y2="70" stroke="#9370DB" strokeWidth="3"/>
      <circle cx="50" cy="10" r="2" fill="#DDA0DD"/>
      
      {/* Arms */}
      <ellipse cx="45" cy="30" rx="4" ry="10" fill="#D2B48C"/>
      <ellipse cx="15" cy="35" rx="4" ry="12" fill="#D2B48C"/>
      
      {/* Legs */}
      <ellipse cx="25" cy="65" rx="4" ry="12" fill="#9370DB"/>
      <ellipse cx="35" cy="65" rx="4" ry="12" fill="#9370DB"/>
    </svg>
  </div>
);

// David Character (David vs Goliath)
export const DavidCharacter = ({ position = 0, isMoving = false }) => (
  <div 
    className={`character biblical-character ${isMoving ? 'moving' : ''}`}
    style={{ left: `${position}%` }}
  >
    <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
      {/* Body (smaller, younger) */}
      <ellipse cx="30" cy="50" rx="12" ry="20" fill="#228B22" stroke="#006400" strokeWidth="2"/>
      
      {/* Head */}
      <circle cx="30" cy="22" r="10" fill="#F4C2A1" stroke="#D4A574" strokeWidth="2"/>
      
      {/* Hair */}
      <path d="M 20 15 Q 30 8 40 15 Q 35 12 30 12 Q 25 12 20 15" fill="#DDA0DD"/>
      
      {/* Eyes */}
      <circle cx="27" cy="20" r="1.5" fill="#2C3E50"/>
      <circle cx="33" cy="20" r="1.5" fill="#2C3E50"/>
      
      {/* Slingshot */}
      <path d="M 8 25 Q 12 20 16 25" stroke="#8B4513" strokeWidth="2" fill="none"/>
      <circle cx="12" cy="22" r="1" fill="#696969"/>
      
      {/* Arms */}
      <ellipse cx="18" cy="40" rx="3" ry="10" fill="#F4C2A1" transform="rotate(-30 18 40)"/>
      <ellipse cx="42" cy="40" rx="3" ry="10" fill="#F4C2A1" transform="rotate(30 42 40)"/>
      
      {/* Legs */}
      <ellipse cx="25" cy="65" rx="3" ry="10" fill="#228B22"/>
      <ellipse cx="35" cy="65" rx="3" ry="10" fill="#228B22"/>
    </svg>
  </div>
);

// Jesus Character (Crucifixion/Resurrection)
export const JesusCharacter = ({ position = 0, isMoving = false }) => (
  <div 
    className={`character biblical-character ${isMoving ? 'moving' : ''}`}
    style={{ left: `${position}%` }}
  >
    <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
      {/* Robe */}
      <ellipse cx="30" cy="45" rx="16" ry="26" fill="#FFFFFF" stroke="#E6E6E6" strokeWidth="2"/>
      
      {/* Head */}
      <circle cx="30" cy="20" r="12" fill="#F4C2A1" stroke="#D4A574" strokeWidth="2"/>
      
      {/* Hair */}
      <path d="M 18 12 Q 30 8 42 12 Q 38 15 30 16 Q 22 15 18 12" fill="#DDA0DD"/>
      
      {/* Halo */}
      <circle cx="30" cy="20" r="18" stroke="#FFD700" strokeWidth="2" fill="none" opacity="0.7"/>
      
      {/* Eyes */}
      <circle cx="26" cy="18" r="2" fill="#2C3E50"/>
      <circle cx="34" cy="18" r="2" fill="#2C3E50"/>
      
      {/* Gentle smile */}
      <path d="M 26 24 Q 30 26 34 24" stroke="#2C3E50" strokeWidth="1" fill="none"/>
      
      {/* Arms (outstretched) */}
      <ellipse cx="10" cy="35" rx="4" ry="12" fill="#F4C2A1" transform="rotate(-45 10 35)"/>
      <ellipse cx="50" cy="35" rx="4" ry="12" fill="#F4C2A1" transform="rotate(45 50 35)"/>
      
      {/* Legs */}
      <ellipse cx="25" cy="65" rx="4" ry="12" fill="#FFFFFF"/>
      <ellipse cx="35" cy="65" rx="4" ry="12" fill="#FFFFFF"/>
      
      {/* Cross behind (subtle) */}
      <line x1="30" y1="5" x2="30" y2="35" stroke="#9370DB" strokeWidth="2" opacity="0.3"/>
      <line x1="20" y1="15" x2="40" y2="15" stroke="#9370DB" strokeWidth="2" opacity="0.3"/>
    </svg>
  </div>
);

// Character selector based on level
export const BiblicalCharacter = ({ level, position, isMoving }) => {
  const characters = {
    1: AdamCharacter,
    2: MosesCharacter,
    3: DavidCharacter,
    4: JesusCharacter,
    5: JesusCharacter // Resurrection uses same Jesus character
  };
  
  const CharacterComponent = characters[level] || AdamCharacter;
  return <CharacterComponent position={position} isMoving={isMoving} />;
};

// Racing Track Component with Scenes and Dialogue
export const RacingTrack = ({ 
  userPosition, 
  biblicalPosition, 
  level, 
  userMoving, 
  biblicalMoving,
  dialogue 
}) => {
  const [userMotivation, setUserMotivation] = useState('');
  const [biblicalMotivation, setBiblicalMotivation] = useState('');
  const [showUserMotivation, setShowUserMotivation] = useState(false);
  const [showBiblicalMotivation, setShowBiblicalMotivation] = useState(false);

  const biblicalCharacterName = {
    1: "ADAM",
    2: "MOSES", 
    3: "DAVID",
    4: "JESUS",
    5: "JESUS"
  }[level];

  // Show motivational messages at milestones
  useEffect(() => {
    const userMilestone = Math.floor(userPosition / 25) * 25;
    const biblicalMilestone = Math.floor(biblicalPosition / 25) * 25;

    if (userMilestone > 0 && userMilestone % 25 === 0 && userPosition >= userMilestone && userPosition < userMilestone + 5) {
      const message = getMotivationalMessage(level, userMilestone, 'YOU');
      if (message) {
        setUserMotivation(message);
        setShowUserMotivation(true);
        setTimeout(() => setShowUserMotivation(false), 3000);
      }
    }

    if (biblicalMilestone > 0 && biblicalMilestone % 25 === 0 && biblicalPosition >= biblicalMilestone && biblicalPosition < biblicalMilestone + 5) {
      const message = getMotivationalMessage(level, biblicalMilestone, biblicalCharacterName);
      if (message) {
        setBiblicalMotivation(message);
        setShowBiblicalMotivation(true);
        setTimeout(() => setShowBiblicalMotivation(false), 3000);
      }
    }
  }, [userPosition, biblicalPosition, level, biblicalCharacterName]);
  
  return (
    <div className={`racing-track ${dialogue && dialogue.isVisible && dialogue.messageType === 'conversation' ? 'conversational-dialogue-active' : ''}`}>
      {/* Biblical Scene Background */}
      <BiblicalScene level={level} />
      
      <div className="track-background">
        {/* Start Line */}
        <div className="start-line">START</div>
        
        {/* Finish Line */}
        <div className="finish-line">FINISH</div>
        
        {/* Track lanes */}
        <div className="track-lane user-lane">
          <div className="lane-label">ALEX</div>
          <UserCharacter position={userPosition} isMoving={userMoving} />
          
          {/* User motivational tooltip */}
          {showUserMotivation && (
            <div 
              className="motivation-tooltip user-motivation"
              style={{ left: `${Math.max(15, Math.min(userPosition, 85))}%` }}
            >
              <div className="tooltip-content">
                <div className="motivation-message">{userMotivation}</div>
              </div>
              <div 
                className="tooltip-arrow"
                style={{
                  left: '50%' // Center arrow since tooltip follows user position
                }}
              ></div>
            </div>
          )}
        </div>
        
        <div className="track-lane biblical-lane">
          <div className="lane-label">{biblicalCharacterName}</div>
          <BiblicalCharacter 
            level={level} 
            position={biblicalPosition} 
            isMoving={biblicalMoving} 
          />
          
          {/* Biblical character motivational tooltip */}
          {showBiblicalMotivation && (
            <div 
              className="motivation-tooltip biblical-motivation"
              style={{ left: `${Math.max(15, Math.min(biblicalPosition, 85))}%` }}
            >
              <div className="tooltip-content">
                <div className="character-name">{biblicalCharacterName}</div>
                <div className="motivation-message">{biblicalMotivation}</div>
              </div>
              <div 
                className="tooltip-arrow"
                style={{
                  left: '50%' // Center arrow since tooltip follows biblical character position
                }}
              ></div>
            </div>
          )}
        </div>
        
        {/* Progress markers */}
        <div className="progress-markers">
          {[25, 50, 75].map(marker => (
            <div key={marker} className="progress-marker" style={{ left: `${marker}%` }}>
              {marker}%
            </div>
          ))}
        </div>
      </div>

      {/* Character dialogue tooltip */}
      {dialogue && (
        <CharacterTooltip 
          message={dialogue.message}
          position={biblicalPosition}
          isVisible={dialogue.isVisible}
          characterName={dialogue.characterName}
        />
      )}
    </div>
  );
};
