// 歷代志上第十章：基利波山，和雅比的勇士
import { Actor, P2, bg, fade, later, people, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { army, clash, retreat, torchFor, troopSize } from './battle.js';

async function gilboa() {
  openGround({ ...SKY.dusk, place: 'jezreel' }, { mood: 'war', trees: [[-7, -5.6, 'oak']], hill: 1.6 }); const men = army('israel', troopSize(5, 9), P2() ? 7 : 5, { spacing: 1.1, z: -1.2, speed: 3 }), foes = army('philistine', troopSize(3, 7), P2() ? 15 : 16, { spacing: 1.1, z: -1.4, faceLeft: true, speed: 2.4 }); await arrive(10.4, '走到基利波山下');
  await tell(1, 2, { '爭戰，以色列人': () => { clash(13, { width: 6, power: 0.16 }); play('drum'); }, '面前逃跑': () => { retreat(men, -22, { speed: 3.4 }); play('step'); }, '緊追掃羅': () => { foes.forEach(person => bg(walkTo(person, person.p.x - 6, person.p.z, true))); play('low'); } }, { endHold: 1 }); await close(1.2);
  await changeScene(() => { openGround({ ...SKY.ember, place: 'jezreel' }, { mood: 'silent', trees: [], grass: 200, hill: 1.6 }); [[8.6, -1.6], [12, -2.2]].forEach(([x, z]) => new Actor('bigshield', x, z, { scale: 0.5 })); new Actor('goldcrown', 10.4, -0.9, { scale: 0.32 }); }, { dark: 0.4 }); standBy(10.4); bg(tweenEnv({ ...SKY.night }, 24));
  await tell(3, 6, { '勢派甚大': 'wind', '甚懼怕': 'heart', '都一同死亡': () => { bg(fade(0.8, 2)); play('flute'); later(3.6, () => bg(fade(0, 2))); } }, { hold: 1.2, endHold: 2.4 });
  await tell(7, 7, { '也就棄城逃跑': 'step', '便來住在其中': 'low' }, { endHold: 2.4 }); await close(1.4);
}

async function menOfJabesh() {
  openGround({ ...SKY.storm, place: 'philistia' }, { mood: 'grief', trees: [[-7, -5.6, 'palm'], [25, -5.8, 'palm']], town: 8 }); await arrive(10.4, '走到非利士的城外');
  await tell(8, 10, { '次日': 'wind', '報信與他們的偶像': 'low', '大袞廟中': () => { bg(fade(0.7, 1.6)); play('low'); } }, { hold: 1, endHold: 1.4 }); await close(1);
  const road = await changeScene(() => { openGround({ ...SKY.night, place: 'gilead', stars: 0.6 }, { mood: 'night', width: 150, path: 0.7, trees: [[-7, -5.6, 'oak'], [10, -5.8, 'oak'], [26, -5.6, 'oak']] }); const men = people([['soldier', 9.4, -0.9, 'ash'], ['father', 8.2, -1.3, 'clay'], ['youth', 7, -0.8, 'moss'], ['soldier', 5.8, -1.4, 'teal']], { sp: 0.7 }); men.forEach(person => torchFor(person)); return men; }, { dark: 0.1 }); standBy(10.4); road.forEach(person => bg(walkTo(person, person.p.x + 7, person.p.z)));
  await tell(11, 11, { '聽見非利士人': 'breath' }, { endHold: 0.4 });
  await tell(12, 12, { '起身前去': () => { play('step'); bg(tweenEnv({ ...SKY.dawn }, 9)); }, '葬在雅比的橡樹下': 'flute', '就禁食七日': () => { bg(tally('禁食', 0, 7, '日', 2.4)); road.forEach(person => person.face('bow')); play('harp'); } }, { endHold: 1.4 }); await close(1);
  const oak = await changeScene(() => { openGround({ ...SKY.gold, place: 'gilead' }, { mood: 'still', trees: [[-8, -5.6, 'oak'], [26, -5.6, 'oak']] }); new Actor('veg:oak:2', 12, -3.4, { scale: 1.5 }); new Actor('cairn', 12, -1.8, { scale: 0.7 }); return cast('大衛', 8.6, { z: -1 }); }, { dark: 0.1 }); standBy(10.4);
  await tell(13, 14, { '干犯耶和華': 'low', '求問交鬼的婦人': 'wind', '把國歸於': () => { oak.named(3); oak.face('up'); const light = heaven(8.6, { rest: 0.5 }); light.pulse(3); play('light'); play('harp'); setMood('light'); } }, { endHold: 3.6 }); await close(1.6);
}

export const SCENES = [gilboa, menOfJabesh];
