// 歷代志上第三章：大衛的兒子，和一代一代的王
import { Actor, P2, bg, people, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, cast } from './actors.js';
import { openGround } from './kingdom.js';
import { cedarPorch, palaceRoof, riverside } from './citadel.js';
import { lineage, nameStars, nameWall, roll } from './names.js';

async function hebron() {
  openGround({ ...SKY.morning, place: 'hebron' }, { mood: 'land', town: 18, trees: [[-7, -5.6, 'olive'], [25, -5.8, 'olive']] }); const king = cast('大衛王', 6.6, { z: -1 }), sons = ['暗嫩', '但以利', '押沙龍', '亞多尼雅', '示法提雅', '以特念'].map((name, index) => { const person = people([[['boy', 'son', 'prince', 'princeb', 'boy', 'son'][index], (P2() ? 8 : 8.4) + index * (P2() ? 1.2 : 1.5), -1.1 - index % 2 * 0.4, ['clay', 'moss', 'azure', 'plum', 'sky', 'ochre'][index], 0.92 - index * 0.05]])[0]; person.label = name; return person; }); await arrive(10.4, '走到大衛在希伯崙的家');
  await tell(1, 4, { ...Object.fromEntries(sons.map(person => [person.label, () => { callOut(person, person.label, 2.4); person.face('up'); play('pop'); }])), '大衛在希伯崙所生': () => { king.named(2.4); play('horn'); }, '七年零六個月': () => { bg(tally('在希伯崙', 0, 7, '年', 1.4)); }, '三十三年': () => { bg(tally('在耶路撒冷', 0, 33, '年', 1.6)); } }, { hold: 1, endHold: 2.6 }); await close();
}

async function jerusalem() {
  cedarPorch(SKY.gold, { mood: 'city', throne: 12.6 }); const king = cast('大衛王', 12.6, { z: -1.3, face: 'sit' }), children = people((P2() ? [6.6, 7.8, 9, 10.2] : [4.6, 5.8, 7, 8.2, 9.4, 15, 16.2]).map((x, index) => [['boy', 'son', 'girl', 'boy', 'son', 'boy', 'girl'][index], x, -1 - index % 2 * 0.4, ['sky', 'moss', 'rose', 'ochre', 'teal', 'clay', 'plum'][index], 0.72])), list = lineage(5, 9).filter(({ name }) => name !== '大衛'), wall = nameWall(10.4, list, { tone: 'gold', top: P2() ? 8 : 5.6, bottom: P2() ? 5 : 3.6 }); await arrive(10.4, '走進大衛在耶路撒冷的宮');
  await tell(5, 9, { ...roll(5, 9, (name, index) => { wall.light(index); if (index < children.length) children[index].face('up'); }, list), '所羅門': () => { king.named(2.4); play('harp'); }, '妹子他瑪': 'flute' }, { endHold: 2.6 }); await close();
}

async function kingAfterKing() {
  palaceRoof({ ...SKY.night, stars: 0.7 }, { mood: 'night', centre: 10.4 }); const list = lineage(10, 16), sky = nameStars(10.4, list, { bottom: P2() ? 4.6 : 3.7 }), old = cast('年老的大衛', 10.8, { z: -1, face: 'up' }), crown = new Actor('goldcrown', 10.8, -1.4, { y: 2.6, scale: 0.4, sink: 0, shadow: false }); crown.mesh.visible = false; await arrive(8.4, '走上大衛的平頂看星星');
  await tell(10, 14, { ...roll(10, 14, (name, index) => sky.light(index), list.filter(({ verse }) => verse < 15)), '所羅門的兒子是': () => { old.named(2.4); play('horn'); } }, { endHold: 0.6 }); const count = list.filter(({ verse }) => verse < 15).length;
  await tell(15, 16, { ...roll(15, 16, (name, index) => sky.light(count + index), list.filter(({ verse }) => verse > 14)), '四子是沙龍': 'low' }, { endHold: 3 }); await close();
}

async function carriedAwayAndBack() {
  riverside({ ...SKY.dusk }, { mood: 'grief', place: 'urland', wide: 4, near: 3.4, reeds: 10 }); const list = lineage(17, 24), wall = nameWall(10.4, list, { tone: 'wood', sway: 0.05, bottom: P2() ? 5 : 4 }), folk = people([['judge', 6.8, -0.8, 'dim'], ['mother', 8, -1.1, 'ash'], ['father', 14.4, -1, 'dim']]), hope = cast('所羅巴伯', 11.2, { z: -0.9, scale: 0.8 }); folk.forEach(person => person.face('glum')); hope.a.mesh.visible = false; await arrive(10.4, '走到巴比倫的河邊', { pitch: 16, up: [4.2, 3.4], lane: 1.3 });
  await tell(17, 24, { ...roll(17, 24, (name, index) => wall.light(index), list), '耶哥尼雅被擄': 'flute', '所羅巴伯、': () => { hope.a.mesh.visible = true; hope.appear(1); hope.named(3); play('harp'); setMood('hold'); bg(tweenEnv({ ...SKY.dawn }, 8)); }, '所羅巴伯的兒子是': () => { bg(tween(4, t => { hope.a.mesh.scale.setScalar(1 + t * 0.25); })); folk.forEach(person => person.face('up')); } }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [hebron, jerusalem, kingAfterKing, carriedAwayAndBack];
