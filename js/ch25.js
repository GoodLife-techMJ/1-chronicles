// 歷代志上第二十五章：二百八十八個歌唱的人，掣籤分成二十四班
import { P2, bg, later, petals, play, tally } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { dot, lights } from './handy.js';
import { openGround } from './kingdom.js';
import { cedarPorch } from './citadel.js';
import { nameWall, roll } from './names.js';
import { lotJar, singers } from './choir.js';

// 每抽出一班，天上就多十二個音符：全部是二百八十八個
const NOTES = ['#ffe2a0', '#a8e0ff', '#ffb8d0', '#c0f0b0'];
function choirSky(jar, choir, already) {
  const sky = lights(170); let drawn = 0;
  return name => { const lot = jar.draw(name), order = drawn++, columns = P2() ? 3 : 6, wide = (P2() ? 8.4 : 16) / columns, x = 10.4 - columns * wide / 2 + (order % columns + 0.5) * wide, y = (P2() ? 8.9 : 6.2) - Math.floor(order / columns) * 0.86 - 0.44; void lot; for (let i = 0; i < 12; i++) dot(sky, x + (i - 5.5) * wide / 14, y + Math.sin(i * 0.9 + order) * 0.05, -2.3, { colour: NOTES[order % NOTES.length], size: 0.17, delay: 0.8 + i * 0.07 }); bg(tally('歌唱的', (already + order) * 12, (already + order + 1) * 12, '人', 0.8)); choir.sing(Math.min(1, 0.3 + (already + order) / 24), 0.6); play(['harp', 'flute', 'chime'][order % 3]); };
}

async function threeFamilies() {
  cedarPorch(SKY.dawn, { mood: 'rest' }); const heads = [['亞薩', 6.4], ['耶杜頓', 10.4], ['希幔', 14.4]].map(([name, x]) => cast(name, P2() ? 10.4 + (x - 10.4) * 0.74 : x, { z: -0.7, face: 'down' })), choir = singers(10.4, { count: P2() ? 5 : 11, z: -1.9 }), names = ['撒刻', '約瑟', '尼探雅', '亞薩利拉', '基大利', '西利', '耶篩亞', '哈沙比雅', '瑪他提雅', '示每', '布基雅', '瑪探雅', '烏薛', '細布業', '耶利摩', '哈拿尼雅', '哈拿尼', '以利亞他', '基大利提', '羅幔提‧以謝', '約施比加沙', '瑪羅提', '何提', '瑪哈秀'], wall = nameWall(10.4, names, { tone: 'gold', bottom: P2() ? 5.6 : 4.4 }); await arrive(10.4, '走到歌唱的三家面前');
  const lit = roll(2, 4, (name, index) => { wall.light(index); if (index === 0) heads[0].named(2.4); if (index === 4) heads[1].named(2.4); if (index === 10) heads[2].named(2.4); }, names);
  await tell(1, 4, { '彈琴、鼓瑟、敲鈸': () => { choir.sing(0.5); later(0.8, () => choir.crash()); }, ...lit });
  await tell(5, 8, { '吹角頌讚': () => { play('horn'); later(0.6, () => play('horn')); }, '十四個兒子，三個女兒': () => { heads[2].face('up'); const light = heaven(heads[2].p.x, { rest: 0.4 }); light.pulse(2.2); play('harp'); }, '二百八十八人': () => { bg(tally('善於歌唱的', 0, 288, '人', 1.8)); choir.sing(1); }, '為師的、為徒的': 'chime' }, { endHold: 2.8 }); await close();
}

async function firstTwelve() {
  openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'still', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 21 }); const jar = lotJar(10.4, { z: -0.8, columns: P2() ? 3 : 6, top: P2() ? 9 : 6.3 }), choir = singers(10.4, { count: P2() ? 4 : 8, spacing: P2() ? 2 : 2.1, z: -1.9 }), names = ['約瑟', '基大利', '撒刻', '伊洗利', '尼探雅', '布基雅', '耶薩利拉', '耶篩亞', '瑪探雅', '示每', '亞薩烈', '哈沙比雅'], draw = choirSky(jar, choir, 0); await arrive(10.4, '走到裝籤的瓶子旁邊');
  const cues = roll(9, 19, draw, names); await tell(9, 14, cues, { hold: 0.4 }); await tell(15, 19, cues, { hold: 0.4, endHold: 3 }); await close();
}

async function secondTwelve() {
  openGround({ ...SKY.night, place: 'salem', stars: 0.6 }, { mood: 'night', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 21 }); const jar = lotJar(10.4, { z: -0.8, columns: P2() ? 3 : 6, top: P2() ? 9 : 6.3 }), choir = singers(10.4, { count: P2() ? 6 : 14, spacing: P2() ? 1.4 : 1.25, z: -1.9, rows: P2() ? 1 : 1 }), names = ['書巴業', '瑪他提雅', '耶利摩', '哈拿尼雅', '約施比加沙', '哈拿尼', '瑪羅提', '以利亞他', '何提', '基大利提', '瑪哈秀', '羅幔提‧以謝'], draw = choirSky(jar, choir, 12); choir.sing(0.6, 0.2); await arrive(10.4, '再走近一點，聽他們唱');
  const cues = roll(20, 31, draw, names); await tell(20, 25, cues, { hold: 0.4 }); await tell(26, 31, { ...cues, '31:共十二人': () => { choir.sing(1, 1); choir.crash(); play('horn'); play('harp'); const light = heaven(10.4, { rest: 0.5, width: 1 }); light.pulse(3); petals(10.4, 60); } }, { hold: 0.4, endHold: 4 }); await close(1.8);
}

export const SCENES = [threeFamilies, firstTwelve, secondTwelve];
