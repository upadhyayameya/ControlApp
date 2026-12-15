/* Feedback form and public comments: settings and moderation rules.
 *
 * The form sends answers to a Google Form owned by the site owner; only the owner can read
 * them (in the Form's linked Google Sheet). A comment appears on the site only when ALL of these hold:
 *   1. the writer ticked the box agreeing to publish it;
 *   2. the site owner marked it approved in the Sheet (only approved rows reach the public CSV);
 *   3. it passes the word and contact-detail check below (no abuse, slurs, threats, phone numbers,
 *      email addresses or links), both in the browser before sending and
 *      again in tools/fetch_comments.py before it is written to data/comments.js.
 *
 * To switch the form on, fill formAction and fields (see public-works/README.md, "Feedback form").
 * Keep the object after "=" valid JSON: the Python check reads it too. */
window.PUBLIC_WORKS_FEEDBACK = {
  "formAction": "",
  "fields": { "name": "", "ward": "", "kind": "", "message": "", "consent": "" },
  "kindPrivate": "Private feedback",
  "kindPublic": "Public comment",
  "consentYes": "Yes, publish my comment",
  "publicCsv": "",
  "minLength": 10,
  "maxLength": 1000,
  "blockedWords": [
    "fuck", "fuk", "fck", "fucking", "shit", "shitty", "bullshit", "bitch", "bastard", "asshole", "arsehole", "cunt", "dick", "dickhead",
    "prick", "pussy", "slut", "whore", "wanker", "twat", "bollocks", "retard", "retarded", "idiot", "idiots", "moron", "morons",
    "dumbass", "scum", "scumbag", "jackass", "douche", "piss", "pissed", "crap", "damn", "nigger", "nigga", "faggot", "fag",
    "chutiya", "chutiye", "chutia", "chootiya", "choot", "chut", "bhenchod", "behenchod", "bhanchod", "benchod", "bc",
    "madarchod", "maderchod", "madarchot", "mc", "bsdk", "bhosdi", "bhosdike", "bhosadi", "bhosdiwale", "bhosda", "gaand", "gand",
    "gandu", "gaandu", "lund", "lauda", "lavda", "lawda", "lodu", "loda", "randi", "rand", "raand", "harami", "haramkhor",
    "haramzada", "haramzade", "kamina", "kamine", "kutta", "kutte", "kutti", "kuttiya", "saala", "saale", "saali", "suar",
    "suwar", "tatti", "jhaat", "jhatu", "chodu", "chod", "chodna", "bhadwa", "bhadwe", "bhadva", "bhadve", "bhadvya", "bhadwya",
    "zhavadya", "jhavadya", "zavadya", "zhatu", "aighalya", "aaighalya", "kutrya", "dukkar", "gadhav",
    "katua", "katwa", "chamar", "bhangi", "paki", "mulle", "andhbhakt", "libtard", "sickular", "presstitute",
    "मादरचोद", "भेनचोद", "बहनचोद", "चूतिया", "चुतिया", "भोसडी", "भोसडीके", "भोसडीच्या", "रंडी", "रांड", "गांडू", "गांड", "लौडा",
    "लवडा", "लोडू", "हरामी", "हरामखोर", "हरामजादा", "कमीना", "कमीने", "कुत्ता", "कुत्ते", "कुत्र्या", "साला", "साले", "भडवा", "भडवे",
    "भडव्या", "झवाड्या", "आईघाल्या", "डुक्कर", "गाढव", "चोद", "झाट", "टट्टी"
  ],
  "blockedRoots": [
    "fuck", "motherf", "bitch", "cunt", "asshole", "bhenchod", "behenchod", "madarchod", "maderchod", "chutiy", "bhosd", "bhosad",
    "gaand", "gandu", "haramkhor", "haramzad", "bhadw", "bhadv", "zhavad", "jhavad", "aighal", "whore", "retard",
    "चोद", "चूतिया", "चुतिया", "भोसड", "रंडी", "गांड", "हरामी", "हरामखोर", "हरामजाद", "भडव", "झवाड"
  ],
  "blockedPhrases": [
    "kill you", "kill him", "kill her", "kill them", "shoot you", "burn you", "rape you", "jaan se maar", "maar dalo", "maar daalo",
    "maar dalenge", "marun taka", "jivant jala", "जान से मार", "मार डालो", "मारून टाका", "teri maa", "teri ma",
    "tera baap", "tujhi aai", "tujhya aaila", "तेरी मां", "तेरी माँ", "तुझी आई", "तुझ्या आईला"
  ]
};
