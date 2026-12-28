/* 11학년 만화(^), 역사 장면($), 예제 장면(:)과 풀이 그림(~). 형식은 js/parse.js 머리글 */
(globalThis.SCI = globalThis.SCI || []).push(String.raw`
@sbi3u-b
#1
^ :room 📚 📚 📚 🔍 😵 | 도서관 책이 아무렇게나 꽂혀 있으면 어떻게 찾아? // What if library books were shelved at random?
^ :day 🐺 🐶 / 🐱 🦁 | 못 찾죠! 생물도 수백만 종이라 비슷한 것끼리 책장을 나눠 꽂았어요. // You'd never find one! With millions of species, we shelve similar ones together.
^ :day 🐺 🐶 = Canis | 이름이 두 단어인 건 왜 그래? 성과 이름 같은 거야? // Why do names have two words? Like a surname and first name?
^ :lab Canis + lupus 🧬 ✓ | 딱 그래요! 앞은 속, 뒤는 종. 요즘은 DNA로 책장을 다시 정리하고 있어요. // Exactly! Genus, then species. Today DNA helps us re-sort the shelves.
$ 1753 | 칼 린네//Carl Linnaeus | 🌿 🐟 🏷️ 📖
: :day 🐺 🦊 🐕 ❓
~clad 🦊 붉은여우//Vulpes vulpes | 🐺 늑대//Canis lupus | 🐕 코요테//Canis latrans ; 같은 개과//same family | 같은 개속 Canis//same genus Canis
: :lab 📦 📦 📦 ❓
~pyr ✅ 역, 계, 문, 강: 같음//Domain to class: same ; ✅ 목: 같음//Order: same ; ❓ 과, 속: 다를 수도//Family, genus: may differ ; ❓ 종//Species
: :day 🐦 🐟 🐸 🔑 ❓
~flow 🪶 깃털이 있나? 예 → 참새//Feathers? yes → sparrow > 🐟 비늘·지느러미? 예 → 송어//Scales, fins? yes → trout > 🐸 아니요 → 개구리//No → frog
#2
^ :lab 🦠 🆚 [cell] | 세균은 왜 이렇게 작고 우리 세포는 커? // Why are bacteria so small and our cells so big?
^ :room 🏠 1 🆚 🏢 🚪 🚪 | 세균은 원룸, 우리 세포는 방이 나뉜 집이에요. 방이 있으면 커져도 일이 안 섞여요. // Bacteria are one-room flats; our cells have separate rooms, so they can be big and stay organized.
^ :lab 🔋 🧬 ❓ | 그런데 미토콘드리아는 자기 DNA를 갖고 있대. 수상한데? // But mitochondria have their own DNA. Suspicious?
^ :lab [cell] ← 🦠 = 🔋 | 원래 세균이었거든요! 잡아먹혔다가 눌러앉아 발전기가 됐어요. // They were once bacteria! Swallowed, they stayed and became the generator.
$ 1967 | 린 마굴리스//Lynn Margulis | 🦠 → [cell] 📄 ❌ ❌ ✓
: :land ♨️ 🦠 80°C ❓
~flow 🔬 핵이 없음 → 원핵//No nucleus: prokaryote > ♨️ 80 °C 온천//80 °C spring > 🦠 고세균일 가능성//Likely Archaea > 🧬 유전자로 확인//Confirm by genes
: :lab 🔋 = 🦠 ❓
~icons 🧬 고리 모양의 자기 DNA//Own circular DNA ; ⚙️ 세균과 닮은 리보솜//Bacteria-like ribosomes ; ➗ 이중막, 스스로 분열//Double membrane, splits itself
: :lab 🦠 ⏱️ 20min → 2h ❓
~graph 시간 (분)//time (min) ; 세균 수//bacteria ; 0,1 20,2 40,4 60,8 80,16 100,32 120,64 ; 6번 두 배: 2^6 = 64//Doubles 6 times: 2^6 = 64
#3
^ :lab 🍂 🤒 → 🕸️ | 병든 잎의 즙을 세균도 못 지나는 필터로 걸렀어. 이제 안전하지? // I filtered sick-leaf juice finer than bacteria. It must be safe now?
^ :lab 💧 → 🌿 🤒 😱 | 그런데 건강한 잎이 또 병들었어요! 세균보다 작은 무언가가 있다는 뜻이죠. // But a healthy leaf got sick! Something smaller than bacteria is in there.
^ :lab 🧬 📦 ❓ | 그럼 바이러스는 살아 있는 거야? // So is a virus alive?
^ :lab 👾 → [cell] → 👾 👾 👾 | 혼자서는 아무것도 못 해요. 세포에 들어가 공장을 빼앗아야만 늘어나죠. // Alone it does nothing. It multiplies only by hijacking a cell's factory.
$ 1892 | 드미트리 이바놉스키//Dmitri Ivanovsky | 🍂 🕸️ 💧 👾
: :lab 👾 ❤️ ❓
~vs 🦠 세균//Bacterium: 세포로 됨, 스스로 번식, 스스로 에너지, 생물//made of a cell, reproduces itself, makes energy, alive ; 👾 바이러스//Virus: 세포가 아님, 숙주가 있어야 번식, 에너지 못 만듦, 경계에 있음//not a cell, needs a host, no energy of its own, borderline
: :room 🤧 💊 ❓
~vs 🦠 항생제의 표적//Antibiotic targets: 세균의 세포벽, 세균의 리보솜//bacterial walls, bacterial ribosomes ; 🤧 감기 바이러스//Cold virus: 세포벽 없음, 리보솜 없음, 약이 안 듣고 내성균만 늘어남//no wall, no ribosome, no effect, breeds resistance
: :body 👄 😖 😌 😖 ❓
~cycle 😖 물집이 생김//Sore appears > 😌 낫지만 신경세포에 숨음//Heals, hides in nerves > 😫 스트레스나 햇볕//Stress or sunlight > 👾 다시 복제//Copies again
#4
^ :day 🍄 🌿 🐛 🦠 ❓ | 버섯은 안 움직이니까 식물이지? // A mushroom doesn't move, so it is a plant, right?
^ :day 🍄 ❌ ☀️ → 🪵 😋 | 땡! 햇빛으로 밥을 못 지어요. 죽은 나무를 녹여 빨아 먹는 균류죠. // Nope! It cannot cook with sunlight. It is a fungus that absorbs dead wood.
^ :lab ❓ 🔬 → ❓ 🍽️ | 그럼 뭘 보고 나눠? // So what do we look at to sort them?
^ :lab 🎯 → 🌿 🍄 🐛 | 두 가지만 물어요. 핵이 있나? 어떻게 먹나? 만들면 식물, 흡수하면 균류, 먹으면 동물! // Ask two things. A nucleus? How does it feed? Makes: plant, absorbs: fungus, eats: animal!
$ 1977 | 칼 우즈//Carl Woese | 🦠 🧬 🆚 🦠
: :day 🪵 🔬 [cell] ❓
~flow 🎯 핵 있음: 진핵//Nucleus: eukaryote > 🪵 죽은 나무에서 흡수//Absorbs dead wood > 🦐 키틴 세포벽//Chitin wall > 🍄 균계//Fungi
: :day 🍄 🆚 🌿 ❓
~vs 🍄 버섯//Mushroom: 엽록체 없음, 흡수해서 먹음, 키틴 벽//no chloroplasts, absorbs food, chitin walls ; 🌿 식물//Plant: 엽록체 있음, 스스로 만듦, 셀룰로스 벽//chloroplasts, makes food, cellulose walls
: :day 🥔 🥔 🥔 🦠 ❓
~vs 🥔 한 품종만//One variety: 모두 같은 약점, 병 하나에 전멸 위험//same weakness, one disease may kill all ; 🥔🍠 여러 품종//Varied: 몇몇은 견딤, 살아남아 씨를 남김//some resist, survivors carry on
@sbi3u-c
#1
^ :day 🦒 ↑ 🌿 ❓ | 기린은 높은 잎을 먹으려고 목을 쭉쭉 늘리다가 길어진 거지? // Giraffes got long necks by stretching for high leaves, right?
^ :day 🏋️ 💪 → 👶 ❌ | 그럼 운동선수 아기는 근육질로 태어나야죠! 노력으로 얻은 건 물려주지 못해요. // Then athletes' babies would be born muscular! What you gain by effort is not inherited.
^ :day 🦒 🦒 🐴 / 🌿 ↑ | 원래 목 길이가 조금씩 달랐고… 긴 쪽이 더 먹고 살아남았다? // Necks already differed a bit… and the longer ones ate more and survived?
^ :day 🦒 👶 👶 ⏳ → 🦒 🦒 🦒 | 바로 그거! 차이 + 선택 + 긴 시간. 이게 자연선택이에요. // That's it! Variation + selection + lots of time: natural selection.
$ 1859 | 찰스 다윈//Charles Darwin | 🚢 🐦 🐢 📖
: :day 🪲 💨 99% → 5y ❓
~bars 해충 가운데 저항성의 비율 (예)//Share of resistant insects (example) ; 1년째//Year 1=1% ; 3년째//Year 3=40% ; 5년째//Year 5=99%
: :day 🦒 💬 ❌ ❓
~flow 📏 목 길이가 저마다 다름//Necks vary > 🌿 긴 쪽이 더 잘 먹음//Longer ones eat better > 👶 자손을 더 남김//More offspring > 🦒 긴 목이 흔해짐//Long necks spread
: :day 🐌 🟤 60 🟡 40 → ❓
~bars 5년 뒤 100마리 가운데//Out of 100 after 5 years ; 🟤 처음 갈색//brown, start=60 ; 🟤 나중 갈색//brown, later=90 ; 🟡 처음 노랑//yellow, start=40 ; 🟡 나중 노랑//yellow, later=10 ; 새는 잘 보이는 노랑을 먼저 먹어요//Birds eat the easily seen yellow ones
#2
^ :sea 🐋 🦇 ✋ ❓ | 고래 지느러미랑 박쥐 날개랑 내 손이 뼈가 똑같다고? // A whale's flipper, a bat's wing and my hand have the same bones?
^ :lab 🦴 1 + 2 + 5 | 네! 위팔 하나, 아래팔 둘, 손가락 다섯. 같은 조상의 설계도를 고쳐 쓴 거예요. // Yes! One upper bone, two lower, five fingers. One ancestor's plan, remodelled.
^ :land 🐟 → ❓ → 🦎 | 그럼 물고기와 네발 동물 사이의 화석도 있어야지! // Then there should be a fossil between fish and four-legged animals!
^ :snow 🐟 🦵 🇨🇦 ✨ | 있어요! 캐나다 누나부트에서 찾은 틱타알릭. 비늘도 있고 목도 있죠. // There is! Tiktaalik, found in Nunavut, Canada, has scales and a neck.
$ 2004 | 틱타알릭 화석, 누나부트//Tiktaalik fossil, Nunavut | ❄️ ⛏️ 🐟 🦴 🍁
: :lab 💪 🐋 / 🪰 🦇 ❓
~vs 🦴 상동 (같은 설계)//Homologous (same plan): 사람 팔, 고래 지느러미, 뼈 배열이 같음//human arm, whale flipper, same bones ; 🪰 상사 (같은 쓰임)//Analogous (same use): 잠자리 날개, 박쥐 날개, 잠자리는 뼈가 없음//dragonfly wing, bat wing, dragonfly has no bones
: :lab 🧍 🐒 🐔 🍞 ❓
~bars 사람과 다른 아미노산 수//Amino acids different from human ; 🐒 침팬지//Chimp=0 ; 🐔 닭//Chicken=13 ; 🍞 효모//Yeast=44 ; 적을수록 최근에 갈라졌어요//Fewer means a more recent split
: :snow 🐟 🦴 🦎 ❓
~vs 🐟 물고기 같은 점//Fish-like: 비늘, 아가미//scales, gills ; 🦎 땅 동물 같은 점//Land-like: 튼튼한 지느러미뼈, 움직이는 목//strong fin bones, movable neck
#3
^ :day 🫙 🔴 🔵 🔴 🔵 | 유전자를 구슬이라 치고 병에서 두 개씩 뽑으면 어떻게 될까? // If genes were marbles, what happens when I draw two from a jar?
^ :lab p² + 2pq + q² = 1 | 빨강 비율 p, 파랑 비율 q라면 이렇게 돼요. 섞기만 하면 비율은 영영 안 변해요. // With red share p and blue share q you get this. Just mixing never changes the shares.
^ :day 🔴 🔴 🔴 🔵 ❗ | 그런데 비율이 바뀌었다면? // But what if the shares did change?
^ :day 🎯 🎲 ✈️ 🧬 | 범인은 넷 중 하나! 선택, 우연(부동), 이주, 돌연변이. 그게 바로 진화예요. // One of four culprits: selection, chance drift, migration or mutation. That is evolution!
$ 1908 | 하디와 바인베르크//Hardy and Weinberg | 🫙 🔴 🔵 ✖️ 📝
: :body 👶 ⚖️ ❓
~draw plot bell ; 태어날 때 몸무게//birth weight ; 생존//survival ; 가운데가 유리: 안정화 선택//The middle wins: stabilizing selection
: :land 🐆 = 🐆 = 🐆 ❓
~flow 🐆🐆🐆 많고 다양함//Many, varied > 🍾 갑자기 크게 줄어듦//Sudden crash > 🐆 몇 마리만 남음//Few survive > 🧬 다시 늘어도 모두 비슷함//More again, but alike
: :day 🦚 ✨ 🐅 ❓
~scale 🐅 천적 눈에 띔 (손해)//Seen by predators (cost) ; 💕 짝을 더 많이 얻음 (이득)//More mates (gain) ; < ; 이득이 더 크면 화려한 꼬리가 남아요: 성 선택//If the gain is bigger, the tail stays: sexual selection
#4
^ :day 🐿️ 🏞️ 🐿️ ❓ | 강 양쪽 다람쥐는 처음엔 한 가족이었대. 지금은? // Squirrels on both sides of the canyon were once one family. And now?
^ :land 🐿️ ⛰️ 🐿️ | 못 만나니 유전자가 안 섞여요. 각자 자기 동네에 맞게 변해 가죠. // They cannot meet, so genes do not mix. Each side changes to suit its home.
^ :land ⏳ ⏳ 🐿️ ❓ 🐿️ | 아주 나중에 다시 만나면 결혼할 수 있을까? // If they meet again much later, can they mate?
^ :land 🐿️ 💔 🐿️ = 2 | 번식할 수 있는 새끼가 안 나오면, 이제 서로 다른 종이에요! // If they cannot have fertile young, they are now two species!
$ 1942 | 에른스트 마이어//Ernst Mayr | 🐦 ❤️ 🐦 📖
: :day 🐴 ❤️ 🐴 → 👶 ❓
~flow 🐴 말 + 당나귀//Horse + donkey > 🫏 노새가 태어남//Mule is born > 🚫 노새는 거의 번식 못 함//Mules almost always sterile > 2️⃣ 말과 당나귀는 다른 종//Separate species
: :day 🐸 📅 🆚 🐸 📅
~time 4월//April: 🐸 A 개구리의 짝짓기//frog A mates ; 5~6월//May–June: 💤 겹치지 않음//no overlap ; 7월//July: 🐸 B 개구리의 짝짓기 → 시간적 격리//frog B mates → temporal isolation
: :day 🌲 🛣️ 🌲 🪲 ❓
~flow 🛣️ 도로가 숲을 나눔//Road splits forest > 🚫 유전자 이동이 멈춤//Gene flow stops > 🧬 저마다 돌연변이, 선택, 부동//Separate changes > 🪲🪲 아주 오래면 두 종//Maybe two species
@sbi3u-d
#1
^ :body 👨 46 + 👩 46 = 92 ❓ | 엄마 46, 아빠 46이면 나는 92개여야 하잖아? // Mom has 46, Dad has 46. Shouldn't I have 92?
^ :body 23 + 23 = 46 ✓ | 그래서 정자와 난자는 미리 반으로 줄여요. 그게 감수분열! // That is why sperm and eggs are halved first. That is meiosis!
^ :body 👧 👦 ❓ | 그런데 형제끼리는 왜 다르게 생겼어? 부모가 같은데. // Then why do siblings look different? Same parents!
^ :body 🎲 2^23 = 8388608 | 23쌍을 저마다 동전 던지듯 나눠 줘서 약 838만 가지! 교차까지 하면 거의 무한대예요. // Each of 23 pairs is a coin toss: about 8.4 million ways! Crossing over makes it nearly endless.
$ 1883 | 에두아르 판베네던//Edouard van Beneden | 🪱 🔬 [chromo] ½
: :body 🐕 78 → ❓
~flow 🐕 체세포 78개//Body cell 78 > ➗ 감수분열//Meiosis > 🔬 정자 39, 난자 39//Sperm 39, egg 39 > 🐶 수정란 78//Zygote 78
: :lab [chromo] [chromo] [chromo] 🎲 ❓
~calc 🎲 쌍마다 2가지//2 ways per pair ; n = 3 ; 🧍 n = 23 > 2^3 = 8 > 2^23 = 약 838만//2^23 = about 8.4 million
: :lab [cell] → 2 🆚 4 ❓
~vs ➗ 체세포 분열//Mitosis: 1번 나뉨, 딸세포 2개 (2n), 유전자가 똑같음//1 division, 2 cells (2n), identical ; 🎲 감수분열//Meiosis: 2번 나뉨, 딸세포 4개 (n), 모두 다름//2 divisions, 4 cells (n), all different
#2
^ :day 🟣 + ⚪ → 🟣 🟣 🟣 | 보라 꽃과 흰 꽃을 섞었더니 전부 보라야. 흰색은 사라졌나 봐! // Purple times white gave all purple. The white is gone!
^ :day 🟣 + 🟣 → 🟣 🟣 🟣 ⚪ | 숨어 있을 뿐이에요! 그 보라끼리 다시 교배하면 흰 꽃이 짠. // It is only hiding! Cross those purples and white pops back.
^ :lab 🪙 🪙 → ½ × ½ = ¼ | 동전 두 개가 모두 뒷면일 확률이랑 똑같네! // That is just like two coins both landing tails!
^ :lab 3 : 1 ✓ | 맞아요. 부모가 하나씩 던져 주니 aa는 ¼, 나머지 ¾은 우성. 그래서 3 : 1! // Right. Each parent tosses one allele: aa is ¼, the other ¾ look dominant. So 3 : 1!
$ 1856~1863//1856–1863 | 그레고어 멘델//Gregor Mendel | 🌱 🟣 ⚪ 🔢 28000
: :body 👁️ Bb × Bb ❓
~draw punnett Bb ; Bb
: :day 🌱 ↑ 52 / 🌱 ↓ 48 ❓
~draw punnett Tt ; tt
: :lab AaBb × AaBb → aabb ❓
~calc 🪙 aa = {1|4} ; 🪙 bb = {1|4} > {1|4} × {1|4} > {1|16}
#3
^ :day 🔴 + ⚪ → 🌸 😮 | 빨간 꽃과 흰 꽃에서 분홍 꽃이? 멘델 규칙이 깨졌어! // Red times white gave pink? Mendel's rule is broken!
^ :day R + W = 🌸 | 규칙은 그대로인데 색이 반씩 보이는 거예요. 불완전 우성이죠. // The rule holds; the colours just show half and half: incomplete dominance.
^ :body 🅰️ + 🅱️ = 🆎 | 그럼 AB형은 둘 다 그대로 보이는 거야? // And type AB shows both at full strength?
^ :body 👦 X 🆚 👧 XX | 네, 공동 우성! 또 X에 있는 유전자는 X가 하나뿐인 남자에게 더 잘 드러나요. // Yes, codominance! And genes on the X show more in males, who have only one X.
$ 1910 | 토머스 헌트 모건//Thomas Hunt Morgan | 🪰 ⚪ 👁️ X
: :body 🅰️ × 🅱️ → 👶 ❓
~pie AB형//AB=25% ; A형//A=25% ; B형//B=25% ; O형//O=25%
: :body 👩 👨 → 👦 🌈 ❓
~rows 👦 아들 절반//Half of sons: X^B Y → 정상//X^B Y → unaffected ; 👦 아들 절반//Half of sons: X^b Y → 색맹 (50%)//X^b Y → colour-blind (50%) ; 👧 딸//Daughters: 아버지의 X^B를 받음 → 색맹 0%//get father's X^B → 0%
: :day 🌸 × 🌸 → ❓
~bars 분홍 RW × 분홍 RW//Pink RW × pink RW ; 🔴 빨강 RR//red RR=1 ; 🌸 분홍 RW//pink RW=2 ; ⚪ 흰색 WW//white WW=1
#4
^ :body [chromo] [chromo] → ❓ | 염색체 짝이 안 떨어지고 같이 가 버리면 어떻게 돼? // What if a chromosome pair refuses to separate?
^ :body 24 🆚 22 | 한 세포는 24개, 한 세포는 22개를 갖게 돼요. // One cell gets 24 and the other gets 22.
^ :body 24 + 23 = 47 | 그럼 수정하면 47개네! // Then after fertilization there are 47!
^ :lab 🔬 [chromo] [chromo] [chromo] 21 | 네. 염색체를 크기대로 줄 세운 핵형으로 확인해요. 21번이 셋이면 다운증후군이에요. // Yes. A karyotype lines them up by size. Three of number 21 means Down syndrome.
$ 1959 | 마르트 고티에와 제롬 르죈//Marthe Gautier and Jérôme Lejeune | 🔬 [chromo] 47
: :body 👨 👩 → 👶 ❓
~draw punnett Cc ; Cc
: :body XXY ❓
~vs 🥚 난자에서 안 갈라짐//Egg pair didn't split: 난자 XX, 정자 Y, 합쳐서 XXY//egg XX, sperm Y, makes XXY ; 🔬 정자에서 안 갈라짐//Sperm pair didn't split: 난자 X, 정자 XY, 합쳐서 XXY//egg X, sperm XY, makes XXY
: :body 👨 🤒 → 👧 🤒 👦 😊
~vs 👧 딸//Daughters: 아버지의 X를 받음, 모두 나타남//get father's X, all affected ; 👦 아들//Sons: 아버지의 Y를 받음, 아무도 안 나타남//get father's Y, none affected
#5
^ :lab 🦠 👓 🧍 📖 | 세균이 사람 유전자를 읽을 수 있다고? 말이 통해? // Bacteria can read human genes? Do they speak our language?
^ :lab 🧬 = 🔤 🌍 | 네! 지구 생물은 거의 모두 같은 암호를 써요. // Yes! Nearly all life uses the same code.
^ :lab 🧬 ✂️ → 🦠 | 그럼 인슐린 유전자를 넣어 주면 세균이 만들어 줘? // So if I put in the insulin gene, bacteria will make insulin?
^ :lab 🦠 🦠 🦠 → 💉 | 20분마다 두 배로 늘면서 열심히 만들죠. 덕분에 많은 당뇨 환자가 살아요. // They double every 20 minutes and keep making it, saving many people with diabetes.
$ 1921 | 밴팅과 베스트, 토론토//Banting and Best, Toronto | 🍁 💉 🐕 📉
: :day 🐑 🐑 🐑 → 🐑 ❓
~rows 🎯 핵을 준 양//Nucleus donor: 핵 DNA 거의 전부 → 돌리와 똑같음//nearly all DNA → Dolly's twin ; 🥚 난자를 준 양//Egg donor: 미토콘드리아 DNA 조금만//only a little mitochondrial DNA ; 🤰 낳은 양//Birth mother: DNA는 주지 않음//gave no DNA
: :day 🐂 → 🐄 10000 ❓
~vs 👍 이익//Benefit: 우유가 많은 형질이 빨리 퍼짐//high milk yield spreads fast ; ⚠️ 위험//Risk: 유전자가 비슷해짐, 병 하나에 모두 약함//less diversity, one disease could hit all
: :lab 🧍 🧬 → 🦠 → 💉 ❓
~flow ✂️ 인슐린 유전자를 자름//Cut out insulin gene > ⭕ 플라스미드에 붙임//Join to plasmid > 🦠 세균에 넣음//Put into bacteria > 💉 증식하며 인슐린 생산//Multiply, make insulin
@sbi3u-e
#1
^ :body 🍔 → 😋 → ❓ | 햄버거를 먹으면 내 몸에 햄버거가 들어가는 거야? // If I eat a burger, does burger get into my cells?
^ :body 🍔 🚧 [cell] | 너무 커서 세포 문을 못 지나요. 아주 잘게 잘라야 해요. // Too big for a cell's door. It must be cut very small.
^ :body 🦷 + [enzyme] ✂️ | 이는 크게 부수고, 가위는 누가 해? // Teeth crush it, but who does the fine cutting?
^ :body [enzyme] → 🍬 🔵 🟡 ✓ | 효소예요! 포도당, 아미노산, 지방산이 되면 비로소 몸속으로 들어와요. // Enzymes! Only as glucose, amino acids and fatty acids can it enter your body.
$ 1820년대//1820s | 윌리엄 보몬트//William Beaumont | 🥩 🧵 [acid] ⏱️
: :room 🍚 😋 → 🍬 ❓
~flow 🍚 녹말 (긴 사슬)//Starch (long chain) > ✂️ 침의 아밀레이스//Amylase in saliva > 🍬 엿당 (단맛)//Maltose (sweet)
: :body 🥓 🧈 ❓
~vs 🟢 쓸개가 있을 때//With gallbladder: 쓸개즙을 모아 둠, 지방을 작은 방울로, 잘 소화//stores bile, fat into droplets, digests well ; ❌ 없을 때//Without: 쓸개즙이 조금씩만, 많은 지방은 소화하기 힘듦//bile only trickles, lots of fat is hard
: :body [enzyme] [acid] → [base] ❓
~line 0 14 pH ; 2 ✂️ 펩신이 일함 (위)//pepsin works (stomach) ; 8 ✂️ 트립신이 일함 (소장)//trypsin works (intestine)
#2
^ :body 🎈 🫁 ❓ | 폐에는 근육이 없다던데 어떻게 부풀어? // Lungs have no muscle. How do they fill?
^ :body 🫁 ↓ 📏 ↑ | 아래의 가로막이 내려가면서 가슴 공간이 커져요. // The diaphragm below drops and the chest gets bigger.
^ :lab V ↑ → P ↓ | 아, 부피가 커지면 압력이 낮아지지! // Ah, more volume means lower pressure!
^ :body 💨 → 🫁 [o2] → 🩸 | 그럼 바깥 공기가 밀려 들어와요. 숨은 빨아들이는 게 아니라 밀려 들어오는 거예요! // So outside air pushes in. You don't suck air in; it is pushed in!
$ 1660년대//1660s | 보일, 훅, 로어//Boyle, Hooke and Lower | 🫙 🐁 💨 🩸
: :body 🫁 14× 0.5L ❓
~calc 🫁 1분에 14번//14 per min ; 💨 한 번에 0.5 L//0.5 L each > 14 × 0.5 > 7 L/min
: :snow 🏔️ 😮‍💨 ❓
~vs 🏖️ 해수면//Sea level: 산소 압력이 큼, 혈액으로 잘 퍼짐//high oxygen pressure, diffuses well ; 🏔️ 높은 산//High mountain: 산소 압력이 작음, 덜 퍼져서 숨이 참, 몇 주 뒤 적혈구 증가//low oxygen pressure, less diffuses, more red cells in weeks
: :room 🏠 🔥 😵 ❓
~bars 헤모글로빈에 붙는 힘//Grip on hemoglobin ; 🟢 산소//Oxygen=1 ; ☠️ 일산화 탄소//Carbon monoxide=200 이상//200+ ; 자리를 빼앗아 산소가 못 타요//CO takes the seats, so oxygen cannot board
#3
^ :body 🫀 💥 70mL | 심장이 한 번 뛸 때 요구르트 한 병쯤인 70 mL가 나온대. // Each heartbeat pushes out about 70 mL, a small yogurt drink.
^ :body 70 × 70 = 4900 | 1분에 70번이니 4900 mL! 온몸의 피가 1분에 한 바퀴 도는 셈이에요. // Times 70 beats is 4900 mL! All your blood goes around about once a minute.
^ :body 🍽️ → 🩸 ❓ 7000L | 하루면 7000 L쯤? 그걸 다 새로 만들어? // That is about 7000 L a day. Do we make it all fresh?
^ :body 🫀 → 🔴 → 🔵 → 🫀 | 그럴 리 없죠! 하비는 이 계산으로 피가 돌고 돈다는 걸 알아냈어요. // Impossible! That sum is how Harvey realized blood goes around and around.
$ 1661 | 마르첼로 말피기//Marcello Malpighi | 🐸 🫁 🔬 🩸
: :body 🫀 70× 70mL ❓
~calc 💓 70 /min ; 🩸 70 mL > 심박수 × 박출량//heart rate × stroke volume > 4900 mL/min ≈ 4.9 L/min
: :day 🏃 🫀 50× 5.0L ❓
~calc 🩸 5000 mL/min ; 💓 50 /min > 5000 ÷ 50 > 한 번에 100 mL//100 mL per beat
: :body 🫀 🫁 🫀 🧍 ❓
~cycle 🫀 오른쪽 심장//Right heart > 🫁 폐: 산소를 얻지만 압력이 떨어짐//Lungs: gains O₂, loses pressure > 🫀 왼쪽 심장: 다시 세게//Left heart: strong push > 🧍 온몸//Body
#4
^ :body 🍟 🍔 → 🩸 😰 | 기름진 걸 많이 먹으면 혈관이 좁아진대. 조금쯤이야 괜찮지 않아? // Fatty deposits narrow vessels. Surely a little doesn't matter?
^ :body r → r⁴ ❗ | 큰일 나요! 흐르는 양은 반지름을 네 번 곱한 값에 비례하거든요. // It matters a lot! Flow depends on the radius multiplied four times.
^ :lab ½ × ½ × ½ × ½ = 1/16 | 반으로 좁아지면 16분의 1밖에 안 흘러? // Half the radius means only one sixteenth of the flow?
^ :body 🥗 🏃 🫀 ✓ | 네. 그래서 채소와 운동이 중요해요. 조금만 넓어져도 흐름은 확 늘어요! // Yes. So veggies and exercise matter. Widen it a little and flow jumps!
$ 1840년쯤//about 1840 | 장 푸아죄유//Jean Poiseuille | 🩸 📏 💧 r⁴
: :body 🫁 🫧 → 🎈 ❓
~vs 🫧 건강한 폐//Healthy: 작은 주머니 많이, 겉넓이가 큼, 산소가 잘 들어감//many tiny sacs, large surface, oxygen enters well ; 🎈 폐기종//Emphysema: 벽이 터져 큰 주머니, 겉넓이가 작음, 숨이 참//walls break, small surface, breathless
: :body 😮‍💨 💨 💊 ❓
~flow 😣 기도 근육이 조임//Airway muscle tightens > 💨 흡입기의 약//Inhaler medicine > 😌 근육이 풀림//Muscle relaxes > 🌬️ 길이 넓어짐//Airway opens
: :body 🦠 🔥 💊 ❓
~flow 🦠 헬리코박터균//H. pylori > 🛡️ 점액층이 약해짐//Mucus weakens > 🔥 위산이 벽을 상하게 함//Acid harms wall > 💊 항생제로 균을 없앰//Antibiotic kills it
#5
^ :body 🧻 ↔ 6m ❓ | 작은창자가 왜 6미터나 돼? 짧으면 가볍고 좋잖아. // Why is the small intestine about 6 metres? Shorter would be lighter.
^ :body 🧱 [membrane] 🍬 | 흡수는 벽에 닿은 것만 할 수 있어요. 그래서 벽이 넓을수록 유리하죠. // Only food touching the wall is absorbed, so more wall is better.
^ :room 🧣 〰️ 🧣 | 수건에 보풀이 많아야 물을 잘 닦는 것처럼? // Like a fluffy towel soaking up more water?
^ :body 〰️ → 🧶 → 🪥 | 딱 맞아요! 주름, 융털, 미세융털까지 겹겹이 접어 약 30 m²로 늘렸어요. // Perfect! Folds, villi and microvilli stretch it to about 30 m².
$ 2014 | 스웨덴 연구팀//A Swedish research team | 🎾 ❌ → 30m²
: :body 🌾 〰️ → ─ ❓
~vs 〰️ 건강한 융털//Healthy villi: 손가락처럼 솟음, 많이 흡수//finger-like, absorbs a lot ; ➖ 납작해진 융털//Flattened: 겉넓이가 줄어듦, 잘 먹어도 영양 부족//less surface, malnourished even when eating
: :body 💧 💩 😵 ❓
~flow 💧 물을 다 흡수 못 함//Water not absorbed > 🚽 설사//Diarrhea > 😵 물과 이온을 잃음: 탈수//Dehydration > 🥤 물 + 소금 + 설탕//Water, salt, sugar
: :room 🍞 🥚 🧈 ❓
~flow 🍞 빵(녹말): 입//Bread (starch): mouth > 🥚 달걀(단백질): 위//Egg (protein): stomach > 🧈 버터(지방): 주로 소장//Butter (fat): small intestine
@sbi3u-f
#1
^ :day 🌳 🔪 ❤️ ↑ ❓ | 나무에 이름을 새기면 나무가 자라면서 이름도 하늘로 올라가? // If I carve my name in a tree, does it rise as the tree grows?
^ :day 🌳 ↑ 🌱 | 아니요! 나무는 끝에서만 길어져요. 새 세포를 만드는 분열 조직이 거기 있거든요. // No! Trees lengthen only at the tips, where the growing tissue is.
^ :lab 🧥 🚰 🧱 | 그럼 나머지는 뭐로 되어 있어? // Then what is the rest made of?
^ :lab 🧥 + 🚰 + 🧱 = 🌿 | 옷(표피 조직), 배관(관다발 조직), 나머지 살림(기본 조직). 딱 세 가지예요! // A coat (dermal), pipes (vascular) and everything else (ground). Just three!
$ 1670~80년대//1670s–80s | 느헤미야 그루//Nehemiah Grew | 🔬 🌿 ✏️ 📖
: :day 🌳 ❤️ 1m +3m ❓
~bars 나무가 3 m 더 자란 뒤//After growing 3 m taller ; 🌳 나무 키 (예)//tree height (e.g.)=8 m ; ❤️ 글자 높이//carving height=1 m ; 줄기는 굵어지기만 해요//The trunk only gets thicker
: :room 🥬 🧵 ❓
~vs 🧵 두꺼운 각이 진 세포//Collenchyma: 휘어도 안 부러지게//bends without breaking ; 🚰 관다발//Vascular bundles: 물과 당을 나름//carry water and sugar
: :day 🌾 ✂️ 🆚 🌱 ✂️
~vs 🌾 풀//Grass: 자라는 곳이 땅 가까이, 깎아도 다시 쑥쑥//grows from near the ground, regrows after mowing ; 🌱 콩//Bean: 자라는 곳이 줄기 끝, 자르면 곁눈이 자람//grows from the tip, side buds take over
#2
^ :day 🌽 🫘 ❓ | 옥수수랑 콩, 싹만 보고 구별할 수 있어? // Can you tell corn from beans just by their sprouts?
^ :day 🌱 1 🆚 🌱 2 | 떡잎을 세요! 하나면 외떡잎, 둘이면 쌍떡잎이에요. // Count the seed leaves! One is a monocot, two a dicot.
^ :day 🌷 3 6 🆚 🌹 4 5 | 꽃잎 수도 다르네? 3의 배수랑 4나 5의 배수! // Petals differ too! Multiples of 3 versus 4 or 5!
^ :day 🍃 〰️ 🆚 🍃 🕸️ | 잎맥도 나란하거나 그물 모양. 하나를 알면 나머지도 맞힐 수 있어요. // Veins are parallel or net-like. Know one clue and you can guess the rest.
$ 1682~1703//1682–1703 | 존 레이//John Ray | 🌱 🌿 📖 🔢
: :day 🌷 6 🍃 ❓
~rows 🌷 꽃잎 6장//6 petals: 3의 배수 ✓ 외떡잎//multiple of 3 ✓ monocot ; 🍃 나란한 잎맥//Parallel veins: ✓ 외떡잎//✓ monocot ; 🌱 수염뿌리//Fibrous roots: ✓ 외떡잎 (예: 백합)//✓ monocot (e.g. lily)
: :day 🌼 ✊ 😤 → 🌼 ❓
~flow 🌼 뽑음//Pulled up > 🥕 곧은뿌리가 끊겨 남음//Taproot piece stays > 🍬 저장된 양분//Stored food > 🌼 다시 싹이 틈//Sprouts again
: :lab 🔬 ⭕ → 🍃 ❓
~vs ⭕ 둥글게 놓인 관다발//Bundles in a ring: 쌍떡잎, 그물 잎맥 ✓//dicot, net veins ✓ ; ✴️ 흩어진 관다발//Scattered bundles: 외떡잎, 나란한 잎맥//monocot, parallel veins
#3
^ :day 🥤 100m ❓ | 100미터짜리 빨대로 물을 빨아올릴 수 있어? // Could you suck water up a 100-metre straw?
^ :day ☀️ 🍃 💨 [h2o] | 사람은 못 해요. 나무는 잎에서 물을 증발시켜 끌어당겨요. // No person could. A tree pulls by letting water evaporate from its leaves.
^ :lab [h2o] 🤝 [h2o] 🤝 [h2o] | 물 분자들이 손을 잡고 줄줄이 따라 올라오는 거구나! // So water molecules hold hands and climb in a chain!
^ :day 🍬 ↓ 🌱 / 💧 ↑ 🍃 | 맞아요. 당은 반대로, 물이 들어와 생긴 압력에 밀려 필요한 곳으로 가요. // Right. Sugar is pushed the other way by pressure where water flows in.
$ 1727 | 스티븐 헤일스//Stephen Hales | 🌻 ⚖️ 💧 📉
: :day 🌿 🛍️ 🆚 🌿 💨
~vs 🛍️ 비닐 속//In the bag: 습도가 높아짐, 증발이 느림//humidity rises, slow evaporation ; 💨 열린 가지//Open shoot: 바람과 마른 공기, 물을 더 빨리 씀 ✓//wind and dry air, uses water faster ✓
: :day 🌱 🧪 🧪 🥀 ❓
~memb 뿌리 세포//root cell ; 비료가 진한 흙물//fertilizer-rich water ; 5 ; 18 ; > ; 물이 뿌리에서 빠져나가 시들어요//Water leaves the root, so the plant wilts
: :snow 🍁 🪣 🌡️ ❓
~flow 🍚 저장된 녹말//Stored starch > 🍬 이른 봄 당으로 바뀜//Turns to sugar > 🌡️ 밤엔 얼고 낮엔 녹음//Freeze nights, thaw days > 🪣 압력으로 수액이 흐름//Pressure makes sap flow
#4
^ :room 🪴 ↗️ 🪟 | 창가 화분이 창 쪽으로 기울었어. 눈도 없는데 빛을 어떻게 알아? // My plant leans to the window. How does it know, without eyes?
^ :day 🌱 🎩 ❌ | 다윈이 싹 끝에 모자를 씌웠더니 안 굽었어요. 끝이 빛을 느끼는 거죠! // Darwin put a cap on a shoot's tip and it did not bend. The tip senses light!
^ :day 🌱 ↘️ ❓ | 그런데 굽는 곳은 끝보다 아래쪽이잖아? // But it bends lower down, not at the tip?
^ :day ☀️ 🌱 🌑 🧪 | 끝에서 옥신이 내려와 그늘진 쪽에 모여요. 그쪽만 길어지니 빛 쪽으로 휘죠! // Auxin travels down and gathers on the shady side. That side grows longer, so it bends to the light!
$ 1880 | 찰스 다윈과 프랜시스 다윈//Charles and Francis Darwin | 🌱 🎩 ☀️ 📐
: :room 🍌 🍎 🛍️ ❓
~flow 🍎 익은 사과//Ripe apple > 💨 에틸렌 기체//Ethylene gas > 🛍️ 봉지에 갇힘//Trapped in bag > 🍌 바나나가 익음//Bananas ripen
: :room 🌱 🪟 ❓
~vs ☀️ 빛 쪽//Light side: 옥신이 적음, 덜 자람//less auxin, grows less ; 🌑 그늘 쪽//Shaded side: 옥신이 모임, 더 길어짐, 줄기가 빛 쪽으로 휨//auxin gathers, grows longer, stem bends to light
: :day 🌾 💨 🤧 ❓
~vs 🐝 곤충이 옮기는 꽃//Insect-pollinated: 화려한 색, 꿀과 향기, 꽃가루가 적음//bright, nectar and scent, less pollen ; 💨 바람이 옮기는 꽃//Wind-pollinated: 수수한 색 ✓, 꽃가루가 아주 많음 ✓//plain ✓, masses of pollen ✓
#5
^ :sea 🌿 🌊 → 🏖️ 😰 | 물에 살던 식물이 처음 땅에 올라왔을 때 뭐가 제일 힘들었을까? // What was hardest for the first plants leaving the water?
^ :land ☀️ 🥵 → 🧴 | 마르는 거요! 그래서 큐티클이라는 방수 크림을 발랐어요. // Drying out! So they coated themselves in waterproof cuticle.
^ :land 🌿 ↑ 🚰 | 키가 크려면 물을 올릴 배관도 있어야겠네? // And to grow tall they needed pipes?
^ :day 🌿 → 🌲 → 🌸 🍎 | 네! 관다발, 물 없이도 되는 꽃가루와 씨앗, 마지막으로 꽃과 열매. 차례대로 발명했죠. // Yes! Pipes, then pollen and seeds that need no water, and finally flowers and fruit.
$ 1879 | 찰스 다윈의 편지//A letter by Charles Darwin | 🌸 ❓ 🦴 ✉️
: :day 🟢 🪨 💧 ❓
~clad 🟢 이끼//Moss | 🌿 고사리//Fern | 🌲 소나무//Pine | 🌸 꽃식물//Flowering ; 관다발//vascular tissue | 씨앗//seeds | 꽃과 열매//flowers, fruit
: :land 🔥 🌲 → ❓
~flow 🔥 산불: 흙은 남음//Fire: soil stays > 🌸 분홍바늘꽃과 풀//Fireweed, grass > 🌿 관목과 사시나무//Shrubs, aspen > 🌲 가문비나무 숲//Spruce forest
: :day 🍎 😋 ✂️ 🌳 ❓
~vs 🌱 씨로 심기//From seed: 두 부모의 유전자가 섞임, 맛이 달라짐//mixes two parents, taste changes ; ✂️ 접붙이기//Grafting: 유전자가 똑같음, 같은 맛, 같은 병에 약함//same genes, same taste, same weaknesses
@sch3u-b
#1
^ :lab 🎱 35 ❓ 37 = 35.5 | 염소 원자량이 35.5래. 0.5개짜리 양성자라도 있어? // Chlorine's mass is 35.5. Is there half a proton?
^ :lab 🟢 35 🟢 35 🟢 35 🔵 37 | 없어요! 35짜리와 37짜리가 약 3 : 1로 섞여 있어서 평균이 35.5예요. // No! Atoms of 35 and 37 are mixed about 3 to 1, and the average is 35.5.
^ :lab ( 35 + 37 ) ÷ 2 = 36 ❌ | 그냥 둘을 더해 2로 나누면 안 돼? // Can't I just add them and divide by 2?
^ :lab 0.75 × 35 + 0.25 × 37 | 더 흔한 쪽에 무게를 실어야죠. 비율을 곱해서 더하면 딱 35.5! // You must weight the common one more. Multiply by the shares, add, and it's 35.5!
$ 1919 | 프랜시스 애스턴//Francis Aston | ⚡ 🧲 🟢 🔵 📊
: :lab Cl 75.8% 24.2% ❓
~pie ³⁵Cl (34.97 u)=75.8% ; ³⁷Cl (36.97 u)=24.2%
: :lab B 10.81 ❓
~line 10 11 u ; 10 ¹⁰B ; 10.81 ⚖️ 평균: 11에 가까움//average: near 11 ; 11 ¹¹B (약 80%)//¹¹B (about 80%)
: :lab Mg 24 25 26 ❓
~calc 24 × 0.79 = 18.96 ; 25 × 0.10 = 2.50 ; 26 × 0.11 = 2.86 > 18.96 + 2.50 + 2.86 > 24.32 u
#2
^ :lab Na → Cl ❓ 📏 | 오른쪽으로 갈수록 전자가 늘어나는데 원자가 왜 작아져? // Going right adds electrons, so why do atoms get smaller?
^ :lab 🧲 +11 → 🧲 +17 | 핵의 자석도 세지거든요! 같은 층의 전자를 더 바짝 끌어당겨요. // The nucleus gets stronger too! It pulls electrons on the same floor closer.
^ :lab Li → Na → K 📏 ↑ | 그럼 아래로 가면? // And going down?
^ :lab 🏢 ↑ 🧥 🧥 | 층이 하나씩 더 생겨요. 멀고 가려지니 원자는 커지고 전자는 쉽게 떨어져요. // A new floor each time. Far and shielded, so atoms are bigger and lose electrons easily.
$ 1932 | 라이너스 폴링//Linus Pauling | ⚛️ 💪 📊 F 4.0
: :lab Na Mg K 📏 ❓
~bars 원자 반지름 (약, pm)//Atomic radius (about, pm) ; Mg=160 ; Na=186 ; K=227
: :lab Na [e] 1 🆚 2 ❓
~bars 나트륨에서 전자를 떼는 에너지 (kJ/mol)//Energy to remove electrons from Na (kJ/mol) ; 1번째//1st=496 ; 2번째//2nd=4562 ; 2번째는 꽉 찬 안쪽 껍질!//The 2nd is from a full inner shell!
: :lab O²⁻ F⁻ Na⁺ Mg²⁺ ❓
~bars 이온 반지름 (약, pm), 전자는 모두 10개//Ionic radius (about, pm), all with 10 electrons ; O²⁻ (8+)=140 ; F⁻ (9+)=133 ; Na⁺ (11+)=102 ; Mg²⁺ (12+)=72
#3
^ :lab 🧒 🍬 🧒 ❓ | 두 원자가 전자를 두고 줄다리기를 하면? // What if two atoms play tug of war over electrons?
^ :lab 💪 = 💪 / 💪 → 🤏 | 힘이 비슷하면 나눠 갖고(공유), 조금 다르면 한쪽으로 치우쳐요(극성). // Equal strength: they share. A little different: it leans to one side (polar).
^ :lab 💪💪 🆚 🤏 | 힘 차이가 아주 크면? // And if one is far stronger?
^ :lab Na⁺ 🧲 Cl⁻ | 아예 뺏어 가요! 그래서 +와 −가 되어 붙는 게 이온 결합이죠. // It takes the electron! Then + and − stick together: an ionic bond.
$ 1916 | 길버트 루이스//Gilbert N. Lewis | ⚛️ ·· ⚛️ ✏️
: :lab K–Cl C–H ❓
~line 0 3 ΔEN ; 0.4 C–H: 거의 무극성//C–H: nearly non-polar ; 2.4 K–Cl: 이온 결합//K–Cl: ionic
: :lab [h2o] ·· ❓
~calc 💧 원자가 전자 6 + 2 = 8//valence electrons 6 + 2 = 8 ; 🔗 결합 2개에 4개//2 bonds use 4 > 8 − 4 = 4 > 비공유 전자쌍 2개//2 lone pairs
: :lab 🧂 🔨 💥 ❓
~flow 🧂 + − + − 단단히 붙음//+ − + − held tight > 🔨 한 층이 밀림//Layer shifts > ➕ + 옆에 +, − 옆에 −//+ faces +, − faces − > 💥 서로 밀어 쪼개짐//Repel, crystal splits
#4
^ :lab 🟤 🏷️ 🆚 🟡 🏷️ | 둘 다 '염화 철'이라는데 색이 달라. 라벨이 틀렸나? // Both say "iron chloride" but the colours differ. Wrong label?
^ :lab Fe²⁺ 🆚 Fe³⁺ | 철은 변덕쟁이라 +2도 되고 +3도 돼요. 그래서 이름에 전하를 적죠. // Iron is moody: it can be +2 or +3. So we put the charge in the name.
^ :lab FeCl₃ → ❓ | FeCl₃만 보고 어떻게 알아? // How do I tell from FeCl₃?
^ :lab x + 3 × (−1) = 0 | Cl이 −1씩 셋이니 철은 +3! 그래서 염화 철(III)이에요. // Three Cl at −1 each, so iron is +3! It is iron(III) chloride.
$ 1919 | 알프레트 슈토크//Alfred Stock | 🏷️ Fe II III ✏️
: :lab Al³⁺ OH⁻ / Ca²⁺ PO₄³⁻ ❓
~rows Al(OH)₃: (+3) + 3 × (−1) = 0 ✓ ; Ca₃(PO₄)₂: 3 × (+2) + 2 × (−3) = 0 ✓
: :lab FeSO₄ Fe₂(SO₄)₃ ❓
~rows FeSO₄: SO₄ −2 → Fe +2: 황산 철(II)//SO₄ −2 → Fe +2: iron(II) sulfate ; Fe₂(SO₄)₃: −6을 Fe 둘이 → +3: 황산 철(III)//−6 shared by 2 Fe → +3: iron(III) sulfate
: :lab PCl₅ N₂O ❓
~rows PCl₅: P 1개, Cl 5개 → 오염화 인//1 P, 5 Cl → phosphorus pentachloride ; N₂O: N 2개, O 1개 → 일산화 이질소//2 N, 1 O → dinitrogen monoxide
#5
^ :lab [plus] [plus] 😠 [nucleus] | 양성자끼리는 서로 밀어낼 텐데 핵은 왜 안 터져? // Protons repel each other. Why doesn't the nucleus fly apart?
^ :lab 🔴 ⚪ 🔴 🧲 | 중성자가 접착제처럼 도와줘요. 그런데 균형이 안 맞으면 불안하죠. // Neutrons act like glue. But with the wrong balance it is unstable.
^ :lab [nucleus] → 💥 ✨ | 그래서 알갱이를 내던지고 편해지는 게 방사능이야? // So it throws out particles to calm down? That is radioactivity?
^ :body [nucleus] 🩺 ✓ | 맞아요. 이걸 잘 쓰면 암을 치료하고 몸속 사진도 찍어요. // Yes. Used well, it treats cancer and takes pictures inside the body.
$ 1896 | 앙리 베크렐//Henri Becquerel | 🪨 🗄️ 📷 ✨
: :lab ⚪ 801°C ⚡ 🆚 ⚪ 146°C ❓
~vs 🧂 A: 녹는점 801 °C, 용액이 전기를 통함, 이온 결합//melts at 801 °C, solution conducts, ionic ; 🍬 B: 녹는점 146 °C, 전기가 안 통함, 분자//melts at 146 °C, does not conduct, molecular
: :lab 🧂 🔋 💡 ❌ ❓
~jars solid 고체: 이온이 제자리에 묶임 → 안 통함//Solid: ions locked → no current ; mix 용액: 이온이 돌아다님 → 통함//Dissolved: ions move → conducts
: :body 🦋 I-131 ❓
~half 100 % ; 4 ; 반감기 8일//half-life 8 days
@sch3u-c
#1
^ :lab 🧪 + 🧪 → ❓ | 처음 보는 두 물질을 섞으면 뭐가 나올지 맞힐 수 있어? // Can you predict what two new substances will make?
^ :lab 🔢 → 🔢 | 종류의 수부터 세요. 여럿이 하나면 합성, 하나가 여럿이면 분해! // Count the substances first. Many to one: synthesis. One to many: decomposition!
^ :lab A + BC / AB + CD ❓ | 두 개가 두 개가 되면? // And two into two?
^ :day 💃 🔄 🕺 | 원소가 끼어 있으면 하나만 바꾸는 단일 치환, 화합물끼리면 짝을 다 바꾸는 이중 치환! // With an element it is single displacement; two compounds swap both partners: double!
$ 1718 | 에티엔 조프루아//Étienne Geoffroy | 📋 🧪 🔀 📊
: :lab Al + Cl₂ → ❓
~react 2Al + 3Cl2 > 2AlCl3 ; 둘이 하나로: 합성//Two become one: synthesis
: :lab 🧪 + 🧪 → 🟡 ❓
~flow 🧪 Pb(NO₃)₂ + 2KI > 🔀 짝을 서로 바꿈//Partners swap > 🟡 PbI₂ 노란 앙금//PbI₂ yellow solid > 💧 2KNO₃ 녹아 있음//2KNO₃ stays dissolved
: :lab 🪨 🔥 → ❓
~react CaCO3 > CaO + CO2 ; 하나가 둘로: 분해. 시멘트를 만들 때 CO₂가 나와요//One becomes two: decomposition. Making cement releases CO₂
#2
^ :lab 🔩 🔵 → 🟤 😮 | 파란 구리 용액에 아연을 넣었더니 갈색 구리가 붙었어! // I put zinc in blue copper solution and brown copper grew on it!
^ :lab Zn 🥇 → Cu 🥈 | 아연이 전자를 더 잘 내줘서 구리 자리를 차지한 거예요. 힘겨루기 1승! // Zinc gives up electrons more easily and takes copper's place. One win!
^ :lab Cu 🆚 Ag ❓ | 그럼 구리와 은이 겨루면? // And copper against silver?
^ :lab Zn > Cu > Ag 🏆 | 구리 승! 이런 시합 결과를 줄 세운 게 활동도 서열이에요. // Copper wins! Rank all the results and you get the activity series.
$ 1865 | 니콜라이 베케토프//Nikolai Beketov | 🥇 Zn 🥈 Cu 🥉 Ag
: :lab 🟤 〰️ + Ag⁺ ❓
~react Cu + 2AgNO3 > Cu(NO3)2 + 2Ag ; 구리가 은보다 위! 은 결정이 자라고 용액이 파래져요//Copper is above silver: silver crystals grow, solution turns blue
: :lab Mg Ag 🔵 ❓
~layers Mg: 구리보다 위 → 반응 ✓//Mg: above copper → reacts ✓ ; 🔵 Cu (용액 속 이온)//Cu (ions in solution) ; Ag: 구리보다 아래 → 반응 없음 ✗//Ag: below copper → no reaction ✗
: :lab ❓ 🫧 [acid] ❓
~layers Zn: X가 못 밀어냄//Zn: X cannot displace it ; ⭐ X는 여기! (예: 철)//X is here! (e.g. iron) ; H: X가 산에서 수소를 밀어냄//H: X displaces it from acid
#3
^ :room 🔥 🔵 🆚 🔥 🟡 | 가스레인지 불이 파란색일 때랑 노란색일 때랑 뭐가 달라? // What is the difference between a blue and a yellow stove flame?
^ :lab [ch4] + [o2] [o2] → [co2] | 파란 불은 산소가 넉넉해서 탄소마다 산소 둘을 얻어요. 완전 연소! // Blue has plenty of oxygen: each carbon gets two. Complete combustion!
^ :lab [ch4] + ½ [o2] → CO ☠️ | 산소가 모자라면 하나밖에 못 얻네? // With too little, it gets only one?
^ :room CO 👃 ❌ 🚨 | 그게 일산화 탄소! 냄새도 색도 없어 더 위험해요. 그래서 집집마다 경보기가 필요해요. // That is carbon monoxide! No smell, no colour, so every home needs an alarm.
$ 1815 | 험프리 데이비//Humphry Davy | ⛏️ 🏮 🕸️ 💥 ❌
: :lab C₃H₈ 🔥 ❓
~calc 🔥 C₃H₈ + O₂ > 3 C → 3CO₂,  8 H → 4H₂O > O: 6 + 4 = 10 → 5O₂ > C₃H₈ + 5O₂ → 3CO₂ + 4H₂O
: :room 🍳 🟡 🔥 ⬛ ❓
~flow 🟡 노란 불꽃//Yellow flame > 🌬️ 산소 부족//Too little oxygen > ⬛ 그을음과 CO//Soot and CO > 🪟 환기하고 점검!//Ventilate, get it serviced!
: :lab C₄H₁₀ 🔥 ❓
~calc 🔥 C₄H₁₀ > 4CO₂ + 5H₂O → O: 8 + 5 = 13 > {13|2}O₂ → × 2 > 2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O
#4
^ :day 🏛️ 😢 💧 | 박물관 밖의 대리석상 얼굴이 녹아내렸어! // The marble statue outside has a melted face!
^ :day 🏭 SO₂ + ☁️ → 🌧️ [acid] | 황 산화물이 빗물을 만나 산이 됐어요. 비금속 산화물 + 물 = 산! // Sulfur oxides met rain and became acid. Non-metal oxide + water = acid!
^ :lab CaO + 💧 → [base] | 그럼 금속 산화물은 반대로 염기가 되나? // So metal oxides do the opposite and make a base?
^ :day [acid] 🏞️ + ⚪ → 🐟 | 네! 그래서 석회를 뿌려 산성 호수를 살려요. 온타리오 서드베리가 유명하죠. // Yes! So lime can rescue acid lakes, as around Sudbury, Ontario.
$ 1872 | 로버트 앵거스 스미스//Robert Angus Smith | 🏭 🌧️ 🧪 📖
: :lab SO₃ CaO + 💧 ❓
~vs 🌫️ 비금속 산화물//Non-metal oxide: SO₃ + H₂O, → H₂SO₄, 산//SO₃ + H₂O, → H₂SO₄, acid ; 🔩 금속 산화물//Metal oxide: CaO + H₂O, → Ca(OH)₂, 염기//CaO + H₂O, → Ca(OH)₂, base
: :day 🗿 🌧️ ❓
~react CaCO3 + H2SO4 > CaSO4 + H2O + CO2 ; 겉이 바뀌어 빗물에 씻겨 나가요//The surface changes and washes away
: :day 🏞️ 🐟 ❌ → 🐟 ✓ ❓
~flow 🏭 제련소의 SO₂//Smelter SO₂ > 🐟 산성 호수//Acid lakes > ✂️ 배출 줄임 + 석회//Cut emissions, add lime > 🏞️ pH 오르고 물고기 복귀//pH up, fish return
@sch3u-d
#1
^ :lab 🍚 🔢 😵 | 쌀 한 가마니의 쌀알을 어떻게 세? 하나씩? // How do you count the grains in a sack of rice? One by one?
^ :lab ⚖️ 🍚 ÷ | 100알의 무게를 재서 나누면 되죠! 원자도 무게로 세요. // Weigh 100 grains and divide! We count atoms by weighing too.
^ :room 🥚 12 = 🥚📦 | 달걀 12개를 한 다스라고 하듯이 원자도 묶음이 있어? // Eggs come in dozens. Do atoms come in bundles?
^ :lab 1mol = 6.02×10²³ | 있죠, 1몰! 물 18 g, 한두 모금에 분자가 이만큼 들어 있어요. // Yes, one mole! Just 18 g of water, a sip, holds this many molecules.
$ 1909 | 장 페랭//Jean Perrin | 🔬 ⚪ 🔢 🏷️
: :lab 💧 36g ❓
~calc 💧 36 g ; ⚖️ 18.02 g/mol > n = 36 ÷ 18.02 = 2.0 mol > 2.0 × 6.02 × 10^23 > 분자 1.2 × 10^24개//1.2 × 10^24 molecules
: :lab Ca(OH)₂ ⚖️ ❓
~bars g/mol ; Ca × 1=40.08 ; O × 2=32.00 ; H × 2=2.02 ; 모두 더해 74.10 g/mol//Total 74.10 g/mol
: :lab [co2] 0.25mol ❓
~calc 🫧 0.25 mol ; ⚖️ 44.01 g/mol > m = n × M > 11 g
#2
^ :lab 🕵️ ⚪ ❓ | 정체 모를 하얀 가루! 탄소 40%, 수소 6.7%, 산소 53.3%. 누구냐, 넌? // A mystery white powder! 40% C, 6.7% H, 53.3% O. Who are you?
^ :lab 100g → 40 6.7 53.3 | 100 g이 있다고 상상하면 퍼센트가 그대로 그램이 돼요. // Imagine 100 g and the percents become grams.
^ :lab ÷ 12 ÷ 1 ÷ 16 | 그램을 몰로 바꾸면 3.33, 6.7, 3.33이네. // In moles that is 3.33, 6.7 and 3.33.
^ :lab 1 : 2 : 1 → CH₂O | 가장 작은 수로 나누면 1 : 2 : 1! 무게로 원자의 비율을 알아낸 거예요. // Divide by the smallest: 1 : 2 : 1! You found the atom ratio by weighing.
$ 1831 | 유스투스 폰 리비히//Justus von Liebig | 🔥 🧪 [co2] 💧 ⚖️
: :lab C40% H6.7% O53.3% ❓
~calc C 3.33 mol ; H 6.6 mol ; O 3.33 mol > ÷ 3.33 > 1 : 2 : 1 > CH₂O
: :lab CH₂O 180 ❓
~calc 🧩 CH₂O = 30 ; ⚖️ 180 g/mol > 180 ÷ 30 = 6 > C₆H₁₂O₆ (포도당)//C₆H₁₂O₆ (glucose)
: :lab [h2o] O% ❓
~pie 🔴 산소//oxygen=88.8% ; ⚪ 수소//hydrogen=11.2%
#3
^ :room 🍞 🍞 + 🧀 → 🥪 | 샌드위치 하나에 빵 2장, 치즈 1장. 빵 10장이면 치즈는? // One sandwich needs 2 bread and 1 cheese. With 10 bread, how many cheese?
^ :lab 2 [h2] + [o2] → 2 [h2o] | 5장이죠! 화학 반응식도 요리법이에요. 계수가 개수의 비율이거든요. // Five! A chemical equation is a recipe; coefficients are the ratio.
^ :lab 2g : 1g ❓ | 그럼 수소 2 g에 산소 1 g을 넣으면 돼? // So 2 g of hydrogen with 1 g of oxygen?
^ :lab g → mol → mol → g | 안 돼요! 비율은 개수(몰)끼리만 맞아요. 몰로 바꾸고, 비율 쓰고, 다시 그램으로! // No! The ratio is for counts (moles). Convert to moles, use the ratio, convert back!
$ 1792 | 예레미아스 리히터//Jeremias Richter | [acid] [base] ⚖️ 📐
: :lab [ch4] 8.0g → 💧 ❓
~calc 🔥 CH₄ 8.0 g > ÷ 16.0 → 0.50 mol > × 2 (1 : 2) → 1.0 mol H₂O > × 18.0 → 18 g
: :lab N₂ 2.0 H₂ 4.5 ❓
~bars 만들 수 있는 묶음 수//Batches possible ; N₂: 2.0 ÷ 1=2.0 ; H₂: 4.5 ÷ 3=1.5 ; 수소가 먼저 바닥! NH₃ = 1.5 × 2 = 3.0 mol//H₂ runs out first! NH₃ = 1.5 × 2 = 3.0 mol
: :lab H₂O₂ 0.60 → [o2] ❓
~calc 🧴 H₂O₂ 0.60 mol > 2 : 1 → O₂ 0.30 mol > 0.30 × 32.00 > 9.6 g
#4
^ :room 🍪 📖 24 → 21 😋 | 요리법에는 쿠키 24개라고 했는데 21개만 나왔어. // The recipe said 24 cookies but I got 21.
^ :lab 21 ÷ 24 = 88% | 그릇에 묻고, 타고, 몰래 먹고… 화학에서도 늘 조금 잃어요. 그 비율이 수득률! // Some stuck to the bowl, burned, or got eaten… Chemistry loses some too. That share is the yield!
^ :lab 112% ❓ 😲 | 어? 난 112%가 나왔어. 천재인가? // Hey, I got 112%! Am I a genius?
^ :lab 💧 ⚖️ → 🔥 → ⚖️ ✓ | 아쉽지만 덜 말린 물의 무게예요. 무게가 그대로일 때까지 말려서 다시 재요. // Sorry, that is leftover water. Dry it until the mass stops changing.
$ 1991 | 배리 트로스트//Barry Trost | ⚛️ ♻️ 🧪 ✓
: :lab 21.0g / 25.0g ❓
~bars 🎯 이론//theoretical=25.0 g ; ⚖️ 실제//actual=21.0 g ; {21.0|25.0} × 100% = 84.0%
: :lab 80% → 40g ❓
~calc ⚖️ 40 g ; 📊 0.80 > 이론량 = 실제량 ÷ 수득률//theoretical = actual ÷ yield > 40 ÷ 0.80 > 50 g
: :lab ⚖️ 💧 112% ❓
~cycle ⚖️ 무게를 잼//Weigh > 🔥 말림//Dry > ⚖️ 다시 잼//Weigh again > ❓ 무게가 줄었으면 한 번 더//Still dropping? repeat
#5
^ :day 🌊 💧 🧊 🌧️ ❓ | 빗물, 빙하, 수돗물에서 나온 물이 정말 똑같은 물이야? // Is pure water from rain, glaciers and taps really the same?
^ :lab [h2o] = [h2o] = [h2o] | 불순물만 빼면 똑같아요! 어디서 오든 수소 1 g에 산소 8 g이죠. // Without impurities, yes! Always 1 g of hydrogen to 8 g of oxygen.
^ :lab 1 : 8 🆚 1 : 16 | 1 대 16인 것도 있던데? // I saw one with 1 to 16!
^ :lab H₂O₂ ⚠️ ≠ 💧 | 그건 과산화 수소! 비율이 다르면 아예 다른 물질이에요. 마시면 큰일 나요. // That is hydrogen peroxide! A different ratio is a different substance. Never drink it!
$ 1790년대 말//late 1790s | 조제프 프루스트//Joseph Proust | 🟢 🪨 = 🟢 🧪 ⚖️
: :lab 💧 45g → [o2] ❓
~pie 🔴 산소//oxygen=40 g ; ⚪ 수소//hydrogen=5.0 g
: :lab C 12 O 32 🆚 C 6 O 8 ❓
~bars 탄소 1 g에 붙은 산소//Oxygen for each 1 g of carbon ; A=2.67 g (CO₂) ; B=1.33 g (CO) ; 비율이 2배, 다른 물질!//Twice the ratio: different substances!
: :day 🍊 🆚 💊 C ❓
~scale 🍊 귤의 비타민 C//Vitamin C from an orange ; 💊 공장의 비타민 C//Vitamin C from a factory ; = ; 둘 다 C₆H₈O₆, 구조도 같아요//Both are C₆H₈O₆ with the same structure
@sch3u-e
#1
^ :room 🧂 💧 ✨ / 🫒 💧 ❌ | 소금은 물에 사라지는데 기름은 왜 둥둥 떠서 안 섞여? // Salt vanishes in water. Why does oil just float and refuse to mix?
^ :lab [h2o] δ− δ+ | 물 분자는 한쪽은 −, 한쪽은 +인 작은 자석 같아요. // A water molecule is like a tiny magnet, − on one side and + on the other.
^ :lab [h2o] → [plus] / [minus] ← [h2o] | 그럼 소금의 Na⁺랑 Cl⁻을 하나씩 떼어 데려가겠네! // So it can pull away salt's Na⁺ and Cl⁻ one by one!
^ :lab 🫒 😶 [h2o] | 맞아요. 기름은 전하가 없어 붙잡을 손잡이가 없죠. '비슷한 것끼리 녹는다'! // Right. Oil has no charge, so no handle to grab. Like dissolves like!
$ 1884 | 스반테 아레니우스//Svante Arrhenius | 🧂 → [plus] [minus] 📜 🏅
: :lab 🍷 🫒 ⚪ 💧 ❓
~rows 🍷 에탄올//Ethanol: −OH가 있어 극성 → 녹음 ✓//has −OH, polar → dissolves ✓ ; 🫒 식용유//Cooking oil: 무극성 → 안 녹음 ✗//non-polar → does not ✗ ; ⚪ KNO₃: 이온 결합, 질산염 → 녹음 ✓//ionic nitrate → dissolves ✓
: :room 🧼 🍳 💧 ❓
~vs 🫒 꼬리 (무극성)//Tail (non-polar): 기름을 붙잡음//grabs grease ; 💧 머리 (이온)//Head (ionic): 물을 붙잡음, 기름방울째 씻겨 나감//grabs water, grease rinses away
: :lab CaCl₂ 💧 ❓
~calc 🧂 CaCl₂ 1 mol > Ca²⁺ 1 mol + Cl⁻ 2 mol > 이온 3 mol//3 mol of ions
#2
^ :room 🍹 😖 / 🍹 😶 | 주스가 너무 진하거나 너무 연해. 딱 맞는 진하기를 어떻게 말해? // My juice is too strong or too weak. How do I describe just right?
^ :lab n ÷ V = C | '1 L에 몇 몰'인지로 말해요. 그게 몰농도 C! // Say how many moles are in each litre. That is molar concentration, C!
^ :day 🚰 0.000005 😵 | 수돗물 속 납처럼 아주 적으면? 0이 너무 많아! // What about tiny amounts, like lead in tap water? Too many zeros!
^ :lab 1ppm = 1mg/L | 백만분의 일, ppm을 써요. 욕조 몇 개의 물에 소금 한 꼬집쯤이에요. // Use ppm, one part in a million: about a pinch of salt in a few bathtubs.
$ 1800년대 후반//late 1800s | 적정을 하던 화학자들//Chemists doing titrations | [flask] 💧 📏 n
: :lab 🧂 5.85g → 250mL ❓
~calc 🧂 5.85 ÷ 58.5 = 0.100 mol ; 🧪 0.250 L > C = 0.100 ÷ 0.250 > 0.400 mol/L
: :lab NaOH ❓ → 500mL
~calc 🎯 0.200 mol/L ; 🧪 0.500 L > n = 0.200 × 0.500 = 0.100 mol > 0.100 × 40.00 > 4.00 g
: :room 🚰 Pb ❓ 😰
~bars 납 농도 (ppm)//Lead (ppm) ; 🚰 이 물//this water=0.010 ; 🍁 캐나다 기준//Canada's limit=0.005 ; 기준의 2배! 마시면 안 돼요//Twice the limit! Do not drink
#3
^ :room 🧃 + 💧 💧 | 주스 원액에 물을 부었어. 단맛은 줄었는데 설탕도 줄었나? // I added water to juice concentrate. Less sweet, so less sugar?
^ :lab 🍬 = 🍬 / 💧 ↑ | 설탕은 그대로, 물만 늘었어요! 그래서 n₁ = n₂. // Same sugar, more water! So n₁ = n₂.
^ :lab C₁V₁ = C₂V₂ | 몰은 농도 × 부피니까 양쪽에 쓰면 되네! // Moles are C × V, so just write it on both sides!
^ :lab V ×4 → C ÷4 | 바로 그거죠. 부피가 4배면 농도는 4분의 1이에요. // That's it. Four times the volume, one quarter the concentration.
$ 19세기//19th century | 세균학자들//Bacteriologists | 🦠 🧪 💧 → 🦠
: :lab HCl 12M → 0.50M 600mL ❓
~calc 🎯 0.50 × 600 ; 🧴 12 mol/L > V₁ = 0.50 × 600 ÷ 12 > 25 mL를 물에 천천히!//25 mL, slowly into water!
: :lab 50mL 2.0M + 💧 150mL ❓
~bars mol/L ; 🧪 처음 (50 mL)//before (50 mL)=2.0 ; 💧 나중 (200 mL)//after (200 mL)=0.50 ; 부피 4배 → 농도 ¼//4 × volume → ¼ concentration
: :room 🥫 + 💧 💧 💧 ❓
~pie 🥫 원액 1캔//1 can concentrate=1 ; 💧 물 3캔//3 cans water=3
#4
^ :lab 💧 + 💧 → ☁️ 😮 | 맑은 물 두 컵을 섞었더니 하얗게 흐려졌어! 마술이야? // I mixed two clear liquids and it turned cloudy white! Magic?
^ :lab Ag⁺ + Cl⁻ → [ppt] | Ag⁺와 Cl⁻가 만나 떨어지지 않는 단짝이 됐어요. AgCl 앙금이죠. // Ag⁺ and Cl⁻ became inseparable: solid AgCl.
^ :lab Na⁺ NO₃⁻ 👀 | Na⁺랑 NO₃⁻는 뭐 해? // What are Na⁺ and NO₃⁻ doing?
^ :lab ✂️ Ag⁺ + Cl⁻ → AgCl | 구경만 해요! 구경꾼을 지우고 진짜 주인공만 남긴 게 알짜 이온 반응식이에요. // Just watching! Cross out the spectators and you have the net ionic equation.
$ 1840년대//1840s | 제르맹 헤스//Germain Hess | [acid] + [base] 🌡️ = 🌡️
: :lab NaOH 30.0mL HCl 20.0mL ❓
~calc 🔵 0.100 × 0.0300 = 0.00300 mol ; 🔴 0.0200 L > HCl : NaOH = 1 : 1 → 0.00300 mol > 0.00300 ÷ 0.0200 > 0.150 mol/L
: :lab BaCl₂ + Na₂SO₄ ❓
~vs ⭐ 주인공//Main actors: Ba²⁺ + SO₄²⁻, → BaSO₄(s) 앙금//Ba²⁺ + SO₄²⁻, → solid BaSO₄(s) ; 👀 구경꾼//Spectators: Na⁺, Cl⁻, 지워요//Na⁺, Cl⁻, cross out
: :lab [acid] 💡 🆚 🥗 💡
~jars many 염산: 거의 다 이온 → 밝게//HCl: nearly all ions → bright ; few 식초: 이온이 조금 → 희미하게//Vinegar: few ions → dim
#5
^ :day 🥤 ☀️ 💥 | 햇볕에 둔 콜라를 땄더니 폭발했어! // I opened a warm cola from the sun and it exploded!
^ :lab [gas] 🔥 ↑ | 기체는 데우면 덜 녹아요. 빨라진 분자가 물에서 도망치거든요. // Gases dissolve less when warm: fast molecules escape.
^ :lab 🍬 🔥 → 💧 ✓ | 설탕은 데우면 더 잘 녹는데 반대네? // Sugar dissolves more when warm. The opposite!
^ :lab P ↓ → 🫧 🫧 🫧 | 게다가 뚜껑을 열면 압력도 뚝! 압력에 비례해 녹던 CO₂가 한꺼번에 나와요. // And opening drops the pressure! CO₂ dissolved in proportion to pressure all rushes out.
$ 1803 | 윌리엄 헨리//William Henry | 🫧 💧 📏 🥤
: :lab KNO₃ 60°C → 20°C ❓
~bars 물 100 g에 녹는 양//Dissolves in 100 g of water ; ♨️ 60 °C=110 g ; ❄️ 20 °C=32 g ; 💎 결정으로 나옴//crystals=78 g
: :day 🥤 🌡️ 🫧 💥 ❓
~vs 🌡️ 따뜻함//Warm: 기체가 덜 녹음, 이미 나오려고 함//less gas dissolves, ready to escape ; 🔓 뚜껑을 엶//Opened: 압력이 뚝, CO₂가 한꺼번에//pressure drops, CO₂ rushes out
: :lab HCl 0.001 🆚 CH₃COOH 10 ❓
~vs 💪 묽은 강산//Dilute strong acid: 0.001 mol/L HCl, 양은 적음, 거의 100% 이온화//0.001 mol/L HCl, few molecules, nearly 100% ionized ; 🤏 진한 약산//Concentrated weak acid: 10 mol/L 아세트산, 양은 많음, 아주 조금만 이온화//10 mol/L acetic acid, many molecules, barely ionized
@sch3u-f
#1
^ :snow 🎈 🥶 → 🎈 😢 | 풍선을 추운 밖에 뒀더니 쪼그라들었어. 샌 건 아닌데? // My balloon shrank outside in the cold. It isn't leaking!
^ :lab [hot] → [gas] | 기체 입자가 느려져서 덜 세게 부딪히거든요. 1도에 약 273분의 1씩 줄어요. // Gas particles slow and hit less hard. It shrinks about 1/273 per degree.
^ :lab ❄️ ❄️ ❄️ → 0 ❓ | 계속 식히면 크기가 0이 되는 온도가 있겠네? // If I keep cooling, is there a temperature where it reaches zero?
^ :space −273°C = 0_K ⛔ | 있어요, −273 °C! 더 추울 수 없는 바닥. 여기서부터 세는 게 켈빈이에요. // Yes, −273 °C! Nothing can be colder. Kelvin counts from there.
$ 1848 | 윌리엄 톰슨 (켈빈 경)//William Thomson (Lord Kelvin) | 🌡️ ❄️ 0_K 📏
: :snow −40°C 25°C → K ❓
~line 0 373 K ; 233 🥶 −40 °C ; 298 🌤️ 25 °C
: :lab 10°C → 20°C ⚡×2 ❓
~bars 켈빈으로 비교하면//Compared in kelvins ; 10 °C=283 K ; 20 °C=293 K ; 293 ÷ 283 = 겨우 1.04배//293 ÷ 283 = only 1.04 times
: :day 🚲 💨 ⛽ ❓
~jars few 바람 빠진 타이어: 벽에 드물게 충돌//Flat: few hits on the wall ; many 빵빵한 타이어: 자주 충돌 = 압력 ↑//Pumped: many hits = pressure ↑
#2
^ :sea 🤿 🫧 ↑ 🫧 | 잠수부의 공기 방울이 위로 올라가면서 점점 커져! // A diver's bubbles grow as they rise!
^ :sea P ↓ → V ↑ | 위로 갈수록 누르는 물이 줄어드니까요. 압력이 반이면 부피는 두 배, 보일의 법칙! // Less water presses higher up. Half the pressure, twice the volume: Boyle's law!
^ :day 🎈 🔥 ↑ | 열기구가 부푸는 건? // And a hot-air balloon swelling?
^ :day PV/T = ✓ | 온도가 오르면 부피도 커지는 샤를의 법칙. 둘을 합치면 식 하나로 끝나요! // Charles's law: hotter means bigger. Combine both into a single equation!
$ 1787년쯤//about 1787 | 자크 샤를//Jacques Charles | 🎈 🌡️ 📈 ☁️
: :lab 🎈 2.0L 27°C → 127°C ❓
~bars 부피는 켈빈 온도에 비례//Volume follows kelvins ; 300 K=2.0 L ; 400 K=2.7 L
: :lab 100kPa 3.0L → 250kPa ❓
~bars P × V = 300으로 일정//P × V = 300, constant ; 100 kPa=3.0 L ; 250 kPa=1.2 L
: :lab 🧴 🔥 327°C 💥 ❓
~bars 부피가 그대로라면//At constant volume ; 27 °C (300 K)=300 kPa ; 327 °C (600 K)=600 kPa ; 압력 2배! 그래서 터져요//Double the pressure: it bursts
#3
^ :lab P V n T 🤹 | 압력, 부피, 온도, 몰… 넷이 동시에 바뀌면 어떡해? // Pressure, volume, temperature, moles… what if all four change?
^ :lab PV/T ∝ n | PV/T는 기체의 양에만 비례해요. 헬륨이든 산소든 똑같이! // PV/T depends only on how much gas there is, helium or oxygen alike!
^ :lab PV = nRT | 그 비례상수를 R이라고 하면 식 하나로 끝이네! // Call the constant R and one equation does it all!
^ :lab 101.3 × 22.4 ÷ 273 = 8.31 | 맞아요. 셋을 알면 나머지 하나를 구할 수 있는 만능열쇠예요. // Yes. Know any three and you can find the fourth: a master key.
$ 1834 | 에밀 클라페롱//Émile Clapeyron | 🎈 + 🌡️ + P = 📝
: :lab 0.50mol 100kPa 300K ❓
~calc n = 0.50 ; T = 300 K ; P = 100 kPa > V = {nRT|P} > 0.50 × 8.31 × 300 ÷ 100 > 12.5 L
: :lab [o2] 64g 10L 27°C ❓
~calc 🫧 64 ÷ 32.00 = 2.0 mol ; 🌡️ 300 K ; 📦 10 L > P = 2.0 × 8.31 × 300 ÷ 10 > 499 kPa ≈ 500 kPa
: :lab ❓ 2.2g 1.25L ❓
~calc 📦 1.25 L ; P = 100 kPa ; 🌡️ 300 K > n = 100 × 1.25 ÷ (8.31 × 300) = 0.050 mol > M = 2.2 ÷ 0.050 > 44 g/mol → CO₂일 수 있음//44 g/mol, possibly CO₂
#4
^ :space 🌍 🕳️ ☀️ 😱 | 하늘에 구멍이 났다고? 뭐가 뚫은 거야? // There is a hole in the sky? What made it?
^ :day 🧴 💨 ↑ CFC | 옛날 스프레이와 냉장고의 CFC예요. 땅에서는 멀쩡하다가 높이 올라가 염소를 내놓죠. // CFCs from old sprays and fridges. Harmless down here, they release chlorine up high.
^ :space Cl + O₃ → Cl ❓ | 염소는 한 번 쓰고 끝 아니야? // Isn't chlorine used up after one go?
^ :space Cl 🔄 O₃ ❌ ❌ ❌ | 다시 살아나서 하나가 오존 수천 개를 부숴요! 그래서 온 세계가 몬트리올에서 약속하고 줄였어요. // It comes back, and one atom destroys thousands! So the world agreed in Montreal to cut CFCs.
$ 1987 | 몬트리올 의정서//The Montreal Protocol | 🍁 🤝 🌍 🧴 ❌
: :space CFC ☀️ O₃ ❓
~cycle ☀️ 자외선이 CFC에서 Cl을 떼어 냄//UV frees Cl from CFC > 💥 Cl + O₃ → ClO + O₂ > 🔄 ClO + O → Cl + O₂ > ♻️ Cl이 다시 살아남//Cl is back again
: :lab 🌬️ 500L → [o2] ❓
~pie 🔵 질소와 그 밖의 기체//nitrogen and others=395 L ; 🔴 산소//oxygen=105 L
: :day 😷 AQHI_8 🏃 ❓
~line 1 10 AQHI ; 2 🟢 1~3 낮음//1–3 low ; 5 🟡 4~6 보통//4–6 moderate ; 8 🔴 7~10 높음: 실내에서!//7–10 high: stay in!
#5
^ :lab 🔵 🔴 💥 🧱 | 상자에 산소와 질소를 같이 넣으면 서로 방해하나? // If oxygen and nitrogen share a box, do they get in each other's way?
^ :lab 🔵 💥 + 🔴 💥 | 아니요! 서로 없는 듯이 저마다 벽을 두드려요. // No! Each hits the walls as if the other were not there.
^ :lab P₁ + P₂ = P | 그럼 전체 압력은 그냥 더하면 되겠네! // So the total pressure is just the sum!
^ :lab 21% → 21kPa | 맞아요. 공기의 21%가 산소니까 압력도 21%가 산소의 몫이에요. // Yes. Air is 21% oxygen, so oxygen's share is 21% of the pressure.
$ 1801 | 존 돌턴//John Dalton | 🌦️ 📔 57y 🫧
: :lab 🌬️ 101kPa [o2] ❓
~pie 🔴 산소//oxygen=21 kPa ; 🔵 나머지//others=80 kPa
: :lab 🫧 💧 100.0kPa ❓
~pie ⚪ 수소//hydrogen=96.8 kPa ; 💧 수증기//water vapour=3.2 kPa
: :lab N₂ 3 He 1 200kPa ❓
~pie 🔵 N₂ (3 mol)=150 kPa ; 🎈 He (1 mol)=50 kPa
@sph3u-b
#1
^ :day 🏃 → 3km ↑ 4km | 동쪽으로 3 km, 북쪽으로 4 km 갔어. 집에서 7 km 떨어진 거지? // I went 3 km east and 4 km north. So I am 7 km from home?
^ :day 🐦 ↗️ 📏 | 걸은 거리는 7 km지만 새가 날아가면 더 짧죠! // You walked 7 km, but a bird would fly less!
^ :lab 📐 3 4 5 | 아, 직각삼각형! 빗변이면 5 km네. // Oh, a right triangle! The hypotenuse is 5 km.
^ :lab 5km ↗️ ✓ | 방향까지 말해야 하는 양이 벡터예요. 그래서 그냥 더하면 안 돼요. // Quantities that need a direction are vectors, so you can't just add them.
$ 1840년대//1840s | 윌리엄 로언 해밀턴//William Rowan Hamilton | 🌉 ✏️ ↗️ 📐
: :day 🚶 40m → 30m ↑ ❓
~vec 40 0 동쪽 40 m//40 m east ; 0 30 북쪽 30 m//30 m north ; = 변위 50 m, 동에서 북으로 37°//displacement 50 m, 37° north of east
: :day 🏃 ⭕ 400m 80s ❓
~vs 🏃 평균 속력//Average speed: 거리 400 m ÷ 80 s, 5.0 m/s//400 m ÷ 80 s, 5.0 m/s ; 📍 평균 속도//Average velocity: 제자리로 돌아옴, 변위 0, 0 m/s//back at the start, displacement 0, 0 m/s
: :lab ⏱️ 💪 ⚖️ ↗️ 🏃 ❓
~vs ↗️ 벡터 (방향 필요)//Vector (needs direction): 힘, 변위//force, displacement ; 🔢 스칼라 (크기만)//Scalar (size only): 시간, 질량, 속력//time, mass, speed
#2
^ :day 🏎️ 💨 🆚 🚌 | 스포츠카랑 버스 둘 다 시속 100 km로 달리는데 뭐가 달라? // A sports car and a bus both reach 100 km/h. What's the difference?
^ :day 🏎️ 3s 🆚 🚌 30s | 거기까지 얼마나 빨리 도달하느냐죠! 그게 가속도예요. // How quickly they get there! That is acceleration.
^ :lab 0 4 8 12 16 20 | 5초에 0에서 20 m/s면 1초마다 4씩 늘어나네. // From 0 to 20 m/s in 5 s means 4 more every second.
^ :lab (m/s)/s = m/s² | 그래서 단위가 m/s²! '1초마다 속도가 얼마씩'이라는 뜻이에요. // Hence m/s²! It says how much velocity changes each second.
$ 1604 | 갈릴레오 갈릴레이//Galileo Galilei | ✉️ [ramp] ⏱️ 💧
: :day 🚲 2.0 → 10 4.0s ❓
~graph 시간 (s)//time (s) ; m/s ; 0,2 4,10 ; 기울기 = 8 ÷ 4.0 = 2.0 m/s²//slope = 8 ÷ 4.0 = 2.0 m/s²
: :lab 📈 0 → 20 → 20 ❓
~graph 시간 (s)//time (s) ; m/s ; 0,0 5,20 10,20 ; 아래 넓이: 삼각형 50 + 직사각형 100 = 150 m//Area: triangle 50 + rectangle 100 = 150 m
: :day ⚾ ↑ ⏸️ ❓
~force ⚾ ; D 중력, 가속도 9.8 m/s²//gravity, 9.8 m/s² ; = 속도는 0, 가속도는 0이 아니에요!//Velocity is 0, acceleration is not!
#3
^ :day 🚗 🛑 📏 ❓ | 브레이크를 밟으면 차가 몇 미터 가서 멈출까? // How many metres does a braking car need to stop?
^ :lab 📈 ⬛ = 📏 | 속도 그래프 아래 넓이가 거리예요. 사다리꼴 넓이만 구하면 돼요! // The area under the v–t graph is distance. Just find the trapezoid's area!
^ :lab ½ × ( v₁ + v₂ ) × t | 초등학교 때 배운 사다리꼴 공식이잖아! // That is the trapezoid formula from grade school!
^ :lab v₂² = v₁² + 2aΔd | 거기에 가속도 식을 끼우면 네 공식이 다 나와요. 외울 필요 없이 만들면 돼요. // Plug in the acceleration formula and all the equations appear. Derive, don't memorize!
$ 1300년대//1300s | 니콜 오렘//Nicole Oresme | 📊 ◺ 📏 ✏️
: :day 🚗 0 → 3.0m/s² 6.0s ❓
~graph 시간 (s)//time (s) ; m/s ; 0,0 6,18 ; 삼각형 넓이 = ½ × 6 × 18 = 54 m//Triangle area = ½ × 6 × 18 = 54 m
: :day 🚗 90km/h 🛑 ❓
~calc 🚗 90 ÷ 3.6 = 25 m/s ; 🛑 −5.0 m/s² > 0 = 25^2 + 2(−5.0)Δd > 625 ÷ 10 > 62.5 m
: :sea 🪨 ↓ 2.5s 🌊 ❓
~graph 시간 (s)//time (s) ; 떨어진 거리 m//fallen m ; 0,0 0.5,1.2 1,4.9 1.5,11 2,19.6 2.5,31 ; ½ × 9.8 × 2.5^2 = 31 m
#4
^ :day 🔫 🎯 🆚 🪙 ↓ | 총알을 수평으로 쏘는 순간 동전을 떨어뜨리면 뭐가 먼저 땅에 닿아? // If I fire a ball level and drop a coin at the same time, which lands first?
^ :day ⏱️ = ⏱️ 😲 | 동시에요! (공기를 무시하면) 중력은 옆으로 가는 속도에 관심이 없거든요. // Together (ignoring air)! Gravity doesn't care about sideways speed.
^ :lab → … → / ↓ ↓↓ ↓↓↓ | 그럼 옆은 일정하게, 아래는 점점 빠르게, 따로 계산하면 돼? // So sideways is steady, down gets faster, and I solve them separately?
^ :lab y = kx² ⌒ | 네! 둘을 합치면 포물선이에요. 농구 슛도 분수도 같은 곡선이죠. // Yes! Together they make a parabola, just like a basketball shot or a fountain.
$ 1638 | 갈릴레오 갈릴레이//Galileo Galilei | 💣 ⌒ 📖 ✓
: :room ⚽ → 1.25m 3.0m/s ❓
~calc ⬇️ 1.25 = ½ × 9.8 × t^2 → 0.505 s ; ➡️ 3.0 m/s > 3.0 × 0.505 > 1.5 m
: :day ⚽ 20m/s 30° ⏱️ ❓
~graph 시간 (s)//time (s) ; 높이 m//height m ; 0,0 0.25,2.2 0.5,3.8 0.75,4.7 1.02,5.1 1.3,4.7 1.55,3.7 1.8,2.1 2.04,0 ; 위로 1.02 s, 아래로 1.02 s = 2.0 s//up 1.02 s, down 1.02 s = 2.0 s
: :day ⚽ 📏 ❓
~calc ➡️ 20 × cos 30° = 17.3 m/s ; ⏱️ 2.04 s > 옆으로는 속도가 일정//sideways speed is steady > 17.3 × 2.04 > 35 m
#5
^ :day 🚗 📏 🚓 ❓ | 오타와에서 토론토까지 평균 90 km/h로 왔으니 과속은 안 한 거지? // I averaged 90 km/h from Ottawa to Toronto, so I never sped, right?
^ :day ☕ 0 / 🚗 110 | 평균만으로는 몰라요! 쉴 때는 0, 달릴 때는 110이었을 수도 있죠. // The average can't tell! It could be 0 at a stop and 110 on the road.
^ :lab ⏱️ 1 → 0.1 → 0.01 | 그럼 '지금 이 순간'의 속도는 어떻게 재? // Then how do you get the speed right now?
^ :lab 🔍 📈 / 📐 | 아주아주 짧은 시간으로 나눠요. 그래프에서는 접선의 기울기가 되죠. // Divide by a very, very short time. On a graph it is the slope of the tangent.
$ 1600년대 후반//late 1600s | 뉴턴과 라이프니츠//Newton and Leibniz | 📈 🔍 ∫ ✏️
: :lab d = 3t² 1s → 3s ❓
~graph t (s) ; d (m) ; 0,0 0.5,0.75 1,3 1.5,6.75 2,12 2.5,18.75 3,27 | 1,3 3,27 ; 빨간 선의 기울기: 24 ÷ 2 = 12 m/s//Slope of the red line: 24 ÷ 2 = 12 m/s
: :lab 📈 📐 5s ❓
~graph t (s) ; d (m) ; 3,4 7,20 ; 접선의 기울기: 16 ÷ 4 = 4.0 m/s//Slope of the tangent: 16 ÷ 4 = 4.0 m/s
: :day 🚗 450km 5h ❓
~bars 📊 평균 450 ÷ 5//average 450 ÷ 5=90 km/h ; 🚗 가장 빠를 때//fastest=110 km/h ; ☕ 쉴 때//at a stop=0 km/h
@sph3u-c
#1
^ :day 🚌 🛑 🤸 | 버스가 멈추는데 왜 나만 앞으로 날아가? 누가 밀었어? // The bus stopped and I flew forward. Who pushed me?
^ :day 🚌 🛑 / 🧍 → | 아무도 안 밀었어요! 버스만 멈추고 몸은 하던 대로 계속 간 거예요. 관성이죠. // Nobody! The bus stopped but your body kept going. That is inertia.
^ :lab 💪 ×2 / ⚖️ ×2 ❓ | 그럼 힘과 무게는 어떻게 얽혀? // So how do force and mass fit in?
^ :lab F = m × a | 힘이 두 배면 가속도도 두 배, 질량이 두 배면 반! 한 줄로 쓰면 F = ma예요. // Double the force, double the acceleration. Double the mass, half of it: F = ma.
$ 1687 | 아이작 뉴턴//Isaac Newton | 🍎 📖 🌙 ✏️
: :room 📦 50N → ← 20N ❓
~force 📦 ; R 50 N ; L 마찰 20 N//friction 20 N ; = 알짜힘 30 N ÷ 10 kg = 3.0 m/s²//net 30 N ÷ 10 kg = 3.0 m/s²
: :day 🚌 🛑 🧍 → ❓
~flow 🚌 함께 달림//Moving together > 🛑 버스만 느려짐//Only bus slows > 🤸 몸은 그대로 감 (관성)//You keep going (inertia) > 🔒 안전띠가 멈춰 줌//Seat belt stops you
: :snow ⛸️ 60kg ↔ ⛸️ 40kg ❓
~vs ⛸️ 60 kg: 힘 120 N ←, 2.0 m/s²//force 120 N ←, 2.0 m/s² ; ⛸️ 40 kg: 힘 120 N →, 3.0 m/s²//force 120 N →, 3.0 m/s²
#2
^ :day 🛷 🐕 🧍 🌨️ 😵 | 개, 썰매, 나, 눈… 힘이 너무 많아서 머리가 터질 것 같아! // Dog, sled, me, snow… too many forces! My head hurts!
^ :lab ✂️ 🛷 ⬜ | 주인공 하나만 오려 내요. 나머지 배경은 싹 지우고요. // Cut out just the star of the show. Erase everything else.
^ :lab 🛷 ↑ ↓ ← → | 그리고 그 주인공이 '받는' 힘만 화살표로? // And draw only the forces acting on it?
^ :lab ΣF_x / ΣF_y ✓ | 완벽해요! 가로 따로, 세로 따로 더하면 아무리 복잡해도 풀려요. // Perfect! Add across and up-down separately, and any problem unravels.
$ 1750 | 레온하르트 오일러//Leonhard Euler | ✏️ ⬜ ↑ → 📜
: :room 🛗 ↑ 🧍 70kg ⚖️ ❓
~force 🧍 ; U 체중계의 힘 826 N//scale force 826 N ; D 중력 686 N//gravity 686 N ; = 826 − 686 = 140 N = 70 × 2.0
: :lab 📦 2kg — 📦 3kg → 20N ❓
~calc 📦📦 전체 5 kg//whole 5 kg ; 💪 20 N > a = 20 ÷ 5 = 4.0 m/s² > T = 2 × 4.0 > 장력 8.0 N//tension 8.0 N
: :room 📕 🪑 ❓
~force 📕 ; U 수직 항력//normal force ; D 중력 mg//gravity mg ; = 크기가 같아서 알짜힘 0//Equal, so net force 0
#3
^ :space 🧑‍🚀 🌙 🦘 | 달에서는 왜 캥거루처럼 뛰어? 몸이 가벼워졌나? // Why do astronauts hop like kangaroos on the Moon? Did they get lighter?
^ :space ⚖️ 50kg = 50kg | 질량은 그대로예요. 당기는 힘, 무게만 줄었죠. // Their mass is the same. Only the pull, their weight, is smaller.
^ :lab F = ma → F = mg | 무게는 F = ma에서 a 자리에 g를 넣은 거네! // So weight is F = ma with g in place of a!
^ :space 🔨 ↓ = 🪶 ↓ | 네! 그래서 공기가 없는 달에서는 망치와 깃털이 함께 떨어져요. // Yes! So on the airless Moon a hammer and a feather fall together.
$ 1971 | 데이비드 스콧, 아폴로 15호//David Scott, Apollo 15 | 🌙 🔨 🪶 🧑‍🚀
: :space 🧍 50kg 🌍 🔴 ❓
~bars 50 kg인 학생의 무게//Weight of a 50 kg student ; 🌍 지구//Earth=490 N ; 🔴 화성//Mars=185 N
: :day 🪂 ↓ ❓
~force 🪂 ; U 공기 저항//air resistance ; D 무게//weight ; = 같아지면 알짜힘 0 → 종단 속도//When equal, net force 0 → terminal velocity
: :lab 📦 147N ⚖️ ❓
~calc 📦 147 N ; 🌍 9.8 N/kg > m = F_g ÷ g > 147 ÷ 9.8 > 15 kg
#4
^ :snow 🧦 🏠 ⛸️ 😆 | 양말 신고 마루에서 미끄럼 타기! 카펫에서는 왜 안 돼? // Sock-sliding on wood is fun! Why not on carpet?
^ :lab 🟫 🧦 🔍 〰️ | 표면마다 붙잡는 정도가 달라요. 그걸 숫자로 쓴 게 μ예요. // Each surface grips differently. That number is μ.
^ :room 🧍 🆚 🧍 🎒 🎒 | 가방을 메고 하면 더 뻑뻑해! // It is harder with heavy bags on!
^ :lab F_f = μ × F_N | 누르는 힘이 두 배면 마찰도 두 배! 그런데 놀랍게도 닿는 넓이는 상관없어요. // Twice the push, twice the friction! Surprisingly, contact area doesn't matter.
$ 1500년쯤//about 1500 | 레오나르도 다빈치//Leonardo da Vinci | 📦 📦 📓 ✏️
: :room 📦 20kg μ=0.30 ❓
~calc ⚖️ F_N = 20 × 9.8 = 196 N ; 🧦 μ = 0.30 > F_f = μF_N > 59 N
: :room 📦 100N → ❓
~force 📦 ; R 100 N ; L 마찰 59 N//friction 59 N ; = 알짜힘 41 N ÷ 20 kg = 2.1 m/s²//net 41 N ÷ 20 kg = 2.1 m/s²
: :room 📦 30N 😤 ❓
~bars 움직이려면 마찰 한계를 넘어야 해요//To move, beat the friction limit ; 💪 미는 힘//push=30 N ; 🧱 정지 마찰의 한계//static limit=49 N ; 안 움직여요! 이때 마찰은 딱 30 N//No movement! Friction is just 30 N
#5
^ :day 🎳 🏀 ↓ ❓ | 볼링공이 농구공보다 훨씬 빨리 떨어지겠지? // A bowling ball must fall much faster than a basketball, right?
^ :lab 🎳 — 🏀 ❓ | 그럼 둘을 끈으로 묶어 봐요. 가벼운 쪽이 붙잡아 느려질까요, 합쳐서 더 무거우니 빨라질까요? // Then tie them together. Does the light one slow it, or does the extra weight speed it up?
^ :lab 🐢 & 🐇 😵 | 느려져야 하는데 빨라져야 하고… 말이 안 되네! // It should be slower and also faster… That makes no sense!
^ :lab mg/m = g ✓ | 그러니 처음 생각이 틀린 거죠! 질량은 약분돼 사라져요. 모두 똑같이 떨어져요. // So the first idea was wrong! Mass cancels out and everything falls alike.
$ 1638 | 갈릴레오 갈릴레이//Galileo Galilei | 🧠 🎳 🔗 🏀 💡
: :space 🚀 ⛽ ❌ → ❓
~flow 🚀 엔진을 끔//Engine off > 🌌 마찰도 공기도 거의 없음//Almost no friction or air > 0️⃣ 알짜힘 0//Net force 0 > ➡️ 속도 그대로//Same velocity
: :space 🌙 🔨 🪶 ❓
~vs 🔨 망치//Hammer: 1.6 m/s², 동시에 도착//1.6 m/s², lands together ; 🪶 깃털//Feather: 1.6 m/s², 막는 공기가 없음//1.6 m/s², no air to slow it
: :space 🪐 4.0kg 100N ❓
~bars 중력장 세기//Gravitational field ; 🌍 지구//Earth=9.8 N/kg ; 🪐 이 행성 (100 ÷ 4.0)//This planet (100 ÷ 4.0)=25 N/kg
@sph3u-d
#1
^ :day 🛷 ↗️ 💪 | 썰매 줄을 비스듬히 당기면 힘이 다 앞으로 가는 거야? // If I pull a sled rope at an angle, does all my force go forward?
^ :lab ↗️ = → + ↑ | 아니요, 일부는 위로 새요. 앞으로 간 몫 F cos θ만 일을 해요. // No, some goes up. Only the forward part, F cos θ, does work.
^ :day 🐢 🆚 🐇 🪜 | 계단을 천천히 오르나 빨리 오르나 일은 같아? // Is climbing stairs slowly the same work as running up?
^ :lab W = / P = W ÷ ⏱️ | 일은 같지만 1초마다 한 일, 일률이 달라요. 빨리 오르면 숨이 차는 이유죠! // Same work, different power: work each second. That's why running leaves you breathless!
$ 18세기//18th century | 제임스 와트//James Watt | 🐴 ⚙️ 746_W 🚂
: :snow 🛷 50N 30° 20m ❓
~vec 43.3 0 앞으로 50 cos 30° = 43.3 N//forward 50 cos 30° = 43.3 N ; 0 25 위로 25 N (일 안 함)//upward 25 N (no work) ; = 줄의 힘 50 N → W = 43.3 × 20 = 866 J//rope 50 N → W = 43.3 × 20 = 866 J
: :room 🧍 60kg 🪜 4.0m 6.0s ❓
~calc 🧍 60 × 9.8 × 4.0 = 2352 J ; ⏱️ 6.0 s > P = 2352 ÷ 6.0 > 392 W
: :room 📦 → ← 12N ❓
~calc 🧱 12 N (반대쪽)//12 N (opposite) ; 📏 5 m > 12 × 5 × cos 180° > −60 J (열로 바뀜)//−60 J (becomes heat)
#2
^ :day 🎢 ↑ 😨 ↓ 😆 | 롤러코스터는 엔진도 없는데 어떻게 그렇게 빨라? // Roller coasters have no engine. How do they go so fast?
^ :day ⬆️ 🏦 ⚡ | 꼭대기로 올릴 때 높이 에너지를 저금했거든요. 내려오며 속도로 꺼내 써요. // Lifting it to the top saved up height energy. Coming down spends it as speed.
^ :lab mgh = ½mv² | 양쪽에 m이 있네? 지우면… 무거워도 속도는 같아? // There is an m on both sides… so mass doesn't change the speed?
^ :lab v = √(2gh) ✓ | 맞아요! 마찰이 없으면 오직 높이가 속도를 정해요. // Right! Without friction, only the height sets the speed.
$ 1700년대//1700s | 에밀리 뒤 샤틀레//Émilie du Châtelet | ⚪ ↓ 🟫 🕳️ v²
: :day ⚽ ↓ 20m ❓
~calc ⬆️ h = 20 m > mgh = ½mv^2 → v = √(2gh) > √(2 × 9.8 × 20) = √(392) > 19.8 m/s
: :lab 🕰️ 0.45m ❓
~calc ⬆️ h = 0.45 m > v = √(2gh) > √(2 × 9.8 × 0.45) > 3.0 m/s
: :day 🛝 50kg 3.0m 5.0m/s ❓
~pie 🏃 운동 에너지//kinetic=625 J ; 🔥 마찰로 생긴 열//lost to friction=845 J
#3
^ :lab 🧊 🔥 🌡️ 0°C ❓ | 얼음을 계속 데우는데 온도계가 0도에서 꼼짝을 안 해. 고장인가? // I keep heating ice but the thermometer is stuck at 0. Is it broken?
^ :lab 🧊 → 💧 [solid] → [liquid] | 멀쩡해요! 지금 들어간 열은 온도를 올리는 게 아니라 얼음의 손을 푸는 데 쓰여요. // It's fine! That heat isn't raising temperature; it is breaking ice's grip.
^ :lab 💧 🔥 → 🌡️ ↑ | 다 녹으면 그제야 올라가네! // Only when it has all melted does it climb!
^ :lab mcΔT / mL | 그래서 식이 두 개예요. 온도가 오를 땐 mcΔT, 녹거나 끓을 땐 mL! // Hence two formulas: mcΔT while warming, mL while melting or boiling!
$ 1760년쯤//about 1760 | 조지프 블랙//Joseph Black | 🧊 🌡️ ⏸️ 🔥
: :room 🫖 0.50kg 20°C → 100°C ❓
~calc 💧 0.50 kg ; 🌡️ ΔT = 80 °C ; c = 4180 > Q = mcΔT > 1.7 × 10^5 J
: :lab 🧊 0.20kg → 💧 ❓
~calc 🧊 0.20 kg ; L = 3.3 × 10^5 J/kg > Q = mL > 6.6 × 10^4 J
: :room ♨️ 80°C + 💧 20°C ❓
~line 20 80 °C ; 20 💧 2.0 kg ; 40 ⚖️ 섞으면 40 °C//mixed: 40 °C ; 80 ♨️ 1.0 kg
#4
^ :lab ☢️ 🍿 ⏱️ ❓ | 어떤 원자핵이 언제 붕괴할지 알 수 있어? // Can you tell when a certain nucleus will decay?
^ :lab 🍿 🍿 💥 | 팝콘처럼 하나하나는 몰라요. 하지만 수가 많으면 절반이 터지는 시간은 딱 정해져 있어요. // Like popcorn, not for a single one. But for many, the time for half to pop is fixed.
^ :lab 1 → ½ → ¼ → ⅛ | 두 번 지나면 다 없어지는 게 아니라 4분의 1이 남네! // After two half-lives it isn't gone; a quarter remains!
^ :lab N₀ × (½)ⁿ | 네, 매번 '남은 것의' 절반이니까요. 그걸 쓴 식이에요. // Yes, it's always half of what is left. That is what the formula says.
$ 1900 | 러더퍼드, 몬트리올 맥길 대학교//Rutherford at McGill, Montreal | 🍁 ☢️ ⏱️ 📉
: :body I-131 80mg 24d ❓
~half 80 mg ; 3 ; 반감기 8일//half-life 8 days
: :lab U-238 → α + ❓
~calc ⚛️ U: 238 / 92 ; 💥 α: 4 / 2 > 238 − 4 = 234,  92 − 2 = 90 > 토륨-234//thorium-234
: :lab ⚛️ 💨 💧 🍁 ❓
~flow 💨 핵분열: 너무 빠른 중성자//Fission: fast neutrons > 💧 중수가 느리게, 거의 안 흡수//Heavy water slows them > ⚛️ 천연 우라늄이 잡아먹음//Natural uranium captures > 🔄 연쇄 반응이 이어짐//Chain reaction continues
#5
^ :room 🔌 ⚡ 100 → 💡 ❓ | 발전소에서 만든 전기가 우리 집 전등에 얼마나 와? // How much of a power plant's energy reaches my lamp?
^ :day 🏭 40% → 🗼 90% → 💡 50% | 단계마다 조금씩 새요. 남은 몫을 계속 곱하면 돼요. // Some leaks at every step. Keep multiplying the shares.
^ :lab ☢️ α β γ 🧻 ❓ | 방사선도 다 똑같이 뚫고 지나가? // Does all radiation pass through things equally?
^ :lab α 🧻 / β 🥫 / γ 🧱 | 달라요. 알파는 종이, 베타는 알루미늄판, 감마는 두꺼운 납이나 콘크리트라야 크게 줄어요. // No. Paper stops alpha, aluminum stops beta, and gamma needs thick lead or concrete.
$ 1899 | 어니스트 러더퍼드//Ernest Rutherford | ☢️ 🧻 🥫 🧱
: :day 🏭 🗼 💡 ❓
~bars 처음 100에서 남는 에너지//Energy left from 100 ; ⛽ 연료//Fuel=100 ; 🏭 발전 × 0.40//Plant × 0.40=40 ; 🗼 송전 × 0.90//Lines × 0.90=36 ; 💡 전등 × 0.50//Lamp × 0.50=18
: :lab ⚙️ 70% 📦 10kg ↑ 5.0m ❓
~pie ⬆️ 들어 올리는 일//lifting=490 J ; 🔥 열//heat=210 J
: :room 🚨 α 🏠 ❓
~flow ☢️ 알파선이 나옴//Alpha leaves source > 🌬️ 공기 몇 cm에서 멈춤//Stops in a few cm of air > 🧱 플라스틱도 못 뚫음//Cannot pass plastic > ✅ 뜯거나 삼키지만 않으면 안전//Safe unless opened or swallowed
@sph3u-e
#1
^ :sea 🦆 〰️ 🌊 | 물결이 오는데 오리는 왜 떠내려가지 않고 까딱까딱만 해? // Waves roll in, so why does the duck just bob in place?
^ :sea 🦆 ↑ ↓ / 〰️ → | 파동은 물이 아니라 흔들림을 나르거든요. 에너지 택배죠! // Waves carry the wiggle, not the water. An energy delivery!
^ :lab ⏱️ T → λ | 한 번 흔들릴 때 파동은 얼마나 가? // How far does a wave go in one wiggle?
^ :lab v = λ ÷ T = fλ | 딱 한 파장이요! 그래서 빠르기는 파장 × 진동수예요. // Exactly one wavelength! So speed = wavelength × frequency.
$ 1887년쯤//about 1887 | 하인리히 헤르츠//Heinrich Hertz | ⚡ 📡 [wave] Hz
: :room 🎻 440Hz ❓
~waves 1 ; λ = 343 ÷ 440 = 0.78 m ; 한 파장이 팔 길이쯤이에요//One wavelength is about an arm's length
: :lab 🪢 20× 5s 0.60m ❓
~calc 🪢 20 ÷ 5 = 4.0 Hz ; 📏 0.60 m > v = fλ > 4.0 × 0.60 > 2.4 m/s
: :sea 🔊 500Hz 🌬️ → 🌊 ❓
~bars 진동수는 그대로, 파장만 바뀌어요//Same frequency, new wavelength ; 🌬️ 공기//air 340 ÷ 500=0.68 m ; 🌊 물//water 1500 ÷ 500=3.0 m
#2
^ :day 🏟️ 🙋 🙋 🙋 | 야구장 파도타기는 사람이 옆으로 달리는 거야? // In a stadium wave, do people run sideways?
^ :day 🙋 ↑ ↓ / 〰️ → | 아니죠, 위아래로만 움직여요. 진행 방향과 직각이라 횡파! // No, they only move up and down, at right angles to the wave: transverse!
^ :lab [spring] → [long] | 용수철을 앞뒤로 밀면? // What if I push a spring back and forth?
^ :lab 🔊 [long] 👂 | 같은 방향으로 흔들리니 종파예요. 소리도 공기를 이렇게 밀어서 전해져요. // It shakes along the direction of travel: longitudinal. Sound pushes air just like this.
$ 1926 | 해럴드 제프리스//Harold Jeffreys | 🌍 [wave] ❌ 🟠 💧
: :lab 💡 🔊 🎸 [spring] ❓
~vs ↕️ 횡파//Transverse: 빛, 기타 줄//light, guitar string ; ↔️ 종파//Longitudinal: 소리, 밀고 당긴 용수철//sound, pushed spring
: :space 💥 👂 ❓
~vs 👁️ 빛//Light: 물질이 없어도 감, 보임 ✓//needs no matter, you see it ✓ ; 👂 소리//Sound: 밀어 줄 입자가 필요, 안 들림 ✗//needs particles, you hear nothing ✗
: :sea 🍃 〰️ ❓
~cycle ⬆️ 마루에서 올라감//Up on the crest > ➡️ 살짝 앞으로//Slightly forward > ⬇️ 골에서 내려감//Down in the trough > ⬅️ 살짝 뒤로 (제자리)//Slightly back (same place)
#3
^ :day 🎠 👧 ✋ 💪 | 그네를 힘껏 미는데 왜 높이 안 올라가? // I push the swing so hard. Why won't it go high?
^ :day 🎠 ⏱️ ✋ ✓ | 박자가 중요해요! 그네가 돌아올 때마다 살짝 밀면 점점 커지죠. 이게 공명이에요. // Timing matters! A small push each time it returns builds up. That's resonance.
^ :room 🎸 300 + 🎸 304 = 〰️ | 거의 같은 두 소리를 같이 내면 왜 웅~웅~ 거려? // Why do two nearly equal notes go wah-wah-wah?
^ :lab 304 − 300 = 4 | 1초에 4번 딱 맞았다 어긋났다 하니까요. 맥놀이 수는 두 진동수의 차이! // They line up and cancel 4 times a second. Beats equal the difference!
$ 1700년쯤//about 1700 | 조제프 소뵈르//Joseph Sauveur | 🎼 🎹 〰️ 🔢
: :room 🎹 440Hz 〰️ 3 ❓
~line 435 445 Hz ; 437 🎹 후보 1: 조이면 맥놀이가 느려짐//option 1: tightening slows beats ; 440 🔱 소리굽쇠//tuning fork ; 443 🎹 후보 2//option 2
: :room 🎸 0.65m 286m/s ❓
~string 1 ; λ = 2 × 0.65 = 1.30 m → f = 286 ÷ 1.30 = 220 Hz
: :day 🎠 ⏱️ ❓
~flow 🎠 고유 진동수가 있음//Has a natural rhythm > ✋ 돌아올 때마다 살짝//Push at each return > ➕ 에너지가 쌓임//Energy adds up > 🚀 높이 올라감: 공명//Goes high: resonance
#4
^ :room 🎸 ☝️ → 🔊 ↑ | 기타 줄을 손가락으로 짚으면 왜 소리가 높아져? // Why does pressing a guitar string make the note higher?
^ :lab 🔴 〰️ 🔴 L = λ/2 | 떨리는 줄이 짧아지거든요. 줄에는 반 파장이 딱 들어가야 해요. // The vibrating part gets shorter, and it must hold exactly half a wavelength.
^ :lab L ½ → f ×2 | 줄을 반으로 짚으면 진동수가 두 배? // Pressing at the middle doubles the frequency?
^ :room 🎵 ×2 = 8va ✓ | 네, 정확히 한 옥타브 위! 피타고라스학파가 좋아한 비밀이에요. // Yes, exactly one octave up! A secret the Pythagoreans loved.
$ 기원전 500년쯤//about 500 BCE | 피타고라스학파//The Pythagoreans | 🎵 📏 2 : 1
: :day 🌡️ 20°C 🔊 ❓
~calc 🌡️ 20 °C > v = 331.4 + 0.606 × 20 > 343.5 m/s
: :sea 🚢 🔊 ↓ ↑ 0.80s ❓
~calc ⏱️ 0.80 s (왕복)//0.80 s (round trip) ; 🌊 1500 m/s > 1500 × 0.80 = 1200 m > ÷ 2 > 깊이 600 m//depth 600 m
: :room 🎤 90dB 🆚 🗣️ 60dB ❓
~bars 세기 (60 dB의 몇 배)//Intensity (times 60 dB) ; 60 dB=1 ; 70 dB=10 ; 80 dB=100 ; 90 dB=1000 ; 귀마개를 껴요!//Wear earplugs!
#5
^ :sea 🌊 → ← 🌊 ❓ | 파도 두 개가 정면으로 부딪히면 튕겨 나가? // Do two waves bounce off each other when they meet?
^ :lab 3 + 2 = 5 | 아니요, 유령처럼 겹쳐 지나가요! 겹치는 순간에는 높이를 더하기만 하면 돼요. // No, they pass through like ghosts! While overlapping, just add their heights.
^ :lab 3 + −3 = 0 😮 | 그럼 마루와 골이 만나면 사라질 수도 있어? // So a crest and a trough could cancel out?
^ :day 🎧 ✈️ 🤫 | 그 순간엔요! 소음 제거 헤드폰이 바로 그 마술이에요. // For that moment, yes! That is the trick in noise-cancelling headphones.
$ 1801 | 토머스 영//Thomas Young | 💡 [slit] [fringe] 🌊
: :lab +5 & −3 ❓
~bars 겹치는 순간의 높이 (cm)//Height while overlapping (cm) ; ⬆️ 마루//crest=+5 ; ⬇️ 골//trough=−3 ; ➕ 합//sum=+2
: :lab 🔴 0.40m 🔴 50Hz ❓
~string 3 ; 마디 사이 0.40 m = 반 파장 → λ = 0.80 m, v = 50 × 0.80 = 40 m/s//Nodes 0.40 m apart = half a wave → λ = 0.80 m, v = 50 × 0.80 = 40 m/s
: :day 🎧 ✈️ 🔇 ❓
~flow 🎤 마이크가 소음을 들음//Mic hears noise > 🔄 뒤집힌 파형을 만듦//Makes a flipped wave > ➕ 둘이 겹침//They overlap > 🤫 상쇄되어 조용//Cancel: quiet
@sph3u-f
#1
^ :room 🔌 🔌 🔌 💥 | 멀티탭에 다 꽂았더니 두꺼비집이 툭 내려갔어! // I plugged everything into one strip and the breaker tripped!
^ :lab P ÷ V = I ↑ | 기기마다 전류를 끌어가요. 병렬이라 전부 더해져서 15 A를 넘은 거예요. // Each device draws current. In parallel they add up and passed 15 A.
^ :lab V × I = P ❓ | 전압 곱하기 전류가 왜 전력이야? // Why is voltage times current power?
^ :lab ⚡/🔵 × 🔵/⏱️ = ⚡/⏱️ | 전하 하나의 에너지 × 1초에 지나는 전하 = 1초의 에너지! 전하가 약분돼요. // Energy per charge × charge per second = energy per second! Charge cancels.
$ 1845 | 구스타프 키르히호프//Gustav Kirchhoff | 🎓 🔋 🔀 📝
: :lab 2Ω 6Ω 3Ω 12V ❓
~ohm series ; 12 V ; 2 Ω ; 6 ∥ 3 = 2 Ω ; = I = 12 ÷ (2 + 2) = 3 A
: :lab 3A → 6Ω 3Ω ❓
~ohm parallel ; 6 V ; 6 Ω → 1 A ; 3 Ω → 2 A ; = 1 + 2 = 3 A ✓
: :room 💇 1500W 120V ❓
~bars 💇 드라이어//dryer=12.5 A ; 🔒 차단기 한계//breaker limit=15 A ; 혼자는 괜찮지만 큰 기기를 더하면 뚝!//Fine alone, but another big device trips it
#2
^ :lab 🧭 🔋 😮 | 전선 옆의 나침반이 저절로 돌아갔어! // The compass beside my wire turned by itself!
^ :lab ⚡ → 🧲 ⭕ | 전류가 흐르면 전선 둘레에 고리 모양 자기장이 생겨요. // Current makes rings of magnetic field around the wire.
^ :lab [coil] 🧲 ↑ | 전선을 돌돌 감으면 고리가 다 겹치겠네? // If I coil the wire, do the rings add up?
^ :day 🏗️ 🧲 🚗 | 맞아요! 강력한 전자석이 돼서 고철 자동차도 들어요. // Yes! A strong electromagnet that can lift scrap cars.
$ 1820 | 한스 크리스티안 외르스테드//Hans Christian Ørsted | 🔋 🧭 🎓 ❗
: :lab ⚡ ↑ 🧲 ❓
~flow 👍 오른손 엄지: 전류 위로//Right thumb: current up > ✊ 네 손가락이 감김//Fingers curl > 🔄 위에서 보면 시계 반대 방향//From above: counterclockwise
: :day 🏗️ 🧲 🚗 ❓
~vs ⚡ 전자석//Electromagnet: 켜면 붙임, 끄면 떨어뜨림, 세기 조절//on: picks up, off: drops, adjustable ; 🧲 영구 자석//Permanent: 늘 붙어 있음, 떼기 힘듦//always on, hard to release
: :lab [coil] ×2 ⚡ ×3 ❓
~calc 🧵 감은 수 × 2//turns × 2 ; ⚡ 전류 × 3//current × 3 > 2 × 3 > 약 6배//about 6 times
#3
^ :day 🚲 💡 ❓ | 자전거 전등은 건전지도 없는데 페달만 밟으면 켜져! // My bike light has no battery but glows when I pedal!
^ :lab 🧲 ↔ [coil] → ⚡ | 바퀴가 자석을 돌리거든요. 자기장이 변하면 코일에 전류가 생겨요. // The wheel spins a magnet. A changing field makes current in a coil.
^ :lab 🧲 ⏸️ → 0 | 자석을 가만히 두면? // What if the magnet stays still?
^ :lab 🧲 → ← [coil] 💪 | 0이에요! 그리고 코일은 늘 그 변화에 맞서요. 전등을 켜면 페달이 무거운 까닭이죠. // Zero! And the coil always fights the change, which is why pedalling feels harder with the light on.
$ 1831 | 마이클 패러데이//Michael Faraday | 📚 🧲 [coil] ⚡
: :lab 🧲 N → [coil] ❓
~force N ; R 다가감//moves in ; L 코일이 밀어냄//coil pushes back ; = 코일 끝도 N극이 되어 막아요 (렌츠)//Coil's end becomes north to oppose (Lenz)
: :lab 🧲 ↓ 🟤 🐌 ❓
~flow 🧲 자석이 떨어짐//Magnet falls > 🟤 구리관에 전류 유도//Currents in copper > ↕️ 움직임을 막는 자기장//Field opposes motion > 🐌 천천히 떨어짐//Falls slowly
: :room 📱 🔋 〰️ ❓
~flow 🔌 패드 코일에 교류//AC in pad coil > 🧲 변하는 자기장//Changing field > 📱 휴대폰 코일에 전압//Voltage in phone coil > 🔋 직류로 바꿔 충전//DC charges battery
#4
^ :day 🗼 ⚡ 500000V 😱 | 전봇대도 아니고 송전탑은 왜 그렇게 무섭게 전압이 높아? // Why do transmission towers use such scary high voltage?
^ :lab I²R 🔥 | 전선의 열은 전류의 제곱으로 새요. 전류를 줄여야 하죠. // Heat lost in wires grows with current squared, so we want low current.
^ :lab V ×10 → I ÷10 | 전압을 10배로 하면 전류는 10분의 1, 손실은? // Ten times the voltage, a tenth of the current. And the loss?
^ :lab 🔥 ÷100 ✓ | 100분의 1! 그리고 변압기가 감은 수 비율만큼 전압을 올렸다 내렸다 해요. // One hundredth! And transformers raise or lower voltage by the turns ratio.
$ 1880년대 말//late 1880s | 전류 전쟁: 에디슨과 테슬라//War of the currents: Edison and Tesla | DC 🆚 AC 🏆
: :lab [coil] 100 500 120V ❓
~bars 전압은 감은 수에 비례//Voltage follows turns ; 🔵 1차 100번//primary, 100 turns=120 V ; 🔴 2차 500번//secondary, 500 turns=600 V
: :room 🔌 120V → 6.0V ❓
~calc 🔌 120 V → 6.0 V ; 🧵 800번//800 turns > 800 × {6.0|120} > 40번//40 turns
: :day 🗼 10kV 🆚 100kV ❓
~bars 전선에서 잃는 전력//Power lost in the lines ; 10 000 V (100 A)=50 000 W ; 100 000 V (10 A)=500 W
#5
^ :lab 🔋 + → − 🆚 [e] ← | 전류는 +에서 −로 간다면서 전자는 반대로 간다고? // Current goes + to −, but electrons go the other way?
^ :lab 🪙 ❓ 🙈 | 전자를 모르던 때 찍었는데 반대였어요. 그래도 계산은 똑같이 맞아서 그냥 써요. // It was a guess before electrons were known, and it was backwards. The maths still works, so we kept it.
^ :room 🛁 💇 ⚡ ❓ | 젖은 손으로 드라이어를 만지지 말라는 건 왜야? // Why shouldn't I touch a dryer with wet hands?
^ :lab R ↓ → I ↑ 💀 | 젖으면 피부 저항이 100분의 1로 줄 수 있어요. 전류는 100배, 정말 위험해요! // Wet skin can have 1/100 the resistance, so 100 times the current. Truly deadly!
$ 1750년쯤//about 1750 | 벤저민 프랭클린//Benjamin Franklin | 🪁 ⚡ ➕ ➖ 🪙
: :room ✋ 🆚 ✋ 💧 120V ❓
~bars 120 V에 닿았을 때 전류//Current at 120 V ; ✋ 마른 손//dry=0.0012 A ; 💧 젖은 손//wet=0.12 A ; 0.1 A 안팎이면 목숨이 위험해요//Around 0.1 A can kill
: :room 🛁 🔌 🛡️ ❓
~flow ⚡ 나간 전류와 돌아온 전류 비교//Compares current out and back > ❗ 다르면 새는 중//Different: it is leaking > ✂️ 순식간에 차단//Cuts power at once > 🛡️ 사람이 안전//You are safe
: :lab [e] 1.6A 10s ❓
~calc ⚡ 1.6 A ; ⏱️ 10 s > Q = It = 16 C > 16 ÷ (1.6 × 10^-19) > 전자 1.0 × 10^20개//1.0 × 10^20 electrons
`);
