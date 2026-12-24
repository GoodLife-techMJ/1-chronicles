// 歷代志上第八章：便雅憫的族長，和掃羅的家
import { Actor, P2, bg, later, people, play, setMood, tally, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, setOut, tell, walkAndListen } from './narrate.js';
import { callOut, cast } from './actors.js';
import { cityGate } from './town.js';
import { openGround } from './kingdom.js';
import { shoot } from './elah.js';
import { lineage, nameStones, nameWall, roll, standard } from './names.js';

async function headsOfBenjamin() {
  openGround({ ...SKY.harvest, place: 'salem' }, { mood: 'land', width: 260, path: 0.8, grass: 800, trees: [[-7, -5.6, 'olive'], [24, -5.8, 'olive'], [52, -5.8, 'oak'], [80, -5.6, 'olive'], [108, -5.8, 'olive']], town: 100 }); const plain = (a, b) => lineage(a, b).filter(({ name }) => name !== '便雅憫'), groups = [[1, 7, 6], [8, 13, 38], [14, 18, 66], [19, 28, 94]].map(([a, b, x]) => ({ a, b, x, list: plain(a, b), signs: nameStones(plain(a, b), x) })), flag = standard('便雅憫', 4, -2.6), elders = people([['judge', 44, -0.7, 'wool'], ['father', 72, -0.8, 'plum'], ['judge', 101, -0.7, 'clay']]); void elders; await setOut(-3.6);
  const stop = (index, label, extra = {}) => { const { a, b, x, list, signs } = groups[index]; return [x + 3, label, a, b, { ...roll(a, b, (name, order) => signs.light(order), list), ...extra }]; };
  await walkAndListen([stop(0, '走到便雅憫的兒子那裡', { '便雅憫的長子': () => flag.shine(), '被擄到瑪拿轄': 'low' }), stop(1, '往前走', { '在摩押地生了兒子': 'wind', '建立阿挪': 'thud', '驅逐迦特人': 'drum' }), stop(2, '再往前走'), stop(3, '走到看得見耶路撒冷的地方', { '都是著名的族長': () => { play('horn'); bg(tweenEnv({ ...SKY.gold }, 4)); } })]); await close();
}

async function atGibeon() {
  cityGate({ ...SKY.gold, place: 'mizpah' }, { centre: 15.6, elders: 0, extras: false }); setMood('city'); const pair = people([['judge', 9, -1, 'wool'], ['mother', 10.4, -1.1, 'teal']]), list = lineage(29, 32).filter(({ name }) => !['耶利', '瑪迦'].includes(name)), wall = nameWall(10.4, list, { tone: 'wood', top: P2() ? 9.4 : 6.5, bottom: P2() ? 6.6 : 5.2 }); await arrive(10.4, '走到基遍的城門前');
  await tell(29, 32, { ...roll(29, 32, (name, index) => wall.light(index), list), '基遍的父親耶利': () => { callOut(pair[0], '耶利', 2.4); play('chime'); }, '名叫瑪迦': () => { callOut(pair[1], '瑪迦', 2.4); }, '在耶路撒冷對面居住': 'harp' }, { endHold: 2.2 }); await close();
}

async function houseOfSaul() {
  openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'hold', trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']], town: 20 }); const king = cast('掃羅王', 8.4, { z: -1 }), prince = cast('約拿單', 9.8, { z: -1.2 }), list = lineage(33, 40).filter(({ name }) => !['便雅憫'].includes(name)), wall = nameWall(10.4, list, { tone: 'stone', bottom: P2() ? 5 : 4.2 }), target = new Actor('stubble', 17.4, -1.4, { scale: 0.7 }); void target; await arrive(10.4, '走到掃羅的家');
  await tell(33, 40, { ...roll(33, 40, (name, index) => wall.light(index), list), '基士生掃羅': () => { king.named(2.6); play('horn'); }, '掃羅生約拿單': () => { prince.named(2.6); play('harp'); }, '是弓箭手': () => { [0, 1, 2].forEach(index => later(index * 0.6, () => { play('wind'); shoot(10.4, 2, 17.4, -1, { seconds: 0.8, high: 1.8 }); })); }, '共一百五十名': () => { bg(tally('', 0, 150, '名', 1.4)); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [headsOfBenjamin, atGibeon, houseOfSaul];
