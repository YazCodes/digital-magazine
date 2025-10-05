"use client"; // to help with the interactive components 

// This file should run on the client side (in the browser), not on the server.”

import { useState } from "react"
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

export default function Home() {
  return (
    <main style={{ textAlign: "center", padding: "50px" }}>
      <h1>✨ Welcome to Room ✨</h1>
      <p>Drag the character to explore the rooms!</p>

      <DndProvider backend={HTML5Backend}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            alignItems: "center",
            flexWrap: "wrap",
            marginTop: "40px",
          }}
        >
          <Character />
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "30px",
              flexWrap: "wrap",
            }}
          >
            <ImageSpot id="music" image="./folder.png" text="🎶 Welcome to the Music Room!" />
            <ImageSpot id="fashion" image="./folder.png" text="👗 Welcome to the Fashion Room!" />
            <ImageSpot id="travel" image="./folder.png" text="🌍 Welcome to the Travel Room!" />
            <ImageSpot id="culture" image="./folder.png" text="🎭 Welcome to the Culture Room!" />
          </div>
        </div>
      </DndProvider>
    </main>
  );
}

function Character() {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "CHARACTER",
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <img
      ref={drag}
      src="/hello-kitty.png"
      alt="Character"
      style={{
        width: "120px",
        cursor: "grab",
        opacity: isDragging ? 0.0 : 1,
      }}
    />
  );
}

function ImageSpot({ id, image, text }) {
  const [showText, setShowText] = useState(false);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "CHARACTER",
    drop: () => setShowText(true),
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div ref={drop}>
      <img src={image} alt={id} />
      {showText && <div>{text}</div>}
    </div>
  );
}
