"use client";

import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import {
  Cloud,
  fetchSimpleIcons,
  ICloud,
  renderSimpleIcon,
  SimpleIcon,
} from "react-icon-cloud";

// Resolution notes:
// - The canvas backing store is 2x its displayed size so it stays crisp on HiDPI screens.
// - Icons are rasterized at their final size (ICON_SIZE) with imageScale 1, instead of
//   being rendered small and upscaled, which is what made them blurry before.
const CANVAS_SIZE = 840;
const ICON_SIZE = 88;

export const cloudProps: Omit<ICloud, "children"> = {
  containerProps: {
    style: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
    },
  },
  // The library spreads canvasProps onto <canvas> after its 1000x1000 defaults,
  // but types it as HTMLAttributes, which lacks width/height.
  canvasProps: {
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
    style: { width: "100%", maxWidth: 440, height: "auto", aspectRatio: "1 / 1" },
  } as React.CanvasHTMLAttributes<HTMLCanvasElement>,
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: 1,
    activeCursor: "default",
    tooltip: "native",
    initial: [0.1, -0.1],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: "#0000",
    maxSpeed: 0.04,
    minSpeed: 0.02,
  },
};

export const renderCustomIcon = (icon: SimpleIcon, theme: string) => {
  const bgHex = theme === "light" ? "#f7f8fb" : "#0b0e16";
  const fallbackHex = theme === "light" ? "#6e6e73" : "#ffffff";
  const minContrastRatio = theme === "dark" ? 2 : 1.2;

  return renderSimpleIcon({
    icon,
    bgHex,
    fallbackHex,
    minContrastRatio,
    size: ICON_SIZE,
    aProps: {
      href: undefined,
      target: undefined,
      rel: undefined,
      onClick: (e: any) => e.preventDefault(),
    },
  });
};

export type DynamicCloudProps = {
  iconSlugs: string[];
};

type IconData = Awaited<ReturnType<typeof fetchSimpleIcons>>;

export default function IconCloud({ iconSlugs }: DynamicCloudProps) {
  const [data, setData] = useState<IconData | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    fetchSimpleIcons({ slugs: Array.from(new Set(iconSlugs)) }).then(setData);
  }, [iconSlugs]);

  const renderedIcons = useMemo(() => {
    if (!data) return null;

    return Object.values(data.simpleIcons)
      // skip slugs the icon CDN no longer ships (they come back with an empty path)
      .filter((icon) => icon && typeof icon.path === "string" && icon.path.length > 20)
      .map((icon) => renderCustomIcon(icon, resolvedTheme || "light"));
  }, [data, resolvedTheme]);

  return (
    // @ts-ignore
    <Cloud {...cloudProps}>
      <>{renderedIcons}</>
    </Cloud>
  );
}
