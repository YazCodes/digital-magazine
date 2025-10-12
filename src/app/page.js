"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (following) {
        setMousePos({ x: e.clientX, y: e.clientY });
      }
    };
    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [following]);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundImage: "url('/homepage.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      {/* Hello Kitty character */}
      <img
        src="/hello-kitty.png"
        alt="Character"
        onClick={() => setFollowing(!following)} 
        style={{
          width: "120px",
          position: "absolute",
          top: mousePos.y - 60, 
          left: mousePos.x - 60,
          cursor: "pointer",
          transition: "top 0.05s, left 0.05s", 
        }}
      />

      <img
        src="/folder.png"
        alt="Folder"
        style={{ position: "absolute", top: "20px", left: "20px", width: "80px" }}
      />
    </div>
  );
}
