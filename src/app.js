import { ensureAuthAndProfile, isConfigured, supabase } from './supabaseClient.js';
import { getTierForScore, getNextTier, STAGE_POPUPS } from './progression.js';
import { showRewardedAd } from './ads.js';

const state = {
  profile: { username: 'LocalPlayer', tier: 1, currency: 50, score: 0, high_score: 0, flock_id: null },
  flags: { seen_welcome: false, seen_tier2: false, seen_dailies: false, seen_social: false },
  dailies: [
    { key: 'play_3', label: 'Play 3 rounds', progress: 0, goal: 3, reward: 25, claimed: false },
    { key: 'score_150', label: 'Score 150 total pts', progress: 0, goal: 150, reward: 40, claimed: false },
    { key: 'daily_login', label: 'Log in today', progress: 1, goal: 1, reward: 15, claimed: false },
  ],
  bonusClaimed: false,
  leaderboard: [
    { username: 'SkyWing99', tier: 4, high_score: 1250 },
    { username: 'EchoFalcon', tier: 3, high_score: 540 },
    { username: 'PixelHawk', tier: 2, high_score: 210 },
  ],
  flocks: [
    { id: 'demo-1', name: 'North Wing', total_flock_score: 4820, member_count: 14 },
    { id: 'demo-2', name: 'Night Owls', total_flock_score: 3190, member_count: 9 },
  ],
};

// DOM Elements
const tierBadge = document.getElementById('tier-badge');
const currencyBadge = document.getElementById('currency-badge');
const scoreDisplay = document.getElementById('score-display');
const goalText = document.getElementById('goal-text');
const progressBar = document.getElementById('progress-bar');
const dailyTabBtn = document.getElementById('daily-tab-btn');
const dailyBadge = document.getElementById('daily-badge');
const dailyDrawer = document.getElementById('daily-drawer');
const dailyList = document.getElementById('daily-list');
const socialCard = document.getElementById('social-card');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalCta = document.getElementById('modal-cta');

let pendingModalAction = null;

function showPopup(popup, onConfirm) {
  state.flags[popup.flag] = true;
  modalTitle.textContent = popup.title;
  modalBody.textContent = popup.body;
  modalCta.textContent = popup.cta;
  pendingModalAction = onConfirm || null;
  modalBackdrop.classList.add('open');
}

modalCta.addEventListener('click', () => {
  modalBackdrop.classList.remove('open');
  if (pendingModalAction) {
    const fn = pendingModalAction;
    pendingModalAction = null;
    fn();
  }
});

function updateUI() {
  const tierInfo = getTierForScore(state.profile.score);
  const nextTier = getNextTier(state.profile.score);
  state.profile.tier = tierInfo.tier;

  tierBadge.textContent = `Tier ${tierInfo.tier} · ${tierInfo.name} (${tierInfo.multiplier}x)`;
  currencyBadge.textContent = `🪙 ${state.profile.currency}`;
  scoreDisplay.textContent = `${state.profile.score} pts`;
  goalText.textContent = nextTier ? tierInfo.goalText : 'Max Tier reached! Push the Global Leaderboard!';

  if (nextTier) {
    const pct = ((state.profile.score - tierInfo.minScore) / (nextTier.minScore - tierInfo.minScore)) * 100;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  } else {
    progressBar.style.width = '100%';
  }

  // Feature gating by Tier
  dailyTabBtn.style.display = state.profile.score >= 300 || state.flags.seen_dailies ? 'block' : 'none';
  socialCard.style.display = state.profile.score >= 600 || state.flags.seen_social ? 'block' : 'none';

  renderDailies();
  renderSocial();
}

function renderDailies() {
  let claimable = 0;
  dailyList.innerHTML = '';

  for (const t of state.dailies) {
    const done = t.progress >= t.goal;
    if (done && !t.claimed) claimable++;

    const div = document.createElement('div');
    div.className = 'task-item';
    div.innerHTML = `
      <div style="display:flex; justify-content:space-between;">
        <strong>${t.label}</strong>
        <span class="muted">${Math.min(t.progress, t.goal)}/${t.goal}</span>
      </div>
      <div class="progress-wrap"><div class="progress-bar" style="width:${Math.min(100, (t.progress/t.goal)*100)}%"></div></div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
        <span class="muted">Reward: 🪙 ${t.reward}</span>
        ${t.claimed ? '<span class="muted">Claimed ✓</span>' : `<button class="secondary" ${done ? '' : 'disabled'} data-claim="${t.key}">Claim</button>`}
      </div>
    `;
    dailyList.appendChild(div);
  }

  dailyBadge.textContent = claimable;
  dailyBadge.style.display = claimable > 0 ? 'flex' : 'none';

  dailyList.querySelectorAll('button[data-claim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const task = state.dailies.find((x) => x.key === btn.dataset.claim);
      if (task && !task.claimed && task.progress >= task.goal) {
        task.claimed = true;
        state.profile.currency += task.reward;
        updateUI();
      }
    });
  });

  const allClaimed = state.dailies.every((t) => t.claimed);
  const chestBtn = document.getElementById('bonus-chest-btn');
  chestBtn.disabled = !allClaimed || state.bonusClaimed;
  chestBtn.textContent = state.bonusClaimed ? 'Bonus Chest Claimed ✓' : 'Claim Daily Bonus Chest (+50 🪙)';
}

function renderSocial() {
  const lbEl = document.getElementById('leaderboard-list');
  const rows = [...state.leaderboard, { username: `${state.profile.username} (You)`, tier: state.profile.tier, high_score: state.profile.high_score }]
    .sort((a, b) => b.high_score - a.high_score)
    .slice(0, 10);

  lbEl.innerHTML = rows
    .map((r, i) => `<div class="row"><span>#${i + 1} <strong>${r.username}</strong> <span class="muted">T${r.tier}</span></span><span>${r.high_score} pts</span></div>`)
    .join('');

  const flocksEl = document.getElementById('flocks-list');
  flocksEl.innerHTML = state.flocks
    .map((f) => `<div class="row"><span><strong>${f.name}</strong> <span class="muted">(${f.member_count} members · ${f.total_flock_score} pts)</span></span><button class="secondary" data-join="${f.id}">${state.profile.flock_id === f.id ? 'Joined ✓' : 'Join'}</button></div>`)
    .join('');

  flocksEl.querySelectorAll('button[data-join]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.profile.flock_id = btn.dataset.join;
      updateUI();
    });
  });
}

function checkStagePopups() {
  if (!state.flags.seen_tier2 && state.profile.score >= 100) {
    showPopup(STAGE_POPUPS.tier2);
  } else if (!state.flags.seen_dailies && state.profile.score >= 300) {
    showPopup(STAGE_POPUPS.dailies, () => dailyDrawer.classList.add('open'));
  } else if (!state.flags.seen_social && state.profile.score >= 600) {
    showPopup(STAGE_POPUPS.social);
  }
}

document.getElementById('play-btn').addEventListener('click', async () => {
  const tierInfo = getTierForScore(state.profile.score);
  const gained = Math.round(35 * tierInfo.multiplier);
  state.profile.score += gained;
  state.profile.high_score = Math.max(state.profile.high_score, state.profile.score);

  // Update daily task progress
  const playTask = state.dailies.find((t) => t.key === 'play_3');
  const scoreTask = state.dailies.find((t) => t.key === 'score_150');
  if (playTask) playTask.progress += 1;
  if (scoreTask) scoreTask.progress += gained;

  if (isConfigured && supabase) {
    await supabase.from('profiles').update({
      tier: state.profile.tier,
      score: state.profile.score,
      high_score: state.profile.high_score,
      currency: state.profile.currency,
    }).eq('id', state.profile.id);
  }

  updateUI();
  checkStagePopups();
});

dailyTabBtn.addEventListener('click', () => dailyDrawer.classList.toggle('open'));
document.getElementById('close-daily-btn').addEventListener('click', () => dailyDrawer.classList.remove('open'));

document.getElementById('bonus-chest-btn').addEventListener('click', () => {
  state.bonusClaimed = true;
  state.profile.currency += 50;
  updateUI();
});

document.getElementById('ad-double-btn').addEventListener('click', async () => {
  const res = await showRewardedAd('double_currency');
  if (res.completed) {
    state.profile.currency += 25;
    updateUI();
  }
});

// Live UTC reset countdown for Daily Tasks
function updateCountdown() {
  const now = new Date();
  const nextUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0));
  const diff = Math.max(0, Math.floor((nextUtc - now) / 1000));
  const h = String(Math.floor(diff / 3600)).padStart(2, '0');
  const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
  const s = String(diff % 60).padStart(2, '0');
  document.getElementById('utc-timer').textContent = `Resets in ${h}:${m}:${s} UTC`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// Boot
(async () => {
  const loaded = await ensureAuthAndProfile();
  if (loaded) state.profile = loaded;
  updateUI();
  if (!state.flags.seen_welcome) showPopup(STAGE_POPUPS.welcome);
})();
