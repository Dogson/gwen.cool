export const G_PATH =
  "M529.81 481.00Q475.58 481.00 434.39 458.41Q393.19 435.81 370.06 394.08Q346.94 352.35 346.94 295.47Q346.94 240.18 369.79 198.72Q392.65 157.25 435.98 134.12Q479.31 111.00 540.97 111.00Q569.15 111.00 593.34 117.38Q617.52 123.76 639.32 135.99L641.45 210.41H636.13L606.36 155.12Q599.45 141.83 593.60 135.99Q587.75 130.14 578.72 126.95Q570.21 124.29 563.03 122.96Q555.86 121.63 544.16 121.63Q511.20 121.63 485.95 139.18Q460.70 156.72 446.88 194.99Q433.06 233.27 433.06 295.47Q433.06 357.14 446.08 395.94Q459.10 434.75 483.03 452.56Q506.95 470.37 538.31 470.37Q543.10 470.37 547.62 469.57Q552.14 468.77 556.39 467.71Q566.49 466.11 569.68 459.20Q572.87 452.29 572.87 442.72V337.47Q572.87 316.73 551.60 311.95L527.15 305.57V300.25H677.06V305.57L669.62 307.70Q649.42 314.07 649.42 334.28V449.64Q621.78 465.05 593.34 473.03Q564.90 481.00 529.81 481.00Z";

export const LOGO_FOREST = "#2C4738";
export const LOGO_CLAY = "#9A6244";

const FOREST = LOGO_FOREST;
const CLAY = LOGO_CLAY;

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 780 430"
      className={className}
      aria-hidden
      focusable="false"
    >
      <path d={G_PATH} fill={FOREST} transform="translate(-317.06 -81)" />
      <path
        d={G_PATH}
        fill={CLAY}
        transform="translate(73.06 -81) rotate(180 512 296)"
      />
      <line
        x1="390"
        y1="161"
        x2="390"
        y2="269"
        stroke={CLAY}
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  );
}
