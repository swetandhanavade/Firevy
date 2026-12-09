
import React, { useEffect, useRef } from "react";
import "../../styles/CustomCursor.css";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const circleRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const circle = circleRef.current;

    if (!cursor || !circle) return;

    let mouseX = 0;
    let mouseY = 0;
    let circleX = 0;
    let circleY = 0;
    let animationFrame;

    const moveCursor = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    };

    const animateCircle = () => {
      circleX += (mouseX - circleX) * 0.12;
      circleY += (mouseY - circleY) * 0.12;

      circle.style.left = `${circleX}px`;
      circle.style.top = `${circleY}px`;

      animationFrame = requestAnimationFrame(animateCircle);
    };

    // Show cursor only over images
    const handleMouseOver = (e) => {
      if (e.target.closest("img")) {
        cursor.classList.add("cursor-visible");
        circle.classList.add("cursor-visible");
      }
    };

    // Hide cursor when leaving image
    const handleMouseOut = (e) => {
      if (
        e.target.closest("img") &&
        !e.relatedTarget?.closest?.("img")
      ) {
        cursor.classList.remove("cursor-visible");
        circle.classList.remove("cursor-visible");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    animationFrame = requestAnimationFrame(animateCircle);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <div
        ref={circleRef}
        className="custom-cursor-circle"
      />

      <div
        ref={cursorRef}
        className="custom-cursor-dot"
      />
    </>
  );
};

export default CustomCursor;
