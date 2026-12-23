/**
 * The Vessel logo (a trine), animated: the rune ring (cut out of the trine's ring) and its rider turn once every 50 s;
 * state "pyramid-eye-open" opens an eye in the centre (fades/scales in, lids part). Draws in currentColor.
 * Needs gsap.
 */
import * as React from "react";
import gsap from "gsap";

export type VesselAnimationState = "default" | "pyramid-eye-open";

export type VesselAnimationProps = React.SVGProps<SVGSVGElement> & {
  state?: VesselAnimationState;
};

export default function VesselAnimation({
  className,
  state = "default",
  ...props
}: VesselAnimationProps) {
  const cutoutRef = React.useRef<SVGGElement | null>(null);
  const headRef = React.useRef<SVGGElement | null>(null);
  const glyphsRef = React.useRef<SVGGElement | null>(null);
  const centerEyeRef = React.useRef<SVGGElement | null>(null);
  const centerEyeTopLidRef = React.useRef<SVGPathElement | null>(null);
  const centerEyeBottomLidRef = React.useRef<SVGPathElement | null>(null);
  const id = React.useId();

  React.useEffect(() => {
    if (!cutoutRef.current || !headRef.current || !glyphsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set([cutoutRef.current, headRef.current, glyphsRef.current], {
        svgOrigin: "105 124.5",
      });

      gsap.to([cutoutRef.current, headRef.current, glyphsRef.current], {
        rotation: 360,
        duration: 50,
        ease: "none",
        repeat: -1,
      });

      gsap.set(centerEyeRef.current, { autoAlpha: 0, scale: 0.7, transformOrigin: "50% 50%" });
      gsap.set(centerEyeTopLidRef.current, { y: 0 });
      gsap.set(centerEyeBottomLidRef.current, { y: 0 });
    });

    return () => ctx.revert();
  }, []);

  React.useEffect(() => {
    if (!centerEyeRef.current || !centerEyeTopLidRef.current || !centerEyeBottomLidRef.current) return;

    const isPyramidEyeOpenState = state === "pyramid-eye-open";

    gsap.killTweensOf([centerEyeRef.current, centerEyeTopLidRef.current, centerEyeBottomLidRef.current]);

    if (!isPyramidEyeOpenState) {
      gsap.to(centerEyeRef.current, {
        autoAlpha: 0,
        scale: 0.7,
        duration: 0.3,
        ease: "power2.out",
      });
      return;
    }

    const timeline = gsap.timeline({ defaults: { ease: "power2.out" } });
    timeline
      .to(centerEyeRef.current, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.35,
      })
      .to(
        centerEyeTopLidRef.current,
        {
          y: -8,
          duration: 0.3,
        },
        "<",
      )
      .to(
        centerEyeBottomLidRef.current,
        {
          y: 8,
          duration: 0.3,
        },
        "<",
      );
  }, [state]);

  return (
    <svg
      viewBox="0 0 210 210"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <mask
          id={`${id}-ring-mask`}
          maskUnits="userSpaceOnUse"
          maskContentUnits="userSpaceOnUse"
          x="-300"
          y="-300"
          width="900"
          height="900"
        >
          <rect x="-300" y="-300" width="900" height="900" fill="white" />



          <g transform="translate(0,82)">
          <g ref={glyphsRef}>
            <path
              id={`${id}-symbol-circle`}
               d="
                 M 105 199
a 74 74 0 1 0 0 -148
a 74 74 0 1 0 0 148
                "
              fill="none"
            />

            <text fill="black" fontSize="14" letterSpacing="6">
              <textPath dy="-20" href={`#${id}-symbol-circle`} startOffset="10%">
                 ᛝᚾЖ🜃ΣⲨᛟПᚺᚠЩᛚΔѦΨ🜁ЦⲮᛗᛒЯᛖᚷϺᛏѬᛞᚢШⲘᛁѪ🜎ⲆДЛᛉᚨᚦᚹᛊΠЧᛇ🜂🜄
              </textPath>
            </text>
          </g>

            <g ref={cutoutRef}>
              <rect
                x="102"
                y="185"
                width="4"
                height="20"
                fill="black"
              />

              <path
                d="
                  M115 198
                  L120 198
                  L124 196
                  L120 194
                  Z
                "
                fill="black"
              />

              <path
                d="
                  M102 190
                  L116 190
                  L116 194
                  L110 198
                  Q106.4 195.9 106 194.6
                  L102 191.6
                  Q104.8 190.4 107 190
                  Z
                "
                fill="black"
              />

              <circle cx="128" cy="183" r="10" fill="black" />
            </g>
          </g>
        </mask>
      </defs>

      <g transform="translate(0,-87)">
        <g transform="translate(0,4.5129553)">
          <path
            mask={`url(#${id}-ring-mask)`}
            fill="currentColor"
            d="m 104.99974,130.01184 c -42.585128,1.3e-4 -77.107083,34.52231 -77.106919,77.10744 8e-6,3.13685 0.191702,6.22848 0.556038,9.26714 l 22.184175,-38.43125 c 10.40657,-19.3592 30.848395,-32.52202 54.366706,-32.52204 3.82395,0.0129 7.63842,0.38143 11.39414,1.1007 l -9.51725,-16.48478 c -0.62546,-0.02 -1.25113,-0.0324 -1.87689,-0.0372 z m 30.50305,6.38669 22.59293,39.46374 c 5.59874,9.46688 8.56454,20.25851 8.59018,31.25701 -0.0146,14.54987 -5.17183,28.62626 -14.56035,39.74176 h 18.86189 c 7.24857,-11.99089 11.09285,-25.73025 11.11974,-39.74176 -0.0385,-30.75903 -18.35442,-58.55282 -46.60439,-70.72075 z m -92.16285,72.47362 -12.061796,20.89174 c 0.420277,1.36954 0.873588,2.72481 1.36684,4.06074 l 11.117667,-19.25981 c -0.225417,-1.87336 -0.368104,-3.77184 -0.422711,-5.69267 z m 3.456635,18.7172 -9.501229,16.45584 c 13.08532,23.9413 38.497628,40.18093 67.704394,40.18101 16.62994,-0.0339 32.80329,-5.44329 46.10726,-15.42128 h -30.43897 -15.66829 c -26.891847,-3e-5 -49.760427,-17.21014 -58.203165,-41.21557 z m 95.677885,28.4148 c -1.687,1.30935 -3.44085,2.53022 -5.25447,3.65766 h 24.12825 c 1.06735,-1.18695 2.09759,-2.40676 3.08921,-3.65766 z"
          />

          <path
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="5.36500025"
            strokeMiterlimit="4"
            d="M 105.02905,96.111588 88.944756,123.97604 c 3.734347,-0.75252 7.535468,-1.22796 11.373984,-1.42007 l 4.71031,-8.15868 55.74026,96.33469 c 0.38237,-3.54594 1.71165,-15.18035 -8.41396,-32.71842 z M 80.226944,158.30056 c -4.664152,1.96051 -13.375338,6.04222 -22.053436,21.07313 L 9.0287053,262.42081 H 41.871661 c -2.615353,-2.85221 -5.020024,-5.90766 -7.191293,-9.14311 h -9.83454 z m 103.912516,74.86003 c -1.14959,3.69803 -2.58217,7.31782 -4.28966,10.82879 l 5.36247,9.28832 H 74.329112 c 2.269222,1.93522 9.918628,9.14311 34.141588,9.14311 h 19.81067 72.74853 z"
          />

          <g transform="translate(0,82)">
            <g
              ref={headRef}
              transform="translate(120,195) scale(0.5)"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle
                cx="16"
                cy="-22"
                r="10"
                fill="none"
                strokeWidth="8"
                stroke="currentColor"
              />
            </g>

            <g
              ref={centerEyeRef}
              transform="translate(105 124.5)"
              fill="currentColor"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M -17 0 Q 0 -11 17 0 Q 0 11 -17 0 Z"
                fill="none"
                strokeWidth="2.5"
              />
              <circle cx="0" cy="0" r="4.5" fill="currentColor" strokeWidth="0" />
              <path
                ref={centerEyeTopLidRef}
                d="M -17 0 Q 0 -11 17 0"
                fill="none"
                strokeWidth="3.5"
              />
              <path
                ref={centerEyeBottomLidRef}
                d="M -17 0 Q 0 11 17 0"
                fill="none"
                strokeWidth="3.5"
              />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
