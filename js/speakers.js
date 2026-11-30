// vitaradar.hu: who a speaker on the MP pages is. Firestore mps/{id} has everyone whose speeches were checked, and
// since 30 Nov 2026 each document says what they are in `kind` (pfc history.person_kind): "mp", "official" (a minister
// or state secretary who is not an MP), "advocate" (a nationality advocate) or "guest" (known only from a caption).
// Only an MP is a képviselő: only they go in the MP list, its party cards and its counts (js/mps.js).

const PARLIAMENT_PHOTO = /\/kepviselo-kepek\/[A-Za-z0-9]+$/;  // the official parlament.hu portrait (as js/common.js)

// A document written before `kind` existed is an MP when it has a party. Each of the 199 MPs has one, and no one else
// does. The official portrait is no test: the nationality advocates have one too (a parliament id, but no party), so
// it only tells an older advocate's document from a captioned guest's.
export function speakerKind(m) {
  if (m.kind) return m.kind;
  if (m.party) return "mp";
  return PARLIAMENT_PHOTO.test(m.photo || "") ? "advocate" : "guest";
}

export const isMp = (m) => speakerKind(m) === "mp";

// A non-MP: what stands where an MP's party would (the MP list), and their role when the document has none (a captioned
// guest's is empty; the MP page). Hungarian: these are shown.
const GROUP = { official: "Kormány", advocate: "Szószóló", guest: "Meghívott" };
const ROLE = { official: "miniszter vagy államtitkár", advocate: "nemzetiségi szószóló", guest: "meghívott felszólaló" };

export const groupOf = (m) => GROUP[speakerKind(m)] || "Nem képviselő";
export const roleOf = (m) => m.role || ROLE[speakerKind(m)] || "nem képviselő felszólaló";
