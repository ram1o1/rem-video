import { AbsoluteFill, Sequence, Audio, staticFile } from "remotion";
import { AnimatedWord } from "./AnimatedWord";
import { wordData } from "./data";

export const TypographyVideo = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#16471d" }}> {/* Green Background */}
      
      {/* 1. The Voiceover Track */}
      <Audio src={staticFile("one43.wav")} />

      {/* 2. The Background Music (Make sure to add a file named bg-music.mp3 to your public folder) */}
      <Audio src={staticFile("bg-music.mp3")} volume={0.50} />

      {/* 3. The Kinetic Typography */}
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
    </AbsoluteFill>
  );
};