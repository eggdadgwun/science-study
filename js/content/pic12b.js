/* 12학년 물리·지구와 우주: 만화(^), 역사 장면($), 예제 장면(:)과 풀이 그림(~). 형식은 js/parse.js 머리글 */
(globalThis.SCI = globalThis.SCI || []).push(String.raw`
@sph4u-b
#1
^ :day 🛫 ↗️ ❓ | 비스듬한 힘은 계산할 때마다 머리가 아파. // Slanted forces give me a headache every time.
^ :lab ☀️ ↗️ / ⬛ → | 그림자를 떠올려요! 비스듬한 막대의 바닥 그림자가 가로 성분, 벽 그림자가 세로 성분이에요. // Think of shadows! A slanted stick's shadow on the floor is one component, on the wall the other.
^ :lab 📐 cos → / sin ↑ | 그래서 cos이랑 sin이 나오는구나! // So that's where cos and sin come from!
^ :lab → + ↑ = ↗️ ✓ | 네. 가로끼리, 세로끼리 더한 다음 피타고라스로 다시 합치면 끝! // Yes. Add across, add up, then rejoin with Pythagoras. Done!
$ 1586 | 시몬 스테빈//Simon Stevin | [ramp] 📿 ⏸️ 💡
: :lab ↗️ 80N 35° ❓
~vec 66 0 80 cos 35° = 66 N ; 0 46 80 sin 35° = 46 N ; = 80 N, 35°
: :lab → 30N & ↑ 40N ❓
~vec 30 0 동 30 N//east 30 N ; 0 40 북 40 N//north 40 N ; = 50 N, 동에서 북으로 53°//50 N, 53° north of east
: :sea 🚤 ↑ 4.0 / 🌊 → 3.0 ❓
~vec 0 40 배 4.0 m/s → 120 ÷ 4.0 = 30 s//boat 4.0 m/s → 120 ÷ 4.0 = 30 s ; 30 0 물 3.0 m/s → 3.0 × 30 = 90 m//river 3.0 m/s → 3.0 × 30 = 90 m ; = 30초 뒤 하류로 90 m//after 30 s, 90 m downstream
#2
^ :snow ⛷️ 🐘 🆚 ⛷️ 🐭 | 무거운 사람이 눈비탈을 더 빨리 내려가지? // A heavier skier slides down faster, right?
^ :lab [ramp] mg sin θ | 중력을 비탈 방향과 비탈에 직각인 방향으로 나눠 봐요. 미끄러뜨리는 건 mg sin θ. // Split gravity along and across the slope. What slides you is mg sin θ.
^ :lab ma = mg sin θ − μmg cos θ | 어? 모든 항에 m이 있네! // Hey, every term has an m!
^ :lab ✂️ m → a = g(…) ✓ | 싹 약분! 공기 저항만 없으면 코끼리도 생쥐도 똑같이 미끄러져요. // Cancel them all! Without air resistance, an elephant and a mouse slide alike.
$ 1600년대 초//early 1600s | 갈릴레오 갈릴레이//Galileo Galilei | [ramp] ⚪ 🐢 ⏱️
: :snow ⛷️ 25° ❓
~ramp 25 ; g sin 25° ; - ; a = 9.8 × sin 25° = 4.1 m/s²
: :lab 📦 30° μ=0.20 ❓
~ramp 30 ; g sin 30° = 4.9 ; μg cos 30° = 1.7 ; a = 4.9 − 1.7 = 3.2 m/s²
: :lab 📦 📐 22° ❗ ❓
~ramp 22 ; mg sin θ ; mg cos θ ; μ_s = tan 22° = 0.40
#3
^ :day 🎡 😵 → ❓ | 놀이기구가 돌면 바깥으로 튕겨 나가는 힘이 있잖아! // When a ride spins, there's a force throwing me outward!
^ :day 🎡 ← 🧍 | 사실은 안쪽으로 끌리는 거예요. 몸은 곧장 가려는데 벽이 자꾸 안으로 미니까요. // You're actually being pushed inward. Your body wants to go straight, and the wall keeps pushing in.
^ :lab 🧵 ⚪ ✂️ → | 줄에 매단 공의 줄을 끊으면 옆으로 곧장 날아가네! // Cut the string and the ball flies off in a straight line!
^ :lab a = {v²|r} ← 🎯 | 맞아요. 방향만 바꾸는 데도 가속도가 필요하고, 그 크기가 v²/r이에요. // Right. Even just turning needs acceleration, and its size is v²/r.
$ 1659 | 크리스티안 하위헌스//Christiaan Huygens | 🕰️ ⚪ 🧵 📖
: :day 🚗 15m/s 50m ❓
~calc 🚗 1200 kg ; 🏎️ 15 m/s ; ⭕ 50 m > F = {mv^2|r} > {1200 × 15^2|50} > 5400 N 중심 쪽으로//5400 N toward the centre
: :lab ⚪ 🧵 4.0m/s ❓
~calc ⚪ 0.50 kg ; 🧵 1.0 m > F = {mv^2|r} > 0.50 × 16 ÷ 1.0 > 8.0 N
: :day 🎢 🔄 10m ❓
~calc 🎢 r = 10 m > 꼭대기: mg = {mv^2|r}//top: mg = {mv^2|r} > v = √(9.8 × 10) > 9.9 m/s
#4
^ :day 🚌 🥫 ← | 버스가 출발하는데 바닥의 깡통이 저절로 뒤로 굴러가! 유령이야? // The bus starts and a can rolls backward by itself! A ghost?
^ :day 🧍 👀 🚌 → 🥫 ⏸️ | 밖에 선 사람이 보면 깡통은 가만히 있고 버스만 앞으로 간 거예요. // Someone outside sees the can stay put while the bus moves ahead.
^ :lab 🚌 👀 🆚 🧍 👀 | 누가 보느냐에 따라 다르다고? // So it depends who is watching?
^ :lab F = −ma 👻 | 네! 가속하는 버스 안에서도 F = ma를 쓰려고 넣는 가짜 힘이 겉보기 힘이에요. // Yes! The fictitious force is added so F = ma works inside the accelerating bus.
$ 1835 | 가스파르 코리올리//Gaspard Coriolis | ⚙️ 🔄 📝 🌀
: :day ✈️ 🎠 🚌 ❓
~vs ✅ 관성 기준틀//Inertial: 일정한 속도의 비행기//plane at steady velocity ; ❌ 비관성 기준틀//Non-inertial: 도는 회전목마, 멈추는 버스//turning carousel, braking bus
: :day 🚗 → 🧵 ⚪ 10° ❓
~vec 18 0 ma (장력의 가로)//ma (tension, across) ; 0 100 mg (장력의 세로)//mg (tension, up) ; = a = 9.8 × tan 10° = 1.7 m/s²
: :room 🛗 ↓ 🧍 ⚖️ 0 ❓
~force 🧍 ; D 중력 mg//gravity mg ; = 사람도 체중계도 g로 낙하 → F_N = 0, 무중량 느낌//Person and scale both fall at g → F_N = 0, feels weightless
#5
^ :room 🧺 🌀 💦 | 세탁기는 어떻게 그렇게 물기를 쫙 빼? // How does a washer spin out so much water?
^ :lab 1200rpm = 20Hz | 통이 1초에 20바퀴나 도니 가속도가 어마어마해요. // The drum spins 20 times a second, so the acceleration is huge.
^ :lab v ❓ 📏 ⏱️ | 속력을 재기 어려운데 어떻게 계산해? // But the speed is hard to measure. How do I calculate it?
^ :lab v = {2πr|T} → 4π²rf² | 한 바퀴 둘레를 주기로 나눠 넣으면 돼요. 재기 쉬운 회전수만으로 끝! // Put in circumference over period. All you need is the spin rate!
$ 1660년대//1660s | 아이작 뉴턴//Isaac Newton | 🍎 🌙 ⬇️ ✏️
: :room 🧺 1200rpm 0.20m ❓
~calc 🌀 1200 ÷ 60 = 20 Hz ; ⭕ 0.20 m > 4π^2 × 0.20 × 20^2 > 3.2 × 10^3 m/s^2 > 약 320 g//about 320 g
: :space 🌍 🌙 27.3d ❓
~calc 📏 3.84 × 10^8 m ; ⏱️ 2.36 × 10^6 s > a = {4π^2r|T^2} > 2.7 × 10^-3 m/s^2 > 지상 중력의 약 1/3600//about 1/3600 of g on the ground
: :day 🎡 5.0m → g ❓
~calc 🎡 5.0 m ; 🎯 a = 9.8 > T = 2π√(r/g) > 2π × √(5.0 ÷ 9.8) > 4.5 s
@sph4u-c
#1
^ :lab [spring] 😣 | 용수철은 당길수록 점점 뻑뻑해지는데 일을 어떻게 계산해? // A spring gets stiffer as I pull. How do I find the work?
^ :lab 📈 0 → kx | 힘이 0에서 kx까지 곧게 늘어요. 그래프로 그리면 삼각형이죠! // The force rises in a line from 0 to kx. On a graph it's a triangle!
^ :lab ◺ = ½ × x × kx | 삼각형 넓이니까 ½kx²! // The area of a triangle, so ½kx²!
^ :day 🏹 → 💨 ½mv² | 네, 그 저금이 놓는 순간 ½mv²로 바뀌어 날아가요. 활도 똑같아요. // Yes, and on release those savings turn into ½mv². Same with a bow.
$ 1676 | 로버트 훅//Robert Hooke | [spring] 🔤 ❓ 📖
: :day 🚗 10 → 20m/s ❓
~bars 운동 에너지//Kinetic energy ; 10 m/s=50 000 J ; 20 m/s=200 000 J ; 차이가 한 일: 1.5 × 10^5 J//The difference is the work: 1.5 × 10^5 J
: :lab [spring] 6.0N 0.15m ❓
~graph 늘어난 길이 (m)//stretch (m) ; F (N) ; 0,0 0.15,6 ; k = 40 N/m, 삼각형 넓이 = 0.45 J//k = 40 N/m, triangle area = 0.45 J
: :lab [spring] ⚪ 💨 ❓
~calc 🌀 k = 200 ; 📏 0.10 m ; ⚪ 0.020 kg > ½kx^2 = ½mv^2 > v = 0.10 × √(200 ÷ 0.020) > 10 m/s
#2
^ :day 🎠 ↔️ ⏱️ | 그네는 크게 흔들려도 작게 흔들려도 한 번 왕복하는 시간이 거의 같네? // A swing takes about the same time whether it swings wide or narrow?
^ :lab [spring] ⚪ ↔️ F = −kx | 멀리 갈수록 더 세게 되돌리니까요. 먼 길을 더 빨리 가는 셈이죠. // The farther it goes, the harder it's pulled back, so it covers more in the same time.
^ :lab 🔦 ⭕ → ↕️ | 원운동의 그림자가 똑같이 움직인다고? // And the shadow of circular motion moves the same way?
^ :lab {k|m} = {4π²|T²} | 네! 그 둘을 맞대면 주기가 나와요. T = 2π√(m/k), 진폭은 아예 없죠. // Yes! Match them up and out comes T = 2π√(m/k), with no amplitude at all.
$ 1656 | 크리스티안 하위헌스//Christiaan Huygens | ⛪ 🏮 ↔️ 🕰️
: :lab [spring] 0.50kg k=50 ❓
~calc ⚪ 0.50 kg ; 🌀 50 N/m > T = 2π√(m/k) > 2π × 0.10 > 0.63 s
: :lab ↔️ 0.080m 💨 ❓
~graph 가운데에서 거리 (m)//distance from middle (m) ; m/s ; 0,0.8 0.02,0.775 0.04,0.69 0.064,0.48 0.074,0.3 0.08,0 ; 가운데에서 가장 빨라요: 0.80 m/s//Fastest in the middle: 0.80 m/s
: :lab ⚪ → ⚪×4 ⏱️ ❓
~bars 주기 T는 √m에 비례//Period T follows √m ; ⚪ m=1 T ; ⚫ 4m=2 T
#3
^ :day 🥚 🧱 💥 / 🥚 🛏️ 😌 | 달걀을 벽에 던지면 깨지는데 이불에 던지면 멀쩡해! // An egg smashes on a wall but survives a blanket!
^ :lab Δp = F × t | 멈추는 데 필요한 운동량 변화는 같아요. 시간을 늘리면 힘이 줄죠. // The momentum change is the same. Stretch the time and the force drops.
^ :day 🚗 💥 🎈 🧍 | 그래서 에어백이 있는 거구나! // That's why we have airbags!
^ :lab F↑ × t↓ = F↓ × t↑ | 네. 15배 오래 멈추면 힘은 15분의 1. 물리가 목숨을 구하는 순간이죠. // Yes. Take 15 times longer to stop, and feel 1/15 the force. Physics saves lives.
$ 1687 | 아이작 뉴턴//Isaac Newton | 📖 m × v ✏️ → F=ma
: :day ⚾ 40 → ← 50 🏏 ❓
~calc ⚾ 0.15 kg ; Δv = 50 − (−40) = 90 > Δp = 0.15 × 90 = 13.5 > 13.5 ÷ 0.0020 > 6750 N
: :day 🚗 💥 🎈 ❓
~bars 사람이 받는 힘//Force on the person ; 🛞 운전대 0.010 s//wheel 0.010 s=105 000 N ; 🎈 에어백 0.15 s//airbag 0.15 s=7000 N ; 시간 15배 → 힘 1/15//15 × time → 1/15 force
: :day 🦘 ↓ 🦵 ❓
~vs 🦵 무릎을 굽힘//Bent knees: 오래 걸려 멈춤, 힘이 작음//longer stop, small force ; 🦴 뻣뻣한 다리//Stiff legs: 순식간에 멈춤, 힘이 큼, 다칠 수 있음//instant stop, large force, may injure
#4
^ :lab ⚪ → ⚪ ⚪ ⚪ ⚪ | 쇠구슬 장난감은 하나를 치면 왜 반대쪽도 딱 하나만 튀어나와? // In a Newton's cradle, why does one in give exactly one out?
^ :lab 👊 ↔ 👊 F = −F | 부딪칠 때 서로 똑같은 힘을, 똑같은 시간 동안 주고받거든요. // In a hit each gives the other an equal force for an equal time.
^ :lab Δp₁ = −Δp₂ | 하나가 잃은 만큼 다른 하나가 얻네. 합은 그대로! // What one loses the other gains. The total stays!
^ :day 🚗 💥 🚗 → 🚗🚗 | 맞아요, 운동량 보존! 붙어 버리면 운동 에너지는 줄지만 운동량은 끄떡없어요. // Yes, momentum is conserved! If they stick, kinetic energy drops but momentum doesn't.
$ 1668~69//1668–69 | 월리스, 렌, 하위헌스//Wallis, Wren and Huygens | 👑 ❓ ⚪ 💥 ⚪
: :lab 🛒 3kg → 🛒 1kg ❓
~bars 운동량 (kg·m/s)//Momentum (kg·m/s) ; 🛒 앞 (3 × 4)//before (3 × 4)=12 ; 🛒🛒 뒤 (4 × v)//after (4 × v)=12 ; v = 12 ÷ 4 = 3 m/s
: :lab 🛒🛒 ⚡ ❓
~bars 운동 에너지//Kinetic energy ; 충돌 앞//before=24 J ; 충돌 뒤//after=18 J ; 🔥 열, 소리, 찌그러짐//heat, sound, bending=6 J
: :snow ⛸️ 60kg ⚾ 2.0kg → ❓
~scale ⚾ 2.0 × 9.0 = 18 → ; ⛸️ 60 × 0.30 = 18 ← ; = ; 합은 처음처럼 0. 사람은 −0.30 m/s로 밀려나요//The total stays 0. The skater moves at −0.30 m/s
#5
^ :day 🎱 ↗️ 🎱 ↘️ | 당구공이 비스듬히 갈라지면 운동량은 어떻게 세? // When pool balls split at angles, how do I count momentum?
^ :lab x ✓ / y ✓ | 가로 따로, 세로 따로! 둘 다 저마다 보존돼요. // Across and up separately! Each is conserved by itself.
^ :lab [nucleus] → [e] + ❓ | 그런데 베타 붕괴에서는 합이 안 맞았다며? // But in beta decay the sum didn't work out?
^ :space 👻 ν ✨ 🍁 | 그래서 안 보이는 알갱이가 가져갔다고 예언했고, 진짜 있었어요! 캐나다 서드베리 지하에서 비밀이 하나 더 풀렸죠. // So an unseen particle was predicted, and it was real! Deep under Sudbury, Canada, another secret was solved.
$ 2001~02//2001–02 | 아서 맥도널드와 SNO//Arthur McDonald and SNO | ⛏️ 🍁 💧 👻 🏅
: :lab ⚪ → & ⚪ ↑ 💥 ❓
~vec 20 0 동 6.0 ÷ 3.0 = 2.0 m/s//east 6.0 ÷ 3.0 = 2.0 m/s ; 0 26.7 북 8.0 ÷ 3.0 = 2.67 m/s//north 8.0 ÷ 3.0 = 2.67 m/s ; = 3.3 m/s, 동에서 북으로 53°//3.3 m/s, 53° north of east
: :day 🎆 → 3 ↑ 4 ❓
~vec -30 0 서 3.0//west 3.0 ; 0 -40 남 4.0//south 4.0 ; = 5.0 kg·m/s, 서에서 남으로 53°//5.0 kg·m/s, 53° south of west
: :lab [nucleus] → [e] 📊 ❓
~vs 2️⃣ 둘로만 갈라지면//Only two products: 전자 에너지가 늘 같아야 함, 실험과 다름 ✗//electron energy always the same, not what is seen ✗ ; 3️⃣ 중성미자까지 셋//Three with neutrino: 에너지를 그때그때 나눔, 실험과 맞음 ✓//energy is shared differently, matches ✓
@sph4u-d
#1
^ :space 🌍 🍎 🌙 | 사과는 떨어지는데 달은 왜 안 떨어져? // The apple falls. Why doesn't the Moon?
^ :space 🌍 🌙 → ⤵️ | 떨어지고 있어요! 옆으로도 빨라서 떨어지는 만큼 지구가 둥글게 휘어 도망가는 거죠. // It is falling! It also moves sideways so fast that Earth curves away beneath it.
^ :lab r×2 → {1|4} | 멀어지면 얼마나 약해져? // How much weaker is it farther away?
^ :lab F = {Gm₁m₂|r²} | 거리가 2배면 4분의 1! 달의 움직임과 사과를 한 식으로 이은 게 뉴턴이에요. // Twice as far, one quarter! Newton tied the Moon and the apple together in one equation.
$ 1798 | 헨리 캐번디시//Henry Cavendish | ⚫ 🧵 ⚫ 🔭 G
: :space 🌍 2R 🛰️ ❓
~bars 중력장 세기 (N/kg)//Field strength (N/kg) ; 🌍 땅 위 (R)//surface (R)=9.8 ; 🛰️ 거리 2R//at 2R=2.5
: :space 🛰️ 🌍 💨 ❓
~calc 📏 7.0 × 10^6 m ; GM = 3.99 × 10^14 > v = √(GM/r) > √(5.7 × 10^7) > 7.5 × 10^3 m/s
: :space 🧑‍🚀 🛰️ 🎈 ❓
~flow 🌍 중력은 땅의 90%쯤//Gravity still about 90% > ⤵️ 정거장도 사람도 함께 떨어짐//Station and crew fall together > 🙅 서로 누르지 않음//No push between them > 🎈 둥둥 떠 보임//They seem to float
#2
^ :room 🎈 💇 ⚡ 😆 | 풍선을 머리에 비비면 왜 머리카락이 붙어? // Why does my hair stick to a rubbed balloon?
^ :lab [minus] 🧲 [plus] | 전하가 옮겨 가 서로 당기는 거예요. 거리가 반이면 힘은 4배! // Charge moved over and now they attract. Halve the distance, four times the force!
^ :lab 🌬️ [plus] 〰️ ❓ | 안 닿았는데 어떻게 당겨? // How can it pull without touching?
^ :lab [plus] → E = {F|q} | 전하가 둘레 공간을 바꿔 놓거든요. 그 공간의 성질이 전기장이에요. // A charge changes the space around it. That property of space is the electric field.
$ 1785 | 샤를 드 쿨롱//Charles de Coulomb | [plus] 🧵 [plus] 📐
: :lab [plus] ↔️×3 [minus] ❓
~bars 힘의 크기//Force ; 거리 1배//distance × 1=1 ; 거리 2배//distance × 2=0.25 ; 거리 3배//distance × 3=0.11 ; 3^2 = 9 → {1|9}
: :lab [plus] 2.0 [minus] 3.0 ❓
~calc ➕ 2.0 × 10^-6 C ; ➖ 3.0 × 10^-6 C ; 📏 0.30 m > F = {kq₁q₂|r^2} > 0.054 ÷ 0.090 > 0.60 N 끌어당김//0.60 N, attractive
: :lab [e] 500N/C ❓
~calc 🔵 1.6 × 10^-19 C ; ⚡ 500 N/C > F = qE > 8.0 × 10^-17 N > 음전하라 전기장과 반대로//negative, so opposite to the field
#3
^ :lab [e] ⚖️ ❓ | 전자 하나의 전하처럼 작은 걸 어떻게 재? // How do you measure something as tiny as one electron's charge?
^ :lab [plates] 💧 ⏸️ | 기름방울을 공중에 띄웠어요! 중력과 전기력이 딱 같으면 멈추거든요. // By floating an oil drop! It hangs still when electric force equals gravity.
^ :lab qE = mg → q | 그럼 무게만 알면 전하가 나오네! // So from its weight you get the charge!
^ :lab 1.6 3.2 4.8 ✓ | 그런데 답이 늘 1.6의 배수였어요. 전하에는 가장 작은 알갱이가 있었던 거죠! // And the answers were always multiples of 1.6. Charge comes in smallest pieces!
$ 1909~13//1909–13 | 밀리컨과 플레처//Millikan and Fletcher | [plates] 💧 🔬 👨‍🎓
: :lab [plates] 400V 0.020m ❓
~calc 🔋 400 V ; 📏 0.020 m > E = {V|d} > 400 ÷ 0.020 > 2.0 × 10^4 V/m
: :lab [e] 🔋 200V 💨 ❓
~flow 🔋 qΔV = 3.2 × 10⁻¹⁷ J > 🔄 전부 운동 에너지로//All becomes kinetic energy > 🏎️ v = 8.4 × 10⁶ m/s
: :lab 💧 ⏸️ [e] ❓
~force 💧 ; U qE ; D mg ; = q = 4.8 × 10^-19 C → 4.8 ÷ 1.6 = 전자 3개//q = 4.8 × 10^-19 C → 4.8 ÷ 1.6 = 3 electrons
#4
^ :snow 🌌 🟢 🟣 😍 | 오로라는 왜 북극 쪽에서만 춤춰? // Why do northern lights dance only near the poles?
^ :space ☀️ [plus] → 🌍 🧲 | 태양에서 온 알갱이를 지구 자석이 휘어 극 쪽으로 데려가거든요. // Earth's magnet bends particles from the Sun toward the poles.
^ :lab 🧲 [plus] ↪️ | 자석은 왜 알갱이를 멈추지 않고 휘기만 해? // Why does the magnet bend them, not stop them?
^ :lab F ⊥ v → ⭕ | 힘이 늘 움직임과 직각이라서요! 속력은 그대로, 방향만 바뀌니 원을 그려요. // The force is always at right angles to motion. Speed stays, direction changes: a circle.
$ 1890년대//1890s | 헨드릭 로런츠//Hendrik Lorentz | 🧲 [plus] ↪️ ✏️
: :lab [plus] 🧲 0.50T ⭕ ❓
~calc ⚪ mv = 3.34 × 10^-21 ; 🧲 qB = 8.0 × 10^-20 > r = {mv|qB} > 0.042 m
: :lab ⚡ 4.0A 🧲 0.60T ❓
~calc 🧲 0.60 T ; ⚡ 4.0 A ; 📏 0.25 m > F = BIL > 0.60 N
: :snow 🌌 🌍 🧲 ❓
~flow ☀️ 태양의 전하 알갱이//Charged particles from Sun > 🧲 지구 자기장이 휨//Earth's field bends them > 🌀 자기력선 따라 극으로//Spiral to the poles > 🌌 산소와 질소가 빛남//Oxygen, nitrogen glow
#5
^ :lab [plus] [plus] [plus] 😠 | 핵 속 양성자는 서로 엄청 밀 텐데 왜 안 터져? // Protons in a nucleus push hard. Why no explosion?
^ :lab 🔴 💪 🔴 📏 🤏 | 더 센 강한 핵력이 꽉 잡고 있어요. 대신 아주 가까울 때만요. // The stronger strong force holds them, but only when very close.
^ :lab 4 ❓ 🍎 ⚡ 💪 ☢️ | 그럼 세상의 힘은 모두 몇 가지야? // How many forces are there in all?
^ :space 🍎 🤏 < ⚡ < 💪 | 넷이요! 놀랍게도 그중 중력이 가장 약해요. 작은 자석 하나가 지구를 이기잖아요. // Four! And gravity is the weakest. One little magnet beats the whole Earth.
$ 1935 | 유카와 히데키//Hideki Yukawa | 🌙 🛏️ 💭 🔴 ↔️ 🔴
: :lab [nucleus] ❓
~scale 💪 강한 핵력 (아주 짧은 거리)//Strong force (very short range) ; ⚡ 전기적 반발//Electric repulsion ; > ; 핵이 너무 크면 끝까지 못 미쳐 불안정해요//In huge nuclei it can't reach across, so they are unstable
: :lab 🍎 🎈 ☢️ 🧩 ❓
~rows 🍎 떨어지는 사과//Falling apple: 중력//gravity ; 🎈 정전기//Static cling: 전자기력//electromagnetic ; ☢️ 중성자 → 양성자//Neutron → proton: 약한 핵력//weak ; 🧩 쿼크 묶기//Holding quarks: 강한 핵력//strong
: :day 🧲 🔩 🌍 ❓
~force 🔩 ; U 작은 자석//small magnet ; D 지구 전체//whole Earth ; = 자석의 승리! 중력이 가장 약해요//The magnet wins! Gravity is the weakest
@sph4u-e
#1
^ :lab 💡 [slit] → ❓ | 틈 두 개에 빛을 비추면 밝은 줄도 두 개겠지? // Two slits, two bright lines, right?
^ :lab [slit] → [fringe] | 아니요, 줄이 잔뜩 생겨요! 빛이 파도처럼 겹치거든요. // No, lots of lines! Light overlaps like water waves.
^ :lab 📏 = mλ ❓ | 어디가 밝을지 어떻게 알아? // How do I know where it will be bright?
^ :lab Δx = {Lλ|d} ✓ | 두 길의 차이가 파장의 정수배인 곳이요. 그래서 자 하나로 빛의 파장을 잴 수 있어요! // Where the paths differ by whole wavelengths. So a ruler can measure light's wavelength!
$ 1801~03//1801–03 | 토머스 영//Thomas Young | 🩺 [slit] [fringe] 🙄
: :lab 🟠 600nm [slit] 2.0m ❓
~calc 📏 L = 2.0 m ; 🟠 6.00 × 10^-7 m ; 🚪 2.0 × 10^-4 m > Δx = {Lλ|d} > 6.0 × 10^-3 m > 6.0 mm
: :lab [fringe] 7.5mm → λ ❓
~calc 🚪 1.0 × 10^-4 m ; 📏 7.5 × 10^-3 m ; 🧱 1.5 m > λ = {dΔx|L} > 5.0 × 10^-7 m > 500 nm 초록//500 nm, green
: :lab 5000/cm 🟠 ❓
~calc 🚪 d = 0.01 ÷ 5000 = 2.0 × 10^-6 m ; 🟠 6.0 × 10^-7 m > sin θ = {λ|d} = 0.30 > θ = 17°
#2
^ :lab 💡 + 💡 = 🌑 ❓ | 빛에 빛을 더했는데 어두워진다고? // Light plus light can make darkness?
^ :lab ⬆️ + ⬇️ = 0 | 마루와 골이 만나면 지워지니까요. 한쪽이 반 파장 늦게 오면 그렇게 돼요. // Crest meets trough and they erase. It happens when one arrives half a wave late.
^ :lab 1λ ✨ 1.5λ 🌑 2λ ✨ | 차이가 정수면 밝고, 반이 남으면 어둡고? // Whole number is bright, a leftover half is dark?
^ :lab 🌑 ⚪ ✨ | 네. 둥근 그림자 한가운데에도 밝은 점이 생겨요. 비웃던 사람들이 깜짝 놀랐죠! // Yes. Even the middle of a round shadow has a bright spot. The doubters were stunned!
$ 1818 | 아라고와 푸아송//Arago and Poisson | ⚫ 💡 🌑 ✨ 😲
: :lab 1750nm 500nm ❓
~line 0 5 λ ; 3 ✨ 밝음//bright ; 3.5 🌑 여기! 반 파장 남음//here! half left over ; 4 ✨ 밝음//bright
: :lab m=3 600nm ❓
~calc 🔢 m = 3 ; 🟠 600 nm > 3 × 600 > 1800 nm = 1.8 × 10^-6 m
: :room 🔊 4.0m 👂 4.5m 🔊 ❓
~waves 1 ; λ = 340 ÷ 340 = 1.0 m ; 차이 0.5 m = 반 파장: 상쇄되어 아주 조용//Difference 0.5 m = half a wave: cancels, very quiet
#3
^ :sea 🕶️ 🌊 ✨ → 😎 | 편광 선글라스를 쓰면 물 반짝임이 싹 사라져! // With polarized sunglasses the glare on water vanishes!
^ :day 🪢 〰️ 🚪 | 세로 틈에 줄을 끼우고 흔드는 거랑 같아요. 세로로 흔들린 것만 지나가죠. // Like shaking a rope through a vertical slot: only up-and-down gets through.
^ :lab 🕶️ × 🕶️ = ⬛ | 두 장을 직각으로 겹치면 새까매! // Two at right angles go black!
^ :lab I = I₀ cos²θ | 비스듬하면 성분만큼 지나가요. 밝기는 진폭의 제곱이라 cos도 제곱! // At an angle, only the component passes. Brightness is amplitude squared, so cos is squared!
$ 1808 | 에티엔 말뤼스//Étienne Malus | 🌇 🪟 💎 👁️
: :lab 80 🕶️ 60° ❓
~bars W/m² ; 💡 앞//before=80 ; 🕶️ 60° 뒤//after 60°=20 ; cos^2 60° = 0.25
: :lab 🕶️ 45° 🕶️ ✨ ❓
~flow ↕️ 첫째: 세로 빛//1st: vertical light > ⤴️ 가운데 45°: 절반, 방향이 45°로//Middle 45°: half, now at 45° > ↔️ 마지막과도 45°: 또 절반//45° to last: half again > ✨ 4분의 1이 나옴//A quarter comes out
: :lab 🔊 🕶️ ❌ ❓
~vs ↕️ 빛 (횡파)//Light (transverse): 여러 옆방향으로 흔들림, 하나를 고를 수 있음//shakes many ways across, one can be picked ; ↔️ 소리 (종파)//Sound (longitudinal): 진행 방향으로만 흔들림, 고를 게 없음//shakes only along, nothing to pick
#4
^ :day 🫧 🌈 😍 | 비눗방울은 투명한 비눗물인데 왜 무지개색이야? // Soap is clear, so why are bubbles rainbow-coloured?
^ :lab 💡 → 🫧 ↩️ ↩️ | 막의 앞면과 뒷면에서 튕긴 빛 둘이 겹쳐서 그래요. // Light bouncing off the front overlaps light from the back.
^ :lab 📏 2t → 🔴 ❌ 🔵 ✓ | 두께에 따라 어떤 색은 지워지고 어떤 색은 세지는구나! // So the thickness decides which colours cancel or grow!
^ :day 👓 ✨ ❌ | 네. 안경에 딱 맞는 두께로 입히면 반사광을 지울 수도 있어요. // Yes. Coat glasses with just the right thickness and reflections vanish.
$ 1938 | 캐서린 블로젯//Katharine Blodgett | 👩‍🔬 🪟 👻 ✨
: :lab 👓 550nm ❓
~layers 🌬️ 공기: 1번 반사 (뒤집힘)//Air: reflection 1 (flips) ; 🟣 막 n = 1.38, t = 550 ÷ (4 × 1.38) ≈ 100 nm//Film n = 1.38, t = 550 ÷ (4 × 1.38) ≈ 100 nm ; 👓 유리: 2번 반사 (뒤집힘) → 반 파장 차로 상쇄//Glass: reflection 2 (flips) → half a wave, cancels
: :day 🫧 600nm ✨ ❓
~layers 🌬️ 공기: 앞면 반사만 뒤집힘//Air: only the front flips ; 🫧 비눗물 n = 1.33, t = 600 ÷ (4 × 1.33) = 113 nm//Soap n = 1.33, t = 600 ÷ (4 × 1.33) = 113 nm ; 🌬️ 공기: 뒷면은 그대로 → 보강, 밝음//Air: back does not flip → adds, bright
: :day 🛢️ 💧 🌈 👀 ❓
~flow 👀 보는 각도가 바뀜//Angle changes > 📏 막 속의 길이 바뀜//Path in film changes > 🌈 세지는 색이 바뀜//Another colour grows
#5
^ :day 🌧️ ☀️ 🌈 | 무지개는 왜 늘 빨강이 바깥이야? // Why is red always on the outside of a rainbow?
^ :lab 🔺 🔴 ↘️ 🟣 ⬇️ | 보라는 물속에서 더 느려 더 많이 꺾이거든요. 색마다 나오는 각이 달라요. // Violet is slower in water and bends more, so each colour leaves at its own angle.
^ :lab [e] ↕️ → 📡 〰️ | 그럼 빛은 어떻게 만들어져? // And how is light made in the first place?
^ :lab ⚡ 〰️ 🧲 〰️ → | 전하를 흔들면 전기장과 자기장이 서로를 만들며 날아가요. 라디오도 빛도 같은 식구! // Shake a charge and electric and magnetic fields fly off making each other. Radio and light are family!
$ 1865 | 제임스 클러크 맥스웰//James Clerk Maxwell | ⚡ 🧲 ✏️ → 💡 ❗
: :day 💧 ☀️ 🌈 ❓
~flow ☀️ 물방울에 들어가며 꺾임//Bends entering drop > 🪞 뒤쪽에서 반사//Reflects off back > 🌈 나오며 또 꺾임: 40~42°//Bends leaving: 40–42°
: :day 🌇 🔴 ❓
~vs ☀️ 한낮//Noon: 공기를 짧게 지남, 하얗게 보임//short path in air, looks white ; 🌇 해 질 녘//Sunset: 공기를 길게 지남, 파랑은 흩어져 사라짐, 빨강만 남음//long path in air, blue scatters away, red is left
: :day 📻 100MHz 📡 ❓
~waves 1 ; λ = 3.0 × 10^8 ÷ (1.0 × 10^8) = 3.0 m ; 반파장 안테나는 1.5 m//A half-wave antenna is 1.5 m
@sph4u-f
#1
^ :space 🚀 ⏰ 🐢 🆚 🌍 ⏰ | 빠른 우주선에서는 시간이 느리게 간다고? 영화 얘기 아니야? // Time slows on a fast ship? Isn't that just movies?
^ :space 🚀 💡 ↕️ / 🌍 👀 💡 ↗️ | 진짜예요! 배 안에서 위아래로 튀는 빛이 밖에서는 비스듬히 더 긴 길을 가요. // It's real! Light bouncing up and down on board travels a longer slanted path seen from outside.
^ :lab c = c ❗ 📏 ↑ → ⏱️ ↑ | 빛의 빠르기는 누구에게나 같은데 길이 더 길면… 시간이 더 걸려야겠네! // Light's speed is the same for all, so a longer path… must take more time!
^ :lab 📐 √(1 − v²/c²) | 정답! 피타고라스 하나로 시간 팽창이 나왔어요. // Correct! Time dilation, from nothing but Pythagoras.
$ 1905 | 알베르트 아인슈타인//Albert Einstein | 📎 🏢 ⏰ 💡 🚋
: :space 🚀 0.80c ⏰ 3.0y ❓
~bars 흐른 시간//Time passed ; 🚀 우주선//ship=3.0 y ; 🌍 지구//Earth=5.0 y ; √(1 − 0.64) = 0.60, 3.0 ÷ 0.60 = 5.0
: :space 🚀 100m 0.60c ❓
~bars 우주선의 길이//Length of the ship ; 🚀 배 안에서//on board=100 m ; 🌍 땅에서//from the ground=80 m
: :space ✨ 2.2μs 0.995c 🌍 ❓
~bars 땅까지 갈 수 있을까? (예: 만들어진 뒤 간 거리)//How far can it get? ; 🐇 팽창 없이//no dilation=0.66 km ; ⏰ 시간 팽창//with dilation=6.6 km ; 10배 오래 살아서 많이들 땅에 닿아요//It lives 10 times longer, so many reach the ground
#2
^ :lab E = mc² ❓ | 그 유명한 식, 대체 어디서 나온 거야? // That famous equation: where does it come from?
^ :space 📦 💡 → / ← 📦 | 상자 한쪽에서 빛을 쏘면 상자가 살짝 뒤로 밀려요. 빛에도 운동량이 있거든요. // Fire light inside a box and it recoils a little, because light has momentum.
^ :space 📦 ⚖️ ❗ ❓ | 밖에서 안 밀었는데 무게 중심이 움직이면 안 되잖아! // But nobody pushed, so the balance point can't move!
^ :lab 💡 = m 📦 → E = mc² | 그러니 빛이 질량을 날라다 준 셈이에요. 그 양을 따지면 E = mc²가 나오죠! // So light must have carried mass across. Work out how much and you get E = mc²!
$ 1906 | 알베르트 아인슈타인//Albert Einstein | 📦 💡 ↔️ ✏️
: :lab ⚖️ 1g → ⚡ ❓
~calc ⚖️ 0.0010 kg ; 💡 c = 3.0 × 10^8 > E = mc^2 > 0.0010 × (3.0 × 10^8)^2 > 9.0 × 10^13 J
: :space ☀️ ⚛️ + ⚛️ → 💥 ❓
~calc ⚖️ 0.0189 u > × 931.5 MeV > 17.6 MeV
: :body [e] + [plus] → ✨ ✨ ❓
~flow 🔵 전자 + 양전자//Electron + positron > 💥 질량이 모두 사라짐//All mass vanishes > ✨ 2 × 0.511 = 1.022 MeV > 🩺 반대로 나는 감마선 둘: PET//Two opposite gamma rays: PET
#3
^ :lab 🔦🔦🔦 🔴 → [e] ❌ | 엄청 밝은 빨간빛을 쏴도 전자가 하나도 안 나와! // I blast bright red light and not one electron comes out!
^ :lab 🔦 🟣 → [e] 💨 | 희미한 보랏빛은 바로 튀어나오게 해요. 이상하죠? // Dim violet knocks them out at once. Strange, isn't it?
^ :day 🏓🏓🏓🏓 🚪 🆚 🎳 🚪 | 탁구공 천 개로는 문이 안 열려도 볼링공 하나면 열리는 것처럼? // Like a thousand ping-pong balls failing where one bowling ball opens the door?
^ :lab E = hf → hf − W | 완벽한 비유! 빛은 알갱이로 오고, 하나하나의 세기는 색(진동수)이 정해요. // Perfect! Light comes in packets, and colour (frequency) sets how hard each one hits.
$ 1905 | 알베르트 아인슈타인//Albert Einstein | 💡 → [e] 📄 🏅
: :lab 🟣 400nm ❓
~calc 🟣 400 nm > E = 1240 ÷ 400 > 3.1 eV
: :lab 🟣 3.1 → 🔩 2.3 ❓
~pie 🔓 금속에서 떼는 데//to escape the metal=2.3 eV ; 💨 전자의 운동//electron's motion=0.8 eV
: :lab 🔴 620nm 🔩 2.3 ❓
~scale 🔴 광자 2.0 eV//Photon 2.0 eV ; 🔩 필요한 2.3 eV//Needed 2.3 eV ; < ; 아무리 밝아도 전자 0개!//However bright, zero electrons!
#4
^ :lab 💡 = 〰️ & ⚪ | 빛이 파동이면서 알갱이라며? 그럼 전자도 파동일 수 있어? // Light is both wave and particle. So could an electron be a wave?
^ :lab [e] → [slit] → [fringe] 😲 | 드브로이가 박사 논문에 바로 그렇게 썼어요. 정말로 전자가 간섭무늬를 만들었죠! // De Broglie wrote exactly that in his thesis. And electrons really made fringes!
^ :day ⚾ 〰️ ❓ | 그럼 야구공은 왜 물결치지 않아? // Then why doesn't a baseball ripple?
^ :lab λ = {h|mv} → 0.000…1 | 질량이 크면 파장이 말도 안 되게 짧아져요. 원자핵보다도 훨씬 작죠. // Large mass makes the wavelength absurdly short, far smaller than a nucleus.
$ 1927 | 데이비슨과 저머//Davisson and Germer | [e] 🔩 💎 [fringe]
: :lab [e] 2.0×10⁶ ❓
~calc 🔵 mv = 1.82 × 10^-24 > λ = {h|mv} > 6.63 × 10^-34 ÷ (1.82 × 10^-24) > 3.6 × 10^-10 m, 원자 크기쯤//3.6 × 10^-10 m, about atom size
: :day ⚾ 40m/s 〰️ ❓
~vs 🔵 전자//Electron: 10⁻¹⁰ m, 원자 크기, 무늬가 보임 ✓//10⁻¹⁰ m, atom size, fringes seen ✓ ; ⚾ 야구공//Baseball: 10⁻³⁴ m, 핵보다 훨씬 작음, 무늬가 안 보임 ✗//10⁻³⁴ m, far below a nucleus, no fringes ✗
: :lab 🔬 💡 🆚 🔬 [e] ❓
~vs 💡 광학 현미경//Light microscope: 파장 400~700 nm, 세포와 세균까지//wavelength 400–700 nm, cells and bacteria ; 🔵 전자 현미경//Electron microscope: 0.01 nm보다 짧음, 바이러스와 원자까지//below 0.01 nm, viruses and atoms
#5
^ :lab 🔴 ➗ ❓ | 양성자를 더 쪼갤 수 있어? // Can a proton be split into smaller parts?
^ :lab [e] 💨 → 🔴 ↩️ ••• | 전자를 세게 쏘니 안에 단단한 점 셋이 있었어요. 쿼크예요! // Fire fast electrons at it and there are three hard points inside: quarks!
^ :lab ⅔ + ⅔ − ⅓ = 1 😮 | 전하가 ⅔? 분수도 돼? 더하니 딱 1이네! // Charges of ⅔? Fractions? They add to exactly 1!
^ :lab uud = 🔴 / udd = ⚪ | 네, uud는 양성자, udd는 중성자! 캐나다의 리처드 테일러도 이 발견으로 노벨상을 받았어요. // Yes, uud is a proton and udd a neutron! Canada's Richard Taylor shared a Nobel Prize for this.
$ 1967~73//1967–73 | 리처드 테일러와 동료들//Richard Taylor and colleagues | 🍁 [e] 💨 🔴 🏅
: :lab u d d ❓
~calc u +⅔ ; d −⅓ ; d −⅓ > ⅔ − ⅓ − ⅓ > 0 중성!//0, neutral!
: :lab n → p + [e] ❓
~flow ⚪ 중성자 udd//Neutron udd > 🔄 d 하나가 u로//One d becomes u > 🔴 양성자 uud//Proton uud > ✨ W⁻를 거쳐 전자 + 반중성미자//Via W⁻: electron + antineutrino
: :space 🚀 0.5c 💡 → ❓
~bars 빛의 빠르기 (c)//Speed of light (c) ; 🚀 배에서 재면//measured on ship=1.0 ; 🌍 땅에서 재면//measured on ground=1.0 ; 1.5c가 아니에요! 대신 시간과 길이가 달라져요//Not 1.5c! Time and length change instead
@ses4u-b
#1
^ :space 🌌 ← 🌍 → 🌌 | 먼 은하들이 전부 우리한테서 도망가고 있대. 우리가 뭘 잘못했어? // All distant galaxies are running away from us. What did we do wrong?
^ :room 🍞 ••• → 🍞 • • • | 아무 잘못 없어요! 건포도 빵이 부풀면 모든 건포도가 서로 멀어지잖아요. // Nothing! When raisin bread rises, every raisin moves away from every other.
^ :lab ⏪ 🎬 → • ❓ | 그럼 영화를 거꾸로 돌리면 한 점에 모이겠네? // So run the film backward and everything meets?
^ :space 💥 = 13.8×10⁹y | 맞아요. 거리를 빠르기로 나누면 약 140억 년, 우주의 나이가 나와요! // Yes. Divide distance by speed and you get about 14 billion years: the age of the universe!
$ 1964 | 펜지어스와 윌슨//Penzias and Wilson | 📡 🐦 💩 📻 ❗
: :space 🌌 100Mpc 💨 ❓
~graph 거리 (Mpc)//distance (Mpc) ; km/s ; 0,0 25,1750 50,3500 75,5250 100,7000 ; v = 70 × 100 = 7000 km/s
: :space [lines] 656 → 689 ❓
~calc 🌈 689 − 656 = 33 nm > 33 ÷ 656 = 0.050 > × 3.0 × 10^5 km/s > 1.5 × 10^4 km/s (어림)//1.5 × 10^4 km/s (approx.)
: :space 🌌 🌌 🌍 🌌 ❓
~flow 🍞 반죽이 부풂//Dough rises > ↔️ 모든 건포도가 서로 멀어짐//All raisins separate > 👀 누가 봐도 자기가 가운데 같음//Each feels central > 🚫 특별한 중심은 없음//No special centre
#2
^ :space ⭐ 🔴 🟡 🔵 | 별마다 색이 달라! 빨간 별이 더 뜨거운 거지? // Stars have different colours! The red ones are hotter, right?
^ :lab 🔥 🔴 → 🟡 → ⚪ | 반대예요. 쇠를 달구면 빨강, 노랑, 하양 순으로 뜨거워지죠. 푸른 별이 가장 뜨거워요. // The opposite. Heated iron goes red, yellow, then white. Blue stars are hottest.
^ :space 🔴 ❄️ 💡 ❗ | 그런데 차가운데 엄청 밝은 별도 있어! // But some stars are cool and yet super bright!
^ :space 🔴 ⭕⭕⭕ = 🎈 | 그건 덩치가 어마어마한 거예요. 온도와 밝기를 같이 찍으면 별의 크기까지 보여요. // Then it must be enormous. Plot temperature and brightness and you see size too.
$ 1901년쯤//about 1901 | 애니 점프 캐넌//Annie Jump Cannon | 👩‍🔬 ⭐ 🌈 O B A F G K M
: :space 🔴 ❄️ 💡 ❓
~flow 🔴 표면이 차가움//Cool surface > 🕯️ 넓이마다 빛은 조금//Little light per area > 💡 그런데 아주 밝음//Yet very bright > 🎈 겉이 엄청 넓음: 적색 거성//Huge surface: red giant
: :space ⭐ 1 🆚 ⭐ 6 ❓
~bars 등급 차이와 밝기//Magnitudes and brightness ; 6등급//magnitude 6=1 ; 3.5등급//magnitude 3.5=10 ; 1등급//magnitude 1=100
: :space ⭐ 290nm 🌡️ ❓
~line 3000 12000 K ; 5800 ☀️ 태양//Sun ; 10000 ⭐ 2.9 × 10⁶ ÷ 290, 청백색//2.9 × 10⁶ ÷ 290, blue-white
#3
^ :space ⭐ 🔥 → 💀 ❓ | 별도 죽어? 죽으면 뭐가 돼? // Do stars die? What do they become?
^ :space ⬇️ 🌀 🆚 ⬆️ 🔥 | 별은 평생 중력과 줄다리기를 해요. 연료가 떨어지면 버틸 힘이 사라지죠. // A star is in a lifelong tug of war with gravity. When fuel ends, it loses its support.
^ :space ⚪ → ⚫ ❓ | 그럼 전부 블랙홀이 돼? // So do they all become black holes?
^ :space ⚪ [e] 💪 / 🔵 ⚪ 💪 / ⚫ | 몸무게가 정해요. 가벼우면 전자가 버텨 백색 왜성, 더 무거우면 중성자별, 아주 무거우면 블랙홀! // Mass decides. Light: electrons hold, a white dwarf. Heavier: a neutron star. Heaviest: a black hole!
$ 1930 | 수브라마니안 찬드라세카르//Subrahmanyan Chandrasekhar | 🚢 🌊 ✏️ ⭐ 1.4
: :space ☀️ → ⚫ ❓
~flow ☀️ 태양 (블랙홀은 20배쯤부터)//Sun (black holes need ~20) > 🔴 적색 거성//Red giant > 💨 바깥층이 날아감//Outer layers leave > ⚪ 백색 왜성//White dwarf
: :space ⚫ 🔭 ❓
~icons ⭐ 안 보이는 것을 도는 별//Stars circling nothing visible ; ✨ 빨려 드는 뜨거운 기체의 X선//X-rays from infalling gas ; 🌊 합쳐질 때의 중력파//Gravitational waves from mergers
: :space ⭐ ×10 ⏳ ❓
~vs ☀️ 태양//Sun: 연료 1, 1만큼 빨리 씀, 약 100억 년//fuel 1, burns at 1, about 10 billion years ; 🔵 10배 무거운 별//10 × heavier: 연료 10, 1000배 넘게 빨리 씀, 훨씬 일찍 죽음//fuel 10, burns 1000+ times faster, dies far sooner
#4
^ :space ⭐ 📏 ❓ | 별까지 줄자를 댈 수도 없는데 거리를 어떻게 재? // You can't stretch a tape to a star. How do you measure it?
^ :day 👍 👁️ ↔️ 👁️ | 엄지를 들고 눈을 번갈아 감아 봐요. 엄지가 움직이죠? 멀리 둘수록 덜 움직여요. // Hold up a thumb and wink each eye. It jumps! Less when farther away.
^ :space 🌍 ☀️ 🌍 | 지구가 태양 양쪽에 있을 때 보면 두 눈처럼 되겠다! // Earth on opposite sides of the Sun would work like two eyes!
^ :lab d = {1|p} ✓ | 천재네요! 그 각도가 시차예요. 1을 시차로 나누면 거리(파섹)가 바로 나와요. // Brilliant! That angle is the parallax. One over it gives the distance in parsecs.
$ 1912 | 헨리에타 레빗//Henrietta Leavitt | 👩‍🔬 📷 ⭐ 💓 📏
: :space ⭐ 0.10″ ❓
~calc 📐 0.10″ > d = 1 ÷ 0.10 = 10 pc > × 3.26 > 32.6광년//32.6 light-years
: :space ⭐ 🆚 ⭐ ÷9 ❓
~bars 거리와 밝기//Distance and brightness ; 거리 1//distance 1=1 ; 거리 2//distance 2=0.25 ; 거리 3//distance 3=0.11 ; 9배 어두우면 3배 멀어요//9 times dimmer means 3 times farther
: :space ⭐ 25pc 📐 ❓
~calc 📏 25 pc > p = 1 ÷ 25 > 0.040″
#5
^ :space 🔭 🌈 ❓ | 망원경은 왜 전파, 적외선, X선 따로따로 만들어? // Why build separate telescopes for radio, infrared and X-rays?
^ :space 🔥 ✨ 🆚 ❄️ 〰️ | 뜨거울수록 짧은 파장, 차가울수록 긴 파장을 내거든요. 온도마다 다른 눈이 필요해요. // Hot things glow at short wavelengths, cold at long. Each needs a different eye.
^ :space ❄️ ☁️ 👀 ❓ | 그럼 차가운 먼지구름은? // And cold dust clouds?
^ :space 🛰️ 🔴 🍁 | 적외선이요! 공기가 막아서 우주로 가야 해요. 캐나다도 함께 만든 제임스 웹이 그 일을 하죠. // Infrared! Air blocks it, so we go to space. The James Webb, partly Canadian-built, does that.
$ 1814 | 요제프 프라운호퍼//Joseph von Fraunhofer | ☀️ 🔺 [spectrum] [lines]
: :space 🛰️ 🔴 🌌 ❓
~icons 🌌 먼 은하의 빛은 늘어나 적외선이 됨//Distant light stretched to infrared ; ☁️ 적외선은 먼지를 뚫음//Infrared passes dust ; 🥶 자기 열이 방해하지 않게 차갑게//Kept cold to hide its own heat
: :space ⭐ [lines] = 🧪 [lines] ❓
~flow ⭐ 별빛의 어두운 선//Dark lines in starlight > 🧪 실험실의 수소, 헬륨과 비교//Compare with lab H, He > ✅ 똑같음: 바깥층에 수소와 헬륨//Match: H and He in outer layer
: :day 📡 ⭕ ❗ ❓
~vs 📡 작은 접시//Small dish: 긴 전파가 번짐, 흐릿함, 신호도 약함//long waves spread, blurry, weak signal ; 📡 큰 접시//Large dish: 덜 번짐, 또렷함, 신호를 많이 모음//less blur, sharp, collects more signal
@ses4u-c
#1
^ :space 🪐 🔄 🪐 🔄 | 행성들은 왜 다 같은 방향으로 납작하게 돌아? // Why do all the planets go around the same way in a flat plane?
^ :space ☁️ 🌀 → ⭐ | 한 구름에서 태어났거든요. 구름이 중력으로 쪼그라들며 점점 빨리 돌았어요. // They were born from one cloud. As gravity shrank it, it spun faster.
^ :snow ⛸️ 🙆 → 🙅 💨 | 피겨 선수가 팔을 모으면 빨라지는 것처럼? // Like a skater pulling in their arms?
^ :room 🍕 🌀 → ⭕ | 네! 그리고 돌리는 피자 반죽처럼 납작해졌죠. 그 원반에서 행성이 생겼어요. // Yes! And it flattened like spinning pizza dough. Planets formed in that disc.
$ 1755 · 1796 | 칸트와 라플라스//Kant and Laplace | ☁️ 🌀 ⭕ 🪐
: :space ☁️ → 🪐 ❓
~icons 🔄 행성이 거의 한 평면에서 같은 방향으로//Planets orbit one plane, one way ; 🔭 다른 어린 별에도 원반이 보임//Discs seen around young stars
: :snow ⛸️ 🌀 ❓
~vs ☁️ 큰 구름//Large cloud: r이 큼, 천천히 돎//large r, slow spin ; 🌀 작아진 구름//Shrunken cloud: r이 작음, 빨리 돎, mvr은 그대로//small r, fast spin, same mvr
: :space ⭐ 🪐 🔥 ❓
~flow 🔥 별 가까이는 너무 뜨거움//Too hot near star > ❄️ 먼 곳에서 얼음과 기체로 태어남//Born far out > 🌀 원반과 주고받으며 안쪽으로//Moves inward in disc > 🪐 뜨거운 목성//Hot Jupiter
#2
^ :space 🪐 🐢 🌍 🐇 | 바깥 행성은 왜 그렇게 느려? // Why are the outer planets so slow?
^ :space 1.52³ = 3.51 | 화성의 거리를 세 번 곱하면 3.51이에요. 이제 공전 주기를 두 번 곱해 봐요. // Cube Mars's distance and you get 3.51. Now square its period.
^ :space 1.88² = 3.53 😲 | 거의 똑같잖아! 우연이야? // Nearly the same! Is it a coincidence?
^ :space T² = a³ ✓ 🪐 🪐 🪐 | 모든 행성이 다 맞아요. 케플러가 여러 해 만에 찾아낸 우주의 규칙이죠. // Every planet fits. It took Kepler years to find this rule of the heavens.
$ 1619 | 요하네스 케플러//Johannes Kepler | 📒 🔢 🪐 💡
: :space 🪨 4AU ⏱️ ❓
~calc 📏 a = 4 AU > T^2 = 4^3 = 64 > √(64) > 8년//8 years
: :space ❓ ⏱️ 27y ❓
~calc ⏱️ T = 27 > a^3 = 27^2 = 729 > ³√729 > 9 AU
: :space 🌍 147 ☀️ 152 ❓
~calc 📏 152 − 147 = 5 ; 📏 152 + 147 = 299 > e = 5 ÷ 299 > 0.017, 거의 원//0.017, nearly a circle
#3
^ :space ☄️ 🌍 😱 | 10 km짜리 돌 하나가 어떻게 공룡을 멸종시켜? // How could one 10 km rock wipe out the dinosaurs?
^ :space 20km/s 💨 = ❗ | 빠르기 때문이에요. 자동차의 1000배쯤 빠르거든요. // Because of its speed: about 1000 times a car's.
^ :lab 1000² = 1000000 | 에너지는 속력의 제곱이니까… 100만 배! // Energy goes as speed squared… a million times!
^ :land 💥 🌋 ☁️ 🌑 🦖 | 그래서 돌보다 훨씬 큰 구덩이가 파이고 먼지가 하늘을 가렸죠. // So the crater is far bigger than the rock, and dust blocked the Sun.
$ 1980 | 앨버레즈 부자//The Alvarezes, father and son | 👨 👦 [layers] ✨ ☄️
: :space ☄️ ☀️ ❓
~flow ☀️ 햇빛이 얼음을 기체로//Sun turns ice to gas > 💨 태양풍과 빛이 밀어냄//Solar wind and light push > ☄️ 꼬리는 늘 태양 반대쪽//Tail points away from Sun
: :land 🦖 ☄️ 🔍 ❓
~icons ✨ 온 세계 지층에 이리듐//Iridium in rock worldwide ; 💎 충격받은 석영과 유리구슬//Shocked quartz, glass beads ; ⭕ 멕시코의 지름 180 km 구덩이//180 km crater in Mexico
: :space 🔩 🪨 ☄️ ❓
~layers 🪨 B 암석: 소행성의 바깥//B, rock: outer part of an asteroid ; 🔩 A 철·니켈: 가라앉은 중심핵//A, iron–nickel: the sunken core ; 🌍 지구의 핵도 이런 모습일 거예요//Earth's core is probably like this
#4
^ :space 🥣 🔥 😖 ❄️ 😌 ✓ | 골디락스 행성이 뭐야? 곰 세 마리 얘기야? // What's a Goldilocks planet? Like the three bears?
^ :space ⭐ 🔥 💧 🧊 | 맞아요! 너무 뜨겁지도 차갑지도 않아 물이 액체로 있는 거리예요. // Yes! Not too hot, not too cold, so water stays liquid.
^ :space 🔴 🕯️ → 📏 ❓ | 어두운 별이면 더 가까워야겠네, 모닥불처럼! // Around a dim star you'd sit closer, like a small campfire!
^ :lab d = √L ✓ | 네, 밝기의 제곱근이 거리예요. L = 0.04면 0.2 AU! // Yes, the distance is the square root of brightness. L = 0.04 gives 0.2 AU!
$ 1995 | 마요르와 쿠엘로//Mayor and Queloz | 🔭 ⭐ 🪐 ❗ 🏅
: :space ⭐ 📉 1% 🪐 ❓
~calc 📉 0.01 > (반지름 비)^2 = 0.01//(radius ratio)^2 = 0.01 > √(0.01) > 별의 0.1배, 목성쯤//0.1 of the star, like Jupiter
: :space 🧊 🌊 🪐 👽 ❓
~layers 🧊 두꺼운 얼음 껍질//Thick ice shell ; 🌊 그 아래 바다 (물)//Ocean below (water) ; 🔥 목성의 조석으로 데워진 속 (에너지)//Interior heated by Jupiter's tides (energy)
: :space 🔴 💨 ❓
~flow 🔴 작아서 빨리 식음//Small, cooled fast > 🧲 자기장이 사라짐//Magnetic field lost > 💨 태양풍이 공기를 벗김//Solar wind strips air > 🪶 약한 중력이 못 붙듦//Weak gravity can't hold
#5
^ :space T² = a³ ❓ | 케플러 규칙은 맞는데 왜 그런지는 아무도 몰랐대. // Kepler's rule worked, but nobody knew why.
^ :lab 🌀 = ⭕ | 뉴턴은 행성을 당기는 중력이 곧 원을 돌게 하는 힘이라고 봤어요. // Newton saw that gravity is the very force that bends the orbit.
^ :lab {GMm|r²} = {mv²|r} | 둘을 같다고 놓고 v에 2πr/T를 넣으면… // Set them equal, put 2πr/T for v, and…
^ :lab T² = {4π²|GM}r³ 🎉 | 케플러의 규칙이 저절로 튀어나와요! 게다가 태양의 질량까지 잴 수 있죠. // Kepler's rule pops right out! And it even weighs the Sun.
$ 1684 | 핼리와 뉴턴//Halley and Newton | ☄️ 🚪 ❓ 🍎 📖
: :space 🌍 ☀️ 💨 ❓
~calc ☀️ GM = 1.33 × 10^20 ; 📏 1.5 × 10^11 m > v = √(GM/r) > √(8.87 × 10^8) > 3.0 × 10^4 m/s
: :space 🪐 ×4 💨 ❓
~bars 공전 속력//Orbital speed ; 거리 1배//distance × 1=1 ; 거리 4배//distance × 4=0.5 ; {1|√4} = {1|2}
: :space ⚪ 🧊 🧊 🧊 ❓
~rows ☀️ 태양을 도나?//Orbits the Sun?: 예 ✓//yes ✓ ; ⚪ 둥근가?//Round?: 예 ✓//yes ✓ ; 🧹 둘레를 치웠나?//Cleared its zone?: 아니요 ✗ → 왜소 행성//no ✗ → dwarf planet
@ses4u-d
#1
^ :land [layers] ❓ ⏳ | 바위 절벽에 날짜가 쓰인 것도 아닌데 순서를 어떻게 알아? // Cliffs have no dates on them. How do you know the order?
^ :room 🧺 👕 👖 🧦 | 빨래 바구니랑 똑같아요! 맨 아래 옷이 가장 먼저 벗은 거죠. // Just like a laundry basket! The clothes at the bottom went in first.
^ :land [fault] ❓ | 단층이 층을 싹둑 자르고 있으면? // And if a fault cuts through the layers?
^ :room 🎂 🔪 ✓ | 케이크가 있어야 자르죠! 자른 쪽이 언제나 나중이에요. // You need a cake before you can cut it! The cut always comes later.
$ 1669 | 니콜라우스 스테노//Nicolas Steno | 🦈 🦷 🪨 [layers]
: :land [layers] 🌋 A B C D ❓
~time 1: A층//layer A ; 2: B층//layer B ; 3: 화강암 D가 A와 B를 자름//granite D cuts A and B ; 4: C층 (D 조각이 들어 있음)//layer C (holds bits of D)
: :land ⛰️ 🐚 = 🐚 ⛰️ ❓
~flow 🐚 두 절벽에 같은 삼엽충//Same trilobite in both > ⏱️ 잠깐만 살던 종//Species lived briefly > 🏷️ 표준 화석//Index fossil > 🟰 비슷한 시기의 층//Layers of similar age
: :land [layers] 📐 ❓
~flow ➖ 평평하게 쌓임//Laid flat > 📐 기울고 솟아오름//Tilted and lifted > 🌧️ 깎임//Eroded > ➖ 위에 새 층: 경사 부정합//New layers: angular unconformity
#2
^ :land 🪨 🎂 ❓ | 바위 나이가 몇 살인지 정확한 숫자로 알 수 있어? // Can you give a rock's age as an actual number?
^ :lab ⏳ ☢️ → 🟢 | 바위 속에 모래시계가 있어요. 방사성 원소가 일정한 빠르기로 바뀌거든요. // Rocks hold an hourglass: radioactive atoms change at a steady rate.
^ :lab 1/8 = ½ × ½ × ½ | 8분의 1이 남았으면 반감기를 세 번 지난 거네! // If one eighth remains, three half-lives have passed!
^ :space ☄️ 4.55×10⁹y 🌍 | 네! 이 방법으로 운석을 재서 지구가 45억 5천만 살인 걸 알았어요. // Yes! Dating meteorites this way showed Earth is 4.55 billion years old.
$ 1956 | 클레어 패터슨//Clair Patterson | ☄️ 🧪 🧹 🌍 🎂
: :land 🦴 25% ❓
~half 100 % ; 2 ; 반감기 5730년//half-life 5730 years
: :lab 1 : 7 ⏳ ❓
~half 8 ; 3 ; 반감기 7억 년//half-life 700 million years
: :land 🦖 ¹⁴C ❌ ❓
~bars 나이 (천 년)//Age (thousand years) ; ⏳ ¹⁴C 한계//¹⁴C limit=50 ; 🦖 공룡//dinosaurs=66,000 ; 남은 ¹⁴C가 없어요. 가까운 화산재를 우라늄으로 재요//No ¹⁴C is left. Date nearby ash with uranium
#3
^ :land 🐚 🦖 🦣 ❓ | 공룡이랑 매머드가 같이 살았어? // Did dinosaurs and mammoths live together?
^ :land 🐚 ⏳ 🦖 ⏳⏳ 🦣 | 전혀요! 6천만 년도 넘게 떨어져 있어요. 화석마다 나오는 층이 정해져 있죠. // Not at all! More than 60 million years apart. Each fossil has its own layers.
^ :land 📏 🐚 ✂️ 🦖 | 그럼 화석이 확 바뀌는 곳에 금을 그으면 시대가 나뉘겠네. // So draw a line where fossils suddenly change and you get the eras.
^ :day 📅 1y = 4.6×10⁹y | 바로 그거예요. 지구의 역사를 1년으로 줄이면 사람은 12월 31일 밤에야 나와요! // Exactly. Squeeze Earth's history into a year, and humans appear on the night of December 31!
$ 1815 | 윌리엄 스미스//William Smith | ⛏️ 🚤 🐚 🗺️
: :space 📅 🦖 ❓
~line 0 365 ; 319 🐚 삼엽충 (11월)//trilobites (Nov) ; 360 🦖 공룡 멸종 (12월 26일쯤)//dinosaurs end (about Dec 26)
: :land 🐚 🦖 🦣 ❓
~time 🐚 고생대//Paleozoic: 삼엽충//trilobite ; 🦖 중생대//Mesozoic: 티라노사우루스//Tyrannosaurus ; 🦣 신생대//Cenozoic: 매머드//mammoth
: :sea 🦠 🪨 ❓
~icons 🦠 작고 껍데기나 뼈가 없었음//Small, no shells or bones ; 🔥 오래된 바위는 변하거나 깎임//Old rock altered or eroded ; 🪨 스트로마톨라이트 같은 흔적만//Traces such as stromatolites
#4
^ :snow 🍁 🪸 ❓ | 온타리오 바위에서 산호 화석이 나온다고? 여긴 춥잖아! // Coral fossils in Ontario rock? But it's cold here!
^ :sea 🪸 ☀️ 🌊 🐚 | 지금 산호는 따뜻하고 얕은 바다에 살죠. 옛날에도 그랬다면? // Corals today live in warm, shallow seas. If that was true long ago…?
^ :sea 🍁 = 🏝️ 😲 | 여기가 열대 바다였다는 거네! // Then this was a tropical sea!
^ :lab ⏳ ← 🔑 📅 | 맞아요. '현재는 과거를 여는 열쇠'라는 생각이에요. // Right. The present is the key to the past.
$ 1788 | 제임스 허턴//James Hutton | 🪨 🌊 [layers] ⏳
: :sea 🏖️ → 🌊 ❓
~layers ⚪ 석회암: 깊고 먼 바다//Limestone: deep, far out ; ⬛ 셰일(진흙): 더 먼 곳//Shale (mud): farther out ; 🟡 사암(모래): 바닷가//Sandstone (sand): near shore
: :snow 🌲 🧊 ❓
~vs 🌡️ 설명 1//Idea 1: 온 지구가 훨씬 따뜻했음//the whole Earth was much warmer ; 🧭 설명 2//Idea 2: 판이 움직여 땅의 위치가 달랐음//plates moved, so the land was elsewhere
: :sea 🍁 🪸 🐚 ❓
~flow 🌸 바다나리는 바다에만 삶//Sea lilies live in sea > ⚪ 석회암은 따뜻하고 얕은 물에서//Limestone: warm shallow water > 🏝️ 4억 5천만 년 전 오타와는 열대 바다//450 million years ago: tropical sea
@ses4u-e
#1
^ :land 💎 🆚 🧊 ❓ | 반짝이는 돌이 다이아몬드인지 유리인지 어떻게 알아? // How do I tell whether a shiny stone is diamond or glass?
^ :lab ✏️ 💎 → 🪟 〰️ | 긁어 봐요! 더 단단한 쪽이 무른 쪽을 긁거든요. 그 순서가 모스 굳기계예요. // Scratch test! The harder one scratches the softer. The ranking is the Mohs scale.
^ :lab ⚪—⚪—⚪ ✂️ | 광물은 왜 늘 비슷한 모양으로 쪼개져? // Why do minerals split in the same shapes?
^ :lab 🧱 🧱 🧱 ✓ | 원자가 줄 맞춰 있어서 약한 면을 따라 갈라져요. 쪼개짐이라고 하죠. // Atoms are lined up, and it splits along the weak planes: cleavage.
$ 1812 | 프리드리히 모스//Friedrich Mohs | 💎 🪨 ✏️ 🔟
: :lab ⚪ [acid] 🫧 ❓
~line 1 10 Mohs ; 2.5 💅 손톱//fingernail ; 3 ⭐ 방해석//calcite ; 5.5 🪟 유리//glass
: :land ✨ 🟡 ⬛ ❓
~vs 🥇 금//Gold: 노란 줄무늬색, 무르고 펴짐//yellow streak, soft, flattens ; 🤡 황철석//Pyrite: 녹흑색 줄무늬색 ✓, 단단하고 깨짐//greenish-black streak ✓, hard, shatters
: :snow 🧊 🆚 ⚫ ❓
~vs 🧊 자연 얼음//Natural ice: 무기물 고체, 결정이 있음, 광물 ✓//inorganic solid, has crystals, a mineral ✓ ; ⚫ 석탄//Coal: 식물에서 나온 유기물, 결정이 없음, 광물 ✗//organic, from plants, no crystals, not a mineral ✗
#2
^ :land 🪨 🪨 🪨 😵 | 돌은 다 똑같이 생겼는데 종류가 셋이라고? // Rocks all look the same. Three types?
^ :land 🌋 🟠 → 🪨 | 녹았다 굳으면 화성암. 천천히 식을수록 알갱이가 커요. // Melted then solid: igneous. Slower cooling grows bigger crystals.
^ :land 🏖️ [layers] / 🔥 🗜️ 🪨 | 부스러기가 쌓여 굳으면 퇴적암, 눌리고 구워지면 변성암! // Bits piled up and hardened: sedimentary. Squeezed and baked: metamorphic!
^ :room 🍫 🥣 🍪 | 완벽해요! 초콜릿을 녹였다 굳히고, 쌓아 뭉치고, 눌러 데우는 거랑 같죠. // Perfect! Like melting chocolate, pressing crumbs together, or squeezing it warm.
$ 1700년대 후반//late 1700s | 베르너와 허턴//Werner and Hutton | 🌊 🆚 🌋 🗣️ 🪨
: :land ⚪ 🔍 💎 ❓
~flow 💎 큰 결정: 천천히 식음//Large crystals: slow cooling > ⬇️ 깊은 땅속 (관입암)//Deep underground (intrusive) > ⚪ 밝은색: 이산화 규소가 많음//Light: silica-rich > 🪨 화강암//Granite
: :land 🔥 🗜️ → ❓
~rows ⚪ 대리암//Marble: 석회암에서//from limestone ; 🟡 규암//Quartzite: 사암에서//from sandstone ; ⬛ 점판암//Slate: 셰일에서//from shale
: :land 🪨 💎 ⚫ ❓
~flow 🐢 땅속에서 천천히: 큰 결정//Slow underground: big crystals > 🌋 분출//Erupts > ⚡ 나머지가 빨리 식음: 고운 바탕//Rest cools fast: fine base > 🪨 반상 조직//Porphyritic texture
#3
^ :land ⛰️ 🌧️ 📉 ❓ | 산이 계속 깎이는데 왜 아직도 안 없어졌어? // Mountains keep wearing away. Why aren't they gone?
^ :land ⛰️ ↓ / 🌋 ↑ | 새로 솟는 산이 있으니까요. 깎인 부스러기도 다시 바위가 돼요. // New ones keep rising, and the debris turns back into rock.
^ :land 🪨 → 🏖️ → 🪨 | 바위의 재활용이네! // It's rock recycling!
^ :land 🔄 ⏳ ∞ | 맞아요! 게다가 순서도 정해져 있지 않아요. 언제든 녹거나 깎이거나 눌릴 수 있죠. // Yes! And with no fixed order: it can melt, erode or be squeezed anytime.
$ 1788 | 제임스 허턴//James Hutton | ⛰️ 🌧️ 🌋 🔄 ∞
: :land ⛰️ → 🏖️ → 🟫 ❓
~flow ⛰️ 화강암이 풍화됨//Granite weathers > 🌊 강이 석영을 나르고 둥글림//Rivers carry, round quartz > 🏖️ 모래로 쌓임//Settles as sand > 🟫 눌리고 붙어 사암//Pressed, cemented: sandstone
: :snow 🛣️ 💧 🧊 💥 ❓
~cycle 💧 틈에 물이 스밈//Water enters crack > 🧊 얼며 9% 커짐//Freezes, grows 9% > ↔️ 틈이 벌어짐//Crack widens > ☀️ 녹고 더 깊이 스밈//Thaws, seeps deeper
: :day 🧊 🆚 🌴 🪨 ❓
~vs 🧊 북극//Arctic: 춥고 마름, 반응이 느림//cold and dry, slow reactions ; 🌴 열대 우림//Rainforest: 덥고 축축함, 식물의 산도 도움, 훨씬 빠름 ✓//hot and wet, plant acids help, much faster ✓
#4
^ :land ⛏️ 🪨 ✨ ❓ | 금은 온 땅에 조금씩 있다며? 그냥 마당을 파면 안 돼? // Gold is spread everywhere, right? Can't I dig in my yard?
^ :land 🪨 0.004g/t 😢 | 너무 묽어요! 뜨거운 물이나 마그마가 한곳에 모아 준 곳만 광상이 돼요. // Too thin! Only where hot water or magma gathered it is there an ore deposit.
^ :land 💰 > ⛏️ 💸 ❓ | 캐는 값보다 비싸야 광석인 거야? // So it's only ore if it's worth more than the digging?
^ :land 🍁 ☄️ → Ni Cu | 네. 서드베리의 니켈과 구리는 운석 충돌 덕분에 모였어요. 하늘이 준 광산이죠! // Yes. Sudbury's nickel and copper gathered thanks to a meteorite: a mine from the sky!
$ 1883 | 서드베리의 철도 노동자들//Railway workers at Sudbury | 🛤️ ⛏️ 🍁 🪨 ✨
: :land 🪨 2000t 5g/t ❓
~calc ⛏️ 2000 t ; ✨ 5 g/t > 5 × 2000 = 10 000 g > × 0.90 > 9000 g = 9 kg
: :land 💎 🌋 ❓
~flow 🗜️ 150 km보다 깊은 곳의 높은 압력//High pressure below 150 km > 💎 다이아몬드가 생김//Diamond forms > 🚀 킴벌라이트 마그마가 빠르게 올림//Kimberlite magma lifts it fast > ✏️ 느렸다면 흑연이 됐을 것//Slow trip: graphite
: :land ⛏️ ❓ 📋
~icons 🤝 원주민 공동체와 협의하고 동의//Consult Indigenous communities, seek consent ; 🐟 물과 야생 동물 영향 조사//Assess water and wildlife ; 🌱 끝난 뒤 복원 계획과 돈//Plan and fund restoration
#5
^ :sea 🏞️ 🪨 🏖️ 💧 | 강 상류에는 자갈, 하류에는 진흙만 있는 까닭이 뭐야? // Why gravel upstream but only mud downstream?
^ :sea 💪 🪨 → 🤏 • | 물이 느려지면 무거운 것부터 내려놓거든요. 힘 빠진 사람이 큰 짐부터 놓듯이! // Slowing water drops heavy things first, like a tired person putting down big bags!
^ :land 🔍 ⚪ 📏 → 🌊 | 그럼 알갱이 크기로 옛날 물살을 알 수 있네. // So grain size tells how fast the old water was.
^ :land 🗑️ 🧱 💧 ❌ | 네! 물이 못 지나는 고운 점토는 쓰레기 매립지 바닥에도 써요. // Yes! And fine clay, which blocks water, is used to line landfills.
$ 1922 | 체스터 웬트워스//Chester Wentworth | 🪨 ⚪ 🏖️ 📏 ×2
: :land ⚪ 🆚 🔺 ❓
~vs ⚪ 둥근 자갈 (역암)//Rounded (conglomerate): 물에서 멀리 굴러옴, 강이나 바닷가//rolled far in water, river or beach ; 🔺 모난 조각 (각력암)//Angular (breccia): 거의 안 움직임, 산사태나 절벽 아래//hardly moved, landslide or cliff base
: :land 🗑️ 🏖️ 💧 ❓
~layers 🗑️ 쓰레기//Waste ; 🟢 플라스틱 막 + 침출수 모으는 관//Plastic liner + leachate pipes ; 🟫 점토층: 물이 거의 못 지남//Clay: almost no water passes ; 💧 지하수: 안전!//Groundwater: safe!
: :land ☢️ 🪨 🍁 ❓
~layers 🪨 캐나다 순상지: 수억 년 안정, 물이 아주 느림//Canadian Shield: stable, very slow water ; 🟫 점토 완충재//Clay buffer ; 🥫 튼튼한 용기//Strong container ; ☢️ 핵연료 폐기물//Nuclear fuel waste
@ses4u-f
#1
^ :land 🌍 🔪 ❓ | 지구 속은 아무도 못 가 봤는데 어떻게 알아? // Nobody has been inside Earth. How do we know?
^ :body 🤰 🔊 👶 = 🌍 〰️ | 초음파 사진처럼요! 지진파가 지구 속을 지나며 소식을 전해 줘요. // Like an ultrasound! Earthquake waves pass through and bring back news.
^ :lab S 〰️ → 💧 🛑 | S파가 반대편에 안 온다던데? // But S waves never reach the far side?
^ :land 💧 🔩 ⚪ ✓ | 액체는 S파를 못 전하거든요. 그래서 외핵이 녹은 쇠인 걸 알았죠! // Liquids can't carry S waves. That's how we know the outer core is molten!
$ 1936 | 잉에 레만//Inge Lehmann | 🇩🇰 👩‍🔬 📈 〰️ ⚪
: :land 🌍 S 〰️ ❌ ❓
~flow 💥 지진//Earthquake > 〰️ S파가 속으로//S waves go in > 🛑 액체에서 멈춤//Stopped by liquid > 💧 외핵은 액체//Outer core is liquid
: :lab ⚪ 🔥 🧊 ❓
~scale 🗜️ 압력이 올린 철의 녹는점//Iron's melting point under pressure ; 🌡️ 실제 온도//Actual temperature ; > ; 300만 기압이 넘어 뜨거워도 고체예요//Over 3 million atmospheres keep it solid
: :land 🌍 5.5 🆚 🪨 2.7 ❓
~bars 밀도 (g/cm³)//Density (g/cm³) ; 🪨 겉의 암석//surface rock=2.7 ; 🌍 지구 평균//Earth's average=5.5 ; 🔩 핵 (약)//core (about)=11
#2
^ :land 🧩 🌍 ❗ | 남아메리카랑 아프리카가 퍼즐처럼 맞아! // South America and Africa fit like a puzzle!
^ :land 🦎 🪨 = 🦎 🪨 | 모양만이 아니에요. 화석도 바위도 이어져요. 한 땅이었던 거죠. // Not just the shape. Fossils and rocks match too. They were one land.
^ :land 🏋️ ↔️ ❓ | 그렇게 큰 땅을 누가 밀었는데? // But who pushed such huge lands?
^ :sea 🌋 ← → / ⤵️ | 해령에서 새 바닥이 생겨 벌어지고, 해구에서 가라앉아요. 손톱 자라는 빠르기로요! // New floor forms at ridges and sinks at trenches, about as fast as your nails grow!
$ 1960년대//1960s | J. 투조 윌슨//J. Tuzo Wilson | 🍁 🏝️ 🏝️ 🏝️ 🌋
: :sea 🌋 60km 3My ❓
~calc 📏 6 000 000 cm ; ⏱️ 3 000 000년//3 000 000 years > 6 000 000 ÷ 3 000 000 > 1년에 2 cm//2 cm per year
: :sea 🏝️ 🏝️ 🌋 ❓
~flow 🔥 뜨거운 맨틀이 솟는 열점//Hot spot rises > 🌋 위에 화산섬//Island forms above > ➡️ 판이 섬을 싣고 감//Plate carries it off > 🏝️ 멀수록 오래된 섬//Farther is older
: :sea 🍁 🏝️ 🌊 😨 ❓
~flow ⤵️ 후안데푸카판이 밑으로//Juan de Fuca plate sinks > 🔒 꽉 물려 있음//Locked together > 💪 수백 년 쌓이는 힘//Stress builds for centuries > 💥 규모 9와 쓰나미 가능 (마지막 1700년)//Possible M9, tsunami (last 1700)
#3
^ :day ⚡ 1 2 3 🔊 | 번개가 치고 천둥까지 세면 거리를 알 수 있잖아. 지진도 돼? // You can count from lightning to thunder. Does it work for earthquakes?
^ :land P 🐇 〰️ S 🐢 〰️ | 똑같아요! 빠른 P파와 느린 S파의 시간 차이로 거리를 재죠. // Exactly the same! The gap between fast P waves and slow S waves gives distance.
^ :land ⭕ ❓ 🧭 | 거리만 알면 방향은? // But which direction?
^ :land ⭕ ⭕ ⭕ = 📍 | 그래서 관측소가 셋 필요해요. 원 셋이 만나는 한 점이 진앙! // That's why you need three stations. Three circles meet at one point: the epicentre!
$ 1935 | 리히터와 구텐베르크//Richter and Gutenberg | 📈 〰️ 🔢 ×10
: :land P 〰️ 25s S 〰️ ❓
~graph 거리 (km)//distance (km) ; P와 S의 차 (s)//gap (s) ; 0,0 100,12.5 200,25 300,37.5 ; 25 × 8 = 200 km
: :land M5 🆚 M7 ❓
~bars 에너지//Energy ; 규모 5//magnitude 5=1 ; 규모 6//magnitude 6=32 ; 규모 7//magnitude 7=1000
: :land ⭕ ⭕ ❓ 📍
~rows 1️⃣ 원 하나//1 circle: 둘레 어디든//anywhere on it ; 2️⃣ 원 둘//2 circles: 보통 두 점//usually two points ; 3️⃣ 원 셋//3 circles: 딱 한 점 📍//exactly one 📍
#4
^ :land 🌋 💥 🆚 🌋 〰️ | 어떤 화산은 펑 터지는데 하와이는 왜 줄줄 흘러? // Some volcanoes explode. Why does Hawaii just flow?
^ :room 🍯 🫧 💥 / 💧 🫧 | 꿀 같은 마그마는 기체를 가두다 터지고, 물 같은 마그마는 술술 내보내요. // Honey-like magma traps gas until it bursts; runny magma lets it out.
^ :snow 🧊 ⛰️ → U ❓ | 빙하도 땅을 바꿔? // Do glaciers change the land too?
^ :snow 🧊 🪨 〰️ → 🏞️ | 그럼요. 돌을 물고 골짜기를 통째로 갈아 U자로 만들어요. 오대호도 빙하 솜씨예요! // Sure. Gripping rocks, they grind whole valleys into a U. They carved the Great Lakes!
$ 1840 | 루이 아가시//Louis Agassiz | 🏔️ 🧊 🪨 〰️ ❗
: :land V 🆚 U ❓
~vs 🏞️ 강//River: 바닥만 깎음, V자//cuts only the bottom, V shape ; 🧊 빙하//Glacier: 바닥과 옆을 함께 긁음, U자, 바위에 긁힌 자국//scrapes floor and sides, U shape, scratches on rock
: :snow 🧊 ⬇️ → 🌍 ⬆️ ❓
~flow 🧊 얼음이 땅을 누름//Ice pressed land down > 💧 얼음이 녹음//Ice melted > 🌍 맨틀이 천천히 돌아옴//Mantle flows back > ⬆️ 1년에 약 1 cm 솟음//Rises about 1 cm a year
: :land 🏠 🌧️ 😱 ❓
~flow 🌊 옛 바다의 소금이 알갱이를 이음//Sea salt held grains > 💧 민물이 소금을 씻어 냄//Fresh water washed it out > 🌧️ 큰비와 흔들림//Heavy rain, shaking > 🏚️ 틀이 무너져 죽처럼 흐름//Frame collapses, flows
#5
^ :day 🏖️ 〰️ 〰️ ❓ | 사막 바위에 비스듬한 줄무늬가 잔뜩 있어! 누가 그렸어? // Desert rock is full of slanted stripes! Who drew them?
^ :land 💨 → 🏜️ ↘️ | 바람이요! 모래 언덕을 넘은 모래가 뒤쪽으로 흘러내리며 비스듬히 쌓여요. // The wind! Sand blows over a dune and slides down the far side in sloping layers.
^ :land ↘️ ↘️ ↘️ → 🧭 | 그럼 줄무늬 방향으로 옛날 바람 방향을 알겠네! // So the stripes point the way the old wind blew!
^ :land 🔍 🪨 = 📖 ✓ | 정답! 돌은 수억 년 전 날씨를 적은 일기장이에요. // Correct! Rocks are a weather diary hundreds of millions of years old.
$ 1935 | 필리프 율스트룀//Filip Hjulström | 🇸🇪 🌊 ⚪ 📈
: :sea 🏞️ → 🌊 ❓
~flow 🏞️ 강물이 느려짐//River slows > 🪨 자갈: 어귀//Gravel: at the mouth > 🏖️ 모래: 조금 더 멀리//Sand: a bit farther > 🟫 진흙: 깊고 먼 곳 → 삼각주//Mud: deep, far → a delta
: :land 🪨 ⬇️ • ⬆️ ❓
~layers • 고운 알갱이: 느려진 뒤//Fine grains: after it slowed ; ⚪ 중간 알갱이//Medium grains ; 🪨 굵은 알갱이: 빠른 흐름에서 먼저//Coarse grains: first, from fast flow
: :snow 🪨 • 🪨 〰️ ❓
~vs 💧 물과 바람//Water and wind: 크기별로 나뉨//sorted by size ; 🧊 빙하//Glacier: 크고 작은 것이 섞임 ✓, 긁힌 자국 ✓, 빙력토//all sizes mixed ✓, scratches ✓, till
`);
