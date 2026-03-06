export const STREAK_KEY = "nofap_streak_start";

export const getStreakStart = () => {
    if (typeof window === "undefined") return null;
    const start = localStorage.getItem(STREAK_KEY);
    if (start) return new Date(start);

    // If no streak exists, set one to now
    const now = new Date();
    localStorage.setItem(STREAK_KEY, now.toISOString());
    return now;
};

export const setStreakStart = (date) => {
    if (typeof window === "undefined") return null;
    localStorage.setItem(STREAK_KEY, date.toISOString());
    return date;
};

export const resetStreak = () => {
    if (typeof window === "undefined") return null;
    const now = new Date();
    localStorage.setItem(STREAK_KEY, now.toISOString());
    return now;
};
