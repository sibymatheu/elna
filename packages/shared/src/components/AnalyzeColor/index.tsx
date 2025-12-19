import { Box, Image } from "@chakra-ui/react";
import { isFunction } from "lodash";
import { useEffect, useRef } from "react";
import { useDynamicColor } from "@core/shared";
export const AnalyzeColor: React.FC<{
  image: string;
  onReady?: (c: string) => void;
}> = ({ image, onReady }) => {
  const { update } = useDynamicColor();
  const canvas = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const onLoadHandler = () => {
    if (!canvas.current || !imageRef.current) {
      return;
    }
    const ctx = canvas.current.getContext("2d");
    const width = (canvas.current.width = imageRef.current.width);
    const height = (canvas.current.height = imageRef.current.height);

    if (!ctx) return;
    ctx.drawImage(imageRef.current, 0, 0, width, height);
    const imageData = ctx.getImageData(0, 0, width, height).data;

    const colorCount: any = {};
    let maxCount = 0;
    let dominantColor = "";
    const tolerance = 150;

    for (let i = 0; i < imageData.length; i += 4) {
      const r = imageData[i];
      const g = imageData[i + 1];
      const b = imageData[i + 2];
      const a = imageData[i + 3];

      if (a === 0) continue; // Skip transparent
      if (
        Math.abs(r - g) < tolerance &&
        Math.abs(r - b) < tolerance &&
        Math.abs(g - b) < tolerance
      )
        continue;

      // Round for binning
      const key = `${Math.round(r / 16) * 16},${Math.round(g / 16) * 16},${Math.round(b / 16) * 16}`;
      colorCount[key] = (colorCount[key] || 0) + 1;

      if (colorCount[key] > maxCount) {
        maxCount = colorCount[key];
        dominantColor = key;
      }
      if (isFunction(onReady)) {
        onReady(dominantColor);
      }
      update((prev) => ({
        ...prev,
        color: dominantColor,
      }));
    }
  };

  useEffect(() => {
    return () => {};
  });
  return (
    <Box display={"none"}>
      <Box as="canvas" ref={canvas}></Box>
      <Image ref={imageRef} src={image} onLoad={onLoadHandler} />
    </Box>
  );
};
