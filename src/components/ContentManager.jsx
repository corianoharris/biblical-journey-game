import React, { useState, useEffect } from 'react';
import { gameContentDB, AGE_RANGES, DEFAULT_CONTENT } from '../utils/indexedDB';
import { levelScenes } from './BiblicalScenes';

const ContentManager = ({ onBack, resetTrigger }) => {
  const [selectedAgeRange, setSelectedAgeRange] = useState('ages-4-6');
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [contentType, setContentType] = useState('hangman'); // 'hangman', 'trivia', or 'scenes'
  const [customContent, setCustomContent] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [message, setMessage] = useState('');
  const [expandedQuestions, setExpandedQuestions] = useState(new Set([0])); // Question 1 (index 0) expanded by default
  const [selectedScene, setSelectedScene] = useState(0); // Currently selected scene for preview

  // Reset state when resetTrigger changes
  useEffect(() => {
    if (resetTrigger) {
      console.log('Resetting ContentManager state');
      setSelectedAgeRange('ages-4-6');
      setSelectedLevel(1);
      setContentType('hangman');
      setCustomContent([]);
      setIsEditing(false);
      setShowPreview(false);
      setShowEditor(false);
      setMessage('');
      setExpandedQuestions(new Set([0]));
      setSelectedScene(0);
    }
  }, [resetTrigger]);

  useEffect(() => {
    loadContent();
    // Auto-expand editor when switching to trivia or scenes
    if (contentType === 'trivia' || contentType === 'scenes') {
      setShowEditor(true);
    } else {
      setShowEditor(false);
    }
  }, [selectedAgeRange, selectedLevel, contentType]);

  const loadContent = async () => {
    try {
      await gameContentDB.init();
      
      let content = [];
      if (contentType === 'hangman') {
        content = await gameContentDB.getHangmanWords(selectedLevel, selectedAgeRange);
      } else if (contentType === 'trivia') {
        content = await gameContentDB.getTriviaQuestions(selectedLevel, selectedAgeRange);
      } else if (contentType === 'scenes') {
        // Scenes don't need to be loaded from database - they're static
        content = [];
      }

      console.log('Loaded content for', contentType, 'level', selectedLevel, 'age', selectedAgeRange, ':', content);

      if (contentType === 'scenes') {
        // Scenes don't have editable content - just set empty array
        setCustomContent([]);
        setIsEditing(false);
      } else if (content.length > 0) {
        setCustomContent(content);
        setIsEditing(true);
      } else {
        // Load default content
        const defaultData = DEFAULT_CONTENT[selectedAgeRange];
        console.log('Default data for age range:', selectedAgeRange, ':', defaultData);
        
        if (defaultData && defaultData[contentType + (contentType === 'hangman' ? 'Words' : 'Questions')]) {
          const defaultItems = defaultData[contentType + (contentType === 'hangman' ? 'Words' : 'Questions')][selectedLevel];
          console.log('Default items for level', selectedLevel, ':', defaultItems);
          
          if (defaultItems) {
            const formattedContent = defaultItems.map((item, index) => {
              if (contentType === 'hangman') {
                return {
                  id: `default-${index}`,
                  word: item,
                  level: selectedLevel,
                  ageRange: selectedAgeRange,
                  isDefault: true
                };
              } else {
                return {
                  id: `default-${index}`,
                  question: item.question,
                  options: item.options,
                  correct: item.correct,
                  level: selectedLevel,
                  ageRange: selectedAgeRange,
                  isDefault: true
                };
              }
            });
            console.log('Formatted content:', formattedContent);
            setCustomContent(formattedContent);
          }
        } else {
          console.log('No default data found, setting empty array');
          setCustomContent([]);
        }
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Error loading content:', error);
      setMessage('Error loading content');
    }
  };

  const addNewItem = () => {
    const newItem = contentType === 'hangman' 
      ? { id: Date.now(), word: '', level: selectedLevel, ageRange: selectedAgeRange }
      : { 
          id: Date.now(), 
          question: '', 
          options: ['', '', '', ''], 
          correct: 0, 
          explanation: '',
          level: selectedLevel, 
          ageRange: selectedAgeRange 
        };
    
    setCustomContent([...(customContent || []), newItem]);
    setIsEditing(true);
    
    // Auto-expand new trivia questions
    if (contentType === 'trivia') {
      setExpandedQuestions(prev => new Set([...prev, (customContent || []).length]));
    }
  };

  const toggleQuestionExpansion = (index) => {
    setExpandedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const updateItem = (id, field, value) => {
    setCustomContent(content => 
      (content || []).map(item => 
        item.id === id ? { ...item, [field]: value } : item
      )
    );
    setIsEditing(true);
  };

  const updateTriviaOption = (id, optionIndex, value) => {
    setCustomContent(content => 
      (content || []).map(item => 
        item.id === id 
          ? { ...item, options: item.options.map((opt, idx) => idx === optionIndex ? value : opt) }
          : item
      )
    );
    setIsEditing(true);
  };

  const deleteItem = (id) => {
    setCustomContent(content => (content || []).filter(item => item.id !== id));
    setIsEditing(true);
  };

  const saveContent = async () => {
    try {
      await gameContentDB.init();
      
      const contentToSave = (customContent || []).map(item => ({
        ...item,
        level: selectedLevel,
        ageRange: selectedAgeRange
      }));

      if (contentType === 'hangman') {
        await gameContentDB.saveHangmanWords(contentToSave);
      } else {
        await gameContentDB.saveTriviaQuestions(contentToSave);
      }

      setMessage('Content saved successfully!');
      setIsEditing(false);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error saving content:', error);
      setMessage('Error saving content');
    }
  };

  const resetToDefault = async () => {
    try {
      await gameContentDB.init();
      
      if (contentType === 'hangman') {
        await gameContentDB.deleteHangmanWords(selectedLevel, selectedAgeRange);
      } else {
        await gameContentDB.deleteTriviaQuestions(selectedLevel, selectedAgeRange);
      }

      loadContent();
      setMessage('Reset to default content');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error resetting content:', error);
      setMessage('Error resetting content');
    }
  };

  const renderHangmanEditor = () => (
    <div className="content-editor">
      <div className="editor-header">
        <h3>📝 Hangman Words Editor</h3>
        <button className="add-btn" onClick={addNewItem}>
          ➕ Add New Word
        </button>
      </div>
      
      <div className="words-list">
        {(customContent || []).map((item, index) => (
          <div key={item.id} className="word-item">
            <div className="word-input">
              <label>Word {index + 1}:</label>
              <input
                type="text"
                value={item.word}
                onChange={(e) => updateItem(item.id, 'word', e.target.value.toUpperCase())}
                placeholder="Enter word (letters only)"
                maxLength="15"
              />
              <button 
                className="delete-btn"
                onClick={() => deleteItem(item.id)}
                title="Delete word"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTriviaEditor = () => {
    console.log('Rendering trivia editor with content:', customContent);
    return (
      <div className="content-editor">
        <div className="editor-header">
          <h3>🧠 Trivia Questions Editor</h3>
          <button className="add-btn" onClick={addNewItem}>
            ➕ Add New Question
          </button>
        </div>
      
      <div className="questions-list">
        {(customContent || []).length === 0 ? (
          <div className="empty-state">
            <p>No trivia questions found. Click "Add New Question" to create one!</p>
          </div>
        ) : (
          (customContent || []).map((item, index) => {
            const isExpanded = expandedQuestions.has(index);
            return (
              <div key={item.id} className="question-item">
                <div 
                  className="question-header clickable"
                  onClick={() => toggleQuestionExpansion(index)}
                >
                  <div className="question-title">
                    <span className="expand-icon">
                      {isExpanded ? '🔽' : '▶️'}
                    </span>
                    <h4>Question {index + 1}</h4>
                    {item.question && (
                      <span className="question-preview">
                        {item.question.length > 50 
                          ? `${item.question.substring(0, 50)}...` 
                          : item.question
                        }
                      </span>
                    )}
                  </div>
                  <button 
                    className="delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteItem(item.id);
                    }}
                    title="Delete question"
                  >
                    🗑️
                  </button>
                </div>
                
                {isExpanded && (
                  <div className="question-content">
                    <div className="question-input">
                      <label>Question:</label>
                      <textarea
                        value={item.question}
                        onChange={(e) => updateItem(item.id, 'question', e.target.value)}
                        placeholder="Enter your question here..."
                        rows="2"
                      />
                    </div>
                    
                    <div className="options-input">
                      <label>Answer Options:</label>
                      {(item.options || []).map((option, optionIndex) => (
                        <div key={optionIndex} className="option-input">
                          <input
                            type="radio"
                            name={`correct-${item.id}`}
                            checked={item.correct === optionIndex}
                            onChange={() => updateItem(item.id, 'correct', optionIndex)}
                          />
                          <input
                            type="text"
                            value={option}
                            onChange={(e) => updateTriviaOption(item.id, optionIndex, e.target.value)}
                            placeholder={`Option ${optionIndex + 1}`}
                          />
                        </div>
                      ))}
                    </div>
                    
                    <div className="explanation-input">
                      <label>Explanation:</label>
                      <textarea
                        value={item.explanation || ''}
                        onChange={(e) => updateItem(item.id, 'explanation', e.target.value)}
                        placeholder="Enter explanation for the correct answer..."
                        rows="2"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
  };

  const renderSceneEditor = () => {
    const availableScenes = levelScenes[selectedLevel] || [];
    
    return (
      <div className="content-editor">
        <div className="editor-header">
          <h3>🎨 Biblical Scenes Editor</h3>
          <div className="scene-info">
            <span>Level {selectedLevel} has {availableScenes.length} scenes</span>
          </div>
        </div>
        
        <div className="scenes-list">
          {availableScenes.map((SceneComponent, index) => (
            <div key={index} className="scene-item">
              <div className="scene-header">
                <h4>Scene {index + 1}</h4>
                <button 
                  className="preview-btn"
                  onClick={() => setSelectedScene(index)}
                >
                  👁️ Preview
                </button>
              </div>
              
              <div className="scene-preview-container">
                <div className="scene-mini-preview">
                  <SceneComponent />
                </div>
              </div>
              
              <div className="scene-description">
                <p>
                  {index === 0 && selectedLevel === 1 && "Garden of Eden with Tree of Knowledge"}
                  {index === 1 && selectedLevel === 1 && "Garden of Eden with Tree of Life and River"}
                  {index === 0 && selectedLevel === 2 && "Israelites in Egypt with Moses"}
                  {index === 1 && selectedLevel === 2 && "Red Sea Parting with Israelites Crossing"}
                  {index === 0 && selectedLevel === 3 && "David vs Goliath Battle Scene"}
                  {index === 1 && selectedLevel === 3 && "Valley of Elah with David and Goliath"}
                  {index === 0 && selectedLevel === 4 && "Crucifixion at Calvary"}
                  {index === 1 && selectedLevel === 4 && "Golgotha Hill with Three Crosses"}
                  {index === 0 && selectedLevel === 5 && "Resurrection Garden Scene"}
                  {index === 1 && selectedLevel === 5 && "Empty Tomb with Rolled Stone"}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="scene-info-section">
          <h4>📝 Scene Selection Info</h4>
          <ul>
            <li>Each level now has multiple biblical scenes</li>
            <li>The game randomly selects one scene each time you play</li>
            <li>This adds variety and keeps the game fresh</li>
            <li>All scenes are historically and biblically accurate</li>
          </ul>
        </div>
      </div>
    );
  };

  const renderPreview = () => {
    if (contentType === 'hangman') {
      return (
        <div className="preview-section">
          <h3>📖 Preview: Hangman Words</h3>
          <div className="preview-words">
            {(customContent || []).map((item, index) => (
              <div key={item.id} className="preview-word">
                {item.word ? item.word.split('').map((letter, i) => (
                  <span key={i} className="letter-box">{letter}</span>
                )) : <span className="empty-word">Empty word</span>}
              </div>
            ))}
          </div>
        </div>
      );
    } else if (contentType === 'scenes') {
      const availableScenes = levelScenes[selectedLevel] || [];
      const SceneComponent = availableScenes[selectedScene];
      
      return (
        <div className="preview-section">
          <h3>🎨 Preview: Biblical Scene</h3>
          <div className="scene-preview-large">
            {SceneComponent ? (
              <div className="scene-full-preview">
                <SceneComponent />
                <div className="scene-selector">
                  <p>Scene {selectedScene + 1} of {availableScenes.length}</p>
                  <div className="scene-nav-buttons">
                    {availableScenes.map((_, index) => (
                      <button
                        key={index}
                        className={`scene-nav-btn ${selectedScene === index ? 'active' : ''}`}
                        onClick={() => setSelectedScene(index)}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p>No scenes available for this level</p>
            )}
          </div>
        </div>
      );
    } else {
      return (
        <div className="preview-section">
          <h3>📖 Preview: Trivia Questions</h3>
          <div className="preview-questions">
            {(customContent || []).map((item, index) => (
              <div key={item.id} className="preview-question">
                <h4>Q{index + 1}: {item.question || 'Empty question'}</h4>
                <div className="preview-options">
                  {(item.options || []).map((option, optionIndex) => (
                    <div 
                      key={optionIndex} 
                      className={`preview-option ${item.correct === optionIndex ? 'correct' : ''}`}
                    >
                      {option || `Empty option ${optionIndex + 1}`}
                      {item.correct === optionIndex && ' ✓'}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="content-manager">
      <div className="content-manager-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Game
        </button>
        <h1>🎮 Content Manager</h1>
        <p>Customize hangman words and trivia questions by age range</p>
      </div>

      {message && (
        <div className="message">
          {message}
        </div>
      )}

      <div className="content-controls">
        <div className="control-group">
          <label>Age Range:</label>
          <select 
            value={selectedAgeRange} 
            onChange={(e) => setSelectedAgeRange(e.target.value)}
          >
            {AGE_RANGES.map(range => (
              <option key={range.id} value={range.id}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label>Level:</label>
          <select 
            value={selectedLevel} 
            onChange={(e) => setSelectedLevel(parseInt(e.target.value))}
          >
            <option value={1}>Level 1 - Creation</option>
            <option value={2}>Level 2 - Exodus</option>
            <option value={3}>Level 3 - David vs Goliath</option>
            <option value={4}>Level 4 - Crucifixion</option>
            <option value={5}>Level 5 - Resurrection</option>
          </select>
        </div>

        <div className="control-group">
          <label>Content Type:</label>
          <select 
            value={contentType} 
            onChange={(e) => setContentType(e.target.value)}
          >
            <option value="hangman">Hangman Words</option>
            <option value="trivia">Trivia Questions</option>
            <option value="scenes">Biblical Scenes</option>
          </select>
        </div>

        <div className="control-group">
          <button 
            className={`preview-btn ${showPreview ? 'active' : ''}`}
            onClick={() => setShowPreview(!showPreview)}
          >
            {showPreview ? '📖 Hide Preview' : '📖 Show Preview'}
          </button>
        </div>

        <div className="control-group">
          <button 
            className={`editor-btn ${showEditor ? 'active' : ''}`}
            onClick={() => setShowEditor(!showEditor)}
          >
            {showEditor ? '📝 Hide Editor' : '📝 Show Editor'}
          </button>
        </div>
      </div>

      <div className="content-editor-container">
        {!showEditor && (
          <div className="collapsed-editor-state">
            <div className="collapsed-message">
              <h3>📝 {contentType === 'hangman' ? 'Hangman Words' : 'Trivia Questions'} Editor</h3>
              <p>Click "Show Editor" to start editing {contentType === 'hangman' ? 'words' : 'questions'}</p>
              <button 
                className="editor-btn"
                onClick={() => setShowEditor(true)}
              >
                📝 Show Editor
              </button>
            </div>
          </div>
        )}
        
        {showEditor && (() => {
          try {
            console.log('Rendering content editor for:', contentType, 'with content:', customContent);
            if (contentType === 'hangman') {
              return renderHangmanEditor();
            } else if (contentType === 'trivia') {
              return renderTriviaEditor();
            } else if (contentType === 'scenes') {
              return renderSceneEditor();
            }
            return null;
          } catch (error) {
            console.error('Error rendering editor:', error);
            return (
              <div className="error-content">
                <h2>⚠️ Error Loading Editor</h2>
                <p>There was an error loading the {contentType} editor.</p>
                <button onClick={() => window.location.reload()} className="retry-btn">
                  🔄 Refresh Page
                </button>
              </div>
            );
          }
        })()}
        
        {showPreview && renderPreview()}
      </div>

      <div className="content-actions">
        <button 
          className="save-btn"
          onClick={saveContent}
          disabled={!isEditing}
        >
          💾 Save Changes
        </button>
        
        <button 
          className="reset-btn"
          onClick={resetToDefault}
        >
          🔄 Reset to Default
        </button>
        
        <button 
          className="load-btn"
          onClick={loadContent}
        >
          📥 Reload Content
        </button>
      </div>

      <div className="content-info">
        <h3>ℹ️ Instructions</h3>
        <ul>
          <li><strong>Hangman Words:</strong> Enter words using only letters (A-Z). Words will be automatically converted to uppercase.</li>
          <li><strong>Trivia Questions:</strong> Write clear questions and provide 4 answer options. Select the correct answer with the radio button.</li>
          <li><strong>Age Ranges:</strong> Choose content appropriate for different age groups. Default content is provided for each range.</li>
          <li><strong>Saving:</strong> Custom content is saved locally and will override default content for that level and age range.</li>
          <li><strong>Reset:</strong> Use "Reset to Default" to remove custom content and return to built-in content.</li>
        </ul>
      </div>
    </div>
  );
};

export default ContentManager;

