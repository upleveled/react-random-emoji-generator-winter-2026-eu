import './App.css';
import { find, has, random } from 'node-emoji';
import { useState } from 'react';

// ✅ random emoji on page load
// ✅ new random emoji on Generate button click
// ✅ show emoji name under emoji
// ✅ choosing an emoji by name
// ✅ showing error if invalid emoji name entered

export default function App() {
  const [emoji, setEmoji] = useState(random());
  const [chosenEmoji, setChosenEmoji] = useState('');

  const chosenEmojiExists = has(chosenEmoji);

  return (
    <div className="App">
      <div
        style={{
          fontSize: '60px',
          height: '85px',
        }}
      >
        {emoji.emoji}
      </div>
      <div style={{ padding: 5, background: '#eee', marginBottom: 10 }}>
        {emoji.name}
      </div>

      <button
        onClick={() => {
          setEmoji(random());
        }}
      >
        Generate
      </button>

      <div style={{ marginTop: 10 }}>
        {/* Controlled component */}
        <input
          value={chosenEmoji}
          onChange={(event) => {
            const newChosenEmoji = event.currentTarget.value;
            setChosenEmoji(newChosenEmoji);

            const foundEmoji = find(newChosenEmoji);
            if (foundEmoji) {
              setEmoji({
                emoji: foundEmoji.emoji,
                name: foundEmoji.key,
              });
            }
          }}
        />

        <div>{!chosenEmojiExists ? 'Emoji name not found' : ''}</div>
      </div>
    </div>
  );
}
