import { AbsoluteFill, Sequence, Audio, staticFile } from "remotion";
import { AnimatedWord } from "./AnimatedWord";
import { wordData } from "./data";

export const TypographyVideo = () => {
  return (
    // 1. We change the main wrapper to be black and use Flexbox to center its contents
    <AbsoluteFill style={{ backgroundColor: "black", justifyContent: "center", alignItems: "center" }}> 
      
      {/* 2. The Voiceover Track */}
      <Audio src={staticFile("one43.wav")} />

      {/* 3. The Background Music */}
      <Audio src={staticFile("bg-music.mp3")} volume={0.50} />

      {/* 4. The "Cinematic" Green Middle Section */}
      <div 
        style={{
          width: "100%",
          height: "1080px", // This gives you a perfect 1:1 square in the middle of the screen
          backgroundColor: "#f2f5f3",
          position: "relative", // Crucial: This forces your text percentages (X/Y) to calculate based on this box, not the whole screen
          overflow: "hidden", // Prevents anything from bleeding into the black bars
        }}
      >
        {/* 5. The Kinetic Typography */}
        {wordData.map((word, index) => (
          <Sequence
            key={index}
            from={word.startFrame}
            durationInFrames={word.duration}
          >
            <AnimatedWord
              text={word.text}
              font={word.font}
              size={word.size}
              x={word.x}
              y={word.y}
            />
          </Sequence>
        ))}
      </div>

    </AbsoluteFill>
  );
};