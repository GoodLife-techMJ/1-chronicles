// 歷代志上第二十四章：祭司掣籤，分成二十四班
import { Actor, P2, bg, glint, later, people, play, tally } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, sparkle } from './actors.js';
import { openGround } from './kingdom.js';
import { nameWall, roll } from './names.js';
import { lotJar } from './choir.js';

async function inDivisions() {
  openGround({ ...SKY.morning, place: 'salem' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: P2() ? 5 : 3 }); const king = cast('年老的大衛', 10.4, { z: -1.8, face: 'down', garb: 'azure' }), pair = [cast('撒督', 8.6, { z: -1.1, face: 'down' }), cast('祭司', 12.2, { z: -1.1, face: 'down', label: '亞希米勒' })], scribe = cast('書記', P2() ? 14.4 : 15.4, { z: -0.8, label: '示瑪雅', flip: true }), table = new Actor('scroll:open', (P2() ? 14.4 : 15.4) - 0.9, -0.5, { scale: 0.44 }); void table; await arrive(10.4, '走到祭司中間');
  // 一邊十六族，一邊八族，一族一族交錯著取
  const left = Array.from({ length: 16 }, (_, index) => new Actor('human:priest:down:linen', (P2() ? 6 : 2.4) + index % 4 * (P2() ? 0.7 : 1.05), -2.4 - Math.floor(index / 4) * 0.8, { scale: 0.72, birth: 0.001 })), right = Array.from({ length: 8 }, (_, index) => new Actor('human:priestb:down:linen', (P2() ? 12.6 : 14.4) + index % 4 * (P2() ? 0.7 : 1.05), -2.4 - Math.floor(index / 4) * 0.8, { scale: 0.72, birth: 0.001 }));
  await tell(1, 3, { '拿答、亞比戶死在': () => { play('low'); }, '以利亞撒、以他瑪供': 'chime', '以利亞撒的子孫撒督': () => { pair[0].named(2.4); play('chime'); }, '的子孫亞希米勒': () => pair[1].named(2.4), '分成班次': 'harp' });
  await tell(4, 6, { '有十六個族長': () => { left.forEach((person, index) => later(index * 0.1, () => { bg(person.birth(0.5)); if (index % 3 === 0) play('pop'); })); bg(tally('以利亞撒的子孫', 0, 16, '族', 1.6)); }, '有八個族長': () => { right.forEach((person, index) => later(index * 0.12, () => { bg(person.birth(0.5)); if (index % 2 === 0) play('pop'); })); bg(tally('以他瑪的子孫', 0, 8, '族', 1)); }, '彼此一樣': () => { king.named(2.2); play('heart'); }, '示瑪雅': () => { scribe.named(2.4); play('scribble'); }, '取一族': () => { [...left.slice(0, 4), ...right.slice(0, 4)].forEach((person, index) => later(index * 0.24, () => glint(person.p.x, 1.8, person.p.z + 0.2, '#ffe2a0', 10))); play('chime'); } }, { endHold: 2.6 }); await close();
}

async function byLot() {
  openGround({ ...SKY.gold, place: 'salem' }, { mood: 'still', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 21 }); const names = ['耶何雅立', '耶大雅', '哈琳', '梭琳', '瑪基雅', '米雅民', '哈歌斯', '亞比雅', '耶書亞', '示迦尼', '以利亞實', '雅金', '胡巴', '耶是比押', '璧迦', '音麥', '希悉', '哈闢悉', '毘他希雅', '以西結', '雅斤', '迦末', '第來雅', '瑪西亞'], jar = lotJar(10.4, { z: -1 }), hands = [cast('撒督', 8.4, { z: -1.2 }), cast('祭司', 12.4, { z: -1.2, flip: true, label: '亞希米勒' })], folk = people((P2() ? [6.8, 14] : [3, 4.6, 6.2, 14.6, 16.2, 17.8]).map((x, index) => [['priest', 'priestb', 'priest', 'priestb', 'priest', 'priestb'][index], x, -1.4 - index % 2 * 0.5, 'linen'])); folk.forEach(person => person.face('side', person.p.x > 10.4)); await arrive(9.6, '走到裝籤的瓶子旁邊');
  const cues = roll(7, 18, (name, index) => { jar.draw(name); hands[index % 2].face('down'); later(0.8, () => hands[index % 2].face('side', index % 2 === 1)); }, names); await tell(7, 12, cues); await tell(13, 19, { ...cues, '這就是他們的班次': () => { play('horn'); folk.forEach(person => person.face('bow')); const light = heaven(10.4, { rest: 0.4 }); light.pulse(2.2); } }, { endHold: 3 }); await close();
}

async function noDifference() {
  openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'rest', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 7 }); const names = ['書巴業', '耶希底亞', '伊示雅', '示羅摩', '雅哈', '耶利雅', '亞瑪利亞', '雅哈悉', '耶加面', '米迦', '沙密', '撒迦利雅', '抹利', '母示', '雅西雅', '比挪', '朔含', '撒刻', '伊比利', '以利亞撒', '基士', '耶拉篾', '末力', '以得', '耶利摩'], wall = nameWall(10.4, names, { tone: 'gold', bottom: P2() ? 5 : 4.3 }), jar = new Actor('lotjar', 10.4, -1.4, { scale: 0.7 }), rows = people((P2() ? [['elder', 7.6, -1, 'wool'], ['boy', 8.8, -1.1, 'linen', 0.8], ['levite', 12, -1.1, 'linen'], ['elder', 13.2, -1, 'ash']] : [['elder', 4.6, -1, 'wool'], ['boy', 6, -1.2, 'linen', 0.8], ['levite', 7.4, -1, 'linen'], ['youth', 8.8, -1.2, 'sky'], ['elder', 12, -1.2, 'ash'], ['boy', 13.4, -1, 'moss', 0.8], ['leviteb', 14.8, -1.2, 'linen'], ['youth', 16.2, -1, 'clay']])); void jar; rows.forEach(person => person.face('down')); await arrive(10.4, '走到年長的和年幼的中間'); const cues = roll(20, 30, (name, index) => wall.light(index), names);
  await tell(20, 25, cues); await tell(26, 31, { ...cues, '面前掣籤': 'chime', '長者與兄弟沒有分別': () => { rows.forEach(person => { person.face('up'); sparkle(person, '#ffe2a0', 12, 1.4); }); const light = heaven(10.4, { rest: 0.5, width: 0.8 }); light.pulse(2.6); play('harp'); } }, { endHold: 3.6 }); await close(1.6);
}

export const SCENES = [inDivisions, byLot, noDifference];
