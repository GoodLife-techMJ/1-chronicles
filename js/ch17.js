// 歷代志上第十七章：大衛想為上帝建殿，上帝應許為大衛建立家室
import { Actor, P2, R, bg, later, play, setMood, tween } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding, recast, sparkle } from './actors.js';
import { pastureLand } from './land.js';
import { dot, lights, starLine } from './handy.js';
import { openGround } from './kingdom.js';
import { arkTent, palaceRoof } from './citadel.js';
import { pattern } from './choir.js';

async function withinCurtains() {
  palaceRoof({ ...SKY.dusk }, { mood: 'rest', lamps: 70 }); new Actor('tent:1', 16.6, -3.6, { scale: 0.86 }); const king = cast('大衛王', 11.8, { z: -1.2, flip: true }), prophet = cast('拿單', 9.4, { z: -1 }), light = heaven(16.6, { rest: 0.4, z: -4 }); void light; await arrive(10.4, '走上大衛宮中的平頂');
  await tell(1, 2, { '香柏木的宮中': () => { king.named(2.4); play('harp'); }, '反在幔子裡': () => { king.face('side'); glimpse('covenantark', 10.4, pictureHeight() + 0.2, { size: 2.2, seconds: 4.4 }); play('chime'); }, '照你的心意': () => { prophet.named(2.4); king.face('side', true); } }, { endHold: 0.8 }); await close(0.9);
  // 從這會幕到那會幕：夜裡的帳幕一站一站往前走
  const road = await changeScene(() => { openGround({ ...SKY.night, place: 'arabia', stars: 1 }, { mood: 'still', width: 150, trees: [], grass: 60 }); const prophet = cast('拿單', 9, { z: -0.8, face: 'up' }), camps = Array.from({ length: 6 }, (_, index) => new Actor(index ? 'tent:' + (1 + index % 3) : 'tabernacle', 12.6 + index * 5.4, -3.6 - index % 2 * 0.8, { scale: index ? 0.7 : 0.8 })); return { prophet, camps, cloud: heaven(12.6, { rest: 0.5, width: 0.9 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(3, 6, { '當夜': () => { road.prophet.named(2.4); road.cloud.pulse(2.2); play('light'); }, '不可建造殿宇': 'low', '從這帳幕到那帳幕': () => { road.camps.forEach(camp => { const from = camp.p.x; bg(tween(7, t => { camp.p.x = from - 10.8 * t; }, t => t * t * (3 - 2 * t))); }); play('step'); play('wind'); }, '何曾向以色列': 'chime' }, { endHold: 2.2 }); await close();
}

async function fromTheSheepfold() {
  pastureLand({ ...SKY.dawn, place: 'ephrath' }, { sheep: P2() ? 5 : 9, centre: 11, mood: 'land' }); new Actor('sheepfold', P2() ? 14.6 : 16.6, -4, { scale: 0.9 }); const boy = cast('牧童大衛', 9.4, { z: -0.8 }), staff = holding(boy, 'staff', { dx: 0.5, dy: 0, scale: 0.7 }), light = heaven(9.4, { rest: 0.3 }); await arrive(10.4, '走到羊圈旁邊');
  await tell(7, 8, { '從羊圈中將你召來': () => { boy.named(2.4); play('flute'); light.pulse(2.4); }, '以色列的君': () => { staff.drop?.(); recast(boy, '大衛王'); boy.face('down'); play('horn'); sparkle(boy, '#ffe2a0', 30, 1.4); }, '常與你同在': () => light.pulse(2), '得大名': 'chime' }, { endHold: 1 }); await close(0.9);
  // 山坡上的燈一盞一盞亮起來，最後在最高的地方亮起一座殿
  const hill = await changeScene(() => { openGround({ ...SKY.night, place: 'salem', stars: 0.5 }, { mood: 'still', hill: 2, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], grass: 300 }); const prophet = cast('拿單', 8.8, { z: -0.8 }), king = cast('大衛王', 12, { z: -0.9, flip: true }), houses = Array.from({ length: P2() ? 5 : 9 }, (_, index) => new Actor('house:' + (1 + index % 8), 10.4 + (index - (P2() ? 2 : 4)) * (P2() ? 2 : 2.5), -3.6 - index % 2 * 0.9, { scale: 0.52, birth: 0.001 })); return { prophet, king, houses, lamps: lights(120), plan: pattern(10.4, { base: P2() ? 5 : 3.7, scale: P2() ? 0.62 : 0.6 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(9, 11, { '選定一個地方': () => { hill.houses.forEach((house, index) => later(index * 0.24, () => { bg(house.birth(0.9)); play('thud'); for (let i = 0; i < 4; i++) dot(hill.lamps, house.p.x + (R() - 0.5) * 1.4, 1.6 + R() * 0.7, house.p.z + 0.3, { colour: '#ffcf80', size: 0.26, delay: 0.8 + R() }); })); }, '治服你的一切仇敵': 'horn', '必為你建立家室': () => { hill.prophet.named(2.4); hill.king.face('bow'); const light = heaven(12, { rest: 0.4 }); light.pulse(2.6); play('harp'); }, '接續你的位': 'chime' });
  await tell(12, 15, { '他必為我建造殿宇': () => { bg(hill.plan.draw(1, 6)); }, '我要作他的父': 'heart', '直到永遠': () => { play('star'); starLine(hill.lamps, Array.from({ length: P2() ? 9 : 15 }, (_, index) => [10.4 + (index - (P2() ? 4 : 7)) * (P2() ? 0.9 : 1.1), (P2() ? 9.6 : 7.2) + Math.sin(index * 0.5) * 0.4]), { colour: '#ffe8a8', z: -6 }); }, '照這默示告訴大衛': 'chime' }, { endHold: 3 }); await close();
}

async function whoAmI() {
  arkTent({ ark: 14.2, mood: 'still' }); const king = cast('大衛王', 11.2, { z: -0.9, face: 'sit', garb: 'azure' }), light = heaven(12.4, { rest: 0.4 }); await arrive(9.6, '安靜地走進約櫃的帳幕');
  await tell(16, 19, { '坐在耶和華面前': () => { king.named(2.4); play('breath'); }, '我是誰': () => { king.face('bow'); play('heart'); }, '應許你僕人的家': () => { light.pulse(2); play('star'); }, '我還有何言可說呢': () => { setMood('silent'); play('breath'); later(3, () => setMood('still')); }, '行了這大事': 'chime' });
  await tell(20, 22, { '除你以外再無': () => { king.face('pray'); light.pulse(2.4); play('light'); }, '從埃及救贖他們': () => { glimpse('partedsea', 10.4, pictureHeight() + 0.1, { size: 2.2, seconds: 5 }); play('horn'); }, '作你的子民': 'harp' });
  await tell(23, 27, { '照你所說的而行': () => { light.pulse(2); play('chime'); }, '願你的名永遠堅立': () => { king.face('up'); play('horn'); }, '大膽在你面前祈禱': () => { king.face('pray'); play('breath'); }, '賜福與僕人的家': () => { light.pulse(2.4); play('harp'); }, '還要賜福到永遠': () => { light.pulse(3.2); sparkle(king, '#ffe2a0', 40, 1.6); play('harp'); } }, { endHold: 3.6 }); await close(1.6);
}

export const SCENES = [withinCurtains, fromTheSheepfold, whoAmI];
