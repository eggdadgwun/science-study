/* Grade 12 생물 (SBI4U) 응용 카드. 형식은 js/apply.js 맨 위에 */
(window.APL = window.APL || []).push(String.raw`
@sbi4u-b
# 마라톤 30 km의 벽 // The wall at 30 km
k 1,5
~tab [저장 물질~Fuel store] | [에너지~Energy] | [함께 붙는 물~Water stored with it] ; [글리코젠~glycogen] | 17 kJ/g | [1 g에 약 3 g~about 3 g per gram] ; [지방~fat] | 37 kJ/g | [거의 없음~almost none]
S 마라톤(42.2 km) 선수가 30 km쯤에서 갑자기 다리가 무거워지는 일을 “벽에 부딪힌다”고 해요. 몸무게 70 kg인 선수의 간과 근육에는 글리코젠이 약 500 g 있고, 달리는 데는 1 km에 약 290 kJ가 들어요. // Marathon runners (42.2 km) often feel their legs suddenly turn heavy near 30 km. They call it “hitting the wall.” A 70 kg runner stores about 500 g of glycogen in liver and muscle, and running costs about 290 kJ per km.
? 글리코젠만 쓴다면 몇 km를 달릴 수 있을까요? 결과를 “벽”과 이어 보세요. // How far could the runner go on glycogen alone? Connect your answer to the wall.
- 저장된 에너지를 먼저 구한다 // First find the stored energy
- 1 km에 드는 에너지로 나눈다 // Divide by the energy used per km
> 500 × 17 = 8500 kJ :: 글리코젠은 포도당이 길게 이어진 다당류예요. 가수분해로 포도당을 떼어 내어 호흡에 써요. // Glycogen is a polysaccharide, a long chain of glucose. Hydrolysis frees the glucose for respiration.
> 8500 ÷ 290 ≈ 29 km :: 42.2 km에 못 미쳐요. 글리코젠이 바닥나는 곳이 벽이 나타나는 곳과 비슷해요. // This falls short of 42.2 km. Glycogen would run out near the place where the wall appears.
> 글리코젠 고갈 → 지방에 기댐 → 느려짐 || glycogen gone → rely on fat → slow down :: 지방은 많지만 꺼내어 쓰는 속도가 느려 빠르기를 지킬 수 없어요. // There is plenty of fat, but it cannot be used fast enough to hold the pace.
^ 전체에 드는 에너지는 290 × 42.2 ≈ 12 200 kJ예요. 8500은 그 70퍼센트이고 42.2 km의 70퍼센트도 약 29 km로 맞아요. // The whole race needs 290 × 42.2 ≈ 12 200 kJ. 8500 is 70 percent of that, and 70 percent of 42.2 km is also about 29 km.
? 같은 8500 kJ를 지방으로 저장하면 몇 g일까요? 글리코젠과 물의 질량과 견주어 보세요. // What mass of fat would store the same 8500 kJ? Compare it with the glycogen and its water.
> 8500 ÷ 37 ≈ 230 g :: 지방산에는 산화될 C−H 결합이 많아 1 g에 든 에너지가 두 배가 넘어요. // Fatty acids are rich in C−H bonds to oxidize, so each gram holds over twice the energy.
> 500 + 1500 = 2000 g :: 글리코젠은 −OH가 많아 물을 끌어안아요. 물까지 치면 지방의 거의 9배예요. // Glycogen has many −OH groups that hold water. With the water it is almost 9 times the mass of the fat.
? 그런데도 몸이 글리코젠을 따로 저장하는 까닭은 무엇일까요? // Why, then, does the body store glycogen at all?
> 가지가 많음 → 끝이 많음 → 빨리 분해 || many branches → many ends → fast release :: 효소가 여러 끝에서 한꺼번에 포도당을 떼어 내요. // Enzymes can cut glucose off many ends at once.
> 산소가 없어도 해당 과정에 쓰임 || usable in glycolysis without oxygen :: 지방은 산소가 있어야만 에너지를 내니, 전력 질주에는 글리코젠이 필요해요. // Fat gives energy only with oxygen, so a sprint depends on glycogen.
! 벽은 몸의 에너지가 모두 떨어진 것이라고 하기 → 지방은 많이 남아 있고 빨리 쓰는 글리코젠이 떨어진 것이에요 // The wall means the body is out of energy → Plenty of fat remains, and only the fast fuel, glycogen, has run low
* 글리코젠은 빨리 쓰는 지갑, 지방은 가볍고 큰 저금통이에요. // Glycogen is the quick wallet, and fat is the large, light savings account.
---
: 마라톤 선수들은 30킬로미터쯤에서 벽을 만난다고 해요. 진짜 벽은 없는데 무슨 일일까요? // Marathon runners say they hit a wall at about 30 kilometres. There is no real wall, so what is going on?
: 몸에는 연료가 두 가지 있어요. 빨리 꺼내 쓰는 글리코젠과, 많지만 느린 지방이에요. // The body has two fuels. One is glycogen, which is quick to use. The other is fat, which is plentiful but slow.
$ 500 × 17 = 8500 kJ :: 글리코젠 500그램에는 8500킬로줄이 들어 있어요. 꽤 많아 보이죠? // Five hundred grams of glycogen hold 8500 kilojoules. That sounds like a lot.
$ 8500 ÷ 290 ≈ 29 km :: 그런데 1킬로미터에 290킬로줄씩 쓰면 29킬로미터에서 바닥나요. 벽이 나타나는 바로 그곳이에요. // But at 290 kilojoules per kilometre, it runs out at 29 kilometres, just where the wall appears.
? 그럼 처음부터 가볍고 에너지도 많은 지방만 쓰면 안 될까요? // Then why not use only fat from the start, since it is light and full of energy?
: 지방은 꺼내는 데 시간이 걸리고 산소가 꼭 있어야 해요. 빨리 달리는 다리를 따라갈 수가 없어요. // Fat takes time to release and always needs oxygen. It cannot keep up with fast legs.
$ 8500 ÷ 37 ≈ 230 g :: 대신 같은 에너지를 230그램에 담을 수 있어요. 오래 저장하기에는 지방이 훨씬 가볍죠. // On the other hand, 230 grams of fat hold the same energy. For long storage, fat is far lighter.
: 그래서 선수들은 달리면서 당이 든 음료를 마셔 글리코젠을 아껴요. // That is why runners sip sugary drinks on the way, to spare their glycogen.
: 정리할게요. 분자의 구조가 쓰임을 정해요. 가지 많은 글리코젠은 빠르고, 기름진 지방은 가벼워요. // To sum up, structure decides use. Branched glycogen is fast, and oily fat is light.
# 부동액 중독을 효소로 막다 // Stopping antifreeze poisoning at the enzyme
k 3
~gr [부동액의 농도 (mmol/L)~antifreeze (mmol/L)] ; [독이 생기는 속도~rate of poison formation] ; [약 없음~no drug]= ~0,0 1,33 2,50 5,71 10,83 20,91 40,95 | [약 있음~with drug]= ~0,0 1,9 2,17 5,33 10,50 20,67 40,80
S 자동차 부동액의 에틸렌 글라이콜은 그 자체보다, 간의 효소(알코올 탈수소 효소)가 바꾸어 놓은 물질이 콩팥을 망가뜨려요. 병원에서는 이 효소의 활성 부위에 먼저 들어앉는 약을 주어요. 속도는 약이 없을 때의 최대를 100으로 나타냈어요. // The ethylene glycol in car antifreeze does most of its harm after a liver enzyme, alcohol dehydrogenase, turns it into substances that destroy the kidneys. Hospitals give a drug that takes the enzyme's active site first. Rates are shown relative to a maximum of 100 without the drug.
? 부동액이 2 mmol/L일 때 약은 독이 생기는 속도를 몇 퍼센트 줄이나요? 이 약은 어떤 종류의 저해제일까요? // At 2 mmol/L antifreeze, by what percent does the drug cut the rate of poison formation? What type of inhibitor is it?
- 같은 농도에서 두 곡선을 읽는다 // Read both curves at the same concentration
- 농도가 아주 높을 때 두 곡선이 만나는지 본다 // See whether the curves approach each other at high concentration
> 50 → 17 :: 약이 활성 부위를 차지해 부동액이 들어갈 자리가 줄었어요. // The drug occupies active sites, leaving fewer for the antifreeze.
> (50 − 17) ÷ 50 = 66% 감소 || (50 − 17) ÷ 50 = 66% lower :: 처음 값에 견주어 얼마나 줄었는지를 구해요. // The change is compared with the original value.
> 40 mmol/L에서 95와 80 → 가까워짐 || at 40 mmol/L: 95 and 80 → closing in :: 기질을 늘리면 저해가 풀리니 같은 자리를 다투는 경쟁적 저해제예요. // More substrate overcomes the drug, so they compete for the same site. It is a competitive inhibitor.
^ 비경쟁적 저해제라면 기질을 아무리 늘려도 최대 속도가 낮은 채로 평평해져요. 여기서는 계속 올라가요. // With a non-competitive inhibitor, the curve would level off at a lower maximum. Here it keeps climbing.
? 부동액을 아주 많이(20 mmol/L) 마신 환자에게는 약의 효과가 얼마나 될까요? 치료에 무엇을 더해야 할까요? // How well does the drug work in a patient with a very high level, 20 mmol/L? What should be added to the treatment?
> (91 − 67) ÷ 91 ≈ 26% :: 기질이 많으면 자리다툼에서 약이 밀려요. // With so much substrate, the drug loses the competition for sites.
> 투석으로 부동액을 걸러 냄 || remove antifreeze by dialysis :: 기질의 농도를 낮추면 약이 다시 잘 듣고, 독이 될 물질도 줄어요. // Lowering the substrate makes the drug work better and removes what would become poison.
? 효소를 막기만 하면 부동액은 어디로 갈까요? 약을 빨리 줄수록 좋은 까닭도 써 보세요. // If the enzyme is only blocked, where does the antifreeze go? Why must the drug be given early?
> 바뀌지 않은 채 오줌으로 나감 || leaves unchanged in urine :: 효소가 쉬는 동안 콩팥이 덜 해로운 원래 물질을 내보내요. // While the enzyme is idle, the kidneys remove the less harmful original substance.
> 이미 생긴 독은 막지 못함 || cannot undo poison already made :: 저해제는 앞으로 생길 것만 줄여요. // An inhibitor only reduces what would be made next.
! 저해제가 효소를 부순다고 하기 → 활성 부위를 잠시 차지할 뿐 효소는 그대로예요 // The inhibitor destroys the enzyme → It only occupies the active site for a time, and the enzyme is unharmed
* 기질을 늘려 이길 수 있으면 경쟁적 저해예요. // If more substrate can win, the inhibition is competitive.
---
: 부동액은 달콤해서 동물이나 아이가 모르고 마시는 일이 있어요. 그런데 진짜 독은 우리 몸이 만들어요. // Antifreeze tastes sweet, so pets and children sometimes swallow it. But the real poison is made by our own body.
: 간에 있는 효소가 부동액을 바꾸어 콩팥을 망가뜨리는 물질로 만들어요. 그렇다면 효소를 쉬게 하면 되겠죠? // An enzyme in the liver changes antifreeze into substances that ruin the kidneys. So what if we gave the enzyme a rest?
: 약은 부동액과 비슷하게 활성 부위에 꼭 들어맞아요. 의자에 먼저 앉아 버리는 거예요. // The drug fits the active site just as antifreeze does. It takes the seat first.
$ 50 → 17 :: 부동액이 적을 때는 독이 생기는 속도가 50에서 17로 뚝 떨어져요. // When there is little antifreeze, the rate drops sharply from 50 to 17.
? 그럼 부동액을 아주 많이 마셨다면 어떨까요? // What if someone drank a great deal of it?
$ 91 → 67 :: 의자를 노리는 손님이 너무 많아서 약이 자꾸 밀려나요. 그래서 91에서 67로 조금만 줄어요. // Too many customers want the seats, and the drug keeps getting pushed out. The rate falls only from 91 to 67.
: 이렇게 서로 자리를 다투는 것을 경쟁적 저해라고 해요. 투석으로 부동액을 걸러 내면 약이 다시 이겨요. // This contest for seats is competitive inhibition. If dialysis removes antifreeze, the drug starts winning again.
: 정리할게요. 두 곡선이 높은 농도에서 가까워지면 경쟁적 저해예요. 기질의 양이 승부를 정해요. // To sum up, if the curves close in at high concentration, the inhibition is competitive. The amount of substrate decides the contest.
# 땀이 유난히 짠 아기 // The baby with salty sweat
k 2,4,5
~tab [땀의 Cl⁻ (mmol/L)~Sweat Cl⁻ (mmol/L)] | [뜻~Meaning] ; [30 미만~under 30] | [낭성 섬유증일 가능성 낮음~cystic fibrosis unlikely] ; 30–59 | [더 검사함~more tests needed] ; [60 이상~60 or more] | [낭성 섬유증 가능성 높음~cystic fibrosis likely]
S 낭성 섬유증은 세포막의 염화 이온 통로(CFTR) 단백질이 제대로 일하지 못하는 유전병이에요. 가장 흔한 경우 아미노산 1480개 가운데 508번째 페닐알라닌 하나가 빠져 있어요. 어떤 아기의 땀에서 Cl⁻가 95 mmol/L로 나왔어요. // Cystic fibrosis is a genetic disease in which a chloride channel protein in the cell membrane, CFTR, does not work properly. In the most common form, just one of its 1480 amino acids, phenylalanine number 508, is missing. A baby's sweat has 95 mmol/L of Cl⁻.
? 아미노산 하나가 빠졌을 뿐인데 왜 통로가 사라지는지, 결과를 해석하며 설명해 보세요. // Interpret the result, and explain how losing one amino acid can remove the whole channel.
- 자료를 기준과 견준다 // Compare the result with the ranges
- 1차 구조에서 3차 구조, 세포 속 위치로 차례차례 따라간다 // Trace from primary structure to folding to place in the cell
> 95 ≥ 60 → 가능성 높음 || 95 ≥ 60 → likely :: 땀샘은 땀의 Cl⁻를 다시 거두어들이는데, 통로가 없으면 그대로 남아 땀이 짜요. // Sweat glands normally take Cl⁻ back. Without the channel, it stays in the sweat.
> 1차 구조 변화 → 3차 구조가 잘못 접힘 || changed primary structure → misfolded tertiary structure :: 소수성 페닐알라닌이 빠지면 사슬이 안쪽에서 서로 맞물리지 못해요. // Without that hydrophobic phenylalanine, parts of the chain do not pack together inside.
> 소포체에서 걸러져 분해됨 || held in the ER and broken down :: 소포체는 잘못 접힌 단백질을 골지체로 보내지 않아요. 그래서 막까지 가는 통로가 거의 없어요. // The ER does not pass misfolded protein to the Golgi, so few channels ever reach the membrane.
^ 빠진 것은 1480개 가운데 1개, 약 0.07퍼센트예요. 단백질에서는 얼마나 바뀌었는지보다 어디가 바뀌었는지가 중요해요. // Only 1 of 1480, about 0.07 percent, is missing. In a protein, where a change happens matters more than how large it is.
? 이 환자의 폐에서는 왜 점액이 끈끈해질까요? 물의 이동으로 설명해 보세요. // Why does mucus in the patient's lungs become thick? Explain using the movement of water.
> Cl⁻가 기도 쪽으로 못 나감 || Cl⁻ cannot move out to the airway :: 보통은 Cl⁻가 나가면 Na⁺도 따라 나가요. // Normally Na⁺ follows the Cl⁻ out.
> 삼투로 나오는 물이 적음 → 끈끈함 || less water follows by osmosis → sticky :: 물은 녹은 입자가 많은 쪽으로 가는데, 바깥에 이온이 적으니 물이 나오지 않아요. // Water moves toward more solute. With few ions outside, little water comes out.
? 어떤 약은 단백질이 바르게 접히도록 돕고, 다른 약은 막에 있는 통로를 더 오래 열어요. 이 환자에게 두 번째 약만 주면 어떨까요? // One drug helps the protein fold correctly. Another keeps channels in the membrane open longer. Would the second drug alone help this patient?
> 막에 통로가 거의 없음 → 효과 작음 || few channels in the membrane → little effect :: 열어 줄 문이 막에 있어야 여는 약이 들어요. // There must be doors in the membrane before a drug can hold them open.
> 두 약을 함께 → 도착한 뒤 열림 || both together → channels arrive, then open :: 실제로도 두 종류를 함께 써요. // In practice the two kinds are used together.
! 소금이 막을 그냥 지나간다고 하기 → 이온은 전하가 있어 통로 단백질이 있어야 지나가요 // Salt simply passes through the membrane → Ions are charged and need a channel protein
* 순서가 접힘을, 접힘이 위치와 기능을 정해요. // Sequence sets folding, and folding sets location and function.
---
: 옛 유럽에는 이마가 짠 아이는 오래 살지 못한다는 말이 있었어요. 그 말 속에 막 단백질 이야기가 숨어 있어요. // An old European saying warned that a child whose brow tastes salty will not live long. Hidden in it is the story of a membrane protein.
: 염화 이온은 전하가 있어 기름진 막을 그냥 지나지 못해요. 통로 단백질이라는 문이 있어야 해요. // Chloride ions are charged and cannot cross the oily membrane on their own. They need a door, a channel protein.
$ 95 mmol/L :: 이 아기의 땀에는 염화 이온이 95나 있어요. 60을 넘으니 문이 제대로 일하지 않는다는 뜻이에요. // This baby's sweat has 95 units of chloride. That is over 60, so the doors are not working.
$ 1/1480 ≈ 0.07% :: 원인은 아미노산 딱 하나가 빠진 거예요. 전체의 0.1 퍼센트도 되지 않아요. // The cause is a single missing amino acid, less than a tenth of a percent of the protein.
? 겨우 하나인데 왜 문이 통째로 사라질까요? // Just one is missing, so why does the whole door disappear?
: 하나가 빠지면 접히는 모양이 틀어져요. 소포체는 품질 검사원처럼 잘못 접힌 단백질을 골라 부숴 버려요. // One missing piece spoils the folding. The ER acts like an inspector, catching misfolded proteins and having them destroyed.
: 그래서 막에는 문이 없고, 폐에서는 이온을 따라 나올 물도 없어 점액이 끈끈해져요. // So there are no doors in the membrane. In the lungs, no water follows the ions, and the mucus turns sticky.
: 정리할게요. 아미노산의 순서가 모양을 정하고, 모양이 맞아야 제자리로 가서 일할 수 있어요. // To sum up, sequence decides shape, and only the right shape lets a protein reach its place and work.
@sbi4u-c
# 사람은 전구 하나만큼 뜨겁다 // You run as warm as a light bulb
k 1,2,5
~tab [무엇~What] | [값~Value] ; [O₂ 1 L로 내는 에너지~Energy released per litre of O₂] | 20 kJ ; [쉬는 사람의 O₂~O₂ at rest] | 0.25 L/min ; [자전거를 세게 탈 때~Hard cycling] | 3.0 L/min
S 호흡으로 나온 에너지의 양은 들이마신 산소의 양으로 알 수 있어요. 운동 실험실에서는 마스크로 산소를 재요. 근육은 이 가운데 약 25%만 일로 바꾸고 나머지는 열이 돼요. // The energy released by respiration can be found from the oxygen a person uses. Exercise labs measure it with a mask. Muscles turn only about 25% of that energy into work, and the rest becomes heat.
? 쉬는 사람이 내는 에너지를 와트(W)로 구하고, 자전거를 세게 탈 때의 일률과 열을 구해 보세요. // Find the power released at rest in watts. Then find the mechanical power and the heat during hard cycling.
- 1분 동안의 에너지를 구해 60초로 나눈다 // Find the energy per minute, then divide by 60 s
- 25%는 일, 75%는 열로 나눈다 // Split it into 25% work and 75% heat
> 0.25 × 20 = 5.0 kJ/min :: 산소는 전자 전달계의 마지막에서 전자를 받아요. 산소를 많이 쓸수록 전자가 많이 흘렀다는 뜻이에요. // Oxygen accepts electrons at the end of the electron transport chain, so more oxygen means more electron flow.
> 5000 ÷ 60 ≈ 83 W :: 쉬기만 해도 전구 하나만큼 에너지를 내요. // Even at rest, you release as much as a light bulb.
> 3.0 × 20 000 ÷ 60 = 1000 W :: 운동하면 산소가 12배이니 에너지도 12배예요. // Exercise uses 12 times the oxygen and releases 12 times the energy.
> 일 250 W, 열 750 W || work 250 W, heat 750 W :: 에너지를 바꿀 때마다 일부는 반드시 열로 흩어져요(제2법칙). // Every conversion spreads some energy as heat, as the second law requires.
^ 250 + 750 = 1000 W로 에너지가 사라지지 않았어요(제1법칙). // 250 + 750 = 1000 W, so no energy was lost, as the first law requires.
? 이 열이 밖으로 나가지 못하면 70 kg인 사람의 체온은 10분에 몇 도 오를까요? (몸의 비열 3.5 kJ/kg·°C) // If this heat could not escape, how many degrees would a 70 kg person warm in 10 minutes? (specific heat of the body 3.5 kJ/kg·°C)
> 750 × 600 = 450 kJ :: 1초에 750 J이니 600초를 곱해요. // 750 J each second for 600 s.
> 450 ÷ (70 × 3.5) ≈ 1.8 °C :: 20분이면 3.7 °C나 올라 위험해요. 그래서 땀으로 식혀야 해요. // In 20 minutes it would rise 3.7 °C, which is dangerous. Sweating must carry the heat away.
? 사람 몸의 ATP는 다 합쳐도 100 g이 안 돼요. 그런데 하루에 쓰는 ATP는 몸무게와 맞먹어요. 어떻게 된 일일까요? // The body holds under 100 g of ATP, yet uses about its own mass in ATP each day. How is that possible?
> ATP → ADP + P → ATP :: 쓰고 버리는 것이 아니라 인산을 떼었다 붙이며 되풀이해 써요. // ATP is not used up. Its phosphate comes off and is put back again and again.
> 60 000 ÷ 100 = 600번 || 60 000 ÷ 100 = 600 times :: 하루에 60 kg을 쓰는 사람이라면 ATP마다 600번 넘게 다시 충전되는 셈이에요. // For someone who uses 60 kg a day, each ATP is recharged over 600 times.
! 호흡이 에너지를 만든다고 하기 → 포도당에 있던 에너지를 ATP와 열로 옮긴 것이에요 // Respiration creates energy → It moves energy already in glucose into ATP and heat
* 산소를 재면 호흡으로 나온 에너지를 알 수 있어요. // Measure the oxygen and you know the energy released.
---
: 교실에 사람이 가득 차면 난방을 꺼도 따뜻해지죠? 우리 몸이 난로이기 때문이에요. // Fill a classroom with people and it warms up even with the heating off. That is because our bodies are heaters.
: 몸속 에너지를 직접 잴 수는 없지만, 산소가 얼마나 쓰였는지는 마스크로 잴 수 있어요. // We cannot measure the energy inside directly, but a mask can measure how much oxygen is used.
$ 0.25 × 20 = 5.0 kJ/min :: 산소 1리터에 20킬로줄이 나와요. 쉬는 사람은 1분에 4분의 1리터를 쓰니 5킬로줄이에요. // Each litre of oxygen goes with 20 kilojoules. A resting person uses a quarter litre a minute, so 5 kilojoules.
$ 5000 ÷ 60 ≈ 83 W :: 초로 나누면 83와트. 옛날 전구 하나와 비슷해요. // Divide by the seconds and you get 83 watts, much like an old light bulb.
? 자전거를 세게 타면 1000와트가 나와요. 이것이 모두 바퀴를 돌릴까요? // Hard cycling releases 1000 watts. Does it all turn the wheels?
$ 250 W + 750 W :: 아니에요. 4분의 1만 바퀴로 가고 나머지는 열이 돼요. 그래서 운동하면 더워요. // No. Only a quarter reaches the wheels, and the rest becomes heat. That is why exercise makes you hot.
: 게으른 근육 탓이 아니에요. 에너지가 바뀔 때마다 일부가 열로 흩어지는 것은 자연의 법칙이에요. // It is not the fault of lazy muscles. In nature, some energy spreads out as heat at every change.
: 정리할게요. 에너지는 사라지지 않지만 쓸 수 있는 몫은 줄어요. 줄어든 몫이 우리를 따뜻하게 해요. // To sum up, energy never disappears, but the useful share shrinks. The part we lose keeps us warm.
# 거품이 말해 주는 효모의 선택 // What bubbles say about yeast
k 2,3
~tab [병~Bottle] | [쓴 O₂~O₂ used] | [나온 CO₂~CO₂ released] ; A | 60 mL | 60 mL ; B | 0 mL | 40 mL ; C | 30 mL | 70 mL
S 효모를 넣은 설탕물 세 병에서 같은 시간 동안 기체를 쟀어요. 산소 호흡은 O₂ 6분자를 쓰고 CO₂ 6분자를 내요. 알코올 발효는 포도당 하나에서 CO₂ 2분자를 내고 O₂를 쓰지 않아요. // Gases were measured over the same time in three bottles of yeast and sugar water. Aerobic respiration uses 6 O₂ and releases 6 CO₂ per glucose. Alcohol fermentation releases 2 CO₂ per glucose and uses no O₂.
? 병마다 효모가 무엇을 하고 있는지 밝히고, C에서는 두 과정이 쓴 포도당의 비를 구해 보세요. // Work out what the yeast is doing in each bottle. For C, find the ratio of glucose used by the two processes.
- O₂의 부피로 산소 호흡의 몫을 정한다 // Use O₂ to fix the share from aerobic respiration
- 남은 CO₂를 발효의 몫으로 본다 // Assign the leftover CO₂ to fermentation
> A: 60 = 60 → 산소 호흡만 || A: 60 = 60 → aerobic only :: 쓴 O₂와 나온 CO₂가 같아요. // The O₂ used equals the CO₂ released.
> B: O₂ 0 → 발효만 || B: O₂ 0 → fermentation only :: 산소 없이 CO₂가 나왔어요. // CO₂ came out with no O₂ used.
> C: 70 − 30 = 40 mL가 발효 || C: 70 − 30 = 40 mL from fermentation :: 산소 호흡의 CO₂는 O₂와 같은 30 mL예요. // Aerobic CO₂ equals the O₂, 30 mL.
> 포도당 30/6 : 40/2 = 5 : 20 = 1 : 4 || glucose 30/6 : 40/2 = 5 : 20 = 1 : 4 :: 같은 온도와 압력에서 기체의 부피는 분자 수에 비례하니, 포도당 하나에서 나오는 CO₂ 수로 나눠요. // Gas volume is proportional to the number of molecules, so divide by the CO₂ per glucose.
^ 포도당 5몫이 CO₂ 30, 20몫이 40을 내어 모두 70이에요. // 5 parts of glucose give 30 CO₂ and 20 parts give 40, for 70 in all.
? C에서 ATP는 어느 과정이 더 많이 만들까요? 산소 호흡은 포도당 하나에 약 30개, 발효는 2개예요. // In C, which process makes more ATP? Aerobic respiration gives about 30 per glucose and fermentation 2.
> 1 × 30 = 30, 4 × 2 = 8 :: 포도당은 발효가 네 배나 썼는데 ATP는 산소 호흡이 거의 네 배예요. // Fermentation used four times the glucose, yet aerobic respiration made almost four times the ATP.
> 30 ÷ 38 ≈ 79% :: 산소가 있으면 피루브산 속 에너지까지 끝까지 꺼내 쓰기 때문이에요. // With oxygen, the energy still in pyruvate is released too.
? 술을 만들 때는 공기를 막고, 빵 효모를 많이 기를 때는 공기를 불어 넣어요. 까닭을 써 보세요. // Brewers keep air out, but factories growing baker's yeast blow air in. Explain why.
> 공기 막음 → 에탄올이 남음 || no air → ethanol remains :: 산소가 없어야 NADH의 전자를 받을 것이 필요해 에탄올이 만들어져요. // Without oxygen, something must accept electrons from NADH, and ethanol is formed.
> 공기 넣음 → ATP 많음 → 빨리 불어남 || air → more ATP → faster growth :: 원하는 것이 술이냐 효모냐에 따라 조건을 바꿔요. // Conditions depend on whether you want the alcohol or the yeast.
! 발효의 목적은 ATP를 더 만드는 것이라고 하기 → NAD⁺를 되살려 해당 과정이 멈추지 않게 해요 // Fermentation adds extra ATP → It restores NAD⁺ so that glycolysis can continue
* CO₂가 O₂보다 많이 나오면 발효가 함께 일어나는 거예요. // If more CO₂ comes out than O₂ goes in, fermentation is happening too.
---
: 효모는 말이 없지만, 기체를 재면 지금 무엇을 하는지 알 수 있어요. // Yeast cannot talk, but its gases tell us what it is doing.
: 규칙은 두 가지예요. 산소 호흡은 산소를 쓴 만큼 이산화 탄소를 내고, 발효는 산소 없이 이산화 탄소를 내요. // There are two rules. Aerobic respiration releases as much carbon dioxide as the oxygen it uses. Fermentation releases it with no oxygen at all.
$ C: 70 − 30 = 40 :: 세 번째 병을 볼게요. 산소를 30 썼으니 이산화 탄소 30은 산소 호흡의 몫이고, 남은 40은 발효의 몫이에요. // Look at the third bottle. It used 30 of oxygen, so 30 of the carbon dioxide is aerobic, and the other 40 is from fermentation.
? 그럼 포도당도 30 대 40으로 썼을까요? // So was the glucose used in a ratio of 30 to 40?
$ 30/6 : 40/2 = 1 : 4 :: 아니에요. 산소 호흡은 포도당 하나에서 이산화 탄소를 여섯 개, 발효는 두 개만 내요. 나누면 1 대 4예요. // No. One glucose gives six carbon dioxide in aerobic respiration but only two in fermentation. Divide, and it is 1 to 4.
$ ATP 30 : 8 :: 그런데 에너지는 거꾸로예요. 포도당을 조금 쓴 산소 호흡이 훨씬 많은 에이티피를 만들어요. // Yet the energy goes the other way. Aerobic respiration used little glucose but made far more ATP.
: 발효는 에너지를 많이 얻으려는 것이 아니라, 전자를 치워서 해당 과정이 계속 돌게 하는 일이에요. // Fermentation is not about gaining much energy. It clears away electrons so that glycolysis can keep going.
: 정리할게요. 산소로 산소 호흡의 몫을 먼저 정하고, 남은 이산화 탄소로 발효를 찾아내세요. // To sum up, use oxygen to find the aerobic share first, then use the leftover carbon dioxide to find fermentation.
# 온실의 전기 요금을 줄이려면 // Cutting the greenhouse light bill
k 4
~gr [빛의 세기 (µmol/m²·s)~light (µmol/m²·s)] ; [CO₂ 흡수 (µmol/m²·s)~CO₂ uptake (µmol/m²·s)] ; [보통 공기~normal air]= ~0,-2 50,0 100,2 200,6 400,12 600,14 800,15 1000,15 | [CO₂ 더함~added CO₂]= ~0,-2 50,1 100,4 200,10 400,20 600,25 800,27 1000,28
S 캐나다의 겨울 온실은 전등을 오래 켜요. 그래프는 상추 잎이 1초에 흡수하는 CO₂예요. 0보다 아래면 호흡이 더 많아 CO₂를 내보내는 거예요. // Winter greenhouses in Canada run their lamps for many hours. The graph shows the CO₂ taken up by lettuce leaves each second. Below 0, respiration wins and the leaves give off CO₂.
? 보통 공기에서 400보다 밝게 할 가치가 있을까요? CO₂를 더하면 어떻게 달라지나요? // In normal air, is it worth going brighter than 400? How does adding CO₂ change this?
- 곡선이 평평해지는 곳을 찾는다 // Find where each curve levels off
- 평평한 곳에서 무엇이 모자라는지 생각한다 // Ask what is in short supply there
> 400 → 800: 12 → 15 (25% 증가) || 400 → 800: 12 → 15 (25% more) :: 빛은 두 배인데 25퍼센트만 늘어요. 전기만 낭비해요. // Twice the light gives only 25 percent more. Most of the electricity is wasted.
> 평평함 → 빛이 아니라 CO₂가 제한 || level → CO₂ limits, not light :: 명반응이 ATP와 NADPH를 충분히 만들어도 캘빈 회로에 넣을 CO₂가 모자라요. // The light reactions make plenty of ATP and NADPH, but the Calvin cycle is short of CO₂.
> CO₂ 더함, 400: 20 (12의 1.7배) || added CO₂ at 400: 20 (1.7 times 12) :: 같은 전기로 67퍼센트를 더 얻으니 CO₂를 더하는 편이 나아요. // The same electricity gives 67 percent more, so adding CO₂ is the better choice.
^ CO₂를 더해 200으로 켜면 10이에요. 보통 공기의 400(12)과 비슷한 값을 절반의 전기로 얻어요. // With added CO₂, light of 200 gives 10, close to the 12 from 400 in normal air, for half the electricity.
? 빛이 0일 때 −2인 까닭과, 50에서 0이 되는 뜻을 써 보세요. // Explain the −2 at zero light, and what the 0 at 50 means.
> −2 = 호흡 || −2 = respiration :: 빛이 없어도 미토콘드리아는 쉬지 않아요. // Mitochondria work even in the dark.
> 50에서 광합성 = 호흡 || at 50, photosynthesis = respiration :: 이보다 어두우면 저장한 당을 써 버려 자라지 못해요. // Any darker, and the plant uses up stored sugar and cannot grow.
? 전등을 빨강과 파랑으로만 바꾸면 전기를 아낄 수 있을까요? // Would switching to only red and blue lamps save electricity?
> 엽록소는 빨강·파랑을 많이 흡수 || chlorophyll absorbs mostly red and blue :: 초록빛은 상대적으로 덜 흡수되니 그 전기를 줄일 수 있어요. // Green light is absorbed less well, so that electricity can be trimmed.
> 병든 잎을 알아보기 어려움 || harder to spot sick leaves :: 보랏빛 아래에서는 색이 이상해 보여, 흰빛을 조금 섞는 곳이 많아요. // Leaves look odd in purple light, so many growers mix in some white.
! 빛을 늘리면 광합성이 끝없이 빨라진다고 하기 → 다른 것이 모자라면 평평해져요 // More light always means faster photosynthesis → The curve levels off when something else runs short
* 곡선이 평평하면 다른 제한 요인을 찾으세요. // When the curve is flat, look for a different limiting factor.
---
: 겨울밤 고속도로에서 분홍빛으로 빛나는 온실을 본 적 있나요? 그 전기 요금을 줄이는 문제예요. // Have you seen greenhouses glowing pink beside a highway on a winter night? This problem is about cutting their power bill.
: 그래프를 왼쪽부터 볼게요. 어두울 때는 빛을 늘리는 만큼 광합성이 빨라져요. 빛이 모자라니까요. // Read the graph from the left. In dim light, each bit of extra light speeds up photosynthesis, because light is what is missing.
$ 400 → 800, 12 → 15 :: 그런데 400에서 800으로 두 배를 켜도 12에서 15로 조금만 늘어요. // But doubling the light from 400 to 800 raises it only from 12 to 15.
? 빛이 이렇게 많은데 왜 더 빨라지지 않을까요? // With so much light, why does it not go faster?
: 재료가 모자라서예요. 오븐을 아무리 뜨겁게 해도 반죽이 없으면 빵이 안 나오죠. 여기서 반죽은 이산화 탄소예요. // It is short of an ingredient. However hot the oven, no dough means no bread. Here the dough is carbon dioxide.
$ 12 → 20 :: 같은 밝기에서 이산화 탄소를 더하면 12가 20이 돼요. 전등을 더 켜는 것보다 훨씬 나아요. // At the same brightness, adding carbon dioxide turns 12 into 20. That beats switching on more lamps.
: 그래서 온실에서는 이산화 탄소를 넣고 전등은 적당히 켜요. // So growers add carbon dioxide and keep the lamps moderate.
: 정리할게요. 곡선이 평평해지면 늘리던 것을 멈추고, 지금 가장 모자란 것이 무엇인지 찾으세요. // To sum up, when the curve goes flat, stop adding the same thing and find what is now in shortest supply.
`);
(window.APL = window.APL || []).push(String.raw`
@sbi4u-d
# PCR 검사의 숫자 Ct 읽기 // Reading the Ct number of a PCR test
k 1,4
~tab [환자~Patient] | [빛이 보인 바퀴 수 Ct~Cycle when signal appears, Ct] ; A | 20 ; B | 30 ; C | [40까지 안 보임~none by 40]
S 바이러스 PCR 검사는 유전 물질을 한 바퀴마다 두 배로 늘리며, 빛이 보일 만큼 많아진 바퀴 수를 재요. 이 숫자를 Ct라고 해요. RNA 바이러스는 먼저 역전사 효소로 DNA로 바꾸어요. // A viral PCR test doubles the genetic material each cycle and records the cycle at which there is enough to give a visible signal. This number is called Ct. For an RNA virus, the RNA is first copied into DNA by reverse transcriptase.
? A와 B의 처음 바이러스 양은 몇 배 차이인가요? Ct가 작다는 것은 무슨 뜻일까요? // By what factor do the starting amounts in A and B differ? What does a small Ct mean?
- 바퀴 수의 차이를 구한다 // Find the difference in cycles
- 한 바퀴에 2배씩이니 2를 그만큼 거듭제곱한다 // Raise 2 to that power, since each cycle doubles
> 30 − 20 = 10바퀴 || 30 − 20 = 10 cycles :: B는 같은 양이 되기까지 열 번을 더 두 배로 늘려야 했어요. // B needed ten more doublings to reach the same amount.
> 2^10 = 1024배 || 2^10 = 1024 times :: 열 번 두 배가 되면 약 1000배예요. // Doubling ten times is about 1000 times.
> Ct 작음 = 처음 양 많음 || small Ct = more to begin with :: 많이 가지고 출발하면 일찍 보여요. // A larger starting amount shows up earlier.
^ A를 1024라고 하면 20바퀴 뒤 1024 × 2^20 = 2^30이고, B는 1에서 30바퀴 뒤 2^30으로 같아요. // If A starts with 1024, after 20 cycles it has 1024 × 2^20 = 2^30. B starts with 1 and has 2^30 after 30 cycles.
? 프라이머가 그 바이러스에만 있는 서열에 맞게 만들어진 까닭은 무엇일까요? // Why are the primers designed to match a sequence found only in that virus?
> 프라이머가 붙은 곳만 복제 || only primed DNA is copied :: DNA 중합 효소는 이미 있는 가닥 끝에만 뉴클레오타이드를 붙일 수 있어요. // DNA polymerase can add nucleotides only to the end of an existing strand.
> 사람 DNA가 많아도 신호 없음 || no signal from the patient's own DNA :: 그래서 시료에 다른 DNA가 섞여 있어도 돼요. // So other DNA in the sample does no harm.
? B는 열흘 전에 나았는데도 양성이에요. PCR 결과만으로 “지금 남에게 옮긴다”고 말해도 될까요? // B recovered ten days ago but still tests positive. Does the PCR result alone show that B is contagious now?
> PCR은 유전 물질의 조각을 찾음 || PCR detects pieces of genetic material :: 부서진 바이러스의 조각도 두 배씩 늘어나요. // Fragments of destroyed virus are copied too.
> 증상과 시간을 함께 판단 || judge with symptoms and timing :: Ct가 크고 나은 지 오래되었다면 옮길 가능성은 작아요. 확실히 하려면 바이러스가 자라는지 보아야 해요. // A high Ct long after recovery suggests a low risk. Only growing the virus would show it for certain.
! Ct 30은 Ct 20보다 바이러스가 1.5배 많다고 하기 → 숫자가 클수록 적고, 차이는 2의 거듭제곱이에요 // Ct 30 means 1.5 times more virus than Ct 20 → A higher number means less, and the gap is a power of 2
* 한 바퀴 차이는 두 배, 열 바퀴 차이는 약 천 배예요. // One cycle is a factor of two, and ten cycles about a thousand.
---
: 코를 찌르는 PCR 검사, 받아 본 적 있나요? 그 결과에는 숫자가 하나 숨어 있어요. // Have you ever had a PCR swab up your nose? There is a number hidden behind the result.
: 기계는 바이러스의 유전 물질을 한 바퀴마다 두 배로 늘려요. 충분히 많아지면 빛이 보이죠. // The machine doubles the virus's genetic material every cycle. When there is enough, it glows.
$ Ct = 20,  30 :: 에이는 스무 바퀴 만에, 비는 서른 바퀴 만에 빛이 났어요. // Patient A glowed after twenty cycles, and patient B after thirty.
? 누구에게 바이러스가 더 많았을까요? // Which one had more virus?
$ 2^10 = 1024 :: 에이예요. 많이 가지고 출발했으니 일찍 도착한 거예요. 열 바퀴 차이는 두 배를 열 번, 약 천 배예요. // Patient A. Starting with more, it arrived sooner. Ten cycles means ten doublings, about a thousand times.
: 아무 DNA나 늘어나지는 않아요. 프라이머라는 짧은 조각이 그 바이러스의 서열에만 달라붙거든요. // Not just any DNA gets copied. Short pieces called primers stick only to that virus's sequence.
: 하지만 PCR은 부서진 조각도 찾아내요. 그래서 다 나은 사람도 한동안 양성일 수 있어요. // But PCR also finds broken pieces, so a person who has recovered may test positive for a while.
: 정리할게요. 시티가 작을수록 처음 양이 많고, 한 바퀴 차이마다 두 배씩 달라져요. // To sum up, a smaller Ct means more to begin with, and every cycle of difference is a factor of two.
# 낫 모양 적혈구, 진단에서 치료까지 // Sickle cell disease, from test to treatment
k 2,3,4
~tab [사람~Person] | [DNA 조각의 길이 (쌍)~DNA fragments (base pairs)] ; [아버지~Father] | 1350, 1150, 200 ; [어머니~Mother] | 1350, 1150, 200 ; [아기~Baby] | 1350
S 낫 모양 적혈구병은 헤모글로빈 β 유전자의 GAG가 GTG로 바뀌어 생겨요. 제한 효소 MstII는 정상 서열을 자르지만, 바뀐 서열은 자르지 못해요. 표는 이 효소로 자른 뒤 전기 영동으로 나눈 결과예요. // Sickle cell disease comes from GAG changing to GTG in the β-globin gene of hemoglobin. The restriction enzyme MstII cuts the normal sequence but cannot cut the changed one. The table shows the fragments after cutting and gel electrophoresis.
? 세 사람의 유전자형을 밝히고, 이 돌연변이가 단백질에 하는 일을 설명해 보세요. // Work out each person's genotype, and explain what this mutation does to the protein.
- 정상 유전자는 잘려서 두 조각이 된다 // A normal allele is cut into two pieces
- 바뀐 유전자는 한 조각으로 남는다 // A changed allele stays in one piece
> 정상: 1150 + 200, 바뀜: 1350 || normal: 1150 + 200, changed: 1350 :: 자르는 자리가 사라지면 긴 조각이 그대로 남아요. // If the cutting site is gone, the long piece stays whole.
> 부모: 셋 다 있음 → 하나씩 가진 보인자 || parents: all three → carriers with one of each :: 정상과 바뀐 유전자를 하나씩 가졌어요. // Each has one normal and one changed allele.
> 아기: 1350뿐 → 둘 다 바뀜 || baby: only 1350 → both changed :: 부모에게서 바뀐 것을 하나씩 받았어요. // The baby received a changed copy from each parent.
> GAG → GTG: 글루탐산 → 발린 || GAG → GTG: glutamic acid → valine :: 전하를 띤 아미노산이 소수성으로 바뀌어, 산소가 적을 때 헤모글로빈끼리 달라붙어 긴 섬유가 돼요. // A charged amino acid becomes a hydrophobic one, so when oxygen is low the hemoglobins stick together in long fibres.
^ 1150 + 200 = 1350으로 조각의 합이 맞아요. // 1150 + 200 = 1350, so the pieces add up.
? 전기 영동에서 200, 1150, 1350 가운데 가장 멀리 가는 조각은 무엇이고, 왜 그럴까요? // Which fragment, 200, 1150 or 1350, travels farthest in the gel, and why?
> DNA는 (−) → (+)극으로 || DNA is (−) → moves to (+) :: 뼈대의 인산이 음전하를 띠어요. // The phosphates in its backbone are negative.
> 200이 가장 멀리 || 200 goes farthest :: 짧은 조각은 젤의 그물 사이를 쉽게 빠져나가요. // Short pieces slip through the gel's mesh more easily.
? 새 치료는 환자의 줄기세포에서 태아 헤모글로빈을 꺼 두는 조절 단백질의 유전자를 유전자 가위로 망가뜨려요. β 유전자를 고치지 않는데도 왜 나아질까요? // A new treatment uses gene scissors to disable the gene for a regulator that keeps fetal hemoglobin switched off. The β gene is not repaired, so why does the patient improve?
> 억제 단백질 없음 → 태아 헤모글로빈 켜짐 || no repressor → fetal hemoglobin on :: 태아 헤모글로빈은 다른 유전자(γ)로 만들어 그 돌연변이가 없어요. // Fetal hemoglobin is made from a different gene, γ, which lacks the mutation.
> 섬유가 만들어지는 것을 방해 || it blocks fibre formation :: 정상으로 일하는 헤모글로빈이 섞이면 적혈구가 잘 휘지 않아요. // With working hemoglobin mixed in, fewer cells become sickle-shaped.
! 치료받은 사람의 아이도 병이 없다고 하기 → 피를 만드는 세포만 바꾸었으니 난자와 정자의 DNA는 그대로예요 // A treated person's children will be free of it → Only blood-forming cells were changed, so eggs and sperm keep the mutation
* 염기 하나가 자르는 자리와 단백질의 모양을 함께 바꿔요. // One base can change both a cutting site and the shape of a protein.
---
: DNA 글자 하나가 바뀌면 둥근 적혈구가 낫 모양으로 휘어요. 그 글자 하나를 어떻게 찾아낼까요? // Change one letter of DNA and round red blood cells bend into sickles. How can we find that one letter?
: 제한 효소는 정해진 글자를 만나면 자르는 가위예요. 글자가 바뀌면 알아보지 못하고 지나쳐요. // A restriction enzyme is a pair of scissors that cuts at a set word. If the word is changed, it passes by.
$ 1150 + 200 = 1350 :: 정상 유전자는 잘려서 두 조각이 되고, 바뀐 유전자는 긴 한 조각으로 남아요. // A normal gene is cut into two pieces, and a changed one stays as a single long piece.
? 부모에게는 세 가지 조각이 모두 있어요. 부모도 환자일까요? // The parents have all three pieces. Are they patients too?
: 아니에요. 정상 유전자와 바뀐 유전자를 하나씩 가진 보인자예요. 정상 유전자가 있어서 대개 아프지 않아요. // No. They are carriers, with one normal gene and one changed. With the normal gene, they usually stay healthy.
$ GAG → GTG :: 바뀐 글자는 아미노산 하나를 바꿔요. 물을 좋아하던 자리가 물을 싫어하게 되어 단백질끼리 달라붙어요. // The changed letter swaps one amino acid. A spot that liked water now avoids it, and the proteins stick together.
: 새 치료는 그 글자를 고치는 대신, 아기 때 쓰던 다른 헤모글로빈의 스위치를 다시 켜요. // The new treatment does not fix that letter. It switches back on a different hemoglobin, the one we used before birth.
: 정리할게요. 자르는 자리가 있느냐 없느냐로 돌연변이를 읽고, 유전자 조절을 바꾸어 병을 다스려요. // To sum up, we read the mutation from whether a cut happens, and treat the disease by changing gene control.
# mRNA 백신은 세포에서 무엇을 할까 // What an mRNA vaccine does in the cell
k 2,3,5
~flow 💉 [mRNA~mRNA] > 🧫 [세포질~cytoplasm] > 🔩 [리보솜~ribosome] > 🧩 [바이러스 단백질~viral protein] > 🛡 [면역 기억~immune memory]
S 코로나19 mRNA 백신은 바이러스의 돌기 단백질을 만드는 설명서(mRNA)를 기름방울에 싸서 넣어요. 돌기 단백질은 아미노산 1273개로 되어 있어요. // COVID-19 mRNA vaccines deliver instructions (mRNA) for the virus's spike protein, wrapped in tiny fat droplets. The spike protein has 1273 amino acids.
? 이 단백질의 암호 부분은 몇 뉴클레오타이드일까요? 백신이 우리 유전자를 바꾸지 않는 까닭도 설명해 보세요. // How many nucleotides code for this protein? Explain why the vaccine does not change our genes.
- 아미노산 하나에 뉴클레오타이드 3개, 멈춤 코돈을 더한다 // Three nucleotides per amino acid, plus a stop codon
- mRNA가 세포의 어디에서 일하는지 따라간다 // Follow where in the cell the mRNA works
> 1273 × 3 = 3819 :: 코돈은 뉴클레오타이드 세 개예요. // A codon is three nucleotides.
> 3819 + 3 = 3822 :: 멈춤 코돈은 아미노산을 넣지 않지만 꼭 있어야 번역이 끝나요. // The stop codon adds no amino acid, but translation cannot end without it.
> mRNA는 세포질에서 번역됨 || mRNA is translated in the cytoplasm :: 유전자는 핵 속에 있고, 백신 mRNA는 핵에 들어가지 않아도 일을 마쳐요. // Our genes are in the nucleus, and the vaccine mRNA does its job without entering it.
> 며칠 안에 분해됨 || broken down within days :: RNA 분해 효소가 세포의 mRNA처럼 잘라 없애요. // Enzymes cut it up, just as they do the cell's own mRNA.
^ 3822 ÷ 3 = 1274개의 코돈이고, 하나가 멈춤이니 아미노산은 1273개로 맞아요. // 3822 ÷ 3 = 1274 codons. One is the stop, leaving 1273 amino acids.
? 백신을 만들 때 코돈을 바꾸어도 단백질은 그대로인 경우가 많아요. CUU를 CUG로 바꾸면 어떻게 될까요? (둘 다 류신) // Designers often change codons without changing the protein. What happens if CUU becomes CUG? (Both code for leucine.)
> 류신 → 류신, 침묵 변화 || leucine → leucine, a silent change :: 코돈은 64개인데 아미노산은 20개라 겹치는 것이 있어요. // There are 64 codons for 20 amino acids, so some share a meaning.
> 더 흔한 tRNA → 빨리 번역 || commoner tRNA → faster translation :: 사람 세포에 많은 tRNA에 맞추면 단백질을 많이 만들어요. // Matching the tRNAs common in human cells makes more protein.
? 바이러스가 변이하면 왜 새 백신이 필요할 때가 있을까요? 돌연변이의 종류로 설명해 보세요. // Why is a new vaccine sometimes needed when the virus mutates? Explain using types of mutation.
> 미스센스 → 돌기의 모양이 달라짐 || missense → the spike's shape changes :: 항체는 모양을 보고 붙으니 바뀐 곳에는 잘 붙지 못해요. // Antibodies bind by shape and grip the changed parts poorly.
> mRNA 서열만 고침 || only the mRNA sequence is edited :: 만드는 방법은 그대로 두고 글자만 바꾸면 되어 빨리 새로 만들 수 있어요. // The method stays the same and only the letters change, so updates are quick.
! mRNA가 DNA에 끼어든다고 하기 → 사람 세포에는 보통 RNA를 DNA로 바꾸어 끼워 넣는 과정이 없고, mRNA는 세포질에서 분해돼요 // The mRNA inserts itself into DNA → Human cells do not normally copy such RNA into their genes, and it breaks down in the cytoplasm
* 백신 mRNA는 잠깐 쓰고 버리는 쪽지예요. 원본 책인 DNA는 그대로예요. // Vaccine mRNA is a note used briefly and thrown away. The original book, DNA, is untouched.
---
: 백신이 몸에 넣는 것은 바이러스가 아니라 쪽지 한 장이에요. 이 단백질을 만들어 보라는 설명서죠. // An mRNA vaccine does not put a virus into your body. It puts in a note that says, make this protein.
$ 1273 × 3 + 3 = 3822 :: 돌기 단백질은 아미노산이 1273개예요. 하나에 글자 세 개씩, 끝내는 신호까지 더하면 3822글자예요. // The spike protein has 1273 amino acids. With three letters for each, plus a stop signal, that is 3822 letters.
: 쪽지는 기름방울에 싸여 세포로 들어가요. 그리고 핵이 아니라 세포질에 있는 리보솜으로 가요. // The note enters the cell wrapped in a fat droplet. It goes not to the nucleus but to ribosomes in the cytoplasm.
? 그러면 이 쪽지가 우리 유전자를 고쳐 쓸 수 있을까요? // Could this note rewrite our genes?
: 유전자는 핵이라는 도서관에 있어요. 쪽지는 주방인 세포질에서 읽히고, 며칠이면 잘게 부서져요. // Our genes sit in a library, the nucleus. The note is read in the kitchen, the cytoplasm, and is shredded within days.
: 리보솜이 만든 단백질을 본 면역 세포는 그 모양을 기억해 둬요. 나중에 진짜 바이러스가 오면 빨리 알아보죠. // Immune cells see the protein and remember its shape. When the real virus arrives, they recognize it quickly.
$ CUU → CUG :: 재미있게도 글자를 바꾸어도 같은 아미노산이 나오는 때가 있어요. 그래서 더 잘 읽히는 글자를 골라 써요. // Curiously, some letter changes give the same amino acid. So designers choose the spelling that is read best.
: 정리할게요. 정보는 DNA에서 RNA로, RNA에서 단백질로 흘러요. 백신은 가운데에서 끼어들 뿐이에요. // To sum up, information flows from DNA to RNA to protein. The vaccine only joins in at the middle.
@sbi4u-e
# 포도당 음료를 마시고 두 시간 // Two hours after a glucose drink
k 1,3
~gr [마신 뒤 시간 (분)~time after drink (min)] ; [혈당 (mmol/L)~blood glucose (mmol/L)] ; A= ~0,5 30,8 60,7 90,5.8 120,5.2 180,4.8 | B= ~0,7.8 30,12 60,14.5 90,14 120,13 180,11
S 당뇨병을 알아보는 검사에서는 굶은 채로 포도당 75 g을 마시고 혈당을 재요. 두 시간 뒤 11.1 mmol/L 이상이면 당뇨병으로 봐요. // To test for diabetes, a person who has not eaten drinks 75 g of glucose, and blood glucose is followed. A value of 11.1 mmol/L or more after two hours points to diabetes.
? 두 곡선을 되먹임으로 해석하고, B가 당뇨병인지 판단해 보세요. // Interpret the two curves in terms of feedback, and judge whether B has diabetes.
- 처음 값, 꼭대기, 두 시간 값을 견준다 // Compare the starting, peak and two-hour values
- 내려오게 하는 호르몬과 그 표적을 떠올린다 // Recall the hormone that brings glucose down and its targets
> A: 5 → 8 → 5.2 :: 혈당이 오르자 이자가 인슐린을 내어 간과 근육이 포도당을 거두어들였어요. // Rising glucose made the pancreas release insulin, and liver and muscle took glucose in.
> 음의 되먹임 || negative feedback :: 변화를 줄이는 쪽으로 움직여 처음 값으로 돌아갔어요. // The response opposed the change and returned glucose to its starting value.
> B: 두 시간 뒤 13 > 11.1 → 당뇨병 || B: 13 > 11.1 at two hours → diabetes :: 인슐린이 모자라거나, 있어도 세포가 잘 반응하지 않는 거예요. // Either insulin is lacking or the cells respond poorly to it.
^ B는 굶었을 때도 7.8로 이미 높았어요. 두 자료가 같은 결론을 가리켜요. // B's fasting value, 7.8, was already high, so both pieces of data agree.
? A의 혈당이 0이 아니라 5쯤에서 멈추는 까닭은 무엇일까요? // Why does A's glucose stop near 5 instead of falling to 0?
> 혈당 내려감 → 인슐린 줄어듦 || glucose falls → insulin falls :: 자극이 사라지면 반응도 줄어드는 것이 되먹임이에요. // In feedback, the response fades as the stimulus fades.
> 더 내려가면 글루카곤 || lower still → glucagon :: 간이 글리코젠을 분해해 포도당을 내보내요. // The liver breaks down glycogen and releases glucose.
? B의 인슐린을 재니 A보다 오히려 많았어요. 어느 형의 당뇨병이고, 운동이 왜 도움이 될까요? // B's insulin turned out to be higher than A's. Which type of diabetes is it, and why would exercise help?
> 인슐린은 많은데 듣지 않음 → 2형 || plenty of insulin, weak response → type 2 :: 1형이라면 이자 세포가 파괴되어 인슐린이 거의 없어요. // In type 1, the cells that make insulin are destroyed, so there would be almost none.
> 운동 → 근육이 포도당을 더 받아들임 || exercise → muscles take in more glucose :: 움직이는 근육은 인슐린이 적어도 포도당 문을 세포막으로 내보내요. // Working muscle moves glucose carriers to its membrane even with little insulin.
! 당뇨병은 언제나 인슐린이 없어서 생긴다고 하기 → 2형은 인슐린이 있어도 세포가 잘 반응하지 않아요 // Diabetes always means no insulin → In type 2, insulin is present but cells respond poorly
* 되먹임이 건강하면 혈당 곡선은 올랐다가 제자리로 돌아와요. // With healthy feedback, the glucose curve rises and then returns.
---
: 아주 단 음료를 마시고 두 시간 동안 기다리는 검사가 있어요. 피가 되먹임을 얼마나 잘하는지 보는 시험이죠. // There is a test where you drink something very sweet and wait two hours. It is an exam for your body's feedback.
$ A: 5 → 8 → 5.2 :: 에이는 5에서 8까지 올랐다가 두 시간 만에 5.2로 돌아왔어요. // Person A went from 5 up to 8 and was back at 5.2 in two hours.
: 혈당이 오르면 이자가 인슐린을 내보내요. 인슐린은 세포에게 포도당을 받아 가라고 알리는 신호예요. // When glucose rises, the pancreas releases insulin, a signal telling cells to take glucose in.
? 그럼 혈당이 계속 내려가서 0이 되지는 않을까요? // So why does glucose not keep falling all the way to zero?
: 혈당이 내려가면 인슐린도 줄어요. 더 내려가면 글루카곤이 나와 간의 포도당을 꺼내죠. 그래서 5쯤에서 맴돌아요. // As glucose falls, so does insulin. If it falls too far, glucagon releases glucose from the liver. So it hovers near 5.
$ B: 13 > 11.1 :: 비는 두 시간이 지나도 13이에요. 기준인 11.1을 넘으니 되먹임이 고장 난 거예요. // Person B is still at 13 after two hours. That is over the limit of 11.1, so the feedback is failing.
: 고장 난 곳은 두 군데일 수 있어요. 인슐린을 못 만들거나, 만들어도 세포가 듣지 않는 거예요. // It can fail in two places. Either insulin is not made, or it is made and the cells do not listen.
: 정리할게요. 자극, 신호, 표적, 반응을 차례로 따라가면 어디가 고장인지 찾을 수 있어요. // To sum up, follow the stimulus, the signal, the target and the response, and you can find what is broken.
# 발가락을 찧으면 왜 두 번 아플까 // Why does a stubbed toe hurt twice?
k 2
~tab [신경 섬유~Nerve fibre] | [말이집~Myelin] | [굵기~Diameter] | [속력~Speed] ; [촉각~touch] | [있음~yes] | 10 µm | 60 m/s ; [날카로운 통증~sharp pain] | [얇게 있음~thin] | 3 µm | 15 m/s ; [욱신거리는 통증~dull ache] | [없음~none] | 1 µm | 1.0 m/s
S 발가락을 찧으면 닿는 느낌이 먼저 오고, 곧 날카롭게 아프고, 조금 뒤 욱신거리는 통증이 밀려와요. 발가락에서 척수까지의 신경은 약 1.2 m예요. // Stub your toe and you feel the touch first, then a sharp pain, and a moment later a dull ache. The nerves from toe to spinal cord are about 1.2 m long.
? 세 신호가 척수에 닿는 시간을 구하고, 순서를 신경의 구조로 설명해 보세요. // Find when each signal reaches the spinal cord, and explain the order from the structure of the fibres.
- 시간 = 거리 ÷ 속력 // Time = distance ÷ speed
- 말이집과 굵기가 속력을 어떻게 바꾸는지 본다 // See how myelin and thickness change speed
> 촉각: 1.2 ÷ 60 = 0.020 s || touch: 1.2 ÷ 60 = 0.020 s :: 말이집이 있으면 활동 전위가 랑비에 결절에서 결절로 건너뛰어요. // With myelin, the action potential jumps from node to node.
> 날카로운 통증: 1.2 ÷ 15 = 0.080 s || sharp pain: 1.2 ÷ 15 = 0.080 s :: 말이집이 얇고 섬유가 가늘어 더 느려요. // The myelin is thin and the fibre narrow, so it is slower.
> 욱신거림: 1.2 ÷ 1.0 = 1.2 s || dull ache: 1.2 ÷ 1.0 = 1.2 s :: 말이집이 없으면 막의 모든 곳에서 Na⁺ 통로를 차례로 열어야 해요. // Without myelin, Na⁺ channels must open all along the membrane, one after another.
^ 60배 빠르면 시간은 60분의 1이에요. 1.2 ÷ 0.020 = 60으로 맞아요. // Sixty times faster means one sixtieth of the time, and 1.2 ÷ 0.020 = 60.
? 치과의 마취약은 신경의 Na⁺ 통로를 막아요. 왜 아픔을 느끼지 못할까요? // A dentist's anesthetic blocks Na⁺ channels in nerves. Why do you feel no pain?
> Na⁺가 못 들어옴 → 탈분극 없음 || no Na⁺ entry → no depolarization :: 활동 전위는 Na⁺가 밀려들어 와야 시작돼요. // An action potential starts only when Na⁺ rushes in.
> 이가 상해도 신호가 뇌에 못 감 || signals never reach the brain :: 상처는 있지만 느낌은 뇌에서 생기니 아프지 않아요. // The damage is there, but the feeling is made in the brain.
? 더 세게 찧으면 활동 전위의 크기가 커질까요? 뇌는 세기를 어떻게 알까요? // Does a harder knock make a bigger action potential? How does the brain sense strength?
> 크기는 같음 (전부 아니면 전무) || same size (all or none) :: 역치를 넘으면 언제나 같은 크기로 일어나요. // Past the threshold, every one is the same size.
> 더 자주, 더 많은 신경이 || more often, in more fibres :: 뇌는 1초에 오는 횟수와 켜진 신경의 수를 세어요. // The brain counts how often signals come and how many fibres fire.
! 강한 자극은 신호를 더 빨리 보낸다고 하기 → 속력은 말이집과 굵기가 정하고, 세기는 횟수로 나타나요 // A stronger stimulus sends faster signals → Myelin and thickness set the speed, and strength shows in how often signals fire
* 말이집은 신호를 건너뛰게 해 빠르게 만들어요. // Myelin speeds a signal by letting it jump.
---
: 문지방에 발가락을 찧은 순간을 떠올려 보세요. 앗, 하고 나서 잠깐 뒤에 진짜 아픔이 와요. // Remember the last time you stubbed your toe. There is a quick ouch, and a moment later the real ache arrives.
: 신호가 하나가 아니라 서로 다른 길 세 개로 출발했기 때문이에요. 고속도로와 시골길처럼요. // That is because three signals set off on different roads. Some are highways and some are country lanes.
$ 1.2 ÷ 60 = 0.020 s :: 촉각은 말이집이 있는 굵은 신경을 타요. 0.02초면 척수에 닿아요. // Touch rides a thick fibre with myelin. It reaches the spinal cord in 0.02 seconds.
$ 1.2 ÷ 1.0 = 1.2 s :: 욱신거리는 통증은 말이집이 없는 가는 신경으로 가요. 1초가 넘게 걸리죠. // The dull ache takes a thin fibre with no myelin. It needs more than a second.
? 말이집이 있으면 왜 그렇게 빠를까요? // Why does myelin make such a difference?
: 말이집은 전선의 피복처럼 새는 것을 막아요. 신호는 피복이 끊긴 마디에서 마디로 건너뛰어요. 걷는 대신 뛰는 거예요. // Myelin stops leaks, like the coating on a wire. The signal jumps from gap to gap, leaping instead of walking.
: 마취약은 나트륨 문을 막아서 신호가 아예 출발하지 못하게 해요. // An anesthetic blocks the sodium doors, so the signal never even starts.
: 정리할게요. 신호의 크기는 늘 같아요. 빠르기는 신경의 구조가, 세기는 신호의 횟수가 알려 줘요. // To sum up, every signal is the same size. Structure sets the speed, and the number of signals tells the strength.
# 바닷물을 마시면 왜 더 목마를까 // Why seawater makes you thirstier
k 1,4
~tab [액체~Liquid] | [1 L 속 소금~Salt per litre] ; [바닷물~seawater] | 35 g ; [사람의 가장 진한 오줌~most concentrated human urine] | [약 20 g~about 20 g] ; [혈액~blood] | [약 9 g~about 9 g]
S 표류하는 사람이 목이 말라 바닷물 1.0 L를 마셨어요. 몸은 남는 소금을 콩팥으로 내보내야 해요. // Someone lost at sea drinks 1.0 L of seawater out of thirst. The body must remove the extra salt through the kidneys.
? 소금을 모두 내보내는 데 필요한 오줌의 양을 구하고, 몸의 물이 얼마나 줄거나 느는지 계산해 보세요. // Find how much urine is needed to remove all the salt, and calculate the gain or loss of body water.
- 들어온 소금의 양을 구한다 // Find the salt taken in
- 가장 진한 오줌으로 나누어 필요한 물을 구한다 // Divide by the strongest urine to find the water needed
> 1.0 × 35 = 35 g :: 피의 농도를 지키려면 이 소금이 모두 나가야 해요. // To keep the blood's concentration steady, all of this must leave.
> 35 ÷ 20 = 1.75 L :: 사람의 콩팥은 1 L에 20 g보다 더 진하게 만들 수 없어요. // Human kidneys cannot pack more than about 20 g into a litre.
> 1.0 − 1.75 = −0.75 L :: 마신 것보다 더 많은 물을 잃어요. // More water goes out than came in.
^ 1.75 L × 20 g/L = 35 g으로 들어온 소금과 같아요. // 1.75 L × 20 g/L = 35 g, the salt taken in.
? 이때 ADH는 늘까요, 줄까요? 집합관에서 일어나는 일을 써 보세요. // Does ADH rise or fall now? Describe what happens in the collecting duct.
> 피가 진해짐 → ADH 늘어남 || blood more concentrated → more ADH :: 시상 하부가 농도를 알아채고 뇌하수체가 ADH를 내보내요. // The hypothalamus senses it, and the pituitary releases ADH.
> 집합관의 물 통로 늘어남 → 진하고 적은 오줌 || more water channels → little, concentrated urine :: 물을 가장 많이 거두어들여도 소금이 끌고 나가는 물은 막지 못해요. // Even at its best, this cannot stop the water that the salt drags out.
? 사막에 사는 캥거루쥐는 사람보다 4배쯤 진한 오줌을 만들어요. 소금도 1 L에 80 g까지 담는다고 보면 바닷물을 마셔도 될까요? 헨레 고리의 어떤 점이 다를까요? // Desert kangaroo rats make urine about 4 times as concentrated as ours. If it could hold 80 g of salt per litre, could they drink seawater? How might their loops of Henle differ?
> 긴 고리 → 속질이 더 진함 || long loops → saltier medulla :: 고리가 길수록 콩팥 속에 소금이 진하게 쌓여요. // The longer the loop, the more salt builds up inside the kidney.
> 35 ÷ 80 ≈ 0.44 L < 1.0 L → 물을 얻음 || 35 ÷ 80 ≈ 0.44 L < 1.0 L → gains water :: 집합관을 지나며 물이 더 많이 빠져나와 오줌이 진해져요. // More water leaves the collecting duct on the way, making stronger urine.
! 물이니까 조금은 도움이 된다고 하기 → 오줌보다 짠 물은 마실수록 몸의 물을 줄여요 // It is water, so a little must help → Water saltier than your urine leaves you with less
* 오줌을 얼마나 진하게 만들 수 있느냐가 마실 수 있는 물을 정해요. // How concentrated your urine can be decides what water you can drink.
---
: 사방이 물인데 마실 물이 없다. 표류한 뱃사람들의 이야기예요. 왜 바닷물은 마시면 안 될까요? // Water everywhere, and not a drop to drink. That is the story of sailors lost at sea. Why can they not drink seawater?
: 콩팥은 소금을 물에 녹여서만 내보낼 수 있어요. 쓰레기를 봉투에 담아야 버릴 수 있는 것과 같죠. // Kidneys can only throw salt out dissolved in water, just as you need a bag to take out the trash.
$ 35 g :: 바닷물 1리터에는 소금이 35그램 있어요. // One litre of seawater holds 35 grams of salt.
$ 35 ÷ 20 = 1.75 L :: 그런데 우리 콩팥은 1리터에 20그램까지만 담아요. 그래서 물이 1.75리터나 필요해요. // But our kidneys can pack only about 20 grams into a litre. So they need 1.75 litres of water.
? 1리터를 마시고 1.75리터를 내보내면 어떻게 될까요? // If you drink 1 litre and lose 1.75, what happens?
$ −0.75 L :: 몸의 물이 0.75리터 줄어요. 마실수록 더 말라 가는 거예요. // Your body is short by 0.75 litres. The more you drink, the drier you get.
: 몸은 에이디에이치를 내어 물을 아끼려 하지만, 콩팥이 만들 수 있는 가장 진한 오줌에도 한계가 있어요. // The body releases ADH to save water, but there is a limit to how strong our urine can be.
: 정리할게요. 들어온 소금을 내보내는 데 드는 물과 마신 물을 견주면 답이 나와요. // To sum up, compare the water you drink with the water needed to remove its salt.
@sbi4u-f
# 바다거북을 살리려면 알을 지킬까, 어른을 지킬까 // Save the turtles: eggs or adults?
k 1,3
~tab [시기~Stage] | [시작할 때 수~Number at start] | [다음 시기까지 사는 비율~Fraction surviving] ; [알~eggs] | 1000 | 0.60 ; [새끼 (첫해)~hatchlings (year 1)] | 600 | 0.10 ; [어린 거북~juveniles] | 60 | 0.050 ; [어른~adults] | 3 | –
S 바다거북은 20년 넘게 자라야 알을 낳아요. 어린 거북은 새우잡이 그물에 많이 걸려 죽어요. 표는 알 1000개를 따라간 단순한 모형이에요. // Sea turtles take over 20 years to reach breeding age, and many juveniles drown in shrimp nets. The table is a simple model following 1000 eggs.
? 알을 지켜 부화율을 0.90으로 올리는 계획과, 그물에 탈출구를 달아 어린 거북의 생존율을 0.15로 올리는 계획을 견주어 보세요. // Compare two plans. One guards nests and raises egg survival to 0.90. The other puts escape doors in nets and raises juvenile survival to 0.15.
- 비율을 차례로 곱해 어른의 수를 구한다 // Multiply the fractions to get the number of adults
- 한 번에 하나만 바꾸어 견준다 // Change one fraction at a time
> 지금: 1000 × 0.60 × 0.10 × 0.050 = 3 || now: 1000 × 0.60 × 0.10 × 0.050 = 3 :: 살아남으려면 모든 시기를 지나야 하니 곱해요. // A turtle must survive every stage, so we multiply.
> 알 보호: 1000 × 0.90 × 0.10 × 0.050 = 4.5 || nests: 1000 × 0.90 × 0.10 × 0.050 = 4.5 :: 1.5배로 늘어요. // That is 1.5 times as many.
> 그물 탈출구: 1000 × 0.60 × 0.10 × 0.15 = 9 || nets: 1000 × 0.60 × 0.10 × 0.15 = 9 :: 3배로 늘어요. 비율이 가장 낮고 크게 올릴 수 있는 곳을 바꾼 덕분이에요. // That is 3 times as many, because the lowest fraction had the most room to rise.
^ 0.90 ÷ 0.60 = 1.5, 0.15 ÷ 0.050 = 3으로, 바뀐 비율만큼 어른의 수가 바뀌어요. // 0.90 ÷ 0.60 = 1.5 and 0.15 ÷ 0.050 = 3. The number of adults changes by the same factor.
? 바다거북의 생존 곡선은 I, II, III형 가운데 무엇일까요? // Is the sea turtle's survivorship curve type I, II or III?
> 첫해에 94% 죽음 → III형 || 94% die by the end of year 1 → type III :: 1000개에서 60마리만 남았어요. 어릴 때 많이 죽고 어른은 오래 살아요. // Only 60 of 1000 remain. Many die young, but adults live long.
> 새끼 많음, 돌보지 않음 || many young, no care :: r 전략과 비슷하지만, 늦게 자라 오래 사는 점은 K 전략을 닮아 딱 나뉘지 않아요. // This resembles an r-strategist, but slow growth and long life resemble a K-strategist, so the labels do not fit neatly.
? 어른 한 마리가 평생 알 1000개를 낳는다면, 개체군이 줄지 않으려면 1000개에서 어른이 몇 마리 나와야 할까요? 암수가 반반이에요. // If each female lays 1000 eggs in her life, how many adults must come from them for the population to hold steady? Half are female.
> 어미와 아비를 대신할 2마리 || 2, to replace a mother and a father :: 암컷 하나가 암컷 하나를 남겨야 해요. // Each female must leave one female.
> 3마리면 조금 늘어남 || 3 means slight growth :: 새우잡이가 늘어 0.050이 0.030이 되면 1.8마리로 줄어들기 시작해요. // If more shrimp fishing cuts 0.050 to 0.030, it falls to 1.8 and the population shrinks.
! 많이 죽는 알부터 지켜야 한다고 하기 → 비율을 얼마나 크게 바꿀 수 있는지를 견주어야 해요 // Protect the stage with the most deaths first → Compare how much each fraction can be raised
* 살아남는 비율은 곱해지니, 가장 크게 올릴 수 있는 시기를 찾으세요. // Survival fractions multiply, so find the stage where the gain is largest.
---
: 바닷가에서 알을 지키는 봉사자들의 모습은 감동적이에요. 그런데 그것이 거북을 살리는 가장 좋은 방법일까요? // Volunteers guarding turtle nests make a moving picture. But is that the best way to save turtles?
$ 1000 × 0.60 × 0.10 × 0.050 = 3 :: 알 1000개에서 어른이 되는 것은 3마리뿐이에요. 고비마다 살아남는 비율을 곱한 값이에요. // From 1000 eggs, only 3 become adults. We get that by multiplying the survival at each hurdle.
$ 0.60 → 0.90 :: 알을 잘 지켜서 0.6을 0.9로 올리면 어른은 4.5마리, 한 배 반이 돼요. // Guard the nests well, raise 0.6 to 0.9, and you get 4.5 adults, one and a half times as many.
? 이번에는 그물에 탈출구를 달아 어린 거북을 살리면 어떨까요? // Now what if nets had escape doors to save the juveniles?
$ 0.050 → 0.15 :: 살아남는 비율이 세 배가 되니 어른도 세 배, 9마리가 돼요. // Survival triples, so the number of adults triples too, to 9.
: 알은 수가 많아 눈에 잘 띄지만, 이미 고비를 넘긴 어린 거북 한 마리가 훨씬 귀해요. // Eggs are many and easy to see. But a juvenile that has already passed the early hurdles is far more precious.
: 실제로도 이런 계산 덕분에 새우잡이 그물에 탈출구를 달게 되었어요. // Calculations like this helped bring escape doors to real shrimp nets.
: 정리할게요. 개체군을 도우려면 마음이 가는 곳이 아니라, 비율이 가장 크게 오를 수 있는 곳을 찾으세요. // To sum up, to help a population, look for the stage with the most to gain, not the one that tugs at your heart.
# 얼룩말홍합이 호수를 채우는 속도 // How fast zebra mussels fill a lake
k 2,3
~gr [처음 발견한 뒤 (해)~years since first found] ; [1 m²의 홍합 (천 마리)~mussels per m² (thousands)] ; ~0,0.1 1,0.4 2,1.4 3,4.5 4,10 5,15.5 6,18.6 7,19.6 8,20
S 배의 짐칸 물에 섞여 들어온 얼룩말홍합은 오대호의 바위와 수도관을 뒤덮었어요. 그래프는 어느 호수를 본뜬 모형이고, K는 1 m²에 20 000마리예요. 로지스트 생장에서 증가 속도는 rN(K − N)/K예요. // Zebra mussels arrived in ships' ballast water and covered rocks and pipes across the Great Lakes. The graph is a model of one lake, with K = 20 000 per m². In logistic growth, the rate of increase is rN(K − N)/K.
? r = 1.3/년일 때 N이 2000, 10 000, 18 000이면 증가 속도는 얼마인가요? 가장 빨리 느는 때는 언제인가요? // With r = 1.3 per year, find the rate of increase at N = 2000, 10 000 and 18 000. When is growth fastest?
- 남은 자리의 비율 (K − N)/K를 먼저 구한다 // First find the fraction of room left, (K − N)/K
- 거기에 rN을 곱한다 // Multiply it by rN
> 2000: 1.3 × 2000 × 0.90 = 2340 :: 자리는 많지만 번식할 어미가 적어요. // There is plenty of room but few parents.
> 10 000: 1.3 × 10 000 × 0.50 = 6500 :: 어미도 많고 자리도 절반이 남아 가장 빨라요. // There are many parents and half the room is left, so growth is fastest.
> 18 000: 1.3 × 18 000 × 0.10 = 2340 :: 어미는 많지만 바위와 먹이가 거의 남지 않았어요. // There are many parents but almost no rock or food left.
^ 그래프에서 가장 가파른 곳은 10천 마리인 4년째로, K의 절반과 같아요. // The graph is steepest at year 4, when N is 10 thousand, half of K.
? 없애기 가장 좋은 때는 언제이고, 왜 그때를 놓치기 쉬울까요? // When is the best time to remove them, and why is that time easily missed?
> 처음 1~2년 || the first 1 or 2 years :: 수가 적어 모두 찾아 없앨 가능성이 있어요. // With so few, it may be possible to find them all.
> 눈에 띄지 않음 || they go unnoticed :: 지수 생장의 처음은 거의 평평해 보여서 심각하게 여기지 않아요. // The start of exponential growth looks nearly flat, so no one worries.
? 절반을 긁어내어 20 000에서 10 000으로 줄이면 문제가 풀릴까요? // Would scraping off half, from 20 000 to 10 000, solve the problem?
> 증가 속도가 가장 큰 곳으로 감 || it moves to the fastest growth :: 자리를 비워 주니 1년에 6500마리씩 다시 늘어요. // Clearing room lets them return at 6500 a year.
> K를 낮추거나 퍼지지 않게 함 || lower K or stop the spread :: 배를 씻고 말려 새 호수로 옮기지 않게 하는 편이 효과가 커요. // Washing and drying boats to protect other lakes works better.
! K에 가까울수록 빨리 는다고 하기 → 증가 속도는 K의 절반에서 가장 크고 K에서는 0이에요 // Growth is fastest near K → It is fastest at half of K and zero at K
* 증가 속도 = 어미의 수 × 남은 자리예요. // Growth rate is parents times room left.
---
: 손톱만 한 조개가 발전소의 물길을 막은 적이 있어요. 오대호의 얼룩말홍합 이야기예요. // A shellfish the size of a fingernail once clogged the intake of a power plant. This is the story of zebra mussels in the Great Lakes.
: 처음 두 해는 그래프가 거의 평평해요. 사람들은 별일 아니라고 생각했죠. // For the first two years the graph is almost flat. People thought it was nothing.
: 늘어나는 속도는 두 가지를 곱한 값이에요. 새끼를 낳을 어미의 수와, 아직 남은 자리예요. // The speed of growth is two things multiplied together, the number of parents and the room still left.
$ 10 000 × 0.50 × 1.3 = 6500 :: 절반이 찼을 때는 어미도 많고 자리도 많아서 1년에 6500마리씩 늘어요. 이때가 가장 빨라요. // When it is half full, there are many parents and plenty of room, so it grows by 6500 a year. This is the fastest.
? 그럼 꽉 찼을 때 절반을 긁어내면 문제가 풀릴까요? // So if it is full and we scrape off half, is the problem solved?
: 오히려 가장 빨리 느는 곳으로 데려다 놓은 셈이에요. 몇 해면 도로 가득 차요. // We have only moved it to the point of fastest growth. In a few years it is full again.
: 그래서 처음부터 막는 것이 최고예요. 배를 옮길 때 씻고 말리라는 안내판이 그래서 있어요. // So keeping them out is best. That is why signs tell boaters to clean and dry their boats.
: 정리할게요. 로지스트 생장은 절반에서 가장 빠르고, 양쪽 끝에서는 느려요. // To sum up, logistic growth is fastest at the halfway point and slow at both ends.
# 두 나라의 30년 뒤 // Two countries, 30 years on
k 1,4,5
~tab [나라 (모형)~Country (model)] | [인구~Population] | [출생률~Births] | [사망률~Deaths] | [15세 미만~Under 15] ; P | [2000만~20 million] | 3.8% | 0.8% | 45% ; Q | [4000만~40 million] | 1.0% | 1.0% | 16%
S 두 나라의 지금 인구와 1년 동안의 출생률, 사망률이에요. 이민은 없고 비율도 변하지 않는다고 단순하게 생각해요. 두 배가 되는 데 걸리는 햇수는 약 70 ÷ (증가율 %)로 어림해요. // Here are the populations and yearly birth and death rates of two model countries. Assume no migration and constant rates. Doubling time is roughly 70 ÷ (growth rate in %).
? P와 Q의 인구가 언제 같아질지 어림하고, 30년 뒤 P의 인구를 구해 보세요. // Estimate when P will match Q, and find P's population in 30 years.
- 출생률에서 사망률을 빼 증가율을 구한다 // Subtract deaths from births to get the growth rate
- 두 배가 되는 시간으로 어림한다 // Estimate with doubling time
> P: 3.8 − 0.8 = 3.0% :: 이민이 없으니 태어난 수에서 죽은 수만 빼요. // With no migration, growth is births minus deaths.
> 70 ÷ 3.0 ≈ 23년 → 4000만 || 70 ÷ 3.0 ≈ 23 years → 40 million :: 이때 늘지 않는 Q와 같아져요. // At that point P equals Q, which is not growing.
> 2000만 × 1.03^30 ≈ 4900만 || 20 million × 1.03^30 ≈ 49 million :: 해마다 그해 인구의 3퍼센트가 늘어나니 지수 생장이에요. // Each year adds 3 percent of that year's population, so growth is exponential.
^ 23년에 4000만이고 7년 더 늘면 4000만 × 1.03^7 ≈ 4900만으로 맞아요. // At 23 years it is 40 million, and 7 more years give 40 × 1.03^7 ≈ 49 million.
? P의 가족들이 오늘부터 아이를 둘만 낳아도 인구는 몇십 년 더 늘어요. 왜 그럴까요? // Even if families in P had only two children from today, the population would keep growing for decades. Why?
> 45%가 15세 미만 || 45% are under 15 :: 아직 부모가 되지 않은 사람이 많아요. // Many people have not yet become parents.
> 태어나는 수 > 죽는 수 || births > deaths :: 젊은 세대가 저마다 둘씩 낳는 동안 나이 든 세대는 수가 적어요. 이것을 인구 관성이라고 해요. // The large young generation has children while the old generation is small. This is called population momentum.
? 30년 뒤 두 나라가 저마다 먼저 준비해야 할 것은 무엇일까요? // What should each country prepare for first over the next 30 years?
> P: 식량, 학교, 일자리 || P: food, schools, jobs :: 먹거리도 2.5배 필요해요. 곡식을 직접 먹는 비율이 높으면 같은 땅으로 더 많이 먹여요. // It needs almost 2.5 times the food. Eating more grain directly feeds more people from the same land.
> Q: 노인을 돌볼 사람 || Q: care for the elderly :: 어린이가 적으니 일할 사람 한 명이 돌볼 노인이 늘어요. // With few children, each worker will support more older people.
! 3%씩 30년이면 90% 는다고 하기 → 늘어난 사람도 아이를 낳으니 곱해야 하고 약 2.4배가 돼요 // 3% for 30 years is 90% more → The added people have children too, so multiply, giving about 2.4 times
* 증가율은 빠르기를, 연령 분포는 앞날을 알려 줘요. // Growth rate tells the speed, and age structure tells the future.
---
: 지금은 큐 나라의 인구가 피 나라의 두 배예요. 그런데 우리가 어른이 되면 순서가 바뀔지도 몰라요. // Today country Q has twice the people of country P. By the time you are grown, the order may have flipped.
$ 3.8 − 0.8 = 3.0% :: 피 나라는 태어나는 사람이 훨씬 많아서 1년에 3 퍼센트씩 늘어요. // In country P, far more people are born than die, so it grows by 3 percent a year.
? 겨우 3 퍼센트인데, 두 배가 되려면 얼마나 걸릴까요? // It is only 3 percent. How long until it doubles?
$ 70 ÷ 3.0 ≈ 23 :: 70을 증가율로 나누면 돼요. 약 23년. 갓난아기가 대학을 마칠 때쯤이에요. // Just divide 70 by the growth rate. About 23 years, when a newborn would be finishing university.
: 해마다 같은 수가 아니라 같은 비율로 늘기 때문이에요. 새로 태어난 사람도 나중에 부모가 되니까요. // It grows by the same percent each year, not the same number, because the newcomers become parents as well.
: 연령 분포도 보세요. 피 나라는 열다섯 살이 안 된 사람이 거의 절반이에요. 부모가 될 사람이 줄을 서 있는 셈이죠. // Look at the ages too. Almost half of country P is under fifteen, a long line of future parents.
: 그래서 출생률이 내려가도 인구는 한동안 더 늘어요. 무거운 기차가 바로 멈추지 못하는 것과 같아요. // So even if birth rates drop, the population keeps growing for a while, like a heavy train that cannot stop at once.
: 정리할게요. 증가율로 두 배가 되는 때를 구하고, 연령 분포로 그다음 일을 내다보세요. // To sum up, use the growth rate to find the doubling time, and the age structure to look beyond it.
`);
