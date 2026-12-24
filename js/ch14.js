// 歷代志上第十四章：桑樹梢上有腳步的聲音
import { Actor, P, P2, R, bg, dustUp, fire, later, people, play, setMood, splash, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { nameWall, roll } from './names.js';
import { advance, army, quake, retreat, troopSize } from './battle.js';

async function cedarAndMasons() {
  openGround({ ...SKY.morning, place: 'salem' }, { mood: 'city', town: 4, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']] }); const frame = [12.4, 14.4, 16.4].map(x => new Actor('cedarpillar', x, -3.4, { scale: 0.42, birth: 0.001 })), king = cast('大衛王', 9.8, { z: -1 }), envoy = cast('希蘭', 7.4, { z: -1.1 }), men = people([['mason', 13.4, -1.6, 'clay'], ['cutter', 15.4, -1.4, 'moss']]); men.forEach(person => person.face('smith')); new Actor('logs', 6, -0.9, { scale: 0.64 }); await arrive(10.4, '走到正在蓋的宮前');
  await tell(1, 2, { '將香柏木運到': () => { envoy.named(2.4); play('chime'); }, '建造宮殿': () => { frame.forEach((post, index) => later(index * 0.6, () => { bg(post.birth(1)); play('thud'); dustUp(post.p.x, 1.4, 14); })); }, '堅立他作以色列王': () => { king.named(2.4); king.face('up'); const light = heaven(9.8, { rest: 0.4 }); light.pulse(2.4); play('harp'); } }, { endHold: 0.8 }); await close(0.9);
  const names = ['沙母亞', '朔罷', '拿單', '所羅門', '益轄', '以利書亞', '以法列', '挪迦', '尼斐', '雅非亞', '以利沙瑪', '比利雅大', '以利法列'];
  const hall = await changeScene(() => { cedarHall({ mood: 'light' }); const king = cast('大衛王', 12.4, { z: -2.1, face: 'sit' }), kids = people(Array.from({ length: P2() ? 5 : 8 }, (_, index) => [['boy', 'son', 'girl', 'prince'][index % 4], (P2() ? 6.4 : 4.6) + index * 0.96, -0.9 - index % 2 * 0.4, ['teal', 'clay', 'moss', 'sun', 'sky'][index % 5], 0.66 + index % 3 * 0.05])); return { king, kids, wall: nameWall(10.4, names, { tone: 'gold', top: P2() ? 8.4 : 6, bottom: P2() ? 5.6 : 4.4 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(3, 7, { ...roll(4, 7, (name, index) => { hall.wall.light(index); hall.kids[index % hall.kids.length].face('up'); }, names), '又生兒女': 'flute' }, { endHold: 2.4 }); await close();
}

async function likeBreakingWater() {
  openGround({ ...SKY.dust, place: 'shephelah' }, { mood: 'war', width: 130 }); const foes = army('philistine', troopSize(5, 10), P2() ? 11 : 12, { faceLeft: true, spacing: 1, z: -1.5 }), king = cast('大衛王', 6.8, { z: -0.8, garb: 'armour' }), men = army('israel', troopSize(3, 6), P2() ? 3.6 : 0.6, { spacing: 1, z: -1.3 }), idols = [13, 15].map(x => new Actor('carvedimage', x, -0.4, { scale: 0.7 })); await arrive(10.4, '走到利乏音谷');
  await tell(8, 10, { '上來尋索大衛': 'drum', '布散在利乏音谷': () => { play('horn'); quake(0.12, 1.4); }, '大衛求問': () => { king.named(2.2); king.face('pray'); play('breath'); }, '你可以上去': () => { const light = heaven(6.8, { rest: 0.4 }); light.pulse(2.6); play('light'); king.face('side'); } });
  await tell(11, 12, { '在那裡殺敗他們': () => { bg(walkTo(king, 9)); advance(men, 6, { speed: 3 }); play('horn'); }, '如同水沖去一般': () => { play('bigsplash'); quake(0.24, 1.8); for (let i = 0; i < 12; i++) later(i * 0.1, () => splash(8 + i * 1.1, -1.2, 26, 2)); retreat(foes, 24); }, '用火焚燒': () => { idols.forEach(idol => { bg(tween(0.7, t => { idol.mesh.rotation.z = -t * 1.4; })); fire(idol.p.x, 0, 0.9, 0.7, 1); }); play('fire'); } }, { endHold: 2.4 }); await close();
}

async function stepsInTheTrees() {
  openGround({ ...SKY.night, place: 'shephelah', stars: 0.6 }, { mood: 'still', trees: [], grass: 420 }); const trees = [0.8, 4.6, 8, 11.4, 14.8, 18.4].map((x, index) => new Actor('mulberry:' + (1 + index % 3), x, -4.2 - index % 2 * 0.6, { scale: 0.86, sway: 0.03 })), king = cast('大衛王', 9.6, { z: -0.9, garb: 'armour' }), men = army('israel', troopSize(3, 6), P2() ? 6 : 3.4, { spacing: 1, z: -1.4 }), light = heaven(9.6, { rest: 0.2 }); await arrive(10.4, '走到桑林對面');
  // 腳步聲從這一棵樹梢走到那一棵樹梢
  const steps = gap => trees.forEach((tree, index) => later(index * gap, () => { play('step'); play('wind'); bg(tween(1, t => { tree.mesh.rotation.z = Math.sin(t * 18) * 0.05 * (1 - t); })); for (let i = 0; i < 10; i++) P().emit({ x: tree.p.x + (R() - 0.5) * 3, y: 4.6 + R() * 1.4, z: tree.p.z + 0.4, vx: 0.5, vy: -0.1, life: 2, size: 0.08, color: '#ffe8b0', bright: 1.7 }); }));
  await tell(13, 14, { '又布散': 'low', '不要一直地上去': () => { king.named(2.2); light.pulse(2.4); play('light'); }, '從桑林對面': 'breath' });
  await tell(15, 17, { '有腳步的聲音': () => { steps(0.55); later(3.4, () => steps(0.4)); }, '在你前頭去': () => { light.pulse(3); play('light'); }, '從基遍直到基色': () => { [king, ...men].forEach(person => { person.sp = 4; bg(walkTo(person, person.p.x + 22, person.p.z)); }); play('horn'); quake(0.16, 1.6); bg(tweenEnv({ ...SKY.dawn }, 3)); }, '傳揚到列國': () => { play('harp'); setMood('light'); } }, { endHold: 3.2 }); await close(1.6);
}

export const SCENES = [cedarAndMasons, likeBreakingWater, stepsInTheTrees];
