// 歷代志上第十九章：好意被羞辱，兄弟互相幫助
import { Actor, P2, bg, later, people, play, setMood, splash, tally, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { cedarPorch, riverside } from './citadel.js';
import { standard } from './names.js';
import { advance, army, quake, retreat, troopSize } from './battle.js';

async function comfort() {
  cedarPorch(SKY.dust, { mood: 'hold', throne: 13 }); const king = cast('哈嫩', 13, { z: -1.4, face: 'side', flip: true }), chiefs = people([['stranger', 14.6, -1.8, 'plum'], ['stranger', 15.8, -1.4, 'ash']]), envoys = people([['elder', 3, -0.9, 'wool'], ['messenger', 1.8, -1.3, 'clay'], ['elder', 0.6, -0.9, 'moss']], { sp: 2 }); chiefs.forEach(person => person.face('side', true)); await arrive(10.4, '走進亞捫王的宮'); envoys.forEach((person, index) => bg(walkTo(person, 10 - index * 1.2, person.p.z)));
  await tell(1, 3, { '拿轄死了': 'low', '厚待哈嫩': () => { king.named(2.4); play('breath'); }, '為他喪父安慰他': () => { envoys.forEach(person => person.face('bow')); play('harp'); }, '你想他是尊敬你父親嗎': () => { chiefs[0].face('down'); play('drum'); }, '詳察窺探': () => { envoys.forEach(person => person.face('glum')); play('low'); } }, { endHold: 0.8 }); await close(1);
  // 只看見他們坐在耶利哥的水邊，等鬍鬚長起來
  const rest = await changeScene(() => { riverside({ ...SKY.dusk }, { mood: 'grief', wide: 12, near: 2.6, place: 'jordanbank', reeds: 8 }); (P2() ? [6, 15] : [0.4, 5.6, 16.4, 20]).forEach((x, index) => new Actor('tree:palm:' + (1 + index % 5), x, -1.9, { scale: 0.8, sway: 0.04 })); const men = people([['elder', 9.4, -1, 'sack'], ['messenger', 10.8, -1.2, 'sack'], ['elder', 12.2, -1, 'sack']]); men.forEach(person => person.face('glum')); return { men, runner: people([['messenger', 24, -0.6, 'sky']], { sp: 3 })[0] }; }, { dark: 0.1 }); standBy(8.6, { pitch: 16, up: [4.2, 3.4], lane: 1.3 });
  await tell(4, 5, { '剃去一半': 'crack', '差人去迎接他們': () => { bg(walkTo(rest.runner, 13.8, -0.7, true)); play('step'); }, '甚覺羞恥': 'flute', '等到鬍鬚長起再回來': () => { rest.men.forEach(person => person.face('sit')); play('harp'); bg(tweenEnv({ ...SKY.dawn }, 5)); const light = heaven(10.8, { rest: 0.3 }); light.pulse(1.8); } }, { endHold: 2.6 }); await close();
}

async function beforeAndBehind() {
  openGround({ ...SKY.dust, place: 'moabhighland' }, { mood: 'war', width: 130, trees: [] }); const wagons = (P2() ? [14.6] : [15.4, 18.2, 21]).map((x, index) => new Actor('chariot', x, -1.9 - index % 2 * 0.6, { scale: 0.8, flip: true })), right = army('philistine', troopSize(3, 5), P2() ? 14 : 14.4, { spacing: 1.1, z: -1, faceLeft: true, garb: 'plum' }), left = army('philistine', troopSize(3, 6), P2() ? 3.2 : -1.4, { spacing: 1.1, z: -1.4, rows: 2, garb: 'ash' }), men = army('israel', troopSize(2, 5), P2() ? 8 : 7.6, { spacing: 1.1, z: -2 }), joab = cast('約押', 11.2, { z: -0.8 }), brother = cast('亞比篩', 9.4, { z: -0.8, flip: true }); await arrive(10.4, '走到兩隊兵的中間');
  await tell(6, 9, { '一千他連得銀子': 'clang', '三萬二千輛戰車': () => { bg(tally('戰車', 0, 32000, '輛', 1.6)); play('rumble'); quake(0.12, 1.6); }, '差派約押': () => { joab.named(2.4); play('horn'); }, '在城門前擺陣': 'drum' });
  await tell(10, 13, { '在他前後擺陣': () => { joab.face('side', true); later(1, () => joab.face('side')); play('drum'); }, '他兄弟亞比篩': () => brother.named(2.4), '你就來幫助我': () => { joab.face('side', true); brother.face('side'); play('heart'); }, '我們都當剛強': () => { play('horn'); men.forEach((person, index) => person.face('side', index % 2 === 0)); }, '憑他的意旨而行': () => { const light = heaven(10.3, { rest: 0.6 }); light.pulse(2.8); play('light'); } }, { endHold: 1.6 });
  await tell(14, 15, { '在約押面前逃跑': () => { joab.face('side'); retreat(right, 24); wagons.forEach(wagon => { const from = wagon.p.x; wagon.mesh.scale.x *= -1; bg(tween(3, t => { wagon.p.x = from + 24 * t * t; })); }); advance(men, 4, { speed: 3 }); play('horn'); quake(0.16, 1.6); }, '逃跑進城': () => { brother.face('side', true); retreat(left, -24); play('rumble'); }, '回耶路撒冷去了': 'chime' }, { endHold: 2.2 }); await close();
}

async function madePeace() {
  riverside({ ...SKY.noon }, { mood: 'war', wide: 10, near: 2.4, place: 'jordanbank', reeds: 6 }); const king = cast('大衛王', 1, { z: -0.9, garb: 'armour', speed: 2.4 }), men = army('israel', troopSize(3, 6), P2() ? -2.6 : -5, { spacing: 1.1, z: -1.4 }), flags = [['瑣巴', '#5c3c7c'], ['亞蘭', '#34647c'], ['瑪迦', '#6c5434']].map(([name, colour], index) => standard(name, 30 + index * 1.9, -1.5, { colour })); await arrive(10.4, '走到約旦河邊');
  await tell(16, 17, { '大河那邊的亞蘭人': () => { flags.forEach((flag, index) => bg(flag.move((P2() ? 12.4 : 14) + index * (P2() ? 1.3 : 1.9), 3))); play('rumble'); }, '聚集以色列眾人': () => { king.named(2.4); play('horn'); bg(walkTo(king, 8.8, -0.9)); advance(men, P2() ? 7.6 : 8.4, { speed: 2.4 }); for (let i = 0; i < 9; i++) later(i * 0.2, () => splash(1 + i * 0.9, -2.8, 12, 1.4)); play('bigsplash'); } });
  await tell(18, 19, { '在以色列人面前逃跑': () => { play('horn'); quake(0.2, 1.8); flags.forEach(flag => bg(tween(0.8, t => flag.raise(Math.sin(t * 9) * 0.2)))); }, '與大衛和好': () => { flags.forEach((flag, index) => later(index * 0.4, () => bg(tween(1.4, t => flag.raise(-1.3 * t))))); men.forEach(person => person.weapon?.drop()); play('chime'); setMood('rest'); bg(tweenEnv({ ...SKY.gold }, 4)); }, '不敢再幫助': 'breath' }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [comfort, beforeAndBehind, madePeace];
