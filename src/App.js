import React, { useState, useEffect, useCallback } from 'react';

export default function App() {
  const [length, setLength] = useState(8);
  const [randomString, setRandomString] = useState('');

  const generateRandomString = useCallback(() => {
    const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      result += characters[randomIndex];
    }
    return result;
  }, [length]);

  const handleGenerate = () => {
    setRandomString(generateRandomString());
  };

  useEffect(() => {
    setRandomString(generateRandomString());
  }, [generateRandomString]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Random String Generator</h1>

      <div className="flex flex-col items-center mb-4">
        <label className="mb-2 font-semibold">String Length:</label>
        <input
          type="number"
          value={length}
          min={1}
          max={50}
          onChange={(e) => setLength(Number(e.target.value))}
          className="p-2 border rounded-lg w-32 text-center"
        />
      </div>

      <button
        onClick={handleGenerate}
        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 mb-6"
      >
        Generate Random String
      </button>

      {randomString && (
        <div className="p-4 bg-white rounded-lg shadow w-full max-w-xl text-center font-mono text-lg break-words">
          {randomString}
        </div>
      )}
    </div>
  );
}
