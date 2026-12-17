import { ProjectImage } from "@/components/ui/ProjectImage";
import type { hero } from "@/content/copy";
import { stagger } from "@/lib/motion";

/** The guides are decorative. Only the real app screen needs an accessible name. */
function DrawingLayers() {
  return (
    <>
      <svg aria-hidden viewBox="0 0 600 560" fill="none" stroke="currentColor" className="absolute inset-0 w-full text-bone-38">
        <path d="M14 54h16m-8-8v16m540-8h16m-8-8v16M14 502h16m-8-8v16m540-8h16m-8-8v16" />
        <path d="M22 96v364M570 96v364M56 54h66m360 0h54M56 502h66m360 0h54" strokeDasharray="2 7" />
        <path d="M22 266v24m548-24v24M10 278h24m524 0h24" />
      </svg>

      <svg aria-hidden viewBox="0 0 256 530" fill="none" stroke="currentColor" strokeWidth="1.4" className="device-plane device-circuit text-bone-38">
        <defs>
          <pattern id="circuit-grid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path stroke="var(--color-line)" strokeWidth="1" d="M16 0H0v16" />
          </pattern>
        </defs>
        <rect x="1" y="1" width="254" height="528" rx="40" fill="var(--color-ink-800)" />
        <rect x="9" y="9" width="238" height="512" rx="32" fill="url(#circuit-grid)" />
        <path d="M32 57v23l32 32v72l20 20h42M45 44v28l31 31v71l19 19h44M59 56v10l29 29v71l16 16h8M31 120v76l25 25v48l-25 25v75l26 26v56M44 148v38l24 24v68l-24 24v60l26 26v78l24 24h47M85 256v31l-28 28v36l28 28v77l21 21h53M98 273v23l-28 28v23l28 28v36M28 430v34l23 23h30" />
        <g fill="var(--color-ink-900)">
          <circle cx="32" cy="54" r="4" />
          <circle cx="45" cy="40" r="4" />
          <circle cx="59" cy="52" r="4" />
          <circle cx="31" cy="116" r="4" />
          <circle cx="44" cy="144" r="4" />
          <circle cx="57" cy="455" r="4" />
          <circle cx="28" cy="426" r="4" />
          <circle cx="85" cy="252" r="4" />
        </g>
      </svg>

      <svg aria-hidden viewBox="0 0 256 530" fill="none" stroke="currentColor" strokeWidth="1.5" className="device-plane device-wireframe text-bone-38">
        <rect x="1" y="1" width="254" height="528" rx="40" fill="var(--color-ink-900)" />
        <rect x="12" y="12" width="232" height="506" rx="30" strokeDasharray="4 4" />
        <path d="M27 51h17M27 56h17M27 61h17M25 83h204M25 465h204" />
        <rect x="26" y="100" width="202" height="102" rx="10" fill="var(--color-ink-600)" />
        <path d="m28 103 197 96m0-96L28 199" />
        <rect x="26" y="221" width="202" height="101" rx="10" />
        <rect x="38" y="234" width="28" height="28" rx="6" />
        <path d="M76 240h74M76 251h44M38 279h144M38 293h96" strokeWidth="4" />
        <circle cx="68" cy="336" r="3" />
        <circle cx="80" cy="336" r="3" />
        <path d="M30 361h90M30 372h58" strokeWidth="4" />
        <rect x="28" y="390" width="200" height="54" rx="8" />
        <circle cx="46" cy="407" r="6" />
        <circle cx="46" cy="426" r="6" />
        <path d="M60 407h94M60 426h66" strokeWidth="3" />
        <rect x="33" y="480" width="15" height="15" rx="3" />
        <circle cx="79" cy="487" r="8" />
      </svg>
    </>
  );
}

/** A single CSS projection keeps both drawings aligned with the HTML picture. */
export function HeroDevice({ phone }: { phone: typeof hero.phone }) {
  return (
    <figure dir="ltr" className="hero-device drafting-grid enter" style={stagger(2)}>
      <DrawingLayers />
      <div className="device-plane device-frame">
        <div className="device-screen">
          <ProjectImage
            file={phone.file}
            widths={[280, 560]}
            sizes="360px"
            alt={phone.alt}
            width={phone.width}
            height={phone.height}
            loading="eager"
            className="absolute max-w-none"
          />
        </div>
      </div>
      <figcaption className="absolute end-0 bottom-[17%] flex items-center gap-2 font-mono text-caption text-bone-62">
        <span aria-hidden className="flex w-7 items-center before:size-1 before:rounded-full before:bg-bone-52 after:h-px after:grow after:bg-bone-38" />
        {phone.caption}
      </figcaption>
    </figure>
  );
}
