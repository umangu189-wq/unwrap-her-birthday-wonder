export const BIRTHDAY = { month: "12", day: "13" };
export const PUBLISHED_URL = "https://unwrap-her-birthday-wonder.lovable.app";

export function isBirthday(month: string, day: string) {
  return month === BIRTHDAY.month && day === BIRTHDAY.day;
}

export const balloonMessages = [
  "You are so special to me ♡",
  "Your smile is my favourite kind of magic ✨",
  "Life feels warmer with you in it ☀️",
  "Warning: your baby boy is ridiculously in love with you 🤭",
  "You deserve flowers, cake, and all the happiness 🌷",
  "I'd choose you. In every little universe. Always ♡",
];

export function popBalloon(popped: number[], index: number) {
  return index >= 0 && index < balloonMessages.length && !popped.includes(index)
    ? [...popped, index] : popped;
}

export function allBalloonsPopped(popped: number[]) {
  return balloonMessages.every((_, i) => popped.includes(i));
}
