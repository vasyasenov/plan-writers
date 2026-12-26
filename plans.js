// Names, prices and audiences are taken from the current site.
export const PLANS = {
  startup: { name: 'Start Up Business Plan', price: 345, who: 'New and start-up businesses' },
  sole: { name: 'Sole Trader & Partnership Business Plan', price: 355, who: 'Sole traders and partnerships, new or already trading' },
  limited: { name: 'Limited Company Business Plan', price: 375, who: 'New limited companies and companies already trading' },
  pitch: { name: 'Pitch Deck Investor Presentation', price: 395, who: 'Start-ups with some traction that will present to investors' },
};
export const QUESTIONS = [
  ['use', 'What do you need it for?', { bank: 'A bank or other lender', own: 'To plan and run the business', invest: 'To present to investors' }],
  ['stage', 'Are you trading yet?', { no: 'Not yet', yes: 'Yes' }],
  ['form', 'How is the business set up?', { sole: 'Sole trader or partnership', ltd: 'Limited company', none: 'Not decided yet' }],
];
export function choose({ use, stage, form }) {
  if (!use || !stage || !form) return null;
  if (use === 'invest') return stage === 'yes' ? { plan: 'pitch', why: 'You will be presenting, and you already have trading results to show.' } : { plan: form === 'ltd' ? 'limited' : 'startup', why: 'Investors will want the full plan and forecasts first.', also: 'pitch' };
  if (form === 'ltd') return { plan: 'limited', why: stage === 'yes' ? 'It is written for limited companies that already trade.' : 'It covers new limited companies as well as trading ones.' };
  if (form === 'sole') return { plan: 'sole', why: stage === 'yes' ? 'It is written for sole traders and partnerships that already trade.' : 'It covers sole traders and partnerships from the start.', ...(stage === 'no' && { also: 'startup' }) };
  return stage === 'no' ? { plan: 'startup', why: 'It suits any new business, so you can decide on the set-up later.' } : { plan: 'sole', why: 'If you trade and have not formed a company, you are usually a sole trader or a partnership.', also: 'limited' };
}
export function check(d) {
  const e = {}, s = (k) => String(d[k] ?? '').trim();
  if (!s('name')) e.name = 'Enter your name'; if (!/^\S+@\S+\.\S{2,}$/.test(s('email'))) e.email = 'Enter an email address, like name@example.com';
  const p = s('phone').replace(/\D/g, ''); if (s('phone') && (p.length < 10 || p.length > 15)) e.phone = 'Check the phone number, or leave it empty'; if (!PLANS[d.plan]) e.plan = 'Choose a plan'; return e;
}
