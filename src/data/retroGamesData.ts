export interface GameEntry {
  id: number;
  num: string;
  title: string;
  year: string;
  platform: string;
  image: string;
  tint?: string;
}

export const RETRO_GAMES_50: GameEntry[] = [
  { id: 1, num: '01', title: 'Halo: Combat Evolved', year: '2001', platform: 'XBOX', image: '/images/halo.jpg' },
  { id: 2, num: '02', title: 'GTA: San Andreas', year: '2004', platform: 'PS2', image: '/images/san-andreas.jpg' },
  { id: 3, num: '03', title: 'Half-Life 2', year: '2004', platform: 'PC', image: '/images/halflife.jpg' },
  { id: 4, num: '04', title: 'Shadow of the Colossus', year: '2005', platform: 'PS2', image: '/images/colossus.jpg' },
  { id: 5, num: '05', title: 'Metal Gear Solid 3', year: '2004', platform: 'PS2', image: '/images/mgs3.jpg' },
  { id: 6, num: '06', title: 'BioShock', year: '2007', platform: 'X360', image: '/images/bioshock.jpg' },
  { id: 7, num: '07', title: 'Portal', year: '2007', platform: 'PC', image: '/images/portal.jpg' },
  { id: 8, num: '08', title: 'Midnight Club 3', year: '2005', platform: 'PS2', image: '/images/crt-bedroom.jpg' },
  { id: 9, num: '09', title: 'Counter-Strike 1.6', year: '2000', platform: 'PC', image: '/images/lan-party.jpg' },
  { id: 10, num: '10', title: 'Street Fighter III', year: '2000', platform: 'ARCADE', image: '/images/arcade-akihabara.jpg' },
  { id: 11, num: '11', title: 'Halo 3', year: '2007', platform: 'X360', image: '/images/couch-coop.jpg' },
  { id: 12, num: '12', title: 'Vice City', year: '2002', platform: 'PS2', image: '/images/san-andreas-alt.jpg' },
  { id: 13, num: '13', title: 'Halo 2', year: '2004', platform: 'XBOX', image: '/images/halo.jpg' },
  { id: 14, num: '14', title: 'Metal Gear Solid 2', year: '2001', platform: 'PS2', image: '/images/mgs3.jpg' },
  { id: 15, num: '15', title: 'ICO', year: '2001', platform: 'PS2', image: '/images/colossus.jpg' },
  { id: 16, num: '16', title: 'Deus Ex', year: '2000', platform: 'PC', image: '/images/halflife.jpg' },
  { id: 17, num: '17', title: 'Mass Effect 2', year: '2010', platform: 'X360', image: '/images/bioshock.jpg' },
  { id: 18, num: '18', title: 'Left 4 Dead 2', year: '2009', platform: 'PC', image: '/images/couch-coop.jpg' },
  { id: 19, num: '19', title: 'Team Fortress 2', year: '2007', platform: 'PC', image: '/images/portal.jpg' },
  { id: 20, num: '20', title: 'Jet Set Radio', year: '2000', platform: 'DC', image: '/images/arcade-akihabara.jpg' },
  { id: 21, num: '21', title: 'Gran Turismo 4', year: '2004', platform: 'PS2', image: '/images/crt-bedroom.jpg' },
  { id: 22, num: '22', title: 'Warcraft III', year: '2002', platform: 'PC', image: '/images/lan-party.jpg' },
  { id: 23, num: '23', title: 'GTA IV', year: '2008', platform: 'PS3', image: '/images/san-andreas.jpg' },
  { id: 24, num: '24', title: 'Halo: Reach', year: '2010', platform: 'X360', image: '/images/halo.jpg' },
  { id: 25, num: '25', title: 'God of War II', year: '2007', platform: 'PS2', image: '/images/colossus.jpg' },
  { id: 26, num: '26', title: 'Silent Hill 2', year: '2001', platform: 'PS2', image: '/images/halflife.jpg' },
  { id: 27, num: '27', title: 'Splinter Cell', year: '2002', platform: 'XBOX', image: '/images/mgs3.jpg' },
  { id: 28, num: '28', title: 'System Shock 2', year: '2000', platform: 'PC', image: '/images/bioshock.jpg' },
  { id: 29, num: '29', title: 'Mirror’s Edge', year: '2008', platform: 'PS3', image: '/images/portal.jpg' },
  { id: 30, num: '30', title: 'Burnout 3', year: '2004', platform: 'PS2', image: '/images/crt-bedroom.jpg' },
  { id: 31, num: '31', title: 'Unreal Tournament', year: '2004', platform: 'PC', image: '/images/lan-party.jpg' },
  { id: 32, num: '32', title: 'Marvel vs Capcom 2', year: '2000', platform: 'DC', image: '/images/arcade-akihabara.jpg' },
  { id: 33, num: '33', title: 'Gears of War', year: '2006', platform: 'X360', image: '/images/couch-coop.jpg' },
  { id: 34, num: '34', title: 'Bully', year: '2006', platform: 'PS2', image: '/images/san-andreas-alt.jpg' },
  { id: 35, num: '35', title: 'Fallout 3', year: '2008', platform: 'X360', image: '/images/halflife.jpg' },
  { id: 36, num: '36', title: 'Okami', year: '2006', platform: 'PS2', image: '/images/colossus.jpg' },
  { id: 37, num: '37', title: 'Resident Evil 4', year: '2005', platform: 'GC', image: '/images/mgs3.jpg' },
  { id: 38, num: '38', title: 'Super Mario Galaxy', year: '2007', platform: 'WII', image: '/images/portal.jpg' },
  { id: 39, num: '39', title: 'Dead Space', year: '2008', platform: 'PS3', image: '/images/bioshock.jpg' },
  { id: 40, num: '40', title: 'Need For Speed U2', year: '2004', platform: 'PS2', image: '/images/crt-bedroom.jpg' },
  { id: 41, num: '41', title: 'Diablo II', year: '2000', platform: 'PC', image: '/images/lan-party.jpg' },
  { id: 42, num: '42', title: 'Tekken 5', year: '2005', platform: 'PS2', image: '/images/arcade-akihabara.jpg' },
  { id: 43, num: '43', title: 'Timesplitters 2', year: '2002', platform: 'GC', image: '/images/couch-coop.jpg' },
  { id: 44, num: '44', title: 'Midnight Run', year: '2003', platform: 'XBOX', image: '/images/san-andreas.jpg' },
  { id: 45, num: '45', title: 'Demon’s Souls', year: '2009', platform: 'PS3', image: '/images/colossus.jpg' },
  { id: 46, num: '46', title: 'Uncharted 2', year: '2009', platform: 'PS3', image: '/images/mgs3.jpg' },
  { id: 47, num: '47', title: 'Red Dead Redemption', year: '2010', platform: 'X360', image: '/images/san-andreas-alt.jpg' },
  { id: 48, num: '48', title: 'Orange Box', year: '2007', platform: 'PC', image: '/images/halflife.jpg' },
  { id: 49, num: '49', title: 'Shenmue II', year: '2001', platform: 'DC', image: '/images/arcade-akihabara.jpg' },
  { id: 50, num: '50', title: 'Halo: ODST', year: '2009', platform: 'X360', image: '/images/halo.jpg' },
];

export const HERO_SETS: GameEntry[][] = [
  [RETRO_GAMES_50[0], RETRO_GAMES_50[1], RETRO_GAMES_50[2], RETRO_GAMES_50[3]],
  [RETRO_GAMES_50[4], RETRO_GAMES_50[5], RETRO_GAMES_50[6], RETRO_GAMES_50[7]],
  [RETRO_GAMES_50[8], RETRO_GAMES_50[9], RETRO_GAMES_50[10], RETRO_GAMES_50[11]],
  [RETRO_GAMES_50[16], RETRO_GAMES_50[17], RETRO_GAMES_50[18], RETRO_GAMES_50[19]],
];

export const ABOUT_ROLES: string[] = [
  'HALO LAN LEGENDS',
  'SAN ANDREAS MODDERS',
  'COLOSSUS SPEEDRUNNERS',
  'METAL GEAR LOREKEEPERS',
  'PORTAL ARCHITECTS',
  'BIOSHOCK EXPLORERS',
  'CRT PURISTS',
  'WARCRAFT MAPMAKERS',
  'DREAMCAST COLLECTORS',
  'COUCH CO-OP CHAMPS',
];

export interface AgendaEra {
  id: string;
  dateTop: string;
  dateBot: string;
  dayCode: string;
  yearsSpan: string;
  pills: [string, string];
  lines: { text: string; accent?: boolean }[];
  venueTitle: string;
  venueTags: string[];
  slides: { image: string; caption: string }[];
}

export const AGENDA_ERAS: AgendaEra[] = [
  {
    id: 'gen6',
    dateTop: '00—03',
    dateBot: 'GEN—6',
    dayCode: 'E—1',
    yearsSpan: '480P',
    pills: ['ARCHIVE', 'BOOTCAMP'],
    lines: [
      { text: 'EMOTION ENGINE' },
      { text: 'DREAMCAST ONLINE' },
      { text: 'MEMORY CARD 8MB' },
      { text: 'WORKSHOP—001: CRT', accent: true },
      { text: 'SCANLINES BY SAVEPOINT', accent: true },
      { text: 'MIDNIGHT—LAN', accent: true },
    ],
    venueTitle: 'AKIHABARA CRT BASEMENT',
    venueTags: ['PS2', 'XBOX', 'GAMECUBE', 'DREAMCAST'],
    slides: [
      { image: '/images/crt-bedroom.jpg', caption: 'TRINITRON 480P — MIDNIGHT RACE' },
      { image: '/images/arcade-akihabara.jpg', caption: 'CANDY CABINET — AKIHABARA 2003' },
      { image: '/images/halo.jpg', caption: 'SYSTEM LINK — BLOOD GULCH' },
    ],
  },
  {
    id: 'dawn',
    dateTop: '04—06',
    dateBot: 'DAWN',
    dayCode: 'E—2',
    yearsSpan: '720P',
    pills: ['CO-OP', 'LAN'],
    lines: [
      { text: 'SAN ANDREAS RADIO' },
      { text: 'CITY 17 PLAZA' },
      { text: 'WORKSHOP—002: SOURCE', accent: true },
      { text: 'PHYSICS SANDBOX ERA', accent: true },
      { text: 'RESPAWN—NIGHT', accent: true },
    ],
    venueTitle: 'BASEMENT ETHERNET HUB',
    venueTags: ['CS 1.6', 'HL2', 'MGS3', 'COLOSSUS'],
    slides: [
      { image: '/images/lan-party.jpg', caption: '4-AM ETHERNET — CRT RIGS' },
      { image: '/images/halflife.jpg', caption: 'CITY 17 — SOURCE ENGINE 2004' },
      { image: '/images/san-andreas.jpg', caption: 'LOS SANTOS — GOLDEN HOUR' },
    ],
  },
  {
    id: 'gold',
    dateTop: '07—10',
    dateBot: 'GOLD',
    dayCode: 'E—3',
    yearsSpan: '1080P',
    pills: ['COUCH', 'LEGACY'],
    lines: [
      { text: 'ORANGE BOX' },
      { text: 'RAPTURE BATHYSPHERE' },
      { text: 'SPLIT—SCREEN' },
      { text: 'NO DAY-ONE PATCHES —', accent: true },
      { text: 'PRESS START AGAIN', accent: true },
    ],
    venueTitle: 'LIVING ROOM 4-PLAYER',
    venueTags: ['PORTAL', 'BIOSHOCK', 'HALO 3', 'RDR'],
    slides: [
      { image: '/images/couch-coop.jpg', caption: '4-PLAYER SPLIT SCREEN — 2007' },
      { image: '/images/bioshock.jpg', caption: 'RAPTURE — ART DECO DEPTHS' },
      { image: '/images/portal.jpg', caption: 'APERTURE TEST CHAMBER 19' },
    ],
  },
];

export interface WallPiece {
  id: number;
  image: string;
  label: string;
  tag: string;
  x: number;
  y: number;
  w: number;
  r: number;
  badgeColor?: 'accent' | 'gold' | 'mid';
}

export const WALL_PIECES: WallPiece[] = [
  { id: 1, image: '/images/couch-coop.jpg', label: 'SPLIT-SCREEN', tag: '4P CO-OP', x: 110, y: 70, w: 320, r: -4.2, badgeColor: 'accent' },
  { id: 2, image: '/images/halo.jpg', label: 'LAN NIGHT', tag: '01—XBOX', x: 460, y: 120, w: 230, r: 3.1, badgeColor: 'gold' },
  { id: 3, image: '/images/crt-bedroom.jpg', label: 'CRT GLOW', tag: '480i', x: 730, y: 60, w: 390, r: -1.8, badgeColor: 'mid' },
  { id: 4, image: '/images/arcade-akihabara.jpg', label: '100 YEN', tag: 'TOKYO', x: 1160, y: 95, w: 290, r: 4.5, badgeColor: 'accent' },
  { id: 5, image: '/images/san-andreas.jpg', label: 'GROVE ST', tag: '2004', x: 1500, y: 55, w: 310, r: -3.4, badgeColor: 'gold' },
  { id: 6, image: '/images/lan-party.jpg', label: 'PING 12MS', tag: 'DE_DUST2', x: 250, y: 395, w: 340, r: 2.4, badgeColor: 'mid' },
  { id: 7, image: '/images/colossus.jpg', label: 'AGRO', tag: '16 GIANTS', x: 650, y: 420, w: 280, r: -5.1, badgeColor: 'accent' },
  { id: 8, image: '/images/portal.jpg', label: 'CAKE IS A LIE', tag: 'CHAMBER 19', x: 990, y: 440, w: 300, r: 1.9, badgeColor: 'gold' },
  { id: 9, image: '/images/bioshock.jpg', label: 'WOULD YOU KINDLY', tag: '1959', x: 1340, y: 390, w: 340, r: -2.8, badgeColor: 'accent' },
  { id: 10, image: '/images/mgs3.jpg', label: 'SNAKE EATER', tag: 'FOXHOUND', x: 1680, y: 420, w: 200, r: 4.0, badgeColor: 'mid' },
];

export interface QuoteItem {
  id: number;
  text: string;
  author: string;
  role: string;
  portrait: string;
  stripBg: string;
  sigPath: string;
}

export const QUOTES: QuoteItem[] = [
  {
    id: 1,
    text: '“BOOTING UP A DISC AT MIDNIGHT WITH NO UPDATES, NO BATTLE PASS, AND FOUR WIRED CONTROLLERS ON A CRT FELT LIKE PURE MAGIC. WE DIDN’T KNOW WE WERE LIVING THROUGH THE GOLDEN DECADE.”',
    author: 'KENJI TAKAHASHI',
    role: 'ARCADE PRESERVATIONIST — TOKYO',
    portrait: '/images/crt-bedroom.jpg',
    stripBg: '/images/arcade-akihabara.jpg',
    sigPath: 'M12 42 C 26 10, 42 52, 54 24 C 66 4, 72 48, 92 26 C 110 12, 126 38, 152 22 C 166 14, 184 30, 206 18',
  },
  {
    id: 2,
    text: '“EVERY MEMORY CARD HELD A PIECE OF YOUR TEENAGE YEARS—8 MEGABYTES OF LATE-NIGHT BOSS RUNS, UNLOCKED CHARACTERS, AND CO-OP CAMPAIGNS THAT TURNED STRANGERS INTO LIFELONG FRIENDS.”',
    author: 'MARCUS VANCE',
    role: 'RETRO SHADER ARCHIVIST — SEATTLE',
    portrait: '/images/lan-party.jpg',
    stripBg: '/images/halo.jpg',
    sigPath: 'M8 38 C 22 6, 36 46, 56 18 C 70 4, 88 44, 108 22 C 122 10, 138 36, 166 20 C 180 14, 198 28, 214 22',
  },
  {
    id: 3,
    text: '“BETWEEN 2000 AND 2010, STUDIOS TOOK WILD CREATIVE RISKS. ONE MONTH GAVE US CELL-SHADED SKATING, THE NEXT GAVE US COLOSSAL STONE GIANTS AND PORTAL GUNS.”',
    author: 'ELENA ROSTOVA',
    role: 'LEVEL DESIGN HISTORIAN — PRAGUE',
    portrait: '/images/couch-coop.jpg',
    stripBg: '/images/colossus.jpg',
    sigPath: 'M10 34 C 30 8, 48 48, 66 18 C 82 6, 98 42, 118 24 C 138 12, 160 36, 196 16',
  },
];
