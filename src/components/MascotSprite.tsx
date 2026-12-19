import { motion } from 'motion/react';

export type MascotPose =
  | 'hero'
  | 'advising'
  | 'shield'
  | 'growth'
  | 'planning'
  | 'digital'
  | 'namaste'
  | 'smile'
  | 'curious'
  | 'thinking'
  | 'happy'
  | 'trusting'
  | 'excited';

interface SpriteBox {
  x: number;
  y: number;
  w: number;
  h: number;
  bg: string;
}

/**
 * Sprite sheet: /assets/aistudio/image_15f0d872.png (1536 × 1024 px)
 *
 * Regions measured from the design sheet:
 *
 * HERO — full standing figure, left side, purple sunburst bg
 *   x:0  y:0  w:310  h:1024
 *
 * KEY POSES — bottom cream panel (y ≈ 698–930), 6 figures left→right:
 *   advising  x:330  y:698  w:178  h:220   "સલાહ આપે છે"
 *   shield    x:536  y:698  w:168  h:220   "પરિવારની સુરક્ષા"
 *   growth    x:732  y:688  w:168  h:230   "રોકાણમાં વૃદ્ધિ"
 *   planning  x:922  y:688  w:172  h:230   "ચોગ્ય આચોજન"
 *   digital   x:1116 y:688  w:178  h:230   "સહેલું અને ડિજિટલ"
 *   namaste   x:1330 y:698  w:154  h:220   "તમારો વિશ્વાસ સાથી"
 *
 * FACES — upper-right cream panel, 2 rows × 3 cols:
 *   Row 1 (y≈330, h≈148):
 *     smile    x:858   curious  x:992   thinking x:1118
 *   Row 2 (y≈490, h≈148):
 *     happy    x:858   trusting x:992   excited  x:1118
 *   Each face w≈120 (last col w≈110)
 */
const MASCOT_BOXES: Record<MascotPose, SpriteBox> = {
  // Full-body standing hero (royal-purple sunburst bg)
  hero:     { x: 0,    y: 0,   w: 310, h: 1024, bg: '#6938F5' },

  // 6 key-pose body figures — bottom cream panel
  advising: { x: 330,  y: 698, w: 178, h: 220,  bg: '#FFF7E0' },
  shield:   { x: 536,  y: 698, w: 168, h: 220,  bg: '#FFF7E0' },
  growth:   { x: 732,  y: 688, w: 168, h: 230,  bg: '#FFF7E0' },
  planning: { x: 922,  y: 688, w: 172, h: 230,  bg: '#FFF7E0' },
  digital:  { x: 1116, y: 688, w: 178, h: 230,  bg: '#FFF7E0' },
  namaste:  { x: 1330, y: 698, w: 154, h: 220,  bg: '#FFF7E0' },

  // 6 facial expression close-ups — upper-right cream panel
  smile:    { x: 858,  y: 330, w: 120, h: 148,  bg: '#FFF7E0' },
  curious:  { x: 992,  y: 330, w: 120, h: 148,  bg: '#FFF7E0' },
  thinking: { x: 1118, y: 330, w: 110, h: 148,  bg: '#FFF7E0' },
  happy:    { x: 858,  y: 490, w: 120, h: 148,  bg: '#FFF7E0' },
  trusting: { x: 992,  y: 490, w: 120, h: 148,  bg: '#FFF7E0' },
  excited:  { x: 1118, y: 490, w: 110, h: 148,  bg: '#FFF7E0' },
};

interface MascotSpriteProps {
  pose: MascotPose;
  alt: string;
  className?: string;
  floatAnimation?: boolean;
  hoverTilt?: boolean;
}

export function MascotSprite({
  pose,
  alt,
  className = '',
  floatAnimation = false,
  hoverTilt = false,
}: MascotSpriteProps) {
  const box = MASCOT_BOXES[pose];

  return (
    <motion.div
      className={`overflow-hidden select-none ${className}`}
      style={{ backgroundColor: box.bg }}
      animate={floatAnimation ? { y: [0, -6, 0] } : undefined}
      transition={
        floatAnimation
          ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
          : undefined
      }
      whileHover={
        hoverTilt
          ? { scale: 1.04, rotate: [-1, 1.5, 0], transition: { duration: 0.25 } }
          : undefined
      }
    >
      <svg
        viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
        className="w-full h-full block"
        role="img"
        aria-label={alt}
        preserveAspectRatio="xMidYMid meet"
      >
        <image
          href="/assets/aistudio/image_15f0d872.png"
          x="0"
          y="0"
          width="1536"
          height="1024"
        />
      </svg>
    </motion.div>
  );
}
