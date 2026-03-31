// ============================================================
// THE TAVERN QUEST BOARD - Real-Life Quest Generator
// ============================================================

// === QUEST DATABASE (60 quests: 12 per category) ===
const QUESTS = [
    // --- SOCIAL (12) ---
    { id: "s1", category: "Social", title: "The Stranger's Tale", description: "Strike up a conversation with someone you've never spoken to before. Learn one interesting fact about them.", difficulty: "Easy", xp: 50 },
    { id: "s2", category: "Social", title: "The Messenger's Errand", description: "Send a heartfelt message to a friend or family member you haven't contacted in over a month.", difficulty: "Easy", xp: 40 },
    { id: "s3", category: "Social", title: "The Compliment Crusade", description: "Give genuine, specific compliments to 5 different people throughout the day.", difficulty: "Medium", xp: 75 },
    { id: "s4", category: "Social", title: "The Bard's Performance", description: "Tell a joke or funny story to a group of people and make them laugh.", difficulty: "Medium", xp: 80 },
    { id: "s5", category: "Social", title: "The Diplomat's Challenge", description: "Have a conversation with someone who holds a different opinion than you. Listen more than you speak.", difficulty: "Hard", xp: 120 },
    { id: "s6", category: "Social", title: "The Feast Organizer", description: "Organize a meal or coffee meetup with at least 3 people.", difficulty: "Hard", xp: 130 },
    { id: "s7", category: "Social", title: "The Listener's Oath", description: "Ask someone about their day and truly listen for at least 10 minutes without checking your phone.", difficulty: "Easy", xp: 45 },
    { id: "s8", category: "Social", title: "The Thank-You Scroll", description: "Write a thank-you note (physical or digital) to someone who helped you recently.", difficulty: "Easy", xp: 50 },
    { id: "s9", category: "Social", title: "The Mentor's Wisdom", description: "Teach someone a skill you know well, no matter how small.", difficulty: "Medium", xp: 85 },
    { id: "s10", category: "Social", title: "The Peacemaker's Path", description: "Reach out and resolve or ease a tension with someone you've had friction with.", difficulty: "Hard", xp: 140 },
    { id: "s11", category: "Social", title: "The Tavern Regular", description: "Visit a local shop or cafe and learn the name of someone who works there.", difficulty: "Easy", xp: 45 },
    { id: "s12", category: "Social", title: "The Alliance Builder", description: "Introduce two people you know who would get along but haven't met.", difficulty: "Medium", xp: 90 },

    // --- FITNESS (12) ---
    { id: "f1", category: "Fitness", title: "The Morning March", description: "Take a brisk 20-minute walk before noon. Breathe the fresh air, adventurer.", difficulty: "Easy", xp: 40 },
    { id: "f2", category: "Fitness", title: "The Warrior's Drill", description: "Complete 50 push-ups, 50 squats, and 50 sit-ups (break them up however you like).", difficulty: "Medium", xp: 80 },
    { id: "f3", category: "Fitness", title: "The Iron Trial", description: "Hold a plank for a total of 5 minutes throughout the day.", difficulty: "Medium", xp: 85 },
    { id: "f4", category: "Fitness", title: "The Endurance Quest", description: "Run, bike, or swim for at least 30 continuous minutes.", difficulty: "Hard", xp: 120 },
    { id: "f5", category: "Fitness", title: "The Stairway Challenge", description: "Take the stairs instead of the elevator all day, or climb at least 10 flights total.", difficulty: "Easy", xp: 45 },
    { id: "f6", category: "Fitness", title: "The Flexibility Rite", description: "Complete a 20-minute stretching or yoga session.", difficulty: "Easy", xp: 50 },
    { id: "f7", category: "Fitness", title: "The Water Oath", description: "Drink at least 8 full glasses of water today. No excuses, hero.", difficulty: "Easy", xp: 35 },
    { id: "f8", category: "Fitness", title: "The Dance of Battle", description: "Dance to 3 full songs with maximum energy. No one needs to be watching.", difficulty: "Medium", xp: 70 },
    { id: "f9", category: "Fitness", title: "The Mountain Ascent", description: "Find a hill or set of stairs and do hill sprints or stair climbs for 15 minutes.", difficulty: "Hard", xp: 110 },
    { id: "f10", category: "Fitness", title: "The Nomad's Journey", description: "Walk at least 10,000 steps today. Track them however you can.", difficulty: "Medium", xp: 90 },
    { id: "f11", category: "Fitness", title: "The Cold Forge", description: "End your shower with 30 seconds of cold water. Steel yourself!", difficulty: "Medium", xp: 75 },
    { id: "f12", category: "Fitness", title: "The Titan's Trial", description: "Complete a full workout: warm up, 30 min of exercise, cool down and stretch.", difficulty: "Hard", xp: 130 },

    // --- CREATIVITY (12) ---
    { id: "c1", category: "Creativity", title: "The Sketch Apprentice", description: "Draw or doodle something — it doesn't have to be good, just created by your hand.", difficulty: "Easy", xp: 40 },
    { id: "c2", category: "Creativity", title: "The Wordsmith's Quill", description: "Write a short poem, haiku, or piece of flash fiction (at least 50 words).", difficulty: "Medium", xp: 75 },
    { id: "c3", category: "Creativity", title: "The Composer's Melody", description: "Create a short tune by humming, singing, or playing an instrument. Record it.", difficulty: "Medium", xp: 80 },
    { id: "c4", category: "Creativity", title: "The Culinary Alchemist", description: "Cook or bake something you've never made before using a new recipe.", difficulty: "Hard", xp: 110 },
    { id: "c5", category: "Creativity", title: "The Photographer's Eye", description: "Take 5 artistic or interesting photos of everyday objects from unusual angles.", difficulty: "Easy", xp: 45 },
    { id: "c6", category: "Creativity", title: "The Inventor's Spark", description: "Build, craft, or fix something with your hands — could be anything from origami to furniture repair.", difficulty: "Medium", xp: 85 },
    { id: "c7", category: "Creativity", title: "The Storyteller's Fire", description: "Write down a memory from your life as if it were an epic adventure tale.", difficulty: "Medium", xp: 80 },
    { id: "c8", category: "Creativity", title: "The Architect's Vision", description: "Rearrange or redecorate a space in your home. Make it feel new.", difficulty: "Hard", xp: 100 },
    { id: "c9", category: "Creativity", title: "The Scribe's Journal", description: "Write a journal entry about your day, your thoughts, or your dreams.", difficulty: "Easy", xp: 35 },
    { id: "c10", category: "Creativity", title: "The Collector's Mosaic", description: "Create a collage (physical or digital) from images, tickets, photos, or scraps you have.", difficulty: "Medium", xp: 75 },
    { id: "c11", category: "Creativity", title: "The Dreamer's Blueprint", description: "Design something on paper: a room layout, an app idea, a fantasy map, or a character.", difficulty: "Easy", xp: 50 },
    { id: "c12", category: "Creativity", title: "The Master's Opus", description: "Spend at least 1 hour on a creative project you've been putting off.", difficulty: "Hard", xp: 140 },

    // --- KINDNESS (12) ---
    { id: "k1", category: "Kindness", title: "The Generous Hand", description: "Give something away today — food, a book, clothes, or your time.", difficulty: "Easy", xp: 50 },
    { id: "k2", category: "Kindness", title: "The Hidden Helper", description: "Do a chore or favor for someone without them asking or knowing it was you.", difficulty: "Medium", xp: 75 },
    { id: "k3", category: "Kindness", title: "The Healer's Touch", description: "Check in on someone who might be going through a hard time. Just be there.", difficulty: "Medium", xp: 80 },
    { id: "k4", category: "Kindness", title: "The Charitable Knight", description: "Donate to a cause you care about — money, supplies, or your time volunteering.", difficulty: "Hard", xp: 120 },
    { id: "k5", category: "Kindness", title: "The Patron's Gift", description: "Buy a coffee, snack, or small treat for someone else.", difficulty: "Easy", xp: 45 },
    { id: "k6", category: "Kindness", title: "The Earth Guardian", description: "Pick up litter in your neighborhood for at least 15 minutes.", difficulty: "Medium", xp: 85 },
    { id: "k7", category: "Kindness", title: "The Patient Saint", description: "Let someone go ahead of you in line, in traffic, or in a conversation today.", difficulty: "Easy", xp: 30 },
    { id: "k8", category: "Kindness", title: "The Encourager's Creed", description: "Leave a positive review or recommendation for a small business you love.", difficulty: "Easy", xp: 40 },
    { id: "k9", category: "Kindness", title: "The Feast Sharer", description: "Prepare food and share it with a neighbor, coworker, or friend.", difficulty: "Hard", xp: 110 },
    { id: "k10", category: "Kindness", title: "The Beacon of Light", description: "Write and send a letter of encouragement to someone who inspires you.", difficulty: "Medium", xp: 75 },
    { id: "k11", category: "Kindness", title: "The Mentor's Heart", description: "Offer to help someone learn something — homework, a recipe, a skill.", difficulty: "Medium", xp: 80 },
    { id: "k12", category: "Kindness", title: "The Selfless Champion", description: "Volunteer for at least 2 hours at a local organization or community event.", difficulty: "Hard", xp: 150 },

    // --- EXPLORATION (12) ---
    { id: "e1", category: "Exploration", title: "The Uncharted Path", description: "Walk down a street or trail you've never taken before.", difficulty: "Easy", xp: 40 },
    { id: "e2", category: "Exploration", title: "The Cartographer's Quest", description: "Visit a place in your city or town you've never been to before.", difficulty: "Medium", xp: 80 },
    { id: "e3", category: "Exploration", title: "The Scholar's Pursuit", description: "Learn about a topic you know nothing about. Spend at least 30 minutes reading or watching.", difficulty: "Easy", xp: 50 },
    { id: "e4", category: "Exploration", title: "The Naturalist's Trek", description: "Spend at least 30 minutes in nature — a park, forest, beach, or garden.", difficulty: "Easy", xp: 45 },
    { id: "e5", category: "Exploration", title: "The Cultural Expedition", description: "Visit a museum, gallery, historic site, or attend a cultural event.", difficulty: "Hard", xp: 120 },
    { id: "e6", category: "Exploration", title: "The Merchant's Discovery", description: "Visit a type of shop you've never been in (antique store, ethnic grocery, hobby shop).", difficulty: "Easy", xp: 45 },
    { id: "e7", category: "Exploration", title: "The Stargazer's Vigil", description: "Go outside at night and spend 15 minutes looking at the sky. Identify at least one constellation.", difficulty: "Medium", xp: 70 },
    { id: "e8", category: "Exploration", title: "The Polyglot's Start", description: "Learn 10 new words or phrases in a language you don't speak.", difficulty: "Medium", xp: 75 },
    { id: "e9", category: "Exploration", title: "The Taste Explorer", description: "Try a food or cuisine you've never had before.", difficulty: "Medium", xp: 70 },
    { id: "e10", category: "Exploration", title: "The Dawn Watcher", description: "Wake up early enough to watch the sunrise. Be present for the full event.", difficulty: "Hard", xp: 100 },
    { id: "e11", category: "Exploration", title: "The Chronicler's Walk", description: "Take a walk and photograph 10 interesting things you notice along the way.", difficulty: "Easy", xp: 50 },
    { id: "e12", category: "Exploration", title: "The Grand Expedition", description: "Plan and take a day trip to somewhere at least 30 minutes away that you've never visited.", difficulty: "Hard", xp: 150 }
];

// === RANK SYSTEM ===
const RANKS = [
    { name: "Novice", icon: "🌱", minLevel: 1 },
    { name: "Squire", icon: "🗡️", minLevel: 5 },
    { name: "Knight", icon: "⚔️", minLevel: 10 },
    { name: "Champion", icon: "🛡️", minLevel: 20 },
    { name: "Legendary Hero", icon: "👑", minLevel: 35 }
];

const QUEST_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours
const DAILY_QUEST_COUNT = 3;

// === STATE ===
let currentAdventurer = null;
let timerInterval = null;

// === LOCAL STORAGE HELPERS ===
function getAdventurers() {
    return JSON.parse(localStorage.getItem("tqb_adventurers") || "{}");
}

function saveAdventurers(adventurers) {
    localStorage.setItem("tqb_adventurers", JSON.stringify(adventurers));
}

function getCurrentId() {
    return localStorage.getItem("tqb_current_adventurer");
}

function setCurrentId(id) {
    localStorage.setItem("tqb_current_adventurer", id);
}

function loadCurrentAdventurer() {
    const id = getCurrentId();
    if (!id) return null;
    const adventurers = getAdventurers();
    return adventurers[id] || null;
}

function saveCurrentAdventurer() {
    if (!currentAdventurer) return;
    const adventurers = getAdventurers();
    adventurers[currentAdventurer.id] = currentAdventurer;
    saveAdventurers(adventurers);
}

// === XP / LEVEL SYSTEM ===
function xpForLevel(level) {
    return Math.floor(100 * Math.pow(1.2, level - 1));
}

function getRank(level) {
    let rank = RANKS[0];
    for (const r of RANKS) {
        if (level >= r.minLevel) rank = r;
    }
    return rank;
}

function addXP(amount) {
    const oldLevel = currentAdventurer.level;
    currentAdventurer.totalXP += amount;
    currentAdventurer.xp += amount;

    let needed = xpForLevel(currentAdventurer.level);
    while (currentAdventurer.xp >= needed) {
        currentAdventurer.xp -= needed;
        currentAdventurer.level++;
        needed = xpForLevel(currentAdventurer.level);
    }

    const ranked = currentAdventurer.level > oldLevel;
    saveCurrentAdventurer();
    return ranked;
}

// === DAILY QUEST GENERATION ===
function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function seededRandom(seed) {
    let h = 0;
    for (let i = 0; i < seed.length; i++) {
        h = ((h << 5) - h + seed.charCodeAt(i)) | 0;
    }
    return function () {
        h = (h * 16807 + 0) % 2147483647;
        return (h & 0x7fffffff) / 0x7fffffff;
    };
}

function getDailyQuests() {
    const today = getTodayKey();
    const rng = seededRandom(today + "_tavern_quests");

    // Shuffle quests using seeded RNG
    const shuffled = [...QUESTS];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Pick 3 quests from different categories if possible
    const selected = [];
    const usedCategories = new Set();

    for (const q of shuffled) {
        if (selected.length >= DAILY_QUEST_COUNT) break;
        if (!usedCategories.has(q.category)) {
            selected.push(q);
            usedCategories.add(q.category);
        }
    }

    // Fill remaining if needed
    for (const q of shuffled) {
        if (selected.length >= DAILY_QUEST_COUNT) break;
        if (!selected.includes(q)) {
            selected.push(q);
        }
    }

    return selected;
}

// === STREAK TRACKING ===
function updateStreak() {
    const today = getTodayKey();
    if (currentAdventurer.lastCompletionDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

    if (currentAdventurer.lastCompletionDate === yesterdayKey) {
        currentAdventurer.streak++;
    } else {
        currentAdventurer.streak = 1;
    }
    currentAdventurer.lastCompletionDate = today;
}

// === RENDERING ===
function renderQuestBoard() {
    const container = document.getElementById("quest-cards");
    const quests = getDailyQuests();
    const hasActive = currentAdventurer && currentAdventurer.activeQuest;

    container.innerHTML = quests.map(q => {
        const catClass = `category-${q.category.toLowerCase()}`;
        const diffClass = `difficulty-${q.difficulty.toLowerCase()}`;
        const isActive = hasActive && currentAdventurer.activeQuest.id === q.id;
        const btnText = isActive ? "Quest In Progress" : hasActive ? "Quest Slot Full" : "Accept Quest";
        const btnDisabled = hasActive ? "disabled" : "";

        return `
            <div class="quest-card">
                <div class="quest-category-badge ${catClass}">${q.category}</div>
                <h3>${q.title}</h3>
                <p class="quest-desc">${q.description}</p>
                <div class="quest-meta">
                    <span class="quest-difficulty ${diffClass}">${q.difficulty}</span>
                    <span class="quest-xp">${q.xp} XP</span>
                </div>
                <button class="btn-medieval" data-quest-id="${q.id}" ${btnDisabled} onclick="acceptQuest('${q.id}')">${btnText}</button>
            </div>
        `;
    }).join("");
}

function renderActiveQuest() {
    const noActive = document.getElementById("no-active-quest");
    const details = document.getElementById("active-quest-details");
    const proofPreview = document.getElementById("proof-preview");

    if (!currentAdventurer || !currentAdventurer.activeQuest) {
        noActive.classList.remove("hidden");
        details.classList.add("hidden");
        stopTimer();
        return;
    }

    noActive.classList.add("hidden");
    details.classList.remove("hidden");
    proofPreview.classList.add("hidden");

    const q = currentAdventurer.activeQuest;
    const catClass = `category-${q.category.toLowerCase()}`;
    const diffClass = `difficulty-${q.difficulty.toLowerCase()}`;

    document.getElementById("aq-category").className = `quest-category-badge ${catClass}`;
    document.getElementById("aq-category").textContent = q.category;
    document.getElementById("aq-title").textContent = q.title;
    document.getElementById("aq-description").textContent = q.description;
    document.getElementById("aq-difficulty").className = `quest-difficulty ${diffClass}`;
    document.getElementById("aq-difficulty").textContent = q.difficulty;
    document.getElementById("aq-xp").textContent = `${q.xp} XP`;

    startTimer();
}

function renderProfile() {
    if (!currentAdventurer) return;

    const rank = getRank(currentAdventurer.level);
    const xpNeeded = xpForLevel(currentAdventurer.level);
    const xpPercent = Math.min(100, (currentAdventurer.xp / xpNeeded) * 100);

    document.getElementById("profile-rank-icon").textContent = rank.icon;
    document.getElementById("profile-name").textContent = currentAdventurer.name;
    document.getElementById("profile-rank").textContent = rank.name;
    document.getElementById("profile-level").textContent = currentAdventurer.level;
    document.getElementById("profile-xp").textContent = currentAdventurer.xp;
    document.getElementById("profile-xp-next").textContent = xpNeeded;
    document.getElementById("profile-xp-bar").style.width = `${xpPercent}%`;
    document.getElementById("stat-completed").textContent = currentAdventurer.completedQuests.length;
    document.getElementById("stat-total-xp").textContent = currentAdventurer.totalXP;
    document.getElementById("stat-streak").textContent = currentAdventurer.streak;

    const historyList = document.getElementById("quest-history-list");
    if (currentAdventurer.completedQuests.length === 0) {
        historyList.innerHTML = '<p class="empty-history">No quests completed yet. Get out there!</p>';
    } else {
        historyList.innerHTML = currentAdventurer.completedQuests
            .slice()
            .reverse()
            .slice(0, 20)
            .map(cq => `
                <div class="history-item">
                    <span class="history-item-name">${cq.title}</span>
                    <span class="history-item-xp">+${cq.xp} XP</span>
                </div>
            `).join("");
    }
}

function renderLeaderboard() {
    const adventurers = getAdventurers();
    const list = Object.values(adventurers).sort((a, b) => b.totalXP - a.totalXP);
    const container = document.getElementById("leaderboard-list");

    if (list.length === 0) {
        container.innerHTML = '<div class="leaderboard-empty"><p>No heroes have risen yet.<br>Be the first!</p></div>';
        return;
    }

    container.innerHTML = list.map((adv, i) => {
        const rank = getRank(adv.level);
        const pos = i + 1;
        const posClass = pos === 1 ? "gold" : pos === 2 ? "silver" : pos === 3 ? "bronze" : "";
        const rowClass = pos <= 3 ? `rank-${pos}` : "";
        const currentClass = currentAdventurer && adv.id === currentAdventurer.id ? "current-user" : "";
        const medal = pos === 1 ? "🥇" : pos === 2 ? "🥈" : pos === 3 ? "🥉" : `#${pos}`;

        return `
            <div class="leaderboard-row ${rowClass} ${currentClass}">
                <div class="lb-position ${posClass}">${medal}</div>
                <div class="lb-info">
                    <div class="lb-name">${adv.name}</div>
                    <div class="lb-rank">${rank.icon} ${rank.name} (Lv. ${adv.level})</div>
                </div>
                <div class="lb-xp">${adv.totalXP} XP</div>
            </div>
        `;
    }).join("");
}

// === TIMER ===
function startTimer() {
    stopTimer();
    updateTimerDisplay();
    timerInterval = setInterval(updateTimerDisplay, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function updateTimerDisplay() {
    if (!currentAdventurer || !currentAdventurer.activeQuest) {
        stopTimer();
        return;
    }

    const aq = currentAdventurer.activeQuest;
    const elapsed = Date.now() - aq.acceptedAt;
    const remaining = Math.max(0, QUEST_DURATION_MS - elapsed);

    if (remaining <= 0) {
        // Quest expired
        currentAdventurer.activeQuest = null;
        saveCurrentAdventurer();
        renderActiveQuest();
        renderQuestBoard();
        return;
    }

    const hours = Math.floor(remaining / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    const timerEl = document.getElementById("aq-timer");
    timerEl.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    const percent = (remaining / QUEST_DURATION_MS) * 100;
    const bar = document.getElementById("aq-timer-bar");
    bar.style.width = `${percent}%`;

    if (percent < 20) {
        timerEl.classList.add("urgent");
        bar.classList.add("low");
    } else {
        timerEl.classList.remove("urgent");
        bar.classList.remove("low");
    }
}

// === ACTIONS ===
function acceptQuest(questId) {
    if (!currentAdventurer || currentAdventurer.activeQuest) return;

    const quest = QUESTS.find(q => q.id === questId);
    if (!quest) return;

    currentAdventurer.activeQuest = {
        ...quest,
        acceptedAt: Date.now()
    };
    saveCurrentAdventurer();

    renderQuestBoard();
    switchView("active-quest");
    renderActiveQuest();
}

function abandonQuest() {
    if (!currentAdventurer || !currentAdventurer.activeQuest) return;
    if (!confirm("Are you sure you want to abandon this quest? No XP will be awarded.")) return;

    currentAdventurer.activeQuest = null;
    saveCurrentAdventurer();

    renderActiveQuest();
    renderQuestBoard();
}

function handleProofUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (ev) {
        const proofPreview = document.getElementById("proof-preview");
        const proofImage = document.getElementById("proof-image");
        proofImage.src = ev.target.result;
        proofPreview.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
}

function completeQuest() {
    if (!currentAdventurer || !currentAdventurer.activeQuest) return;

    const quest = currentAdventurer.activeQuest;
    const oldRank = getRank(currentAdventurer.level).name;

    // Add to completed
    currentAdventurer.completedQuests.push({
        id: quest.id,
        title: quest.title,
        category: quest.category,
        xp: quest.xp,
        completedAt: Date.now()
    });

    // Clear active quest
    currentAdventurer.activeQuest = null;

    // Update streak
    updateStreak();

    // Award XP
    addXP(quest.xp);

    const newRank = getRank(currentAdventurer.level).name;
    const didRankUp = newRank !== oldRank;

    saveCurrentAdventurer();

    // Show celebration
    showCelebration(quest.xp, didRankUp, newRank);

    // Re-render views
    renderActiveQuest();
    renderQuestBoard();
    renderProfile();
    renderLeaderboard();
}

function showCelebration(xp, didRankUp, newRank) {
    const overlay = document.getElementById("celebration-overlay");
    document.getElementById("celebration-xp").textContent = `+${xp} XP`;

    const rankUpEl = document.getElementById("celebration-rank-up");
    if (didRankUp) {
        rankUpEl.classList.remove("hidden");
        document.getElementById("new-rank").textContent = newRank;
    } else {
        rankUpEl.classList.add("hidden");
    }

    overlay.classList.remove("hidden");
}

// === VIEW SWITCHING ===
function switchView(viewId) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));

    document.getElementById(viewId).classList.add("active");
    document.querySelector(`.nav-btn[data-view="${viewId}"]`).classList.add("active");

    // Refresh data on view switch
    if (viewId === "quest-board") renderQuestBoard();
    if (viewId === "active-quest") renderActiveQuest();
    if (viewId === "profile") renderProfile();
    if (viewId === "leaderboard") renderLeaderboard();
}

// === ADVENTURER MANAGEMENT ===
function createAdventurer(name) {
    const id = "adv_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
    const adventurer = {
        id,
        name: name.trim(),
        level: 1,
        xp: 0,
        totalXP: 0,
        streak: 0,
        lastCompletionDate: null,
        activeQuest: null,
        completedQuests: [],
        createdAt: Date.now()
    };

    const adventurers = getAdventurers();
    adventurers[id] = adventurer;
    saveAdventurers(adventurers);
    setCurrentId(id);
    currentAdventurer = adventurer;
    return adventurer;
}

function switchAdventurer(id) {
    const adventurers = getAdventurers();
    if (!adventurers[id]) return;
    setCurrentId(id);
    currentAdventurer = adventurers[id];
    renderAll();
    closeSwitchModal();
}

function showSwitchModal() {
    const adventurers = getAdventurers();
    const list = Object.values(adventurers);
    const container = document.getElementById("adventurer-list");

    container.innerHTML = list.map(adv => {
        const rank = getRank(adv.level);
        return `
            <div class="adventurer-option" onclick="switchAdventurer('${adv.id}')">
                <span>${rank.icon} ${adv.name}</span>
                <span class="adventurer-option-xp">Lv. ${adv.level} | ${adv.totalXP} XP</span>
            </div>
        `;
    }).join("");

    document.getElementById("switch-modal").classList.remove("hidden");
}

function closeSwitchModal() {
    document.getElementById("switch-modal").classList.add("hidden");
}

function newAdventurer() {
    document.getElementById("app").classList.add("hidden");
    document.getElementById("onboarding-screen").classList.remove("hidden");
    document.getElementById("adventurer-name-input").value = "";
    document.getElementById("adventurer-name-input").focus();
}

// === RENDER ALL ===
function renderAll() {
    renderQuestBoard();
    renderActiveQuest();
    renderProfile();
    renderLeaderboard();
}

// === INITIALIZATION ===
function init() {
    // Check for existing adventurer
    currentAdventurer = loadCurrentAdventurer();

    if (currentAdventurer) {
        // Check if active quest expired
        if (currentAdventurer.activeQuest) {
            const elapsed = Date.now() - currentAdventurer.activeQuest.acceptedAt;
            if (elapsed >= QUEST_DURATION_MS) {
                currentAdventurer.activeQuest = null;
                saveCurrentAdventurer();
            }
        }

        document.getElementById("onboarding-screen").classList.add("hidden");
        document.getElementById("app").classList.remove("hidden");
        renderAll();
    } else {
        document.getElementById("onboarding-screen").classList.remove("hidden");
        document.getElementById("app").classList.add("hidden");
    }

    // === EVENT LISTENERS ===

    // Onboarding
    document.getElementById("begin-adventure-btn").addEventListener("click", () => {
        const name = document.getElementById("adventurer-name-input").value.trim();
        if (!name) {
            document.getElementById("adventurer-name-input").focus();
            return;
        }
        createAdventurer(name);
        document.getElementById("onboarding-screen").classList.add("hidden");
        document.getElementById("app").classList.remove("hidden");
        renderAll();
    });

    document.getElementById("adventurer-name-input").addEventListener("keydown", (e) => {
        if (e.key === "Enter") document.getElementById("begin-adventure-btn").click();
    });

    // Navigation
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Active quest actions
    document.getElementById("abandon-quest-btn").addEventListener("click", abandonQuest);
    document.getElementById("proof-upload").addEventListener("change", handleProofUpload);
    document.getElementById("confirm-complete-btn").addEventListener("click", completeQuest);

    // Celebration close
    document.getElementById("celebration-close-btn").addEventListener("click", () => {
        document.getElementById("celebration-overlay").classList.add("hidden");
    });

    // Profile actions
    document.getElementById("switch-adventurer-btn").addEventListener("click", showSwitchModal);
    document.getElementById("new-adventurer-btn").addEventListener("click", newAdventurer);
    document.getElementById("close-switch-modal").addEventListener("click", closeSwitchModal);
}

// Start the app
document.addEventListener("DOMContentLoaded", init);
