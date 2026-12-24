// 歷代志上第二十章：亞捫王的金冠冕，迦特的偉人
import { Actor, P2, bg, dustUp, fly, glint, later, people, play, setMood, tally, tween, tweenEnv, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, recast } from './actors.js';
import { openGround } from './kingdom.js';
import { goliathAt } from './elah.js';
import { advance, army, quake, troopSize } from './battle.js';

async function theCrown() {
  openGround({ ...SKY.dust, place: 'moabhighland' }, { mood: 'war', width: 130, trees: [] }); [14.4, 19].forEach(x => new Actor('gatetower', x, -4.6, { scale: 0.62 })); const joab = cast('約押', 9.4, { z: -0.9 }), men = army('israel', troopSize(4, 7), P2() ? 4.4 : 1.6, { spacing: 1.1, z: -1.5 }); await arrive(10.4, '走到拉巴的城外');
  await tell(1, 1, { '列王出戰的時候': 'horn', '圍攻拉巴': () => { joab.named(2.4); play('drum'); }, '仍住在耶路撒冷': 'low', '將城傾覆': () => { advance(men, 2.4, { speed: 1 }); quake(0.2, 2); play('rumble'); dustUp(16, 6, 40); } }, { endHold: 0.6 }); await close(0.9);
  const camp = await changeScene(() => { openGround({ ...SKY.ember, place: 'moabhighland' }, { mood: 'hold', trees: [] }); [4, 17.4].forEach((x, index) => new Actor('tent:' + (1 + index), x, -3.6, { scale: 0.9 })); const king = cast('大衛', 11.2, { z: -1, garb: 'armour', face: 'down' }), men = people([['soldier', 8.8, -1.3, 'iron'], ['soldier', 13.6, -1.3, 'moss']]); return { king, men, crown: new Actor('goldcrown', 12.6, -0.7, { scale: 0.62, y: 0.9, sink: 0, shadow: false }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(2, 2, { '所戴的金冠冕': () => { glimpse('goldcrown', 10.4, pictureHeight() + 0.2, { size: 2, seconds: 6 }); glint(12.6, 1.5, -0.6, '#ffe890', 26); play('chime'); }, '一他連得': () => bg(tally('重', 0, 34, '公斤左右', 1.4)), '嵌著寶石': () => { ['#ff7080', '#70b0ff', '#80f0a0'].forEach((colour, index) => later(index * 0.4, () => { glint(12.6, 1.5, -0.6, colour, 14); play('pop'); })); }, '戴在大衛頭上': () => { bg(fly(camp.crown, () => [camp.king.p.x, 2.2, camp.king.p.z + 0.05], 1.2, 1.4).then(() => { camp.crown.remove(); recast(camp.king, '大衛王'); camp.king.face('down'); play('horn'); })); }, '奪了許多財物': 'low' }, { endHold: 0.6 }); await close(0.9);
  // 城裡的人受的苦不畫出來：只看見傍晚的路，軍隊低著頭走回去
  const road = await changeScene(() => { openGround({ ...SKY.dusk, place: 'judea' }, { mood: 'grief', width: 130, path: 0.8, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']], town: 26 }); return people((P2() ? [6.4, 5, 3.6, 2.2] : [6.4, 5, 3.6, 2.2, 0.8, -0.6]).map((x, index) => [['soldier', 'soldier', 'officer', 'soldier', 'benaiah', 'soldier'][index], x, -1 - index % 2 * 0.4, ['iron', 'moss', 'ash', 'clay', 'armour', 'iron'][index]]), { sp: 0.42 }); }, { dark: 0.1 }); standBy(10.4); road.forEach(person => bg(walkTo(person, person.p.x + 14, person.p.z)));
  await tell(3, 3, { '拉出來': () => { play('low'); play('wind'); }, '亞捫各城': 'flute', '都回耶路撒冷去了': 'step' }, { endHold: 2.4 }); await close();
}

async function theGiants() {
  openGround({ ...SKY.storm, place: 'philistia' }, { mood: 'war', width: 130, trees: [] }); const men = army('israel', troopSize(3, 6), P2() ? 4.6 : 1.4, { spacing: 1.1, z: -1.6 }), heroes = [['比拿雅', '西比該', 'moss'], ['亞比篩', '伊勒哈難', 'clay'], ['約拿單', '約拿單', 'armour']].map(([role, label, garb], index) => cast(role, 7.4 - index * 1.4, { z: -0.8, label, garb, speed: 3 })); let foe = goliathAt(P2() ? 14.2 : 16.4, { z: -1.4 }); void men; await arrive(8.8, '走到以色列人的隊伍裡');
  const fall = (index, next) => () => { const hero = heroes[index], home2 = hero.p.x, one = foe; hero.named(2.4); play('horn'); bg(walkTo(hero, P2() ? 11.6 : 13, -0.7).then(async () => { play('clang'); quake(0.18, 1); dustUp(one.p.x, 5, 40); play('thud'); await tween(1.2, t => { one.body.mesh.scale.y = Math.max(0.01, 1 - t); one.body.p.y = 0.75; }); one.body.mesh.visible = false; bg(walkTo(hero, home2, -0.8, true)); if (next) { await wait(1); foe = goliathAt(P2() ? 14.2 : 16.4, { z: -1.4 }); play('rumble'); } })); };
  await tell(4, 5, { '在基色與非利士人': 'drum', '西比該殺了': fall(0, true), '伊勒哈難殺了': fall(1, true), '粗如織布的機軸': 'low' });
  await tell(6, 8, { '身量高大的人': () => { play('rumble'); quake(0.12, 1); }, '二十四個指頭': () => { bg(tally('共有', 0, 24, '個指頭', 1.4)); play('drum'); }, '罵陣': () => { foe.shout?.(0.8); play('roar'); }, '約拿單就殺了他': fall(2, false), '這三個人': () => { bg(tweenEnv({ ...SKY.gold }, 4)); setMood('hold'); play('harp'); } }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [theCrown, theGiants];
