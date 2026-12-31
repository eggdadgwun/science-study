/* Grade 9 (SNC1W) 심화 카드(DEP)와 중간·기말 심화 문제(DXQ). 형식은 js/apply.js 맨 위에. 실험 숫자는 문제를 위해 만든 값 */
(window.DEP = window.DEP || []).push(String.raw`
@snc1w-b
# 숲은 언제 탄소를 내놓는 곳으로 바뀔까 // When does a forest start releasing carbon?
k 2,4
~gr [기온이 오른 정도 (°C)~warming (°C)] ; [탄소의 양 (t/년)~carbon (t/year)] ; [광합성~photosynthesis]= 0,100 1,104 2,106 3,105 4,102 | [호흡과 분해~respiration and decay]= 0,90 1,95 2,101 3,108 4,116
S 어느 숲이 해마다 광합성으로 흡수하는 탄소와, 나무와 분해자가 호흡으로 내놓는 탄소를 기온에 따라 나타냈어요. // The graph shows the carbon a forest takes in by photosynthesis and gives off through respiration by trees and decomposers, at different amounts of warming.
? 숲이 흡수원에서 배출원으로 바뀌는 때를 찾고, 두 선이 다르게 움직이는 까닭을 설명해 보세요. // Find when the forest changes from a carbon sink to a source, and explain why the two lines behave differently.
- 흡수에서 배출을 뺀 순값을 구한다 // Find the net value, uptake minus release
- 순값의 부호가 바뀌는 곳을 찾는다 // Find where the sign changes
> 0 °C: 100 − 90 = +10 t :: 지금은 해마다 10 t을 저장하는 흡수원이에요. // At present the forest stores 10 t a year, so it is a sink.
> 2 °C: 106 − 101 = +5 t; 3 °C: 105 − 108 = −3 t :: 2 °C와 3 °C 사이에서 두 선이 만나고, 그 뒤로는 내놓는 양이 더 많아요. // The lines cross between 2 °C and 3 °C. Beyond that, more is released than taken in.
> 호흡은 계속 오르고 광합성은 꺾임 || respiration keeps rising, photosynthesis levels off :: 분해자는 따뜻할수록 활발해지지만, 식물은 더우면 물을 아끼려 기공을 닫아 CO₂를 덜 받아들여요. // Decomposers speed up in the warmth, but hot plants close their stomata to save water and take in less CO₂.
^ 4 °C에서는 102 − 116 = −14 t이에요. 순값이 10, 5, −3, −14로 계속 줄어드니 규칙이 맞아요. // At 4 °C, 102 − 116 = −14 t. The net value keeps falling: 10, then 5, −3 and −14.
? 숲이 배출원이 되면 기온에는 어떤 일이 생길까요? // Once the forest becomes a source, what happens to the temperature?
> 더워짐 → 분해 증가 → CO₂ 증가 → 더 더워짐 || warming → more decay → more CO₂ → more warming :: 결과가 원인을 키우는 고리예요. // The result strengthens the cause.
> 사람이 배출을 멈춰도 한동안 이어짐 || it can continue even after we cut emissions :: 그래서 3 °C에 닿기 전에 줄이는 것이 중요해요. // That is why it matters to act before 3 °C.
? 한 회사가 "나무를 심었으니 우리 배출은 0"이라고 해요. 이 자료로 어떤 질문을 할 수 있을까요? // A company says, "We planted trees, so our emissions are zero." What would this graph lead you to ask?
> 앞으로도 흡수원으로 남을까? || will it stay a sink? :: 기온이 오르면 같은 숲의 흡수가 줄어요. // The same forest absorbs less as it warms.
> 산불과 벌목은 셈에 넣었나? || are fires and logging counted? :: 저장한 탄소가 한꺼번에 되돌아갈 수 있어요. // Stored carbon can return all at once.
! 식물은 광합성만 하니 숲은 늘 CO₂를 줄인다고 하기 → 식물과 분해자는 밤낮으로 호흡도 해요 // Plants only photosynthesize, so forests always remove CO₂ → Plants and decomposers also respire, day and night
* 흡수원인지 배출원인지는 광합성과 호흡의 차이가 정해요. // The difference between photosynthesis and respiration decides whether a forest is a sink or a source.
---
: 숲은 이산화 탄소를 빨아들이는 고마운 곳이죠. 그런데 언제까지나 그럴까요? // Forests absorb carbon dioxide for us. But will they always?
$ 100 − 90 = 10 t :: 지금 이 숲은 백을 흡수하고 구십을 내놓아요. 해마다 십 톤이 저장돼요. // Today this forest takes in 100 and gives off 90. It stores 10 tonnes a year.
: 기온이 오르면 흙 속의 분해자가 점점 활발해져요. 내놓는 탄소가 계속 늘어요. // As it warms, decomposers in the soil get busier, so more and more carbon is released.
? 그럼 광합성도 똑같이 늘어날까요? // Does photosynthesis grow just as much?
: 아니에요. 너무 더우면 식물은 물을 아끼려고 기공을 닫아요. 그러면 이산화 탄소도 못 들어와요. // No. When it is too hot, plants close their stomata to save water. Then carbon dioxide cannot get in either.
$ 105 − 108 = −3 t :: 삼 도 오르면 내놓는 양이 더 많아져요. 숲이 배출원으로 바뀐 거예요. // With 3 degrees of warming, more is released than absorbed. The forest has become a source.
: 정리할게요. 들어오는 것과 나가는 것을 함께 보고, 그 차이가 어떻게 바뀌는지 살펴보세요. // To sum up, look at both what comes in and what goes out, and watch how the difference changes.
# 살충제가 물수리에게 모이는 까닭 // Why a pesticide builds up in ospreys
k 1,3
~tab [영양 단계~Trophic level] | [1년에 쓰는 먹이~Food eaten in a year] | [살충제 농도~Pesticide concentration] ; 🌿 [물풀~Water plants] | - | 0.04 ppm ; 🐟 [작은 물고기~Small fish] | 10 kg | 0.4 ppm ; 🐠 [큰 물고기~Large fish] | 10 kg | 4 ppm ; 🦅 [물수리~Osprey] | 10 kg | ?
S 어느 호수의 살충제는 잘 분해되지 않고 몸의 지방에 남아요. 물고기와 새는 몸무게 1 kg을 유지하고 키우는 데 1년에 먹이 10 kg쯤을 먹는다고 단순하게 봐요. 숨 쉬는 데 쓴 먹이는 사라지지만 살충제는 몸에 남아요. // A pesticide in a lake hardly breaks down and stays in body fat. For simplicity, say that each kilogram of fish or bird eats about 10 kg of food in a year. Food used for respiration is gone, but the pesticide stays.
? 물수리의 농도를 예측하고, 에너지는 위로 갈수록 줄어드는데 살충제는 왜 늘어나는지 설명해 보세요. // Predict the concentration in the osprey. Why does the pesticide increase up the chain while energy decreases?
- 한 단계마다 몇 배가 되는지 찾는다 // Find the factor from one level to the next
- 에너지와 살충제가 몸에서 겪는 일을 견준다 // Compare what happens to energy and to pesticide inside a body
> 0.04 → 0.4 → 4 :: 한 단계마다 10배가 돼요. 먹이 10 kg의 살충제가 몸 1 kg에 모이기 때문이에요. // Each step is a factor of 10, because the pesticide from 10 kg of food collects in 1 kg of body.
> 4 × 10 = 40 ppm :: 물수리는 물풀의 1000배예요. // The osprey has 1000 times the level in the plants.
> 에너지: 10%만 남음, 살충제: 거의 모두 남음 || energy: 10% stays; pesticide: nearly all stays :: 먹이의 에너지는 호흡으로 열이 되어 나가지만, 살충제는 나가지 못해요. // Food energy leaves as heat through respiration, but the pesticide cannot leave.
^ 40 ÷ 0.04 = 1000이고, 세 단계니 10 × 10 × 10 = 1000이에요. // 40 ÷ 0.04 = 1000, and three steps give 10 × 10 × 10 = 1000.
? 물속의 살충제는 너무 적어서 "검출되지 않음"이었어요. 안전하다고 해도 될까요? // The pesticide in the water itself was "not detected." Does that make it safe?
> 물수리에서는 크게 불어남 || it is greatly magnified in ospreys :: 물에서 못 찾아도 꼭대기에서는 해로울 수 있어요. // It may be too little to find in water, yet harmful at the top.
> 물수리의 알을 검사 || test osprey eggs :: 꼭대기 생물은 호수 전체를 오래 모아 보여 주는 지표예요. // Top consumers act as indicators that add up the whole lake over time.
? 사람이 이 호수에서 물고기를 먹는다면 작은 물고기와 큰 물고기 가운데 무엇이 나을까요? // If people eat fish from this lake, are small or large fish the better choice?
> 작은 물고기: 0.4 ppm, 큰 물고기: 4 ppm || small: 0.4 ppm, large: 4 ppm :: 같은 양을 먹으면 10분의 1만 들어와요. // The same meal brings in only one tenth as much.
> 에너지도 덜 버림 || less energy wasted too :: 먹이 사슬의 아래쪽을 먹으면 같은 호수로 더 많은 사람을 먹일 수 있어요. // Eating lower on the chain also lets the same lake feed more people.
! 에너지처럼 살충제도 위로 갈수록 10%로 줄어든다고 하기 → 분해되지 않는 물질은 단계마다 진해져요 // Pesticide falls to 10% at each level, like energy → Substances that do not break down get more concentrated at each level
* 에너지는 단계마다 새어 나가고, 분해되지 않는 물질은 단계마다 쌓여요. // Energy leaks away at each level, while substances that do not break down build up.
---
: 호수의 물은 깨끗해 보여요. 그런데 물고기를 먹는 물수리의 알이 자꾸 깨졌어요. // The lake looked clean. But the eggs of the ospreys that ate its fish kept breaking.
$ 0.04 → 0.4 → 4 :: 살충제의 농도를 재 보니 먹이 사슬을 한 칸 오를 때마다 열 배가 됐어요. // Tests showed that the pesticide became ten times stronger with each step up the food chain.
? 에너지는 위로 갈수록 줄어드는데 살충제는 왜 늘어날까요? // Energy shrinks on the way up. So why does the pesticide grow?
: 먹이의 에너지는 숨 쉬고 움직이는 데 쓰여 열로 나가요. 하지만 살충제는 몸 밖으로 나가지 못해요. // Food energy is used for moving and breathing, and leaves as heat. But the pesticide cannot leave the body.
$ 4 × 10 = 40 :: 먹이 십 킬로그램에 있던 것이 몸 일 킬로그램에 모이니, 물수리는 사십이 돼요. // What was spread over 10 kilograms of food ends up in 1 kilogram of body. So the osprey reaches 40.
: 그래서 물에서는 찾기도 어려운 양이 꼭대기에서는 해로운 양이 돼요. // That is how an amount too small to find in the water becomes harmful at the top.
: 정리할게요. 무엇이 새어 나가고 무엇이 남는지 물으면, 먹이 사슬 문제가 풀려요. // To sum up, ask what leaks away and what stays, and food chain problems become clear.
@snc1w-c
# 이온은 왜 네온을 닮으려고 할까 // Why do so many ions look like neon?
k 2,3,4
~tab [입자~Particle] | [양성자~Protons] | [전자~Electrons] | [중성자~Neutrons] ; A | 8 | 10 | 8 ; B | 10 | 10 | 10 ; C | 11 | 10 | 12 ; D | 12 | 10 | 12
S 네 입자의 자료예요. 네 입자는 모두 전자가 10개로 똑같아요. // The table describes four particles. All four have the same number of electrons, 10.
? 저마다 어떤 원소인지, 전하는 얼마인지 알아내고, 왜 전자 배치가 같아졌는지 설명해 보세요. // Identify each element and its charge, and explain why they ended up with the same electron arrangement.
- 원소의 이름은 양성자 수로만 정한다 // Use only the number of protons to name the element
- 전하 = 양성자 수 − 전자 수 // Charge = protons − electrons
> A: 8 − 10 = −2 → O²⁻ :: 산소 원자는 2, 6 배치라 전자 두 개를 얻으면 바깥 껍질이 차요. // An oxygen atom is 2, 6. Gaining two electrons fills its outer shell.
> B: 10 − 10 = 0 → Ne :: 네온은 처음부터 2, 8로 꽉 차서 반응하지 않아요. // Neon is 2, 8 from the start, so it does not react.
> C: 11 − 10 = +1 → Na⁺, D: 12 − 10 = +2 → Mg²⁺ :: 바깥 전자를 1개, 2개 잃으면 안쪽의 꽉 찬 껍질이 바깥이 돼요. // Losing one or two outer electrons leaves a full inner shell on the outside.
^ 넷 모두 2, 8 배치예요. 질량수는 16, 20, 23, 24로 원자량표의 산소, 네온, 나트륨, 마그네슘과 맞아요. // All four are 2, 8. Their mass numbers, 16, 20, 23 and 24, match oxygen, neon, sodium and magnesium.
? 넷 가운데 가장 작은 입자는 무엇일까요? // Which of the four is the smallest?
> 전자 10개를 양성자 12개가 당김 → Mg²⁺ || 12 protons pull on 10 electrons → Mg²⁺ :: 전자 수가 같으면 양성자가 많을수록 세게 당겨 작아져요. // With equal electrons, more protons pull harder and make the particle smaller.
> 가장 큰 것은 O²⁻ || the largest is O²⁻ :: 양성자 8개가 전자 10개를 붙들어야 해요. // Only 8 protons hold 10 electrons.
? C와 A가 만나면 어떤 비율로 모일까요? // In what ratio would C and A combine?
> 2 × (+1) + (−2) = 0 :: 전하의 합이 0이 되려면 Na⁺ 두 개에 O²⁻ 하나가 필요해요. // The charges must add to zero, so two Na⁺ go with one O²⁻.
> Na₂O :: 주기율표의 자리만 알아도 화학식을 예측할 수 있어요. // The positions in the periodic table are enough to predict the formula.
! 전자 수가 같으니 모두 네온이라고 하기 → 원소를 정하는 것은 양성자 수예요 // Same number of electrons, so all are neon → The number of protons decides the element
* 원자는 전자를 주고받아 꽉 찬 껍질을 이루지만, 양성자 수는 그대로예요. // Atoms gain or lose electrons to get full shells, but the number of protons never changes.
---
: 넷이 똑같은 옷을 입고 있어요. 전자가 모두 열 개예요. 그럼 다 같은 원소일까요? // Four particles are dressed alike, each with 10 electrons. Are they all the same element?
: 이름표는 전자가 아니라 양성자예요. 양성자 수가 팔, 십, 십일, 십이로 모두 달라요. // The name tag is the protons, not the electrons. They have 8, 10, 11 and 12 protons, all different.
$ 11 − 10 = +1 :: 셋째는 나트륨이에요. 전자를 하나 잃어 플러스 일이 됐어요. // The third is sodium. It lost one electron, so its charge is plus 1.
? 나트륨은 왜 굳이 전자를 버렸을까요? // Why would sodium give an electron away?
: 바깥 껍질에 하나만 있었거든요. 그것을 버리면 안쪽의 꽉 찬 껍질이 드러나 안정돼요. // It had just one in its outer shell. Without it, the full shell below becomes the outside, which is stable.
: 산소는 반대로 두 개를 얻어 채워요. 네온은 처음부터 꽉 차 있어서 아무것도 하지 않아요. // Oxygen does the opposite and gains two. Neon is full from the start, so it does nothing.
: 정리할게요. 원소는 양성자로 알아보고, 반응은 바깥 전자로 예측하세요. // To sum up, identify an element by its protons, and predict its reactions from its outer electrons.
# 이름 모를 금속 조각의 정체 // Identify the mystery metals
k 4,5
~tab [금속~Metal] | [질량 (g)~Mass (g)] | [부피 (cm³)~Volume (cm³)] | [자석~Magnet] | [염산에 넣으면~In acid] ; A | 54.0 | 20.0 | [안 붙음~no] | [기포~bubbles] ; B | 157.2 | 20.0 | [붙음~yes] | [기포~bubbles] ; C | 179.2 | 20.0 | [안 붙음~no] | [변화 없음~no change]
S 은빛이나 붉은빛의 금속 조각 셋이 있어요. 참고 자료의 밀도는 알루미늄 2.70, 아연 7.14, 철 7.87, 구리 8.96 g/cm³예요. // You have three pieces of metal. Reference densities are aluminum 2.70, zinc 7.14, iron 7.87 and copper 8.96 g/cm³.
? 세 금속의 정체를 밝히고, 저마다 물리적 성질과 화학적 성질의 증거를 하나씩 대 보세요. // Identify all three metals, giving one physical and one chemical piece of evidence for each.
- 밀도를 구해 참고 자료와 견준다 // Find each density and compare with the references
- 다른 성질로 한 번 더 확인한다 // Confirm with a second property
> A: 54.0 ÷ 20.0 = 2.70 g/cm³ → 알루미늄 || A: 54.0 ÷ 20.0 = 2.70 g/cm³ → aluminum :: 자석에 붙지 않고 산과 반응해 기포를 내는 것도 맞아요. // It also ignores a magnet and bubbles in acid, as aluminum does.
> B: 157.2 ÷ 20.0 = 7.86 g/cm³ → 철 || B: 157.2 ÷ 20.0 = 7.86 g/cm³ → iron :: 아연의 7.14와 차이가 있고, 자석에 붙는 것이 결정적이에요. // This differs from zinc at 7.14, and attraction to a magnet settles it.
> C: 179.2 ÷ 20.0 = 8.96 g/cm³ → 구리 || C: 179.2 ÷ 20.0 = 8.96 g/cm³ → copper :: 묽은 염산과 반응하지 않는 화학적 성질도 구리와 맞아요. // Not reacting with dilute hydrochloric acid is a chemical property that also fits copper.
^ B의 7.86과 참고값 7.87은 0.1%쯤 달라요. 재는 오차로 볼 수 있어요. // The value 7.86 differs from 7.87 by about 0.1%, which is within measuring error.
? 조각 안에 작은 공기 구멍이 있었다면 밀도는 어떻게 나왔을까요? // If a piece had a hidden air pocket, how would the density come out?
> 부피는 크게, 질량은 그대로 → 밀도가 작게 || volume too large, mass the same → density too low :: 물에 담가 잰 부피에 빈 곳까지 들어가요. // The volume measured in water includes the hollow.
> 성질 하나로 정하지 않기 || never rely on one property :: 그래서 자석이나 산으로 다시 확인해요. // That is why we confirm with a magnet or acid.
? 자전거 틀을 만들려고 해요. A와 B 가운데 무엇을 고르고, 무엇을 더 알아야 할까요? // You are making a bicycle frame. Would you pick A or B, and what else must you know?
> 같은 부피면 A의 질량이 2.70 ÷ 7.86 ≈ 34% || for equal volume, A has 2.70 ÷ 7.86 ≈ 34% of the mass :: 알루미늄은 가볍고 겉의 산화막 덕에 녹이 번지지 않아요. // Aluminum is light, and its oxide layer keeps corrosion from spreading.
> 튼튼함, 값도 알아야 함 || strength and cost too :: 약하면 더 두껍게 만들어야 하니 34%만큼 가벼워지지는 않아요. // A weaker metal needs thicker tubes, so the real saving is smaller.
! 색이나 무게만 보고 금속을 정하기 → 크기와 상관없는 밀도와 다른 성질을 함께 써요 // Judge a metal by its colour or weight → Use density, which does not depend on size, together with other properties
* 물질의 정체는 서로 다른 성질 둘 이상이 가리키는 곳에 있어요. // Identify a substance by where two or more different properties agree.
---
: 이름표가 없는 금속 세 조각이 있어요. 과학 수사를 시작해 볼까요? // Three pieces of metal have no labels. Let's start our investigation.
$ 54.0 ÷ 20.0 = 2.70 g/cm³ :: 첫째 금속의 밀도는 이 점 칠이에요. 알루미늄과 딱 맞아요. // The first metal has a density of 2.7, an exact match for aluminum.
$ 157.2 ÷ 20.0 = 7.86 g/cm³ :: 둘째는 철에 가까워요. 그런데 아연도 비슷하게 무거운 금속이죠. // The second is close to iron. But zinc is a fairly heavy metal too.
? 철인지 아연인지 어떻게 확실히 가를까요? // How can you be sure it is iron and not zinc?
: 자석이에요! 철은 붙고 아연은 붙지 않아요. 성질을 하나 더 보면 자신 있게 말할 수 있어요. // Use a magnet! Iron sticks and zinc does not. A second property makes you confident.
: 셋째는 구리의 밀도와 맞고, 염산에 넣어도 가만히 있어요. 화학적 성질도 구리와 같아요. // The third matches the density of copper and does nothing in the acid. Its chemical property fits too.
: 정리할게요. 밀도로 후보를 좁히고, 다른 성질로 확인하세요. // To sum up, narrow the choices with density, then confirm with another property.
@snc1w-d
# 전구 하나를 더 이으면 누가 어두워질까 // Add a bulb: which one gets dimmer?
k 2,3,4
~tab [회로~Circuit] | [이은 방법 (전구마다 6 Ω)~Connection (each bulb 6 Ω)] | [전지~Battery] ; P | [전구 1개~one bulb] | 12 V ; Q | [2개 직렬~two in series] | 12 V ; R | [2개 병렬~two in parallel] | 12 V
S 저항이 6 Ω인 똑같은 전구와 12 V 전지로 회로 셋을 만들었어요. 전구의 밝기는 전구 하나가 쓰는 전력으로 정해져요. // Three circuits use identical 6 Ω bulbs and a 12 V battery. The brightness of a bulb depends on the power it uses.
? 전구 하나의 밝기를 회로끼리 견주고, 전지가 가장 빨리 닳는 회로를 찾아보세요. // Compare the brightness of one bulb in each circuit, and find which circuit drains the battery fastest.
- 전구 하나의 전압과 전류를 먼저 구한다 // First find the voltage and current for one bulb
- P = VI로 전력을 구하고, 전지는 전체 전류로 따진다 // Use P = VI for brightness and the total current for the battery
> P: I = 12 ÷ 6 = 2 A, P = 12 × 2 = 24 W :: 비교의 기준이에요. // This is the reference.
> Q: I = 12 ÷ (6 + 6) = 1 A, 6 V × 1 A = 6 W :: 전압도 반, 전류도 반이니 밝기를 정하는 전력은 4분의 1이에요. // Voltage and current are both halved, so the power is one quarter.
> R: 12 V × 2 A = 24 W :: 병렬에서는 전구마다 12 V를 온전히 받아 P와 똑같이 밝아요. // In parallel each bulb gets the full 12 V, so it is as bright as in P.
> 전체 전류: 2 A, 1 A, 4 A → R이 가장 빨리 닳음 || total current: 2 A, 1 A, 4 A → R drains fastest :: 두 갈래로 저마다 2 A가 흘러 합치면 4 A예요. // Each branch carries 2 A, which adds to 4 A.
^ 전지가 주는 전력은 R에서 12 × 4 = 48 W이고, 전구 둘이 24 W씩 쓰니 맞아요. // The battery gives 12 × 4 = 48 W in R, equal to two bulbs at 24 W.
? Q에서 전구 하나를 빼면, 또 R에서 하나를 빼면 남은 전구는 어떻게 될까요? // What happens to the other bulb if one is removed from Q? From R?
> Q: 회로가 끊겨 꺼짐 || Q: circuit breaks, goes out :: 길이 하나뿐이에요. // There is only one path.
> R: 그대로 24 W || R: stays at 24 W :: 제 갈래의 전압이 바뀌지 않아요. 집 배선이 병렬인 까닭이에요. // The voltage across its branch does not change. That is why homes are wired in parallel.
? R에 똑같은 전구를 계속 더 이으면 왜 위험해질까요? // Why does it become dangerous to keep adding bulbs in parallel?
> 5개면 2 × 5 = 10 A || 5 bulbs: 2 × 5 = 10 A :: 갈래가 늘수록 전체 저항은 줄고 전체 전류는 늘어요. // More branches lower the total resistance and raise the total current.
> 전선이 뜨거워짐 → 차단기 필요 || wires heat up → need a breaker :: 멀티탭에 많이 꽂으면 안 되는 까닭과 같아요. // This is why you should not overload a power bar.
! 전구가 많을수록 전체 저항이 크다고 하기 → 직렬은 커지지만 병렬은 길이 늘어 작아져요 // More bulbs always mean more resistance → Series raises it, but parallel adds paths and lowers it
* 직렬은 전압을 나누고, 병렬은 전류를 더해요. // Series circuits share voltage. Parallel circuits add currents.
---
: 똑같은 전구 두 개를 이었는데, 한쪽은 어둡고 한쪽은 밝아요. 어떻게 된 걸까요? // Two identical bulbs are connected. One way they are dim, the other way they are bright. Why?
$ 12 ÷ 12 = 1 A :: 직렬로 이으면 저항이 두 배가 되어 전류가 반으로 줄어요. // In series the resistance doubles, so the current is cut in half.
$ 6 V × 1 A = 6 W :: 전압도 둘이 나누어 가지니 전력은 사분의 일로 뚝 떨어져요. // They share the voltage too, so the power drops to one quarter.
? 그럼 병렬로 이은 전구는 얼마나 밝을까요? // How bright are the bulbs in parallel, then?
$ 12 V × 2 A = 24 W :: 혼자 있을 때와 똑같아요. 저마다 십이 볼트를 다 받거든요. // Just as bright as one bulb alone, because each gets the full 12 volts.
: 대신 전지는 사 암페어를 내보내야 해서 훨씬 빨리 닳아요. 밝기는 공짜가 아니에요. // But the battery must supply 4 amperes, so it runs down much faster. Brightness is not free.
: 정리할게요. 직렬에서는 전압이 나뉘고 병렬에서는 전류가 더해진다는 것을 기억하세요. // To sum up, remember that voltage divides in series and currents add in parallel.
# 전기 주전자와 가스레인지, 무엇이 나을까 // Electric kettle or gas stove?
k 4,5
~tab # | [전기 주전자~Electric kettle] | [가스레인지~Gas stove] ; [넣은 에너지~Energy in] | [1500 W로 4.0분~1500 W for 4.0 min] | 900 kJ ; [물이 얻은 에너지~Energy to water] | 315 kJ | 315 kJ ; [가격~Price] | $0.15/kWh | $0.05/kWh
S 물 1 L를 20 °C에서 95 °C까지 데우려면 약 315 kJ이 필요해요. 1 kWh는 3600 kJ이에요. // Heating 1 L of water from 20 °C to 95 °C takes about 315 kJ. One kWh is 3600 kJ.
? 두 방법의 효율과 한 번 끓이는 값을 구해 견주어 보세요. // Compare the efficiency and the cost per boil of the two methods.
- 넣은 에너지를 같은 단위(kJ)로 바꾼다 // Convert both inputs to kJ
- 효율은 kJ로, 값은 kWh로 구한다 // Use kJ for efficiency and kWh for cost
> 주전자: 1.5 kW × 240 s = 360 kJ || kettle: 1.5 kW × 240 s = 360 kJ :: 1 kW는 1초에 1 kJ이에요. 4분은 240초예요. // 1 kW is 1 kJ each second, and 4 minutes is 240 s.
> 315 ÷ 360 = 87.5%, 315 ÷ 900 = 35% :: 주전자는 열선이 물속에 있고, 불꽃의 열은 옆으로 많이 새어요. // The kettle's element sits in the water, while much of the flame's heat escapes around the pot.
> 360 ÷ 3600 = 0.10 kWh → 0.10 × 15 = 1.5센트 || 360 ÷ 3600 = 0.10 kWh → 0.10 × 15 = 1.5 cents :: 가스는 900 ÷ 3600 = 0.25 kWh라 0.25 × 5 = 1.25센트예요. // Gas uses 900 ÷ 3600 = 0.25 kWh, so 0.25 × 5 = 1.25 cents.
> 효율은 주전자, 값은 가스가 조금 유리 || kettle wins on efficiency, gas slightly on cost :: 효율이 좋다고 언제나 싼 것은 아니에요. 에너지의 값이 다르기 때문이에요. // More efficient is not always cheaper, because the two kinds of energy have different prices.
^ 가스는 에너지를 900 ÷ 360 = 2.5배 쓰지만 값이 3분의 1이니, 2.5 ÷ 3 ≈ 0.83배로 조금 싸요. 1.25 ÷ 1.5도 0.83이에요. // Gas uses 900 ÷ 360 = 2.5 times the energy at one third the price, so it costs 2.5 ÷ 3 ≈ 0.83 as much, and 1.25 ÷ 1.5 is also 0.83.
? 한 잔(0.25 L)만 마시는데 늘 1 L를 끓인다면 하루에 얼마나 버릴까요? 하루 네 번 끓여요. // You drink one 0.25 L cup but always boil 1 L, four times a day. How much energy is wasted daily?
> 한 번에 360 × 0.75 = 270 kJ || each time 360 × 0.75 = 270 kJ :: 4분의 3은 끓였다가 식혀 버려요. // Three quarters is heated and then left to cool.
> 270 × 4 = 1080 kJ = 0.30 kWh :: 기계를 바꾸지 않고 습관만으로 아낄 수 있는 양이에요. // You can save this by changing a habit, without buying anything.
? 기후까지 생각하면 온타리오에서는 무엇이 나을까요? // Considering the climate, which is better in Ontario?
> 온타리오 전기는 대부분 원자력과 수력 || Ontario power is mostly nuclear and hydro :: 같은 물을 끓일 때 나오는 CO₂가 가스보다 훨씬 적어요. // Boiling the same water releases far less CO₂ than gas.
> 석탄 발전이 많은 곳이면 다시 계산 || recalculate where power comes from coal :: 답은 전기를 만드는 방법에 따라 달라져요. // The answer depends on how electricity is made.
! 전력(W)이 크면 에너지를 많이 쓴다고 하기 → 쓴 시간까지 곱해야 에너지예요 // A higher wattage always uses more energy → Energy is power multiplied by time
* 효율, 값, 배출은 서로 다른 질문이니 따로 계산해요. // Efficiency, cost and emissions are different questions, so work out each one.
---
: 물을 끓일 때 전기 주전자와 가스레인지 가운데 무엇이 나을까요? 답은 무엇을 묻느냐에 달려 있어요. // To boil water, is a kettle or a gas stove better? It depends on what you ask.
$ 1.5 kW × 240 s = 360 kJ :: 주전자가 쓴 에너지예요. 킬로와트에 초를 곱하면 킬로줄이 돼요. // This is the energy the kettle uses. Kilowatts times seconds give kilojoules.
$ 315 ÷ 360 = 87.5% :: 거의 구십 퍼센트가 물로 갔어요. 가스는 삼십오 퍼센트뿐이에요. // Nearly 90 percent goes into the water. For gas it is only 35 percent.
? 그럼 값도 당연히 주전자가 쌀까요? // So is the kettle cheaper as well?
: 그렇지 않아요. 가스는 많이 버리지만 값이 삼분의 일이라, 한 번 끓이는 돈은 가스가 조금 적어요. // Not here. Gas wastes a lot, but it costs one third as much, so each boil is slightly cheaper.
: 기후를 생각하면 다시 달라져요. 온타리오의 전기는 이산화 탄소를 적게 내며 만들어요. // Think about climate, and it changes again. Ontario makes its electricity with little carbon dioxide.
: 정리할게요. 효율과 값과 배출을 섞지 말고 하나씩 계산한 다음에 고르세요. // To sum up, work out efficiency, cost and emissions one at a time, and then choose.
@snc1w-e
# 달이 두 배 멀리 있다면 // What if the Moon were twice as far away?
k 1,2
~tab # | [태양~Sun] | [달~Moon] ; [지름~Diameter] | 1 390 000 km | 3474 km ; [지구에서 거리~Distance from Earth] | 150 000 000 km | 384 000 km ; [지름 ÷ 거리~Diameter ÷ distance] | ? | ?
S 개기 일식 때 달은 태양을 거의 꼭 맞게 가려요. 하늘에서 보이는 크기는 지름을 거리로 나눈 값으로 견줄 수 있어요. // In a total solar eclipse the Moon covers the Sun almost exactly. How large something looks in the sky can be compared using its diameter divided by its distance.
? 두 천체의 보이는 크기를 견주고, 달이 두 배 멀리 있다면 일식이 어떻게 달라질지 예측해 보세요. // Compare the apparent sizes, and predict how eclipses would change if the Moon were twice as far away.
- 지름 ÷ 거리를 저마다 구한다 // Find diameter ÷ distance for each
- 거리만 두 배로 바꾸어 다시 구한다 // Double only the distance and repeat
> 태양: 1.39 × 10^6 ÷ (1.50 × 10^8) = 0.0093 || Sun: 1.39 × 10^6 ÷ (1.50 × 10^8) = 0.0093 :: 태양은 아주 크지만 아주 멀어요. // The Sun is huge but very far away.
> 달: 3474 ÷ 384 000 = 0.0090 || Moon: 3474 ÷ 384 000 = 0.0090 :: 달은 작지만 가까워서 거의 같은 크기로 보여요. 우연의 일치예요. // The Moon is small but close, so it looks nearly the same size. This is a coincidence.
> 두 배 거리: 3474 ÷ 768 000 = 0.0045 || twice as far: 3474 ÷ 768 000 = 0.0045 :: 보이는 지름이 절반이라 태양을 다 가릴 수 없어요. 가장자리가 남는 금환 일식만 생겨요. // It would look half as wide and could not cover the Sun. Only ring-shaped, annular eclipses would occur.
^ 지금도 달이 조금 멀리 있는 때에는 0.0090보다 작아져 금환 일식이 생겨요. 예측과 맞아요. // Even now, when the Moon is at its farthest, it looks a little smaller and we get annular eclipses, which agrees.
? 달이 두 배 멀어지면 월식과 달의 위상은 어떻게 될까요? // What would happen to lunar eclipses and to the phases of the Moon?
> 위상: 그대로 생김 || phases: still happen :: 위상은 햇빛을 받는 절반을 어느 쪽에서 보느냐의 문제라 거리와 상관없어요. // Phases depend on how we see the sunlit half, not on distance.
> 월식: 더 드물어짐 || lunar eclipses: rarer :: 지구의 그림자는 멀수록 가늘어지니 달이 스치고 지나가기 쉬워요. // Earth's shadow narrows with distance, so the Moon would miss it more often.
? 달은 한 달에 한 번 태양 쪽으로 오는데, 일식은 왜 달마다 일어나지 않을까요? // Why is there not a solar eclipse at every new moon?
> 달의 길이 약 5° 기울어짐 || the Moon's orbit is tilted about 5° :: 달이 태양 쪽에 와도 대부분 태양의 조금 위나 아래로 지나가요. // At most new moons it passes a little above or below the Sun.
> 두 길이 만나는 곳에서만 일식 || eclipses only where the paths cross :: 지구, 달, 태양이 한 줄에 서야 하기 때문이에요. // Earth, Moon and Sun must be exactly in line.
! 달과 태양이 같은 크기라서 꼭 맞는다고 하기 → 태양이 400배 크지만 약 390배 멀어서 비슷하게 보여요 // The Moon and Sun are the same size → The Sun is 400 times wider but about 390 times farther
* 보이는 크기는 진짜 크기와 거리의 비로 정해져요. // Apparent size depends on the ratio of true size to distance.
---
: 개기 일식 때 달은 태양을 꼭 맞는 뚜껑처럼 덮어요. 어떻게 이런 일이 있을까요? // In a total eclipse, the Moon fits over the Sun like a lid. How can that be?
$ 3474 ÷ 384 000 = 0.0090 :: 달의 지름을 거리로 나누면 영 점 영영구예요. // The Moon's diameter divided by its distance is about 0.009.
: 태양도 똑같이 나누면 거의 같은 값이 나와요. 사백 배쯤 크지만 그만큼 멀리 있거든요. // Do the same for the Sun and you get almost the same value. It is about 400 times wider, but almost that much farther away.
? 달이 두 배 멀리 있다면 어떻게 보일까요? // What would we see if the Moon were twice as far away?
$ 0.0045 :: 반쪽 크기로 보여서 태양을 다 덮지 못해요. 둘레가 반지처럼 빛나는 일식만 남죠. // It would look half as wide and could not cover the Sun. We would only see a bright ring.
: 하지만 달의 모양이 바뀌는 위상은 그대로예요. 햇빛을 받는 쪽을 보는 방향의 문제니까요. // But the phases would stay the same, because they depend on the direction from which we see the sunlit side.
: 정리할게요. 크게 보인다고 큰 것이 아니에요. 크기와 거리를 함께 따지세요. // To sum up, looking big does not mean being big. Always consider size and distance together.
# 별빛은 옛날 편지 // Starlight is an old letter
k 3,4
~tab [별~Star] | [거리 (광년)~Distance (ly)] | [색~Colour] | [태양과 견준 질량~Mass vs Sun] | [예상 수명~Expected lifetime] ; A | 8 | [흰색~white] | 2 | 1 × 10^9 [년~years] ; B | 550 | [붉은색~red] | 17 | 9 × 10^6 [년~years] ; C | 4 | [붉은색~red] | 0.12 | 4 × 10^12 [년~years]
S 우주의 나이는 약 138억 년(1.38 × 10^10년)이에요. 별 B는 이미 부풀어 오른 붉은 초거성이고, C는 작은 붉은 왜성이에요. // The universe is about 13.8 billion years old, or 1.38 × 10^10 years. Star B is already a swollen red supergiant, and C is a small red dwarf.
? 지금 밤하늘에 보이는 별 B는 정말 지금도 있을까요? 거리와 수명을 써서 따져 보세요. // You see star B in tonight's sky. Does it still exist? Use distance and lifetime to decide.
- 광년을 "빛이 오는 데 걸린 햇수"로 읽는다 // Read light years as "years the light took to arrive"
- 그 시간을 별의 남은 삶과 견준다 // Compare that time with the life the star has left
> 550광년 → 550년 전의 모습 || 550 ly → seen as it was 550 years ago :: 오늘 눈에 들어온 빛은 550년 전에 떠났어요. // The light reaching you tonight left 550 years ago.
> 550 ÷ (9 × 10^6) ≈ 0.00006 :: 550년은 수명의 만분의 1도 안 되니, 아직 있을 가능성이 아주 커요. // This is less than one ten-thousandth of its life, so it is very probably still there.
> 하지만 이미 초거성 → 확실하지 않음 || but it is already a supergiant → not certain :: 삶의 마지막 단계라, 그 사이에 초신성으로 터졌더라도 우리는 아직 알 수 없어요. // It is in its last stage. If it has already exploded, we could not know yet.
^ 별 C는 4광년이라 4년 전의 모습이고, 수명은 우주 나이의 약 300배예요. 지금 있다고 자신 있게 말할 수 있어요. // Star C is seen as it was 4 years ago, and its lifetime is about 300 times the age of the universe, so we can be confident it still exists.
? B와 C는 둘 다 붉은 별이에요. 색이 같으면 무엇이 같고, 무엇이 다를까요? // B and C are both red. What does the shared colour tell us, and what does it not?
> 겉 온도가 비슷하게 낮음 || similar, low surface temperature :: 색은 온도를 알려 줘요. // Colour shows temperature.
> 크기, 밝기, 삶의 단계는 다름 || size, brightness and stage differ :: B는 늙은 거인이고 C는 천천히 타는 작은 별이에요. // B is an aging giant, and C is a small star burning slowly.
? 지금까지 태어난 붉은 왜성 가운데 수명을 다해 죽은 별은 몇 개나 될까요? // How many red dwarfs like C have died of old age so far?
> 4 × 10^12 > 1.38 × 10^10 → 하나도 없음 || 4 × 10^12 > 1.38 × 10^10 → none :: 수명이 우주의 나이보다 길어요. // Their lifetime is longer than the age of the universe.
> 무거울수록 수명이 짧음 || heavier stars live shorter lives :: 연료가 많아도 훨씬 빨리 태우기 때문이에요. // They have more fuel but burn it far faster.
! 광년을 시간의 단위로 쓰기 → 빛이 1년 동안 가는 거리예요 // A light year is a unit of time → It is the distance light travels in a year
* 멀리 볼수록 옛날을 보는 것이고, 무거운 별일수록 짧게 살아요. // The farther we look, the further back we see, and the heavier a star, the shorter its life.
---
: 밤하늘의 붉은 별을 보고 있어요. 그런데 그 별이 지금도 정말 거기에 있을까요? // You are looking at a red star in the night sky. But is it really still there?
$ 550광년 → 550년 전 || 550 ly → 550 years ago :: 오늘 도착한 빛은 오백오십 년 전에 떠난 빛이에요. 오래된 편지인 셈이죠. // Tonight's light left 550 years ago. It is like reading an old letter.
? 그 사이에 별이 사라졌을 수도 있을까요? // Could the star have disappeared since then?
$ 550 ÷ (9 × 10^6) ≈ 0.00006 :: 별의 수명에 견주면 오백오십 년은 눈 깜짝할 사이예요. 아마 아직 있을 거예요. // Compared with the life of a star, 550 years is the blink of an eye. It is probably still there.
: 하지만 이 별은 마지막 단계인 초거성이에요. 이미 터졌다고 해도 우리는 그 소식을 아직 못 받았을 거예요. // But this star is a supergiant, in its final stage. If it has already exploded, the news has not reached us yet.
: 작은 붉은 별은 달라요. 연료를 아껴 태워서 우주의 나이보다 훨씬 오래 살아요. // Small red stars are different. They burn their fuel so slowly that they outlive the present age of the universe.
: 정리할게요. 거리는 언제의 모습인지를, 질량은 얼마나 사는지를 알려 줘요. // To sum up, distance tells you when, and mass tells you how long a star will live.
`);
(window.DXQ = window.DXQ || []).push(String.raw`
@snc1w-b
T2,3 밀폐된 병 세 개에 같은 물풀과 물달팽이를 넣고 12시간 뒤 CO₂의 변화를 쟀어요. 표의 숫자로 물풀의 광합성이 흡수한 CO₂의 양을 구하고, 어떤 병의 값을 써야 하는지 설명하세요. // Three sealed jars were tested for 12 hours. Use the numbers to find how much CO₂ the plants took in by photosynthesis, and explain which jars you must use.
~tab [병~Jar] | [든 것~Contents] | [빛~Light] | [CO₂ 변화 (mg)~CO₂ change (mg)] ; 1 | [물풀 + 달팽이~plants + snails] | [밝음~light] | −14 ; 2 | [물풀 + 달팽이~plants + snails] | [어두움~dark] | +10 ; 3 | [달팽이만~snails only] | [밝음~light] | +6
+ 어두운 병 2는 호흡만 나타낸다고 말한다 // States that jar 2 shows respiration only
+ 광합성이 흡수한 양 24 mg을 구한다 // Finds that photosynthesis took in 24 mg
+ 물풀의 호흡이 4 mg임을 구한다 // Finds that the plants' own respiration was 4 mg
+ 밝을 때도 호흡이 이어진다고 설명한다 // Explains that respiration continues in the light
= 병 2는 어두워서 광합성이 없으니, +10 mg은 물풀과 달팽이의 호흡만 나타낸다. 병 1에서는 호흡으로 10 mg이 똑같이 나오는데도 14 mg이 줄었으므로, 광합성이 흡수한 양은 14 + 10 = 24 mg이다. 병 3에서 달팽이의 호흡은 6 mg이니 물풀의 호흡은 10 − 6 = 4 mg이다. 병 1만 보면 흡수량을 14 mg으로 적게 잡게 된다. 밝을 때도 호흡이 이어지기 때문이다. 다만 빛이 있을 때와 없을 때의 호흡이 같다고 가정한 값이다. // Jar 2 was dark, so there was no photosynthesis, and its +10 mg shows only the respiration of plants and snails. In jar 1 the same 10 mg was given off, yet the CO₂ still fell by 14 mg, so photosynthesis took in 14 + 10 = 24 mg. Jar 3 shows that the snails gave off 6 mg, so the plants respired 10 − 6 = 4 mg. Using jar 1 alone would give only 14 mg, which is too low, because respiration goes on in the light as well. This assumes that respiration is the same in light and in darkness.
T3,4 북쪽의 호수 두 곳에서 얼음이 어는 기간과 물고기를 조사했어요. 두 값의 관계를 설명하고, 따뜻한 물이 산소를 적게 녹인다는 사실로 송어가 줄어든 까닭을 추리하세요. 이 자료만으로 원인을 확정할 수 없는 까닭도 쓰세요. // Ice cover and trout were studied in a northern lake. Describe the relationship, and use the fact that warm water holds less oxygen to suggest why the trout declined. Explain why these data alone cannot prove the cause.
~tab [해~Year] | [얼음이 언 날~Days of ice] | [여름 수온 (°C)~Summer water (°C)] | [송어 수~Trout] ; 1980 | 175 | 14 | 5200 ; 2000 | 160 | 17 | 3900 ; 2020 | 141 | 20 | 1700
+ 얼음 기간이 줄고 수온이 오르며 송어가 줄었다고 숫자로 말한다 // Uses numbers to state that ice fell, water warmed and trout declined
+ 따뜻한 물의 산소가 줄어 호흡이 어렵다고 잇는다 // Links warm water to less oxygen for respiration
+ 낚시, 외래종, 오염 같은 다른 원인을 든다 // Names another possible cause, such as fishing, invasive species or pollution
+ 상관이 있다고 원인인 것은 아니라고 판단한다 // Judges that a correlation is not proof of cause
= 40년 동안 얼음이 언 날은 175일에서 141일로 줄고, 여름 수온은 14 °C에서 20 °C로 올랐으며, 송어는 5200마리에서 1700마리로 67%쯤 줄었다. 따뜻한 물은 산소를 적게 녹이는데, 송어의 몸은 따뜻할수록 호흡에 산소를 더 쓰므로 버티기 어려워진다. 세 값이 함께 바뀌었으니 기후변화가 원인일 수 있다. 하지만 같은 동안 낚시가 늘었거나 외래종이 들어왔을 수도 있다. 함께 변했다고 원인인 것은 아니므로, 낚시를 하지 않는 비슷한 호수와 견주고 산소를 직접 재야 한다. // Over 40 years, ice cover fell from 175 to 141 days, summer water warmed from 14 °C to 20 °C, and the trout fell from 5200 to 1700, a drop of about 67%. Warm water holds less oxygen, while a trout's body needs more oxygen for respiration as it warms, so survival becomes harder. All three changed together, so climate change may be the cause. But fishing may have increased or an invasive species may have arrived in the same period. A correlation does not prove a cause. I would compare a similar lake with no fishing and measure the oxygen directly.
C1,4 북극의 영구 동토가 녹는 일이 지권, 수권, 대기권, 생물권에 차례로 어떤 영향을 주는지, 그리고 그 결과가 다시 온난화로 돌아오는 길을 흐름이 분명한 글로 설명하세요. // Explain, in a clearly ordered paragraph, how thawing permafrost in the Arctic affects the lithosphere, hydrosphere, atmosphere and biosphere, and how the result returns to cause more warming.
+ 네 권역에서 일어나는 일을 모두 바르게 쓴다 // Gives a correct effect in all four spheres
+ 분해로 이산화 탄소나 메테인이 나온다고 설명한다 // Explains that decay releases carbon dioxide or methane
+ 그 기체가 온난화를 키운다고 고리를 닫는다 // Closes the loop by linking the gases to more warming
+ 원인과 결과의 차례가 분명하다 // Presents causes and effects in a clear order
= 기온이 오르면 먼저 지권의 언 땅이 녹아 무르고 꺼진다. 땅속의 얼음이 녹은 물은 수권으로 흘러 새 웅덩이를 만들거나 강을 흐리게 한다. 언 땅에는 수천 년 동안 쌓인 죽은 식물이 들어 있는데, 녹으면 생물권의 미생물이 이것을 분해한다. 산소가 있는 곳에서는 이산화 탄소가, 물에 잠겨 산소가 없는 곳에서는 메테인이 나온다. 이 기체들은 대기권에 쌓여 지구가 내보내는 열을 더 붙잡는다. 그러면 기온이 더 올라 언 땅이 더 많이 녹는다. 결과가 처음의 원인을 키우는 양의 되먹임이다. // When the air warms, frozen ground in the lithosphere thaws, softens and sinks. Water from the melted ice enters the hydrosphere, forming new ponds and carrying mud into rivers. The frozen ground holds dead plants stored for thousands of years. Once it thaws, microbes in the biosphere decompose them. They release carbon dioxide where oxygen is present, and methane where the soil is flooded and has none. These gases collect in the atmosphere and trap more of the heat leaving Earth. The air warms further, and more ground thaws. The result strengthens the first cause, which makes this a positive feedback loop.
A2,3 도시 옥상에 온실을 지어 채소를 기르려고 해요. 바로 옆 빵집의 오븐과 효모는 따뜻한 공기와 CO₂를 내놓아요. 이 공기를 온실로 보내면 빵집과 온실에 어떤 이득이 있는지 광합성과 호흡의 식으로 설명하고, 밤에는 왜 달리해야 하는지 쓰세요. // A rooftop greenhouse will grow vegetables next to a bakery, whose ovens and yeast give off warm air and CO₂. Use the ideas of photosynthesis and respiration to explain how sending this air to the greenhouse would help, and why the plan should change at night.
+ CO₂가 광합성의 재료라고 말한다 // States that CO₂ is a raw material for photosynthesis
+ 효모의 CO₂가 당을 분해해 나온 것이라고 말한다 // States that the yeast's CO₂ comes from breaking down sugar
+ 따뜻한 공기가 난방 에너지를 아낀다고 말한다 // States that the warm air saves heating energy
+ 밤에는 광합성이 멈추고 호흡만 하니 CO₂가 필요 없다고 설명한다 // Explains that at night plants only respire, so CO₂ is not needed
= 광합성은 이산화 탄소와 물이 빛 에너지로 포도당과 산소가 되는 반응이다. 효모는 반죽의 당을 분해하며 이산화 탄소를 내놓으니, 빵집에서 버리던 기체가 온실에서는 채소의 재료가 된다. CO₂가 많아지면 빛과 물이 넉넉한 낮에 채소가 더 빨리 자란다. 오븐의 따뜻한 공기는 겨울 난방비도 줄여 준다. 하지만 밤에는 빛이 없어 광합성이 멈추고, 식물도 산소를 쓰며 CO₂를 내놓는다. 그러므로 밤에는 CO₂를 보내지 말고 열만 옮기는 장치를 쓰며, 일하는 사람을 위해 CO₂ 농도도 재야 한다. // In photosynthesis, carbon dioxide and water become glucose and oxygen, using light energy. Yeast releases carbon dioxide as it breaks down sugar in dough, so a waste gas from the bakery becomes a raw material for the vegetables. By day, when light and water are plentiful, extra CO₂ helps them grow faster, and the warm oven air cuts winter heating costs. At night there is no light, so photosynthesis stops, while the plants keep respiring, using oxygen and releasing CO₂. So at night only the heat should be passed on, through a heat exchanger. The CO₂ level should also be monitored to protect workers.
A3,4 넓이 100 ha인 밭이 있어요. 곡식을 심어 사람이 바로 먹거나, 사료로 써서 소를 기를 수 있어요. 곡식은 1 ha에서 1년에 사람 10명을 먹일 에너지를 내고, 에너지의 10%만 쇠고기로 남아요. 두 방법으로 먹일 수 있는 사람을 구하고, 곡식을 심을 수 없는 메마른 풀밭이라면 답이 어떻게 달라질지도 논하세요. // A 100 ha field can grow grain for people or feed for cattle. Each hectare of grain gives enough energy for 10 people a year, and only 10% of feed energy remains as beef. Find how many people each choice feeds. Then discuss how your advice would change for dry grassland where grain cannot grow.
+ 곡식으로 1000명을 구한다 // Finds 1000 people fed by grain
+ 쇠고기로 100명을 구한다 // Finds 100 people fed by beef
+ 에너지가 호흡과 열로 나간다고 설명한다 // Explains that energy is lost through respiration and heat
+ 풀밭에서는 사람이 못 먹는 풀을 소가 바꾸어 준다고 논한다 // Discusses that cattle can turn grass, which people cannot eat, into food
= 곡식을 바로 먹으면 100 × 10 = 1000명을 먹일 수 있다. 소에게 먹이면 에너지의 10%만 쇠고기로 남으니 1000 × 0.10 = 100명뿐이다. 나머지 90%는 소가 숨 쉬고 움직이며 체온을 지키는 데 쓰여 열로 나가거나 똥으로 버려진다. 그래서 곡식이 잘 자라는 밭에서는 사람이 먹을 작물을 심는 편이 낫다. 하지만 메마른 풀밭에서는 곡식이 0이고, 사람은 풀을 소화하지 못한다. 이때는 소가 풀을 음식으로 바꾸어 주니 알맞게 놓아기르는 것이 낫다. 다만 소가 내는 메테인과 풀이 지나치게 뜯기는 문제도 살펴야 한다. // Eaten directly, the grain feeds 100 × 10 = 1000 people. Fed to cattle, only 10% of the energy remains as beef, so it feeds 1000 × 0.10 = 100 people. The other 90% is used by the animals for respiration, movement and warmth and leaves as heat, or is lost as waste. On good cropland, growing food for people is the better choice. On dry grassland, however, the grain yield would be zero, and people cannot digest grass. There, cattle turn grass into food, so careful grazing makes sense. The methane they release and the risk of overgrazing should still be considered.
@snc1w-c
T1,2 어느 탐구에서 아주 얇은 금박에 양전하를 띤 작은 입자 20 000개를 쏘았더니 대부분 똑바로 지나갔고, 조금 휜 것이 적게 있었고, 2개만 뒤로 튀었어요. 결과 하나하나가 원자에 대해 무엇을 알려 주는지 설명하고, 톰슨의 모형이 맞았다면 어떤 결과가 나왔을지도 쓰세요. // In an experiment, 20 000 tiny positive particles were fired at very thin gold foil. Most went straight through, a few bent slightly, and only 2 bounced back. Explain what each result shows about the atom, and what would have happened if Thomson's model were right.
+ 대부분 지나간 것에서 원자가 거의 비어 있다고 추리한다 // Infers that the atom is mostly empty space
+ 휜 것에서 가운데가 양전하라고 추리한다 // Infers that the centre is positive because like charges repel
+ 튀어나온 2개에서 핵이 아주 작고 무겁다고 추리한다 // Infers that the nucleus is tiny and has most of the mass
+ 톰슨 모형이라면 거의 모두 똑바로 지나갔을 것이라고 예측한다 // Predicts that Thomson's model would let nearly all pass with little bending
= 대부분이 똑바로 지나갔다는 것은 원자가 거의 빈 공간이라는 뜻이다. 조금 휜 입자는 양전하를 띤 무언가의 옆을 지나며 밀려난 것이니, 원자의 가운데에 양전하가 모여 있다. 20 000개 가운데 2개, 곧 10 000개에 하나만 뒤로 튀었으니 그 중심은 아주 작고, 빠른 입자를 되돌릴 만큼 질량이 크다. 이것이 핵이다. 톰슨의 생각처럼 양전하가 원자 전체에 푸딩처럼 퍼져 있었다면 한곳에서 세게 밀 수 없으니, 거의 모두 살짝만 휘어 지나가고 튀어나오는 것은 없었을 것이다. // Because most particles went straight through, the atom must be mostly empty space. The few that bent were pushed aside as they passed something positive, so positive charge is gathered at the centre. Only 2 of 20 000, or 1 in 10 000, bounced back, so this centre is tiny, and it must be massive enough to turn back a fast particle. This is the nucleus. If positive charge were spread through the whole atom like pudding, as Thomson thought, no single place could push hard. Nearly every particle would have passed through with only slight bending, and none would have bounced back.
T4,5 1족 금속 네 가지의 자료예요. 원자 번호에 따른 규칙을 찾아 루비듐의 녹는점과 물과의 반응을 예측하고, 반응이 세지는 까닭을 전자 껍질로 설명하세요. // The table shows Group 1 metals. Find the trends, predict the melting point of rubidium and how it reacts with water, and use electron shells to explain why reactivity increases.
~tab [원소~Element] | [전자 껍질~Shells] | [녹는점 (°C)~Melting point (°C)] | [물과의 반응~With water] ; Li | 2 | 181 | [천천히 기포~slow bubbles] ; Na | 3 | 98 | [빠르게 움직임~moves quickly] ; K | 4 | 63 | [불꽃이 생김~catches fire] ; Rb | 5 | ? | ?
+ 녹는점이 아래로 갈수록 낮아진다고 말한다 // States that melting point falls down the group
+ 루비듐을 63 °C보다 낮게, 알맞은 값으로 예측한다 // Predicts a sensible value below 63 °C for rubidium
+ 반응이 칼륨보다 더 세다고 예측한다 // Predicts a more violent reaction than potassium
+ 바깥 전자가 핵에서 멀어 쉽게 떨어진다고 설명한다 // Explains that the outer electron is farther from the nucleus and is lost more easily
= 아래로 갈수록 녹는점은 181, 98, 63 °C로 낮아지고, 줄어드는 폭도 83, 35로 작아진다. 그러므로 루비듐은 63 °C보다 조금 낮은 40 °C 안팎일 것이다. 물과의 반응은 점점 세지므로 루비듐은 칼륨보다 더 격렬하게 폭발하듯 반응할 것이다. 1족 원소는 모두 바깥 껍질에 전자가 하나 있고, 반응할 때 이것을 잃는다. 껍질이 많을수록 그 전자는 핵에서 멀고, 안쪽 전자들이 핵의 당김을 가려 쉽게 떨어진다. 이 실험은 위험하므로 교실에서 하지 않고 영상으로 확인한다. // Down the group, the melting points fall from 181 to 98 to 63 °C, and the drops get smaller, from 83 to 35. Rubidium should therefore melt a little below 63 °C, at about 40 °C. The reactions with water get stronger, so rubidium should react even more violently than potassium, almost explosively. Every Group 1 atom has one outer electron, which it loses when it reacts. With more shells, that electron is farther from the nucleus and is shielded by the inner electrons, so it is lost more easily. The test is too dangerous for a classroom and should be watched on video.
C2,3 한 학생이 마그네슘 이온 Mg²⁺(질량수 24, 원자 번호 12)를 "양성자 14개, 중성자 12개, 전자 12개"라고 썼어요. 잘못을 찾아 바로잡고, 보어-러더퍼드 모형을 말로 묘사하며, 이온이 될 때 핵이 바뀌지 않는 까닭을 설명하세요. // A student describes the ion Mg²⁺ (mass number 24, atomic number 12) as "14 protons, 12 neutrons and 12 electrons." Find and correct the mistake, describe the Bohr–Rutherford diagram in words, and explain why the nucleus does not change when an ion forms.
+ 양성자 12개, 중성자 12개, 전자 10개로 바로잡는다 // Corrects to 12 protons, 12 neutrons and 10 electrons
+ 전자 두 개를 잃어 +2가 된다고 설명한다 // Explains that the +2 charge comes from losing two electrons
+ 핵과 2, 8의 껍질을 묘사한다 // Describes the nucleus and shells of 2 and 8
+ 양성자가 바뀌면 다른 원소가 된다고 말한다 // States that changing the protons would make a different element
= 이 학생은 +2를 양성자를 두 개 얻은 것으로 생각했다. 하지만 이온은 전자를 얻거나 잃어 생긴다. 마그네슘의 양성자는 원자 번호와 같은 12개로 언제나 그대로이고, 중성자는 24 − 12 = 12개이다. 전하가 +2이니 전자는 12 − 2 = 10개이다. 그림의 가운데에는 12p, 12n이라고 쓴 핵이 있고, 첫째 껍질에 전자 2개, 둘째 껍질에 8개가 있으며, 셋째 껍질은 비었다. 양성자는 핵 속에 아주 세게 묶여 있어 화학 반응으로는 바뀌지 않는다. 만약 14개가 되면 마그네슘이 아니라 규소이다. // The student thought that +2 means gaining two protons, but ions form when atoms gain or lose electrons. Magnesium always has 12 protons, which equals its atomic number, and it has 24 − 12 = 12 neutrons. Its charge is +2, so it has 12 − 2 = 10 electrons. The diagram has a nucleus labelled 12p and 12n, with 2 electrons in the first shell and 8 in the second, and the third shell is empty. Protons are held very tightly inside the nucleus, so chemical reactions do not change them. An atom with 14 protons would be silicon, not magnesium.
A4,5 뜨거운 물이 지나갈 냉각관의 금속을 고르려고 해요. 표를 보고 하나를 고르고, 버린 두 금속의 문제를 저마다 하나씩 쓰세요. 나트륨이 열을 잘 옮기는데도 물 옆에서 위험한 까닭도 주기율표의 자리로 설명하세요. // Choose a metal for cooling pipes that will carry hot water. Use the table to pick one, and give one problem with each metal you reject. Then use its place in the periodic table to explain why sodium, although it carries heat very well, is dangerous near water.
~tab [금속~Metal] | [열 전도 (상댓값)~Heat conduction (relative)] | [녹는점 (°C)~Melting point (°C)] | [뜨거운 물과 반응~Reacts with hot water] ; [구리~Copper] | 400 | 1085 | [거의 없음~almost none] ; [납~Lead] | 35 | 327 | [거의 없음~almost none] ; [마그네슘~Magnesium] | 156 | 650 | [천천히 반응~slowly]
+ 구리를 고르고 자료를 둘 넘게 근거로 쓴다 // Chooses copper with at least two pieces of data
+ 납의 문제를 알맞게 쓴다 // Gives a valid problem with lead
+ 마그네슘의 문제를 알맞게 쓴다 // Gives a valid problem with magnesium
+ 나트륨은 1족이라 바깥 전자 하나를 쉽게 잃는다고 설명한다 // Explains that sodium, in Group 1, easily loses its one outer electron
= 나는 구리를 고르겠다. 열 전도가 400으로 가장 크고, 녹는점이 1085 °C로 높으며, 뜨거운 물과 거의 반응하지 않아 오래 쓸 수 있다. 납은 열 전도가 35로 구리의 10분의 1도 안 되고 녹는점도 낮으며, 독성이 있어 물에 녹아들면 위험하다. 마그네슘은 가볍고 열도 꽤 잘 전하지만 뜨거운 물과 천천히 반응해 관이 점점 얇아질 것이다. 나트륨은 1족 원소라 바깥 껍질에 전자가 하나뿐이고, 이것을 아주 쉽게 잃는다. 그래서 물을 만나면 세게 반응하며 불이 붙기 쉬운 수소를 내놓는다. // I would choose copper. It conducts heat best, at 400, it melts only at 1085 °C, and it hardly reacts with hot water, so the pipes would last. Lead conducts at only 35, less than one tenth as well as copper, and it is toxic if it gets into the water. Magnesium is light and conducts fairly well, but it reacts slowly with hot water, so the pipes would gradually become thinner. Sodium is in Group 1, with a single electron in its outer shell that it loses very easily. When it meets water, it reacts violently and gives off hydrogen, which can catch fire.
A2,5 탄소-14는 양성자 6개와 중성자 8개를 가진 탄소의 동위 원소로, 옛날 나무나 뼈의 나이를 재는 데 쓰여요. 탄소-12와 무엇이 같고 다른지 설명하고, 식물이 두 가지를 가리지 않고 받아들이는 까닭과, 이것이 나이를 재는 데 왜 쓸모 있는지 쓰세요. // Carbon-14, an isotope with 6 protons and 8 neutrons, is used to date old wood and bone. Compare it with carbon-12, explain why plants take in both without telling them apart, and say why this makes dating possible.
+ 양성자와 전자 수는 같고 중성자 수가 다르다고 말한다 // States that protons and electrons are equal but neutrons differ
+ 전자가 같아 화학적 성질이 같다고 설명한다 // Explains that equal electrons give the same chemical properties
+ 살아 있는 동안 계속 받아들이고 죽으면 멈춘다고 말한다 // States that intake continues in life and stops at death
+ 탄소-14가 일정하게 줄어드는 것을 나이와 잇는다 // Links the steady decrease of carbon-14 to age
= 탄소-12와 탄소-14는 모두 양성자 6개와 전자 6개를 가져 같은 원소이다. 다른 점은 중성자로, 탄소-12에는 6개, 탄소-14에는 8개가 있어 더 무겁다. 화학적 성질은 전자가 정하므로 둘은 똑같이 산소와 결합해 CO₂가 되고, 식물은 광합성에서 거의 가리지 않고 받아들인다. 식물이 살아 있는 동안에는 두 탄소의 비율이 공기와 비슷하게 유지된다. 죽으면 새 탄소가 들어오지 않고, 불안정한 탄소-14만 일정한 빠르기로 줄어든다. 그래서 남은 비율을 재면 죽은 지 얼마나 되었는지 알 수 있다. // Carbon-12 and carbon-14 both have 6 protons and 6 electrons, so they are the same element. They differ in neutrons: carbon-12 has 6 and carbon-14 has 8, which makes it heavier. Electrons decide chemical properties, so both combine with oxygen to form CO₂ in the same way, and plants take in both almost equally during photosynthesis. While a plant is alive, its ratio of the two stays close to that of the air. After it dies, no new carbon enters, and only the unstable carbon-14 decreases, at a steady rate. Measuring how much is left shows how long ago the plant died.
@snc1w-d
T2,3 상자 속에 저항 두 개가 숨어 있어요. 저마다 10 Ω과 15 Ω이라는 것은 알지만 어떻게 이었는지는 몰라요. 상자의 양 끝에 전압을 걸어 표를 얻었어요. 이은 방법을 알아내고, 12 V를 걸면 전체 전류가 얼마일지 예측하세요. // A sealed box hides a 10 Ω and a 15 Ω resistor, but not how they are joined. Voltages were applied across the box. Work out how the resistors are connected, and predict the total current at 12 V.
~tab [전압 (V)~Voltage (V)] | [전체 전류 (A)~Total current (A)] ; 3.0 | 0.50 ; 6.0 | 1.00 ; 9.0 | 1.50
+ 전체 저항 6.0 Ω을 구한다 // Finds a total resistance of 6.0 Ω
+ 직렬이면 25 Ω이어야 한다고 견준다 // Compares with 25 Ω expected for series
+ 병렬 식이나 "가장 작은 저항보다 작다"는 규칙으로 확인한다 // Confirms parallel with the formula or the rule that the total is below the smallest resistor
+ 12 V에서 2.0 A를 예측한다 // Predicts 2.0 A at 12 V
= 저항은 전압을 전류로 나눈 값이므로 3.0 ÷ 0.50 = 6.0 Ω이고, 다른 두 줄도 6.0 Ω으로 같다. 직렬로 이었다면 전체 저항은 10 + 15 = 25 Ω이어야 하니 맞지 않는다. 병렬이면 1/R = 1/10 + 1/15 = 5/30이므로 R = 6.0 Ω으로 꼭 맞는다. 전체 저항이 가장 작은 저항 10 Ω보다도 작다는 것도 병렬의 특징이다. 저항이 일정하므로 12 V를 걸면 전류는 12 ÷ 6.0 = 2.0 A일 것이다. 다만 전류가 커져 저항이 뜨거워지면 값이 조금 달라질 수 있다. // Resistance is voltage divided by current, so 3.0 ÷ 0.50 = 6.0 Ω, and the other rows also give 6.0 Ω. In series the total would be 10 + 15 = 25 Ω, which does not fit. In parallel, 1/R = 1/10 + 1/15 = 5/30, so R = 6.0 Ω, which matches exactly. A total smaller than the smallest resistor, 10 Ω, is also a sign of a parallel connection. The resistance is constant, so at 12 V the current should be 12 ÷ 6.0 = 2.0 A. If the larger current heated the resistors, the value might change slightly.
A3,4,5 캠핑카의 12 V 배터리는 에너지 1.2 kWh를 저장해요. 냉장고 60 W, 전등 네 개(하나에 6 W), 물펌프 36 W를 병렬로 이었어요. 모두 켰을 때 전체 전류를 구하고, 10 A 퓨즈로 충분한지, 냉장고와 전등만 켜면 몇 시간 쓸 수 있는지 구하세요. 더 오래 쓸 방법도 하나 쓰세요. // A camper's 12 V battery stores 1.2 kWh. A 60 W fridge, four 6 W lamps and a 36 W water pump are connected in parallel. Find the total current with everything on, decide whether a 10 A fuse is enough, and find how long the fridge and lamps alone can run. Suggest one way to make the battery last longer.
+ 전체 전력 120 W와 전류 10 A를 구한다 // Finds a total of 120 W and 10 A
+ 퓨즈가 한계에 닿아 여유가 없다고 판단한다 // Judges that the fuse is at its limit with no margin
+ 84 W로 약 14시간을 구한다 // Finds about 14 hours at 84 W
+ 알맞은 절약 방법을 쓴다 // Suggests a suitable way to save energy
= 전등은 모두 4 × 6 = 24 W이므로 전체 전력은 60 + 24 + 36 = 120 W이고, 전류는 120 ÷ 12 = 10 A이다. 10 A 퓨즈는 꼭 한계에 있어서 펌프가 켜질 때 전류가 잠깐 커지면 끊어질 수 있다. 전선이 견디는 범위에서 15 A 퓨즈로 바꾸거나 펌프를 따로 이어야 한다. 냉장고와 전등만 켜면 84 W이므로 1200 ÷ 84 ≈ 14시간을 쓸 수 있다. 냉장고가 가장 많이 쓰니, 그늘에 차를 세우고 문을 덜 열면 오래간다. 낮에는 태양 전지로 충전하는 것도 좋다. // The lamps use 4 × 6 = 24 W, so the total is 60 + 24 + 36 = 120 W and the current is 120 ÷ 12 = 10 A. A 10 A fuse would be right at its limit, and a brief surge when the pump starts could blow it. I would use a 15 A fuse if the wires are rated for it, or put the pump on its own circuit. The fridge and lamps use 84 W, so the battery lasts 1200 ÷ 84 ≈ 14 hours. The fridge uses the most, so parking in the shade and opening its door less often would help. Solar panels could recharge the battery by day.
C1,2 털옷으로 문지른 풍선이 벽에 붙는 일과 전지에 이은 전구가 켜지는 일은 모두 전자 때문에 일어나요. 두 현상을 견주며 전하의 이동, 전압, 저항이라는 말을 써서 설명하고, 풍선으로는 전구를 계속 켤 수 없는 까닭을 쓰세요. // A balloon rubbed on wool sticks to a wall, and a bulb connected to a battery lights up. Both involve electrons. Compare the two, using the ideas of moving charge, voltage and resistance, and explain why a balloon cannot keep a bulb lit.
+ 문지르면 전자가 옮겨 가 머문다고 말한다 // States that rubbing transfers electrons, which then stay in place
+ 벽의 전하가 치우쳐 끌린다고 설명한다 // Explains attraction by charges shifting in the wall
+ 회로에서는 전압이 전자를 계속 밀고 저항에서 에너지가 바뀐다고 말한다 // States that voltage keeps pushing electrons and energy is changed in the resistance
+ 풍선은 전하를 계속 대 줄 수 없다고 설명한다 // Explains that a balloon cannot keep supplying charge
= 풍선을 털옷에 문지르면 전자가 털옷에서 풍선으로 옮겨 가 풍선이 음전하를 띤다. 고무는 절연체라 전자가 그 자리에 머문다. 풍선을 벽에 가까이 대면 벽 속의 전자가 조금 밀려나 표면이 양전하 쪽으로 치우치고, 서로 끌려 붙는다. 전지에 이은 전구에서는 전압이 전자를 회로를 따라 계속 밀고, 저항이 있는 필라멘트에서 전기 에너지가 빛과 열로 바뀐다. 풍선의 전압은 매우 높을 수 있지만 옮길 전자가 아주 적어서 한순간에 다 흘러 버린다. 전자를 계속 돌려 줄 전지와 닫힌 길이 없으니 전구를 켜 둘 수 없다. // Rubbing a balloon on wool moves electrons from the wool to the balloon, which becomes negative. Rubber is an insulator, so the electrons stay where they are. Near a wall, they push electrons in the wall away slightly, leaving its surface a little positive, so the two attract. In a circuit, the battery's voltage keeps pushing electrons around, and in the resistance of the filament, electrical energy changes into light and heat. A balloon can have a very high voltage, but it holds very few extra electrons, which would all flow off in an instant. Without a battery to keep them moving around a closed path, the bulb cannot stay lit.
@snc1w-e
T1,4 화성 탐사선이 보낸 신호가 지구에 닿는 데 걸린 시간을 잰 표예요. 빛의 속력은 3.0 × 10^5 km/s예요. 두 때의 거리를 구하고, 거리가 크게 바뀌는 까닭을 두 행성의 움직임으로 설명하세요. 탐사선에 사람이 바로 명령할 수 없는 까닭도 쓰세요. // The table shows how long signals from a Mars probe took to reach Earth. Light travels at 3.0 × 10^5 km/s. Find the distance at each time, explain the large change using the motion of the two planets, and explain why people cannot steer the probe directly.
~tab [때~Time] | [신호가 온 시간~Signal time] ; [3월~March] | 200 s ; [다음 해 4월~April, next year] | 1200 s
+ 6.0 × 10^7 km를 구한다 // Finds 6.0 × 10^7 km
+ 3.6 × 10^8 km를 구한다 // Finds 3.6 × 10^8 km
+ 두 행성이 태양의 같은 쪽과 반대쪽에 있을 때로 설명한다 // Explains using the planets on the same side and on opposite sides of the Sun
+ 오가는 시간 때문에 스스로 판단해야 한다고 말한다 // States that the round-trip delay means the probe must act on its own
= 거리는 속력에 시간을 곱한다. 3월에는 3.0 × 10^5 × 200 = 6.0 × 10^7 km, 다음 해 4월에는 3.0 × 10^5 × 1200 = 3.6 × 10^8 km로 여섯 배 멀다. 지구와 화성은 태양 둘레를 서로 다른 빠르기로 돈다. 두 행성이 태양의 같은 쪽에 나란히 있을 때 가장 가깝고, 태양을 사이에 두고 반대쪽에 있을 때 가장 멀다. 멀 때는 신호가 가는 데 20분, 오가는 데 40분이 걸린다. 앞에 구덩이가 보여 "멈춰"라고 보내도 이미 늦으므로, 탐사선은 카메라와 컴퓨터로 스스로 판단해야 한다. // Distance is speed times time. In March it was 3.0 × 10^5 × 200 = 6.0 × 10^7 km, and the next April it was 3.0 × 10^5 × 1200 = 3.6 × 10^8 km, six times as far. Earth and Mars orbit the Sun at different speeds. They are closest when they line up on the same side of the Sun and farthest when they are on opposite sides. At the far point a signal takes 20 minutes one way and 40 minutes for the round trip. A "stop" command sent after a crater appears would arrive too late, so the probe must use its own cameras and computer to decide.
C2,3 "여름이 더운 까닭은 지구가 태양에 가까워지기 때문이고, 별은 영원히 빛난다"고 믿는 사람이 있어요. 두 생각을 저마다 증거를 들어 바로잡는 글을 쓰세요. // Someone believes that "summer is hot because Earth is closer to the Sun, and stars shine forever." Write a passage that corrects both ideas, using evidence for each.
+ 남반구와 북반구의 계절이 반대라는 증거를 쓴다 // Uses the opposite seasons of the two hemispheres as evidence
+ 자전축의 기울기와 햇빛의 각도, 낮의 길이로 설명한다 // Explains with the axis tilt, sunlight angle and day length
+ 별이 수소를 다 쓰면 죽는다고 설명한다 // Explains that stars die when they run out of hydrogen fuel
+ 초신성 잔해나 백색 왜성 같은 증거를 든다 // Gives evidence such as supernova remnants or white dwarfs
= 두 생각 모두 자연스럽지만 증거와 맞지 않는다. 거리가 까닭이라면 온 지구가 함께 여름이어야 하는데, 캐나다가 여름일 때 오스트레일리아는 겨울이다. 사실 지구는 1월 초에 태양에 가장 가깝다. 진짜 까닭은 23.5° 기울어진 자전축이다. 여름에는 북반구가 태양 쪽으로 기울어 햇빛을 높은 각도로 오래 받는다. 별도 영원하지 않다. 별은 수소를 헬륨으로 바꾸는 핵융합으로 빛나는데, 연료는 언젠가 떨어진다. 우리는 터진 별의 잔해인 게성운과, 다 타고 남은 백색 왜성을 실제로 볼 수 있다. 태양도 약 50억 년 뒤에는 그 길을 간다. // Both ideas feel natural, but the evidence disagrees. If distance caused summer, the whole Earth would have summer together, yet Australia has winter while Canada has summer. In fact, Earth is closest to the Sun in early January. The real cause is Earth's axis, which is tilted by 23.5°. In summer our hemisphere leans toward the Sun, so sunlight arrives at a higher angle and for more hours. Stars are not eternal either. They shine by fusing hydrogen into helium, and that fuel eventually runs out. We can see the Crab Nebula, the remains of an exploded star, and white dwarfs, which are burned-out cores. In about 5 billion years our Sun will also die.
A1,4 외계 행성을 찾는 우주 망원경의 예산이 한 번의 임무만큼 남았어요. 후보 가운데 어느 별을 살펴볼지 정하고, 생명이 살 가능성과 신호가 오가는 시간까지 따져 까닭을 쓰세요. 이 돈을 지구의 문제에 써야 한다는 의견에도 답하세요. // A space telescope has funds for one more mission to study a planet around another star. Use the table to choose a target, considering the chance of life and how long a message would take. Also respond to the view that the money should be spent on problems on Earth.
~tab [행성~Planet] | [거리 (광년)~Distance (ly)] | [별의 종류~Star] | [예상 온도~Estimated temperature] ; X | 12 | [태양과 비슷함~like the Sun] | 15 °C ; Y | 40 | [작고 붉은 별~small red star] | −10 °C ; Z | 6 | [푸르고 무거운 별~heavy blue star] | 900 °C
+ X를 고르고 물이 액체일 온도를 근거로 쓴다 // Chooses X because its temperature allows liquid water
+ 무거운 별은 수명이 짧다거나 너무 뜨겁다는 까닭으로 Z를 뺀다 // Rejects Z because it is too hot or its star is short-lived
+ 오가는 신호가 24년 걸린다고 구한다 // Finds that a round-trip message takes 24 years
+ 반대 의견에 공평하고 까닭 있게 답한다 // Gives a fair, reasoned response to the opposing view
= 나는 행성 X를 고르겠다. 예상 온도가 15 °C라 물이 액체로 있을 수 있고, 별이 태양과 비슷해 수십억 년 동안 안정되게 빛난다. Z는 6광년으로 가장 가깝지만 900 °C로 물이 있을 수 없고, 무거운 푸른 별은 수명이 짧아 생명이 생길 시간이 모자란다. Y는 차갑고 더 멀다. X와 신호를 주고받으려면 12 × 2 = 24년이 걸리니 대화보다는 대기 속의 산소나 수증기를 살피는 것이 알맞다. 지구의 문제가 급하다는 의견도 옳다. 다만 우주 기술은 날씨 위성과 산불 감시에도 쓰이니, 예산의 큰 몫은 지구에 쓰고 작은 몫을 탐사에 나누는 것이 좋다. // I would choose planet X. At an estimated 15 °C it could have liquid water, and its star, like the Sun, shines steadily for billions of years. Z is closest, at 6 light years, but at 900 °C there is no liquid water, and heavy blue stars live too briefly for life to develop. Y is colder and farther away. A message to X and back would take 12 × 2 = 24 years, so it makes more sense to look for oxygen or water vapour in its atmosphere than to hold a conversation. It is true that Earth has urgent problems. But space technology also gives us weather satellites and wildfire monitoring, so I would spend most of the money on Earth and a small share on exploration.
`);
