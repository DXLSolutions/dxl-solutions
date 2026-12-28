import type { FC, ReactNode, SVGProps } from "react";

import { cn } from "@/lib/utils";

interface MarkProps extends SVGProps<SVGSVGElement> {
  title?: string;
}

const ARM_ANGLES = [0, 90, 180, 270];

/* The DXL "X": four arms pointing to the corners around a centre diamond. */
const XMark: FC<MarkProps> = ({ title, className, ...props }): ReactNode => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      className={className}
      {...props}
    >
      {title && <title>{title}</title>}

      {ARM_ANGLES.map((angle) => (
        <rect
          key={angle}
          x="9"
          y="18"
          width="36"
          height="18"
          transform={`rotate(${angle} 50 50) rotate(45 27 27)`}
        />
      ))}

      <path d="M50 41 L59 50 L50 59 L41 50 Z" />
    </svg>
  );
};

/* Outline version of the X, used as large decoration. */
export const XMarkOutline: FC<MarkProps> = ({
  className,
  ...props
}): ReactNode => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.35"
      aria-hidden
      className={className}
      {...props}
    >
      {ARM_ANGLES.map((angle) => (
        <rect
          key={angle}
          x="9"
          y="18"
          width="36"
          height="18"
          vectorEffect="non-scaling-stroke"
          transform={`rotate(${angle} 50 50) rotate(45 27 27)`}
        />
      ))}

      <path
        d="M50 41 L59 50 L50 59 L41 50 Z"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};
/*
 * The brand asterisk, from the official wordmark files (public/brand/): the six spoke mark that
 * stands in for the O in [S*LUTIONS] and sits between S and L in S*L. Square viewBox, centred.
 */
const BRAND_ASTERISK =
  "M514.418 5.81738L590.581 5.84133V159.093C613.228 144.786 636.561 130.685 659.386 116.602C680.621 103.395 701.924 90.2984 723.3 77.3134C735.225 98.575 749.537 122.98 762.168 143.726C749.089 152.238 731.898 161.824 718.132 169.995L629.573 222.585L761.983 304.299C758.51 311.201 752.673 320.571 748.672 327.442L723.171 371.296C708.178 360.778 690.189 349.621 674.6 339.434L590.593 284.601L590.583 434.039C590.677 435.758 590.837 436.212 590.012 437.741C586.754 438.374 570.77 438.098 566.712 438.098L514.397 438.061L514.367 285.534C470.634 313.209 426.393 344.168 382.541 371.063L343.71 304.366L474.608 222.623C460.216 213.609 444.212 204.49 429.524 195.769L343.748 144.851L382.633 77.3613C397.591 86.0499 413.51 96.2681 428.383 105.419L514.35 158.294L514.418 5.81738Z";

export const Asterisk: FC<MarkProps> = ({
  title,
  className,
  ...props
}): ReactNode => {
  return (
    <svg
      viewBox="336.8 5.8 432.3 432.3"
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      className={className}
      {...props}
    >
      {title && <title>{title}</title>}
      <path d={BRAND_ASTERISK} />
    </svg>
  );
};

/* The official S*L wordmark (public/brand/dxl-wordmark.svg), drawn on its own 1095 by 439 grid. */
const WORDMARK_S =
  "M143.243 438.498C114.009 438.498 88.674 433.626 67.2363 423.881C45.7987 414.137 29.2332 400.3 17.5399 382.37C6.23641 364.051 0.389775 342.613 0 318.057H73.083C73.083 335.597 79.3194 349.434 91.7922 359.568C104.655 369.313 122 374.185 143.827 374.185C164.875 374.185 181.246 369.313 192.939 359.568C205.022 349.824 211.064 336.377 211.064 319.227C211.064 304.805 206.776 292.332 198.201 281.808C190.016 270.894 178.128 263.489 162.537 259.591L113.425 246.144C79.904 237.568 53.984 222.172 35.6645 199.955C17.7348 177.738 8.76994 150.843 8.76994 119.271C8.76994 95.1053 14.2268 74.0574 25.1405 56.1277C36.0543 38.198 51.4504 24.361 71.329 14.6166C91.5973 4.8722 115.374 0 142.658 0C183.974 0 216.715 10.7188 240.882 32.1565C265.048 53.2044 277.326 81.6581 277.715 117.517H204.632C204.632 100.757 199.175 87.6996 188.262 78.345C177.348 68.6006 161.952 63.7284 142.073 63.7284C122.974 63.7284 108.163 68.2108 97.6389 77.1756C87.1149 86.1405 81.8529 98.8082 81.8529 115.179C81.8529 129.99 85.7507 142.658 93.5462 153.182C101.732 163.316 113.425 170.527 128.626 174.815L179.492 188.846C213.402 197.422 239.322 212.818 257.252 235.035C275.182 256.862 284.147 283.952 284.147 316.303C284.147 340.469 278.3 361.907 266.607 380.616C254.913 398.936 238.543 413.163 217.495 423.297C196.447 433.431 171.696 438.498 143.243 438.498Z";
const WORDMARK_L =
  "M840.584 432.652L840.185 5.84717H913.268V364.831H1094.51V432.652H840.584Z";

/* The official [S*LUTIONS] wordmark (public/brand/dxl-solutions-wordmark.svg), on a 1677 by 263 grid. */
const SOLUTIONS_LETTERS = [
  "M0 262.686V0H78.2467V32.1371H34.9316V230.548H78.2467V262.686H0Z",
  "M146.653 234.74C132.681 234.74 120.571 232.411 110.325 227.754C100.078 223.096 92.1601 216.482 86.5711 207.912C81.1683 199.156 78.3738 188.91 78.1875 177.173H113.119C113.119 185.556 116.1 192.17 122.062 197.014C128.21 201.671 136.5 204 146.933 204C156.993 204 164.818 201.671 170.407 197.014C176.182 192.356 179.07 185.929 179.07 177.732C179.07 170.838 177.021 164.877 172.922 159.847C169.01 154.63 163.327 151.09 155.875 149.227L132.401 142.8C116.379 138.701 103.99 131.342 95.2341 120.723C86.6642 110.104 82.3793 97.2492 82.3793 82.1587C82.3793 70.608 84.9875 60.5477 90.204 51.9778C95.4204 43.408 102.779 36.7942 112.281 32.1367C121.968 27.4792 133.333 25.1504 146.374 25.1504C166.122 25.1504 181.771 30.2737 193.322 40.5203C204.873 50.5806 210.741 64.1806 210.927 81.3204H175.996C175.996 73.3094 173.388 67.0683 168.171 62.597C162.955 57.9395 155.596 55.6107 146.094 55.6107C136.966 55.6107 129.886 57.7532 124.856 62.0381C119.826 66.3231 117.311 72.3779 117.311 80.2026C117.311 87.282 119.174 93.3368 122.9 98.367C126.812 103.211 132.401 106.657 139.667 108.707L163.979 115.414C180.188 119.512 192.577 126.871 201.147 137.49C209.717 147.923 214.001 160.871 214.001 176.334C214.001 187.885 211.207 198.132 205.618 207.074C200.029 215.83 192.204 222.63 182.144 227.474C172.084 232.318 160.253 234.74 146.653 234.74Z",
  "M479.772 231.946V27.9453H514.704V199.529H601.334V231.946H479.772Z",
  "M702.386 234.74C682.452 234.74 666.803 229.338 655.438 218.532C644.26 207.54 638.671 192.636 638.671 173.82V27.9453H673.882V173.54C673.882 183.228 676.304 190.773 681.148 196.176C685.992 201.579 693.071 204.28 702.386 204.28C711.515 204.28 718.501 201.579 723.345 196.176C728.375 190.773 730.89 183.228 730.89 173.54V27.9453H766.102V173.82C766.102 192.636 760.513 207.54 749.334 218.532C738.156 229.338 722.507 234.74 702.386 234.74Z",
  "M852.343 231.946V60.3618H798.967V27.9453H940.929V60.3618H887.554V231.946H852.343Z",
  "M978.827 231.946V201.206H1019.91V58.6851H978.827V27.9453H1096.2V58.6851H1055.12V201.206H1096.2V231.946H978.827Z",
  "M1205.07 234.74C1192.03 234.74 1180.67 232.318 1170.98 227.474C1161.48 222.444 1154.12 215.458 1148.9 206.515C1143.87 197.386 1141.36 186.674 1141.36 174.378V85.5122C1141.36 73.2162 1143.87 62.597 1148.9 53.6546C1154.12 44.5258 1161.48 37.5395 1170.98 32.6956C1180.67 27.6655 1192.03 25.1504 1205.07 25.1504C1218.3 25.1504 1229.67 27.6655 1239.17 32.6956C1248.67 37.5395 1255.93 44.5258 1260.96 53.6546C1266.18 62.597 1268.79 73.1231 1268.79 85.2327V174.378C1268.79 186.674 1266.18 197.386 1260.96 206.515C1255.93 215.458 1248.67 222.444 1239.17 227.474C1229.67 232.318 1218.3 234.74 1205.07 234.74ZM1205.07 204C1214.58 204 1221.75 201.485 1226.59 196.455C1231.44 191.238 1233.86 183.88 1233.86 174.378V85.5122C1233.86 75.8245 1231.44 68.4655 1226.59 63.4354C1221.75 58.4052 1214.58 55.8902 1205.07 55.8902C1195.57 55.8902 1188.4 58.4052 1183.56 63.4354C1178.71 68.4655 1176.29 75.8245 1176.29 85.5122V174.378C1176.29 183.88 1178.71 191.238 1183.56 196.455C1188.59 201.485 1195.76 204 1205.07 204Z",
  "M1303.25 231.946V27.9453H1346.01L1402.74 192.822C1402.18 186.861 1401.53 179.874 1400.78 171.863C1400.22 163.666 1399.76 155.376 1399.38 146.992C1399.01 138.422 1398.83 130.97 1398.83 124.636V27.9453H1430.68V231.946H1387.93L1331.76 67.0687C1332.13 72.4714 1332.6 78.992 1333.15 86.6304C1333.71 94.2687 1334.18 102.093 1334.55 110.104C1334.92 118.115 1335.11 125.474 1335.11 132.181V231.946H1303.25Z",
  "M1530.47 234.74C1516.5 234.74 1504.39 232.411 1494.14 227.754C1483.89 223.096 1475.98 216.482 1470.39 207.912C1464.98 199.156 1462.19 188.91 1462 177.173H1496.93C1496.93 185.556 1499.92 192.17 1505.88 197.014C1512.03 201.671 1520.32 204 1530.75 204C1540.81 204 1548.63 201.671 1554.22 197.014C1560 192.356 1562.89 185.929 1562.89 177.732C1562.89 170.838 1560.84 164.877 1556.74 159.847C1552.83 154.63 1547.14 151.09 1539.69 149.227L1516.22 142.8C1500.19 138.701 1487.81 131.342 1479.05 120.723C1470.48 110.104 1466.19 97.2492 1466.19 82.1587C1466.19 70.608 1468.8 60.5477 1474.02 51.9778C1479.24 43.408 1486.59 36.7942 1496.1 32.1367C1505.78 27.4792 1517.15 25.1504 1530.19 25.1504C1549.94 25.1504 1565.59 30.2737 1577.14 40.5203C1588.69 50.5806 1594.56 64.1806 1594.74 81.3204H1559.81C1559.81 73.3094 1557.2 67.0683 1551.99 62.597C1546.77 57.9395 1539.41 55.6107 1529.91 55.6107C1520.78 55.6107 1513.7 57.7532 1508.67 62.0381C1503.64 66.3231 1501.13 72.3779 1501.13 80.2026C1501.13 87.282 1502.99 93.3368 1506.72 98.367C1510.63 103.211 1516.22 106.657 1523.48 108.707L1547.79 115.414C1564 119.512 1576.39 126.871 1584.96 137.49C1593.53 147.923 1597.82 160.871 1597.82 176.334C1597.82 187.885 1595.02 198.132 1589.43 207.074C1583.84 215.83 1576.02 222.63 1565.96 227.474C1555.9 232.318 1544.07 234.74 1530.47 234.74Z",
  "M1597.79 262.686V230.548H1641.11V32.1371H1597.79V0H1676.04V262.686H1597.79Z",
];
const SOLUTIONS_ASTERISK =
  "M324.065 27.9316L360.469 27.9431V101.193C371.294 94.3548 382.446 87.6147 393.356 80.8835C403.506 74.5711 413.688 68.3112 423.905 62.1047C429.605 72.2671 436.445 83.932 442.483 93.8482C436.231 97.9163 428.015 102.499 421.435 106.404L379.106 131.54L442.395 170.597C440.734 173.896 437.944 178.375 436.032 181.659L423.843 202.62C416.677 197.593 408.079 192.26 400.628 187.391L360.475 161.182L360.47 232.609C360.515 233.431 360.591 233.648 360.197 234.379C358.64 234.681 351 234.549 349.06 234.549L324.055 234.532L324.041 161.628C303.138 174.856 281.992 189.654 261.032 202.509L242.472 170.63L305.037 131.558C298.158 127.25 290.509 122.891 283.488 118.723L242.49 94.3859L261.076 62.1276C268.225 66.2805 275.834 71.1645 282.943 75.5384L324.033 100.811L324.065 27.9316Z";

/* [S*LUTIONS] scaled to the width of the S*L wordmark, with a gap between them. */
const LOCKUP_SOLUTIONS_SCALE = 1095 / 1677;
const LOCKUP_GAP = 70;
const LOCKUP_HEIGHT = 439 + LOCKUP_GAP + 263 * LOCKUP_SOLUTIONS_SCALE;

/* Full stacked lockup from the brand files: the S*L wordmark over [S*LUTIONS]. */
export const LogoLockup: FC<{ className?: string }> = ({
  className,
}): ReactNode => {
  return (
    <svg
      viewBox={`0 0 1095 ${LOCKUP_HEIGHT}`}
      fill="currentColor"
      role="img"
      aria-label="DXL Solutions"
      className={className}
    >
      <path d={WORDMARK_S} />
      <path d={BRAND_ASTERISK} />
      <path d={WORDMARK_L} />

      <g
        transform={`translate(0 ${439 + LOCKUP_GAP}) scale(${LOCKUP_SOLUTIONS_SCALE})`}
      >
        {SOLUTIONS_LETTERS.map((d) => (
          <path key={d.slice(0, 24)} d={d} />
        ))}
        <path d={SOLUTIONS_ASTERISK} />
      </g>
    </svg>
  );
};

/*
 * The [S*LUTIONS] wordmark from the brand file, set inline at 1em tall so it scales with the text
 * size of its container, like the type it replaces. Leave brackets out to crop them away.
 */
export const SolutionsWordmark: FC<{
  className?: string;
  brackets?: boolean;
  asteriskClassName?: string;
}> = ({ className, brackets = true, asteriskClassName }): ReactNode => {
  const letters = brackets ? SOLUTIONS_LETTERS : SOLUTIONS_LETTERS.slice(1, -1);

  return (
    <span className={cn("inline-flex items-baseline leading-none", className)}>
      <span className="sr-only">Solutions</span>

      <svg
        aria-hidden
        viewBox={brackets ? "0 0 1677 263" : "78 0 1520 263"}
        fill="currentColor"
        className="h-[1em] w-auto overflow-visible"
      >
        {letters.map((d) => (
          <path key={d.slice(0, 24)} d={d} />
        ))}
        <path
          d={SOLUTIONS_ASTERISK}
          className={asteriskClassName}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      </svg>
    </span>
  );
};

/*
 * The S*L tag, traced from the brand files (Vector.pdf, Vector-1.pdf, Vector-2.pdf): a tag with
 * the top left and bottom right corners cut at 45 degrees, holding S, a six spoke asterisk and L.
 * Drawn on a 2264 by 1264 grid, so it keeps a 1.79 to 1 ratio at every size.
 */
const SL_TAG = "M282 0H2264V981.8L1982 1264H0V282.2Z";
const SL_S =
  "M383.1 1121.7L380.6 1122.8L338.3 1122.8L294.8 1117.2C214.5 1101.9 149.8 1053.2 134.7 969.8C133 960.2 133 950.2 130.2 941L130.2 930.4L247.4 930.4C247.7 971.5 270.7 1000.7 309.2 1012.9C378.2 1034.8 474.7 1012.4 468.2 923.6C461.7 835.1 362.7 832 297.3 811.3C214.8 785.3 155.8 728.3 146.1 639.2C133.9 526.7 197.6 443.6 308.5 425.7C433.8 405.4 569.2 458.7 574.9 601.3C574.9 603 575.4 610.3 573.3 610.3L459.2 610.3C458.5 610.3 457.8 608.6 457.6 607.7C456.7 602.4 457.2 595.2 456.1 589.1C439.3 500.1 270.8 500.4 262.3 593C252.3 702.1 353.2 703.4 430.1 727.1C504.1 749.9 562.5 797 579.6 875.6C609.6 1013.1 519.3 1116.2 383 1121.7Z";
const SL_ASTERISK =
  "M953.2 431.8H1074.7V675.9L1287.1 546.3L1347.9 652.6L1138.1 777.8L1348.4 907.9L1285.6 1015L1074.6 877.7V1122H953.2V878.8L742.4 1015L680.7 909L888.7 777.8L681.1 653.7L742 546L953.2 674.8Z";
/* Bounding box of SL_ASTERISK on the tag's grid, so the spinning asterisk can be its own element. */
const SL_ASTERISK_BOX = { x: 680.7, y: 431.8, width: 667.7, height: 690.2 };
const SL_L = "M1473.9 431.8H1590.2V1005.5H1879.6V1113.3H1473.9Z";

type SLTagTone = "ignition" | "bone" | "graphite";

const SL_TONES: Record<SLTagTone, string> = {
  ignition: "text-ignition",
  bone: "text-bone",
  graphite: "text-graphite",
};

interface SLTagProps {
  className?: string;
  tone?: SLTagTone;
  letters?: string;
  asteriskClassName?: string;
  title?: string;
}
/*
 * The S*L brand tag in its three official colourways: ignition, bone and graphite (leave tone out
 * to follow the text colour). Without `letters` the letters are cut out, so whatever sits behind
 * shows through them, exactly like the brand files. Pass a fill class such as 'fill-void' to paint
 * the letters instead, which also lets `asteriskClassName` turn the asterisk (60 degrees is a full step).
 */
export const SLTag: FC<SLTagProps> = ({
  className,
  tone,
  letters,
  asteriskClassName,
  title = "DXL Solutions",
}): ReactNode => {
  /*
   * A moving asterisk is drawn as a separate svg over the tag. The browser can turn a whole svg on the
   * GPU, while turning a path inside one makes it lay the logo out again on every frame.
   */
  if (letters && asteriskClassName) {
    return (
      <span
        role="img"
        aria-label={title}
        className={cn(
          "relative block aspect-2264/1264",
          tone && SL_TONES[tone],
          className,
        )}
      >
        <svg
          aria-hidden
          viewBox="0 0 2264 1264"
          className="absolute inset-0 size-full"
        >
          <path d={SL_TAG} fill="currentColor" />
          <g className={letters}>
            <path d={SL_S} />
            <path d={SL_L} />
          </g>
        </svg>
        <svg
          aria-hidden
          viewBox={`${SL_ASTERISK_BOX.x} ${SL_ASTERISK_BOX.y} ${SL_ASTERISK_BOX.width} ${SL_ASTERISK_BOX.height}`}
          className={cn(
            "absolute overflow-visible",
            letters,
            asteriskClassName,
          )}
          style={{
            left: `${SL_ASTERISK_BOX.x / 22.64}%`,
            top: `${SL_ASTERISK_BOX.y / 12.64}%`,
            width: `${SL_ASTERISK_BOX.width / 22.64}%`,
            height: `${SL_ASTERISK_BOX.height / 12.64}%`,
          }}
        >
          <path d={SL_ASTERISK} />
        </svg>
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 2264 1264"
      role="img"
      aria-label={title}
      className={cn("aspect-2264/1264", tone && SL_TONES[tone], className)}
    >
      {letters ? (
        <>
          <path d={SL_TAG} fill="currentColor" />
          <g className={letters}>
            <path d={SL_S} />
            <path d={SL_ASTERISK} />
            <path d={SL_L} />
          </g>
        </>
      ) : (
        <path
          d={`${SL_TAG}${SL_S}${SL_ASTERISK}${SL_L}`}
          fill="currentColor"
          fillRule="evenodd"
        />
      )}
    </svg>
  );
};

/* Compact S*L monogram, kept for older imports: the official tag at text size. */
const MonogramTag: FC<{ className?: string }> = ({ className }): ReactNode => {
  return (
    <SLTag tone="ignition" className={cn("h-[1.1em] w-auto", className)} />
  );
};
