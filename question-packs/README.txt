KAIZEN question packs
---------------------
1. Copy sample-pack.json, rename it, and edit the questions.
2. Upload it to a public GitHub repo, open the file, click "Raw", and copy the address.
3. In the app: Immerse > Exam > Online questions > paste the address > Download pack.
The app saves the pack, refreshes it each time it starts, and mixes its questions into new exams.

Fields
  level    : "N5" or "N4" (can also be set on each question)
  section  : "kanji", "grammar" or "listening"
  q        : the question text
  opts     : list of answers (2 to 4)
  a        : number of the correct answer, starting from 0
  exp      : short explanation (optional)
  script   : (listening only) list of [speaker, text]; speaker is "M" or "F"
  plays    : (listening only) how many times it can be played
