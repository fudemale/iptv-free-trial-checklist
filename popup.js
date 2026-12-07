const ITEMS = [
  ['device',  'Tested on the TV or stick you will really use', 'A phone test says nothing about the streaming stick behind the TV.'],
  ['peak',    'Watched for 30+ minutes on a weekday evening',   '7–10pm is when home broadband and servers are busiest.'],
  ['epg',     'Programme guide loaded fully',                    'Give it a few minutes after first login.'],
  ['zap',     'Channel switching is quick',                     'Note roughly how many seconds each channel takes to start.'],
  ['vod',     'Played something on demand start to finish',      'Pause, skip and resume should all work.'],
  ['catchup', 'Checked catch-up or replay (if offered)',         'Useful if you often miss programmes.'],
  ['wifi',    'Tried a wired connection or 5 GHz Wi-Fi',         'Weak Wi-Fi is the most common cause of buffering.'],
  ['support', 'Asked support one real question',                  'Judge the answer, not just the reply speed.'],
  ['price',   'Wrote down the upfront price and monthly cost',     'Longer plans are cheaper per month but cost more today.']
];
const list = document.getElementById('list');
let state = {};

function render() {
  list.innerHTML = '';
  ITEMS.forEach(([id, title, tip]) => {
    const row = document.createElement('label');
    row.className = 'item';
    row.innerHTML = `<input type="checkbox"><span><strong></strong><small></small></span>`;
    row.querySelector('strong').textContent = title;
    row.querySelector('small').textContent = tip;
    const cb = row.querySelector('input');
    cb.checked = !!state[id];
    cb.addEventListener('change', () => { state[id] = cb.checked; chrome.storage.local.set({ state }); score(); });
    list.appendChild(row);
  });
  score();
}

function score() {
  const done = ITEMS.filter(([id]) => state[id]).length;
  document.getElementById('fill').style.width = (done / ITEMS.length * 100) + '%';
  document.getElementById('score').textContent = `${done} of ${ITEMS.length} checks done`;
  const v = document.getElementById('verdict');
  if (done === ITEMS.length) { v.hidden = false; v.textContent = 'All checks done. If everything passed, a short plan is a safe next step; move to a longer plan once it has worked through a few busy evenings.'; }
  else v.hidden = true;
}

document.getElementById('reset').addEventListener('click', () => { state = {}; chrome.storage.local.set({ state }); render(); });
chrome.storage.local.get('state', d => { state = d.state || {}; render(); });
