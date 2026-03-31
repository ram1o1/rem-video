import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const AnimatedWord = ({ text, font, size, x, y }: { text: string, font: string, size: number, x: string, y: string }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // This creates a bouncy pop-out effect
  const scale = spring({
    fps,
    frame,
    config: {
      damping: 12, // Lower damping means more bounce
      mass: 0.5,
    },
  });

return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        fontFamily: font,
        fontSize: `${size}px`,
        color: "white",
        fontWeight: "bold",
        // This centers the word perfectly on your X/Y dot, while keeping the bounce!
        transform: `translate(-50%, -50%) scale(${scale})`, 
        textShadow: "4px 4px 15px rgba(0,0,0,0.3)",
        letterSpacing: "5px",
        whiteSpace: "nowrap", // Stops the text from wrapping
      }}
    >
      {text}
    </div>
  );
};