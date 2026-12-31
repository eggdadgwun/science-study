/* 개념 더 깊이와 수식 완전 풀이: SNC2D. 쓰는 형식은 js/prove.js 첫머리 */
(globalThis.PROVE = globalThis.PROVE || []).push(String.raw`
@snc2d-b
#1
? 세포는 왜 그냥 커지지 않고 나뉘나요? :: 커질수록 부피가 겉넓이보다 훨씬 빨리 늘어요. 한 변이 1이면 겉넓이 6에 부피 1이지만, 3이면 겉넓이 54에 부피 27이에요. 부피 1마다 문의 넓이가 6에서 2로 줄어, 양분이 속까지 제때 못 들어가요. // Why divide instead of just growing? :: Volume grows much faster than surface. A cube of side 1 has surface 6 and volume 1; side 3 has 54 and 27. Surface per unit volume falls from 6 to 2, so food cannot reach the inside in time.
? 네 단계의 이름을 어떻게 기억하나요? :: 전기는 염색체가 '앞서' 나타나고, 중기는 '가운데' 줄을 서고, 후기는 양쪽으로 갈라지고, 말기는 핵이 두 개로 마무리돼요. 그림 문제에서는 염색체가 어디에 있는지만 보면 돼요. // How can I remember the phases? :: PMAT: Prophase (chromosomes appear), Metaphase (in the Middle), Anaphase (Apart), Telophase (Two nuclei). In pictures just look at where the chromosomes are.
? 암 치료에서 왜 머리카락이 빠지나요? :: 많은 항암제가 '빨리 나뉘는 세포'를 노려요. 머리카락 뿌리, 창자 벽, 피를 만드는 세포도 빨리 나뉘어서 함께 다쳐요. 치료가 끝나면 다시 자라요. // Why does cancer treatment cause hair loss? :: Many drugs target fast-dividing cells. Hair roots, gut lining and blood-forming cells divide fast too and are harmed. They recover after treatment.
#2
? 피부 세포가 왜 눈 세포로 바뀌지 않나요? :: 필요 없는 유전자는 단단히 접어 잠가 두었기 때문이에요. 그런데 과학자들은 유전자 네 개를 다시 켜서 피부 세포를 줄기세포처럼 되돌리는 법을 찾았고, 2012년 노벨상을 받았어요. // Why doesn't a skin cell turn into an eye cell? :: Unneeded genes are folded and locked. Scientists found that switching on four genes can turn skin cells back into stem-like cells, work honoured with the 2012 Nobel Prize.
? 특수화한 세포의 모양은 왜 일과 맞나요? :: 적혈구는 가운데가 눌려 겉넓이가 넓고 좁은 혈관을 휘어 지나가요. 신경 세포는 길어서 멀리 전하고, 근육 세포는 미토콘드리아가 많아 에너지를 잘 만들어요. '무슨 일을 하나 → 그래서 무엇이 필요한가'로 답하면 돼요. // Why does a cell's shape match its job? :: Red cells are dented for surface and bend through narrow vessels. Nerve cells are long to reach far; muscle cells have many mitochondria. Answer with "its job is… so it needs…".
? 줄기세포 연구는 왜 논란이 있나요? :: 배아 줄기세포를 얻으려면 아주 초기의 배아가 쓰여요. 병을 고칠 가능성과 배아를 어떻게 볼지의 가치가 부딪쳐요. 성체 줄기세포나 되돌린 세포는 이 문제를 줄여 줘요. // Why is stem cell research debated? :: Getting embryonic stem cells uses very early embryos, so hopes for cures meet values about embryos. Adult stem cells and reprogrammed cells reduce the conflict.
#3
? 폐포가 작고 많은 것이 왜 유리한가요? :: 같은 부피라도 잘게 나누면 겉넓이가 늘어요. 두 폐의 폐포를 모두 펴면 배드민턴장 반쪽을 훌쩍 넘는 넓이예요. 그래서 1분에 산소를 몇 리터까지 받아들일 수 있어요. // Why many tiny alveoli? :: Dividing a volume finely adds surface. Spread flat, all your alveoli would cover well over half a badminton court, enough to absorb litres of oxygen a minute.
? 달리기할 때 기관계가 함께 하는 일을 순서로 말하면? :: 근육이 산소를 더 쓰고 CO₂를 더 내보내요. 뇌가 CO₂를 알아채 숨과 심장을 빠르게 해요. 소화 쪽의 혈관은 좁아지고 근육 쪽은 넓어져요. 열은 피부로 보내 땀으로 식혀요. // How do systems cooperate when I run? :: Muscles use more oxygen and release more CO₂. The brain senses it and speeds breathing and heart. Vessels to the gut narrow, those to muscles widen, and heat goes to the skin to be cooled by sweat.
? 동맥의 피는 늘 산소가 많은가요? :: 거의 그렇지만 이름은 방향으로 붙여요. 심장에서 '나가면' 동맥이에요. 폐로 나가는 폐동맥에는 산소가 적은 피가 흘러요. // Is arterial blood always rich in oxygen? :: Usually, but names go by direction: arteries carry blood away from the heart. The pulmonary artery carries oxygen-poor blood to the lungs.
#4
? 물은 심장도 없는데 어떻게 나무 꼭대기까지 가나요? :: 잎에서 물이 증발하면 물 분자끼리 손을 잡고 있어서 뒤의 물이 줄줄이 끌려 올라가요. 빨대로 빠는 것과 비슷한데, 빠는 것은 햇빛이에요. 100 m 나무도 이렇게 물을 올려요. // How does water reach a treetop without a heart? :: As water evaporates from leaves, the molecules cling together and pull more up behind them. It is like a straw with sunlight doing the sucking, enough for 100 m trees.
? 기공은 CO₂와 물 사이에서 어떻게 정하나요? :: 빛이 있고 물이 넉넉하면 공변세포가 물을 빨아들여 휘면서 열려요. 가물면 쪼그라들어 닫혀요. 물을 지키는 대신 광합성을 잠시 쉬는 거예요. 선인장은 시원한 밤에만 열어요. // How do stomata balance CO₂ and water? :: With light and water, guard cells swell, bend and open. In drought they go limp and close, saving water but pausing photosynthesis. Cacti open only on cool nights.
? 나무껍질을 한 바퀴 벗기면 왜 죽나요? :: 바깥쪽 껍질에 체관이 있어요. 끊기면 잎이 만든 당분이 뿌리로 못 내려가 뿌리가 굶어 죽고, 그 뒤 나무 전체가 죽어요. 물관은 더 안쪽이라 잎은 한동안 멀쩡해 보여요. // Why does stripping a ring of bark kill a tree? :: The phloem lies in the bark. Cut it and sugar cannot reach the roots, which starve, and then the tree dies. Xylem lies deeper, so leaves look fine for a while.
#5
? X선 사진에서 뼈는 왜 희게 나오나요? :: 뼈의 칼슘이 X선을 많이 막아 필름에 덜 닿은 곳이 희게 남아요. 폐는 공기라 거의 다 지나가 검어요. 그림자 사진을 거꾸로 뽑은 셈이에요. // Why are bones white on an X-ray? :: Calcium blocks X-rays, and places that receive fewer stay white. Air-filled lungs let them through and look black. It is a shadow picture.
? 초음파로 어떻게 거리를 아나요? :: 메아리예요. 소리는 몸속을 1초에 약 1540 m 가요. 0.0001초 만에 돌아왔다면 오간 거리가 0.154 m이고, 가는 길은 절반인 7.7 cm예요. 이 계산을 1초에 수천 번 해서 그림을 그려요. // How does ultrasound measure distance? :: By echo. Sound travels about 1540 m/s in the body. Back in 0.0001 s means 0.154 m there and back, so half, 7.7 cm, one way. Thousands of these per second build the image.
? 방사선이 해롭다면서 왜 찍나요? :: 이익과 위험을 견줘요. 가슴 X선 한 번은 며칠 동안 자연에서 받는 양과 비슷해요. 부러진 뼈나 폐렴을 놓치는 위험이 훨씬 커요. 임신처럼 위험이 큰 때에는 초음파를 써요. // If radiation is harmful, why use it? :: We weigh benefit and risk. One chest X-ray is about a few days of natural background, while missing a fracture or pneumonia is far riskier. In pregnancy, ultrasound is used instead.

@snc2d-c
#1
? 이온은 왜 8개를 좋아하나요? :: '좋아한다'기보다 그 상태에서 에너지가 가장 낮아요. 공이 골짜기 바닥에서 멈추는 것과 같아요. 나트륨이 1개를 내놓기는 쉽지만, 안쪽 꽉 찬 껍질에서 하나를 더 떼려면 9배쯤 힘들어요. // Why do ions "like" eight electrons? :: It is the lowest-energy state, like a ball at the bottom of a valley. Sodium gives up one easily, but removing another from the full inner shell takes about 9 times the energy.
= 전하의 합 = 0 → 화학식 // total charge = 0 → formula :: 이온 화합물의 식 만들기 // Building ionic formulas
" +와 −가 같아지는 가장 작은 개수를 찾아요. 최소공배수 문제와 똑같아요. // Find the smallest numbers that make plus equal minus: a lowest common multiple problem.
% Al → Al³⁺ + 3e⁻ :: 알루미늄은 바깥 전자 3개를 내놓아 +3이 돼요. // Aluminum gives up 3 outer electrons.
% O + 2e⁻ → O²⁻ :: 산소는 6개에서 8개가 되려고 2개를 받아 −2가 돼요. // Oxygen takes 2 to go from 6 to 8.
% 3과 2의 최소공배수 = 6 // LCM of 3 and 2 = 6 :: 내놓은 수와 받은 수가 6으로 같으면 남는 전자가 없어요. // With 6 given and 6 taken, no electrons are left over.
% 2 × (+3) + 3 × (−2) = 0 → Al₂O₃ :: +3이 2개, −2가 3개예요. // Two of +3 and three of −2.
% Al³⁺, O²⁻ → Al₂O₃ :: 그래서 전하의 숫자를 서로 엇갈려 아래에 적는 빠른 방법이 맞아요. // This is why the criss-cross shortcut works.
> Mg²⁺와 O²⁻: 엇갈리면 Mg₂O₂지만 2로 나눠 MgO예요. 가장 작은 비로 써요. // Mg²⁺ and O²⁻: criss-cross gives Mg₂O₂, which reduces to MgO.
! OH⁻나 NO₃⁻ 같은 묶음이 둘 이상이면 괄호를 써요: Ca(OH)₂예요. CaOH₂라고 쓰면 산소가 하나뿐이에요. // Use brackets for two or more groups such as OH⁻ or NO₃⁻: Ca(OH)₂. CaOH₂ would have only one oxygen.
, e⁻ :: 전자 하나 // one electron
#2
? 종이가 타면 가벼워지는데 질량이 보존된 건가요? :: 이산화 탄소와 수증기로 날아간 것까지 모으면 똑같아요. 오히려 공기의 산소가 더해져서, 나온 것을 다 재면 처음 종이보다 무거워요. // Paper gets lighter when burned, so is mass conserved? :: Yes, once you collect the CO₂ and water vapour that left. Because oxygen from the air joined in, the products weigh more than the paper did.
= 2H₂ + O₂ → 2H₂O :: 계수 맞추기 // Balancing equations
" 레고로 다시 조립하는 일이에요. 조각은 같고 모양만 달라져요. // It is rebuilding with the same bricks: same pieces, new shapes.
% H₂ + O₂ → H₂O :: 먼저 물질의 식을 바르게 써요. H 2 = 2, O 2 ≠ 1이라 산소가 안 맞아요. // Write correct formulas first. H: 2 = 2, but O: 2 ≠ 1.
% H₂ + O₂ → 2H₂O :: 오른쪽 산소를 2개로 하려고 물을 2개로 해요. 이제 O는 2 = 2인데 H가 2 ≠ 4예요. // Make 2 water molecules for 2 oxygens. Now O: 2 = 2 but H: 2 ≠ 4.
% 2H₂ + O₂ → 2H₂O :: 왼쪽 수소를 2개로 하면 H 4 = 4예요. 끝! // Make 2 hydrogens: H 4 = 4. Done!
> 질량으로도 확인해요: 2 × 2 + 32 = 36, 2 × 18 = 36이에요. // Check with masses: 2 × 2 + 32 = 36 and 2 × 18 = 36.
! H₂O를 H₂O₂로 바꾸면 원자 수는 맞지만 물이 아니라 과산화 수소예요. 아래 숫자는 절대 건드리지 않아요. // Changing H₂O to H₂O₂ balances atoms but makes hydrogen peroxide. Never touch the small numbers.
= CH₄ + 2O₂ → CO₂ + 2H₂O :: 연소 반응 맞추기 // Balancing a combustion
" C → H → O 차례로 맞추면 헤매지 않아요. // Balance C, then H, then O.
% C: 1 = 1 → CO₂ :: 탄소 하나니 CO₂도 하나예요. // One carbon, one CO₂.
% H: 4 → 2H₂O :: 수소 4개는 물 2개로 가요. // Four hydrogens make 2 water molecules.
% O (오른쪽) = 2 + 2 = 4 → 2O₂ // O (right) = 2 + 2 = 4 → 2O₂ :: 산소는 마지막에. O₂만으로 되어 있어 고쳐도 다른 원소가 흔들리지 않아요. // Oxygen last: O₂ holds only oxygen, so changing it disturbs nothing else.
> C₂H₆이면 산소가 7개라 7/2 O₂예요. 전체에 2를 곱해 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O로 써요. // For C₂H₆ you need 7 oxygens, 7/2 O₂. Double everything: 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O.
, C  H  O :: 탄소 원자의 수, 수소 원자의 수, 산소 원자의 수 // number of carbon atoms, number of hydrogen atoms, number of oxygen atoms
#3
? 식을 보고 종류를 어떻게 빨리 알아보나요? :: 왼쪽부터 세요. 왼쪽이 하나면 분해, 오른쪽이 하나면 합성, 왼쪽에 원소 하나와 화합물 하나면 단일 치환, 화합물 둘이면 이중 치환이에요. 산소와 만나 CO₂와 물이 나오면 연소예요. // How do I spot the type quickly? :: Count. One thing on the left is decomposition; one on the right, synthesis; an element plus a compound, single displacement; two compounds, double displacement. With O₂ giving CO₂ and water, combustion.
? 철못은 황산 구리에서 붉어지는데 구리는 황산 철에서 왜 그대로인가요? :: 철이 구리보다 전자를 더 쉽게 내놓아서예요. 센 쪽이 약한 쪽을 밀어낼 수는 있어도 거꾸로는 안 돼요. 금속의 활동도 차례가 이 순위표예요. // Why does iron plate with copper in copper sulfate, but not the reverse? :: Iron gives up electrons more readily. The more active metal displaces the less active, never the reverse. The activity series is the ranking.
? 물이 끓을 때도 기체가 나오는데 화학 변화인가요? :: 아니에요. 새 물질이 생겼는지를 봐요. 끓을 때 나온 기체를 식히면 다시 물이에요. 베이킹 소다와 식초에서 나온 기체는 식혀도 식초로 돌아가지 않아요. // Boiling releases gas, so is it chemical? :: No. Ask if a new substance formed. Steam cools back to water. Gas from baking soda and vinegar never turns back into vinegar.
#4
? 약한 산도 위험할 수 있나요? :: 세기와 농도는 달라요. 세기는 몇 %가 H⁺를 내놓느냐, 농도는 얼마나 많이 녹아 있느냐예요. 진한 아세트산은 약산이지만 살을 상하게 하고, 아주 묽은 염산은 강산이지만 덜 위험해요. // Can a weak acid be dangerous? :: Strength is the share that releases H⁺; concentration is how much is dissolved. Concentrated acetic acid is weak yet burns skin, while very dilute hydrochloric acid is strong yet less harmful.
= HCl + NaOH → NaCl + H₂O :: 중화 반응 // Neutralization
" 산의 H⁺와 염기의 OH⁻가 만나 물이 되고, 남은 둘이 소금이 돼요. // The acid's H⁺ and base's OH⁻ make water; the leftovers make a salt.
% HCl → H⁺ + Cl⁻ :: 산이 물에서 갈라져요. // The acid splits in water.
% NaOH → Na⁺ + OH⁻ :: 염기도 갈라져요. // So does the base.
% H⁺ + OH⁻ → H₂O :: 신맛의 주인공과 미끈거림의 주인공이 만나 둘 다 사라져요. // The two active ions meet and both vanish.
% Na⁺ + Cl⁻ → NaCl :: 남은 둘은 물속에 있다가 물을 말리면 소금으로 굳어요. // The rest stay dissolved and form salt when the water dries.
> H₂SO₄에는 H⁺가 2개라 NaOH도 2개 필요해요: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. // H₂SO₄ has two H⁺, so it needs 2 NaOH: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O.
= 산성의 배수 = 10^(ΔpH) // times more acidic = 10^(ΔpH) :: pH 차이가 뜻하는 것 // What a pH difference means
" pH가 1 내려갈 때마다 H⁺가 10배예요. 그래서 차이만큼 10을 곱해요. // Each drop of 1 means 10 times the H⁺, so multiply by 10 for each step.
% pH 5: H⁺ = {1|100 000} = 10^-5 mol/L :: pH는 1 뒤에 0이 몇 개인 수로 나눴는지예요. // pH counts the zeros in the number we divide by.
% pH 3: H⁺ = {1|1000} = 10^-3 mol/L :: 나누는 수가 작아 H⁺는 더 많아요. // Dividing by less leaves more H⁺.
% {10^-3|10^-5} = {100 000|1000} = 100 = 10^2 :: 견주면 100배예요. 차이 5 − 3 = 2가 10 위에 올라가요. // Comparing gives 100 times. The difference 5 − 3 = 2 becomes the exponent.
> 비가 pH 5.6에서 4.6이 되면 산성이 10배, 3.6이면 100배예요. // Rain going from pH 5.6 to 4.6 is 10 times as acidic; at 3.6, 100 times.
! 'pH 3은 pH 6보다 2배 산성'이 아니에요. 10 × 10 × 10 = 1000배예요. // pH 3 is not twice as acidic as pH 6. It is 10 × 10 × 10 = 1000 times.
, ΔpH  H⁺  OH⁻  mol/L :: pH의 차이, 수소 이온, 수산화 이온, 1 L에 녹은 양(몰) // difference in pH, hydrogen ion, hydroxide ion, amount per litre (moles)
#5
? 왜 '산을 물에' 넣나요? :: 섞을 때 나는 열은 같지만, 그 열을 받아 줄 물이 많으냐 적으냐가 달라요. 물이 많으면 조금 따뜻해질 뿐이고, 산 위에 떨어진 물방울은 순식간에 끓어 산을 튀겨요. // Why acid into water? :: The heat is the same; what matters is how much water takes it. Plenty of water just warms. A drop of water landing on acid boils instantly and spatters it.
? 화학 물질이 눈에 들어가면 가장 먼저 무엇을 하나요? :: 바로 물로 15분 이상 씻어요. 무슨 물질인지 찾는 것보다 먼저예요. 상처는 닿아 있는 시간이 길수록 깊어져요. 산을 염기로 중화하려 하면 열이 나서 더 다쳐요. // What comes first if a chemical gets in my eye? :: Rinse at once for at least 15 minutes, before looking anything up. Damage deepens with contact time. Never neutralize with a base; the heat adds injury.
? WHMIS 그림표는 어떻게 외우나요? :: 그림이 곧 뜻이에요. 불꽃은 타는 것, 동그라미 위의 불꽃은 남을 더 잘 타게 하는 산화제, 손에 떨어지는 액체는 부식성, 해골은 적은 양으로도 독한 것이에요. 비슷한 두 불꽃만 따로 외워 두세요. // How do I learn WHMIS symbols? :: The picture is the meaning. Flame: burns. Flame over circle: oxidizer, helps others burn. Liquid on a hand: corrosive. Skull: toxic in small amounts. Learn the two flames as a pair.

@snc2d-d
#1
? 오늘 추운데 지구 온난화가 맞나요? :: 날씨는 오늘의 기분, 기후는 성격이에요. 하루 슬프다고 어두운 사람이 아니듯, 추운 하루가 30년의 평균을 뒤집지 못해요. // It's cold today, so is warming real? :: Weather is a mood, climate a personality. One sad day does not make a gloomy person, and one cold day does not cancel a 30-year average.
? 같은 위도인데 밴쿠버는 왜 위니펙보다 겨울이 따뜻한가요? :: 물은 흙보다 천천히 데워지고 천천히 식어요. 바다가 여름의 열을 저금했다가 겨울에 꺼내 주고, 서쪽 바람이 그 따뜻한 공기를 실어 와요. 내륙에는 그런 저금통이 없어요. // Why is Vancouver milder in winter than Winnipeg at a similar latitude? :: Water warms and cools slowly. The ocean saves summer heat and gives it back in winter, and westerly winds bring it ashore. The interior has no such bank.
= T = T₀ − 6.5 × {h|1000} :: 높이와 기온 // Temperature and altitude
" 1000 m 오를 때마다 6.5 °C씩 빼요. // Subtract 6.5 °C for every 1000 m climbed.
% 1000 m → −6.5 °C :: 여러 곳에서 잰 평균이에요. // An average of many measurements.
% h m = {h|1000}번의 1000 m // h m = {h|1000} lots of 1000 m :: 몇 번 오르는지 나눠서 구해요. // Divide to find how many lots.
% 내려간 온도 = 6.5 × {h|1000} // drop = 6.5 × {h|1000} :: 한 번에 6.5도씩 그 횟수만큼이에요. // 6.5 degrees for each lot.
% T = T₀ − 6.5 × {h|1000} :: 처음 기온에서 빼요. // Subtract from the starting temperature.
> 아래가 20 °C일 때 3000 m 산꼭대기: 20 − 6.5 × 3 = 0.5 °C예요. 여름에도 겉옷이 필요해요. // At the foot 20 °C; at 3000 m: 20 − 6.5 × 3 = 0.5 °C. Bring a jacket even in summer.
, T  T₀  h :: 높은 곳의 기온, 아래의 기온, 올라간 높이(m) // temperature up high, temperature at the bottom, height climbed (m)
#2
? 욕조로 에너지 균형을 설명하면? :: 수도꼭지는 햇빛, 배수구는 우주로 나가는 적외선, 물 높이는 온도예요. 온실 기체는 배수구를 조금 막아요. 물이 차오르다 수압이 커져 다시 나가는 양이 같아지면, 더 높은 곳에서 멈춰요. // Can I picture the energy balance as a bathtub? :: The tap is sunlight, the drain infrared to space, the water level temperature. Greenhouse gases partly block the drain. The level rises until the flow out matches again, at a higher level.
? 온실 효과는 나쁜 것인가요? :: 없으면 지구는 평균 −18 °C인 얼음 공이에요. 자연의 온실 효과가 약 33 °C를 올려 +15 °C로 만들어 줬어요. 문제는 사람이 짧은 시간에 더 세게 만드는 거예요. // Is the greenhouse effect bad? :: Without it Earth would average −18 °C. The natural effect adds about 33 °C, giving +15 °C. The problem is people strengthening it quickly.
= 흡수한 햇빛 = S × (1 − α) // sunlight absorbed = S × (1 − α) :: 알베도 // Albedo
" 받은 것에서 되돌려 보낸 것을 뺀 나머지가 땅을 데워요. // What arrives minus what is reflected warms the ground.
% 반사한 햇빛 = S × α // reflected = S × α :: 알베도 α는 반사한 비율이에요. 0.80이면 80%예요. // Albedo α is the reflected fraction; 0.80 is 80%.
% 흡수한 햇빛 = S − S × α // absorbed = S − S × α :: 통과하지 못하니 나머지는 모두 흡수돼요. // Nothing passes through the ground, so the rest is absorbed.
% 흡수한 햇빛 = S × (1 − α) // absorbed = S × (1 − α) :: 공통인 S로 묶어요. // Factor out S.
> 햇빛 200 W/m²: 눈(α = 0.80)은 40, 바다(α = 0.10)는 180 W/m²를 흡수해요. 얼음이 녹으면 4.5배를 받아들여요. // With 200 W/m²: snow (α = 0.80) absorbs 40, sea (α = 0.10) absorbs 180 W/m². Melting ice means 4.5 times the absorption.
, S  α :: 들어온 햇빛의 세기(W/m²), 알베도 // incoming sunlight (W/m²), albedo
#3
? 양의 되먹임이 있으면 지구가 끝없이 더워지나요? :: 아니에요. 더워질수록 지구가 내보내는 적외선도 많아져요. 이것이 아주 센 음의 되먹임이라 어딘가에서 멈춰요. 양의 되먹임은 멈추는 곳을 더 높게 만들어요. // Does positive feedback mean endless warming? :: No. A warmer Earth emits more infrared, a strong negative feedback, so warming stops somewhere. Positive feedbacks raise where it stops.
? 되먹임이 양인지 음인지 어떻게 정하나요? :: 고리를 한 바퀴 돌아요. '더워짐 → 얼음 녹음 → 어두워짐 → 더 흡수 → 더워짐'이면 처음과 같은 방향이라 양이에요. '더워짐 → … → 식음'이면 음이에요. 화살표를 끝까지 그리면 틀리지 않아요. // How do I decide the sign? :: Go once around the loop. "Warmer → ice melts → darker → absorbs more → warmer" matches the start: positive. "Warmer → … → cooler": negative. Draw every arrow.
? 구름은 덥게 하나요, 식히나요? :: 둘 다예요. 낮고 두꺼운 구름은 햇빛을 되돌려 식히고, 높고 얇은 구름은 적외선을 붙들어 덥게 해요. 그래서 구름은 기후 예측에서 가장 어려운 부분이에요. // Do clouds warm or cool? :: Both. Low, thick clouds reflect sunlight and cool; high, thin clouds trap infrared and warm. That makes clouds the hardest part of climate prediction.
#4
? 옛날 기후도 바뀌었는데 왜 지금은 사람 탓인가요? :: 옛날에 자연히 산불이 났다고 해서 이번 산불이 방화가 아니라는 뜻은 아니에요. 증거를 봐야 해요. 늘어난 CO₂의 탄소에는 화석 연료의 '지문'(탄소-13이 적고 탄소-14가 없음)이 있어요. // Climate changed before, so why blame people now? :: Natural fires in the past do not prove this one was not arson. Look at evidence: the added CO₂ carries the fingerprint of fossil fuels (little carbon-13, no carbon-14).
? 태양 탓이 아니라는 또 다른 증거는? :: 태양이 원인이라면 대기의 위아래가 모두 더워져야 해요. 실제로는 아래(대류권)는 더워지고 위(성층권)는 식었어요. 담요가 두꺼워진 때에 나타나는 모습이에요. // Is there other evidence it is not the Sun? :: A brighter Sun would warm the whole atmosphere. Instead the lower part warmed and the stratosphere cooled, just what a thicker "blanket" does.
? 나 한 사람이 바꾸는 것이 의미가 있나요? :: 개인의 선택과 큰 제도는 서로를 밀어 줘요. 난방, 이동, 먹거리처럼 큰 것부터 바꾸는 편이 빨대 하나보다 효과가 커요. 숫자로 견줘 보는 것이 과학적인 답이에요. // Does one person matter? :: Personal choices and large policies push each other. Start with the big items, heating, travel and food, rather than one straw. Comparing numbers is the scientific answer.

@snc2d-e
#1
? 색은 물체에 있는 건가요? :: 물체가 되돌려 보낸 빛에 있어요. 빨간 사과는 빨강을 반사하고 나머지를 흡수해요. 초록빛만 비추면 반사할 빨강이 없어서 거의 검게 보여요. // Is colour in the object? :: It is in the light sent back. A red apple reflects red and absorbs the rest. Under pure green light there is no red to reflect, so it looks nearly black.
? 라디오파도 빛인가요? :: 같은 가족이에요. 파장만 달라서 라디오파는 수 m, 눈에 보이는 빛은 1 mm의 2000분의 1쯤이에요. 모두 같은 속력으로 가요. // Are radio waves light? :: Same family. Only the wavelength differs: metres for radio, about 1/2000 mm for visible light. All travel at the same speed.
= c = fλ :: 빛의 속력, 진동수, 파장 // Speed, frequency and wavelength of light
" 1초에 f번 흔들리고, 한 번에 λ만큼 나아가니, 1초에 f × λ를 가요. 걸음 수 × 보폭과 같아요. // It vibrates f times a second and moves λ each time: steps per second × step length.
~pf wave
% v = {거리|시간} // v = {distance|time} :: 속력의 뜻이에요. // The meaning of speed.
% v = {λ|T} :: 한 번 흔들리는 시간 T 동안 물결 하나만큼 나아가요. // In one vibration time T the wave moves one wavelength.
% f = {1|T} :: 한 번에 0.5초면 1초에 2번이에요. // If one takes 0.5 s, there are 2 per second.
% v = fλ → c = fλ :: 1/T을 f로 바꿔요. 빛은 속력을 c라고 써요. // Replace 1/T with f. For light the speed is called c.
% λ = {c|f} :: c가 정해져 있어서 진동수가 2배면 파장은 절반이에요. // c is fixed, so double the frequency halves the wavelength.
> 초록빛 λ = 500 nm = 5.00 × 10⁻⁷ m: f = 3.00 × 10⁸ ÷ 5.00 × 10⁻⁷ = 6.00 × 10¹⁴ Hz, 1초에 600조 번이에요. // Green, λ = 500 nm = 5.00 × 10⁻⁷ m: f = 3.00 × 10⁸ ÷ 5.00 × 10⁻⁷ = 6.00 × 10¹⁴ Hz, 600 trillion times a second.
. (1/s) × m = m/s. 속력의 단위가 나와요. // (1/s) × m = m/s, the unit of speed.
, c  v  f  λ  fλ  T :: 빛의 속력, 물결의 속력, 1초에 흔들리는 수(Hz), 물결 하나의 길이, 그 곱, 한 번 흔들리는 시간 // speed of light, speed of the wave, vibrations per second (Hz), length of one wave, their product, time for one vibration
#2
? 거울은 왜 왼쪽과 오른쪽을 바꾸는데 위아래는 그대로인가요? :: 사실 거울이 바꾸는 것은 앞과 뒤예요. 얼굴의 앞이 뒤를 향하게 할 뿐이에요. 우리가 그 모습을 '돌아선 사람'으로 상상해서 왼쪽 오른쪽이 바뀌었다고 느껴요. // Why does a mirror swap left and right but not up and down? :: It really swaps front and back. We imagine a person who turned around, so it seems left and right switched.
? 종이도 빛을 반사하는데 왜 얼굴이 안 비치나요? :: 종이의 겉은 울퉁불퉁해서 빛이 사방으로 흩어져요. 빛 하나하나는 여전히 반사 법칙을 지켜요. 물결치는 호수에 산이 안 비치는 것과 같아요. // Paper reflects light, so why no face? :: Its surface is rough, so light scatters in all directions, though each ray obeys the law. A rippled lake does not mirror a mountain either.
= θᵢ = θᵣ :: 반사의 법칙과 거울 속 거리 // The law of reflection and image distance
" 공이 바닥에서 튀듯, 들어온 각 그대로 반대쪽으로 나가요. 그러면 상은 거울 뒤 같은 거리에 있어요. // Like a bouncing ball, light leaves at the angle it came in, and the image sits just as far behind the mirror.
~pf mirror
% θᵢ = θᵣ :: 여러 각으로 재면 언제나 같아요. 각은 거울 면이 아니라 법선에서 재요. // Measured at any angle they match. Measure from the normal, not the mirror.
% 나간 빛을 거울 뒤로 똑바로 이어요 // extend the reflected ray straight back :: 우리 눈은 빛이 곧게 왔다고 믿어요. 그래서 빛이 나온 것처럼 보이는 곳에 상이 있어요. // Our eyes assume light came straight, so the image is where rays seem to start.
% 거울 앞 삼각형과 뒤 삼각형이 합동 // triangles in front and behind are congruent :: 거울에 닿는 변이 같고, 그 양 끝의 각이 직각과 (90° − θ)로 같아요. // They share the side along the mirror, with equal angles (90° and 90° − θ) at both ends.
% d₀ = dᵢ :: 합동이니 물체와 거울, 상과 거울의 거리가 같아요. // Congruent triangles have equal sides, so the distances match.
> 거울 앞 1.5 m에 서면 상은 1.5 m 뒤, 나와는 3.0 m 떨어져 있어요. 1 m 다가가면 나와 상은 2 m 가까워져요. // Stand 1.5 m away: the image is 1.5 m behind, 3.0 m from you. Step 1 m closer and the gap shrinks 2 m.
! 거울 면과 이루는 각이 30°라고 주면 입사각은 90 − 30 = 60°예요. // If told the angle with the mirror is 30°, the angle of incidence is 90 − 30 = 60°.
, θ  θᵢ  θᵣ  d₀  dᵢ :: 각, 들어온 각, 나간 각, 물체와 거울의 거리, 상과 거울의 거리 // angle, angle of incidence, angle of reflection, object distance, image distance
#3
? 물속 동전은 왜 떠 보이나요? :: 물에서 나온 빛이 법선에서 멀어지며 꺾이는데, 눈은 곧게 왔다고 믿어요. 그 선을 물속으로 이으면 실제보다 얕은 곳이에요. 수영장이 보기보다 깊은 까닭이에요. // Why does a coin in water look raised? :: Light bends away from the normal as it leaves the water, but the eye assumes a straight path, leading to a shallower spot. That is why pools are deeper than they look.
= n = {c|v} :: 굴절률 // Index of refraction
" 진공에서보다 몇 배 느려지는지예요. // How many times slower than in a vacuum.
% v = {c|n} :: 물(n = 1.33)이면 3.00 × 10⁸ ÷ 1.33 = 2.26 × 10⁸ m/s예요. // In water (n = 1.33): 3.00 × 10⁸ ÷ 1.33 = 2.26 × 10⁸ m/s.
% nv = c :: 어느 물질에서나 n과 v를 곱하면 c예요. // In any material n times v is c.
% n₁v₁ = n₂v₂ → {v₁|v₂} = {n₂|n₁} :: 그래서 두 물질의 속력의 비는 굴절률의 비를 뒤집은 거예요. 다음 증명에 써요. // So the speed ratio is the flipped index ratio. We use this next.
> 빛의 속력이 2.00 × 10⁸ m/s인 유리: n = 3.00 ÷ 2.00 = 1.50이에요. // Glass with v = 2.00 × 10⁸ m/s: n = 3.00 ÷ 2.00 = 1.50.
! n은 1보다 작을 수 없어요. 작게 나오면 뒤집어 나눈 거예요. // n is never below 1. If it is, you divided upside down.
= n₁ sin θ₁ = n₂ sin θ₂ :: 스넬의 법칙 // Snell's law
" 빛의 앞줄(파면)이 비스듬히 들어가면, 같은 시간에 느린 쪽은 조금밖에 못 가서 줄이 꺾여요. // When a wavefront enters at a slant, the slow side covers less in the same time, so the line bends.
~pf snell
% 위: v₁t, 아래: v₂t // above: v₁t, below: v₂t :: 파면의 한쪽 끝이 경계에 닿은 순간부터 다른 쪽 끝이 닿을 때까지를 시간 t라고 해요. 그동안 위에서는 v₁t, 아래에서는 v₂t를 가요. // Let t run from when one end of the front touches until the other does. Above, light goes v₁t; below, v₂t.
% sin θ₁ = {v₁t|L}, sin θ₂ = {v₂t|L} :: 두 직각삼각형이 경계면의 길이 L을 빗변으로 함께 써요. 사인은 마주 보는 변 ÷ 빗변이에요. // Two right triangles share the hypotenuse L along the boundary. Sine is opposite ÷ hypotenuse.
% {sin θ₁|sin θ₂} = {v₁t|v₂t} = {v₁|v₂} :: 나누면 L과 t가 지워져요. // Dividing cancels L and t.
% {sin θ₁|sin θ₂} = {n₂|n₁} :: 앞에서 구한 속력의 비를 넣어요. // Use the speed ratio found above.
% n₁ sin θ₁ = n₂ sin θ₂ :: 엇갈려 곱해요. // Cross-multiply.
> 공기에서 물로 40°: sin θ₂ = 1.00 × 0.643 ÷ 1.33 = 0.483, θ₂ = 28.9°예요. 느려졌으니 40°보다 작아야 맞아요. // Air to water at 40°: sin θ₂ = 1.00 × 0.643 ÷ 1.33 = 0.483, θ₂ = 28.9°. It slowed, so less than 40° is right.
! 각은 늘 법선에서 재요. 계산기가 '도(DEG)'로 되어 있는지도 확인해요. // Always measure from the normal, and check that the calculator is in degrees.
= sin θ_c = {n₂|n₁} :: 임계각 // The critical angle
" 나간 빛이 면에 딱 붙어 눕는(90°) 순간의 들어온 각이에요. // The incoming angle at which the outgoing ray just lies along the surface (90°).
% n₁ sin θ_c = n₂ sin 90° :: 나가는 각에 90°를 넣어요. // Put 90° for the outgoing angle.
% sin 90° = 1 :: 사인은 1보다 커질 수 없어요. 그래서 이보다 큰 각에서는 답이 없고 빛은 나가지 못해요. // Sine cannot exceed 1, so for larger angles there is no solution and light cannot leave.
% sin θ_c = {n₂|n₁} :: n₁로 나눠요. // Divide by n₁.
> 물에서 공기: 1.00 ÷ 1.33 = 0.752, θ_c = 48.8°. 다이아몬드는 1.00 ÷ 2.42 = 0.413이라 24.4°뿐이어서 빛이 안에서 여러 번 튕겨 반짝여요. // Water to air: 1.00 ÷ 1.33 = 0.752, θ_c = 48.8°. For diamond, 1.00 ÷ 2.42 = 0.413, only 24.4°, so light bounces inside many times and sparkles.
, c ; v ; n ; nv ; v₁  v₂ ; n₁  n₂ ; θ₁ ; θ₂ ; t ; L ; v₁t  v₂t ; θ_c :: 진공에서 빛의 속력, 물질에서의 속력, 굴절률, 그 곱, 두 물질의 속력, 두 물질의 굴절률, 들어온 각, 꺾인 각, 시간, 경계면의 길이, 그동안 간 거리, 임계각 // speed in vacuum, speed in material, index, product, speeds in the two materials, their indices, incoming angle, refracted angle, time, length along the boundary, distances covered, critical angle
#4
? 렌즈의 절반을 가리면 상도 절반만 보이나요? :: 아니에요. 전체가 보이고 어두워지기만 해요. 물체의 한 점에서 나온 빛은 렌즈의 모든 곳을 지나 한 점에 모여요. 절반을 막아도 나머지 빛이 그 점에 닿아요. // If I cover half a lens, do I lose half the image? :: No, you see all of it, dimmer. Light from each point passes through every part of the lens and meets at one point; the uncovered half still gets there.
= {1|f} = {1|d₀} + {1|dᵢ}, M = {hᵢ|h₀} = −{dᵢ|d₀} :: 얇은 렌즈의 식 // The thin lens equation
" 두 쌍의 닮은 삼각형에서 나와요. 모양이 같은 삼각형은 변의 비도 같다는 것만 쓰면 돼요. // It comes from two pairs of similar triangles: same shape, same ratios.
~pf lens
% {hᵢ|h₀} = {dᵢ|d₀} :: 렌즈 가운데를 지나는 빛은 곧게 가요. 양쪽에 생긴 두 직각삼각형은 각이 같아 닮았어요. 여기서는 크기만 봐요. // The ray through the centre goes straight. The right triangles on each side have equal angles, so they are similar. (Sizes only here.)
% {hᵢ|h₀} = {dᵢ − f|f} :: 나란히 들어간 빛은 초점 F를 지나요. F에서 만나는 두 삼각형도 닮았어요. 하나는 밑변이 f이고 높이가 h₀, 다른 하나는 밑변이 dᵢ − f이고 높이가 hᵢ예요. // A parallel ray passes through F. The two triangles meeting at F are similar: base f and height h₀, base dᵢ − f and height hᵢ.
% {dᵢ|d₀} = {dᵢ − f|f} :: 왼쪽이 같으니 오른쪽끼리 같아요. // The left sides match, so the right sides do.
% {dᵢ|d₀} = {dᵢ|f} − 1 :: 분수를 둘로 나눠요. f ÷ f = 1이에요. // Split the fraction; f ÷ f = 1.
% {1|d₀} = {1|f} − {1|dᵢ} :: 모두 dᵢ로 나눠요. // Divide everything by dᵢ.
% {1|f} = {1|d₀} + {1|dᵢ} :: 1/dᵢ를 왼쪽으로 옮겨요. 끝! // Move 1/dᵢ across. Done!
% M = −{dᵢ|d₀} :: 실상은 거꾸로 서니 뒤집혔다는 표시로 −를 붙여요. // A real image is upside down, so a minus sign marks it.
> f = 10 cm, d₀ = 30 cm: 1/dᵢ = 1/10 − 1/30 = 2/30이라 dᵢ = 15 cm, M = −15/30 = −0.50. 절반 크기로 거꾸로 맺혀요. // f = 10 cm, d₀ = 30 cm: 1/dᵢ = 1/10 − 1/30 = 2/30, so dᵢ = 15 cm and M = −15/30 = −0.50: half size, inverted.
* 돋보기: d₀ = 6 cm(f보다 가까움)이면 1/dᵢ = 1/10 − 1/6 = −1/15, dᵢ = −15 cm, M = +2.5. 똑바로 2.5배 큰 허상이에요. // Magnifying glass: d₀ = 6 cm (inside f) gives 1/dᵢ = 1/10 − 1/6 = −1/15, dᵢ = −15 cm, M = +2.5: upright, virtual, 2.5 times larger.
! 1/dᵢ를 구한 다음 꼭 뒤집어요. 2/30에서 멈추지 않아요. // Remember to flip 1/dᵢ. Do not stop at 2/30.
, f  d₀  dᵢ  h₀  hᵢ  M  F :: 초점 거리, 물체와 렌즈의 거리, 상과 렌즈의 거리, 물체의 키, 상의 키, 배율, 초점 // focal length, object distance, image distance, object height, image height, magnification, focal point
#5
? 형광과 인광은 무엇이 다른가요? :: 둘 다 빛을 받아 다시 내요. 형광은 불을 끄면 바로 멈추고, 인광은 에너지를 붙들었다 천천히 내놓아 천장의 야광 별처럼 한동안 빛나요. // How do fluorescence and phosphorescence differ? :: Both absorb light and re-emit it. Fluorescence stops when the light goes off; phosphorescence lets energy out slowly, like glow stars on a ceiling.
? 백열전구는 왜 사라져 가나요? :: 필라멘트를 2500 °C쯤으로 달궈 빛을 내는데, 전기의 약 95%가 열이 돼요. LED는 열을 거치지 않고 전자가 바로 빛을 내서 같은 밝기에 전기를 5분의 1도 안 써요. // Why are incandescent bulbs disappearing? :: They heat a filament to about 2500 °C, and about 95% of the energy becomes heat. In LEDs electrons emit light directly, using less than a fifth of the electricity.
? 반딧불이는 왜 뜨겁지 않나요? :: 화학 반응의 에너지가 열이 아니라 거의 빛으로 나오기 때문이에요(생물 발광). 야광봉도 두 액체가 섞이며 나는 화학 발광이라 차가워요. // Why isn't a firefly hot? :: Its chemical reaction releases energy mostly as light rather than heat (bioluminescence). Glow sticks, mixing two liquids, are cool chemiluminescence too.
`);
