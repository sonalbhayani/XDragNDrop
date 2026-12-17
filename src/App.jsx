
import React, { useState } from "react";

function App() {
  const [digits, setDigits] = useState([
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9
  ]);

  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  // Drag Start
  const handleDragStart = (index, e) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(index));
  };

  // Drag Over
  const handleDragOver = (index, e) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  // Drop and shift digits
  const handleDrop = (targetIndex, e) => {
    e.preventDefault();

    const sourceIndex = draggedIndex;

    if (sourceIndex === null || sourceIndex === targetIndex) {
      return;
    }

    const updatedDigits = [...digits];

    // Remove dragged item
    const [draggedDigit] = updatedDigits.splice(sourceIndex, 1);

    // Insert at target position
    updatedDigits.splice(targetIndex, 0, draggedDigit);

    setDigits(updatedDigits);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  // Drag End
  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg p-8">

        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Drag & Drop Numbers
          </h1>

          <p className="text-gray-500 mt-2">
            Drag any number to rearrange the order.
          </p>
        </header>

        {/* Digit Grid */}
        <div className="grid grid-cols-5 gap-4">
          {digits.map((digit, index) => (
            <div
              key={digit}
              draggable={true}
              onDragStart={(e) => handleDragStart(index, e)}
              onDragOver={(e) => handleDragOver(index, e)}
              onDrop={(e) => handleDrop(index, e)}
              onDragEnd={handleDragEnd}
              className={`
                h-20 flex items-center justify-center
                rounded-lg border-2 text-2xl font-bold
                cursor-grab select-none transition-all duration-200

                ${
                  draggedIndex === index
                    ? "opacity-40 border-blue-500 bg-blue-100"
                    : "border-gray-300 bg-gray-50"
                }

                ${
                  dragOverIndex === index && draggedIndex !== index
                    ? "border-dashed border-blue-600 bg-blue-50 scale-105"
                    : ""
                }
              `}
            >
              {digit}
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="text-center mt-8 text-sm text-gray-500">
          Tip: Drag and drop numbers to change their positions.
        </footer>

      </div>
    </div>
  );
}

export default App;
