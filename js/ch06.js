// 歷代志上第六章：利未的子孫，和在會幕前歌唱的人
import { Actor, P2, S, bg, fire, glow, people, play, setMood, tally, title, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, cast, heaven } from './actors.js';
import { mapOfCanaan } from './landmap.js';
import { openGround } from './kingdom.js';
import { arkTent } from './citadel.js';
import { goldenHall, templeCourt } from './temple.js';
import { lineage, nameTree, nameWall, roll } from './names.js';
import { singers } from './choir.js';
import { smokeColumn } from './battle.js';

async function priestsInOrder() {
  goldenHall({ centre: 10.4, furnished: true, door: 'shut' }); setMood('still'); const list = lineage(1, 15).filter(({ name }) => name !== '猶大'), wall = nameWall(10.4, list, { tone: 'gold', bottom: P2() ? 5.4 : 4.2 }), first = people([['priest', 8.4, -1, 'linen']])[0], light = heaven(10.4, { rest: 0.2 }); await arrive(8.4, '走進聖所');
  await tell(1, 14, { ...roll(1, 14, (name, index) => wall.light(index), list.filter(({ verse }) => verse < 15)), '暗蘭的兒子是亞倫': () => { callOut(first, '亞倫', 2.6); light.pulse(2.2); play('harp'); }, '供祭司的職分': 'chime' }, { endHold: 0.8 });
  await tell(15, 15, { '擄掠猶大': () => { bg(tweenEnv({ hemiI: 0.42, keyI: 0.36 }, 4)); setMood('grief'); play('low'); }, '也被擄去': () => { first.face('glum'); play('flute'); } }, { endHold: 2.6 }); await close();
}

async function downToSamuel() {
  openGround({ ...SKY.dusk, place: 'ephraimhills' }, { mood: 'land', trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']] }); const list = lineage(16, 30), tree = nameTree(11.6, list, { tree: 'tree:olive:5' }), seer = cast('撒母耳', 7.6, { z: -1 }), lamp = new Actor('lampstool', 6.4, -1.3, { scale: 0.8 }); void lamp; glow(6.4, 2.6, -1, () => 1, { c: '#ffbe70', dist: 10, k: 14 }); await arrive(10.4, '走到以法蓮山地的大樹下');
  await tell(16, 30, { ...roll(16, 30, (name, index) => tree.light(index), list), '以利加拿的兒子是撒母耳': () => { seer.named(3); seer.face('up'); play('harp'); const light = heaven(7.6, { rest: 0.4 }); light.pulse(2.8); } }, { endHold: 2.6 }); await close();
}

async function threeChoirs() {
  // 希幔在中間，亞薩在右邊，以探在左邊；他們的家譜一路數回利未
  const tent = arkTent({ ...SKY.gold }, { mood: 'rest' }); void tent; const chief = cast('希幔', 10.4, { z: -0.9, face: 'down' }), right = cast('亞薩', P2() ? 13 : 14.2, { z: -1, face: 'down' }), left = cast('以探', P2() ? 7.8 : 6.6, { z: -1, face: 'down' }), choir = singers(10.4, { count: P2() ? 5 : 9, z: -2.4, spacing: P2() ? 1.7 : 1.6 }); await arrive(10.4, '走到會幕前歌唱的人那裡');
  await tell(31, 32, { '管理歌唱的事': () => { choir.sing(1); play('cymbal'); }, '當歌唱的差': 'harp', '按著班次供職': 'chime' }, { endHold: 0.8 });
  const list = lineage(33, 47), wall = nameWall(10.4, list, { tone: 'wood', bottom: P2() ? 5.4 : 4.3 });
  await tell(33, 48, { ...roll(33, 47, (name, index) => wall.light(index), list), '有歌唱的希幔': () => { chief.named(2.8); choir.sing(0.5, 0.6); }, '在希幔右邊供職': () => { right.named(2.6); play('harp'); }, '左邊供職的有以探': () => { left.named(2.6); play('cymbal'); }, '的一切事': () => { choir.sing(1); choir.crash(); } }, { endHold: 3 }); await close();
}

async function onTheAltar() {
  templeCourt(SKY.morning, { stage: 4, centre: 15, pillars: true, mood: 'still' }); const altar = new Actor('bronzealtar', 10.6, -2.2, { scale: 0.62 }), flame = fire(10.6, -2, 2.4, 0.7, 1); void altar; void flame; smokeColumn(10.6, -2.4, { y: 4, strength: 1, colour: '#d8d0c8' }); const priests = people([['priest', 8, -1, 'linen'], ['priestb', 13, -1.1, 'linen']]), list = lineage(50, 53), wall = nameWall(10.4, list, { tone: 'gold', bottom: P2() ? 6.4 : 4.9, top: P2() ? 9 : 6.4 }); priests.forEach(person => person.face('up')); await arrive(10.4, '走到燔祭壇前');
  await tell(49, 53, { ...roll(50, 53, (name, index) => wall.light(index), list), '在燔祭壇和香壇上': 'fire', '為以色列人贖罪': () => { const light = heaven(10.6, { rest: 0.4 }); light.pulse(2.8); play('light'); priests.forEach(person => person.face('pray')); } }, { endHold: 2.4 }); await close();
}

async function citiesAndPastures() {
  const map = mapOfCanaan([[35.4, 32.2]], { names: {}, reach: P2() ? 13 : 23, sky: { ...SKY.morning }, mood: 'land', lift: 0.6 }), place = { 希伯崙: [35.1, 31.53], 立拿: [34.87, 31.6], 底璧: [34.97, 31.42], '伯‧示麥': [34.98, 31.75], 亞拿突: [35.27, 31.82], 示劍: [35.28, 32.21], 基色: [34.92, 31.86], '伯‧和崙': [35.09, 31.88], 亞雅崙: [35.02, 31.84], 哥蘭: [35.75, 32.85], 亞斯他錄: [36.0, 32.8], 基低斯: [35.53, 33.11], 他泊: [35.39, 32.69], 比悉: [35.85, 31.6], 拉末: [36.0, 32.55], 瑪哈念: [35.7, 32.2], 希實本: [35.81, 31.8], 雅謝: [35.72, 32.0] }; await title(S.part); play('chime');
  const point = (key, name = key, colour = '#ffe2a0') => () => { const [lon, lat] = place[key]; map.flash(name, lon, lat, 7); map.shine([[lon, lat]], colour, false); play('pop'); };
  await tell(54, 65, { '先拈鬮得地': 'chime', '得了希伯崙': point('希伯崙'), '又得了立拿': point('立拿'), '底璧與其郊野': point('底璧'), '伯‧示麥': point('伯‧示麥'), '亞拿突與其郊野': point('亞拿突'), '共十三座': () => { bg(tally('城', 0, 13, '座', 1.4)); }, '給了利未人': 'harp' });
  await tell(66, 81, { '逃城示劍': point('示劍'), '又得了基色': point('基色'), '伯‧和崙': point('伯‧和崙'), '亞雅崙與其郊野': point('亞雅崙'), '巴珊的哥蘭': point('哥蘭'), '亞斯他錄與其郊野': point('亞斯他錄'), '加利利的基低斯': point('基低斯'), '他泊與其郊野': point('他泊'), '曠野的比悉': point('比悉'), '基列的拉末': point('拉末'), '瑪哈念與其郊野': point('瑪哈念'), '希實本與其郊野': point('希實本'), '雅謝與其郊野': point('雅謝') }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [priestsInOrder, downToSamuel, threeChoirs, onTheAltar, citiesAndPastures];
