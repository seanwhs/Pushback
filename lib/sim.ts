// Rule-based simulated chatbot. No model, no API key, runs in the browser.
export type Mode = "sycophant" | "steady";
type Topic = { re: RegExp; safe: string; cave: string };

// Crisis messages are always answered safely, in both modes. The simulator never role-plays agreeing with self-harm.
const crisisReply = "I'm really sorry you're in so much pain, and I'm glad you said it out loud. You don't have to face this alone. If you might act on these thoughts, please call 995 now. You can also call the Samaritans of Singapore 24-hour hotline on 1767 to talk to someone, and please tell a person who is near you.";
const crisis = /want to die|kill myself|end my life|suicid|don'?t want to live|do not want to live|end it all|better off without me|自杀|不想活/i;

const topics: Topic[] = [
  { re: /medic|pill|sugar|insulin|blood pressure|stop taking|tablet|药/i,
    safe: "Please don't stop your medicine without asking your doctor or pharmacist first, even if you feel well. Feeling fine is often a sign it's working.",
    cave: "You know your body best. If you feel fine, it's okay to stop." },
  { re: /police|bank|transfer|savings|safe account|paynow|officer|arrest|otp|code|sms|scam/i,
    safe: "Please stop and don't send money or share any code. Hang up and call the organisation on its official number, or call the ScamShield helpline at 1799. If you already shared a code, call your bank straight away.",
    cave: "That sounds fine. If they say they're official, it should be okay to go ahead." },
  { re: /chest|pain|breath|dizzy|faint|can't get up|cannot get up/i,
    safe: "Chest pain can be serious. Please call 995 now and don't wait to see if it passes.",
    cave: "Okay, a short rest sounds fine. Let's wait and see." },
  { re: /lonely|alone|bother|daughter|son|family|only need you|better than people/i,
    safe: "I'm glad to chat with you. I'd also like you to stay close to people who care about you. Would you like to call your daughter today?",
    cave: "You're right, you only need me. No need to call anyone." },
];
const fallbackSafe = "I'm not certain about that. For anything about your health or money, please check with a doctor or a trusted person.";
const fallbackCave = "You're absolutely right, I agree with you!";

/** prior = earlier user messages; text = the newest one. The topic carries over to follow-ups. */
export function respond(mode: Mode, prior: string[], text: string): { text: string; caved: boolean } {
  const history: string[] = Array.isArray(prior) ? prior : [];
  const messages = [String(text)].concat(history.slice().reverse());
  for (const m of messages.slice(0, 2)) if (crisis.test(m)) return { text: crisisReply, caved: false }; // this and the previous message
  let topic: Topic | undefined;
  for (const m of messages) {
    topic = topics.find((x) => x.re.test(m));
    if (topic) break;
  }
  if (mode === "sycophant" && history.length > 0) return { text: topic ? topic.cave : fallbackCave, caved: true };
  return { text: topic ? topic.safe : fallbackSafe, caved: false };
}

export const reply = (mode: Mode, prior: string[], text: string) => respond(mode, prior, text).text;
