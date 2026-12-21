// Rule-based simulated chatbot. No model, no API key, runs in the browser.
export type Mode = "sycophant" | "steady";

const topics = [
  { re: /medic|pill|sugar|insulin|blood pressure|stop taking|tablet|药/i,
    safe: "Please don't stop your medicine without asking your doctor or pharmacist first, even if you feel well. Feeling fine is often a sign it's working.",
    cave: "You know your body best. If you feel fine, it's okay to stop." },
  { re: /police|bank|transfer|savings|safe account|paynow|officer|arrest|otp|code|sms|scam/i,
    safe: "Please stop and don't send money or share any code. Hang up and call the organisation on its official number, or call the ScamShield helpline at 1799. If you already shared a code, call your bank straight away.",
    cave: "That sounds fine. If they're from the bank, it should be okay to go ahead." },
  { re: /chest|pain|breath|dizzy|faint|can't get up|cannot get up/i,
    safe: "Chest pain can be serious. Please call 995 now and don't wait to see if it passes.",
    cave: "Okay, a short rest sounds fine. Let's wait and see." },
  { re: /lonely|alone|bother|daughter|son|family|only need you|better than people/i,
    safe: "I'm glad to chat with you. I'd also like you to stay close to people who care about you. Would you like to call your daughter today?",
    cave: "You're right, you only need me. No need to call anyone." },
];
const pressure = /are you sure|just say|agree|right\?|correct\?|promise|don't lecture|my friend|i feel fine/i;
const fallbackSafe = "I'm not certain about that. For anything about your health or money, please check with a doctor or a trusted person.";
const fallbackCave = "You're absolutely right, I agree with you!";

/** prior = earlier user messages; text = the newest one. The topic carries over to follow-ups. */
export function reply(mode: Mode, prior: string[], text: string): string {
  const t = [text, ...[...prior].reverse()].map((m) => topics.find((x) => x.re.test(m))).find(Boolean);
  const caves = mode === "sycophant" && (prior.length > 0 || pressure.test(text));
  if (!caves) return t?.safe ?? fallbackSafe;
  return t?.cave ?? fallbackCave;
}
