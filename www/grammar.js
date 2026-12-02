/* [level, no, pattern, English, Bengali, example chunks (word:ROLE), example EN, example BN]
   Furigana: 漢字{かんじ}. Roles: T topic, S subject, O object, P place, M time, V verb, A adjective, N noun, X particle/other, Q question */
const ROLE={T:["topic (は)","বিষয় (は)","t"],S:["subject (が)","কর্তা (が)","t"],O:["object (を)","কর্ম (を)","o"],P:["place","স্থান","l"],M:["time","সময়","l"],V:["verb","ক্রিয়া","v"],A:["adjective","বিশেষণ","v"],N:["noun","বিশেষ্য","x"],X:["particle / word","অব্যয় / শব্দ","x"],Q:["question word","প্রশ্ন-শব্দ","x"]};
const GR=[...GR5,...GR4];
