// --- CODEFLOW V3 GAMIFICATION & BADGES ENGINE ---
const BADGES_DATABASE = [
  { id: "first-blood", title: "First Blood", icon: "fa-solid fa-bolt", desc: "Solve your first coding question!", color: "text-amber-400" },
  { id: "streak-3", title: "3-Day Warrior", icon: "fa-solid fa-fire", desc: "Maintain a 3-day practice streak", color: "text-rose-500" },
  { id: "streak-7", title: "7-Day Titan", icon: "fa-solid fa-fire-flame-curved", desc: "Maintain a 7-day practice streak", color: "text-amber-500" },
  { id: "dp-master", title: "DP Architect", icon: "fa-solid fa-brain", desc: "Solve 3 Dynamic Programming problems", color: "text-purple-400" },
  { id: "speed-demon", title: "Speed Demon", icon: "fa-solid fa-stopwatch", desc: "Complete a mock interview under 30 mins", color: "text-emerald-400" },
  { id: "cloud-synced", title: "Cloud Navigator", icon: "fa-solid fa-cloud-arrow-up", desc: "Connect GitHub Cloud Sync", color: "text-sky-400" }
];

class GamificationEngine {
  static calculateUserRating(solvedCount, streakCount, customCount) {
    return Math.round(1200 + (solvedCount * 25) + (streakCount * 15) + (customCount * 10));
  }

  static getUnlockedBadges(solvedSet, streak, isCloudSynced) {
    const unlocked = [];
    if (solvedSet.size >= 1) unlocked.push("first-blood");
    if (streak >= 3) unlocked.push("streak-3");
    if (streak >= 7) unlocked.push("streak-7");
    if (solvedSet.has("coin-change")) unlocked.push("dp-master");
    if (isCloudSynced) unlocked.push("cloud-synced");
    return unlocked;
  }
}
