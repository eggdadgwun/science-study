/* 12학년 생물·화학: 만화(^), 역사 장면($), 예제 장면(:)과 풀이 그림(~). 형식은 js/parse.js 머리글 */
(globalThis.SCI = globalThis.SCI || []).push(String.raw`
@sbi4u-b
#1
^ :lab 🧱 🧱 🧱 → 🏰 | 우리 몸은 단백질이나 녹말 같은 거대한 분자를 어떻게 만들어? // How does my body build giant molecules like protein or starch?
^ :lab 🧩 + 🧩 → 🧩🧩 + [h2o] | 블록처럼 작은 조각을 이어요. 하나 이을 때마다 물이 한 방울 톡 나와요. // It snaps small pieces together like blocks. Each snap pops out one water.
^ :lab 🧩🧩 + [h2o] → ❓ | 그럼 물을 다시 넣으면 떨어지겠네? // So adding water back pulls them apart?
^ :body 🍚 + [h2o] → 🍬 🍬 🍬 | 맞아요, 그게 가수 분해! 밥을 소화할 때 몸속에서 하는 일이에요. // Yes, that is hydrolysis! It's what happens when you digest rice.
$ 1920 | 헤르만 슈타우딩거//Hermann Staudinger | [chain] 📏 🙄 → 🏅
: :lab [chain] 50 → [h2o] ❓
~calc 🧩 아미노산 50개//50 amino acids > 이음매 = 50 − 1//bonds = 50 − 1 > 물 49개//49 waters
: :day 🍚 😋 🆚 🥬 😐 ❓
~vs 🍚 녹말//Starch: α 연결, 효소가 딱 맞음, 포도당으로 소화//α linkages, enzyme fits, digested to glucose ; 🥬 셀룰로스//Cellulose: β 연결, 맞는 효소가 없음, 식이 섬유로 지나감//β linkages, no enzyme fits, passes as fibre
: :room 🧈 1g 🆚 🍞 1g ❓
~bars 1 g이 내는 에너지//Energy from 1 g ; 🧈 지방//fat=37 kJ ; 🍞 탄수화물//carbohydrate=17 kJ ; 지방은 덜 산화돼서 내줄 전자가 많아요//Fat is less oxidized, with more electrons to give
#2
^ :lab [chain] → [protein] ❓ | 단백질은 긴 실인데 왜 꼭 정해진 모양으로 접혀? // A protein is a long string. Why does it always fold one way?
^ :lab 💧 😱 → [protein] | 실에 물을 싫어하는 구슬이 섞여 있거든요. 걔들이 안쪽으로 숨으면서 접혀요. // Some beads hate water. They hide inside, and the string folds.
^ :lab 🟢 → 🔴 ❗ | 구슬 하나만 바꿔도 큰일 나? // Is changing just one bead a big deal?
^ :body 🔴 → 🌙 😣 | 네! 낫 모양 적혈구병은 구슬 하나가 바뀐 거예요. 모양이 곧 일이니까요. // Yes! Sickle cell disease is one changed bead. Shape decides the job.
$ 1948 | 라이너스 폴링//Linus Pauling | 🤧 🛏️ 📄 ✂️ 🌀
: :body 🔴 → 🌙 ❓
~flow 🧬 6번째 아미노산이 바뀜//6th amino acid changes > 💧 물을 싫어하는 자리가 생김//A water-fearing spot appears > 🧵 헤모글로빈끼리 달라붙음//Hemoglobins stick > 🌙 낫 모양, 혈관을 막음//Sickle shape blocks vessels
: :room 🥚 🔥 → 🍳 ❓
~flow 🥚 접힌 단백질//Folded protein > 🔥 수소 결합이 끊겨 풀림//Hydrogen bonds break, unfolds > 🧶 속이 드러나 서로 엉킴//Insides tangle > 🍳 식어도 안 돌아감//Cooling can't undo it
: :lab [protein] 💧 ❓
~vs 🙈 안쪽//Inside: 물을 싫어하는 R기, 서로 뭉침//hydrophobic R groups, cluster together ; 💧 바깥쪽//Outside: 극성이거나 전하를 띤 R기, 물과 닿음//polar or charged R groups, touch water
#3
^ :day 🎢 🧍 🧍 🧍 🧍 | 놀이공원 줄이 길 때 손님이 더 와도 놀이기구는 똑같이 돌잖아. // When the line is long, more visitors don't make the ride go faster.
^ :lab [enzyme] [sub] [sub] [sub] | 효소도 그래요! 활성 부위가 다 차면 기질을 더 넣어도 그대로예요. // Enzymes too! Once all active sites are busy, more substrate does nothing.
^ :lab [enzyme] ← 🚫 | 누가 자리에 먼저 앉아 버리면? // What if someone else takes the seat?
^ :lab 🚫 1 🆚 [sub] [sub] [sub] [sub] | 그게 경쟁적 저해제! 기질이 훨씬 많으면 자리를 되찾아요. // A competitive inhibitor! Plenty of substrate wins the seats back.
$ 1913 | 미하엘리스와 모드 멘텐//Michaelis and Maud Menten | 🍁 👩‍🔬 [enzyme] 📈
: :lab 🚫 🆚 [sub] [sub] [sub] ❓
~graph 기질 농도//substrate ; 속도//rate ; 0,0 1,33 2,50 4,67 8,80 16,89 24,92 | 0,0 1,14 2,25 4,40 8,57 16,73 24,80 ; 빨간 선(저해제)도 결국 최대 속도에 가까워져요//The red line (inhibitor) still nears the same maximum
: :lab [sub] ↑ ↑ ½ ❓
~graph 기질 농도//substrate ; 속도//rate ; 0,0 1,33 2,50 4,67 8,80 16,89 24,92 | 0,0 1,17 2,25 4,33 8,40 16,44 24,46 ; 최대가 절반에 머묾: 비경쟁적//Maximum stays at half: non-competitive
: :body X X X 🛑 ❓
~cycle ⚙️ 첫 효소가 일함//First enzyme works > 🧩 X가 쌓임//X builds up > 🛑 X가 첫 효소를 막음//X blocks first enzyme > 📉 X가 줄면 다시 켜짐//X falls, back on
#4
^ :lab [membrane] ❓ | 세포막은 왜 하필 두 겹이야? // Why does the cell membrane have two layers?
^ :lab 💧 [membrane] 💧 | 머리는 물을 좋아하고 꼬리는 싫어해요. 안팎이 다 물이라 꼬리끼리 마주 숨은 거죠. // Heads love water, tails hate it. With water on both sides, the tails hide facing each other.
^ :lab [plus] 🚧 [membrane] | 그럼 이온은 기름 층을 못 지나가잖아! // Then ions can't get through the oily middle!
^ :lab [plus] → 🚪 → ✓ | 그래서 단백질 문이 있어요. 거슬러 갈 땐 ATP를 내고 펌프를 쓰죠. // So there are protein doors. Going uphill costs ATP and needs a pump.
$ 1925 | 호르터르와 그렌델//Gorter and Grendel | 🔴 💧 📏 ×2
: :lab [o2] 🍬 K⁺ 🦠 → ❓
~rows O₂: 단순 확산: 막을 그냥 지나감//simple diffusion, straight through ; 🍬 포도당//Glucose: 촉진 확산: 운반체의 도움//facilitated diffusion by a carrier ; K⁺ ↑: 능동 수송: ATP를 씀//active transport, uses ATP ; 🦠 세균//Bacterium: 식세포 작용: 통째로 감쌈//phagocytosis, swallowed whole
: :body 🔴 💧 → 💥 ❓
~memb 증류수//distilled water ; 적혈구 속//red blood cell ; 0 ; 14 ; > ; 물이 들어와 터져요. 0.9% 식염수라면 양쪽이 같아 안전해요//Water rushes in and it bursts. With 0.9% saline both sides match
: :lab 📈 ➖ ❓
~graph 농도//concentration ; 속도//rate ; 0,0 2,20 4,40 6,60 8,80 10,100 | 0,0 1,30 2,45 4,58 6,63 8,66 10,67 ; 빨간 선: 운반체가 다 차서 평평해짐 = 촉진 확산//Red: carriers full, it levels off = facilitated diffusion
#5
^ :lab 🏭 [cell] 🔍 | 세포 안에는 왜 이렇게 주름진 막이 많아? // Why are there so many folded membranes in a cell?
^ :lab 📄 → 〰️〰️〰️ | 막이 작업대거든요. 접으면 좁은 곳에 작업대를 잔뜩 놓을 수 있어요. // Membranes are workbenches. Folding fits lots of them in a small space.
^ :body 💪 🔋🔋🔋 🆚 🧴 🔋 | 그럼 일 많은 근육 세포에는 미토콘드리아가 더 많겠네? // So hard-working muscle cells have more mitochondria?
^ :body 🫀 🔋🔋🔋🔋🔋 | 정답! 쉬지 않는 심장 세포에는 특히 많아요. // Correct! Heart cells never rest, so they have a great many.
$ 1940~50년대//1940s–50s | 클로드, 펄레이드, 드뒤브//Claude, Palade and de Duve | 🌀 🧪 🔬 🏅
: :body 🥞 → 🧪 💉 ❓
~flow 🧬 mRNA > 🏭 거친면 소포체가 단백질 합성//Rough ER makes protein > 📦 골지체가 포장//Golgi packs it > 🚚 세포 밖으로 (효소, 인슐린)//Exported (enzymes, insulin)
: :lab 🍬🍬 + [h2o] / NAD⁺ → NADH ❓
~rows 🍬🍬 → 🍬 + 🍬: 물이 결합을 자름 → 가수 분해//Water cuts the bond → hydrolysis ; NAD⁺ → NADH: 전자를 얻음 → 환원//Gains electrons → reduction
: :lab [acid] 5 🆚 7.2 ❓
~line 4 8 pH ; 5 🟢 리소좀: 효소가 활발//lysosome: enzymes active ; 7.2 😴 세포질: 거의 못 일함//cytoplasm: barely work
@sbi4u-c
#1
^ :body 🍞 ⚡ → 💵 | 빵에 에너지가 많은데 왜 굳이 ATP로 바꿔? // Bread has lots of energy. Why bother turning it into ATP?
^ :day 💎 🥤 ❌ / 🪙 🥤 ✓ | 금덩이로 음료수를 살 수 없잖아요. ATP는 어디서나 쓰는 동전이에요. // You can't buy a drink with a gold bar. ATP is small change accepted everywhere.
^ :lab ➖ ➖ ➖ 😖 | 그 동전엔 어떻게 에너지가 들어 있어? // How does that coin hold energy?
^ :lab ➖ ➖ + ➖ 😌 ⚡ | 음전하 셋이 서로 밀며 억지로 붙어 있어요. 끝이 떨어져 더 안정해지면서 에너지가 나와요. // Three negatives are crammed together. When the end leaves, things settle down and energy comes out.
$ 1929 | 카를 로만//Karl Lohmann | 💪 🔬 ⚡ ➖➖➖
: :lab +14 & −30.5 ❓
~bars ΔG (kJ/mol) ; 🧗 하고 싶은 반응//wanted reaction=+14 ; ⚡ ATP 가수 분해//ATP hydrolysis=−30.5 ; ➕ 합//total=−16.5 ; 합이 음수라 저절로 일어나요//The total is negative: spontaneous
: :body 🧈 💎 🆚 ⚡ 🪙 ❓
~vs 🧈 지방 분자//Fat molecule: 한 번에 너무 큼, 남으면 열로 샘//too big for one step, extra is lost as heat ; 🪙 ATP: 알맞게 작음, 거의 모든 효소가 받음//small and handy, nearly every enzyme takes it
: :lab ⚡ ✋ 🆚 ⚙️ ❓
~vs ✋ 기질 수준 인산화//Substrate-level: 효소가 인산을 직접 건넴, 해당 과정과 크렙스 회로, 조금//enzyme hands over phosphate, glycolysis and Krebs, a little ; ⚙️ 산화적 인산화//Oxidative: H⁺ 기울기로 합성 효소를 돌림, 전자 전달계, 대부분//H⁺ gradient turns the synthase, electron transport, most of it
#2
^ :lab 🍬 🔥 💥 / 🍬 ⚡ 🐢 | 포도당을 그냥 확 태우면 안 돼? // Why not just burn glucose in one go?
^ :day 🪨 ↓ 💥 🆚 💧 ↓ ⚙️ | 그럼 열로 다 날아가요. 폭포에 물레방아를 여러 개 놓듯 조금씩 꺼내야 해요. // It would all be lost as heat. Take it bit by bit, like many water wheels on a waterfall.
^ :lab [e] → H⁺ H⁺ H⁺ ↑ | 전자가 떨어지면서 H⁺를 위로 퍼 올린다고? 댐이네! // Falling electrons pump H⁺ up? That's a dam!
^ :lab H⁺ ↓ ⚙️ → ⚡ ⚡ ⚡ | 딱 댐이에요! H⁺가 쏟아져 내려오며 ATP 합성 효소라는 터빈을 돌려요. // Exactly a dam! H⁺ pours back and spins a turbine called ATP synthase.
$ 1961 | 피터 미첼//Peter Mitchell | 🌊 ⚙️ 🙄 → 🏅
: :lab ☠️ [e] 🛑 ❓
~flow ☠️ 청산가리가 마지막 단백질을 막음//Cyanide blocks last protein > 🛑 전자가 멈춤//Electrons stop > 📉 H⁺ 기울기가 사라짐//H⁺ gradient lost > 🧠 ATP 부족: 뇌와 심장부터 위험//No ATP: brain, heart fail
: :lab 🍬 → 6 [co2] ❓
~bars 단계마다 나오는 CO₂//CO₂ from each stage ; 해당 과정//Glycolysis=0 ; 피루브산 산화//Pyruvate oxidation=2 ; 크렙스 회로//Krebs cycle=4
: :lab NADH 10 FADH₂ 2 ❓
~calc 🔵 10 × 2.5 = 25 ; 🟢 2 × 1.5 = 3 > 25 + 3 = 28 > + 4 (기질 수준)//+ 4 (substrate-level) > 최대 약 32 ATP//about 32 ATP at most
#3
^ :day 🏃 💨 😵 🦵 🔥 | 전력 질주하면 숨이 모자란데 근육은 어떻게 계속 움직여? // When I sprint and run short of oxygen, how do my muscles keep going?
^ :lab 🍬 → ⚡ ⚡ | 산소 없이도 되는 해당 과정으로 급한 대로 ATP 2개를 얻어요. // Glycolysis works without oxygen and gives a quick 2 ATP.
^ :lab NAD⁺ → NADH ❗ | 그런데 NAD⁺가 다 떨어지면? 빈 트럭이 없으면 못 싣잖아. // But if NAD⁺ runs out? No empty trucks, no loading.
^ :lab NADH → NAD⁺ + 🥛 / 🍺 | 그래서 전자를 피루브산에 내려놓고 트럭을 비워요. 그 결과가 젖산이나 에탄올! // So trucks dump their electrons on pyruvate. The result is lactate or ethanol!
$ 1897 | 에두아르트 부흐너//Eduard Buchner | 🧫 💧 🍬 🫧 😲
: :room 🍞 🫧 🍷 ❓
~flow 🍞 효모가 발효//Yeast ferments > 🫧 CO₂가 반죽을 부풀림//CO₂ raises dough > 🔥 오븐에 넣음//Into the oven > 💨 에탄올은 거의 날아감//Ethanol evaporates
: :lab ⚡ 2 🆚 ⚡ 30 ❓
~bars 포도당 하나에서 얻는 ATP//ATP from one glucose ; 🍺 발효//fermentation=2 ; 🫁 산소 호흡//aerobic=30 ; {2|30} × 100% = 약 7%//{2|30} × 100% = about 7%
: :lab NAD⁺ 0 🛑 ❓
~cycle 🍬 해당 과정이 NAD⁺를 씀//Glycolysis uses NAD⁺ > 🚚 NADH가 됨//Becomes NADH > 🥛 피루브산에 전자를 줌//Gives electrons to pyruvate > ♻️ NAD⁺ 회복 (막히면 ATP 0)//NAD⁺ restored (if not, zero ATP)
#4
^ :day 🌳 [o2] ❓ | 나무가 내놓는 산소는 CO₂에서 나온 거지? 둘 다 O₂가 있잖아. // The oxygen from trees comes from CO₂, right? It has O₂ in it.
^ :day 💧 ✂️ ☀️ → [o2] | 땡! 물에서 나와요. 빛이 물을 쪼개고 남은 산소를 버리는 거예요. // Nope! It comes from water. Light splits water and the oxygen is thrown away.
^ :lab ☀️ → 🔋 🔋 → 🍬 | 그럼 CO₂는 어디에 써? // Then what is the CO₂ for?
^ :lab [co2] + 🔋 → 🍬 | 빛 반응이 충전한 ATP와 NADPH로 CO₂를 이어 당을 만들어요. 캘빈 회로죠. // The light reactions charge ATP and NADPH, and those join CO₂ into sugar: the Calvin cycle.
$ 1941 | 루빈과 케이먼//Ruben and Kamen | 💧 ¹⁸O 🌿 → [o2]
: :lab 💧 ¹⁸O 🌿 → ❓
~flow 💧 H₂¹⁸O를 줌//Give H₂¹⁸O > ☀️ 빛 반응이 물을 쪼갬//Light splits water > 🫧 ¹⁸O₂ 기체로 나옴//Leaves as ¹⁸O₂ gas
: :lab 💡 → 🌑 🌿 ❓
~graph 시간//time ; 농도//amount ; 0,50 3,50 4,65 6,78 8,82 | 0,50 3,50 4,34 6,20 8,15 ; 빛을 끄면 PGA는 늘고(파랑) RuBP는 줄어요(빨강)//Lights off: PGA rises (blue), RuBP falls (red)
: :lab 🟢 💡 🌿 ❓
~bars 엽록소가 흡수하는 정도 (대략)//Light absorbed by chlorophyll (rough) ; 🔵 파랑//blue=90 ; 🟢 초록//green=15 ; 🔴 빨강//red=80 ; 초록빛은 많이 튕겨 나가요. 그래서 잎이 초록!//Much green bounces off, which is why leaves are green!
#5
^ :room 🍬 [o2] 🔥 ❌ | 설탕은 산소랑 만나면 에너지를 내놓는다며? 식탁 위 설탕은 왜 멀쩡해? // Sugar plus oxygen gives energy. So why does table sugar just sit there?
^ :lab 🪨 ⛰️ ↓ | 언덕 앞에 작은 턱이 있어서 그래요. 활성화 에너지죠. 효소가 그 턱을 낮춰요. // There is a bump before the slope: activation energy. Enzymes lower it.
^ :body 🏃 🥵 | 그럼 운동하면 더운 건? // And why do I get hot when I exercise?
^ :body 🍞 → ⚡ + 🔥 | 에너지를 바꿀 때마다 일부는 열로 새거든요. 열역학 제2법칙이에요! // Every energy change leaks some heat. That's the second law!
$ 1840년대//1840s | 제임스 줄//James Joule | ⚖️ ↓ 💧 🌡️ ↑
: :lab 2870 → ⚡ 32 ❓
~pie ⚡ ATP에 저장//stored in ATP=976 kJ ; 🔥 열//heat=1894 kJ
: :room 🍬 🔥 ❌ ❓
~draw plot exo ; 진행//progress ; 에너지//energy ; 내리막이지만 앞의 언덕을 넘어야 해요//It is downhill, but the hump comes first
: :day 🏃 🥵 ❓
~flow 🍞 음식의 에너지//Food energy > ⚡ ATP로 (일부는 열)//To ATP (some heat) > 💪 움직임으로 (또 일부는 열)//To motion (more heat) > 🥵 많이 쓸수록 더움//More use, more heat
@sbi4u-d
#1
^ :lab 🧬 A T G C ❓ | DNA 글자는 네 개뿐인데 왜 꼭 A는 T, G는 C랑만 짝이야? // DNA has only four letters. Why does A pair only with T, and G with C?
^ :lab 📏 = 📏 = 📏 | 사다리 폭이 일정하거든요. 큰 글자와 작은 글자가 만나야 딱 맞아요. // The ladder has a constant width, so a big letter must meet a small one.
^ :lab [strand] → A T G ❓ | 그럼 한쪽만 있어도 다른 쪽을 맞힐 수 있네? // So with one side I can work out the other?
^ :lab [strand] → [strand] [strand] | 바로 그게 복제의 비밀이에요! 풀고, 저마다 짝을 채우면 두 벌이 되죠. // That is the secret of copying! Unzip, fill in partners, and you have two.
$ 1952~53//1952–53 | 프랭클린, 왓슨, 크릭//Franklin, Watson and Crick | 📷 ✖️ 🧬 💡
: :lab A 30% → G ❓
~pie A=30% ; T=30% ; G=20% ; C=20%
: :lab ATGCCT ❓
~draw dna A,T,G,C,C,T
: :lab [strand] ❌ ✂️ ❓
~flow 🔗 두 가닥이 붙어 있음//Strands stay together > ❌ 헬리케이스 없음//No helicase > 🙈 염기가 안 드러남//Bases stay hidden > 🛑 복제 시작 불가//Copying cannot begin
#2
^ :lab 🔤 4 → 20 ❓ | 글자는 네 개인데 아미노산은 스무 가지야. 어떻게 적어? // Four letters, but twenty amino acids. How can you write them?
^ :lab 4 → 16 → 64 ✓ | 한 글자는 4가지, 두 글자는 16가지, 세 글자면 64가지! 그래서 세 글자씩 읽어요. // One letter gives 4, two give 16, three give 64! So it is read in threes.
^ :lab 🧬 🏰 🔒 → ❓ | DNA는 핵 안에 있는데 단백질은 밖에서 만들잖아. // But DNA is in the nucleus and protein is made outside.
^ :lab 📖 → 📱 → 🍳 | 그래서 사본을 보내요! 원본 요리책은 두고 mRNA라는 쪽지만 주방으로. // So a copy is sent! The cookbook stays, and a note called mRNA goes to the kitchen.
$ 1961 | 니런버그와 마테이//Nirenberg and Matthaei | UUU 🧪 → Phe ❗
: :lab TAC GGA ATT → ❓
~rows TAC: AUG → 시작 (Met)//AUG → start (Met) ; GGA: CCU → 프롤린//CCU → proline ; ATT: UAA → 종결//UAA → stop
: :lab AUG UUU GGC UAA ❓
~flow 🟢 AUG Met > 🔵 UUU Phe > 🟡 GGC Gly > 🛑 UAA 끝: 모두 3개//UAA stop: 3 in all
: :lab 🧩 120 → 🔤 ❓
~calc 🧩 120 ; 🛑 1 > 120 + 1 = 코돈 121개//120 + 1 = 121 codons > 121 × 3 > 염기 363개//363 bases
#3
^ :lab THE CAT ATE ✏️ | 유전자 글자를 하나 틀리면 어떻게 돼? // What if one letter of a gene is wrong?
^ :lab CAT → CAR | 바꿔 쓰면 단어 하나만 달라져요. 뜻이 통할 때도 있죠. // Swap a letter and only one word changes. It may still make sense.
^ :lab THC ATA TE… 😵 | 하나가 빠지면? // And if one goes missing?
^ :lab 🚃 ↔ 🚃 🚃 💥 | 그 뒤로 전부 한 칸씩 밀려 엉망이 돼요. 틀 이동 돌연변이, 제일 무섭죠! // Everything after shifts by one and turns to nonsense: a frameshift, the nasty one!
$ 1961 | 자코브와 모노//Jacob and Monod | 🦠 🥛 🔘 ✓
: :lab UAU → UAA / UAC ❓
~rows UAU → UAA: Tyr → 종결 🛑 난센스 돌연변이//Tyr → stop 🛑 nonsense ; UAU → UAC: Tyr → Tyr 😌 침묵 돌연변이//Tyr → Tyr 😌 silent
: :lab −1 🆚 −3 ❓
~vs 1️⃣ 하나 빠짐//Lose 1: THC ATA TE, 뒤가 모두 밀림, 대개 더 나쁨//THC ATA TE, all shifts, usually worse ; 3️⃣ 셋 빠짐//Lose 3: THE ATE, 아미노산 하나만 빠짐//THE ATE, one amino acid lost
: :lab 🦠 🥛 + 🍬 ❓
~flow 🥛 젖당이 억제자를 뗌//Lactose removes repressor > 🍬 포도당도 많음//Glucose is plentiful too > 😴 활성자 CAP가 안 붙음//Activator CAP stays off > 📉 lac 발현은 조금만//Low lac expression
#4
^ :day 🕵️ 💇 1 → 🧬 ❓ | 머리카락 한 올로 범인을 어떻게 찾아? DNA가 너무 적잖아. // How can one hair catch a criminal? There's so little DNA.
^ :lab 1 → 2 → 4 → 8 | 복사하면 돼요! 한 번 돌릴 때마다 두 배. // Copy it! Every cycle doubles it.
^ :lab 2^30 = ❓ | 30번 돌리면 얼마나 돼? // How much after 30 cycles?
^ :lab 🧬 × 1000000000 😲 | 약 10억 개! 두어 시간이면 충분히 검사할 양이 돼요. // About a billion! In a couple of hours you have plenty to test.
$ 1983 | 캐리 멀리스//Kary Mullis | 🌙 🚗 💡 🧬
: :lab 🧬 × 2 × 2 … 20 ❓
~graph 횟수//cycle ; 개수//copies ; 0,1 1,2 2,4 3,8 4,16 5,32 6,64 ; 20번이면 2^20 = 약 105만 개//After 20: 2^20 = about 1.05 million
: :lab ⭕ 9000 ✂️ ✂️ ❓
~bars 젤에서 간 거리: 짧을수록 멀리//On the gel: shorter goes farther ; 조각 1//piece 1=5500 bp ; 조각 2//piece 2=3500 bp ; 원을 두 번 자르면 두 조각//Two cuts in a circle make two pieces
: :lab 🧍 🧬 → 🦠 ❓
~flow 🧍 사람 유전자 (인트론 있음)//Human gene (with introns) > ✂️ 성숙한 mRNA//Mature mRNA > 🔄 역전사로 cDNA//Reverse transcribe to cDNA > 🦠 세균도 읽을 수 있음//Bacteria can read it
#5
^ :lab 🧬 🆚 [protein] ❓ | 유전 물질이 단백질이 아니라 DNA인 걸 어떻게 알았어? // How did they know genes are DNA, not protein?
^ :lab 👾 P ✨ / S ✨ | 바이러스에 형광펜을 칠하듯 표시했어요. DNA에는 인, 단백질에는 황! // They tagged viruses like using highlighters: phosphorus for DNA, sulfur for protein!
^ :lab 👾 → 🦠 P ❓ S ❓ | 세균 안으로 들어간 건? // Which one went inside the bacteria?
^ :lab 🦠 P ✨ ✓ | 인, 그러니까 DNA였어요! 믹서로 껍데기를 털어 내고 확인했죠. // Phosphorus, so DNA! They shook off the shells in a blender and checked.
$ 1952 | 허시와 체이스//Hershey and Chase | 👾 🦠 🥤 ✨
: :lab ¹⁵N → ¹⁴N ¹⁴N ❓
~rows 0️⃣ 처음//Start: 무거움 100%//100% heavy ; 1️⃣ 한 번 뒤//After one: 중간 100%//100% intermediate ; 2️⃣ 두 번 뒤//After two: 중간 50%, 가벼움 50%//50% intermediate, 50% light
: :day ☀️ 🧬 ⚠️ ❓
~flow ☀️ 자외선이 T끼리 붙임//UV joins neighbouring T's > 🔧 보통은 효소가 고침//Enzymes normally repair > ❌ 이 환자는 못 고침//These patients cannot > 📈 돌연변이가 쌓임//Mutations build up
: :lab P S 👾 ❓
~vs 🟢 ³²P: DNA에만 표시, 세균 안에서 발견//tags DNA only, found inside ; 🟡 ³⁵S: 단백질에만 표시, 바깥에 남음//tags protein only, left outside
@sbi4u-e
#1
^ :snow 🥶 🌡️ 37°C ❓ | 밖이 영하 20도인데 어떻게 내 몸은 늘 37도야? // It's −20 outside. How is my body always 37?
^ :body 🌡️ 📉 → 🥶 💪 | 몸속에 자동 온도 조절기가 있어요. 내려가면 떨어서 열을 내죠. // You have a built-in thermostat. When it drops, you shiver to make heat.
^ :body 🌡️ 📈 → 💦 | 올라가면 땀을 내고? // And sweat when it rises?
^ :body ↕️ → ➖ ✓ | 네, 변화를 되돌리는 음성 피드백이에요. 제자리로 오면 신호도 꺼져요. // Yes, negative feedback reverses the change, then the signal switches off.
$ 1926 | 월터 캐넌//Walter Cannon | 🌡️ ⚖️ 📖 🏷️
: :snow 🥶 → 🌡️ ❓
~cycle 📉 체온이 떨어짐//Temperature falls > 🧠 시상하부가 알아챔//Hypothalamus detects > 🥶 떨고, 피부 혈관이 좁아짐//Shiver, narrow vessels > 📈 체온이 오르면 신호가 꺼짐//Rises, signal stops
: :body 🩸 🍬 👶 ❓
~vs ➕ 양성 (변화를 키움)//Positive (pushes further): 혈액 응고, 출산//blood clotting, labour ; ➖ 음성 (변화를 되돌림)//Negative (reverses): 혈당 조절//blood sugar control
: :body 🤒 🥶 ❓
~line 35 41 °C ; 37 🥶 지금 체온: 낮다고 느낌//now: feels too low ; 39 🎯 새 목표//new set point
#2
^ :body ☝️ 🔥 → 🧠 ⚡ | 손가락에서 뇌까지 신호가 번개처럼 빨라! 전선이 있는 거야? // Signals race from finger to brain! Are there wires?
^ :body [neuron] Na⁺ → ⚡ | 전선 대신 문이 있어요. 나트륨이 와르르 들어오면 전압이 뒤집혀요. // Doors instead of wires. Sodium rushes in and the voltage flips.
^ :body 🚪 🚪 🚪 🚪 → | 옆문이 차례로 열리는 거네, 도미노처럼! // So the next door opens, then the next, like dominoes!
^ :body 🧈 🦘 💨 | 맞아요. 말이집이 있으면 껑충껑충 건너뛰어 훨씬 빨라요. // Right. With myelin the signal hops and goes much faster.
$ 1952 | 호지킨과 헉슬리//Hodgkin and Huxley | 🦑 ⚡ 📈 ✏️
: :body 🧠 [neuron] 🧈 ❌ ❓
~vs 🧈 말이집이 온전함//Healthy myelin: 껑충 건너뜀, 빠르고 또렷함//signal hops, fast and clear ; ❌ 말이집이 상함//Damaged myelin: 느리거나 끊김, 힘이 빠지고 균형·시력 이상//slow or lost, weakness, poor balance and vision
: :body ☠️ 💨 💪 ❓
~flow ☠️ 분해 효소를 막음//Blocks the enzyme > 🔵 아세틸콜린이 계속 남음//Acetylcholine stays > 💪 근육이 계속 수축//Muscles stay contracted > 🫁 호흡 근육이 멈춤//Breathing fails
: :body 🦶 ⚡ 1.2m 60m/s ❓
~calc 📏 1.2 m ; ⚡ 60 m/s > t = 1.2 ÷ 60 > 0.020 s
#3
^ :body 🩸 📨 📨 📨 | 호르몬은 피를 타고 온몸에 퍼지는데 왜 몇 군데만 반응해? // Hormones go everywhere in the blood. Why do only some parts respond?
^ :body 📨 🔑 → 🔒 ✓ / 🚪 ❌ | 편지는 모두에게 가지만 열쇠 구멍, 수용체가 있는 세포만 읽을 수 있어요. // Everyone gets the letter, but only cells with the keyhole, a receptor, can read it.
^ :body 🍰 → 🍬 ↑ 😰 | 케이크를 먹으면 당이 치솟을 텐데? // Won't cake send my sugar soaring?
^ :body 💉 ↓ ⚖️ ↑ 🔔 | 인슐린이 내리고 글루카곤이 올려요. 둘이 시소처럼 균형을 맞추죠. // Insulin lowers it, glucagon raises it. They balance like a seesaw.
$ 1902 | 베일리스와 스탈링//Bayliss and Starling | ✂️ [neuron] 🩸 📨
: :body 🍽️ 🍬 ↑ ❓
~cycle 🍽️ 혈당이 오름//Sugar rises > 💉 이자가 인슐린을 냄//Pancreas sends insulin > 📦 세포가 흡수, 간이 저장//Cells take in, liver stores > 📉 혈당이 내려 인슐린도 줄어듦//Sugar and insulin fall
: :body 💊 🆚 💉 ❓
~vs 💊 먹으면//Swallowed: 단백질이라 소화됨, 아미노산으로 잘림//a protein, so digested, cut into amino acids ; 💉 주사하면//Injected: 그대로 피로 들어감, 제 일을 함//enters blood whole, does its job
: :body 🧂 ❌ 🦋 ↑ ❓
~flow ❌ 아이오딘 부족//No iodine > 📉 티록신을 못 만듦//No thyroxine > 📈 막는 신호가 없어 TSH가 계속 나옴//Nothing stops TSH > 🦋 갑상샘이 커짐//Thyroid grows
#4
^ :body 🩸 🗑️ ❓ | 콩팥은 피에서 나쁜 것만 쏙 골라내는 거지? // Kidneys pick out only the bad stuff, right?
^ :room 🎒 → 🧺 → 🔑 ✓ | 반대예요! 가방을 통째로 쏟고 필요한 것만 다시 넣는 식이죠. // The opposite! Like emptying your whole bag and putting back what you need.
^ :body 180L 😱 | 하루에 180리터나 쏟는다고? // It empties 180 litres a day?
^ :body 178.5L ↩️ 1.5L 🚽 | 네, 그중 99%를 다시 가져와요. 처음 보는 독도 저절로 버려지니 똑똑한 방법이죠. // Yes, and takes back 99%. Even brand-new toxins get thrown out, so it is clever.
$ 1943 | 빌럼 콜프//Willem Kolff | 🌭 🧻 🌀 🩸
: :body 180L → 1.5L ❓
~pie ↩️ 다시 흡수//reabsorbed=178.5 L ; 🚽 소변//urine=1.5 L
: :body 🍬 🚽 💧 ❓
~flow 🍬 혈당이 너무 높음//Too much glucose > 🚚 운반체가 꽉 참//Carriers are full > 💧 남은 당이 물을 붙잡음//Leftover sugar holds water > 🚽 소변과 갈증이 늘어남//More urine, thirst
: :body 🍺 🚽 😵 ❓
~flow 🍺 알코올//Alcohol > 🚫 ADH를 막음//Blocks ADH > 💧 물을 덜 되찾음//Less water recovered > 😵 묽은 소변, 탈수//Dilute urine, dehydration
#5
^ :day 🏃 😮‍💨 💨 | 뛰면 숨이 가쁜 게 산소가 모자라서만은 아니라며? // I hear panting after a run isn't just about oxygen?
^ :body [co2] ↑ → H⁺ ↑ [acid] | CO₂가 쌓여 피가 산성이 되려 하거든요. 그걸 후후 내보내는 거예요. // CO₂ builds up and blood starts to turn acidic. Panting blows it out.
^ :body 😰 💨 💨 💨 → 😵 | 그럼 너무 많이 내쉬면? // What if I breathe out too much?
^ :body [co2] ↓ → pH ↑ 😵 | 이번엔 pH가 올라 어지러워요. 천천히 숨 쉬면 균형이 돌아와요. // Then pH rises and you feel dizzy. Slow breathing restores the balance.
$ 1908 | 로런스 헨더슨//Lawrence Henderson | 🩸 ⇌ H⁺ 📝
: :body 💊 → 🥚 ❌ ❓
~flow 💊 에스트로겐과 프로게스테론이 일정//Steady estrogen, progesterone > 🧠 뇌하수체에 음성 피드백//Negative feedback > 📉 FSH와 LH가 낮음//FSH, LH stay low > 🥚 LH 급증 없음: 배란 안 함//No LH surge: no ovulation
: :body 😰 💨 💨 😵 ❓
~flow 💨 CO₂가 너무 많이 나감//Too much CO₂ leaves > ⬅️ H⁺가 줄어듦//H⁺ falls > 📈 pH가 7.4보다 올라감//pH above 7.4 > 😵 뇌혈관이 좁아져 어지러움//Brain vessels narrow, dizzy
: :body 🤰 ❓ hCG
~flow 👶 배아가 착상//Embryo implants > 📨 hCG를 냄//Makes hCG > 🟡 황체가 유지됨//Corpus luteum stays > ✅ 검사지가 hCG를 감지//Test detects hCG
@sbi4u-f
#1
^ :sea 🐟 🐟 🐟 ❓ | 호수 물고기를 어떻게 세? 물을 다 뺄 수도 없고! // How do you count fish in a lake? You can't drain it!
^ :sea 🐟 🏷️ 🐟 🏷️ → 🌊 | 몇 마리에 꼬리표를 달아 놓아줘요. 나중에 다시 잡아 보는 거죠. // Tag some, let them go, and later catch some again.
^ :sea 🎣 5 → 🏷️ 1 | 다섯 마리 중 하나에 꼬리표가 있으면… 전체의 5분의 1에 단 거네! // If one in five has a tag… then I tagged one fifth of all of them!
^ :lab m/n = M/N ✓ | 똑똑해요! 80마리에 달았다면 전체는 약 400마리죠. // Clever! If you tagged 80, there are about 400.
$ 1896 | 요하네스 페테르센//Johannes Petersen | 🇩🇰 🐟 🏷️ 🌊
: :sea 🏷️ 80 🎣 100 → 20 ❓
~calc 🏷️ M = 80 ; 🎣 n = 100 ; 🐟 m = 20 > N = {80 × 100|20} > 약 400마리//about 400 fish
: :day 🌼 ⬜ ⬜ ⬜ ⬜ ⬜ ❓
~bars 방형구마다 민들레 수//Dandelions in each quadrat ; 1=4 ; 2=7 ; 3=5 ; 4=6 ; 5=8 ; 평균 6 × 200 m² = 1200포기//mean 6 × 200 m² = 1200
: :sea 🐟 😨 🎣 ❓
~flow 😨 표지된 물고기가 피함//Tagged fish hide > 📉 m이 너무 작아짐//m is too small > ➗ 작은 수로 나눔//Divide by less > 📈 N을 너무 크게 추정//N comes out too big
#2
^ :lab 🦠 → 🦠🦠 → 🦠🦠🦠🦠 | 세균이 계속 두 배로 늘면 지구를 다 덮겠네! // If bacteria keep doubling, they'll cover the Earth!
^ :lab 📈 → 🧱 K | 처음엔 그렇게 폭발하지만 먹이와 자리가 모자라면 느려져요. // They explode at first, but slow down when food and space run short.
^ :day 🪑 🪑 🪑 🧍 ❓ | 의자 뺏기처럼 빈자리가 줄어드는 거구나. // Like musical chairs, with fewer empty seats.
^ :lab rN × (K − N)/K | 딱 그거예요! 빈자리의 비율을 곱한 게 S자 곡선의 식이에요. // Exactly! Multiply by the share of empty seats and you get the S-curve.
$ 1838 | 피에르 베르휠스트//Pierre Verhulst | 📈 🧱 K ✏️
: :day 🦌 500 👶 80 💀 50 ❓
~bars 올해의 변화//This year's changes ; 👶 출생//births=+80 ; ➡️ 이입//arrivals=+10 ; 💀 사망//deaths=−50 ; ⬅️ 이출//departures=−15 ; 합 +25 → 525마리//Total +25 → 525 deer
: :lab r 0.40 K 1000 N 200 ❓
~calc 🌱 0.40 × 200 = 80 ; 🪑 빈자리 {800|1000} = 0.80//room {800|1000} = 0.80 > 80 × 0.80 > 1년에 64//64 per year
: :lab 🦠 100 ⏱️ 24h ❓
~graph 시간 (h)//time (h) ; 세균 수//bacteria ; 0,100 3,200 6,400 9,800 12,1600 15,3200 18,6400 21,12800 24,25600 ; 8번 두 배: 100 × 2^8 = 25 600//8 doublings: 100 × 2^8 = 25 600
#3
^ :day 🐭 👶👶👶👶👶👶 🆚 🐘 👶 | 쥐는 새끼를 잔뜩 낳는데 코끼리는 왜 하나만 낳아? // Mice have lots of babies. Why do elephants have just one?
^ :day 💰 ÷ 👶 | 쓸 에너지는 정해져 있어요. 많이 낳고 운에 맡기거나, 적게 낳고 잘 돌보거나! // Energy is limited: have many and trust to luck, or have few and care for them!
^ :day 🏘️ 🤧 🆚 🌪️ | 수를 줄이는 것도 두 가지라며? // And there are two kinds of limits?
^ :day 🤧 ×👥 / 🌪️ =👤 | 빽빽할수록 심해지는 병과 경쟁, 그리고 수와 상관없이 덮치는 폭풍과 서리예요. // Disease and competition get worse with crowding; storms and frost don't care.
$ 1967 | 맥아더와 윌슨//MacArthur and Wilson | 🏝️ r K 📖
: :day 🤧 ❄️ 🪺 🌀 ❓
~vs 👥 밀도 의존//Density-dependent: 독감, 둥지 경쟁//flu, competition for nests ; 🌪️ 밀도 독립//Density-independent: 이른 서리, 허리케인//early frost, hurricane
: :sea 🐟 📉 🐌 ❓
~flow ⏳ 여러 해 뒤에야 어른//Years to mature > 🎣 알 많이 낳는 큰 암컷부터 잡힘//Big females caught first > 📉 수가 너무 적음//Numbers too low > 🐌 짝 찾기와 먹이 경쟁에 불리//Hard to find mates, food
: :day 🌾 🏚️ → 🌱 ❓
~vs 🌱 r 선택 (먼저!)//r-selected (first!): 씨가 많음, 빨리 자람, 잡초//many seeds, fast growth, weeds ; 🌳 K 선택 (나중)//K-selected (later): 씨가 적음, 천천히 자람, 큰 나무//few seeds, slow growth, big trees
#4
^ :snow 🐇 📈 → 🐆 📈 | 토끼가 늘면 스라소니도 늘어? // When hares increase, do lynx increase too?
^ :snow 🐇 → 🐆 🐆 → 🐇 📉 | 먹이가 많으니까요. 그런데 스라소니가 많아지면 토끼가 줄어요. // Yes, more food. But more lynx means fewer hares.
^ :snow 🐆 😿 → 🐇 📈 | 그럼 스라소니가 굶고, 토끼는 다시 늘고… 뱅뱅 도네! // Then lynx starve, hares come back… round and round!
^ :snow 🍁 📒 10y 🔄 | 캐나다 모피 장부에 약 10년 주기로 딱 찍혀 있어요. // Canadian fur records show it: a cycle of about 10 years.
$ 1920년대//1920s | 로트카와 볼테라//Lotka and Volterra | 🐇 🐆 🔄 ✏️
: :snow 🐇 ↑ 🐆 ❓
~graph 해//year ; 수//number ; 0,20 1,45 2,75 3,95 4,85 5,55 6,25 7,12 8,14 9,20 10,40 | 0,12 1,12 2,18 3,30 4,46 5,55 6,50 7,34 8,20 9,13 10,12 ; 스라소니(빨강)는 1~2년 늦게 따라가요//Lynx (red) follow 1–2 years behind
: :day 🐦 🐦 🐦 🌲 ❓
~layers 🐦 꼭대기에서 먹이 찾기//Feeds near the top ; 🐦 가운데 가지 바깥//Outer middle branches ; 🐦 아래쪽 안쪽 가지//Lower inner branches
: :day 👥 8.0×10⁹ 0.9% ❓
~calc 👥 8.0 × 10^9 ; 📈 0.9% > × 0.009 = 1년에 7.2 × 10^7명//× 0.009 = 7.2 × 10^7 a year > 70 ÷ 0.9 > 약 78년이면 두 배//doubles in about 78 years
#5
^ :day 🌽 🐄 🥩 ❓ | 고기가 채소보다 땅을 많이 쓴다던데 정말이야? // Does meat really use more land than plants?
^ :day 🌽 100 → 🐄 10 → 🧍 1 | 한 단계 넘어갈 때마다 10%쯤만 남거든요. // At each step only about 10% is left.
^ :day 🌽 → 🧍 10 | 그럼 곡식을 바로 먹으면 10배네! // So eating the grain directly gives 10 times more!
^ :day 🌍 🍞 👥 | 네. 게다가 지금 인류의 절반쯤은 공기로 만든 비료 덕분에 먹고살아요. // Yes. And about half of humanity is fed by fertilizer made from air.
$ 1909 | 프리츠 하버//Fritz Haber | 🌬️ N₂ → 🌾 🍞
: :day 🌽 10000kJ → 🧍 ❓
~bars 사람이 얻는 에너지//Energy people get ; 🌽 곡식을 바로//eat grain=1000 kJ ; 🥩 소를 거쳐//via beef=100 kJ
: :day 👣 8 🌍 1.6 ❓
~calc 👣 8 gha ; 🌍 1.6 gha > 8 ÷ 1.6 > 🌍🌍🌍🌍🌍 지구 5개//🌍🌍🌍🌍🌍 5 Earths
: :day 🌲 🛣️ 🌲 🐻 ❓
~flow 🌲🌲 작은 보호 구역들//Small reserves > 🌉 통로로 이음//Link by corridor > 🧬 오가며 유전자가 섞임//Genes mix > 🐻 큰 무리처럼 튼튼//Strong as one large group
@sch4u-b
#1
^ :lab ⚫ 🖐️ ❓ | 유기 화합물은 왜 죄다 탄소야? // Why is organic chemistry all about carbon?
^ :lab ⚫—⚫—⚫—⚫ | 팔이 넷이라 길게도, 가지로도, 고리로도 이어지거든요. 만능 블록이죠! // It has four arms, so it makes chains, branches and rings. The perfect block!
^ :lab CH₄ C₂H₆ C₃H₈ ❓ | 화학식도 규칙이 있어? // Is there a pattern in the formulas?
^ :lab C H₂ C H₂ + 2 | 탄소마다 H 둘, 양쪽 끝에 하나씩 더! 그래서 CₙH₂ₙ₊₂예요. // Two H for each carbon plus one at each end: CₙH₂ₙ₊₂!
$ 1865 | 아우구스트 케쿨레//August Kekulé | 🐍 🔄 [ring] 💭
: :lab C₆ C₃ C₄ ❓
~rows 6️⃣ 헥세인//Hexane: C₆H₁₄ (단일)//C₆H₁₄ (single) ; 3️⃣ 프로펜//Propene: C₃H₆ (이중)//C₃H₆ (double) ; 4️⃣ 뷰타인//Butyne: C₄H₆ (삼중)//C₄H₆ (triple)
: :lab ⚫⚫⚫⚫ + ⚫ ❓
~flow 📏 가장 긴 사슬 4 → 뷰테인//Longest chain 4 → butane > 🔢 가지는 2번 탄소//Branch on carbon 2 > 🏷️ 2-메틸뷰테인//2-methylbutane
: :lab C₅H₁₂ ❓
~rows ➖ 가지 0개//0 branches: 펜테인//pentane ; 🌿 가지 1개//1 branch: 2-메틸뷰테인//2-methylbutane ; ✖️ 가지 2개//2 branches: 2,2-다이메틸프로페인//2,2-dimethylpropane
#2
^ :lab 🍌 🍍 💅 🐟 👃 | 바나나 향, 식초, 생선 비린내… 다 탄소 화합물인데 왜 이렇게 달라? // Banana scent, vinegar, fishy smell… all carbon. Why so different?
^ :lab ⚫⚫⚫ 😴 + 🔴 😈 | 탄소 사슬은 얌전한 몸통이고, 끝에 붙은 작용기가 성격을 정해요. // The chain is a quiet body; the functional group gives it a personality.
^ :lab OH COOH NH₂ ❓ | −OH면 알코올, −COOH면 산, −NH₂면 아민? // −OH is an alcohol, −COOH an acid, −NH₂ an amine?
^ :lab 🔍 ⭕ ✓ | 네! 아무리 큰 분자도 그 자리만 찾으면 어떻게 행동할지 보여요. // Yes! Even in a huge molecule, find that spot and you know how it behaves.
$ 1828 | 프리드리히 뵐러//Friedrich Wöhler | 🧂 🔥 → 🚽 ❗
: :lab COOH CO NH₂ ❓
~rows CH₃CH₂COOH: −COOH → 카복실산//−COOH → carboxylic acid ; CH₃COCH₃: 가운데에 카보닐기 → 케톤//carbonyl in the middle → ketone ; CH₃CH₂NH₂: −NH₂ → 아민//−NH₂ → amine
: :lab 🍷 78°C 🆚 ⛽ −42°C ❓
~bars 끓는점 (°C)//Boiling point (°C) ; 🍷 에탄올//ethanol=78 ; ⛽ 프로페인//propane=−42 ; −OH의 수소 결합이 서로 꼭 붙잡아요//Hydrogen bonds from −OH hold on tight
: :lab [acid] + 🍷 → 🍍 ❓
~flow 🍷 알코올: 에틸//Alcohol: ethyl > 🧪 산: 뷰탄산 → 뷰탄산염//Acid: butanoic → butanoate > 🍍 뷰탄산 에틸 (파인애플 향)//Ethyl butanoate (pineapple)
#3
^ :lab 🟤 💧 + ❓ → ⚪ | 갈색 브로민수를 떨어뜨렸더니 색이 싹 사라졌어! // I dropped in brown bromine water and the colour vanished!
^ :lab ⚫=⚫ + Br Br | 이중 결합이 팔 하나를 풀어 브로민을 붙잡은 거예요. 첨가 반응! // A double bond opened one arm and grabbed the bromine: addition!
^ :lab ⚫—⚫ ❓ | 단일 결합만 있으면? // And with only single bonds?
^ :lab H ↔ Br | 빈팔이 없으니 원래 있던 H와 바꿔야 해요. 그건 치환 반응이죠. // No free arms, so it must swap with an H: substitution.
$ 1869~70//1869–70 | 블라디미르 마르코브니코프//Vladimir Markovnikov | ⚫=⚫ H Br 📏
: :lab 🍷 + 🧪 🔥 → 👃 ❓
~flow 🧪 −COOH + HO− > 🔥 황산은 촉매//Sulfuric acid is a catalyst > 💧 물이 빠짐//Water leaves > 💅 에탄산 에틸//Ethyl ethanoate
: :lab ⚫=⚫—⚫ + HBr ❓
~mol CH3-CHBr-CH3 ; H는 H가 많은 끝으로, Br은 가운데로: 2-브로모프로페인//H goes to the end with more H, Br to the middle: 2-bromopropane
: :lab ⚪ ⚪ + 🟤 💧 ❓
~vs ⚪ 헥센//Hexene: 이중 결합이 있음, 색이 바로 사라짐//has a double bond, colour vanishes at once ; 🟤 헥세인//Hexane: 단일 결합뿐, 갈색 그대로//only single bonds, stays brown
#4
^ :room 🛍️ 🧴 🧦 🥤 | 비닐, 병, 나일론 양말… 플라스틱은 대체 뭐로 만든 거야? // Bags, bottles, nylon socks… what are plastics made of?
^ :lab 🧍 🧍 🧍 → 🧍‍♂️🤝🧍🤝🧍 | 작은 분자 수천 개가 손을 잡은 긴 사슬이에요. // Thousands of small molecules holding hands in a long chain.
^ :lab ⚫=⚫ ⚫=⚫ → [chain] | 손은 어디서 나와? // Where do the hands come from?
^ :lab = → — / OH + H → [h2o] | 이중 결합을 펴거나(첨가 중합), 물을 버리면서 이어요(축합 중합). // Either double bonds open (addition) or water is dropped (condensation).
$ 1907 | 리오 베이클랜드//Leo Baekeland | 🧪 🔥 📻 ☎️
: :lab ⚫=⚫—CH₃ × n ❓
~flow ⚫ 프로펜의 C=C//C=C in propene > 🔓 이중 결합이 열림//Double bond opens > 🔗 양쪽으로 이어짐//Links both ways > 📦 −[CH₂−CH(CH₃)]− 폴리프로필렌//−[CH₂−CH(CH₃)]− polypropylene
: :lab 🧦 NH₂ + COOH ❓
~flow 🔵 −NH₂ (다이아민)//−NH₂ (diamine) > 🔴 −COOH (다이카복실산)//−COOH (diacid) > 🔗 아마이드 결합//Amide linkage > 💧 물이 빠짐//Water leaves
: :day 🛍️ 🆚 📜 ❓
~vs 🛍️ 비닐//Plastic: 가볍고 적은 에너지, 오래 남아 동물을 해침//light, little energy, persists and harms animals ; 📜 종이//Paper: 잘 썩음, 물과 에너지가 많이 듦//decays, takes much water and energy ; 👜 튼튼한 가방//Sturdy bag: 여러 번 쓰면 가장 좋음, 새로 사면 소용없음//best if reused often, no help if you keep buying
#5
^ :lab 🍷 + 🍷 → ❓ + 💧 | 알코올 둘에서 물을 빼면 뭐가 돼? // What do you get if you take water out of two alcohols?
^ :lab ⚫—🔴—⚫ | 산소를 가운데 두고 이어진 에테르! 옛날 수술 마취에 썼어요. // An ether, joined through an oxygen! It was used as an anesthetic.
^ :lab ⚫⚫ + 💧 → ⚫ ⚫ ❓ | 그럼 물을 넣으면 다시 떨어져? // So adding water splits things again?
^ :room 🫒 + [base] 💧 → 🧼 | 네, 가수 분해예요. 기름을 이렇게 쪼개면 비누가 나와요! // Yes, hydrolysis. Split fat this way and you get soap!
$ 1846 | 윌리엄 모턴//William Morton | 🦷 😴 💨 👏
: :lab 💅 + 💧 🔥 → ❓
~flow 💅 에탄산 에틸//Ethyl ethanoate > 💧 물이 에스터를 자름//Water cuts the ester > 🧪 에탄산//Ethanoic acid > 🍷 에탄올//Ethanol
: :lab C₂H₆O 🆚 C₂H₆O ❓
~bars 끓는점 (°C), 화학식은 같아요//Boiling point (°C), same formula ; 🍷 에탄올//ethanol=78 ; 💨 메톡시메테인//methoxymethane=−24 ; 에테르는 O에 H가 없어 수소 결합을 못 해요//The ether has no H on O, so no hydrogen bonds
: :room 💊 👃 ❓
~flow 💊 아스피린 (에스터)//Aspirin (an ester) > 💧 습기가 천천히 자름//Moisture cuts slowly > 🧪 살리실산 + 에탄산//Salicylic + ethanoic acid > 👃 식초 냄새, 마른 곳에 두기!//Vinegar smell, so keep dry!
@sch4u-c
#1
^ :lab [e] 🏨 ❓ | 전자가 껍질에 2, 8, 18개씩 들어간다는데 왜 하필 그 수야? // Shells hold 2, 8, 18 electrons. Why those numbers?
^ :lab 🏨 s=1 p=3 d=5 | 호텔이라 생각해요. 방(오비탈)이 s는 1개, p는 3개, d는 5개! // Think of a hotel. s has 1 room, p has 3, d has 5!
^ :lab 1 / 1+3=4 / 1+3+5=9 | 층마다 방이 1, 4, 9개… 제곱수네! // Rooms on each floor: 1, 4, 9… perfect squares!
^ :lab 🛏️ ↑↓ × 2 = 2 8 18 | 방마다 스핀이 다른 전자 둘씩. 그래서 2n²이에요. // Two electrons of opposite spin in each room, so 2n².
$ 1925 | 볼프강 파울리//Wolfgang Pauli | 🚫 👯 ↑↓ 📜
: :lab Fe 26 ❓
~orb 3d6 4s2 ; [Ar] 18개 다음에 4s² 3d⁶//After [Ar] 18: 4s² 3d⁶
: :lab Fe → Fe²⁺ ❓
~orb 3d6 4s0 ; 바깥의 4s 둘이 먼저 나가요: [Ar] 3d⁶//The outer 4s pair leaves first: [Ar] 3d⁶
: :lab N O ↑ ❓
~orb 2p3 2p4 ; 질소 2p³: 홀전자 3개. 산소 2p⁴: 홀전자 2개//Nitrogen 2p³: 3 unpaired. Oxygen 2p⁴: 2 unpaired
#2
^ :lab 🎈🎈🎈🎈 ❓ | 분자 모양을 풍선으로 알 수 있다고? // Balloons can show the shape of a molecule?
^ :lab 🎈🎈 180° / 🎈🎈🎈 120° | 풍선을 묶으면 서로 밀어 가장 멀리 벌어져요. 전자쌍도 똑같아요. // Tie balloons and they push as far apart as they can. Electron pairs do too.
^ :lab 🎈×4 = 109.5° / [h2o] 104.5° | 넷이면 109.5도인데 물은 왜 더 좁아? // Four give 109.5°. Why is water narrower?
^ :lab 👻 👻 💪 → [h2o] | 비공유 전자쌍은 더 뚱뚱한 풍선이라 세게 밀거든요. // Lone pairs are fatter balloons and push harder.
$ 1957 | 길레스피와 나이홀름//Gillespie and Nyholm | 🍁 🎈 🎈 📐
: :lab NH₃ 👻 ❓
~flow 🎈 전자쌍 4: 사면체 배치//4 pairs: tetrahedral > 👻 그중 하나는 비공유//One is a lone pair > 📐 삼각뿔, 약 107°//Trigonal pyramid, about 107° > 🧲 쌍극자가 남아 극성//Dipoles remain: polar
: :lab [co2] 🆚 SO₂ ❓
~vs ➖ CO₂: C에 비공유 쌍 없음, 직선 180°, 무극성//no lone pair on C, linear 180°, non-polar ; 📐 SO₂: S에 비공유 쌍 1개, 굽음 약 119°, 극성//one lone pair on S, bent about 119°, polar
: :lab SF₆ PCl₅ ❓
~rows SF₆: 결합 6 → 정팔면체, 90°//6 bonds → octahedral, 90° ; PCl₅: 결합 5 → 삼각쌍뿔, 90°와 120°//5 bonds → trigonal bipyramidal, 90° and 120°
#3
^ :day 🦎 🧱 ↑ ❓ | 도마뱀붙이는 풀도 없이 어떻게 벽에 붙어? // How does a gecko stick to walls without glue?
^ :lab [e] 〰️ δ− δ+ | 전자가 순간순간 출렁여 생기는 아주 약한 끌림이에요. 털이 수억 개라 합치면 강하죠! // Electrons slosh for an instant and make tiny pulls. With hundreds of millions of hair tips, they add up!
^ :lab H 🤝 O N F | 그럼 제일 센 건? // And the strongest pull between molecules?
^ :lab [h2o] 🤝 [h2o] 🤝 [h2o] | 수소 결합! 물이 그렇게 높은 온도에서 끓고, 얼음이 물에 뜨는 까닭이에요. // Hydrogen bonds! They are why water boils so high and ice floats.
$ 1873 | 판데르발스//Johannes van der Waals | 💨 🤏 🧲 📐
: :lab CH₄ HCl H₂O 🌡️ ❓
~bars 끓는점 (°C)//Boiling point (°C) ; CH₄ (분산력)//CH₄ (dispersion)=−161 ; HCl (쌍극자)//HCl (dipole)=−85 ; H₂O (수소 결합)//H₂O (hydrogen bond)=100
: :lab F₂ 💨 Br₂ 💧 I₂ 🪨 ❓
~jars gas F₂: 전자 18개, 힘이 약함//F₂: 18 electrons, weak pull ; liquid Br₂: 70개, 중간//Br₂: 70 electrons, medium ; solid I₂: 106개, 가장 강함//I₂: 106 electrons, strongest
: :snow 🧊 💧 🐟 ❓
~vs 🧊 얼음//Ice: 육각형 틀, 빈 공간이 많음, 밀도가 작음//hexagonal frame, lots of space, less dense ; 💧 물//Water: 틀이 무너짐, 더 빽빽함, 밀도가 큼//frame collapses, more packed, denser
#4
^ :lab 💎 ✏️ ⚫ = ⚫ ❓ | 다이아몬드랑 연필심이 같은 탄소라고? 거짓말! // Diamond and pencil lead are both carbon? No way!
^ :lab 💎 🕸️ / ✏️ 📄📄📄 | 이어진 방식이 달라요. 다이아몬드는 사방으로, 흑연은 종이처럼 층층이! // They're joined differently: diamond in all directions, graphite in sheets!
^ :lab ✏️ 📄 → 💨 | 그래서 연필은 층이 밀려 써지는 거구나. // So a pencil writes because sheets slide off.
^ :lab ❄️ 💔 🆚 🧂 💪 🌡️ | 네. 녹이려면 무엇을 끊어야 하는지 보면 녹는점도 짐작할 수 있어요. // Yes. Ask what must break to melt it, and you can guess the melting point.
$ 1913 | 브래그 부자//The Braggs, father and son | 👨 👦 ✨ 🧂 💎
: :lab ❓ 1700°C ⚡ ❌
~flow 🌡️ 1700 °C: 분자 고체 아님//1700 °C: not molecular > ⚡ 녹아도 안 통함: 이온, 금속 아님//Never conducts: not ionic or metallic > 🕸️ 공유 그물 고체//Covalent network > 💎 예: 석영 SiO₂//e.g. quartz SiO₂
: :lab ✏️ ⚡ ❓
~layers 📄 탄소 셋과 이어진 단단한 판//Sheet: each C bonded to three ; 〰️ 판 사이 힘은 약함 → 미끄러짐//Weak between sheets → they slide ; ⚡ 남은 전자가 판을 따라 이동//Spare electrons run along sheets
: :lab ❄️ [co2] 🆚 🪨 SiO₂ ❓
~vs ❄️ CO₂: 작은 분자들, 약한 분산력만 끊음, −78 °C에 승화//small molecules, break weak forces, sublimes at −78 °C ; 🪨 SiO₂: 하나로 이어진 그물, 공유 결합을 끊음, 약 1700 °C//one giant network, break covalent bonds, about 1700 °C
#5
^ :lab ⚛️ 🍇 → 🎯 ❓ | 원자 모형은 왜 자꾸 바뀌었어? // Why did the model of the atom keep changing?
^ :lab α → 🟡 ↩️ 😲 | 실험이 옛 모형을 깼거든요. 금박에 쏜 알갱이 몇 개가 되튀어서 핵이 있는 걸 알았죠. // Experiments broke the old ones. A few particles bounced off gold foil, so there was a nucleus.
^ :lab [e] 🌀 → [nucleus] 💥 ❓ | 그런데 전자가 돌면 에너지를 잃고 떨어져야 하잖아? // But shouldn't a circling electron lose energy and fall in?
^ :lab 🪜 [e] ↓ → [lines] | 보어는 사다리처럼 정해진 칸에만 있을 수 있다고 했어요. 칸을 내려올 때 딱 그만큼의 색이 나와요. // Bohr said electrons sit only on fixed rungs. Dropping a rung gives off exactly one colour.
$ 1885 | 요한 발머//Johann Balmer | 👨‍🏫 🔢 [lines] ❗
: :lab 🔴 💡 🟡 ❓
~flow ⚡ 전자가 위 칸으로//Electron goes up > ⬇️ 아래 칸으로 떨어짐//Falls back > 📏 원소마다 칸 간격이 다름//Gaps differ by element > 🌈 저마다 다른 색 (지문)//Own colours (fingerprint)
: :lab 4s² 3d¹⁰ 4p⁵ ❓
~orb 4s2 3d10 4p5 ; p 구역, 2 + 10 + 5 = 17족, 4주기: 브로민//p block, 2 + 10 + 5 = group 17, period 4: bromine
: :lab Fe²⁺ Fe³⁺ ❓
~orb 3d6 4s2 ; 4s와 3d의 에너지가 비슷해 2개도 3개도 잃을 수 있어요//4s and 3d are close in energy, so it can lose 2 or 3
@sch4u-d
#1
^ :lab 🔥 → 💧 🌡️ ↑ | 반응에서 나온 열은 눈에 안 보이는데 어떻게 재? // You can't see the heat of a reaction. How do you measure it?
^ :lab ☕ 💧 🌡️ | 물에게 받게 해요! 물이 얼마나 따뜻해졌는지로 계산하죠. 커피 컵이면 돼요. // Let water catch it! See how much it warms. A coffee cup will do.
^ :lab +q 💧 = −q 🧪 | 물이 얻은 만큼 반응이 잃은 거니까 부호가 반대네. // What the water gains the reaction lost, so the sign flips.
^ :lab 💔 ⚡ / 🤝 🔥 | 맞아요. 결합은 끊을 때 에너지가 들고, 만들 때 나와요. 그 차이가 ΔH! // Right. Breaking bonds costs energy and making them releases it. The difference is ΔH!
$ 1782~83년 겨울//winter 1782–83 | 라부아지에와 라플라스//Lavoisier and Laplace | 🐹 🧊 💧 ⚖️
: :lab ☕ 200g 20.0°C → 25.0°C ❓
~calc 💧 200 g ; 🌡️ 5.0 °C > q = 200 × 4.18 × 5.0 = 4.18 kJ > ÷ 0.050 mol > ΔH = −83.6 kJ/mol
: :lab H₂ + Cl₂ → 2HCl ❓
~bars kJ ; 💔 끊기 436 + 243//break 436 + 243=679 ; 🤝 만들기 2 × 432//form 2 × 432=864 ; 679 − 864 = −185 kJ, 발열//679 − 864 = −185 kJ, exothermic
: :room 🧊 🩹 🥶 ❓
~flow ✊ 봉지를 터뜨림//Squeeze the pack > 🧂 질산 암모늄이 녹음//Ammonium nitrate dissolves > 🌡️ 물과 피부의 열을 가져감//Takes heat from skin > 🥶 차가움: ΔH는 양수//Cold: ΔH is positive
#2
^ :day ⛰️ 🥾 🆚 🚡 | 산꼭대기까지 걸어가나 케이블카를 타나 높이는 같지? // Hike or gondola, the mountain is the same height, right?
^ :lab ΔH = ⛰️ | 그럼요! 반응열도 똑같아요. 어떤 길로 가든 처음과 끝만 같으면 합이 같죠. // Yes! Heat of reaction too: same start and end, same total on any path.
^ :lab C → CO ❓ 😖 | 직접 재기 힘든 반응도 돌아서 구할 수 있어? // So I can find a reaction that's hard to measure by a detour?
^ :lab 🧩 🔄 ➕ ✓ | 네, 아는 식을 뒤집고 더해서 퍼즐처럼 맞춰요. 뒤집으면 부호도 뒤집고요! // Yes, flip and add known equations like a puzzle. Flip one and its sign flips!
$ 1840 | 제르맹 헤스//Germain Hess | [acid] 💧 💧 🌡️ =
: :lab C + ½O₂ → CO ❓
~calc ➡️ (1) −394 ; 🔄 (2) 뒤집어 +283//(2) reversed: +283 > −394 + 283 > −111 kJ
: :lab [ch4] + 2 [o2] ❓
~bars ΔH°f (kJ) ; 🔥 반응물//reactants=−75 ; 💨 생성물//products=−966 ; −966 − (−75) = −891 kJ
: :lab 2A → B −60 🔄 ❓
~rows B → 2A: 뒤집음 → +60 kJ//reversed → +60 kJ ; A → ½B: 절반 → −30 kJ//halved → −30 kJ
#3
^ :day 🪵 [o2] 😴 | 나무랑 공기는 늘 붙어 있는데 왜 저절로 안 타? // Wood is always touching air. Why doesn't it catch fire by itself?
^ :lab 🎳 ⛰️ → 🔥 | 넘어야 할 언덕이 있거든요. 성냥은 그 언덕을 넘을 첫 힘을 주는 거예요. // There is a hill to climb first. A match gives the first push over.
^ :lab 🌡️ ↑ → 🏃🏃🏃 ⛰️ | 뜨거우면 더 많이 넘겠네? // And when it's hot, more get over?
^ :lab ⛰️ → 🚇 ✓ | 네. 촉매는 아예 터널을 뚫어 주고요. 언덕이 낮아지면 훨씬 빨라져요. // Yes. A catalyst digs a tunnel: a lower hill, a much faster reaction.
$ 1889 | 스반테 아레니우스//Svante Arrhenius | 🌡️ 📈 ⛰️ e
: :lab ⛰️ 80 −30 ❓
~bars 활성화 에너지 (kJ)//Activation energy (kJ) ; ➡️ 정반응//forward=80 ; ⬅️ 역반응//reverse=110 ; 80 − (−30) = 110. 더 깊은 골짜기에서 출발해요//80 − (−30) = 110. It starts from a deeper valley
: :day 🌾 💨 💥 ❓
~vs 🪨 밀가루 덩어리//Lump: 겉만 산소와 닿음, 잘 안 탐//only the surface meets oxygen, hardly burns ; 💨 날리는 가루//Dust: 표면적이 엄청남, 한꺼번에 타서 폭발//huge surface area, burns at once and explodes
: :room 🥛 🧊 🌡️ ❓
~vs 🌞 상온//Room: 빠른 입자가 많음, 언덕을 많이 넘음, 금방 상함//many fast particles, many cross the hill, spoils soon ; 🧊 냉장고//Fridge: 느린 입자, 적게 넘음, 오래 감//slower particles, few cross, keeps longer
#4
^ :lab A ×2 → 🏎️ ×4 | 농도를 2배로 했더니 속도가 4배야. 왜 2배가 아니지? // I doubled the concentration and it went 4 times as fast. Why not 2?
^ :lab 2^2 = 4 → m = 2 | 그 반응에는 A가 두 번 끼어드는 거죠. 그래서 2차예요. // A counts twice in that reaction, so it is second order.
^ :lab 2A + B → ❓ | 그냥 계수를 보고 정하면 안 돼? // Can't I just read it from the coefficients?
^ :day 🚗🚗🚗 🚧 🚗 | 안 돼요! 전체 속도는 가장 느린 단계, 병목이 정하거든요. 실험으로만 알 수 있어요. // No! The slowest step, the bottleneck, sets the pace. Only experiment can tell.
$ 1850 | 루트비히 빌헬미//Ludwig Wilhelmy | 🍬 [acid] 💡 🌀 ⏱️
: :lab A ×2 → ×4 / B ×2 → ×1 ❓
~rows 🅰️ [A] × 2: 속도 × 4 → 2² → 2차//rate × 4 → 2² → second order ; 🅱️ [B] × 2: 속도 그대로 → 2⁰ → 0차//no change → 2⁰ → zero order ; ✅ 답//Answer: rate = k[A]²
: :lab 0.0020 0.10 → k ❓
~calc 🏎️ 0.0020 ; 🧪 [A] = 0.10 > k = 0.0020 ÷ 0.10^2 > 0.0020 ÷ 0.010 > 0.20 L/(mol·s)
: :lab 🐢 + 🐇 ❓
~flow 🐢 느림: NO₂ + NO₂ → NO₃ + NO//Slow: NO₂ + NO₂ → NO₃ + NO > 👻 NO₃는 생겼다 사라지는 중간체//NO₃ is the intermediate > 🐇 빠름: NO₃ + CO//Fast: NO₃ + CO > ✅ rate = k[NO₂]²
#5
^ :lab 💧 ♨️ 🆚 🔥 🆚 ☢️ | 물 끓이기, 불 피우기, 핵반응은 에너지가 얼마나 달라? // How different are boiling, burning and nuclear reactions?
^ :lab [h2o] ↔ [h2o] 41 | 끓이기는 분자끼리 떼어 놓기만 해요. 1몰에 약 41 kJ. // Boiling only pulls molecules apart: about 41 kJ per mole.
^ :lab 🔥 ×7 / ☢️ ×❓ | 수소를 태우면 286 kJ, 일곱 배쯤이네. 그럼 핵은? // Burning hydrogen is 286 kJ, about seven times. And nuclear?
^ :space ☢️ ×1000000 😱 | 수백만 배! 질량이 에너지로 바뀌니까요. E = mc², c가 어마어마하게 크죠. // Millions of times! Mass becomes energy: E = mc², and c is enormous.
$ 1938 | 마이트너와 프리슈//Meitner and Frisch | ❄️ 🚶 ☢️ ➗ 💡
: :lab 💧 36g → ♨️ ❓
~calc 💧 36 ÷ 18.0 = 2.0 mol ; ♨️ 40.7 kJ/mol > 2.0 × 40.7 > 81.4 kJ
: :lab 🔥 [ch4] 🆚 ♨️ 💧 ❓
~bars kJ/mol ; 🔥 메테인 연소//burning methane=890 ; ♨️ 물의 증발//vaporizing water=40.7 ; 약 22배. 원자의 짝을 바꾸니까요//About 22 times: atoms change partners
: :lab 890kJ 💧 20 → 100°C ❓
~calc 🔥 890 kJ ; 🌡️ 80 °C > m = 890 ÷ (4.18 × 80) > 890 ÷ 334.4 > 2.7 kg
@sch4u-e
#1
^ :lab ⇌ 😴 ❓ | 평형이면 반응이 멈춘 거지? // Equilibrium means the reaction has stopped, right?
^ :day 🏬 🚶→ ←🚶 👥 | 아니요! 들어오는 손님과 나가는 손님 수가 같은 가게 같아요. 안에서는 계속 바빠요. // No! It's like a shop where as many people enter as leave. Inside it's still busy.
^ :lab k₁[A][B] = k₂[C][D] | 두 속도가 같다고 놓으면… 비율이 나오네! // Set the two rates equal… and a ratio appears!
^ :lab K = {k₁|k₂} ✓ | 그게 평형 상수 K예요. 온도가 같으면 어디서 시작해도 늘 같은 값! // That's the equilibrium constant K: the same at one temperature, wherever you start!
$ 1864 | 굴베르그와 보게//Guldberg and Waage | 👨‍👨‍👦 🇳🇴 ⚖️ ⇌
: :lab H₂ + I₂ ⇌ 2HI ❓
~calc H₂ 0.10 ; I₂ 0.10 ; HI 0.70 > K = {0.70^2|0.10 × 0.10} > 0.49 ÷ 0.010 > 49
: :lab 0.20 0.20 0.20 → ❓
~scale Q = 1 ; K = 49 ; < ; Q가 K보다 작아요: 오른쪽으로 가서 HI가 늘어요//Q is less than K: it goes right and HI increases
: :lab 1.00 1.00 → HI ❓
~calc H₂ = I₂ = 1.00 − x ; HI = 2x > {2x|1.00 − x} = √(49) = 7.0 > 9.0x = 7.0, x = 0.78 > [HI] = 1.56 mol/L
#2
^ :day 🎢 ⚖️ 😤 | 평형을 건드리면 어떻게 돼? // What happens if I poke an equilibrium?
^ :lab ➕ → 🏃 → ➖ | 청개구리처럼 반대로 움직여요! 넣으면 써 버리고, 덥히면 식히려 하죠. // It pushes back! Add something and it uses it up; heat it and it tries to cool.
^ :lab 🏋️ 4 → 2 ❓ | 압력을 높이면? // What if I raise the pressure?
^ :lab N₂ + 3H₂ → 2NH₃ 🌾 | 기체 수가 적은 쪽으로 가요. 그걸로 비료를 만들어 세계를 먹여 살리죠. // It shifts to fewer gas molecules. That makes fertilizer that feeds the world.
$ 1884 | 앙리 르샤틀리에//Henri Le Châtelier | ⚖️ ↔️ 🏭 📜
: :lab N₂ + 3H₂ ⇌ 2NH₃ ❓
~rows 🏋️ 압력을 높임//Raise pressure: 4 mol → 2 mol, 암모니아 ↑//4 mol → 2 mol, more ammonia ; ❄️ 온도를 낮춤//Lower temperature: 수득률은 ↑, 하지만 느려짐//more yield, but slower ; ⚗️ 실제 공장//Real plants: 알맞은 온도 + 촉매//moderate temperature + catalyst
: :lab ⚪ ⇌ 🟤 ♨️ ❓
~vs ❄️ 찬물//Cold: N₂O₄ 쪽, 색이 옅음//toward N₂O₄, pale ; ♨️ 뜨거운 물//Hot: NO₂ 쪽, 진한 갈색, K가 커짐//toward NO₂, dark brown, K increases
: :room 🥤 🔓 🫧 ❓
~flow 🔓 뚜껑을 엶//Open it > 💨 위쪽 CO₂가 날아감//CO₂ gas escapes > ⬅️ 평형이 기체 쪽으로//Shifts toward gas > 😞 CO₂가 계속 빠져 밍밍해짐//Keeps leaving: flat
#3
^ :lab 💧 ⚡ ❓ | 아주 깨끗한 물은 전기가 전혀 안 통해? // Does perfectly pure water carry no current at all?
^ :lab [h2o] + [h2o] ⇌ H⁺ OH⁻ | 아주 조금은 통해요. 물 분자끼리도 드물게 H⁺를 주고받거든요. // A tiny bit. Water molecules occasionally pass an H⁺.
^ :lab 10⁻⁷ × 10⁻⁷ = 10⁻¹⁴ | 그 곱이 늘 10⁻¹⁴이면, 한쪽이 늘면 다른 쪽은 줄겠네! // If the product is always 10⁻¹⁴, one goes up as the other goes down!
^ :lab pH + pOH = 14 ⚖️ | 시소처럼요! 로그를 씌우면 더해서 14가 돼요. // Like a seesaw! Take logs and they add to 14.
$ 1894 | 콜라우슈와 하이트바일러//Kohlrausch and Heydweiller | 💧 🔄 🔄 🔄 ⚡
: :lab HCl NaOH 0.010 ❓
~line 0 14 pH ; 2 🔴 HCl 0.010 ; 12 🔵 NaOH 0.010
: :lab 🥗 0.10M ❓
~calc 🥗 0.10 mol/L ; Ka = 1.8 × 10^-5 > x = √(1.8 × 10^-6) > 1.3 × 10^-3 mol/L > pH = 2.87
: :lab 🥗 + NaOH 🌈 ❓
~line 0 14 pH ; 3.7 ❌ 메틸 오렌지//methyl orange ; 8.7 🎯 당량점 = 페놀프탈레인 구간//equivalence, phenolphthalein's range
#4
^ :body 🩸 🍋 😐 | 레몬을 먹어도 피의 pH는 왜 그대로야? // Why doesn't my blood's pH change when I eat a lemon?
^ :lab 🧽 HA 🤝 A⁻ 🧽 | 완충 용액 덕분이에요. 산이 오면 A⁻가, 염기가 오면 HA가 스펀지처럼 잡아요. // Thanks to a buffer. A⁻ soaks up acid and HA soaks up base, like sponges.
^ :lab {A⁻|HA} = 1 → ❓ | 둘이 반반이면 pH는? // And if they are half and half?
^ :lab log 1 = 0 → pH = pKa | 로그 1은 0이니 딱 pKa! 둘 다 넉넉하면 비율이 거의 안 변해요. // log 1 is 0, so exactly pKa! With plenty of both, the ratio hardly moves.
$ 1889 | 발터 네른스트//Walther Nernst | 🧂 ⇌ [plus] [minus] ✖️
: :lab AgCl 💧 ❓
~calc Ksp = 1.8 × 10^-10 > s^2 = 1.8 × 10^-10 > s = √(1.8 × 10^-10) > 1.3 × 10^-5 mol/L
: :lab AgCl 🧂💧 ❓
~vs 💧 맹물//Pure water: 1.3 × 10⁻⁵ mol/L, 조금 녹음//1.3 × 10⁻⁵ mol/L, dissolves a little ; 🧂 소금물//Salt water: 1.8 × 10⁻⁹ mol/L, 약 7000분의 1//1.8 × 10⁻⁹ mol/L, about 7000 times less
: :lab HA 0.20 A⁻ 0.20 + H⁺ ❓
~scale HA 0.20 ; A⁻ 0.20 ; = ; log 1 = 0 → pH = pKa = 4.74. 산을 조금 넣어도 A⁻가 잡아 줘요//log 1 = 0 → pH = pKa = 4.74. A⁻ catches a little added acid
#5
^ :lab NH₃ OH ❌ [base] ❓ | 암모니아에는 OH가 없는데 왜 염기야? // Ammonia has no OH. Why is it a base?
^ :lab [h2o] 🏀 → NH₃ | 물에서 H⁺를 받거든요! 산은 H⁺라는 공을 던지고 염기는 받아요. // It takes H⁺ from water! Acids throw the H⁺ ball and bases catch it.
^ :lab NH₄⁺ 🏀 ↔ OH⁻ | 받은 쪽이 다시 던질 수도 있어? // Can the catcher throw it back?
^ :lab [acid] ↔ [base] 👯 | 네! 그래서 산과 염기는 늘 짝이 있어요. 짝산, 짝염기라고 하죠. // Yes! So acids and bases come in pairs, called conjugates.
$ 1923 | 브뢴스테드와 라우리//Brønsted and Lowry | 🇩🇰 🏀 🇬🇧 📜
: :lab HCO₃⁻ ± H⁺ ❓
~line −1 1 H⁺ ; −1 CO₃²⁻ 짝염기//CO₃²⁻ conjugate base ; 0 ⭐ HCO₃⁻ ; 1 H₂CO₃ 짝산//H₂CO₃ conjugate acid
: :lab HF + [h2o] ⇌ ❓
~rows HF → F⁻: H⁺를 줌: 산 → 짝염기//gives H⁺: acid → conjugate base ; H₂O → H₃O⁺: H⁺를 받음: 염기 → 짝산//takes H⁺: base → conjugate acid
: :lab Ka → Kb ❓
~calc Kw = 1.0 × 10^-14 ; Ka = 1.8 × 10^-5 > Kb = Kw ÷ Ka > 5.6 × 10^-10
@sch4u-f
#1
^ :day 🚲 🟤 😢 / 🍎 🟤 | 자전거가 녹슬고 사과가 갈색이 되는 게 같은 일이라고? // A rusty bike and a brown apple are the same kind of thing?
^ :lab 🔩 [e] → [o2] | 둘 다 산화예요. 전자를 빼앗기는 거죠. 산소가 대표 도둑이라 이름이 산화고요. // Both are oxidation: losing electrons. Oxygen is the famous thief, hence the name.
^ :lab Mg [e] → Cl₂ ❓ | 산소가 없어도 산화가 돼? // Can oxidation happen without oxygen?
^ :lab 📤 [e] = ⬆️ / 📥 [e] = ⬇️ | 네, 전자를 잃으면 산화, 얻으면 환원. 늘 둘이 함께 일어나요. // Yes: losing electrons is oxidation, gaining is reduction. They always come together.
$ 옛날 제련소//In early smelters | 광석을 녹이던 사람들//Metal workers | 🪨 🔥 → 🔩 ⚖️ 📉
: :lab MnO₄⁻ Cr₂O₇²⁻ ❓
~calc 🟣 Mn + 4(−2) = −1 ; 🟠 2Cr + 7(−2) = −2 > Mn = +7 > Cr = +6
: :lab 2Mg + [o2] ✨ ❓
~vs 📤 Mg: 0 → +2, 산화됨, 환원제//0 → +2, oxidized, reducing agent ; 📥 O₂: 0 → −2, 환원됨, 산화제//0 → −2, reduced, oxidizing agent
: :lab MnO₄⁻ → Mn²⁺ ❓
~flow 🔴 O 맞추기: 오른쪽 4H₂O//Balance O: 4H₂O right > ⚪ H 맞추기: 왼쪽 8H⁺//Balance H: 8H⁺ left > ⚡ 전하: +7과 +2 → 5e⁻//Charge: +7 and +2 → 5e⁻ > ✅ MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O
#2
^ :room 🍋 🔩 🪙 💡 | 레몬에 못이랑 동전을 꽂았더니 불이 켜졌어! 레몬에 전기가 있어? // I stuck a nail and a coin in a lemon and a light came on! Is there electricity in lemons?
^ :lab Zn [e] → Cu | 레몬이 아니라 두 금속이에요. 아연이 전자를 더 쉽게 내주죠. // It's the two metals. Zinc gives up electrons more easily.
^ :lab 🥛 🥛 [e] 〰️ 💡 | 그럼 전자를 전선으로 돌아가게 하면 전류가 되는 거네! // So make the electrons go through a wire and you get a current!
^ :lab 0.34 − (−0.76) = 1.10_V | 맞아요. 당기는 힘의 차이가 바로 전압이에요. 레몬은 이온이 다니는 길이고요. // Right. The difference in pull is the voltage. The lemon is just a path for ions.
$ 1800 | 알레산드로 볼타//Alessandro Volta | 🐸 ⚡ 🪙 🔋
: :lab Zn 🔋 Cu ❓
~line −1 1 V ; −0.76 Zn (산화 전극)//Zn (anode) ; 0.34 Cu (환원 전극): 차이 1.10 V//Cu (cathode): gap 1.10 V
: :lab Ag 🔋 Cu ❓
~line 0 1 V ; 0.34 Cu 전자가 나감//Cu, electrons leave ; 0.80 Ag 전자가 옴: 차이 0.46 V//Ag, electrons arrive: gap 0.46 V
: :lab 🟤 [acid] ❓
~calc H⁺ 0.00 V ; Cu +0.34 V > 0.00 − 0.34 > −0.34 V → 저절로 안 녹음//−0.34 V → does not dissolve on its own
#3
^ :lab 🥄 → ✨🥄 | 숟가락에 은을 입히는데 얼마나 오래 걸리는지 어떻게 알아? // How do I know how long it takes to silver-plate a spoon?
^ :lab ⚡ [e] [e] [e] 🔢 | 전자를 세면 돼요! 은 이온 하나에 전자 하나가 필요하니까요. // Count electrons! Each silver ion needs one.
^ :lab Q = I × t → ÷ F | 전류 × 시간으로 전하를 구하고, 전자 1몰의 전하로 나누는 거네. // Charge is current × time, then divide by the charge of a mole of electrons.
^ :lab Cu²⁺ + 2 [e] ⚠️ | 완벽해요! 단, Cu²⁺는 전자를 둘 먹으니 반으로 나누는 걸 잊지 마요. // Perfect! But Cu²⁺ takes two electrons, so remember to halve.
$ 1807 | 험프리 데이비//Humphry Davy | 🔋 ⚡ 🟣 🔥 K
: :lab 2.0A 1.0h Cu²⁺ ❓
~calc ⚡ 2.0 × 3600 = 7200 C > ÷ 96 500 = 0.0746 mol e⁻ > ÷ 2 = 0.0373 mol Cu > × 63.55 = 2.4 g
: :lab 🥄 Ag 10.8g 5.0A ❓
~calc 🥄 10.8 ÷ 108 = 0.100 mol > × 96 500 = 9650 C > ÷ 5.0 A > 1930 s ≈ 32분//1930 s ≈ 32 min
: :lab 🧂 🔥 ⚡ ❓
~vs ➖ 음극 (환원)//Cathode (reduction): Na⁺ + e⁻ → Na, 금속 나트륨//Na⁺ + e⁻ → Na, sodium metal ; ➕ 양극 (산화)//Anode (oxidation): 2Cl⁻ → Cl₂ + 2e⁻, 염소 기체//2Cl⁻ → Cl₂ + 2e⁻, chlorine gas
#4
^ :snow 🚗 🧂 🟤 😢 | 겨울에 도로에 소금을 뿌리면 차가 더 빨리 녹슨다며? // Road salt makes cars rust faster in winter, right?
^ :lab 🔩 [e] → [o2] 💧 | 녹은 작은 전지예요. 철이 전자를 내고 산소와 물이 받죠. 소금물은 그 길을 터 줘요. // Rust is a tiny battery: iron gives electrons, oxygen and water take them. Salt water opens the path.
^ :lab 🔩 🛡️ Zn ❓ | 그럼 아연을 바르면 왜 안 녹슬어? // So why does zinc stop it?
^ :sea Zn 💔 → 🔩 😌 | 아연이 먼저 전자를 내주며 대신 희생하거든요. 배에도 아연 덩이를 붙여요! // Zinc gives its electrons first and sacrifices itself. Ships carry zinc blocks too!
$ 1824 | 험프리 데이비//Humphry Davy | 🚢 🟤 🔩 🐚
: :lab 🔩 Zn ✏️ 🆚 🔩 Sn ✏️ ❓
~line −1 0 V ; −0.76 Zn 철 대신 산화//Zn oxidizes for iron ; −0.44 Fe 철//Fe iron ; −0.14 Sn 철이 먼저 산화//Sn, iron goes first
: :lab 🧪 🧪 🧪 🔩 ❓
~rows 💧🌬️ 물 + 공기//Water + air: 많이 녹슴 ✓//rusts a lot ✓ ; 💧🫒 끓인 물 + 기름막//Boiled water + oil: 산소 없음, 거의 안 녹슴//no oxygen, hardly rusts ; 🌬️🧂 마른 공기//Dry air: 물 없음, 거의 안 녹슴//no water, hardly rusts
: :land 🔩 〰️ Mg ❓
~flow 🧱 마그네슘 덩이//Magnesium block > ⚡ 전자를 더 쉽게 냄//Gives electrons easily > 🔩 전자가 철관으로//Electrons reach the pipe > ♻️ 덩이만 갈면 됨//Just replace the block
#5
^ :day ⛰️ 📏 0 ❓ | 산 높이는 어디서부터 재? // Where do you measure a mountain's height from?
^ :sea 🌊 = 0 ✓ | 바다를 0으로 정했죠! 전극도 혼자서는 못 재고 차이만 보여서 기준이 필요해요. // Sea level is zero! Electrodes only show differences too, so they need a zero.
^ :lab [h2] = 0_V ❓ | 그래서 수소를 0으로 정한 거야? // So hydrogen was chosen as zero?
^ :lab Zn −0.76 / 0 / Cu +0.34 | 네. 수소와 이어서 나온 값이 그 금속의 표준 전위가 돼요. // Yes. Connect a metal to hydrogen, and the reading is its standard potential.
$ 1886 | 찰스 홀과 폴 에루//Charles Hall and Paul Héroult | 🇺🇸 ⚡ 🥫 ⚡ 🇫🇷
: :lab ❓ → [e] → [h2] 0.76V
~line −1 1 V ; −0.76 ⭐ 전자를 내주는 금속: 아연//gives electrons: zinc ; 0 H₂ 기준//H₂ reference
: :lab 🥄 ⚡ 🥈 ❓
~vs ➖ 숟가락 (음극)//Spoon (cathode): Ag⁺ + e⁻ → Ag, 은이 입혀짐//Ag⁺ + e⁻ → Ag, gets coated ; ➕ 은 막대 (양극)//Silver bar (anode): Ag → Ag⁺ + e⁻, 녹아서 보충//Ag → Ag⁺ + e⁻, dissolves to refill
: :day 🚗 [h2] [o2] → 💧 ❓
~calc O₂ +1.23 V ; H₂ 0.00 V > 1.23 − 0.00 > 1.23 V > 직렬로 여러 장 쌓기//stack cells in series
`);
