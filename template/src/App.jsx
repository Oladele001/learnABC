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
    {
      letter: "E",
      word: "Elephant",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "F",
      word: "Fish",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "G",
      word: "Giraffe",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "H",
      word: "Horse",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "I",
      word: "Igloo",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "J",
      word: "Jaguar",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "K",
      word: "Kangaroo",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "L",
      word: "Lion",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "M",
      word: "Monkey",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "N",
      word: "Nest",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "O",
      word: "Owl",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "P",
      word: "Penguin",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "Q",
      word: "Queen",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "R",
      word: "Rabbit",
      image:
        "https://images.unsplash  .com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "S",
      word: "Sun",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "T",
      word: "Tiger",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "U",
      word: "Umbrella",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "V",
      word: "Violin",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "W",
      word: "Whale",
      image:      "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500", 
    },
    {
      letter: "X",
      word: "Xylophone",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "Y",
      word: "Yak",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    },
    {
      letter: "Z",
      word: "Zebra",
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