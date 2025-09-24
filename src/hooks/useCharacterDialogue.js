import { useState, useEffect } from 'react';
import { characterDialogues } from '../data/characterDialogues';

// Dialogue manager hook
export const useCharacterDialogue = (level, userPosition, biblicalPosition, lastAction) => {
  const [currentMessage, setCurrentMessage] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [messageType, setMessageType] = useState('start');

  const character = characterDialogues[level];

  useEffect(() => {
    // Show start message when game begins
    if (userPosition === 0 && biblicalPosition === 0 && character?.startMessages) {
      const startMsg = character.startMessages[Math.floor(Math.random() * character.startMessages.length)];
      setCurrentMessage(startMsg);
      setMessageType('start');
      setIsVisible(true);
      
      setTimeout(() => setIsVisible(false), 4000);
    }
  }, [level, character?.startMessages]);

  useEffect(() => {
    if (lastAction && character) {
      let messages = [];
      let type = '';

      switch (lastAction.type) {
        case 'correct':
          messages = character.correctMessages || [];
          type = 'correct';
          break;
        case 'wrong':
          messages = character.wrongMessages || [];
          type = 'wrong';
          break;
        case 'win':
          messages = character.winMessages || [];
          type = 'win';
          break;
        case 'lose':
          messages = character.loseMessages || [];
          type = 'lose';
          break;
        default:
          return;
      }

      if (messages.length > 0) {
        const message = messages[Math.floor(Math.random() * messages.length)];
        setCurrentMessage(message);
        setMessageType(type);
        setIsVisible(true);

        setTimeout(() => setIsVisible(false), 3500);
      }
    }
  }, [lastAction, character]);

  return {
    message: currentMessage,
    isVisible,
    messageType,
    characterName: character?.name || 'Unknown'
  };
};
