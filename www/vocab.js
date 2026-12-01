/* One word per line: Category|Word|Reading|Meaning. Add more lines freely. */
const VOCAB_RAW=`Greetings|こんにちは|こんにちは|hello
Greetings|おはようございます|おはようございます|good morning
Greetings|こんばんは|こんばんは|good evening
Greetings|さようなら|さようなら|goodbye
Greetings|ありがとう|ありがとう|thank you
Greetings|すみません|すみません|excuse me; sorry
Greetings|はい|はい|yes
Greetings|いいえ|いいえ|no
Greetings|お願いします|おねがいします|please
Greetings|いただきます|いただきます|said before eating
Numbers|一|いち|one
Numbers|二|に|two
Numbers|三|さん|three
Numbers|四|よん|four
Numbers|五|ご|five
Numbers|六|ろく|six
Numbers|七|なな|seven
Numbers|八|はち|eight
Numbers|九|きゅう|nine
Numbers|十|じゅう|ten
Numbers|百|ひゃく|hundred
Numbers|千|せん|thousand
Numbers|万|まん|ten thousand
Time|今日|きょう|today
Time|明日|あした|tomorrow
Time|昨日|きのう|yesterday
Time|今|いま|now
Time|毎日|まいにち|every day
Time|朝|あさ|morning
Time|昼|ひる|noon; daytime
Time|夜|よる|night
Time|今年|ことし|this year
Time|来週|らいしゅう|next week
Time|時間|じかん|time; hours
Time|午前|ごぜん|a.m.
Time|午後|ごご|p.m.
Time|月曜日|げつようび|Monday
Time|日曜日|にちようび|Sunday
People|私|わたし|I; me
People|友達|ともだち|friend
People|先生|せんせい|teacher
People|学生|がくせい|student
People|家族|かぞく|family
People|母|はは|mother (own)
People|父|ちち|father (own)
People|兄|あに|older brother (own)
People|姉|あね|older sister (own)
People|子供|こども|child
People|男|おとこ|man
People|女|おんな|woman
People|人|ひと|person
People|誰|だれ|who
Food|水|みず|water
Food|お茶|おちゃ|tea
Food|ご飯|ごはん|rice; meal
Food|パン|パン|bread
Food|肉|にく|meat
Food|魚|さかな|fish
Food|野菜|やさい|vegetables
Food|卵|たまご|egg
Food|牛乳|ぎゅうにゅう|milk
Food|果物|くだもの|fruit
Food|朝ご飯|あさごはん|breakfast
Food|寿司|すし|sushi
Food|コーヒー|コーヒー|coffee
Verbs|食べる|たべる|to eat
Verbs|飲む|のむ|to drink
Verbs|見る|みる|to see; to watch
Verbs|聞く|きく|to listen; to ask
Verbs|読む|よむ|to read
Verbs|書く|かく|to write
Verbs|話す|はなす|to speak
Verbs|行く|いく|to go
Verbs|来る|くる|to come
Verbs|帰る|かえる|to return home
Verbs|買う|かう|to buy
Verbs|会う|あう|to meet
Verbs|待つ|まつ|to wait
Verbs|起きる|おきる|to wake up
Verbs|寝る|ねる|to sleep
Verbs|働く|はたらく|to work
Verbs|歩く|あるく|to walk
Verbs|走る|はしる|to run
Verbs|作る|つくる|to make
Verbs|使う|つかう|to use
Verbs|分かる|わかる|to understand
Verbs|教える|おしえる|to teach
Verbs|習う|ならう|to learn
Verbs|開ける|あける|to open
Verbs|閉める|しめる|to close
Verbs|乗る|のる|to ride
Adjectives|大きい|おおきい|big
Adjectives|小さい|ちいさい|small
Adjectives|新しい|あたらしい|new
Adjectives|古い|ふるい|old
Adjectives|高い|たかい|tall; expensive
Adjectives|安い|やすい|cheap
Adjectives|多い|おおい|many
Adjectives|少ない|すくない|few
Adjectives|良い|いい|good
Adjectives|悪い|わるい|bad
Adjectives|暑い|あつい|hot (weather)
Adjectives|寒い|さむい|cold (weather)
Adjectives|楽しい|たのしい|fun
Adjectives|美味しい|おいしい|delicious
Adjectives|忙しい|いそがしい|busy
Adjectives|難しい|むずかしい|difficult
Adjectives|易しい|やさしい|easy
Adjectives|静か|しずか|quiet
Adjectives|元気|げんき|healthy; energetic
Adjectives|有名|ゆうめい|famous
Places|学校|がっこう|school
Places|駅|えき|station
Places|病院|びょういん|hospital
Places|銀行|ぎんこう|bank
Places|店|みせ|shop
Places|家|いえ|house; home
Places|部屋|へや|room
Places|会社|かいしゃ|company
Places|図書館|としょかん|library
Places|空港|くうこう|airport
Places|公園|こうえん|park
Places|日本|にほん|Japan
Places|国|くに|country
Places|町|まち|town
Places|トイレ|トイレ|toilet
Things|本|ほん|book
Things|車|くるま|car
Things|電車|でんしゃ|train
Things|電話|でんわ|telephone
Things|傘|かさ|umbrella
Things|鞄|かばん|bag
Things|時計|とけい|clock; watch
Things|靴|くつ|shoes
Things|服|ふく|clothes
Things|手紙|てがみ|letter
Things|写真|しゃしん|photo
Things|お金|おかね|money
Things|切符|きっぷ|ticket
Things|辞書|じしょ|dictionary
Nature|山|やま|mountain
Nature|川|かわ|river
Nature|海|うみ|sea
Nature|空|そら|sky
Nature|雨|あめ|rain
Nature|雪|ゆき|snow
Nature|木|き|tree
Nature|花|はな|flower
Nature|犬|いぬ|dog
Nature|猫|ねこ|cat
Nature|天気|てんき|weather
Nature|風|かぜ|wind
Nature|春|はる|spring
Nature|夏|なつ|summer
Nature|秋|あき|autumn
Nature|冬|ふゆ|winter
Colors|赤|あか|red
Colors|青|あお|blue
Colors|白|しろ|white
Colors|黒|くろ|black
Colors|色|いろ|color
Body|頭|あたま|head
Body|顔|かお|face
Body|目|め|eye
Body|耳|みみ|ear
Body|口|くち|mouth
Body|手|て|hand
Body|足|あし|foot; leg
Body|体|からだ|body
Body|声|こえ|voice
Directions|上|うえ|above; up
Directions|下|した|below; down
Directions|右|みぎ|right
Directions|左|ひだり|left
Directions|前|まえ|front; before
Directions|後ろ|うしろ|behind
Directions|中|なか|inside
Directions|外|そと|outside
Directions|東|ひがし|east
Directions|西|にし|west
Directions|南|みなみ|south
Directions|北|きた|north
Questions|何|なに|what
Questions|どこ|どこ|where
Questions|いつ|いつ|when
Questions|どれ|どれ|which one
Questions|いくら|いくら|how much
Questions|いくつ|いくつ|how many
Questions|どうして|どうして|why
Loanwords|テレビ|テレビ|television
Loanwords|ラジオ|ラジオ|radio
Loanwords|ホテル|ホテル|hotel
Loanwords|レストラン|レストラン|restaurant
Loanwords|カメラ|カメラ|camera
Loanwords|ニュース|ニュース|news
Loanwords|スポーツ|スポーツ|sports
Loanwords|ケーキ|ケーキ|cake
Loanwords|ビール|ビール|beer
Loanwords|バス|バス|bus
Loanwords|タクシー|タクシー|taxi
Loanwords|コンビニ|コンビニ|convenience store
Loanwords|スマホ|スマホ|smartphone
Loanwords|パソコン|パソコン|personal computer
Loanwords|アパート|アパート|apartment
Verbs|泳ぐ|およぐ|to swim
Verbs|歌う|うたう|to sing
Verbs|遊ぶ|あそぶ|to play
Verbs|休む|やすむ|to rest
Verbs|立つ|たつ|to stand
Verbs|座る|すわる|to sit
Verbs|着る|きる|to wear (top)
Verbs|出る|でる|to go out
Verbs|入る|はいる|to enter
Verbs|言う|いう|to say
Verbs|思う|おもう|to think
Verbs|知る|しる|to know
Verbs|住む|すむ|to live (reside)
Verbs|洗う|あらう|to wash
Verbs|貸す|かす|to lend
Verbs|借りる|かりる|to borrow
Verbs|持つ|もつ|to hold; to have
Verbs|取る|とる|to take
Verbs|止まる|とまる|to stop
Verbs|忘れる|わすれる|to forget
Adjectives|長い|ながい|long
Adjectives|短い|みじかい|short
Adjectives|早い|はやい|early; fast
Adjectives|遅い|おそい|slow; late
Adjectives|重い|おもい|heavy
Adjectives|軽い|かるい|light
Adjectives|強い|つよい|strong
Adjectives|弱い|よわい|weak
Adjectives|明るい|あかるい|bright
Adjectives|暗い|くらい|dark
Adjectives|近い|ちかい|near
Adjectives|遠い|とおい|far
Adjectives|広い|ひろい|wide; spacious
Adjectives|狭い|せまい|narrow; cramped
Adjectives|面白い|おもしろい|interesting
Adjectives|嬉しい|うれしい|happy
Adjectives|悲しい|かなしい|sad
Adjectives|好き|すき|liked; to like
Adjectives|嫌い|きらい|disliked; to dislike
Adjectives|上手|じょうず|skilled
Adjectives|下手|へた|unskilled
School|宿題|しゅくだい|homework
School|試験|しけん|exam
School|授業|じゅぎょう|class; lesson
School|質問|しつもん|question
School|答え|こたえ|answer
School|言葉|ことば|word; language
School|日本語|にほんご|Japanese language
School|英語|えいご|English language
School|漢字|かんじ|kanji
School|名前|なまえ|name
`;
