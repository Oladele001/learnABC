import { useState } from "react";

function App() {
  // Data for the learning app
  const alphabetData = [
    {
      letter: "A",
      word: "Apple",
      image:
        "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=500",
    },
    {
      letter: "B",
      word: "Ball",
      image:
        "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=500",
    },
    {
      letter: "C",
      word: "Cat",
      image:
        "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=500",
    },
    {
      letter: "D",
      word: "Dog",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
  ];

  // Store the current item index
  const [currentIndex, setCurrentIndex] = useState(0);

  // Move to next item
  const nextItem = () => {
    if (currentIndex < alphabetData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  // Move to previous item
  const previousItem = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Get the current object
  const currentItem = alphabetData[currentIndex];

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <img
        src={currentItem.image}
        alt={currentItem.word}
        style={{
          width: "300px",
          height: "300px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h1>
        {currentItem.letter} for {currentItem.word}
      </h1>

      <button
        onClick={previousItem}
        disabled={currentIndex === 0}
        style={{ marginRight: "10px" }}
      >
        Previous
      </button>

      <button
        onClick={nextItem}
        disabled={currentIndex === alphabetData.length - 1}
      >
        Next
      </button>
    </div>
  );
}

export default App;