
const STORAGE_KEY = 'svatovi-planer-pro-v2';
const DEFAULT_STATE = {
  guestsText: "Mladenka Ana Horvat,mladenka,mladenci\nMladoženja Marko Marić,mladoženja,mladenci\nKuma Ivana Kovač,mladenka,kumovi\nKum Ivan Novak,mladoženja,kumovi\nMama mladenke Marija Horvat,mladenka,obitelj\nTata mladenke Petar Horvat,mladenka,obitelj\nMama mladoženje Katarina Marić,mladoženja,obitelj\nTata mladoženje Josip Marić,mladoženja,obitelj\nMatea Božić,mladenka,fakultet\nAntonio Horvat,mladoženja,obitelj\nEma Pavić,mladenka,posao\nAnte Vidović,mladoženja,posao\nNika Tomić,mladenka,\nGabriel Marić,mladoženja,obitelj\nEma Vuković,mladenka,\nLuka Vuković,mladoženja,posao\nDora Radić,mladenka,\nStjepan Knežević,mladoženja,fakultet\nNika Grgić,mladenka,\nMario Kovač,mladoženja,\nMia Vuković,mladenka,rodbina\nPetar Jurić,mladoženja,\nLucija Babić,mladenka,\nStjepan Kovač,mladoženja,\nPaula Tomić,mladenka,susjedi\nNikola Tomić,mladoženja,posao\nSara Novak,mladenka,fakultet\nPetar Šimić,mladoženja,\nIvana Perić,mladenka,fakultet\nMario Grgić,mladoženja,prijatelji\nSara Horvat,mladenka,susjedi\nDino Šimić,mladoženja,\nKatarina Novak,mladenka,\nLuka Vidović,mladoženja,\nAna Pavić,mladenka,rodbina\nMihael Milić,mladoženja,susjedi\nHelena Božić,mladenka,\nMarko Šimić,mladoženja,\nHelena Horvat,mladenka,prijatelji\nNikola Jurić,mladoženja,\nDora Tomić,mladenka,fakultet\nFilip Knežević,mladoženja,prijatelji\nDora Horvat,mladenka,prijatelji\nGabriel Vuković,mladoženja,susjedi\nNika Radić,mladenka,posao\nAntonio Novak,mladoženja,posao\nMatea Šimić,mladenka,posao\nAntonio Blažević,mladoženja,\nMarija Šimić,mladenka,\nMatej Blažević,mladoženja,posao\nLana Vidović,mladenka,obitelj\nAntonio Perić,mladoženja,posao\nIvana Vidović,mladenka,\nIvan Jurić,mladoženja,\nHelena Perić,mladenka,rodbina\nLovro Blažević,mladoženja,obitelj\nBarbara Šimić,mladenka,\nDino Babić,mladoženja,prijatelji\nMatea Milić,mladenka,rodbina\nJosip Šimić,mladoženja,posao\nPaula Rajić,mladenka,susjedi\nFilip Kovač,mladoženja,\nLucija Milić,mladenka,\nTomislav Milić,mladoženja,susjedi\nPaula Vuković,mladenka,susjedi\nLuka Kovač,mladoženja,fakultet\nLea Milić,mladenka,\nMatej Jurić,mladoženja,\nSara Babić,mladenka,prijatelji\nMario Perić,mladoženja,susjedi\nLucija Božić,mladenka,prijatelji\nAnte Babić,mladoženja,obitelj\nEma Vidović,mladenka,\nDominik Horvat,mladoženja,posao\nEma Kovač,mladenka,rodbina\nLovro Novak,mladoženja,\nHelena Marić,mladenka,susjedi\nGabriel Pavić,mladoženja,fakultet\nSara Perić,mladenka,\nBorna Vuković,mladoženja,rodbina\nDora Kovač,mladenka,\nBorna Horvat,mladoženja,posao\nLea Tomić,mladenka,\nAnte Barišić,mladoženja,rodbina\nMarija Grgić,mladenka,\nFilip Tomić,mladoženja,fakultet\nMia Horvat,mladenka,rodbina\nAnte Horvat,mladoženja,fakultet\nMartina Knežević,mladenka,\nAnte Knežević,mladoženja,susjedi\nMatea Rajić,mladenka,\nMario Barišić,mladoženja,posao\nMatea Grgić,mladenka,\nLuka Tomić,mladoženja,obitelj\nAna Kovač,mladenka,rodbina\nJosip Radić,mladoženja,rodbina\nIvana Kovač,mladenka,posao\nGabriel Šimić,mladoženja,\nLucija Rajić,mladenka,prijatelji\nTomislav Vidović,mladoženja,\nTea Barišić,mladenka,posao\nFilip Božić,mladoženja,posao\nLea Grgić,mladenka,susjedi\nMatej Babić,mladoženja,susjedi\nTea Rajić,mladenka,\nDominik Knežević,mladoženja,\nNika Horvat,mladenka,\nDominik Rajić,mladoženja,posao\nPetra Milić,mladenka,prijatelji\nLovro Šimić,mladoženja,susjedi\nSara Rajić,mladenka,\nMatej Radić,mladoženja,\nMartina Šimić,mladenka,obitelj\nStjepan Blažević,mladoženja,\nLucija Horvat,mladenka,susjedi\nNikola Rajić,mladoženja,susjedi\nPetra Božić,mladenka,susjedi\nIvan Knežević,mladoženja,susjedi\nIvana Pavić,mladenka,\nTomislav Vuković,mladoženja,prijatelji\nSara Barišić,mladenka,\nMatej Kovač,mladoženja,posao\nIvana Blažević,mladenka,\nAntonio Radić,mladoženja,posao\nLea Marić,mladenka,\nTomislav Kovač,mladoženja,obitelj\nBarbara Babić,mladenka,obitelj\nDominik Blažević,mladoženja,rodbina\nMartina Milić,mladenka,prijatelji\nLovro Barišić,mladoženja,\nMartina Radić,mladenka,\nMario Horvat,mladoženja,\nMartina Božić,mladenka,susjedi\nLuka Perić,mladoženja,susjedi\nEma Tomić,mladenka,posao\nBorna Novak,mladoženja,fakultet\nNika Vidović,mladenka,rodbina\nLuka Šimić,mladoženja,rodbina\nIva Rajić,mladenka,rodbina\nLovro Grgić,mladoženja,obitelj\nIvana Radić,mladenka,susjedi\nAntonio Marić,mladoženja,\nLana Rajić,mladenka,fakultet\nJosip Horvat,mladoženja,obitelj\nEma Šimić,mladenka,rodbina\nMihael Novak,mladoženja,rodbina\nMatea Radić,mladenka,rodbina\nMihael Knežević,mladoženja,obitelj\nPaula Horvat,mladenka,susjedi\nGabriel Babić,mladoženja,prijatelji\nLea Vuković,mladenka,posao\nNikola Perić,mladoženja,\nNika Božić,mladenka,prijatelji\nNikola Milić,mladoženja,susjedi\nHelena Šimić,mladenka,obitelj\nLuka Grgić,mladoženja,obitelj\nDora Šimić,mladenka,rodbina\nIvan Radić,mladoženja,susjedi\nLana Jurić,mladenka,\nDominik Novak,mladoženja,\nIva Horvat,mladenka,fakultet\nLuka Horvat,mladoženja,obitelj\nKatarina Tomić,mladenka,rodbina\nIvan Vuković,mladoženja,susjedi\nAna Šimić,mladenka,fakultet\nFilip Vidović,mladoženja,\nEma Radić,mladenka,obitelj\nKarlo Milić,mladoženja,rodbina\nIvana Vuković,mladenka,\nNikola Radić,mladoženja,susjedi\nKatarina Božić,mladenka,\nNikola Barišić,mladoženja,posao\nHelena Vidović,mladenka,susjedi\nIvan Novak,mladoženja,fakultet\nPetra Blažević,mladenka,fakultet\nPetar Vuković,mladoženja,fakultet\nIvana Tomić,mladenka,rodbina\nPetar Blažević,mladoženja,\nLana Milić,mladenka,susjedi\nTomislav Rajić,mladoženja,rodbina\nMartina Marić,mladenka,rodbina\nMihael Barišić,mladoženja,prijatelji\nMatea Blažević,mladenka,susjedi\nGabriel Jurić,mladoženja,\nIvana Rajić,mladenka,posao\nFilip Babić,mladoženja,susjedi\nHelena Grgić,mladenka,susjedi\nBorna Božić,mladoženja,obitelj\nPaula Marić,mladenka,prijatelji\nNikola Vidović,mladoženja,\nLea Babić,mladenka,posao\nMatej Vuković,mladoženja,fakultet\nMarija Radić,mladenka,prijatelji\nJosip Kovač,mladoženja,\nTea Novak,mladenka,\nGabriel Božić,mladoženja,obitelj\nNika Jurić,mladenka,posao\nJosip Pavić,mladoženja,\nMarija Jurić,mladenka,\nMario Novak,mladoženja,susjedi\nLana Blažević,mladenka,fakultet\nMatej Milić,mladoženja,posao\nLana Pavić,mladenka,\nGabriel Vidović,mladoženja,posao\nNika Rajić,mladenka,\nTomislav Perić,mladoženja,\nMatea Barišić,mladenka,\nLovro Knežević,mladoženja,rodbina\nLea Barišić,mladenka,\nStjepan Šimić,mladoženja,\nIva Knežević,mladenka,\nJosip Perić,mladoženja,obitelj\nHelena Knežević,mladenka,posao\nKarlo Marić,mladoženja,\nPaula Šimić,mladenka,rodbina\nNikola Blažević,mladoženja,fakultet\nLana Kovač,mladenka,rodbina\nDino Marić,mladoženja,obitelj\nPaula Radić,mladenka,\nMarko Rajić,mladoženja,rodbina\nMia Novak,mladenka,posao\nJosip Grgić,mladoženja,prijatelji\nLana Vuković,mladenka,fakultet\nAntonio Kovač,mladoženja,prijatelji\nMatea Knežević,mladenka,\nAntonio Knežević,mladoženja,obitelj\nKatarina Barišić,mladenka,prijatelji\nTomislav Tomić,mladoženja,\nLana Radić,mladenka,\nTomislav Barišić,mladoženja,\nHelena Babić,mladenka,\nTomislav Radić,mladoženja,rodbina\nMatea Tomić,mladenka,posao\nLuka Pavić,mladoženja,\nKatarina Milić,mladenka,prijatelji\nAnte Blažević,mladoženja,posao\nLea Božić,mladenka,rodbina\nAntonio Vuković,mladoženja,fakultet\nTea Pavić,mladenka,rodbina\nBorna Radić,mladoženja,fakultet\nTea Milić,mladenka,susjedi\nMihael Rajić,mladoženja,susjedi\nSara Vuković,mladenka,\nAnte Milić,mladoženja,posao\nKatarina Blažević,mladenka,obitelj\nAnte Pavić,mladoženja,\nKatarina Marić,mladenka,\nDominik Tomić,mladoženja,posao\nDora Marić,mladenka,rodbina\nMario Šimić,mladoženja,prijatelji",
  tables: [{"id": "t1", "name": "Stol 1", "seats": 10, "type": "mladenci", "x": 50, "y": 40, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t2", "name": "Stol 2", "seats": 10, "type": "kumovi", "x": 280, "y": 40, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t3", "name": "Stol 3", "seats": 10, "type": "obitelj", "x": 510, "y": 40, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t4", "name": "Stol 4", "seats": 10, "type": "obitelj", "x": 740, "y": 40, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t5", "name": "Stol 5", "seats": 10, "type": "obitelj", "x": 970, "y": 40, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t6", "name": "Stol 6", "seats": 10, "type": "standard", "x": 50, "y": 250, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t7", "name": "Stol 7", "seats": 10, "type": "standard", "x": 280, "y": 250, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t8", "name": "Stol 8", "seats": 10, "type": "standard", "x": 510, "y": 250, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t9", "name": "Stol 9", "seats": 10, "type": "standard", "x": 740, "y": 250, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t10", "name": "Stol 10", "seats": 10, "type": "standard", "x": 970, "y": 250, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t11", "name": "Stol 11", "seats": 8, "type": "standard", "x": 50, "y": 460, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t12", "name": "Stol 12", "seats": 8, "type": "standard", "x": 280, "y": 460, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t13", "name": "Stol 13", "seats": 8, "type": "standard", "x": 510, "y": 460, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t14", "name": "Stol 14", "seats": 8, "type": "standard", "x": 740, "y": 460, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t15", "name": "Stol 15", "seats": 8, "type": "standard", "x": 970, "y": 460, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t16", "name": "Stol 16", "seats": 8, "type": "standard", "x": 50, "y": 670, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t17", "name": "Stol 17", "seats": 8, "type": "standard", "x": 280, "y": 670, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t18", "name": "Stol 18", "seats": 8, "type": "standard", "x": 510, "y": 670, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t19", "name": "Stol 19", "seats": 8, "type": "standard", "x": 740, "y": 670, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t20", "name": "Stol 20", "seats": 8, "type": "standard", "x": 970, "y": 670, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t21", "name": "Stol 21", "seats": 8, "type": "standard", "x": 50, "y": 880, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t22", "name": "Stol 22", "seats": 8, "type": "standard", "x": 280, "y": 880, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t23", "name": "Stol 23", "seats": 8, "type": "standard", "x": 510, "y": 880, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t24", "name": "Stol 24", "seats": 8, "type": "standard", "x": 740, "y": 880, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t25", "name": "Stol 25", "seats": 8, "type": "standard", "x": 970, "y": 880, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t26", "name": "Stol 26", "seats": 8, "type": "standard", "x": 50, "y": 1090, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t27", "name": "Stol 27", "seats": 8, "type": "standard", "x": 280, "y": 1090, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t28", "name": "Stol 28", "seats": 8, "type": "standard", "x": 510, "y": 1090, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t29", "name": "Stol 29", "seats": 8, "type": "standard", "x": 740, "y": 1090, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t30", "name": "Stol 30", "seats": 8, "type": "standard", "x": 970, "y": 1090, "guests": [null, null, null, null, null, null, null, null]}]
};

let state = loadState();
let selectedGuestId = null;
let draggingGuestId = null;
let draggingTableId = null;
let dragOffset = {x:0,y:0};

const guestInput = document.getElementById('guestInput');
const guestList = document.getElementById('guestList');
const hall = document.getElementById('hall');
const summary = document.getElementById('tableSummary');
const guestCards = document.getElementById('guestCards');
const searchInput = document.getElementById('searchInput');
const sideFilter = document.getElementById('sideFilter');
const selectedInfo = document.getElementById('selectedInfo');

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed.tables || !parsed.guestsText) return structuredClone(DEFAULT_STATE);
    return parsed;
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function uid(prefix='id') {
  return prefix + Math.random().toString(36).slice(2, 10);
}
function norm(v) {
  return String(v || '').toLowerCase().trim();
}
function getSeatClass(side) {
  const s = norm(side);
  if (s.includes('mladenka')) return 'bride';
  if (s.includes('mlado')) return 'groom';
  return 'other';
}
function tableTypeLabel(type) {
  return {
    standard:'Standard',
    mladenci:'Mladenci',
    kumovi:'Kumovi',
    obitelj:'Obitelj',
    bend:'Bend/Foto'
  }[type] || 'Standard';
}
function parseGuests(text) {
  return text.split(/\r?\n/).map(x => x.trim()).filter(Boolean).map((line, index) => {
    const parts = line.split(',').map(x => x.trim());
    return {
      id: 'guest-' + index + '-' + (parts[0] || '').replace(/\W+/g, '').slice(0,10),
      name: parts[0] || ('Gost ' + (index+1)),
      side: parts[1] || 'ostalo',
      note: parts.slice(2).join(', ') || ''
    };
  });
}
function getGuests() {
  return parseGuests(state.guestsText);
}
function seatedGuestIds() {
  const ids = new Set();
  state.tables.forEach(t => t.guests.forEach(g => g && ids.add(g.id)));
  return ids;
}
function unseatedGuests() {
  const ids = seatedGuestIds();
  return getGuests().filter(g => !ids.has(g.id));
}
function findGuestSeat(guestId) {
  for (const table of state.tables) {
    const idx = table.guests.findIndex(g => g && g.id === guestId);
    if (idx !== -1) return { tableId: table.id, seatIndex: idx };
  }
  return null;
}
function assignGuestToSeat(guestId, tableId, seatIndex) {
  const sourceGuest = getGuests().find(g => g.id === guestId) || state.tables.flatMap(t => t.guests.filter(Boolean)).find(g => g.id === guestId);
  if (!sourceGuest) return;
  const current = findGuestSeat(guestId);
  const target = state.tables.find(t => t.id === tableId);
  if (!target) return;
  const replaced = target.guests[seatIndex];
  if (current) {
    const old = state.tables.find(t => t.id === current.tableId);
    old.guests[current.seatIndex] = null;
  }
  target.guests[seatIndex] = sourceGuest;
  if (replaced && current) {
    const old = state.tables.find(t => t.id === current.tableId);
    old.guests[current.seatIndex] = replaced;
  }
  selectedGuestId = null;
  draggingGuestId = null;
  saveState();
  render();
}
function clearAllSeats() {
  state.tables.forEach(t => t.guests = Array(t.seats).fill(null));
  saveState(); render();
}
function addTable(seats) {
  const idx = state.tables.length + 1;
  state.tables.push({
    id: uid('t'),
    name: 'Stol ' + idx,
    seats,
    type: 'standard',
    x: 50 + ((idx-1) % 5) * 230,
    y: 40 + Math.floor((idx-1) / 5) * 210,
    guests: Array(seats).fill(null)
  });
  saveState(); render();
}
function removeLastTable() {
  if (state.tables.length <= 1) return;
  state.tables.pop();
  saveState(); render();
}
function deleteTable(tableId) {
  if (state.tables.length <= 1) return;
  state.tables = state.tables.filter(t => t.id !== tableId);
  state.tables.forEach((t, i) => {
    t.name = 'Stol ' + (i + 1);
  });
  saveState(); render();
}
function cycleTableType(tableId) {
  const order = ['standard','mladenci','kumovi','obitelj','bend'];
  const t = state.tables.find(x => x.id === tableId);
  if (!t) return;
  t.type = order[(order.indexOf(t.type) + 1) % order.length];
  saveState(); render();
}
function autoArrange() {
  const all = getGuests();
  const queue = [];
  const seen = new Set();
  const pushGroup = (arr) => arr.forEach(g => { if (!seen.has(g.id)) { seen.add(g.id); queue.push(g); } });
  pushGroup(all.filter(g => norm(g.note).includes('mladenci')));
  pushGroup(all.filter(g => norm(g.note).includes('kum')));
  pushGroup(all.filter(g => norm(g.note).includes('obitelj')));
  pushGroup(all.filter(g => norm(g.side).includes('mladenka')));
  pushGroup(all.filter(g => norm(g.side).includes('mlado')));
  pushGroup(all.filter(g => !seen.has(g.id)));

  state.tables.forEach(t => t.guests = Array(t.seats).fill(null));
  let cursor = 0;
  const orderedTables = [
    ...state.tables.filter(t => t.type === 'mladenci'),
    ...state.tables.filter(t => t.type === 'kumovi'),
    ...state.tables.filter(t => t.type === 'obitelj'),
    ...state.tables.filter(t => t.type === 'standard'),
    ...state.tables.filter(t => t.type === 'bend'),
  ];
  orderedTables.forEach(t => {
    for (let i=0; i<t.seats; i++) {
      if (cursor < queue.length) t.guests[i] = queue[cursor++];
    }
  });
  saveState();
  render();
}
function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'svatovi-planer-projekt.json';
  a.click();
  URL.revokeObjectURL(a.href);
}
function exportCsv() {
  let rows = [['Stol','Tip stola','Mjesto','Ime','Strana','Napomena']];
  state.tables.forEach(t => t.guests.forEach((g, i) => {
    rows.push([t.name, tableTypeLabel(t.type), i+1, g?.name || '', g?.side || '', g?.note || '']);
  }));
  const csv = rows.map(r => r.map(v => '"' + String(v).replaceAll('"','""') + '"').join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'svatovi-planer-stolovi.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}
function importGuestsText(text) {
  state.guestsText = text.replaceAll(';', ',');
  const ids = new Set(getGuests().map(g => g.id));
  state.tables.forEach(t => t.guests = t.guests.map(g => g && ids.has(g.id) ? g : null));
  saveState(); render();
}
function setSelectedGuest(id) {
  selectedGuestId = (selectedGuestId === id ? null : id);
  renderGuestList();
  const guest = getGuests().find(g => g.id === selectedGuestId);
  selectedInfo.textContent = guest ? `Odabran: ${guest.name} • ${guest.side || 'ostalo'}${guest.note ? ' • ' + guest.note : ''}` : 'Odaberi gosta ili povuci karticu na stol.';
}
function updateStats() {
  const all = getGuests();
  const capacity = state.tables.reduce((sum, t) => sum + t.seats, 0);
  const seated = state.tables.flatMap(t => t.guests.filter(Boolean)).length;
  document.getElementById('statGuests').textContent = all.length;
  document.getElementById('statCapacity').textContent = capacity;
  document.getElementById('statSeated').textContent = seated;
  document.getElementById('statUnseated').textContent = Math.max(all.length - seated, 0);
}
function renderGuestList() {
  const q = norm(searchInput.value);
  const filterSide = sideFilter.value;
  const list = unseatedGuests().filter(g => {
    const matchesSearch = !q || norm(g.name).includes(q) || norm(g.side).includes(q) || norm(g.note).includes(q);
    const matchesSide = filterSide === 'all' || norm(g.side).includes(norm(filterSide));
    return matchesSearch && matchesSide;
  });
  guestList.innerHTML = '';
  list.forEach(g => {
    const b = document.createElement('button');
    b.className = 'guest-pill pill-' + getSeatClass(g.side) + (selectedGuestId === g.id ? ' selected' : '');
    b.draggable = true;
    b.innerHTML = `<span>${g.name}</span><small>${g.note || g.side}</small>`;
    b.onclick = () => setSelectedGuest(g.id);
    b.ondragstart = () => draggingGuestId = g.id;
    guestList.appendChild(b);
  });
}
function renderHall() {
  hall.innerHTML = '';
  const maxY = Math.max(...state.tables.map(t => t.y), 0) + 240;
  hall.style.minHeight = maxY + 'px';

  state.tables.forEach((table) => {
    const wrap = document.createElement('div');
    wrap.className = 'table';
    wrap.style.left = table.x + 'px';
    wrap.style.top = table.y + 'px';

    const moveBtn = document.createElement('button');
    moveBtn.className = 'handle move-handle print-hide';
    moveBtn.textContent = '↕️';
    moveBtn.title = 'Povuci stol';
    moveBtn.onmousedown = (e) => {
      draggingTableId = table.id;
      dragOffset.x = e.offsetX;
      dragOffset.y = e.offsetY;
      e.preventDefault();
      e.stopPropagation();
    };
    wrap.appendChild(moveBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'handle delete-handle print-hide';
    deleteBtn.textContent = '✕';
    deleteBtn.title = 'Obriši stol';
    deleteBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const ok = window.confirm(`Obrisati ${table.name}?`);
      if (ok) deleteTable(table.id);
    };
    wrap.appendChild(deleteBtn);

    const core = document.createElement('div');
    core.className = 'table-core';
    core.innerHTML = `<div class="name">${table.name}</div><div class="meta">${table.guests.filter(Boolean).length}/${table.seats}</div><div class="type">${tableTypeLabel(table.type)}</div>`;
    core.title = 'Klikni za promjenu tipa stola';
    core.onclick = () => cycleTableType(table.id);
    wrap.appendChild(core);

    const angleStep = 360 / table.seats;
    const radius = table.seats === 10 ? 84 : 74;
    table.guests.forEach((guest, index) => {
      const angle = (angleStep * index - 90) * Math.PI / 180;
      const x = 95 + radius * Math.cos(angle) - 39;
      const y = 95 + radius * Math.sin(angle) - 14;
      const seat = document.createElement('div');
      seat.className = 'seat ' + (guest ? getSeatClass(guest.side) : 'empty');
      seat.style.left = x + 'px';
      seat.style.top = y + 'px';
      seat.textContent = guest ? guest.name : 'Mj. ' + (index + 1);
      seat.title = guest ? `${guest.name}${guest.note ? ' — ' + guest.note : ''}` : 'Prazno mjesto';
      seat.draggable = !!guest;
      seat.onclick = () => {
        if (selectedGuestId) {
          assignGuestToSeat(selectedGuestId, table.id, index);
        } else if (guest) {
          setSelectedGuest(guest.id);
        }
      };
      seat.ondragover = (e) => e.preventDefault();
      seat.ondrop = (e) => {
        e.preventDefault();
        if (draggingGuestId) assignGuestToSeat(draggingGuestId, table.id, index);
      };
      seat.ondragstart = () => { if (guest) draggingGuestId = guest.id; };
      wrap.appendChild(seat);
    });

    hall.appendChild(wrap);
  });
}
function renderSummary() {
  summary.innerHTML = '';
  const sorted = [...state.tables].sort((a,b) => Number(a.name.replace(/\D+/g,'')) - Number(b.name.replace(/\D+/g,'')));
  sorted.forEach(t => {
    const card = document.createElement('div');
    card.className = 'summary-card';
    const assigned = t.guests.filter(Boolean);
    card.innerHTML = `<h3>${t.name}</h3><div class="subtitle">${tableTypeLabel(t.type)} • ${assigned.length}/${t.seats}</div>`;
    if (assigned.length) {
      const ol = document.createElement('ol');
      assigned.forEach(g => {
        const li = document.createElement('li');
        li.textContent = g.name + (g.note ? ' — ' + g.note : '');
        ol.appendChild(li);
      });
      card.appendChild(ol);
    } else {
      const p = document.createElement('div');
      p.className = 'subtitle';
      p.textContent = 'Nema raspoređenih gostiju.';
      card.appendChild(p);
    }
    summary.appendChild(card);
  });
}
function renderGuestCards() {
  guestCards.innerHTML = '';
  state.tables.forEach(t => t.guests.filter(Boolean).forEach(g => {
    const card = document.createElement('div');
    card.className = 'gcard';
    card.innerHTML = `<div class="n">${g.name}</div><div class="t">${t.name} • ${tableTypeLabel(t.type)}</div><div class="t">${g.side || 'ostalo'}${g.note ? ' • ' + g.note : ''}</div>`;
    guestCards.appendChild(card);
  }));
}
function render() {
  guestInput.value = state.guestsText;
  updateStats();
  renderGuestList();
  renderHall();
  renderSummary();
  renderGuestCards();
}

guestInput.addEventListener('input', () => {
  state.guestsText = guestInput.value;
  saveState();
  render();
});
searchInput.addEventListener('input', renderGuestList);
sideFilter.addEventListener('change', renderGuestList);

document.getElementById('autoArrangeBtn').onclick = autoArrange;
document.getElementById('saveBtn').onclick = () => { saveState(); alert('Spremljeno u browser.'); };
document.getElementById('exportBtn').onclick = exportJson;
document.getElementById('printBtn').onclick = () => window.print();
document.getElementById('add8Btn').onclick = () => addTable(8);
document.getElementById('add10Btn').onclick = () => addTable(10);
document.getElementById('removeTableBtn').onclick = removeLastTable;
document.getElementById('clearAllBtn').onclick = clearAllSeats;
document.getElementById('downloadCsvBtn').onclick = exportCsv;
document.getElementById('resetGuestsBtn').onclick = () => {
  state.guestsText = DEFAULT_STATE.guestsText;
  saveState();
  render();
};

document.getElementById('importGuestsFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const text = await file.text();
  importGuestsText(text);
  e.target.value = '';
});
document.getElementById('importProjectFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const text = await file.text();
  try {
    const parsed = JSON.parse(text);
    if (parsed.tables && parsed.guestsText) {
      state = parsed;
      saveState();
      render();
    } else {
      alert('Neispravan JSON projekt.');
    }
  } catch (err) {
    alert('Ne mogu učitati JSON projekt.');
  }
  e.target.value = '';
});

window.addEventListener('mousemove', (e) => {
  if (!draggingTableId) return;
  const rect = hall.getBoundingClientRect();
  const t = state.tables.find(x => x.id === draggingTableId);
  if (!t) return;
  t.x = Math.max(0, e.clientX - rect.left - dragOffset.x);
  t.y = Math.max(0, e.clientY - rect.top - dragOffset.y);
  renderHall();
});
window.addEventListener('mouseup', () => {
  if (draggingTableId) {
    draggingTableId = null;
    saveState();
    render();
  }
});

render();
