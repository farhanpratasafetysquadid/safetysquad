import React from 'react';
import {
  AbsoluteFill,
  Audio,
  staticFile,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const C = {
  ink: '#07111f',
  navy: '#10243a',
  blue: '#1b3b59',
  steel: '#8da6b8',
  white: '#f5f7fa',
  amber: '#ffbd45',
  red: '#f05a4f',
  smoke: '#c7d2da',
};

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const Brand: React.FC = () => (
  <div style={{
    position: 'absolute', top: 70, right: 64, zIndex: 20,
    color: C.white, fontFamily: 'Arial, sans-serif', fontWeight: 900,
    fontSize: 30, letterSpacing: 1.5,
  }}>
    <span style={{color: C.amber}}>SAFETY</span>SQUAD
    <div style={{fontSize: 12, letterSpacing: 4, textAlign: 'right', opacity: 0.7}}>HSE EXPLAINED</div>
  </div>
);

const Punch: React.FC<{children: string; frame: number; start: number; color?: string}> = ({children, frame, start, color = C.white}) => {
  const p = spring({frame: frame - start, fps: 30, config: {damping: 15, stiffness: 130}});
  return (
    <div style={{
      position: 'absolute', left: 72, right: 72, top: 250,
      color, fontFamily: 'Arial, sans-serif', fontSize: 88,
      lineHeight: 0.98, fontWeight: 900, letterSpacing: -3,
      textTransform: 'uppercase', transform: `translateY(${interpolate(p, [0, 1], [55, 0])}px)`,
      opacity: p, textShadow: '0 8px 28px rgba(0,0,0,.28)',
    }}>{children}</div>
  );
};

const Door: React.FC<{open?: boolean; wedged?: boolean; frame: number}> = ({open = false, wedged = false, frame}) => {
  const swing = open ? interpolate(frame, [0, 50], [0, 22], clamp) : 0;
  return (
    <div style={{position: 'absolute', left: 265, top: 520, width: 550, height: 1050, perspective: 1000}}>
      <div style={{
        position: 'absolute', inset: 0, border: '18px solid #526b7d',
        background: '#20394d', boxShadow: '0 30px 80px rgba(0,0,0,.45)',
        transformOrigin: 'left center', transform: `rotateY(-${swing}deg)`,
      }}>
        <div style={{position: 'absolute', inset: 28, border: '8px solid #496477'}} />
        <div style={{position: 'absolute', right: 38, top: '48%', width: 28, height: 100, borderRadius: 14, background: C.amber}} />
        <div style={{position: 'absolute', left: 28, top: 35, color: C.white, fontSize: 32, fontWeight: 900, letterSpacing: 2}}>FIRE DOOR</div>
        <div style={{position: 'absolute', left: 28, bottom: 42, color: '#b9c8d3', fontSize: 20, letterSpacing: 3}}>KEEP CLOSED</div>
      </div>
      {wedged && <div style={{position: 'absolute', left: 25, bottom: 8, width: 150, height: 55, background: C.amber, transform: 'skewX(-24deg)', boxShadow: '0 10px 25px #0008'}} />}
      <div style={{position: 'absolute', left: 0, top: -26, width: 220, height: 24, background: C.steel, borderRadius: 8}} />
    </div>
  );
};

const Hallway: React.FC<{frame: number}> = ({frame}) => {
  const drift = interpolate(frame, [0, 300], [0, -35], clamp);
  return (
    <AbsoluteFill style={{background: C.ink, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg,#07111f 0%,#18334a 55%,#07111f 100%)'}} />
      <div style={{position: 'absolute', left: -150, right: -150, top: 250, height: 1250, transform: `perspective(900px) rotateX(8deg) translateY(${drift}px)`, background: 'linear-gradient(90deg,#10243a,#29475d 50%,#10243a)', borderTop: '8px solid #496477'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 370, background: 'linear-gradient(0deg,#07111f,#1b3448)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 500, background: 'linear-gradient(180deg,#050c16,#10243a)'}} />
    </AbsoluteFill>
  );
};

const Smoke: React.FC<{frame: number; open: boolean}> = ({frame, open}) => {
  const opacity = open ? 0.55 : 0.12;
  return (
    <>
      {Array.from({length: 9}).map((_, i) => {
        const x = 240 + i * 75 + Math.sin((frame + i * 19) / 17) * 26;
        const y = 1420 - ((frame * (open ? 2.2 : 0.65) + i * 110) % 900);
        const size = 100 + (i % 3) * 45;
        return <div key={i} style={{
          position: 'absolute', left: x, top: y, width: size, height: size,
          borderRadius: '50%', background: C.smoke, opacity: opacity * (0.25 + (i % 4) * 0.12),
          filter: 'blur(24px)',
        }} />;
      })}
    </>
  );
};

export const SS006: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const seconds = frame / fps;
  const isWedged = seconds >= 36 && seconds < 46;
  const isSmoke = seconds >= 25 && seconds < 46;
  const sceneOpacity = interpolate(frame % 300, [0, 12, 288, 300], [0.75, 1, 1, 0.75], {easing: Easing.inOut(Easing.ease), ...clamp});
  const endCard = seconds >= 46;
  return (
    <AbsoluteFill style={{background: C.ink, opacity: sceneOpacity, color: C.white, fontFamily: 'Arial, sans-serif'}}>
      <Audio src={staticFile('/audio/ss006-vo.wav')} />
      <Hallway frame={frame} />
      <Brand />
      {seconds < 15 && <Door frame={frame} />}
      {seconds >= 15 && seconds < 25 && (
        <>
          <Door frame={frame} />
          <div style={{position: 'absolute', left: 390, top: 485, width: 300, height: 26, background: C.amber, borderRadius: 20, boxShadow: '0 0 35px #ffbd4580'}} />
          <div style={{position: 'absolute', left: 650, top: 470, width: 30, height: 110, background: C.steel, borderRadius: 12, transform: 'rotate(20deg)'}} />
        </>
      )}
      {isSmoke && <Smoke frame={frame} open={isWedged} />}
      {seconds >= 25 && seconds < 46 && <Door frame={frame} open={isWedged} wedged={isWedged} />}
      {seconds < 7 && <Punch frame={frame} start={0} color={C.amber}>KEEP THIS<br/>DOOR CLOSED.</Punch>}
      {seconds >= 7 && seconds < 15 && <Punch frame={frame} start={210}>INI BUKAN<br/>PINTU BIASA.</Punch>}
      {seconds >= 15 && seconds < 25 && <Punch frame={frame} start={450}>ADA MEKANISME<br/>YANG MENUTUPNYA.</Punch>}
      {seconds >= 25 && seconds < 36 && <Punch frame={frame} start={750}>SAAT KEBAKARAN,<br/>ASAP JADI ANCAMAN.</Punch>}
      {seconds >= 36 && seconds < 46 && <Punch frame={frame} start={1080} color={C.amber}>JANGAN DIGANJAL.</Punch>}
      {endCard && (
        <AbsoluteFill style={{background: 'linear-gradient(145deg,#07111f,#18334a)', justifyContent: 'center', padding: 80}}>
          <div style={{fontSize: 30, color: C.amber, fontWeight: 800, letterSpacing: 5}}>SAFETY TAKEAWAY</div>
          <div style={{fontSize: 100, lineHeight: 0.95, fontWeight: 900, marginTop: 35}}>BIARKAN<br/>FIRE DOOR<br/>TETAP TERTUTUP.</div>
          <div style={{fontSize: 34, marginTop: 55, color: '#c7d2da'}}>Satu pintu tertutup bisa membantu menahan asap dan api.</div>
          <div style={{fontSize: 38, fontWeight: 900, marginTop: 110}}><span style={{color: C.amber}}>SAFETY</span>SQUAD.ID</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};