// 歷代志上第十一章：大衛的城和大衛的勇士
import { Actor, Beast, P, P2, R, bg, fade, glint, later, onUpdate, people, play, setMood, splash, tally, tween } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding, recast, sparkle } from './actors.js';
import { anoint, cheer, crowdOf, openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { davidsGate } from './citadel.js';
import { nameStars, roll } from './names.js';
import { army, clash, retreat, troopSize } from './battle.js';

async function hebronCovenant() {
  openGround({ ...SKY.gold, place: 'hebron' }, { mood: 'light', trees: [[-7, -5.6, 'olive'], [26, -5.8, 'olive']], town: 18 }); const king = cast('大衛', 11, { z: -1.2, face: 'down' }), elder = people([['elder', 9.6, -1, 'wool']])[0], tribes = crowdOf(P2() ? 5 : 10, P2() ? 5.4 : 2, { spacing: P2() ? 1.7 : 1.4, z: -2.6, spread: 0.6 }); tribes.forEach(person => person.face('down')); await arrive(10.4, '走進希伯崙的眾人中間');
  await tell(1, 3, { '你的骨肉': 'heart', '你必牧養我的民': () => { glimpse('beast:sheep', 10.4, pictureHeight(), { size: 1.7, seconds: 4 }); play('harp'); }, '立約': () => { play('chime'); tribes.forEach(person => person.face('bow')); }, '就膏大衛': () => { king.face('bow'); anoint(elder, king, { seconds: 2.6 }); later(3.2, () => { recast(king, '大衛王'); king.face('down'); king.named(2.6); cheer(tribes, 10.6, { flowers: 60 }); play('horn'); }); } }, { endHold: 3.6 }); await close();
}

async function strongholdOfZion() {
  davidsGate({ ...SKY.noon }, { centre: 13 }); setMood('hold'); const king = cast('大衛王', 8.6, { z: -0.9, garb: 'armour' }), joab = cast('約押', 7.4, { z: -1.2, speed: 3.4 }), men = army('israel', troopSize(3, 5), P2() ? 4.6 : 2, { spacing: 1, z: -1.4 }); void men; await arrive(10.4, '走到耶布斯的城下');
  await tell(4, 6, { '你決不能進': 'low', '攻取錫安的保障': () => { king.named(2.4); play('horn'); }, '必作首領元帥': 'drum', '先上去': () => { joab.named(2.4); bg(walkTo(joab, 13, -2.6)); play('step'); } }, { endHold: 0.6 }); await close(0.9);
  const town = await changeScene(() => { openGround({ ...SKY.gold, place: 'salem' }, { mood: 'city', town: 8 }); [2, 13.8].forEach(x => new Actor('courtwall', x, -3.4, { y: 0.72, sink: 0, shadow: false })); const men = people([['mason', 7.6, -1.6, 'clay'], ['cutter', 13.6, -1.8, 'moss']]); men.forEach(person => person.face('smith')); return { men, king: cast('大衛王', 10.6, { z: -1 }), light: heaven(10.6, { rest: 0.3 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(7, 9, { '叫作大衛城': 'chime', '四圍建築城牆': () => { play('dig'); town.men.forEach(person => glint(person.p.x + 0.5, 1.8, -1.6, '#fff0c0', 12)); }, '日見強盛': () => { town.king.named(2.4); town.king.face('up'); town.light.pulse(3); play('light'); play('harp'); } }, { endHold: 2.8 }); await close();
}

async function waterPouredOut() {
  openGround({ ...SKY.harvest, place: 'bethlehem' }, { mood: 'war', trees: [[-7, -5.6, 'olive'], [26, -5.8, 'olive']], grass: 300 }); Array.from({ length: P2() ? 9 : 16 }, (_, index) => new Actor('sheaf', (P2() ? 6 : 2.6) + index * 1.05, -2.6 - index % 2 * 0.6, { scale: 0.62 })); const brave = [cast('雅朔班', 8.6, { z: -0.9, garb: 'armour' }), cast('以利亞撒', 11, { z: -1 })], foes = army('philistine', troopSize(3, 6), 15, { spacing: 1, z: -1, faceLeft: true }); brave.forEach(person => holding(person, 'spear', { dx: 0.44, dy: 0.12, scale: 0.84 })); await arrive(10.4, '走到長滿大麥的田');
  await tell(10, 14, { '雅朔班': () => { brave[0].named(2.4); play('drum'); }, '以利亞撒，他是': () => brave[1].named(2.4), '站在那田間': () => { play('clang'); clash(13.4, { width: 3, power: 0.12 }); }, '大獲全勝': () => { retreat(foes, 24); play('horn'); } }, { endHold: 0.8 }); await close(0.9);
  const cave = await changeScene(() => { insideTheCave({ mouth: 16.4, warm: 12.6, mood: 'hold' }); return { chief: cast('大衛', 10.8, { garb: 'ochre', z: -1.2, face: 'sit' }), three: people([['soldier', 7.4, -1.2, 'ash'], ['benaiah', 6.3, -0.8, 'clay'], ['abishai', 5.2, -1.3, 'moss']], { sp: 3 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(15, 17, { '進了亞杜蘭洞': 'step', '大衛渴想': () => { cave.chief.named(2.4); play('breath'); }, '井裡的水打來': () => { glimpse('wellmouth:open', 10.4, pictureHeight() - 0.4, { size: 2.2, seconds: 3.6 }); play('splash'); cave.three.forEach(person => bg(walkTo(person, 30, person.p.z))); } }, { endHold: 0.8 }); await close(0.9);
  const back = await changeScene(() => { insideTheCave({ mouth: 16.4, warm: 13.6, mood: 'still' }); return { chief: cast('大衛', 11, { garb: 'ochre', z: -1, face: 'down' }), three: people([['soldier', 8.4, -1.2, 'ash'], ['benaiah', 7.4, -0.8, 'clay'], ['abishai', 6.4, -1.3, 'moss']]), jar: new Actor('waterjug', 11.8, -0.6, { scale: 0.6 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(18, 19, { '從伯利恆城門旁的井裡': () => { back.three.forEach(person => person.face('bow')); play('step'); }, '將水奠在': () => { bg(tween(0.9, t => { back.jar.mesh.rotation.z = -1.5 * t; })); play('bigsplash'); for (let i = 0; i < 9; i++) later(0.3 + i * 0.12, () => splash(12.2 + i * 0.12, -0.4, 9, 0.8)); }, '冒死去打水': () => { play('heart'); const light = heaven(11.8, { rest: 0.4 }); light.pulse(2.4); }, '大衛不肯喝': () => { back.chief.face('pray'); play('harp'); } }, { endHold: 3 }); await close();
}

async function benaiah() {
  openGround({ ...SKY.mist, place: 'snowfield' }, { mood: 'hold', trees: [], grass: 0, flowers: 0 }); for (let i = 0; i < 9; i++) new Actor('snowbank:' + (1 + i % 4), -4 + i * 3.4, -3 - i % 3 * 0.7, { scale: 0.9 }); new Actor('pit', 13, -1.4, { scale: 0.8, shadow: false }); const hero = cast('比拿雅', 7.6, { z: -0.9 }), chief = cast('亞比篩', 6, { z: -1.3 }), lion = new Beast('lion', 13, -1.6, { flip: true }); lion.a.mesh.visible = false; holding(hero, 'staff', { dx: 0.46, dy: 0, scale: 0.66 }); onUpdate(dt => { if (R() < dt * 26) P().emit({ x: 10.4 + (R() - 0.5) * 24, y: 7 + R() * 2, z: -5 + R() * 7, vx: -0.3 + R() * 0.3, vy: -0.9 - R() * 0.4, life: 8, size: 0.07, color: '#ffffff', bright: 1.3, sw: 0.6 }); }); await arrive(10.4, '走到下雪的地方');
  await tell(20, 21, { '是這三個勇士的首領': () => { chief.named(2.6); play('drum'); }, '最尊貴的': 'chime' });
  await tell(22, 25, { '比拿雅行過大能的事': () => { hero.named(2.8); play('horn'); }, '下坑裡去殺': () => { bg(walkTo(hero, 11.6, -0.9)); lion.a.mesh.visible = true; play('roar'); later(1.4, () => { bg(fade(0.85, 0.5).then(() => { lion.a.mesh.visible = false; bg(fade(0, 1)); })); }); }, '身高五肘': () => { bg(tally('身高', 0, 5, '肘', 1.2)); }, '奪過槍來': 'clang', '作護衛長': () => { hero.face('down'); sparkle(hero, '#ffe2a0', 26, 1.5); play('horn'); } }, { endHold: 2.4 }); await close();
}

async function mightyMen() {
  openGround({ ...SKY.night, place: 'bethlehem', stars: 0.7 }, { mood: 'night', trees: [[-7, -5.6, 'olive'], [25, -5.8, 'olive']], town: 20 }); const king = cast('大衛王', 10.4, { z: -1, face: 'up' }), names = ['亞撒黑', '伊勒哈難', '沙瑪', '希利斯', '以拉', '亞比以謝', '西比該', '以來', '瑪哈萊', '希立', '以太', '比拿雅', '戶萊', '亞比，', '押斯瑪弗', '以利雅哈巴', '約拿單', '亞希暗', '以利法勒', '希弗', '亞希雅', '希斯羅', '拿萊', '約珥', '彌伯哈', '洗勒', '拿哈萊', '以帖人以拉', '迦立', '烏利亞', '撒拔', '亞第拿', '哈難', '約沙法', '烏西亞', '沙瑪、', '耶利', '耶疊', '約哈', '以利業', '耶利拜', '約沙未雅', '伊特瑪', '俄備得', '雅西業'], shown = names.map(name => name.replace(/[，、]/g, '').replace('以帖人', '')), sky = nameStars(10.4, shown, { per: P2() ? 10 : 15 }); await arrive(8.4, '走到大衛身邊，一起看星星');
  await tell(26, 47, roll(26, 47, (name, index) => { sky.light(index); if (index === 29) { king.face('glum'); play('flute'); later(3, () => king.face('up')); } }, names), { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [hebronCovenant, strongholdOfZion, waterPouredOut, benaiah, mightyMen];
