// 歷代志上第二十三章：數點利未人，每日早晚站立讚美
import { Actor, P2, bg, glint, later, people, play, tally, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { openGround } from './kingdom.js';
import { arkTent, cedarHall } from './citadel.js';
import { nameWall, roll, standard } from './names.js';
import { singers } from './choir.js';

async function thirtyEightThousand() {
  cedarHall({ mood: 'rest' }); const king = cast('年老的大衛', 12.4, { z: -2.1, face: 'sit', garb: 'azure' }), son = cast('所羅門', 10.8, { z: -1.4, face: 'down' }); await arrive(8.6, '走進大衛的宮');
  await tell(1, 1, { '年紀老邁': () => { king.named(2.4); play('flute'); }, '作以色列的王': () => { son.named(2.4); sparkle(son, '#ffe2a0', 26, 1.6); play('horn'); } }, { endHold: 0.6 }); await close(0.9);
  // 四樣工作，四隊利未人
  const teams = await changeScene(() => { openGround({ ...SKY.dawn, place: 'salem' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: P2() ? 5 : 3 }); const spots = P2() ? [6.8, 9.4, 12, 14.4] : [3.6, 8, 12.8, 17.2], kinds = [['levite', 'leviteb', 'linen', null], ['judge', 'scribe', 'plum', null], ['gatekeeper', 'gatekeeper', 'ochre', 'keyring'], ['singer', 'singerb', 'sky', 'lyre']]; return spots.map((x, index) => { const [a, b, garb, tool] = kinds[index], group = people((P2() ? [[a, x, -1.1, garb], [b, x + 0.6, -2, garb]] : [[a, x - 0.7, -1.1, garb], [b, x + 0.7, -1.5, garb], [a, x, -2.3, garb]])); group.forEach(person => { person.face('down'); if (tool) holding(person, tool, { dx: 0.36, dy: 0.3, scale: tool === 'lyre' ? 0.5 : 0.44 }); }); return { x, group }; }); }, { dark: 0.1 }); standBy(P2() ? 10.6 : 10.4); const show = (index, count, label) => () => { bg(tally(label, 0, count, '人', 1.4)); teams[index].group.forEach(person => { person.face('up'); sparkle(person, '#ffe2a0', 12, 1.4); later(2.4, () => person.face('down')); }); play('chime'); };
  await tell(2, 6, { '共有三萬八千': () => { bg(tally('共有', 0, 38000, '人', 1.6)); play('drum'); }, '二萬四千人管理': show(0, 24000, '管理殿的事'), '六千人作官長': show(1, 6000, '官長和士師'), '有四千人作守門的': show(2, 4000, '守門的'), '又有四千人用': () => { show(3, 4000, '頌讚的')(); play('harp'); }, '分了班次': 'horn' }, { endHold: 2.8 }); await close();
}

async function threeClans() {
  openGround({ ...SKY.gold, place: 'salem' }, { mood: 'rest', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 20 }); const names = ['革順', '拉但', '示每', '耶歇', '細坦', '約珥', '示羅密', '哈薛', '哈蘭', '雅哈', '細拿', '耶烏施', '比利亞', '細撒', '哥轄', '暗蘭', '以斯哈', '希伯倫', '烏薛', '亞倫', '摩西', '革舜', '以利以謝', '細布業', '利哈比雅', '耶利雅', '亞瑪利亞', '雅哈悉', '耶加面', '米迦', '耶西雅', '米拉利', '抹利', '母示', '以利亞撒', '基士', '末力', '以得', '耶利摩'], wall = nameWall(10.4, names, { tone: 'linen', bottom: P2() ? 4.6 : 4 }), clans = [['革順', '#6c8c3c'], ['哥轄', '#a8783c'], ['米拉利', '#34647c']].map(([name, colour], index) => standard(name, (P2() ? 7 : 4.8) + index * (P2() ? 3.2 : 5.6), -1.8, { colour, scale: 0.86 })), men = people(clans.map((flag, index) => [['levite', 'leviteb', 'levite'][index], flag.x + 0.9, -1.2, 'linen'])); men.forEach(person => person.face('down')); await arrive(10.4, '走到三族的旗子前面');
  const lit = roll(7, 24, (name, index) => { wall.light(index); if (name === '革順') clans[0].shine(); if (name === '哥轄') clans[1].shine(); if (name === '米拉利') clans[2].shine(); }, names);
  await tell(7, 12, lit); await tell(13, 17, { ...lit, '別至聖的物': () => { glimpse('goldaltar', P2() ? 12.4 : 14, pictureHeight() - 0.6, { size: 1.5, seconds: 4 }); play('harp'); }, '神人摩西': 'chime' }); await tell(18, 24, { ...lit, '辦耶和華殿的事務': 'horn' }, { endHold: 2.8 }); await close();
}

async function morningAndEvening() {
  arkTent({ ark: 14, mood: 'rest', light: 1 }); const king = cast('年老的大衛', 9.4, { z: -1, garb: 'azure' }), levites = people([['levite', 11.4, -1.4, 'linen'], ['leviteb', 16.4, -1.4, 'linen']]); await arrive(10.4, '走進約櫃的帳幕');
  await tell(25, 27, { '使他的百姓平安': () => { king.named(2.4); play('harp'); }, '不必再抬帳幕': () => { levites.forEach(person => person.face('up')); play('chime'); const light = heaven(14, { rest: 0.4 }); light.pulse(2.2); } }, { endHold: 0.6 }); await close(0.9);
  const court = await changeScene(() => { openGround({ ...SKY.dawn, place: 'salem' }, { mood: 'light', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: P2() ? 16 : 20 }); new Actor('goldtable', P2() ? 6.6 : 4.4, -2.4, { scale: 0.6 }); new Actor('measures', P2() ? 14.8 : 17.4, -1.6, { scale: 0.8 }); return singers(10.6, { count: P2() ? 5 : 8, z: -1.6 }); }, { dark: 0.1 }); standBy(10.4);
  await tell(28, 30, { '潔淨一切聖物': () => { play('splash'); sparkle({ x: 10.6, y: 1, z: -1 }, '#d0f0ff', 24); }, '管理陳設餅': () => { glint(P2() ? 6.6 : 4.4, 1.6, -2.2, '#ffe890', 20); play('chime'); }, '升斗尺度': () => { glint(P2() ? 14.8 : 17.4, 1.2, -1.4, '#ffe890', 16); play('clang'); }, '每日早晚': () => { court.sing(0.8); bg(tweenEnv({ ...SKY.dusk }, 5).then(() => tweenEnv({ ...SKY.dawn }, 6))); }, '稱謝讚美': () => { court.sing(1); play('harp'); } });
  await tell(31, 32, { '安息日、月朔': () => { play('horn'); court.crash(); }, '看守會幕和聖所': 'chime' }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [thirtyEightThousand, threeClans, morningAndEvening];
