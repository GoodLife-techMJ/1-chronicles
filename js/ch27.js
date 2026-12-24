// 歷代志上第二十七章：十二班按月輪流，和管理王產業的人
import { Actor, Beast, P, P2, R, bg, later, onUpdate, people, petals, play, tally, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { callOut, cast } from './actors.js';
import { wheatRows } from './land.js';
import { dot, lights } from './handy.js';
import { openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { plaque, standard, standards } from './names.js';

const MONTHS = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
async function monthByMonth() {
  // 一個月一面旗，天色和田地跟著走過一年
  openGround({ ...SKY.morning, place: 'ephrath' }, { mood: 'land', width: 130, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 20 }); const spots = MONTHS.map((_, index) => P2() ? 6.6 + index % 6 * 1.5 : 2.3 + index * 1.47), flags = MONTHS.map((month, index) => standard(month, spots[index], -1.9 - (P2() && index > 5 ? 1.6 : 0), { colour: ['#4c8c3c', '#6c9c3c', '#a8a03c', '#c8983c', '#c87c34', '#b85c34', '#8c3c34', '#7c4454', '#5c4c74', '#3c5484', '#34647c', '#3c7c5c'][index], scale: P2() ? 0.8 : 0.94, up: 0.8 + (P2() && index > 5 ? 1.8 : 0) })), leaders = ['雅朔班', '朵代', '比拿雅', '亞撒黑', '珊合', '以拉', '希利斯', '西比該', '亞比以謝', '瑪哈萊', '比拿雅', '黑玳'], wheat = Array.from({ length: P2() ? 7 : 13 }, (_, index) => new Actor('wheat:' + (1 + index % 2), (P2() ? 5.6 : 0.6) + index * 1.6, -3.9 - index % 2 * 0.5, { scale: 0.66, birth: 0.001 })), king = cast('大衛王', 7, { z: -0.6 }); void king; await arrive(10.4, '走到十二面旗子前面'); let rain = 0; onUpdate(dt => { for (let n = rain * 130 * dt; n > 0; n--) if (R() < n) P().emit({ x: 10.4 + (R() - 0.5) * 26, y: 8 + R() * 2, z: -5 + R() * 5, vy: -11, vx: -0.8, life: 1, size: 0.05, color: '#a8c8e8', bright: 0.9 }); });
  const season = [() => { bg(tweenEnv({ ...SKY.morning }, 2)); petals(10.4, 30); wheat.forEach((stand, index) => later(index * 0.1, () => bg(stand.birth(2)))); }, () => petals(10.4, 20), () => bg(tweenEnv({ ...SKY.noon }, 3)), null, () => bg(tweenEnv({ ...SKY.scorch }, 3)), null, () => { bg(tweenEnv({ ...SKY.harvest }, 3)); wheat.forEach((stand, index) => later(index * 0.08, () => { stand.remove(); new Actor('sheaf', stand.p.x, stand.p.z, { scale: 0.5 }); })); }, () => { rain = 0.5; }, () => { bg(tweenEnv({ ...SKY.storm }, 3)); rain = 1; play('wind'); }, null, () => { rain = 0.4; bg(tweenEnv({ ...SKY.mist }, 3)); }, () => { rain = 0; bg(tweenEnv({ ...SKY.dawn }, 3)); }];
  let shown = null; const watch = index => () => { flags[index].shine(); shown?.fade(0.4); shown = plaque(leaders[index], 10.4, P2() ? 9.2 : 6.3, -2.2, { tone: 'gold', unit: 0.052 }); bg(shown.show(0.4)); later(0.3, () => shown.shine()); season[index]?.(); play(index % 3 ? 'step' : 'drum'); };
  const marks = ['正月第一班', '二月的班長', '三月第三班', '四月第四班', '五月第五班', '六月第六班', '七月第七班', '八月第八班', '九月第九班', '十月第十班', '十一月第十一班', '十二月第十二班']; await tell(1, 8, { '每班是二萬四千人': () => { bg(tally('每班', 0, 24000, '人', 1.6)); play('horn'); }, ...Object.fromEntries(marks.slice(0, 5).map((mark, index) => [mark, watch(index)])) }); await tell(9, 15, Object.fromEntries(marks.slice(5).map((mark, index) => [mark, watch(index + 5)])), { endHold: 2.8 }); await close();
}

async function asTheStars() {
  openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'rest', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: null }); const tribes = ['流便', '西緬', '利未', '亞倫', '猶大', '以薩迦', '西布倫', '拿弗他利', '以法蓮', '瑪拿西', '基列', '便雅憫', '但'], group = standards(tribes, 10.4, { z: -1.8, spacing: P2() ? 1.36 : 1.34, scale: P2() ? 0.72 : 0.84, lift: 0.9 }), sky = lights(360), king = cast('大衛王', 10.4, { z: -0.5, face: 'up' }); await arrive(10.4, '走到各支派的旗子前面');
  const flag = index => () => { group.light(index); play(index % 2 ? 'chime' : 'drum'); };
  await tell(16, 22, { '管流便人': flag(0), '管西緬人': flag(1), '管利未人': flag(2), '管亞倫子孫': flag(3), '管猶大人': flag(4), '管以薩迦人': flag(5), '管西布倫人': flag(6), '管拿弗他利人': flag(7), '管以法蓮人': flag(8), '管瑪拿西半': flag(9), '管基列地': flag(10), '管便雅憫人': flag(11), '管但人': flag(12) });
  await tell(23, 24, { '沒有記其數目': () => { bg(tweenEnv({ ...SKY.night, stars: 1 }, 4)); play('breath'); }, '如天上的星': () => { king.named(2.4); play('star'); for (let i = 0; i < 300; i++) dot(sky, 10.4 + (R() - 0.5) * (P2() ? 12 : 26), 4.6 + R() * (P2() ? 8 : 5), -9 - R() * 3, { colour: ['#ffffff', '#ffe8b0', '#b8d8ff'][i % 3], size: 0.14 + R() * 0.16, delay: R() * 3.4 }); play('light'); }, '烈怒臨到': 'low', '沒有點完': () => { king.face('bow'); play('flute'); } }, { endHold: 3 }); await close();
}

async function theKingsLand() {
  // 沿著路走過倉庫、田、葡萄園、橄欖樹和一群一群的牲畜
  openGround({ ...SKY.gold, place: 'goodland' }, { mood: 'land', width: 190, path: 0.8, grass: 600, trees: [[-9, -5.8, 'olive']] }); new Actor('granary', 5.4, -3.8, { scale: 0.9 }); new Actor('granary', 9, -4.4, { scale: 0.8 }); wheatRows(13, 24, { z: -2.8, rows: 2, scale: 0.7 }); [28, 33.6, 39.2].forEach(x => new Actor('wallvine', x, -3.2, { scale: 0.86 })); new Actor('winepress', 36.4, -1.6, { scale: 0.7 }); [45, 50.4, 55.8].forEach((x, index) => new Actor(index === 1 ? 'mulberry:2' : 'tree:olive:' + (1 + index), x, -3.6, { scale: 0.86 })); new Actor('oilcruse', 47.6, -1.4, { scale: 0.7 }); [60, 62.4, 65, 67.2].forEach((x, index) => new Beast(index % 2 ? 'ox' : 'cowfat', x, -1.4 - index % 3 * 0.6, { flip: index % 2 === 0 })); [73, 76].forEach((x, index) => new Beast('camel', x, -1.6 - index * 0.5, { flip: index === 1 })); [79.4, 81.4].forEach(x => new Beast('donkey', x, -1.4)); [85, 86.6, 88, 89.6, 91.2].forEach((x, index) => new Beast(index % 2 ? 'sheepb' : 'sheep', x, -1.2 - index % 3 * 0.5, { flip: index % 2 === 0 }));
  const keepers = [[6.8, '約拿單', 'scribe', 'sky'], [18, '以斯利', 'reaper', 'ochre'], [31, '示每', 'father', 'moss'], [35, '撒巴底', 'youth', 'plum'], [48.8, '巴勒‧哈南', 'elder', 'wool'], [53, '約阿施', 'son', 'clay'], [58.8, '施提賚', 'father', 'teal'], [68.6, '沙法', 'youth', 'moss'], [74.6, '阿比勒', 'stranger', 'sun'], [82.8, '耶希底亞', 'son', 'ash'], [92.6, '雅悉', 'elder', 'clay']].map(([x, name, kind, garb]) => { const person = people([[kind, x, -0.9, garb]])[0]; person.face('down'); person.sign = () => { callOut(person, name, 2.6); play('chime'); }; return person; }), meet = index => () => keepers[index].sign(); await setOut(-3.6);
  await walkAndListen([
    [7, '走到倉庫旁邊', 25, 25, { '城邑村莊保障之倉庫': meet(0) }],
    [32.6, '走過田地和葡萄園', 26, 27, { '耕田種地': meet(1), '掌管葡萄園的': meet(2), '酒窖的是': meet(3) }],
    [54.4, '走過橄欖樹和桑樹', 28, 28, { '高原橄欖樹': meet(4), '掌管油庫': meet(5) }],
    [83.6, '走過牛群、駱駝和驢', 29, 30, { '牧放牛群': meet(6), '山谷牧養牛群': meet(7), '掌管駝群': meet(8), '掌管驢群': meet(9), '掌管羊群': 'flute' }],
    [92, '走到羊群那裡', 31, 31, { '這都是給大衛王': () => { keepers[10].sign(); play('harp'); } }],
  ]); await close(0.9);
  const hall = await changeScene(() => { cedarHall({ mood: 'rest' }); const king = cast('大衛王', 12.4, { z: -2.1, face: 'sit' }), men = [['書記', 5.4, '約拿單'], ['祭司', 6.8, '耶歇'], ['亞希多弗', 8.2, '亞希多弗'], ['戶篩', 9.6, '戶篩'], ['約押', 15, '約押']].slice(P2() ? 1 : 0).map(([role, x, label]) => cast(role, x, { z: -1.1, label, flip: x > 12 })); return { king, men: Object.fromEntries(men.map(person => [person.label, person])), list: men }; }, { dark: 0.1 }); standBy(10.4); const call = index => () => { hall.list[Math.max(0, index - (P2() ? 1 : 0))].named(2.2); play('chime'); };
  await tell(32, 34, { ...(P2() ? {} : { '大衛的叔叔約拿單': call(0) }), '耶歇作王眾子': call(1), '亞希多弗也作': call(2), '戶篩作王的陪伴': () => { call(3)(); play('heart'); }, '約押作王的元帥': call(4) }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [monthByMonth, asTheStars, theKingsLand];
