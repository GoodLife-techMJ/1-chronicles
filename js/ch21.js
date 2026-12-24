// 歷代志上第二十一章：數點百姓，阿珥楠的禾場
import { Actor, P, P2, R, bg, fire, glint, later, people, play, presence, setMood, tally, tween, tweenEnv } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven } from './actors.js';
import { threshingFloor } from './land.js';
import { mapOfCanaan } from './landmap.js';
import { lights } from './handy.js';
import { openGround } from './kingdom.js';
import { cedarHall, palaceRoof } from './citadel.js';
import { tossTo } from './choir.js';
import { quake, smokeColumn } from './battle.js';

async function numberThem() {
  cedarHall({ mood: 'hold' }); const king = cast('年老的大衛', 12.4, { z: -2.1, face: 'sit', garb: 'azure' }), joab = cast('約押', 9.6, { z: -0.9 }), chiefs = people([['officer', 8, -1.3, 'ash'], ['officer', 6.8, -0.9, 'moss']]); chiefs.forEach(person => person.face('side')); await arrive(10.4, '走進大衛的宮');
  await tell(1, 4, { '激動大衛': () => { bg(tweenEnv({ hemiI: 0.42, keyI: 0.4 }, 2.4)); play('wind'); play('low'); }, '去數點以色列人': () => { king.named(2.4); play('drum'); }, '加增百倍': () => { joab.named(2.4); play('breath'); }, '陷在罪裡呢': () => { joab.face('glum'); play('heart'); }, '勝過約押': () => { play('low'); bg(walkTo(joab, -2, -0.9)); } }, { endHold: 0.4 }); await close(0.9);
  // 全國的人一個一個被數過去，頭上亮起一顆小點
  const map = await changeScene(() => mapOfCanaan([[35.1, 32.2]], { names: { 別是巴: [34.8, 31.25], 但: [35.65, 33.25], 耶路撒冷: [35.23, 31.78] }, reach: P2() ? 13 : 23, sky: { ...SKY.dust }, mood: 'hold', lift: 0.5 }), { dark: 0.1 }); map.shine([[34.8, 31.25], [35.0, 31.6], [35.23, 31.78], [35.2, 32.2], [35.3, 32.7], [35.5, 33], [35.65, 33.25]], '#ffd070');
  await tell(5, 7, { '一百一十萬': () => { bg(tally('以色列', 0, 1100000, '人', 1.8)); play('drum'); }, '四十七萬': () => { bg(tally('猶大', 0, 470000, '人', 1.4)); play('drum'); }, '約押厭惡': 'low', '不喜悅': () => { bg(tweenEnv({ ...SKY.storm }, 2.4)); play('thunder'); setMood('grief'); } }, { endHold: 1.8 }); await close();
}

async function threeThings() {
  palaceRoof({ ...SKY.night }, { mood: 'grief', lamps: 60 }); const king = cast('年老的大衛', 11.4, { z: -1.1, face: 'pray', garb: 'azure' }), seer = cast('迦得', 1, { z: -0.8, speed: 1.8 }); await arrive(9.8, '走上王宮的平頂');
  await tell(8, 10, { '大有罪了': () => { king.named(2.4); king.face('bow'); weep(king, 6); play('heart'); }, '甚是愚昧': 'flute', '先見迦得': () => { seer.named(2.6); bg(walkTo(seer, 9.2, -0.8)); play('step'); const light = heaven(8.6, { rest: 0.3 }); light.pulse(1.8); }, '三樣災': 'drum' });
  await tell(11, 13, { '三年的饑荒': () => { const row = pictureRow(['wheat:1:dry', 'spear', 'bier'], 10.4, pictureHeight() + 0.4, { size: 2 }); row.show(); later(10, () => row.hide()); play('low'); }, '追殺三個月': 'drum', '三日的瘟疫': 'low', '想一想': 'breath', '我甚為難': () => { king.face('glum'); play('heart'); }, '落在耶和華的手裡': () => { king.face('pray'); const light = heaven(11.4, { rest: 0.6 }); light.pulse(2.4); play('harp'); } }, { endHold: 2.8 }); await close();
}

async function enough() {
  // 天地之間的光裡有一把刀，刀尖向下；說「住手吧」就停住
  const city = palaceRoof({ ...SKY.storm, hemiI: 0.62, keyI: 0.5 }, { mood: 'grief', lamps: 0 }), king = cast('年老的大衛', 9.4, { z: -1.1, garb: 'sack', face: 'up' }), elders = people((P2() ? [['elder', 11.4, -1.3, 'sack'], ['elder', 12.6, -1, 'sack']] : [['elder', 7.2, -1.4, 'sack'], ['elder', 5.8, -1, 'sack'], ['elder', 13.4, -1.4, 'sack'], ['elder', 14.8, -1, 'sack']])), lamps = lights(100), height = P2() ? 6.4 : 4.9, sword = new Actor('swordhand', P2() ? 11.4 : 13.4, -5, { y: height, scale: 1.05, sink: 0, shadow: false, edge: '#d0f0ff' }); city.lightUp(50, 0.2, lamps); sword.mesh.visible = false; sword.mesh.rotation.z = 0; const light = presence(P2() ? 11.4 : 13.4, -5.6, 1, 14); elders.forEach(person => person.face('glum')); await arrive(10.4, '走到大衛和長老中間');
  await tell(14, 15, { '死了七萬': () => { play('low'); bg(tween(5, t => { lamps.u.k.value = 1 - 0.75 * t; })); bg(tally('死了', 0, 70000, '人', 2)); weep(king, 8); }, '滅耶路撒冷': () => { play('rumble'); sword.mesh.visible = true; bg(light.to(1.1, 1.4)); }, '夠了': () => { play('light'); bg(light.to(1.9, 1)); bg(tweenEnv({ ...SKY.dawn, stars: 0.2 }, 5)); setMood('still'); }, '阿珥楠的禾場那裡': 'chime' });
  await tell(16, 17, { '站在天地間': () => { king.face('up'); play('breath'); glint(sword.p.x, height + 2, -4.8, '#e0f6ff', 30); }, '面伏於地': () => { [king, ...elders].forEach(person => person.face('bow')); play('low'); }, '不是我嗎': () => { king.named(2.4); king.face('pray'); play('heart'); }, '這群羊做了甚麼呢': () => { const row = pictureRow(['beast:sheep', 'beast:sheepb', 'beast:sheep'], P2() ? 8.6 : 7.6, pictureHeight() - (P2() ? 1 : 0), { size: P2() ? 1.1 : 1.4 }); row.show(); later(5, () => row.hide()); play('flute'); }, '不要攻擊你的民': () => { king.face('bow'); weep(king, 7); } }, { endHold: 3 }); await close();
}

async function fullPrice() {
  openGround({ ...SKY.harvest, place: 'salem' }, { mood: 'land', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: P2() ? 7 : 4 }); const floor = threshingFloor(14, -2.4, { oxen: 2 }), stacks = [[17.6, -3], [18.8, -2.6], [5.8, -2.8], [4.6, -3.2], [6.8, -3.4]].map(([x, z], index) => new Actor('sheaf', x, z, { scale: 1, flip: index % 2 === 0 })), farmer = cast('阿珥楠', 11.8, { z: -0.9 }), sons = people([['son', 13.2, -0.7, 'moss'], ['youth', 15.4, -0.8, 'sky'], ['boy', 16.6, -1, 'clay', 0.8], ['boy', 17.6, -0.8, 'sun', 0.7]], { sp: 3 }), king = cast('年老的大衛', 0, { z: -0.9, speed: 1.8, garb: 'azure' }); void floor; void stacks; await arrive(9, '走上阿珥楠的禾場');
  await tell(18, 21, { '築一座壇': () => { const light = heaven(14, { rest: 0.5, z: -5 }); light.pulse(2.4); play('light'); }, '大衛就照著': () => { bg(walkTo(king, 8.6, -0.9)); play('step'); }, '正打麥子': () => farmer.named(2.4), '都藏起來了': () => { sons.forEach((person, index) => bg(walkTo(person, 17 + index * 0.7, -3.5))); farmer.face('up'); play('breath'); }, '臉伏於地': () => { farmer.face('side', true); later(0.6, () => farmer.face('bow')); play('chime'); } });
  await tell(22, 23, { '必給你足價': () => { king.named(2.4); play('breath'); }, '這些我都送給你': () => { farmer.face('side', true); const row = pictureRow(['beast:ox', 'yoke', 'sheaf'], 10.4, pictureHeight() + 0.4, { size: 1.8 }); row.show(); later(4.6, () => row.hide()); play('harp'); } }, { endHold: 0.5 });
  await tell(24, 25, { '我必要用足價': () => { king.named(2.2); const pan = new Actor('silverscale', 10.2, -0.5, { scale: 0.8, birth: 0.001 }); bg(pan.birth(0.8)); play('clang'); }, '不用白得之物': () => { play('heart'); }, '六百舍客勒金子': () => { bg(tally('', 0, 600, '舍客勒金子', 1.8)); for (let i = 0; i < 6; i++) later(i * 0.24, () => { bg(tossTo('ingots', [king.p.x + 0.3, 1.4], [10.4, 1.2, -0.4], { seconds: 0.7, high: 1.4, scale: 0.4 })); play('clang'); }); farmer.face('bow'); } }, { endHold: 2.6 }); await close();
}

async function fireFromHeaven() {
  openGround({ ...SKY.storm, place: 'salem' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: P2() ? 5.4 : 3 }); const altar = new Actor('altar:1', 12.8, -1.9, { scale: 1.05, edge: '#ffe2a0' }), king = cast('年老的大衛', 9.8, { z: -1, face: 'pray', garb: 'azure' }), folk = [cast('阿珥楠', 15.4, { z: -1.2, flip: true, face: 'pray' }), ...people([['elder', 8.2, -1.4, 'sack'], ['elder', 7, -1, 'sack']])], tall = P2() ? 7.4 : 5.2, sword = new Actor('swordhand', P2() ? 14.4 : 16.4, -6, { y: tall - 1, scale: 0.9, sink: 0, shadow: false, edge: '#d0f0ff' }), glow2 = presence(sword.p.x, -6.4, 0.7, 10); void altar; bg(glow2.to(1, 0.4)); [new Actor('sticks', 11.4, -1, { scale: 0.6 }), new Actor('yoke', 14, -0.8, { scale: 0.6 })]; await arrive(8.8, '走到大衛築的壇前');
  await tell(26, 27, { '築了一座壇': 'chime', '求告耶和華': () => { king.named(2.2); play('breath'); }, '使火從天降': () => { play('thunder'); const beam = heaven(12.8, { rest: 1, width: 0.8 }); beam.pulse(3.6); for (let i = 0; i < 90; i++) later(i * 0.018, () => P().emit({ x: 12.8 + (R() - 0.5) * 0.9, y: 9 + R(), z: -1.7, vy: -9 - R() * 3, vx: 0, life: 0.9, size: 0.2, color: R() < 0.5 ? '#ffb040' : '#fff0b0', bright: 2 })); later(0.9, () => { fire(12.8, -1.7, 2.6, 1.4, 1); smokeColumn(12.8, -1.9, { y: 3.8, strength: 1, colour: '#e0d8d0' }); play('fire'); quake(0.16, 1.2); folk.forEach(person => person.face('bow')); }); bg(tweenEnv({ ...SKY.gold }, 4)); setMood('light'); }, '收刀入鞘': () => { play('clang'); bg(glow2.to(0, 2.4)); bg(tween(2.2, t => { sword.p.y = tall - 1 + t * 3.4; sword.mesh.scale.setScalar(1 - t * 0.7); }).then(() => { sword.mesh.visible = false; })); later(1.6, () => play('harp')); } });
  await tell(28, 30, { '就在那裡獻祭': () => { king.face('up'); play('harp'); }, '都在基遍的高處': () => glimpse('tabernacle', P2() ? 8.4 : 6.6, pictureHeight() + 0.2, { size: 1.8, seconds: 5 }), '不敢前去': 'low' }, { endHold: 3.4 }); await close(1.8);
}

export const SCENES = [numberThem, threeThings, enough, fullPrice, fireFromHeaven];
