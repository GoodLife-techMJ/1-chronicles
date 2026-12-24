// 歷代志上第二十六章：守門的、看府庫的，和在約旦河兩邊辦事的
import { Actor, P2, S, bg, glint, later, people, play, tally, title, tween } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, tell } from './narrate.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { mapOfCanaan } from './landmap.js';
import { openGround } from './kingdom.js';
import { nameWall, plaque, roll } from './names.js';
import { stoneHall } from './palace.js';

async function ableMen() {
  openGround({ ...SKY.noon, place: 'salem' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: P2() ? 16 : 20 }); const names = ['米施利米雅', '撒迦利亞', '耶疊', '西巴第雅', '耶提聶', '以攔', '約哈難', '以利約乃', '示瑪雅', '約薩拔', '約亞', '沙甲', '拿坦業', '亞米利', '以薩迦', '毘烏利太', '俄得尼', '利法益', '俄備得', '以利薩巴', '以利戶', '西瑪迦', '何薩', '申利', '希勒家', '底巴利雅'], wall = nameWall(10.4, names, { tone: 'wood', bottom: P2() ? 5.4 : 4.5 }), elder = cast('俄別以東', P2() ? 7.4 : 6, { z: -0.8, face: 'down' }), sons = people(Array.from({ length: P2() ? 6 : 8 }, (_, index) => [['gatekeeper', 'youth', 'son', 'gatekeeper', 'father', 'youth', 'son', 'boy'][index], (P2() ? 8.6 : 7.6) + index * (P2() ? 1.05 : 1.2), -1.1 - index % 2 * 0.4, ['ochre', 'sky', 'moss', 'clay', 'teal', 'plum', 'ash', 'sun'][index], index === 7 ? 0.8 : 1])); sons.forEach(person => person.face('down')); await arrive(10.4, '走到守門的人面前');
  const cues = roll(1, 11, (name, index) => wall.light(index), names); await tell(1, 5, { ...cues, '賜福與俄別': () => { elder.named(2.8); sons.forEach((person, index) => later(index * 0.16, () => { person.face('up'); sparkle(person, '#ffe2a0', 12, 1.4); })); const light = heaven(elder.p.x + 2, { rest: 0.4, width: 0.8 }); light.pulse(2.6); play('harp'); } });
  await tell(6, 11, { ...cues, '大能的壯士': 'drum', '六十二人': () => { bg(tally('俄別‧以東的子孫', 0, 62, '人', 1.4)); play('horn'); }, '共十八人': () => bg(tally('米施利米雅的兒子和弟兄', 0, 18, '人', 1)), '共十三人': () => { bg(tally('何薩的兒子和弟兄', 0, 13, '人', 1)); play('chime'); } }, { endHold: 2.4 }); await close();
}

async function fourGates() {
  openGround({ ...SKY.dawn, place: 'salem' }, { mood: 'still', width: 120, trees: [], town: null, hill: 0.8 }); const spots = P2() ? [6.9, 9.25, 11.6, 13.95] : [3.4, 8.1, 12.8, 17.5], scale = P2() ? 0.26 : 0.46, gates = spots.map((x, index) => ({ x, door: new Actor('templegate', x, -3.6, { scale, shadow: false }), sign: plaque(['東門', '北門', '南門', '西門'][index], x, P2() ? 4 : 5.5, -3.4, { tone: 'gold' }) })); gates.forEach(gate => bg(gate.sign.show(0.6))); const jar = new Actor('lotjar', 10.35, -0.5, { scale: 0.62 }), stand = (index, count) => { const width = P2() ? 0.36 : 0.62; people(Array.from({ length: count }, (_, i) => [i % 2 ? 'gatekeeper' : 'levite', gates[index].x + (i % 3 - (Math.min(3, count) - 1) / 2) * width, -2.6 + Math.floor(i / 3) * 0.7, i % 2 ? 'ochre' : 'linen', P2() ? 0.62 : 0.78])).forEach(person => { person.face('down'); person.appear?.(0.6); }); play('step'); bg(tally(['東門', '北門', '南門', '西面'][index], 0, count, '人', 0.8)); }; void jar;
  const open = index => () => { const { x, door, sign } = gates[index], lot = plaque(['示利米雅', '撒迦利亞', '俄別‧以東', '何薩'][index], 10.35, 2.2, -0.4, { tone: 'wood', unit: P2() ? 0.026 : 0.036 }); bg(lot.show(0.2, 1)); play('pop'); const top = P2() ? 3.2 : 4.5; bg(tween(1.2, t => { const e = t * t * (3 - 2 * t); lot.mesh.position.set(10.35 + (x - 10.35) * e, 2.2 + (top - 2.2) * e + Math.sin(t * Math.PI), -0.4 - 2.8 * e); }).then(() => { lot.shine(); sign.shine(); door.setArt('templegate:open'); play('creak'); glint(x, 1.8, -3.2, '#ffe8b0', 20); })); }; await arrive(10.4, '走到四面的門前');
  await tell(12, 16, { '守門的班長': 'chime', '掣籤分守各門': 'breath', '示利米雅': open(0), '撒迦利亞是精明': open(1), '俄別‧以東守南門': open(2), '何薩守西門': open(3), '班與班相對': 'horn' });
  await tell(17, 19, { '東門有六個': () => stand(0, 6), '北門有四個': () => stand(1, 4), '南門有四個': () => stand(2, 4), '西面街道上有四個': () => stand(3, 4), '守門的班次': 'harp' }, { endHold: 2.8 }); await close();
}

async function storehouse() {
  stoneHall({ hemiI: 0.62, keyI: 0.6 }, { x1: 28, pillars: [P2() ? 4 : 2, P2() ? 17 : 19.4], lamp: 12, mood: 'rest' }); const shelves = (P2() ? [8.4, 13.4] : [5.6, 10.6, 15.6]).map(x => new Actor('storeshelf', x, -3.2, { scale: 0.66 })); void shelves; const keeper = cast('示羅密', P2() ? 7.6 : 8.4, { z: -1 }), helper = cast('利未人', P2() ? 13.4 : 13, { z: -1.2, flip: true }), keys = holding(keeper, 'keyring', { dx: 0.42, dy: 0.2, scale: 0.44 }); void keys; void helper; await arrive(10.4, '走進聖物的府庫'); const names = ['亞希雅', '耶希伊利', '西坦', '約珥', '細布業', '以利以謝', '利哈比雅', '耶篩亞', '約蘭', '細基利', '示羅密'], wall = nameWall(10.4, names, { tone: 'wood', top: P2() ? 8.6 : 6.4, bottom: P2() ? 6 : 5 });
  await tell(20, 25, { ...roll(20, 25, (name, index) => { wall.light(index); if (index === 10) { keeper.named(2.6); play('clang'); } }, names), '摩西的孫子': 'chime' }, { endHold: 0.6 }); wall.clear();
  // 從前的人獻上的，一樣一樣還在架上
  const given = [['撒母耳', 'silverbowl'], ['掃羅', 'goldcrown'], ['押尼珥', 'spear'], ['約押', 'goldshield']].map(([name, item], index) => ({ x: 10.4 + (index - 1.5) * (P2() ? 2.1 : 3.6), name, item }));
  await tell(26, 28, { '掌管府庫的聖物': () => { keeper.face('up'); play('chime'); }, '分別為聖，以備': () => { play('light'); const light = heaven(10.4, { rest: 0.4 }); light.pulse(2.2); }, ...Object.fromEntries(given.map(({ x, name, item }) => ['28:' + name, () => { const tag = plaque(name, x, P2() ? 5.4 : 4.6, -2.4, { tone: 'gold' }), thing = new Actor(item, x, -1.6, { y: P2() ? 6 : 5.2, scale: 0.5, sink: 0, shadow: false, birth: 0.001 }); bg(tag.show(0.4)); tag.shine(); bg(thing.birth(0.6)); play('chime'); }])), '歸示羅密': 'harp' }, { endHold: 3 }); await close();
}

async function eastAndWest() {
  const map = await changeScene(() => mapOfCanaan([[35.5, 32.1]], { names: { 約旦河西: [35.0, 32.0], 流便: [35.8, 31.6], 迦得: [35.85, 32.15], 瑪拿西: [35.9, 32.75] }, reach: P2() ? 11 : 18, sky: { ...SKY.gold }, mood: 'land', lift: 0.6 }), { dark: 0.1 }); await title(S.part);
  await tell(29, 32, { '基拿尼雅': 'chime', '一千七百人': () => { bg(tally('河西', 0, 1700, '人', 1.4)); map.shine([[35.0, 31.6], [35.05, 32], [35.1, 32.5], [35.2, 32.9]], '#ffd070'); play('horn'); }, '第四十年': 'low', '尋得大能的勇士': () => { map.shine([[35.72, 31.98]], '#fff0b8'); play('light'); }, '二千七百人': () => { bg(tally('河東', 0, 2700, '人', 1.4)); map.shine([[35.8, 31.6], [35.85, 32.15], [35.9, 32.75]], '#a8e0ff'); play('horn'); }, '神和王的事': 'harp' }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [ableMen, fourGates, storehouse, eastAndWest];
