import React, { useState, useEffect } from 'react';

// Tooltip component for character dialogue
export const CharacterTooltip = ({ message, position, isVisible, characterName }) => {
  const [debouncedVisible, setDebouncedVisible] = useState(false);
  const [stablePosition, setStablePosition] = useState(position);

  // Debounce visibility to prevent flickering
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedVisible(isVisible);
    }, 50); // Small delay to prevent rapid flickering

    return () => clearTimeout(timer);
  }, [isVisible]);

  // Stabilize position to prevent rapid changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setStablePosition(position);
    }, 100);

    return () => clearTimeout(timer);
  }, [position]);

  if (!debouncedVisible) return null;

  // Position tooltip to the right if character is on the left half, top if on the right half
  const isLeftSide = stablePosition < 50;
  const tooltipStyle = isLeftSide 
    ? {
        left: `${Math.max(10, Math.min(stablePosition + 8, 90))}%`,
        top: '50%',
        transform: 'translateY(-50%)',
        maxWidth: '200px',
        zIndex: 1001,
        transition: 'left 0.2s ease-out'
      }
    : {
        left: `${Math.max(10, Math.min(stablePosition, 90))}%`,
        bottom: '120px',
        transform: 'translateX(-50%)',
        maxWidth: '200px',
        zIndex: 1001,
        transition: 'left 0.2s ease-out'
      };

  return (
    <div 
      className={`character-tooltip ${characterName.toLowerCase()}-tooltip`}
      style={tooltipStyle}
    >
      <div className="tooltip-content">
        <div className="character-name">{characterName}</div>
        <div className="dialogue-message">{message}</div>
      </div>
      <div className={`tooltip-arrow ${isLeftSide ? 'arrow-right' : 'arrow-top'}`}></div>
    </div>
  );
};

