// 歷代志上第十二章：天天有人來幫助大衛
import { Actor, Beast, P2, bg, later, people, play, splash, tally, tweenEnv, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { village } from './town.js';
import { cheer, crowdOf, openGround } from './kingdom.js';
import { shoot } from './elah.js';
import { riverside } from './citadel.js';
import { nameWall, roll, standard } from './names.js';

async function ziklag() {
  village({ ...SKY.dust, place: 'negev' }, { mood: 'hold', centre: 14 }); const chief = cast('大衛', 11, { z: -1, garb: 'ochre' }), archers = people((P2() ? [8.6, 7.4, 6.2] : [8.6, 7.4, 6.2, 5, 3.8]).map((x, index) => [['soldier', 'youth', 'benaiah', 'soldier', 'abishai'][index], x, -1 - index % 2 * 0.4, ['moss', 'clay', 'ash', 'plum', 'teal'][index]])), names = ['亞希以謝', '約阿施', '耶薛', '毘力', '比拉迦', '耶戶', '以實買雅', '耶利米', '雅哈悉', '約哈難', '約撒拔', '伊利烏賽', '耶利摩', '比亞利雅', '示瑪利雅', '示法提雅', '以利加拿', '耶西亞', '亞薩列', '約以謝', '雅朔班', '猶拉', '西巴第雅'], wall = nameWall(10.4, names, { tone: 'wood', bottom: P2() ? 5.2 : 4.3 }); archers.forEach((person, index) => holding(person, index % 2 ? 'sling' : 'bow', { dx: 0.42, dy: 0.2, scale: 0.54 })); await arrive(10.4, '走到洗革拉');
  await tell(1, 7, { ...roll(3, 7, (name, index) => wall.light(index), names), '有勇士到他那裡': () => { chief.named(2.6); play('horn'); }, '左右兩手': () => { [0, 1].forEach(index => later(index * 0.5, () => { play('wind'); shoot(9, 2, 18, -1, { seconds: 0.8, high: 2 }); })); } }, { endHold: 2.4 }); await close();
}

async function likeGazelles() {
  openGround({ ...SKY.morning, place: 'jordanbank' }, { mood: 'war', width: 130, trees: [[-7, -5.6, 'palm'], [26, -5.8, 'palm']] }); const flag = standard('迦得', 15.6, -1.8), names = ['以薛', '俄巴底雅', '以利押', '彌施瑪拿', '第五耶利米', '亞太', '以利業', '約哈難', '以利薩巴', '第十耶利米', '末巴奈'], wall = nameWall(10.4, names.map(name => name.replace(/^第.(?=耶利米)/, '')), { tone: 'stone', bottom: P2() ? 5.6 : 4.8 }), men = people((P2() ? [7, 8.3, 9.6, 10.9] : [4.4, 5.8, 7.2, 8.6, 10, 11.4]).map((x, index) => [['gadite', 'soldier', 'gadite', 'soldier', 'gadite', 'benaiah'][index], x, -1 - index % 2 * 0.4, ['clay', 'armour', 'iron', 'ochre', 'moss', 'ash'][index]]), { sp: 5 }); men.forEach((person, index) => holding(person, index % 2 ? 'bigshield' : 'spear', { dx: 0.42, dy: 0.12, scale: index % 2 ? 0.5 : 0.8 })); await arrive(10.4, '走到迦得的勇士那裡');
  await tell(8, 13, { ...roll(9, 13, (name, index) => wall.light(index), names), '迦得支派中有人': () => flag.shine(), '好像獅子': () => { glimpse('beast:lion', 10.4, pictureHeight() + 1, { size: 2, seconds: 3 }); play('roar'); }, '快跑如同山上的鹿': 'wind' }, { endHold: 0.8 }); await close(0.9);
  const river = await changeScene(() => { riverside({ ...SKY.noon }, { mood: 'war', wide: 14, near: 1.4, place: 'jordanbank', reeds: 8 }); return people((P2() ? [3, 1.8, 0.6, -0.6] : [3, 1.6, 0.2, -1.2, -2.6]).map((x, index) => [['gadite', 'soldier', 'gadite', 'benaiah', 'gadite'][index], x, -1.6 - index % 2 * 0.5, ['clay', 'iron', 'moss', 'ash', 'ochre'][index]]), { sp: 3.6 }); }, { dark: 0.1 }); standBy(10.4, { pitch: 16, up: [4.2, 3.4], lane: 1.3 });
  await tell(14, 15, { '至大的能抵': 'drum', '他們過河': () => { river.forEach((person, index) => later(index * 0.2, () => { bg(walkTo(person, person.p.x + 24, person.p.z)); })); play('bigsplash'); for (let i = 0; i < 16; i++) later(i * 0.24, () => splash(4 + i * 1.1, -1.8, 12, 1.4)); }, '東奔西逃': 'horn' }, { endHold: 2.4 }); await close();
}

async function weAreYours() {
  openGround({ ...SKY.gold, place: 'adullam' }, { mood: 'hold', trees: [[-7, -5.6, 'oak'], [26, -5.8, 'oak']] }); const chief = cast('大衛', 12, { z: -1, garb: 'ochre', flip: true }), head = cast('亞瑪撒', 9.4, { z: -1 }), men = people((P2() ? [8, 6.8] : [8, 6.8, 5.6, 4.4]).map((x, index) => [['soldier', 'father', 'soldier', 'youth'][index], x, -1.2 - index % 2 * 0.4, ['moss', 'clay', 'ash', 'plum'][index]])), light = heaven(9.4, { rest: 0.2 }); await arrive(10.4, '走到山寨前面');
  await tell(16, 17, { '到山寨大衛那裡': 'step', '和和平平地來': () => { chief.named(2.4); play('breath'); }, '察看責罰': 'low' }, { endHold: 0.6 });
  await tell(18, 18, { '感動那三十個': () => { head.named(3); light.pulse(3); play('light'); }, '我們是歸於你的': () => { head.face('bow'); men.forEach(person => person.face('bow')); play('harp'); }, '願你平平安安': 'chime', '收留他們': () => { [head, ...men].forEach(person => person.face('up')); play('horn'); } }, { endHold: 0.8 });
  const more = people([['soldier', -3, -0.9, 'teal'], ['soldier', -4.2, -1.2, 'clay'], ['officer', -5.4, -0.9, 'iron'], ['soldier', -6.6, -1.2, 'ochre'], ['father', -7.8, -0.9, 'moss']], { sp: 1.6 });
  await tell(19, 22, { '來投奔大衛': () => { more.slice(0, 2).forEach((person, index) => bg(walkTo(person, 6.4 - index * 1.1, person.p.z))); play('step'); }, '都來投奔他': () => { more.slice(2).forEach((person, index) => bg(walkTo(person, 4.2 - index * 1.1, person.p.z))); play('step'); }, '天天有人來幫助': () => { play('drum'); }, '以致成了大軍': () => { play('horn'); bg(tweenEnv({ ...SKY.dawn }, 4)); const second = heaven(12, { rest: 0.3 }); second.pulse(2.4); } }, { endHold: 2.8 }); await close();
}

async function allTheTribes() {
  // 各支派拿著自己的旗子，一個一個走到希伯崙
  openGround({ ...SKY.noon, place: 'hebron' }, { mood: 'light', width: 150, trees: [[-9, -5.8, 'olive'], [30, -5.8, 'olive']], town: 22 }); const order = [['猶大', 6800], ['西緬', 7100], ['利未', 4600], ['便雅憫', 3000], ['以法蓮', 20800], ['瑪拿西', 18000], ['以薩迦', 200], ['西布倫', 50000], ['拿弗他利', 37000], ['但', 28600], ['亞設', 40000], ['流便', 120000]], flags = order.map(([name], index) => standard(name, 34 + index * 2, -2 - index % 2 * 0.9, { scale: P2() ? 0.84 : 0.96 })), king = cast('大衛王', P2() ? 14.4 : 17.4, { z: -0.8, flip: true }), seats = flags.map((flag, index) => P2() ? 6.4 + index % 6 * 1.42 + (index > 5 ? 0.7 : 0) : 3.2 + index * 1.28), arrive1 = index => () => { const [, count] = order[index]; bg(flags[index].move(seats[index], 3)); later(2.4, () => flags[index].shine()); bg(tally('', 0, count, count === 200 ? '族長' : '人', 1.2)); play('drum'); play('step'); }; if (P2()) flags.forEach((flag, index) => { if (index > 5) flag.raise(1.9); }); await arrive(10.4, '走到希伯崙的大路旁');
  await tell(23, 30, { '來到希伯崙見大衛': () => { king.named(2.4); play('horn'); }, '猶大支派': arrive1(0), '西緬支派': arrive1(1), '利未支派': arrive1(2), '便雅憫支派': arrive1(3), '以法蓮支派': arrive1(4) });
  await tell(31, 37, { '瑪拿西半支派，冊': arrive1(5), '以薩迦支派': arrive1(6), '通達時務': 'chime', '西布倫支派': arrive1(7), '不生二心': 'heart', '拿弗他利支派': arrive1(8), '但支派': arrive1(9), '亞設支派': arrive1(10), '河東的流便支派': arrive1(11) }, { endHold: 2.8 }); flags.forEach((flag, index) => later(index * 0.1, () => flag.shine())); await wait(1.6); await close();
}

async function threeDaysOfJoy() {
  openGround({ ...SKY.gold, place: 'hebron' }, { mood: 'light', trees: [[-7, -5.6, 'olive'], [26, -5.8, 'olive']], town: 18 }); const king = cast('大衛王', 12.6, { z: -1.6, face: 'down' }), folk = crowdOf(P2() ? 5 : 9, P2() ? 5.6 : 2.6, { spacing: 1.3, z: -2 }), beasts = [['donkey', 30], ['camel', 32.6], ['donkey', 35.2], ['ox', 37.6]].map(([kind, x]) => new Beast(kind, x, -0.5, { flip: true, sp: 1.8 })), dishes = [['bread', 7.4], ['figcake', 8.8], ['raisincakes', 10.2], ['grapes', 11.6]].map(([name, x]) => new Actor(name, x, -0.9, { scale: 0.6 })); void dishes; await arrive(10.4, '走進希伯崙的筵席');
  await tell(38, 40, { '一心要立大衛作王': () => { king.named(2.6); play('horn'); }, '一同吃喝': () => { folk.forEach(person => person.face('down')); play('chime'); }, '用驢、駱駝、騾子、牛': () => { beasts.forEach((beast, index) => bg(beast.go(13 + index * 1.9))); play('step'); }, '甚是歡樂': () => { cheer(folk, 10.4, { flowers: 80 }); play('harp'); play('horn'); } }, { endHold: 3.6 }); await close(1.6);
}

export const SCENES = [ziklag, likeGazelles, weAreYours, allTheTribes, threeDaysOfJoy];
