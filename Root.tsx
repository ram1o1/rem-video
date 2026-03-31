import { Composition } from "remotion";
import { TypographyVideo } from "./TypographyVideo";

// 1. Import the fonts you want
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

// 2. Call the functions to load them
loadAnton();
loadMontserrat();

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="KineticTypography"
        component={TypographyVideo}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};