// 歷代志上第十五章：利未人用槓抬約櫃，歌唱的人大發響聲
import { Actor, P2, bg, later, people, petals, play, setMood, splash, tally } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, cast, heaven, sparkle } from './actors.js';
import { arkBearers } from './shiloh.js';
import { openGround } from './kingdom.js';
import { davidsGate } from './citadel.js';
import { nameWall, roll } from './names.js';
import { dance, musicians, singers } from './choir.js';

async function placeForTheArk() {
  openGround({ ...SKY.morning, place: 'salem' }, { mood: 'hold', town: 4, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']] }); const tent = new Actor('tent:1', 14.2, -3.8, { scale: 1.5, birth: 0.001 }), king = cast('大衛王', 9.6, { z: -1 }), levites = people((P2() ? [8, 6.8] : [8, 6.8, 5.6, 4.4]).map((x, index) => [['levite', 'leviteb', 'levite', 'leviteb'][index], x, -1.1 - index % 2 * 0.4, 'linen'])); await arrive(10.4, '走到大衛預備的地方');
  await tell(1, 3, { '支搭帳幕': () => { bg(tent.birth(2)); play('creak'); play('thud'); }, '無人可抬': () => { king.named(2.4); play('chime'); }, '揀選他們': () => { levites.forEach(person => { person.face('up'); sparkle(person, '#ffffff', 10); }); play('harp'); }, '招聚以色列眾人': 'horn' }, { endHold: 0.6 });
  const names = ['烏列', '亞帥雅', '約珥', '示瑪雅', '以列', '亞米拿達'], counts = [120, 220, 130, 200, 80, 112], wall = nameWall(10.4, names, { tone: 'gold', top: P2() ? 8.8 : 6.4, bottom: P2() ? 6.4 : 5.2 });
  await tell(4, 10, roll(5, 10, (name, index) => { wall.light(index); bg(tally(name, 0, counts[index], '人', 1)); }, names), { endHold: 2.4 }); await close();
}

async function carriedOnPoles() {
  openGround({ ...SKY.gold, place: 'salem' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [26, -5.8, 'olive']] }); const king = cast('大衛王', 6.8, { z: -1 }), priests = [cast('撒督', 9.4, { z: -1 }), cast('亞比亞他', 10.8, { z: -1.2 })], basin = new Actor('bronzebasin', 12.4, -0.9, { scale: 0.7 }), levites = people((P2() ? [13.6] : [13.6, 14.8, 16]).map((x, index) => [['levite', 'leviteb', 'levite'][index], x, -1.1 - index % 2 * 0.3, 'linen'])); void basin; await arrive(10.4, '走到祭司和利未人中間');
  await tell(11, 13, { '撒督和亞比亞他': () => { priests.forEach(person => person.named(2.4)); king.named(2.2); }, '應當自潔': () => { play('splash'); splash(12.4, -0.6, 14, 1.2); }, '沒有抬這約櫃': () => { play('low'); priests.forEach(person => person.face('glum')); } });
  await tell(14, 14, { '於是祭司利未人自潔': () => { play('splash'); [...priests, ...levites].forEach(person => { person.face('bow'); sparkle(person, '#d0f0ff', 14); }); } }, { endHold: 0.6 }); await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.noon, place: 'salem' }, { mood: 'light', width: 150, path: 0.7, town: 30, trees: [[-7, -5.6, 'olive'], [16, -5.8, 'olive']] }); return arkBearers(7.6); }, { dark: 0.1 }); standBy(10.4);
  await tell(15, 15, { '就用槓，肩抬': () => { bg(road.go(13)); play('step'); }, '摩西所吩咐的': () => { const light = heaven(11.6, { rest: 0.4 }); light.pulse(2.6); play('harp'); } }, { endHold: 3 }); await close();
}

async function appointedToSing() {
  openGround({ ...SKY.dawn, place: 'salem' }, { mood: 'rest', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 6 }); const three = ['亞薩', '希幔', '以探'].map((name, index) => cast(name, 9 + index * 1.7, { z: -0.8, face: 'down' })), choir = singers(10.6, { count: P2() ? 5 : 10, z: -2.4 }), names = ['希幔', '亞薩', '以探', '撒迦利雅', '雅薛', '示米拉末', '耶歇', '烏尼', '以利押', '比拿雅', '瑪西雅', '瑪他提雅', '以利斐利戶', '彌克尼雅', '俄別‧以東', '耶利'], wall = nameWall(10.4, names, { tone: 'wood', bottom: P2() ? 5.8 : 4.5 }); await arrive(10.4, '走到歌唱的人面前');
  await tell(16, 18, { ...roll(17, 18, (name, index) => { wall.light(index); if (index < 3) three[[1, 0, 2][index]].named(2.2); }, names), '用琴瑟和鈸作樂': () => { choir.sing(0.6); play('harp'); }, '大聲歌頌': 'horn' });
  await tell(19, 24, { '敲銅鈸': () => { choir.crash(); }, '鼓瑟，調用女音': () => { choir.sing(0.8, 0.5); play('harp'); }, '調用第八': 'flute', '基拿尼雅是': () => { const master = cast('基拿尼雅', 7, { z: -0.6 }); master.appear(0.8); master.named(2.6); play('chime'); }, '約櫃前吹號': () => { play('horn'); later(0.8, () => play('horn')); choir.sing(1, 0.4); } }, { endHold: 3 }); await close();
}

async function intoTheCity() {
  davidsGate({ ...SKY.gold }, { centre: 16 }); setMood('light'); new Actor('windowhouse', P2() ? 7 : 6.4, -3.8, { scale: 1 }); const x = P2() ? 7.2 : 6.6, lady = new Actor('human:michal:side:sun', x, -3.5, { scale: 0.66, y: 4.72, sink: 0, shadow: false }), king = cast('大衛王', 1.4, { z: -0.7, garb: 'linen', speed: 0.9 }), ark = arkBearers(5), band = musicians(P2() ? 3 : 6, P2() ? -1 : -4, { speed: 0.9 }); dance([king], 0.34); dance(band, 0.16); await arrive(10.4, '跟著約櫃進大衛城'); bg(ark.go(14.4)); [king, ...band].forEach((person, index) => bg(walkTo(person, 11 - index * 1.15, person.p.z)));
  await tell(25, 27, { '歡歡喜喜地': () => { petals(9, 60); play('harp'); }, '七隻公牛': () => { bg(tally('公牛', 0, 7, '隻', 1.2)); play('chime'); }, '細麻布的以弗得': () => { king.named(2.4); sparkle(king, '#ffffff', 24); } });
  await tell(28, 28, { '歡呼吹角': () => { play('horn'); later(0.6, () => play('horn')); }, '敲鈸': 'cymbal', '大發響聲': () => { petals(11, 80); play('harp'); band.forEach(person => person.face('up')); } }, { endHold: 0.8 });
  await tell(29, 29, { '從窗戶裡觀看': () => { callOut(lady, '米甲', 2.8); play('breath'); }, '踴躍跳舞': () => { petals(king.p.x, 40); play('harp'); }, '輕視他': 'low' }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [placeForTheArk, carriedOnPoles, appointedToSing, intoTheCity];
