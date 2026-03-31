import { Composition } from "remotion";
import { TypographyVideo } from "./TypographyVideo";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="KineticTypography"
        component={TypographyVideo}
        durationInFrames={300} // 10 seconds total to give some breathing room at the end
        fps={30}
        width={1080} // 1080x1920 is perfect for TikTok/Reels/Shorts
        height={1920}
      />
    </>
  );
};