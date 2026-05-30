import type { GeneratedImage, HackathonSettings, Team } from "./types";

function svgDataUri(svg: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function generateImageSet(settings: HackathonSettings, teams: Team[]): GeneratedImage[] {
  const topTeam = teams[0]?.name ?? "CLAW Squad";
  const teamCount = teams.length;
  const memberCount = teams.reduce((total, team) => total + team.members.length, 0);

  const heroSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760">
      <defs>
        <radialGradient id="g" cx="50%" cy="38%" r="72%">
          <stop offset="0%" stop-color="#4f46e5"/>
          <stop offset="48%" stop-color="#14162f"/>
          <stop offset="100%" stop-color="#090b19"/>
        </radialGradient>
        <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="24" stdDeviation="20" flood-color="#ff4d4d" flood-opacity="0.28"/>
        </filter>
      </defs>
      <rect width="1200" height="760" fill="url(#g)"/>
      <circle cx="250" cy="190" r="34" fill="#3b82f6"/>
      <circle cx="950" cy="520" r="48" fill="#c3f400"/>
      <rect x="848" y="154" width="96" height="96" rx="24" fill="#fbbf24" transform="rotate(12 896 202)"/>
      <rect x="196" y="520" width="86" height="86" rx="20" fill="#ff4d4d" transform="rotate(-16 239 563)"/>
      <g filter="url(#s)">
        <path d="M480 78h240v74H480z" rx="28" fill="#2563eb"/>
        <path d="M572 152h56v154h-56z" fill="#dce9ff"/>
        <path d="M520 250c-62 34-92 90-92 168" stroke="#ff4d4d" stroke-width="34" stroke-linecap="round" fill="none"/>
        <path d="M680 250c62 34 92 90 92 168" stroke="#ff4d4d" stroke-width="34" stroke-linecap="round" fill="none"/>
        <circle cx="600" cy="438" r="132" fill="#ff5b50"/>
        <circle cx="556" cy="408" r="18" fill="#0b1c30"/>
        <circle cx="644" cy="408" r="18" fill="#0b1c30"/>
        <path d="M552 478c28 36 68 38 96 0" stroke="#0b1c30" stroke-width="18" stroke-linecap="round" fill="none"/>
      </g>
      <text x="600" y="640" text-anchor="middle" font-family="Space Grotesk, Arial" font-size="74" font-weight="800" fill="#ffffff">TeamMatching CLAW</text>
      <text x="600" y="696" text-anchor="middle" font-family="Inter, Arial" font-size="30" font-weight="700" fill="#c3f400">${settings.name} · ${memberCount}명 · ${teamCount}팀</text>
    </svg>`;

  const posterSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="720" height="1080" viewBox="0 0 720 1080">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="#07101f"/>
          <stop offset="0.52" stop-color="#17162d"/>
          <stop offset="1" stop-color="#36142b"/>
        </linearGradient>
        <linearGradient id="bar" x1="0" x2="1">
          <stop stop-color="#ff4d4d"/>
          <stop offset="1" stop-color="#fbbf24"/>
        </linearGradient>
      </defs>
      <rect width="720" height="1080" fill="url(#bg)"/>
      <circle cx="360" cy="376" r="164" fill="#ff4d4d"/>
      <circle cx="306" cy="336" r="20" fill="#07101f"/>
      <path d="M398 328c34 4 56 22 68 54" stroke="#07101f" stroke-width="22" stroke-linecap="round" fill="none"/>
      <path d="M298 448c38 44 86 48 130 0" stroke="#07101f" stroke-width="24" stroke-linecap="round" fill="none"/>
      <path d="M220 148h280v74H220z" rx="30" fill="#2563eb"/>
      <path d="M276 220c-78 34-118 88-120 162" stroke="#4ea3ff" stroke-width="26" stroke-linecap="round" fill="none"/>
      <path d="M444 220c78 34 118 88 120 162" stroke="#4ea3ff" stroke-width="26" stroke-linecap="round" fill="none"/>
      <text x="360" y="690" text-anchor="middle" font-family="Space Grotesk, Arial" font-size="62" font-weight="900" fill="#ffffff">팀매칭</text>
      <text x="360" y="780" text-anchor="middle" font-family="Space Grotesk, Arial" font-size="104" font-weight="900" fill="#ff4d4d">CLAW</text>
      <text x="360" y="856" text-anchor="middle" font-family="Inter, Arial" font-size="25" font-weight="700" fill="#ffb0a8">팀을 뽑다, 딱 맞게</text>
      <rect x="106" y="926" width="508" height="48" rx="24" fill="none" stroke="#ff4d4d" stroke-width="5"/>
      <rect x="130" y="942" width="292" height="17" rx="9" fill="url(#bar)"/>
      <text x="360" y="1024" text-anchor="middle" font-family="Inter, Arial" font-size="22" fill="#c7c4d8">${topTeam}부터 매칭 완료</text>
    </svg>`;

  const logoSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="360" viewBox="0 0 900 360">
      <rect width="900" height="360" rx="42" fill="#ffffff"/>
      <g transform="translate(70 56)">
        <rect x="0" y="26" width="188" height="188" rx="36" fill="#2f6fff"/>
        <circle cx="94" cy="124" r="58" fill="#ff4d4d"/>
        <path d="M50 84c-22 12-34 32-34 60" stroke="#c3f400" stroke-width="18" stroke-linecap="round"/>
        <path d="M138 84c22 12 34 32 34 60" stroke="#c3f400" stroke-width="18" stroke-linecap="round"/>
        <circle cx="74" cy="112" r="8" fill="#07101f"/>
        <circle cx="114" cy="112" r="8" fill="#07101f"/>
        <path d="M74 144c14 16 28 16 42 0" stroke="#07101f" stroke-width="9" stroke-linecap="round" fill="none"/>
      </g>
      <text x="310" y="154" font-family="Space Grotesk, Arial" font-size="74" font-weight="900" fill="#07101f">팀매칭</text>
      <text x="610" y="154" font-family="Space Grotesk, Arial" font-size="78" font-weight="900" fill="#ff4d4d">CLAW</text>
      <text x="314" y="224" font-family="Inter, Arial" font-size="32" font-weight="700" fill="#6b7280">TeamMatching CLAW</text>
    </svg>`;

  return [
    {
      id: "generated-poster",
      type: "poster",
      title: "행사용 포스터",
      description: "컨셉아트의 어두운 CLAW 무드를 보존한 발표용 포스터입니다.",
      src: svgDataUri(posterSvg)
    },
    {
      id: "generated-hero",
      type: "hero",
      title: "대표 이미지",
      description: "매칭 완료 상태와 팀 구성을 설명하는 서비스 대표 이미지입니다.",
      src: svgDataUri(heroSvg)
    },
    {
      id: "generated-logo",
      type: "logo",
      title: "로고",
      description: "가로형 TeamMatching CLAW 브랜드 락업입니다.",
      src: svgDataUri(logoSvg)
    }
  ];
}
