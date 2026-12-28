/* Grade 11 화학 (SCH3U) 응용 카드. 형식은 js/apply.js 맨 위에 */
(window.APL = window.APL || []).push(String.raw`
@sch3u-b
# 구리의 원자량은 왜 63.55일까 // Why is copper's atomic mass 63.55?
k 1
~tab [동위 원소~Isotope] | [질량 (u)~Mass (u)] | [비율~Abundance] ; ⁶³Cu | 62.93 | 69.15% ; ⁶⁵Cu | 64.93 | 30.85%
S 전선 속의 구리 원자를 하나씩 저울에 올린다면 질량이 63.55 u인 원자는 하나도 없어요. 구리는 중성자 수가 다른 두 동위 원소가 섞여 있어요. 어느 구리 광산에서 캐도 섞인 비율은 거의 같아요. // If you could weigh the copper atoms in a wire one by one, not a single atom would have a mass of 63.55 u. Copper is a mixture of two isotopes with different numbers of neutrons, and the mix is almost the same in every mine.
? 구리의 평균 원자량을 구하고, 왜 두 질량의 한가운데인 63.93이 아닌지 설명해 보세요. // Find the average atomic mass of copper, and explain why it is not the midpoint, 63.93.
- 비율을 소수로 바꾼다 // Change each percent to a decimal
- 질량에 비율을 곱해 더한다 // Multiply each mass by its share and add
> 62.93 × 0.6915 = 43.52 :: 원자 100개 가운데 69개쯤이 가벼운 쪽이니 그만큼 무게를 실어요. // About 69 of every 100 atoms are the light kind, so it counts for that share.
> 64.93 × 0.3085 = 20.03 :: 무거운 쪽은 31개쯤이에요. // About 31 are the heavy kind.
> 43.52 + 20.03 = 63.55 u :: 주기율표에 적힌 값이 나와요. 흔한 ⁶³Cu 쪽으로 치우친 평균이에요. // This is the value in the periodic table, an average pulled toward the common ⁶³Cu.
^ 평균은 62.93과 64.93 사이에 있고, 더 흔한 62.93에 가까워요. // The average lies between 62.93 and 64.93, closer to the common 62.93.
? 두 구리 원자의 중성자 수를 저마다 구하고, 전선으로 쓸 때 성질이 다를지 판단해 보세요. 구리의 원자 번호는 29예요. // Find the neutrons in each copper atom, and decide whether they behave differently in a wire. Copper's atomic number is 29.
> 63 − 29 = 34개, 65 − 29 = 36개 || 63 − 29 = 34, 65 − 29 = 36 :: 질량수에서 양성자 수를 빼요. // Subtract the protons from the mass number.
> 전자 29개로 같음 → 화학적 성질 같음 || same 29 electrons → same chemistry :: 전기를 통하고 녹스는 일은 전자가 하니, 중성자가 달라도 거의 같아요. // Conducting and reacting are the work of electrons, so extra neutrons hardly matter.
? 리튬은 ⁶Li(6.015 u)와 ⁷Li(7.016 u)로 되어 있고 평균이 6.941 u예요. ⁷Li의 비율을 구해 보세요. // Lithium consists of ⁶Li (6.015 u) and ⁷Li (7.016 u), and its average is 6.941 u. Find the abundance of ⁷Li.
> 7.016x + 6.015(1 − x) = 6.941 :: 모르는 비율을 x라 하면 나머지는 1 − x예요. // Call the unknown share x. The rest is 1 − x.
> 1.001x = 0.926 → x ≈ 0.925 :: 괄호를 풀고 6.015를 빼요. // Expand and subtract 6.015.
> ⁷Li 약 92.5% || ⁷Li ≈ 92.5% :: 평균이 7에 아주 가까우니 무거운 쪽이 흔하다는 짐작과 맞아요. // The average is very close to 7, so the heavy one should be common, and it is.
! 두 질량을 더해 2로 나누기 → 섞인 비율을 곱해서 더해요 // Add the masses and divide by 2 → Multiply each mass by its share, then add
* 주기율표의 원자량은 흔한 정도를 반영한 평균이에요. // Atomic mass in the table is an average weighted by abundance.
---
: 구리의 원자량은 63.55예요. 그런데 이 질량을 가진 구리 원자는 세상에 하나도 없어요. 어떻게 된 걸까요? // Copper's atomic mass is 63.55. Yet not one copper atom in the world has that mass. How can that be?
: 가족의 평균 자녀 수가 1.5명이라고 해서 반쪽짜리 아이가 있는 건 아니죠. 원자량도 그런 평균이에요. // An average family may have 1.5 children, but nobody has half a child. Atomic mass is that kind of average.
$ ⁶³Cu 69%   ⁶⁵Cu 31% :: 구리 원자를 100개 집으면 69개쯤은 가볍고 31개쯤은 무거워요. 무거운 쪽은 중성자가 두 개 더 있어요. // Pick up 100 copper atoms and about 69 are light and 31 are heavy. The heavy ones have two more neutrons.
? 그러면 평균은 한가운데일까요, 아니면 어느 한쪽으로 치우칠까요? // So is the average in the middle, or pulled to one side?
$ 62.93 × 0.6915 + 64.93 × 0.3085 :: 흔한 쪽이 더 세게 끌어당겨요. 그래서 질량에 흔한 정도를 곱해서 더하는 거예요. // The common one pulls harder. That is why we multiply each mass by how common it is, and then add.
$ 43.52 + 20.03 = 63.55 u :: 더하면 63.55, 주기율표의 값과 똑같아요. // Added together, they give 63.55, just as in the periodic table.
: 두 원자는 무게만 조금 달라요. 전자는 둘 다 29개라서 전기도 똑같이 통하고 녹도 똑같이 슬어요. // The two atoms differ only in mass. Both have 29 electrons, so they conduct and corrode in the same way.
: 정리할게요. 원자량은 원자 하나의 무게가 아니라, 섞여 있는 동위 원소들의 평균이에요. // To sum up, atomic mass is not the mass of one atom but the average of its mixed isotopes.
# 배터리는 왜 하필 리튬일까 // Why are batteries made with lithium?
k 2
~tab [원소~Element] | [원자 반지름 (pm)~Atomic radius (pm)] | [이온화 에너지 (kJ/mol)~Ionization energy (kJ/mol)] | [몰 질량 (g/mol)~Molar mass (g/mol)] ; Li | 152 | 520 | 6.94 ; Na | 186 | 496 | 22.99 ; K | 227 | 419 | 39.10
S 충전지는 금속 원자가 전자를 내놓았다가 다시 받으며 전기를 저장해요. 1족 원소는 모두 전자 하나를 내놓아요. 이온화 에너지는 기체 원자에서 전자 하나를 떼어 내는 데 드는 에너지예요. 회사는 가벼우면서 전기를 많이 담는 재료를 찾고 있어요. // A rechargeable battery stores electricity as metal atoms give up electrons and take them back. Every Group 1 element gives up one electron. Ionization energy is the energy needed to remove an electron from a gaseous atom. A company wants a light material that holds a lot of charge.
? 아래로 갈수록 이온화 에너지가 작아지는 까닭을 설명하고, 전자 1몰을 내놓는 데 필요한 금속의 질량을 견주어 보세요. // Explain why ionization energy falls down the group, and compare the mass of metal needed to release 1 mol of electrons.
- 바깥 전자가 핵에서 얼마나 먼지 본다 // See how far the outer electron is from the nucleus
- 원자 1몰이 전자 1몰을 내놓는다 // One mole of atoms gives one mole of electrons
> Li → K: 껍질 2 → 4층, 반지름 152 → 227 pm || Li → K: 2 → 4 shells, radius 152 → 227 pm :: 껍질이 늘수록 바깥 전자가 핵에서 멀어져요. // Each added shell puts the outer electron farther from the nucleus.
> 멀고 가려짐 → 당기는 힘 약함 → 520 → 419 kJ/mol || farther and shielded → weaker pull → 520 → 419 kJ/mol :: 안쪽 전자가 핵의 힘을 가려 주기도 해서 떼기 쉬워져요. // Inner electrons also shield the nucleus, so the electron comes off more easily.
> Li 6.94 g, Na 22.99 g, K 39.10 g :: 세 원소 모두 원자 하나에 전자 하나이니, 1몰의 질량만 견주면 돼요. // All give one electron per atom, so just compare molar masses.
> 22.99 ÷ 6.94 ≈ 3.3배 || 22.99 ÷ 6.94 ≈ 3.3 times :: 같은 전기를 담는 데 나트륨은 리튬보다 세 배 넘게 무거워요. 그래서 전화기에는 리튬이에요. // For the same charge, sodium is over three times heavier. That is why phones use lithium.
^ 이온화 에너지만 보면 칼륨이 가장 쉽지만 가장 무거워요. 재료는 한 가지 성질만으로 고르지 않아요. // By ionization energy alone, potassium is easiest, but it is heaviest. Materials are not chosen by one property.
? 같은 주기의 플루오린은 이온화 에너지가 1681 kJ/mol로 리튬의 세 배가 넘어요. 까닭은 무엇일까요? // Fluorine, in the same period, has an ionization energy of 1681 kJ/mol, over three times lithium's. Why?
> 양성자 3개 → 9개, 껍질은 똑같이 2층 || protons 3 → 9, both with 2 shells :: 가려 주는 안쪽 전자는 둘로 같은데 핵이 당기는 힘은 커졌어요. // Shielding is the same, with two inner electrons, but the nucleus pulls harder.
> 더 작은 원자 → 전자를 꽉 붙잡음 || smaller atom → holds electrons tightly :: 그래서 플루오린은 전자를 내놓지 않고 오히려 받아요. // So fluorine does not give up electrons but takes them.
? 전기를 저장하는 큰 창고에는 나트륨 배터리를 쓰자는 의견이 있어요. 왜 자동차에는 불리한데 창고에는 괜찮은지 판단해 보세요. // Some suggest sodium batteries for large electricity-storage sites. Judge why sodium is a drawback for cars but fine for a building.
> 자동차: 무게를 싣고 다녀야 함 → 리튬 || car: must carry its battery → lithium :: 배터리가 무거우면 그것을 옮기는 데 에너지를 써요. // A heavy battery uses energy just to be moved.
> 창고: 움직이지 않음, 나트륨은 소금에서 얻음 || building: does not move, sodium comes from salt :: 무게보다 값과 구하기 쉬운지가 중요해요. // Cost and supply matter more than mass.
! 아래로 갈수록 양성자가 많으니 전자를 더 세게 잡는다고 하기 → 껍질이 늘어 멀어지고 가려져서 약해져요 // More protons down a group means a stronger hold → Extra shells add distance and shielding, so the hold weakens
* 멀고 가려진 전자일수록 떼기 쉬워요. // The farther and more shielded an electron is, the easier it is to remove.
---
: 전화기도 전기 자동차도 리튬 배터리를 써요. 주기율표에 원소가 백 개도 넘는데 왜 하필 리튬일까요? // Phones and electric cars run on lithium batteries. With over a hundred elements to choose from, why lithium?
: 배터리에는 전자를 잘 내놓는 원소가 필요해요. 바깥 전자가 하나뿐인 1족이 딱 맞죠. // A battery needs an element that gives up electrons easily. Group 1, with a single outer electron, fits well.
$ Li 520   Na 496   K 419 :: 이온화 에너지는 전자를 떼는 값이에요. 아래로 갈수록 값이 싸져요. // Ionization energy is the price of removing an electron. Going down the group, it gets cheaper.
: 껍질이 늘어나서 그래요. 전자가 멀리 있고, 안쪽 전자들이 핵을 가리고 있으니 붙잡는 힘이 약해지는 거예요. // That is because shells are added. The electron is farther away and the inner electrons block the nucleus, so the hold is weaker.
? 그러면 가장 쉽게 내놓는 칼륨이 가장 좋은 배터리일까요? // Then does potassium, the easiest, make the best battery?
$ 6.94 g   22.99 g   39.10 g :: 무게를 볼까요? 똑같은 전기를 담는 데 리튬은 7그램이면 되는데 칼륨은 39그램이나 필요해요. // Look at the mass. To hold the same charge, lithium needs 7 grams, but potassium needs 39.
: 들고 다니는 물건에는 가벼운 것이 으뜸이에요. 하지만 움직이지 않는 창고라면 값싼 나트륨도 좋은 선택이죠. // For things we carry, light wins. For a storage building that never moves, cheap sodium is a good choice.
: 정리할게요. 아래로 갈수록 전자를 떼기 쉽지만 무거워져요. 재료를 고를 때는 성질을 함께 따져요. // To sum up, down the group electrons come off more easily, but atoms get heavier. We weigh several properties together.
# 이름표가 떨어진 흰 가루 세 병 // Three jars of white powder with no labels
k 3,4
~tab [병~Jar] | [녹는점~Melting point] | [물에 녹인 뒤 전기~Conducts when dissolved] ; A | 801 °C | [통함~yes] ; B | 186 °C | [안 통함~no] ; C | 772 °C | [통함~yes]
S 과학실 정리를 하다가 이름표가 떨어진 흰 가루 세 병을 찾았어요. 장부에는 염화 나트륨, 염화 칼슘, 설탕(C₁₂H₂₂O₁₁)이라고 적혀 있어요. 맛을 보는 것은 절대 안 돼요. 이온 결합 물질은 이온이 단단히 붙잡고 있고, 분자 물질은 분자끼리의 힘이 약해요. // While tidying the lab you find three unlabelled jars of white powder. The list says sodium chloride, calcium chloride and sugar (C₁₂H₂₂O₁₁). You must never taste them. In ionic compounds ions hold on tightly, while in molecular compounds the forces between molecules are weak.
? 어느 병이 설탕인지 결합으로 설명하고, 이온 결합 물질 두 가지의 화학식을 전하로 구해 보세요. // Use bonding to decide which jar is sugar, and work out the formulas of the two ionic compounds from the charges.
- 녹는점과 전기로 결합의 종류를 가른다 // Use melting point and conductivity to sort by bond type
- 전하의 합이 0이 되게 이온의 수를 맞춘다 // Choose ion numbers so the charges add to 0
> B: 낮은 녹는점, 전기 안 통함 → 분자 물질 || B: low melting point, no conduction → molecular :: 분자는 물에 녹아도 전하가 없는 채로 흩어지니 전기를 나를 것이 없어요. // Molecules spread out in water with no charge, so nothing carries current.
> A, C: 높은 녹는점, 전기 통함 → 이온 결합 물질 || A, C: high melting point, conduct → ionic :: 물에 녹으면 이온이 풀려 움직이며 전하를 날라요. // Dissolving frees the ions, which move and carry charge.
> Na⁺ + Cl⁻ → NaCl :: +1과 −1이라 하나씩이면 합이 0이에요. // +1 and −1 cancel one to one.
> Ca²⁺ + 2 Cl⁻ → CaCl₂ :: +2를 지우려면 −1이 둘 필요해요. // It takes two −1 ions to cancel +2.
^ 전하의 합은 2 + 2 × (−1) = 0이에요. // Total charge: 2 + 2 × (−1) = 0.
? A와 C를 가려낼 실험을 하나 설계해 보세요. 탄산 칼슘은 물에 녹지 않아요. // Design one test to tell A from C. Calcium carbonate does not dissolve in water.
> 녹인 뒤 Na₂CO₃ 용액을 넣음 || dissolve, then add Na₂CO₃ solution :: 탄산 이온이 칼슘 이온을 만나는지 보려고요. // This shows whether carbonate ions meet calcium ions.
> 흰 앙금 → CaCl₂, 변화 없음 → NaCl || white solid → CaCl₂, no change → NaCl :: Ca²⁺와 CO₃²⁻가 만나 CaCO₃가 가라앉아요. // Ca²⁺ and CO₃²⁻ form CaCO₃, which settles out.
? 넷째 병에는 “염화 철”이라고만 적혀 있어요. 왜 이 이름만으로는 모자란지, N₂O₄처럼 분자 물질의 이름은 어떻게 다르게 붙이는지 설명해 보세요. // A fourth jar says only “iron chloride.” Explain why this name is not enough, and how naming differs for a molecular compound such as N₂O₄.
> FeCl₂: 염화 철(II), FeCl₃: 염화 철(III) || FeCl₂: iron(II) chloride, FeCl₃: iron(III) chloride :: 철은 +2도 +3도 되니 로마 숫자로 전하를 밝혀야 해요. // Iron can be +2 or +3, so Roman numerals show the charge.
> N₂O₄: 사산화 이질소 || N₂O₄: dinitrogen tetroxide :: 분자 물질은 이온 전하가 없으니 원자의 수를 이름에 직접 넣어요. // With no ion charges to go by, molecular names state the number of atoms.
! 염화 칼슘을 CaCl로 쓰기 → 전하의 합이 0이 되게 CaCl₂로 써요 // Write calcium chloride as CaCl → Make the charges add to 0, giving CaCl₂
* 전하가 화학식을 정하고, 결합이 성질을 정해요. // Charges decide the formula, and bonds decide the properties.
---
: 똑같이 생긴 흰 가루가 세 병 있어요. 이름표는 떨어졌고 맛을 보는 것은 절대 안 돼요. 어떻게 가려낼까요? // Three jars of white powder look the same. The labels are gone, and tasting is strictly forbidden. How do we tell them apart?
: 눈으로 볼 수 없는 결합이 성질로 드러나요. 그래서 가열해 보고, 물에 녹여 전기를 흘려 봐요. // Bonds are invisible, but they show up as properties. So we heat the powders, and we test their solutions with electricity.
$ B: 186 °C :: 이 병은 훨씬 낮은 온도에서 녹아요. 분자끼리 잡은 손이 약하다는 뜻이죠. 전기도 안 통하니 설탕이에요. // This one melts at a much lower temperature, so its molecules hold each other weakly. It does not conduct either. It is sugar.
? 그러면 소금물에는 왜 전기가 흐를까요? // So why does salt water conduct?
: 소금은 이온으로 되어 있어서 녹으면 양이온과 음이온이 풀려나요. 이 이온들이 움직이며 전하를 날라요. // Salt is made of ions. When it dissolves, positive and negative ions are set free, and as they move they carry charge.
$ Ca²⁺ + 2 Cl⁻ → CaCl₂ :: 화학식도 전하가 정해요. 칼슘은 더하기 2, 염소는 빼기 1이니 염소가 둘 있어야 딱 맞아요. // Charges set the formula too. Calcium is plus two and chloride minus one, so two chlorides are needed.
: 철처럼 전하가 두 가지인 금속은 이름에 로마 숫자를 넣어요. 안 그러면 어느 것인지 알 수 없으니까요. // For metals such as iron that can have two charges, the name includes a Roman numeral. Otherwise nobody knows which one it is.
: 정리할게요. 녹는점과 전기로 결합을 알아내고, 전하로 화학식을 알아내요. // To sum up, melting point and conductivity reveal the bond, and charges reveal the formula.
@sch3u-c
# 에어백은 어떻게 0.04초 만에 부풀까 // How does an airbag fill in 0.04 seconds?
k 1
~flow 🚗 [부딪힘 감지~crash sensed] > ⚡ [NaN₃에 불꽃~spark hits NaN₃] > 💨 [기체로 부풂~gas fills the bag]
S 옛 에어백에는 아자이드화 나트륨(NaN₃)이라는 고체가 들어 있었어요. 충돌을 느끼면 전기 불꽃이 고체를 가열해 나트륨과 질소 기체로 바꾸어요. 고체일 때보다 부피가 수백 배 커져요. // Older airbags held a solid called sodium azide (NaN₃). When a crash is sensed, an electric spark heats it and turns it into sodium and nitrogen gas, which takes up hundreds of times more space.
? 반응식을 맞춰 쓰고 반응의 종류를 판단해 보세요. 왜 공기를 펌프로 넣지 않고 화학 반응을 쓸까요? // Write the balanced equation and identify the reaction type. Why use a chemical reaction and not a pump?
- 반응물과 생성물의 수를 본다 // Look at the number of reactants and products
- 질소는 N₂로 나온다는 것을 기억한다 // Remember that nitrogen is released as N₂
> NaN₃ → Na + N₂ :: 먼저 물질의 식을 써요. 질소 기체는 원자 둘이 짝을 이뤄요. // Write the substances first. Nitrogen gas comes in pairs.
> 2 NaN₃ → 2 Na + 3 N₂ :: 왼쪽의 질소는 3개씩, 오른쪽은 2개씩이니 6개로 맞춰요. // Nitrogen comes in 3s on the left and 2s on the right, so match them at 6.
> 한 물질 → 두 물질: 분해 || one substance → two: decomposition :: 하나가 갈라져 더 단순한 물질이 돼요. // One substance splits into simpler ones.
> 고체 → 기체, 0.04초 || solid → gas, 0.04 s :: 펌프는 이만큼을 몇 초나 걸려 넣어요. 몸이 핸들에 닿기 전에 끝나야 해요. // A pump would take seconds. The bag must be full before you reach the wheel.
^ 양쪽에 나트륨 2개, 질소 6개로 같아요. // Both sides have 2 sodium and 6 nitrogen atoms.
? 생긴 나트륨은 물에 닿으면 위험해서 질산 칼륨으로 없애요. 10 Na + 2 KNO₃ → K₂O + 5 Na₂O + N₂가 맞춰진 식인지 확인해 보세요. // The sodium is dangerous near water, so potassium nitrate removes it. Check that 10 Na + 2 KNO₃ → K₂O + 5 Na₂O + N₂ is balanced.
> Na 10 = 10, K 2 = 2, N 2 = 2 :: 원소마다 양쪽을 세어요. // Count each element on both sides.
> O: 2 × 3 = 6, 1 + 5 = 6 :: 산소까지 같으니 맞춰진 식이에요. 덤으로 질소가 더 나와 에어백을 채워요. // Oxygen matches too, so it is balanced. As a bonus, it releases more nitrogen to fill the bag.
? 나트륨이 남아 물에 닿으면 어떤 반응이 일어나는지 반응식과 종류를 쓰고, 왜 위험한지 설명해 보세요. // If leftover sodium met water, write the equation and type of reaction, and explain the danger.
> 2 Na + 2 H₂O → 2 NaOH + H₂ :: 나트륨이 물에서 수소의 자리를 빼앗아요. // Sodium takes the place of hydrogen in water.
> 단일 치환 → 불붙는 H₂와 부식성 NaOH || single displacement → flammable H₂ and corrosive NaOH :: 뜨거운 곳에서 수소가 터질 수 있고, 수산화 나트륨은 살갗을 상하게 해요. // Hydrogen could ignite in the heat, and sodium hydroxide burns skin.
! 질소 기체를 N으로 쓰기 → 질소는 원자 둘이 붙은 N₂로 써요 // Write nitrogen gas as N → Nitrogen exists as pairs, N₂
* 하나가 여럿으로 갈라지면 분해예요. // One substance splitting into several is decomposition.
---
: 차가 부딪히고 눈을 깜빡이기도 전에 에어백은 벌써 다 부풀어 있어요. 그 많은 기체는 어디서 나올까요? // Before you can blink in a crash, the airbag is already full. Where does all that gas come from?
: 작은 통에 든 고체에서 나와요. 옛 에어백에는 나트륨과 질소로 된 고체가 들어 있었어요. // It comes from a solid in a small canister. Older airbags used a solid made of sodium and nitrogen.
$ 2 NaN₃ → 2 Na + 3 N₂ :: 불꽃이 튀면 고체가 나트륨과 질소로 갈라져요. 하나가 여럿으로 갈라지니 분해 반응이에요. // A spark splits the solid into sodium and nitrogen. One substance becomes more than one, so this is decomposition.
? 그런데 왜 앞에 2와 3을 붙여야 할까요? // But why do we need the numbers 2 and 3 in front?
: 고체에는 질소가 3개씩 묶여 있고, 기체는 2개씩 짝을 지어요. 둘 다 맞으려면 6개가 가장 작은 수예요. // The solid holds nitrogen in threes, and the gas comes in pairs. Six is the smallest number that works for both.
$ 2 Na + 2 H₂O → 2 NaOH + H₂ :: 그런데 남은 나트륨은 물과 만나면 수소를 내고 불이 붙을 수 있어요. 그래서 다른 약품을 넣어 바로 없애요. // Leftover sodium, though, reacts with water to give hydrogen and can catch fire. So another chemical is added to remove it at once.
: 반응 하나가 생명을 구하고, 다음 반응이 그 뒤처리를 하는 셈이에요. 요즘은 독성이 더 적은 물질을 써요. // One reaction saves a life, and the next one cleans up after it. Today's airbags use less toxic substances.
: 정리할게요. 반응물이 하나이고 생성물이 여럿이면 분해예요. 식은 원자의 수가 맞아야 완성돼요. // To sum up, one reactant and several products means decomposition. And an equation is finished only when the atoms balance.
# 배 밑에 아연 덩어리를 왜 붙일까 // Why bolt blocks of zinc to a ship?
k 2
~tab [활동도가 큰 차례~Most to least active] | [원소~Element] ; 1 | [마그네슘~Magnesium] Mg ; 2 | [아연~Zinc] Zn ; 3 | [철~Iron] Fe ; 4 | [구리~Copper] Cu
S 강철로 만든 배는 바닷물 속에서 빨리 녹슬어요. 그래서 배 밑에 아연 덩어리를 볼트로 붙여요. 한두 해가 지나면 아연은 녹아 작아지지만 강철은 멀쩡해요. // Steel ships rust quickly in seawater, so blocks of zinc are bolted to the hull. After a year or two the zinc has shrunk, but the steel is still sound.
? 활동도 서열을 써서 아연이 강철을 지키는 까닭을 설명하고, 구리 덩어리를 붙이면 어떻게 될지 예상해 보세요. // Use the activity series to explain how zinc protects steel, and predict what copper blocks would do.
- 두 금속 가운데 어느 쪽이 전자를 더 잘 내놓는지 본다 // See which metal gives up electrons more easily
- 전자를 내놓는 쪽이 이온이 되어 녹는다 // The one that gives up electrons becomes ions and dissolves
> Zn이 Fe보다 위 → 아연이 먼저 전자를 내놓음 || Zn above Fe → zinc gives up electrons first :: 활동도가 큰 금속일수록 이온이 되기 쉬워요. // The more active a metal is, the more easily it becomes ions.
> Zn → Zn²⁺ + 2 e⁻ :: 이 전자가 강철로 흘러가 철이 이온이 되는 것을 막아요. // These electrons flow into the steel and keep iron from becoming ions.
> Cu가 Fe보다 아래 → 철이 먼저 녹음 || Cu below Fe → iron dissolves first :: 구리를 붙이면 이번에는 철이 희생되어 더 빨리 녹슬어요. // With copper attached, iron is the one sacrificed and rusts faster.
^ 아연이 작아지고 강철이 멀쩡했다는 관찰과 맞아요. // This matches what is seen: the zinc shrinks and the steel stays sound.
? 묻어 둔 강철관은 마그네슘 덩어리를 전선으로 이어 지켜요. 관에 직접 닿지 않아도 되는 까닭은 무엇일까요? // Buried steel pipes are protected by magnesium blocks joined with a wire. Why does the block not have to touch the pipe?
> Mg → Mg²⁺ + 2 e⁻ :: 마그네슘은 표에서 가장 위라 전자를 더 잘 내놓아요. // Magnesium is at the top, so it gives up electrons even more readily.
> 전자가 전선을 따라 강철로 감 || electrons travel along the wire to the steel :: 필요한 것은 닿는 것이 아니라 전자가 지날 길이에요. // What matters is a path for electrons, not contact.
? 아연판을 황산 구리 용액에 넣는 반응과 구리판을 황산 아연 용액에 넣는 반응 가운데 어느 것이 일어나는지 판단하고 반응식을 써 보세요. // Which reacts: zinc in copper(II) sulfate solution, or copper in zinc sulfate solution? Write the equation.
> Zn + CuSO₄ → ZnSO₄ + Cu :: 위의 아연이 아래의 구리를 밀어내요. 푸른 물이 옅어지고 붉은 구리가 붙어요. // Zinc, higher up, pushes copper out. The blue fades and reddish copper forms.
> Cu + ZnSO₄ → 반응 없음 || Cu + ZnSO₄ → no reaction :: 아래에 있는 금속은 위의 금속을 밀어낼 수 없어요. // A metal lower down cannot push out one above it.
! 튼튼한 금속을 붙여야 지켜진다고 하기 → 더 잘 반응하는 금속이 대신 녹아야 지켜져요 // Protect steel with a tougher metal → Protect it with a more reactive metal that dissolves instead
* 더 활동적인 금속이 먼저 희생돼요. // The more active metal is sacrificed first.
---
: 큰 배의 밑바닥에는 아연 덩어리가 붙어 있어요. 장식도 아니고 무게를 더하려는 것도 아니에요. 그럼 왜 붙였을까요? // The hulls of large ships carry blocks of zinc. They are not decoration or extra weight. So why are they there?
: 녹슨다는 것은 철이 전자를 잃고 이온이 되어 떨어져 나가는 일이에요. 그것을 막으려면 누군가 대신 전자를 내주면 돼요. // Rusting means iron loses electrons and leaves as ions. To stop it, something else must give up electrons instead.
$ Mg > Zn > Fe > Cu :: 활동도 서열은 전자를 잘 내놓는 차례예요. 아연은 철보다 위에 있어요. // The activity series ranks metals by how readily they give up electrons. Zinc sits above iron.
$ Zn → Zn²⁺ + 2 e⁻ :: 그래서 둘이 붙어 있으면 아연이 먼저 전자를 내주고 녹아요. 철은 그 전자를 받아 그대로 남죠. // So when they are joined, zinc gives up electrons and dissolves first. The iron receives them and stays as it is.
? 그러면 값비싼 구리를 붙이면 더 잘 지켜질까요? // Would expensive copper protect it even better?
: 정반대예요. 구리는 철보다 아래에 있으니 이번에는 철이 희생돼요. 배가 더 빨리 녹슬어요. // Just the opposite. Copper is below iron, so now iron is the one sacrificed, and the ship rusts faster.
: 아연 덩어리는 다 녹기 전에 새것으로 바꿔 주면 돼요. 배를 새로 만드는 것보다 훨씬 싸죠. // The zinc only has to be replaced before it is used up. That is far cheaper than a new ship.
: 정리할게요. 서열에서 위에 있는 금속이 먼저 반응해요. 그 성질을 이용해 중요한 금속을 지킬 수 있어요. // To sum up, the metal higher in the series reacts first, and we can use that to protect the one we care about.
# 텐트 안에서 버너를 켜면 // Lighting a camp stove inside a tent
k 3
~tab [연소~Combustion] | [뷰테인 2 mol이 쓰는 산소~O₂ used by 2 mol of butane] ; [이산화 탄소가 생김~forms CO₂] | 13 mol ; [일산화 탄소가 생김~forms CO] | 9 mol
S 비 오는 캠핑 날, 텐트를 꼭 닫고 뷰테인(C₄H₁₀) 버너로 라면을 끓이려고 해요. 처음에는 파란 불꽃이었는데 점점 노란 불꽃이 되고 냄비가 까매졌어요. // On a rainy camping day, you shut the tent tight and cook noodles on a butane (C₄H₁₀) stove. The flame starts out blue but turns yellow, and the pot goes black.
? 완전 연소와 일산화 탄소가 생기는 연소의 반응식을 맞춰 쓰고, 불꽃이 바뀐 까닭과 위험을 설명해 보세요. // Write balanced equations for complete combustion and for combustion that forms carbon monoxide. Explain the change in the flame and the danger.
- C, H, O의 차례로 수를 맞춘다 // Balance C, then H, then O
- 산소가 반쪽이면 모두 두 배로 한다 // If oxygen comes out as a half, double everything
> 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O :: 탄소 8개는 산소 16개, 수소 20개는 산소 10개가 필요해 모두 26개예요. // 8 carbons need 16 O and 20 hydrogens need 10 O, 26 in all.
> 2 C₄H₁₀ + 9 O₂ → 8 CO + 10 H₂O :: 탄소마다 산소가 하나뿐이라 8 + 10 = 18개면 돼요. // With only one O per carbon, 8 + 10 = 18 is enough.
> 산소 13 → 9 mol: 닫힌 텐트에서 산소가 줄면 CO || O₂ 13 → 9 mol: in a closed tent, less oxygen gives CO :: 산소가 모자라면 탄소가 산소를 하나밖에 못 얻거나, 아예 못 얻어 그을음이 돼요. // Short of oxygen, a carbon atom gets only one O, or none and becomes soot.
> CO는 헤모글로빈에 산소보다 200배쯤 세게 붙음 || CO binds hemoglobin about 200 times more strongly than O₂ :: 냄새도 색도 없어 모르는 새에 몸에 산소가 끊겨요. // It has no smell or colour, so the body is starved of oxygen without warning.
^ 둘째 식의 산소는 왼쪽 18개, 오른쪽 8 + 10 = 18개로 맞아요. // In the second equation, oxygen is 18 on the left and 8 + 10 = 18 on the right.
? 노란 불꽃이 나고 냄비가 까매지는 것은 무엇 때문일까요? // What makes the flame yellow and the pot black?
> 2 C₄H₁₀ + 5 O₂ → 8 C + 10 H₂O :: 산소가 더 모자라면 탄소가 그대로 알갱이로 남아요. // With even less oxygen, carbon is left as particles.
> 뜨거운 탄소 알갱이 → 노란빛, 식으면 그을음 || hot carbon particles → yellow glow, cooled → soot :: 냄비에 붙은 검은 것은 다 타지 못한 연료예요. // The black on the pot is fuel that did not finish burning.
? “창문을 조금 열면 괜찮다”는 친구에게 무엇이라고 할까요? 어지러움을 느낄 때 할 일도 차례로 써 보세요. // What would you tell a friend who says, “It is fine if we open a small window”? List what to do if someone feels dizzy.
> 작은 틈 → 산소가 넉넉한지 알 수 없음 || small gap → no way to know if oxygen is enough :: CO는 느낄 수 없으니 버너는 언제나 밖에서 써요. // You cannot sense CO, so stoves are always used outside.
> 밖으로 나감 → 119나 911에 신고 → 돌아가지 않음 || get out → call 911 → do not go back in :: 불을 끄려고 머물면 그 사이에 쓰러질 수 있어요. // Staying to turn it off could make you collapse.
! 냄새가 안 나면 안전하다고 하기 → 일산화 탄소는 냄새가 없으니 경보기와 환기로 지켜요 // No smell means it is safe → Carbon monoxide has no smell, so rely on alarms and fresh air
* 산소가 모자라면 CO₂ 대신 CO와 그을음이 생겨요. // Without enough oxygen, you get CO and soot in place of CO₂.
---
: 비 오는 날 텐트 안에서 라면을 끓이면 참 아늑할 것 같죠? 그런데 해마다 이러다 목숨을 잃는 사람이 있어요. // Cooking noodles inside a tent on a rainy day sounds cozy. But every year, people die doing exactly that.
: 버너의 뷰테인은 산소가 넉넉하면 파란 불꽃으로 타서 이산화 탄소와 물이 돼요. // With plenty of oxygen, butane burns with a blue flame and becomes carbon dioxide and water.
$ 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O :: 뷰테인 2몰에 산소가 13몰이나 필요해요. 닫힌 텐트에서는 금방 모자라죠. // Two moles of butane need 13 moles of oxygen. In a closed tent, that runs short fast.
? 산소가 모자라면 탄소는 어떻게 될까요? // What happens to the carbon when oxygen runs short?
$ 2 C₄H₁₀ + 9 O₂ → 8 CO + 10 H₂O :: 탄소마다 산소를 하나씩밖에 못 얻어요. 이렇게 생긴 것이 일산화 탄소예요. // Each carbon atom gets only one oxygen. The result is carbon monoxide.
: 이 기체는 산소보다 훨씬 세게 피에 달라붙어요. 냄새도 색도 없어서 졸리다고 느끼다가 그대로 쓰러져요. // This gas sticks to your blood far more strongly than oxygen. It has no smell or colour, so people just feel sleepy and collapse.
: 노란 불꽃과 까만 냄비는 산소가 모자란다는 신호예요. 보이면 바로 끄고 밖으로 나가야 해요. // A yellow flame and a black pot are signs of too little oxygen. If you see them, turn it off and get outside.
: 정리할게요. 연료가 같아도 산소의 양에 따라 생기는 물질이 달라져요. 버너는 꼭 밖에서 써요. // To sum up, the same fuel makes different products depending on oxygen. Always use a stove outdoors.
@sch3u-d
# 휘발유 1 L에서 나오는 이산화 탄소 // Carbon dioxide from 1 L of gasoline
k 1,3
~bars [질량 (g)~mass (g)] ; [휘발유 1 L~1 L of gasoline]=700 ; [이산화 탄소~carbon dioxide]=2160
S “휘발유 1 L를 태우면 이산화 탄소가 2 kg 넘게 나온다”는 광고를 보고 친구가 말했어요. “휘발유가 700 g밖에 안 되는데 어떻게 2 kg이 나와? 거짓말이야.” 휘발유를 옥테인(C₈H₁₈, 114 g/mol)이라고 생각해 확인해 봐요. // A friend sees an ad saying that burning 1 L of gasoline makes over 2 kg of carbon dioxide. “Gasoline is only 700 g per litre. How can it make 2 kg? That is a lie.” Treat gasoline as octane (C₈H₁₈, 114 g/mol) and check.
? 2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O예요. 휘발유 700 g에서 나오는 이산화 탄소(44.0 g/mol)의 질량을 구해 보세요. // Given 2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O, find the mass of carbon dioxide (44.0 g/mol) from 700 g of gasoline.
- 질량을 몰로 바꾼다 // Change mass to moles
- 계수의 비로 다른 물질의 몰을 구한다 // Use the coefficient ratio for the other substance
- 다시 질량으로 바꾼다 // Change back to mass
> 700 ÷ 114 = 6.14 mol :: 반응식의 계수는 질량이 아니라 입자 수의 비라서 먼저 몰로 바꿔요. // Coefficients compare numbers of particles, not masses, so we go to moles first.
> 6.14 × 16/2 = 49.1 mol CO₂ :: 옥테인 하나에 탄소가 8개라 이산화 탄소도 8개가 돼요. // Each octane has 8 carbons, so it makes 8 CO₂.
> 49.1 × 44.0 ≈ 2160 g :: 2 kg이 넘으니 광고가 맞아요. // That is over 2 kg, so the ad is right.
^ 공기에서 온 산소의 질량이 더해졌어요. 이산화 탄소 44 g 가운데 32 g은 산소예요. // The extra mass is oxygen from the air. Of every 44 g of CO₂, 32 g is oxygen.
? 이때 공기에서 쓴 산소(32.0 g/mol)의 질량을 구해 보세요. // Find the mass of oxygen (32.0 g/mol) taken from the air.
> 6.14 × 25/2 = 76.8 mol :: 옥테인 2에 산소 25의 비예요. // The ratio is 25 oxygen to 2 octane.
> 76.8 × 32.0 ≈ 2460 g :: 연료보다 세 배 넘게 무거운 산소가 들어가요. // Over three times as much oxygen as fuel goes in.
? 가족이 100 km에 8 L를 쓰는 차를 한 해 15 000 km 타요. 한 해에 나오는 이산화 탄소를 톤으로 구하고, 줄일 방법을 하나 숫자로 보여 주세요. // A family drives 15 000 km a year in a car using 8 L per 100 km. Find the yearly CO₂ in tonnes, and show one way to cut it with numbers.
> 15 000 ÷ 100 × 8 = 1200 L :: 먼저 한 해에 쓰는 연료를 구해요. // First find the fuel used in a year.
> 1200 × 2.16 ≈ 2590 kg ≈ 2.6 t :: 자동차 한 대의 무게보다도 많아요. // That is more than the mass of the car itself.
> 5분의 1을 버스로 → 약 0.5 t 감소 || one fifth by bus → about 0.5 t less :: 버스도 연료를 쓰니 실제로 줄어드는 양은 이보다 조금 작아요. // The bus burns fuel too, so the real saving is a little smaller.
! 질량에 바로 계수의 비를 곱하기 → 몰로 바꾼 다음 계수의 비를 써요 // Apply the coefficient ratio to masses → Change to moles first, then use the ratio
* 질량에서 몰로, 몰에서 몰로, 몰에서 질량으로 가요. // Go from mass to moles, moles to moles, and moles to mass.
---
: 휘발유 1리터는 700그램쯤이에요. 그런데 태우면 이산화 탄소가 2킬로그램 넘게 나온대요. 말이 될까요? // A litre of gasoline is about 700 grams. Yet burning it is said to make over 2 kilograms of carbon dioxide. Can that be true?
? 없던 무게가 어디에서 생겼을지 먼저 짐작해 보세요. // Take a guess first. Where does the extra mass come from?
$ 700 ÷ 114 = 6.14 mol :: 확인하려면 개수로 세어야 해요. 반응식은 입자의 수를 말해 주니까요. 그래서 먼저 몰로 바꿔요. // To check, we must count, because an equation tells us numbers of particles. So we change to moles first.
$ 6.14 × 8 = 49.1 mol :: 옥테인 하나에는 탄소가 여덟 개 있어요. 탄소마다 이산화 탄소가 하나씩 생기니 여덟 배가 돼요. // One octane has eight carbons. Each becomes one carbon dioxide, so we multiply by eight.
$ 49.1 × 44.0 ≈ 2160 g :: 다시 무게로 바꾸면 2160그램이에요. 광고가 맞았네요. // Changing back to mass gives 2160 grams. The ad was right.
: 더해진 무게는 산소예요. 탄소 하나가 공기에서 산소를 둘이나 데려왔는데, 산소가 탄소보다 더 무거워요. // The extra mass is oxygen. Each carbon picked up two oxygen atoms from the air, and oxygen is heavier than carbon.
: 물질은 없던 데서 생기지 않아요. 공기 속의 산소까지 저울에 올리면 앞뒤 무게가 똑같아요. // Matter does not come from nowhere. If you weigh the oxygen from the air as well, the mass before and after is the same.
: 정리할게요. 질량을 바로 비교하지 말고, 몰을 거쳐 가세요. 몰이 두 물질을 잇는 다리예요. // To sum up, do not jump from mass to mass. Go through moles. They are the bridge between substances.
# 어느 비료가 더 이득일까 // Which fertilizer is the better buy?
k 2,5
~tab [비료~Fertilizer] | [화학식~Formula] | [몰 질량~Molar mass] | [20 kg 값~Price for 20 kg] ; [요소~Urea] | CO(NH₂)₂ | 60.06 g/mol | $42 ; [질산 암모늄~Ammonium nitrate] | NH₄NO₃ | 80.05 g/mol | $35
S 옥수수를 키우는 농부가 두 비료를 놓고 고민해요. 옥수수에 필요한 것은 비료 전체가 아니라 그 속의 질소(14.01 g/mol)예요. 순수한 화합물은 어디에서 만들어도 원소의 질량 비가 언제나 같아요. // A corn farmer is choosing between two fertilizers. What corn needs is not the whole fertilizer but the nitrogen (14.01 g/mol) in it. A pure compound always has the same proportion of elements by mass, wherever it is made.
? 두 비료의 질소 비율을 구하고, 질소 1 kg에 드는 돈을 견주어 보세요. // Find the percent nitrogen in each, and compare the cost of 1 kg of nitrogen.
- 화학식 속 질소의 질량을 몰 질량으로 나눈다 // Divide the mass of nitrogen in the formula by the molar mass
- 20 kg 속의 질소로 값을 나눈다 // Divide the price by the nitrogen in 20 kg
> 요소: 2 × 14.01 ÷ 60.06 = 46.7% || urea: 2 × 14.01 ÷ 60.06 = 46.7% :: NH₂가 둘이니 질소도 둘이에요. // Two NH₂ groups mean two nitrogen atoms.
> 질산 암모늄: 28.02 ÷ 80.05 = 35.0% || ammonium nitrate: 28.02 ÷ 80.05 = 35.0% :: NH₄에 하나, NO₃에 하나 있어요. // One in NH₄ and one in NO₃.
> 요소: 42 ÷ (20 × 0.467) = $4.50/kg || urea: 42 ÷ (20 × 0.467) = $4.50/kg :: 20 kg 속의 질소는 9.34 kg이에요. // There are 9.34 kg of nitrogen in 20 kg.
> 질산 암모늄: 35 ÷ (20 × 0.350) = $5.00/kg || ammonium nitrate: 35 ÷ (20 × 0.350) = $5.00/kg :: 봉지 값은 싸지만 질소가 적어 오히려 비싸요. // The bag is cheaper, but it holds less nitrogen, so it costs more.
^ 두 비료 모두 화학식에 질소가 2개인데 요소의 몰 질량이 더 작으니 비율이 큰 것이 당연해요. // Both have 2 N per formula, and urea has the smaller molar mass, so its percent must be higher.
? 농부가 질소 56 kg을 주려면 요소가 몇 kg 필요할까요? // How many kilograms of urea supply 56 kg of nitrogen?
> 56 ÷ 0.467 ≈ 120 kg :: 요소의 46.7퍼센트가 질소이니 그 비율로 나누어요. // Since 46.7 percent of urea is nitrogen, divide by that share.
> 120 ÷ 20 = 6 봉지 || 120 ÷ 20 = 6 bags :: 비율이 언제나 같으니 어느 회사 것이든 같아요. // The proportion is fixed, so this holds for any brand.
? 이름 모를 비료를 분석하니 N 21.2%, H 6.1%, S 24.3%, O 48.4%였어요. 실험식을 구해 보세요. (H 1.01, S 32.07, O 16.00 g/mol) // An unknown fertilizer is 21.2% N, 6.1% H, 24.3% S and 48.4% O. Find its empirical formula. (H 1.01, S 32.07, O 16.00 g/mol)
> N 1.51, H 6.04, S 0.758, O 3.03 mol :: 100 g이 있다고 생각하고 저마다 몰 질량으로 나누어요. // Imagine 100 g and divide each mass by its molar mass.
> ÷ 0.758 → N 2, H 8, S 1, O 4 :: 가장 작은 수로 나누면 원자의 비가 보여요. // Dividing by the smallest shows the ratio of atoms.
> N₂H₈SO₄ = (NH₄)₂SO₄ :: 황산 암모늄이에요. 질소와 함께 황도 주는 비료예요. // It is ammonium sulfate, a fertilizer that supplies sulfur as well as nitrogen.
! 봉지 값이 싼 것이 이득이라고 하기 → 필요한 원소 1 kg의 값으로 견주어요 // The cheaper bag is the better buy → Compare the cost per kilogram of the element you need
* 화학식만 있으면 원소의 비율을 알 수 있어요. // A formula is all you need to find the percent of each element.
---
: 비료 두 봉지가 있어요. 하나는 42달러, 하나는 35달러예요. 싼 것을 사면 될까요? // Here are two bags of fertilizer, one for 42 dollars and one for 35. Should you just buy the cheaper one?
: 농부가 정말 사고 싶은 것은 질소예요. 과자를 살 때 봉지 크기가 아니라 과자 양을 봐야 하는 것과 같죠. // What the farmer really wants is nitrogen. It is like buying chips by the amount inside and not by the size of the bag.
$ 28.02 ÷ 60.06 = 46.7% :: 요소의 화학식에는 질소가 둘 있어요. 질소의 무게를 전체로 나누면 절반 가까이가 질소예요. // The formula of urea has two nitrogen atoms. Divide their mass by the total, and nearly half of it is nitrogen.
$ 28.02 ÷ 80.05 = 35.0% :: 질산 암모늄도 질소가 둘이지만 전체가 더 무거워요. 그래서 비율은 35 퍼센트예요. // Ammonium nitrate also has two, but the whole is heavier, so the share is 35 percent.
? 그러면 질소 1킬로그램을 더 싸게 주는 쪽은 어디일까요? // So which one gives a kilogram of nitrogen for less?
$ $4.50   $5.00 :: 계산하면 요소는 4달러 50센트, 질산 암모늄은 5달러예요. 비싼 봉지가 오히려 이득이네요. // Urea works out to 4 dollars and 50 cents, and ammonium nitrate to 5 dollars. The dearer bag is the better deal.
: 이 계산이 언제나 통하는 까닭은 순수한 화합물의 비율이 정해져 있어서예요. 캐나다 요소도 한국 요소도 똑같아요. // This always works because a pure compound has a fixed composition. Urea from Canada and urea from Korea are the same.
: 정리할게요. 원소의 무게를 전체 무게로 나누세요. 이 비율이 물건의 진짜 값어치를 알려 줘요. // To sum up, divide the mass of the element by the mass of the whole. That share tells you what you are really paying for.
# 실험실에서 아스피린 만들기 // Making aspirin in the lab
k 3,4
~tab # | [살리실산~Salicylic acid] | [아세트산 무수물~Acetic anhydride] | [아스피린~Aspirin] ; [몰 질량~Molar mass] | 138.1 g/mol | 102.1 g/mol | 180.2 g/mol ; [쓴 양과 얻은 양~Used or obtained] | 2.00 g | 5.40 g | 2.15 g
S 학교 실험에서 아스피린을 만들어요. 살리실산 1몰과 아세트산 무수물 1몰이 아스피린 1몰을 만들어요. 실험서에는 아세트산 무수물을 넉넉히 넣으라고 적혀 있어요. 실험으로 만든 것은 절대 먹지 않아요. // In a school lab you make aspirin. One mole of salicylic acid and one mole of acetic anhydride make one mole of aspirin. The instructions say to use plenty of acetic anhydride. Never swallow anything made in a lab.
? 한계 반응물을 찾고, 이론적 수득량과 퍼센트 수득률을 구해 보세요. // Find the limiting reactant, the theoretical yield and the percentage yield.
- 두 반응물을 몰로 바꾸어 견준다 // Change both reactants to moles and compare
- 모자란 쪽으로 생성물을 구한다 // Use the one that runs out to find the product
- 실제로 얻은 양을 이론값으로 나눈다 // Divide the actual yield by the theoretical yield
> 2.00 ÷ 138.1 = 0.01448 mol :: 살리실산의 몰수예요. // This is the amount of salicylic acid.
> 5.40 ÷ 102.1 = 0.0529 mol :: 1 대 1로 반응하니 훨씬 남아요. 한계 반응물은 살리실산이에요. // They react one to one, so there is far more than needed. Salicylic acid is limiting.
> 0.01448 × 180.2 = 2.61 g :: 살리실산이 모두 아스피린이 됐을 때의 양이에요. // This is the mass if every bit became aspirin.
> 2.15 ÷ 2.61 × 100 = 82.4% :: 실제로는 이론값의 82퍼센트쯤을 얻었어요. // In practice we got about 82 percent of the theoretical yield.
^ 수득률이 100퍼센트보다 작으니 그럴듯해요. 이론값을 넘었다면 덜 말랐다고 의심해야 해요. // It is below 100 percent, which is reasonable. Above it, we would suspect a damp product.
? 남은 아세트산 무수물은 몇 g일까요? 왜 일부러 남게 넣을까요? // How many grams of acetic anhydride are left? Why add too much on purpose?
> (0.0529 − 0.0145) × 102.1 ≈ 3.92 g :: 쓴 만큼 빼고 다시 질량으로 바꿔요. // Subtract what was used and change back to mass.
> 비싼 쪽을 다 쓰려고 값싼 쪽을 넉넉히 || use plenty of the cheap one to use up the other :: 더 귀한 물질이 남아 버려지는 일을 막아요. // This keeps the more valuable substance from being wasted.
? 다른 모둠은 2.80 g을 얻고 “수득률이 107%라 우리가 가장 잘했다”고 해요. 판단해 보고, 어떻게 확인할지 써 보세요. // Another group gets 2.80 g and says, “Our yield is 107%, so we did best.” Judge this and describe how to check.
> 2.80 ÷ 2.61 = 107% → 물질이 새로 생길 수 없음 || 2.80 ÷ 2.61 = 107% → matter cannot be created :: 물이나 남은 반응물이 섞여 무거워진 거예요. // Water or leftover reactant is adding mass.
> 말려서 질량이 안 변할 때까지 재고, 녹는점 확인 || dry to constant mass, then check the melting point :: 순수하면 녹는점이 좁고 알려진 값과 맞아요. // A pure sample melts sharply at the known value.
! 질량이 작은 쪽을 한계 반응물이라고 하기 → 몰로 바꾸어 계수의 비와 견주어요 // The smaller mass is limiting → Change to moles and compare with the ratio
* 먼저 떨어지는 반응물이 생성물의 양을 정해요. // The reactant that runs out first sets the amount of product.
---
: 오늘은 실험실에서 아스피린을 만들어요. 재료를 넣은 만큼 약이 다 나올까요? // Today we make aspirin in the lab. Will everything we put in turn into aspirin?
: 샌드위치를 생각해 봐요. 빵이 스무 장 있어도 치즈가 세 장이면 치즈 샌드위치는 세 개예요. 먼저 떨어지는 것이 개수를 정하죠. // Think of sandwiches. With twenty slices of bread but three slices of cheese, you get three cheese sandwiches. What runs out first sets the number.
$ 0.0145 mol   0.0529 mol :: 몰로 세어 보니 살리실산이 훨씬 적어요. 하나씩 짝지어 반응하니 이쪽이 먼저 떨어져요. // Counted in moles, there is far less salicylic acid. They react one to one, so it runs out first.
$ 0.0145 × 180.2 = 2.61 g :: 그러니 아무리 잘해도 아스피린은 2.61그램이 끝이에요. 이것을 이론적 수득량이라고 해요. // So even a perfect experiment gives only 2.61 grams. This is the theoretical yield.
? 실제로는 2.15그램을 얻었어요. 나머지는 어디로 갔을까요? // We actually got 2.15 grams. Where did the rest go?
: 비커 벽에 붙고, 거름종이에 남고, 물에 조금 녹아 나갔어요. 반응이 끝까지 가지 않았을 수도 있고요. // Some stuck to the beaker, some stayed on the filter paper, and some dissolved in the water. The reaction may not have finished either.
$ 2.15 ÷ 2.61 = 82.4% :: 그래서 수득률은 82 퍼센트예요. 학교 실험으로는 훌륭한 값이에요. // So the yield is 82 percent, which is excellent for a school lab.
: 정리할게요. 몰로 바꾸어 모자란 쪽을 찾고, 그것으로 이론값을 구한 뒤, 실제 양을 나누면 돼요. // To sum up, change to moles, find what runs out, work out the theoretical yield, and divide the actual amount by it.
@sch3u-e
# 병원 수액은 왜 하필 0.90%일까 // Why is hospital saline exactly 0.90%?
k 2,3
~icons 💧 [진한 소금물 5.0 mol/L~concentrate, 5.0 mol/L] ; 🧪 [수액 500 mL~500 mL of saline]
S 병원에서 쓰는 생리 식염수는 용액 100 mL에 염화 나트륨(58.44 g/mol) 0.90 g이 들어 있어요. 피와 녹은 입자의 농도가 비슷해서 적혈구가 붓거나 쪼그라들지 않아요. 약국에서는 진한 소금물을 묽혀 만들어요. // Saline used in hospitals contains 0.90 g of sodium chloride (58.44 g/mol) in every 100 mL. It has about the same concentration of dissolved particles as blood, so red blood cells neither swell nor shrink. The pharmacy makes it by diluting a concentrated solution.
? 수액 500 mL의 몰 농도를 구하고, 5.0 mol/L 소금물로 만들려면 몇 mL가 필요한지 구해 보세요. // Find the molar concentration of 500 mL of saline, and the volume of 5.0 mol/L solution needed to make it.
- 소금의 질량을 몰로 바꾸어 부피(L)로 나눈다 // Change the mass of salt to moles and divide by litres
- 묽혀도 소금의 몰수는 같다 // Diluting does not change the moles of salt
> 0.90 × 5 = 4.5 g :: 100 mL에 0.90 g이니 500 mL에는 다섯 배예요. // With 0.90 g per 100 mL, 500 mL needs five times as much.
> 4.5 ÷ 58.44 = 0.0770 mol :: 입자의 수를 견주려고 몰로 바꿔요. // Moles let us compare numbers of particles.
> 0.0770 ÷ 0.500 = 0.154 mol/L :: 농도는 용액 1 L에 든 몰수예요. // Concentration is the moles in 1 L of solution.
> V₁ = 0.154 × 500 ÷ 5.0 = 15.4 mL :: 묽히기 앞뒤의 소금이 같으니 c₁V₁ = c₂V₂예요. // The salt is the same before and after, so c₁V₁ = c₂V₂.
^ 5.0 mol/L의 15.4 mL에는 0.0154 × 5.0 = 0.0770 mol이 있어 앞의 값과 같아요. // 15.4 mL of 5.0 mol/L holds 0.0154 × 5.0 = 0.0770 mol, the same as before.
? 진한 소금물 15.4 mL에 물 500 mL를 부으면 왜 틀릴까요? // Why is it wrong to add 500 mL of water to the 15.4 mL?
> 15.4 + 500 = 515.4 mL → 0.149 mol/L :: 전체 부피가 500 mL를 넘어 묽어져요. // The total passes 500 mL, so the solution is too dilute.
> 부피 플라스크에 넣고 눈금까지 물 채우기 || put it in a volumetric flask and fill to the 500 mL mark :: 농도의 분모는 넣은 물이 아니라 용액 전체의 부피예요. // Concentration is based on the volume of solution, not of water added.
? 실수로 증류수를 정맥에 넣으면 적혈구에 어떤 일이 생길까요? 9% 소금물이라면요? // What would happen to red blood cells if pure water were put in a vein by mistake? What about 9% salt water?
> 증류수: 물이 세포 안으로 → 부풀어 터짐 || pure water: water enters cells → they swell and burst :: 물은 녹은 입자가 많은 쪽으로 움직여요. // Water moves toward the side with more dissolved particles.
> 9%: 물이 밖으로 → 쪼그라듦 || 9%: water leaves → cells shrink :: 열 배 진하니 물이 빠져나가요. 소수점 하나가 생명을 좌우해요. // It is ten times too strong, so water leaves. One decimal place can cost a life.
! 물을 500 mL 붓기 → 용액 전체가 500 mL가 되도록 채워요 // Add 500 mL of water → Add water until the solution totals 500 mL
* 묽혀도 녹은 물질의 몰수는 그대로예요. // Diluting never changes the moles of solute.
---
: 병원에서 맞는 수액은 그냥 물이 아니라 묽은 소금물이에요. 농도는 0.9 퍼센트로 정해져 있어요. 왜 하필 그 값일까요? // The drip you get in a hospital is not plain water but dilute salt water, always 0.9 percent. Why that number?
: 피와 비슷하게 맞춘 거예요. 너무 묽으면 적혈구가 부풀어 터지고, 너무 진하면 쪼그라들어요. // It is matched to blood. If it is too dilute, red blood cells swell and burst. If it is too strong, they shrivel.
$ 4.5 ÷ 58.44 = 0.0770 mol :: 500 밀리리터에는 소금이 4.5그램 들어가요. 몰로 바꾸면 0.0770몰이에요. // Five hundred millilitres holds 4.5 grams of salt. That is 0.0770 moles.
$ 0.0770 ÷ 0.500 = 0.154 mol/L :: 부피로 나누면 농도가 나와요. 부피는 꼭 리터로 바꿔서 나누어요. // Divide by the volume to get the concentration. Always change the volume to litres first.
? 이제 진한 소금물로 만들어 볼까요? 물을 부으면 소금의 양은 줄어들까요? // Now let's make it from a strong solution. When we add water, does the amount of salt go down?
$ 5.0 × V₁ = 0.154 × 500 :: 그대로예요. 주스에 물을 타도 과즙이 사라지지는 않죠. 그래서 농도와 부피의 곱이 앞뒤로 같아요. // It stays the same. Adding water to juice does not remove the fruit. So concentration times volume is equal before and after.
$ V₁ = 15.4 mL :: 15.4 밀리리터를 넣고, 전체가 500 밀리리터가 될 때까지 물을 채워요. // Take 15.4 millilitres, then add water until the total is 500 millilitres.
: 정리할게요. 농도는 몰수를 용액의 부피로 나눈 값이고, 묽힐 때는 몰수가 변하지 않아요. // To sum up, concentration is moles divided by the volume of solution, and dilution leaves the moles unchanged.
# 주전자에 낀 하얀 때의 정체 // What is the white crust in the kettle?
k 4
~flow 💧 [칼슘이 녹은 물~water with calcium] > 🌡 [가열~heating] > 🪨 [하얀 물때~white scale]
S 땅속의 석회암을 지난 물에는 칼슘 이온이 녹아 있어요. 이런 물을 센물이라고 해요. 세탁소에서 물 200 L에 칼슘 이온이 1 L마다 80 mg씩 있어 비누가 잘 풀리지 않아요. 탄산 나트륨(105.99 g/mol)을 넣으면 칼슘이 탄산 칼슘으로 가라앉아요. // Water that has passed through limestone contains calcium ions and is called hard water. A laundry has 200 L with 80 mg of calcium ions in each litre, and soap does not lather well. Adding sodium carbonate (105.99 g/mol) makes the calcium settle out as calcium carbonate.
? 알짜 이온 반응식을 쓰고, 칼슘 이온(40.08 g/mol)을 모두 없앨 탄산 나트륨의 질량을 구해 보세요. // Write the net ionic equation, and find the mass of sodium carbonate needed to remove all the calcium ions (40.08 g/mol).
- 실제로 고체가 되는 이온만 남긴다 // Keep only the ions that become the solid
- 칼슘 이온의 몰수를 구해 1 대 1로 견준다 // Find the moles of calcium ions and use the 1 to 1 ratio
> Ca²⁺ + CO₃²⁻ → CaCO₃(s) :: 나트륨 이온은 앞뒤로 물에 녹아 있으니 구경꾼 이온이라 빼요. // Sodium ions stay dissolved throughout, so they are spectators and are left out.
> 80 mg/L × 200 L = 16 000 mg = 16.0 g :: 전체 물에 든 칼슘의 질량이에요. // This is the calcium in all the water.
> 16.0 ÷ 40.08 = 0.399 mol :: 이온끼리 짝을 지으니 개수로 세어야 해요. // Ions pair up, so we must count them.
> 0.399 × 105.99 ≈ 42.3 g :: 칼슘 하나에 탄산 이온 하나가 필요해요. // Each calcium needs one carbonate ion.
^ 전하의 합은 왼쪽 +2 − 2 = 0, 오른쪽 0으로 맞아요. // The charges add to +2 − 2 = 0 on the left and 0 on the right.
? 가라앉은 탄산 칼슘(100.09 g/mol)은 몇 g일까요? // How many grams of calcium carbonate (100.09 g/mol) settle?
> 0.399 mol CaCO₃ :: 칼슘 이온 하나가 탄산 칼슘 하나가 돼요. // Each calcium ion becomes one calcium carbonate.
> 0.399 × 100.09 ≈ 39.9 g :: 이만큼을 걸러 내면 단물이 돼요. // Filter this out and the water is soft.
? 주전자의 물때도 탄산 칼슘이에요. 식초(아세트산)로 닦으면 거품이 나며 사라져요. 어떤 반응인지 쓰고, 진한 염산을 쓰면 안 되는 까닭도 써 보세요. // The scale in a kettle is calcium carbonate too. Vinegar (acetic acid) removes it with bubbles. Describe the reaction, and explain why concentrated hydrochloric acid should not be used.
> 2 CH₃COOH + CaCO₃ → Ca(CH₃COO)₂ + H₂O + CO₂ :: 산이 탄산염을 만나면 이산화 탄소가 거품으로 나와요. 생긴 염은 물에 녹아 씻겨 나가요. // Acid with a carbonate gives bubbles of CO₂, and the salt formed dissolves and washes away.
> 센 산 → 금속 주전자도 녹이고 살갗도 다침 || strong acid → attacks the metal and burns skin :: 약한 산은 천천히 이온을 내놓아 더 안전해요. // A weak acid releases its ions slowly and is safer.
! 알짜 이온 반응식에 Na⁺를 넣기 → 앞뒤로 그대로인 구경꾼 이온은 빼요 // Include Na⁺ in the net ionic equation → Leave out spectator ions that do not change
* 앙금 반응은 두 이온이 만나 물에서 빠져나오는 일이에요. // In a precipitation reaction, two ions meet and leave the solution.
---
: 주전자 바닥을 보면 하얀 껍질이 껴 있을 때가 있어요. 깨끗한 물만 끓였는데 어디서 왔을까요? // The bottom of a kettle sometimes has a white crust. You only boiled clean water, so where did it come from?
: 물은 맑아 보여도 이온이 녹아 있어요. 석회암 지대를 지난 물에는 칼슘 이온이 많죠. 이런 물을 센물이라고 해요. // Even clear water has dissolved ions. Water that has passed through limestone carries a lot of calcium. We call it hard water.
$ Ca²⁺ + CO₃²⁻ → CaCO₃ :: 칼슘 이온이 탄산 이온을 만나면 아주 꽉 붙어서 물이 떼어 내지 못해요. 그래서 고체로 가라앉아요. // When calcium ions meet carbonate ions, they hold on so tightly that water cannot pull them apart. So a solid settles out.
? 세탁소에서는 이 반응을 일부러 일으켜요. 왜 그럴까요? // Laundries cause this reaction on purpose. Why?
: 칼슘이 비누와 먼저 붙어 버리면 빨래가 안 되거든요. 그래서 탄산 나트륨을 넣어 칼슘을 미리 치워요. // Because calcium grabs the soap before it can clean. So they add sodium carbonate to clear out the calcium first.
$ 16.0 g → 0.399 mol → 42.3 g :: 칼슘 16그램을 몰로 바꾸고, 하나에 하나씩 짝지어 탄산 나트륨의 무게로 바꿔요. 42그램쯤이면 돼요. // Change 16 grams of calcium to moles, match them one to one, and change to mass. About 42 grams will do.
: 주전자의 때는 식초로 지워요. 산이 탄산 칼슘을 녹이면서 이산화 탄소 거품이 보글보글 나와요. // Clean the kettle with vinegar. The acid dissolves the calcium carbonate, and bubbles of carbon dioxide fizz out.
: 정리할게요. 실제로 바뀌는 이온만 쓰면 알짜 이온 반응식이에요. 나머지는 구경꾼이에요. // To sum up, the net ionic equation shows only the ions that change. The rest are spectators.
# 콜라 캔 속의 기체는 얼마나 될까 // How much gas is in a can of cola?
k 5
~gr [CO₂의 압력 (kPa)~CO₂ pressure (kPa)] ; [녹는 양 (mol/L)~solubility (mol/L)] ; 0,0 100,0.034 200,0.068 300,0.102 400,0.136
S 콜라 캔을 만들 때 이산화 탄소를 400 kPa의 압력으로 눌러 넣어요. 그래프는 25 °C에서 압력에 따라 물 1 L에 녹는 이산화 탄소의 양이에요. 공기 속 이산화 탄소의 압력은 0.04 kPa쯤밖에 안 돼요. // Cola is canned under carbon dioxide at 400 kPa. The graph shows how much carbon dioxide dissolves in 1 L of water at 25 °C as the pressure changes. In ordinary air, the pressure of carbon dioxide is only about 0.04 kPa.
? 355 mL 캔에 녹은 이산화 탄소의 몰수를 구하고, 모두 빠져나오면 몇 L인지 구해 보세요. 이때 기체 1몰은 24.8 L예요. // Find the moles of carbon dioxide dissolved in a 355 mL can, and the volume if it all escaped. One mole of gas takes up 24.8 L here.
- 그래프에서 400 kPa의 값을 읽는다 // Read the value at 400 kPa
- 농도에 부피(L)를 곱해 몰수를 구한다 // Multiply concentration by litres to get moles
> 400 kPa → 0.136 mol/L :: 압력이 4배면 녹는 양도 4배예요. 원점을 지나는 직선이니까요. // Four times the pressure dissolves four times as much, since the line passes through the origin.
> 0.136 × 0.355 = 0.0483 mol :: 캔의 부피를 리터로 바꾸어 곱해요. // Change the volume to litres and multiply.
> 0.0483 × 24.8 ≈ 1.20 L :: 캔 부피의 세 배가 넘는 기체가 녹아 있어요. // More than three times the can's own volume is dissolved in it.
> 0.04 kPa → 0.00001 mol/L :: 뚜껑을 열면 둘레 공기의 압력에 맞춰야 하니 거의 다 빠져나와요. // Once open, it adjusts to the air around it, so almost all of it leaves.
^ 1.20 ÷ 0.355 ≈ 3.4배예요. 음료 회사가 말하는 3에서 4배와 맞아요. // 1.20 ÷ 0.355 ≈ 3.4 volumes, in line with the 3 to 4 volumes that soda makers quote.
? 따뜻한 차에 둔 캔을 열면 넘치기 쉬운 까닭을 온도로 설명해 보세요. // Explain with temperature why a can left in a warm car overflows more easily.
> 온도 높음 → 기체는 덜 녹음 || warmer → gases dissolve less :: 기체 분자가 빨라져 물에서 더 쉽게 빠져나가요. // Faster gas molecules escape from water more easily.
> 캔 속 압력 커짐 → 열 때 한꺼번에 나옴 || higher pressure inside → a sudden rush on opening :: 그러니 차갑게 한 뒤 열면 덜 넘쳐요. // So chilling it first keeps it from foaming over.
? 설탕은 뜨거운 물에 더 잘 녹는데 이산화 탄소는 왜 반대일까요? 여름에 호수의 물고기가 숨쉬기 힘든 까닭과 이어 보세요. // Sugar dissolves better in hot water, so why is carbon dioxide the opposite? Connect this to why fish struggle in lakes in summer.
> 설탕: 고체를 떼어 내는 데 에너지가 듦 || sugar: energy is needed to pull the solid apart :: 온도가 높으면 물 분자가 결정에서 더 쉽게 떼어 내요. // In hot water, molecules pull sugar off the crystal more easily.
> 기체: 이미 떨어져 있음 → 빨라지면 달아남 || gas: already apart → faster means escape :: 산소도 기체라 여름의 따뜻한 물에는 적게 녹아 물고기가 힘들어요. // Oxygen is a gas too, so warm summer water holds less for fish.
! 뜨거우면 무엇이든 더 잘 녹는다고 하기 → 고체는 대개 그렇지만 기체는 덜 녹아요 // Everything dissolves better when hot → Most solids do, but gases dissolve less
* 기체는 차갑고 압력이 클수록 많이 녹아요. // Gases dissolve best when it is cold and the pressure is high.
---
: 콜라 캔을 따면 치익 소리가 나요. 그 작은 캔에 기체가 얼마나 들어 있었을까요? // Open a can of cola and you hear a hiss. How much gas was packed into that little can?
? 캔의 절반쯤? 캔만큼? 아니면 그보다 더 많을까요? // Half a can? A full can? Or even more?
$ 100 kPa → 0.034   400 kPa → 0.136 :: 압력이 네 배면 녹는 양도 네 배예요. 위에서 꾹 누르니 기체가 물속으로 밀려 들어가는 거예요. // Four times the pressure dissolves four times as much. The gas is pushed into the water.
$ 0.136 × 0.355 = 0.0483 mol :: 캔의 부피를 곱하면 0.0483몰이에요. // Multiply by the volume of the can, and you get 0.0483 moles.
$ 0.0483 × 24.8 = 1.20 L :: 기체로 풀어 놓으면 1.2리터! 캔의 세 배가 넘어요. // As a gas, that is 1.2 litres, more than three cans' worth.
: 뚜껑을 여는 순간 누르던 힘이 사라져요. 바깥 공기에는 이산화 탄소가 아주 적으니 기체가 계속 빠져나와 김이 빠지죠. // The moment you open it, the push is gone. There is very little carbon dioxide in the air outside, so gas keeps leaving and the cola goes flat.
: 따뜻하면 더 빨리 빠져요. 설탕과 반대로 기체는 더울수록 덜 녹거든요. 그래서 탄산음료는 차가워야 톡 쏘아요. // Warmth makes it faster. Unlike sugar, gases dissolve less when hot. That is why soda is fizziest when cold.
: 정리할게요. 기체를 많이 녹이려면 차갑게 하고 세게 눌러요. // To sum up, to dissolve a lot of gas, keep it cold and press hard.
@sch3u-f
# 추운 아침, 타이어 경고등이 켜졌다 // The tire light comes on one cold morning
k 1,2
~icons 🌡 [어제 20 °C, 계기 220 kPa~yesterday 20 °C, gauge 220 kPa] ; 🚗 [오늘 −25 °C, 계기 ?~today −25 °C, gauge ?]
S 오타와의 겨울 아침, 어제까지 멀쩡하던 차에 타이어 압력 경고등이 켜졌어요. 못에 찔린 곳은 없어요. 타이어 계기는 바깥 공기(101 kPa)보다 얼마나 높은지만 보여 줘요. 타이어의 부피는 거의 그대로라고 생각해요. // On a winter morning in Ottawa, the tire-pressure light comes on in a car that was fine yesterday. There is no nail. A tire gauge shows only how far the pressure is above the outside air (101 kPa). Assume the tire's volume hardly changes.
? 오늘 아침의 계기 압력을 구하고, 왜 줄었는지 분자 운동론으로 설명해 보세요. // Find this morning's gauge pressure, and explain the drop using kinetic molecular theory.
- 온도는 켈빈, 압력은 절대 압력으로 바꾼다 // Change temperature to kelvin and pressure to absolute
- 부피가 같으면 압력은 절대 온도에 비례한다 // At constant volume, pressure is proportional to kelvin temperature
> P₁ = 220 + 101 = 321 kPa :: 분자가 벽을 때리는 진짜 압력은 바깥 공기의 몫까지 더해야 해요. // The true pressure includes the part balanced by the outside air.
> T₁ = 293 K, T₂ = 248 K :: 섭씨 0도는 움직임이 없는 온도가 아니니, 비례를 쓰려면 켈빈이어야 해요. // 0 °C does not mean no motion, so a proportion needs kelvin.
> P₂ = 321 × 248/293 ≈ 272 kPa :: 온도가 줄어든 비율만큼 압력도 줄어요. // Pressure falls by the same ratio as temperature.
> 272 − 101 = 171 kPa :: 계기로는 49 kPa나 떨어져 경고등이 켜질 만해요. // The gauge drops by 49 kPa, enough to set off the light.
^ 248/293 ≈ 0.85이니 압력도 15퍼센트쯤 줄어야 해요. 321의 15퍼센트는 48쯤으로 맞아요. // 248/293 ≈ 0.85, so pressure should drop about 15 percent. That is about 48 out of 321, which fits.
? 온도가 내려가면 왜 압력이 줄어드는지 분자의 움직임으로 두 가지를 들어 보세요. // Give two reasons, in terms of molecules, why the pressure falls as it gets colder.
> 느려진 분자 → 벽을 덜 자주 때림 || slower molecules → hit the walls less often :: 벽까지 가는 데 시간이 더 걸려요. // Each trip across takes longer.
> 느려진 분자 → 약하게 때림 || slower molecules → hit less hard :: 압력은 때리는 횟수와 세기가 함께 정해요. // Pressure depends on both how often and how hard they hit.
? 추운 아침에 220 kPa로 맞춘 뒤, 한낮에 고속도로를 달려 타이어가 35 °C가 됐어요. 계기 압력을 구하고, 뜨거울 때 공기를 빼도 되는지 판단해 보세요. // You fill the tire to 220 kPa on the cold morning. Later, highway driving warms it to 35 °C. Find the gauge pressure, and judge whether you should let air out while it is hot.
> 321 × 308/248 ≈ 399 kPa → 계기 298 kPa || 321 × 308/248 ≈ 399 kPa → gauge 298 kPa :: 이번에는 248 K에서 308 K로 올라가요. // This time it goes from 248 K up to 308 K.
> 빼면 식었을 때 너무 낮아짐 → 식은 뒤에 맞춤 || letting air out leaves it too low when cold → adjust when cold :: 차에 적힌 권장 압력은 식은 타이어를 기준으로 해요. // The recommended pressure on the car is for cold tires.
! 섭씨 온도로 비례식을 세우기 → 켈빈으로 바꾸고 계기 압력에 101 kPa를 더해요 // Set up the ratio in Celsius → Change to kelvin and add 101 kPa to the gauge reading
* 부피가 같으면 압력은 절대 온도를 따라가요. // At constant volume, pressure follows the kelvin temperature.
---
: 아주 추운 아침, 멀쩡하던 차에 타이어 경고등이 켜졌어요. 구멍은 없어요. 공기는 어디로 갔을까요? // On a bitterly cold morning, the tire light comes on in a car that was fine. There is no hole. Where did the air go?
: 아무 데도 안 갔어요. 분자의 수는 그대로인데 느려졌을 뿐이에요. 느린 분자는 벽을 덜 자주, 약하게 때려요. // Nowhere. The molecules are all still there. They have just slowed down, so they hit the walls less often and less hard.
$ 220 + 101 = 321 kPa :: 계산하기 전에 두 가지를 바꿔야 해요. 계기는 바깥보다 높은 만큼만 보여 주니 바깥 압력을 더해요. // Two changes before we calculate. The gauge shows only the extra pressure, so we add the outside air.
$ 20 °C = 293 K   −25 °C = 248 K :: 온도는 켈빈으로 바꿔요. 켈빈의 0이 분자가 멈추는 진짜 바닥이니까요. // Temperature goes to kelvin, because zero kelvin is the true bottom, where motion is least.
? 온도가 15 퍼센트쯤 줄었어요. 그러면 압력은 얼마나 줄까요? // The temperature fell about 15 percent. How much will the pressure fall?
$ 321 × 248/293 = 272 kPa :: 같은 비율로 줄어요. 바깥 압력을 다시 빼면 계기에는 171이 보여요. // By the same share. Take away the outside pressure again, and the gauge reads 171.
: 그래서 공기는 타이어가 식었을 때 넣어요. 달린 뒤의 뜨거운 타이어는 압력이 높게 나오거든요. // That is why you check tires when they are cold. After driving, a hot tire reads too high.
: 정리할게요. 부피가 그대로면 압력은 켈빈 온도와 함께 오르내려요. // To sum up, when the volume is fixed, pressure rises and falls with the kelvin temperature.
# 열기구는 몇 명을 태울 수 있을까 // How many people can a hot-air balloon lift?
k 3
~tab [공기~Air] | [온도~Temperature] | [부피~Volume] ; [바깥~outside] | 15 °C | [같은 부피~same volume] ; [풍선 안~inside] | 100 °C | 2800 m³
S 열기구는 풍선 안의 공기를 데워 가볍게 해요. 아래가 열려 있어 안과 밖의 압력은 똑같이 101.3 kPa예요. 공기의 평균 몰 질량은 28.97 g/mol, 풍선의 천과 바구니와 연료를 합치면 450 kg이에요. // A hot-air balloon heats the air inside to make it lighter. The bottom is open, so the pressure is 101.3 kPa both inside and outside. The average molar mass of air is 28.97 g/mol, and the envelope, basket and fuel total 450 kg.
? 안팎 공기의 밀도를 구하고, 몸무게가 75 kg인 사람을 몇 명까지 태울 수 있는지 구해 보세요. // Find the density of the air inside and outside, and the number of 75 kg people the balloon can lift.
- PV = nRT에서 1 L의 몰수를 구해 몰 질량을 곱한다 // Use PV = nRT for the moles in 1 L, then multiply by molar mass
- 밀도의 차이에 부피를 곱하면 띄우는 질량이다 // The difference in density times volume is the mass it can lift
> n/V = P/(RT) = 101.3 ÷ (8.314 × 288) = 0.0423 mol/L :: 바깥 공기 1 L에 든 몰수예요. 온도는 켈빈이에요. // The moles in 1 L of outside air, with temperature in kelvin.
> 0.0423 × 28.97 = 1.226 g/L :: 몰수에 몰 질량을 곱하면 질량이 돼요. // Moles times molar mass gives mass.
> 101.3 ÷ (8.314 × 373) × 28.97 = 0.946 g/L :: 뜨거우면 같은 부피에 든 분자가 적어요. // When it is hot, fewer molecules fit in the same volume.
> (1.226 − 0.946) × 2800 ≈ 784 kg :: 1 g/L는 1 kg/m³와 같아요. 밀려난 공기와의 질량 차이만큼 떠올라요. // 1 g/L equals 1 kg/m³. The lift is the difference in mass from the air pushed aside.
> 784 − 450 = 334 kg → 334 ÷ 75 = 4명 || 784 − 450 = 334 kg → 334 ÷ 75 = 4 people :: 4.45명이니 안전하게 내림해요. // That is 4.45, so round down to be safe.
^ 밀도의 비 0.946/1.226 ≈ 0.77은 온도의 비 288/373 ≈ 0.77과 같아요. // The density ratio 0.946/1.226 ≈ 0.77 equals the temperature ratio 288/373 ≈ 0.77.
? 열기구를 새벽에 많이 띄우는 까닭을 밀도로 설명해 보세요. // Use density to explain why balloons usually fly at dawn.
> 새벽 5 °C: 101.3 ÷ (8.314 × 278) × 28.97 = 1.270 g/L || dawn, 5 °C: 101.3 ÷ (8.314 × 278) × 28.97 = 1.270 g/L :: 바깥이 추울수록 공기가 무거워요. // Colder outside air is denser.
> (1.270 − 0.946) × 2800 ≈ 907 kg :: 같은 풍선이 120 kg쯤 더 들 수 있어요. 바람도 잔잔하고요. // The same balloon lifts about 120 kg more, and the winds are calm.
? 데우지 않고 헬륨(4.00 g/mol)을 채우면 15 °C에서 얼마나 들 수 있을까요? 그런데도 관광용으로 뜨거운 공기를 쓰는 까닭을 써 보세요. // How much could it lift at 15 °C if filled with helium (4.00 g/mol)? Why do tours still use hot air?
> 0.0423 × 4.00 = 0.169 g/L → 차이 1.057 || 0.0423 × 4.00 = 0.169 g/L → difference 1.057 :: 온도와 압력이 같으면 몰수는 같고 몰 질량만 달라요. // At equal temperature and pressure the moles are equal, and only molar mass differs.
> 1.057 × 2800 ≈ 2960 kg :: 거의 네 배나 들지만, 헬륨은 비싸고 한번 놓치면 우주로 달아나 다시 얻기 어려워요. // It lifts almost four times as much, but helium is costly and, once released, is lost to space.
! R = 8.314를 쓰면서 온도를 °C로 넣기 → 압력은 kPa, 부피는 L, 온도는 K로 맞춰요 // Use R = 8.314 with °C → Use kPa, litres and kelvin
* 같은 압력에서 뜨거운 기체는 밀도가 작아요. // At the same pressure, hot gas is less dense.
---
: 천으로 만든 풍선이 어떻게 사람을 넷이나 태우고 하늘로 올라갈까요? 비밀은 안에 있는 공기의 무게예요. // How can a cloth balloon carry four people into the sky? The secret is the weight of the air inside.
: 이상 기체 방정식은 기체를 세는 저울이에요. 압력과 온도만 알면 1리터에 분자가 얼마나 있는지 알 수 있어요. // The ideal gas law is a way of counting gas. From pressure and temperature, it tells us how much is in each litre.
$ n/V = P/(RT) :: 온도가 아래에 있죠? 온도가 오르면 같은 부피에 든 분자가 줄어든다는 뜻이에요. // See the temperature on the bottom? When it rises, there are fewer molecules in the same space.
$ 1.226 → 0.946 g/L :: 그래서 15 도의 공기는 1리터에 1.226그램인데, 100 도로 데우면 0.946그램으로 가벼워져요. // So a litre of air at 15 degrees has a mass of 1.226 grams, and at 100 degrees only 0.946.
? 1리터에 겨우 0.28그램 차이예요. 이걸로 사람을 들 수 있을까요? // That is only 0.28 grams per litre. Can it really lift people?
$ 0.280 × 2800 = 784 kg :: 풍선이 아주 크니까요. 부피를 곱하면 784킬로그램이나 돼요. // The balloon is huge. Multiply by its volume and you get 784 kilograms.
: 여기에서 풍선과 바구니의 무게 450킬로그램을 빼면 334킬로그램이 남아요. 네 사람까지 탈 수 있어요. // Take away 450 kilograms for the balloon and basket, and 334 are left, enough for four people.
: 정리할게요. 압력이 같을 때 기체를 데우면 분자가 밀려 나가 가벼워져요. 그 차이가 열기구를 띄워요. // To sum up, at the same pressure, heating pushes molecules out and makes the gas lighter. That difference lifts the balloon.
# 잠수부는 왜 깊이마다 공기를 바꿀까 // Why do divers change their gas with depth?
k 5
~tab [깊이~Depth] | [전체 압력~Total pressure] ; 0 m | 101 kPa ; 10 m | 202 kPa ; 20 m | 303 kPa ; 30 m | 404 kPa
S 바닷속에서는 10 m 내려갈 때마다 압력이 101 kPa쯤 커져요. 잠수부는 둘레와 같은 압력의 공기를 마셔야 폐가 눌리지 않아요. 공기는 산소 21%, 질소 79%예요. 산소의 부분 압력이 140 kPa를 넘으면 경련을 일으킬 수 있어요. // In the sea, pressure rises by about 101 kPa for every 10 m. Divers must breathe air at the surrounding pressure or their lungs would be squeezed. Air is 21% oxygen and 79% nitrogen. If the partial pressure of oxygen passes 140 kPa, it can cause seizures.
? 30 m에서 산소와 질소의 부분 압력을 구하고, 산소가 안전한지 판단해 보세요. // Find the partial pressures of oxygen and nitrogen at 30 m, and judge whether the oxygen is safe.
- 깊이의 전체 압력을 읽는다 // Read the total pressure at that depth
- 부분 압력은 전체 압력에 몰 비율을 곱한 값이다 // Partial pressure is total pressure times the mole fraction
> 산소: 404 × 0.21 ≈ 85 kPa || O₂: 404 × 0.21 ≈ 85 kPa :: 분자 100개 가운데 21개가 산소이니, 벽을 때리는 일의 21퍼센트도 산소가 해요. // 21 of every 100 molecules are oxygen, so they cause 21 percent of the collisions.
> 질소: 404 × 0.79 ≈ 319 kPa || N₂: 404 × 0.79 ≈ 319 kPa :: 땅 위의 80 kPa보다 네 배나 커요. // That is four times the 80 kPa at the surface.
> 85 < 140 → 산소는 안전 || 85 < 140 → oxygen is safe :: 문제는 산소가 아니라 질소예요. 압력이 크면 핏속에 많이 녹아요. // The problem is nitrogen, which dissolves in the blood under high pressure.
^ 85 + 319 = 404 kPa로 전체 압력과 같아요. // 85 + 319 = 404 kPa, the total pressure.
? 너무 빨리 떠오르면 관절에 통증이 생기는 잠수병에 걸려요. 콜라 캔을 여는 일과 견주어 설명해 보세요. // Surfacing too fast causes decompression sickness, with pain in the joints. Explain it by comparison with opening a can of cola.
> 압력 급히 줄어듦 → 녹았던 질소가 거품으로 || sudden pressure drop → dissolved nitrogen forms bubbles :: 뚜껑을 연 콜라처럼 기체가 한꺼번에 나와요. // Gas comes out all at once, as in an opened cola.
> 천천히 올라옴 → 폐로 조금씩 나감 || rise slowly → it leaves gradually through the lungs :: 그래서 중간에 멈추어 쉬어요. // That is why divers stop on the way up.
? 질소를 줄이려고 산소를 36%로 높인 공기를 쓰기도 해요. 산소가 140 kPa를 넘지 않는 가장 깊은 곳은 몇 m일까요? // To cut down on nitrogen, some divers use air enriched to 36% oxygen. How deep can they go before oxygen passes 140 kPa?
> 140 ÷ 0.36 ≈ 389 kPa :: 부분 압력에서 거꾸로 전체 압력을 구해요. // Work backward from the partial pressure to the total.
> (389 − 101) ÷ 10.1 ≈ 28.5 m :: 1 m에 10.1 kPa씩 커져요. 28 m보다 깊이 가면 안 되니, 산소가 많다고 언제나 좋은 것은 아니에요. // Pressure rises 10.1 kPa per metre. They must stay above about 28 m, so more oxygen is not always better.
! 깊이 가면 산소의 비율이 커진다고 하기 → 비율은 21퍼센트 그대로이고 부분 압력이 커져요 // Air has a higher percent of oxygen at depth → The percent stays 21, but the partial pressure rises
* 부분 압력을 모두 더하면 전체 압력이에요. // Partial pressures add up to the total pressure.
---
: 우리는 산소가 많을수록 몸에 좋다고 생각해요. 그런데 깊은 바다에서는 산소가 독이 될 수 있어요. 왜 그럴까요? // We tend to think more oxygen is better. But deep in the sea, oxygen can be poisonous. Why?
: 공기의 압력은 산소와 질소가 나누어 만들어요. 저마다 맡은 몫을 부분 압력이라고 해요. // Oxygen and nitrogen share the job of making air pressure. Each one's share is its partial pressure.
$ 404 kPa :: 30미터 아래에서는 전체 압력이 땅 위의 네 배예요. 잠수부는 이만큼 눌린 공기를 마셔요. // Thirty metres down, the total pressure is four times that at the surface. Divers breathe air squeezed that much.
$ 404 × 0.21 = 85 kPa :: 산소의 비율은 여전히 21 퍼센트예요. 하지만 전체가 네 배이니 산소의 몫도 네 배가 돼요. // Oxygen is still 21 percent. But the total is four times larger, so its share is four times larger too.
? 85면 한계인 140보다 작으니 산소는 괜찮아요. 그럼 무엇이 걱정일까요? // Since 85 is below the limit of 140, oxygen is fine. So what is the worry?
$ 404 × 0.79 = 319 kPa :: 질소예요. 세게 눌리면 질소가 피에 많이 녹아요. 급히 올라오면 콜라처럼 거품이 생겨요. // Nitrogen. Under high pressure a lot of it dissolves in the blood. Rise too fast and it bubbles, like cola.
: 그래서 산소를 늘리고 질소를 줄인 공기를 쓰기도 해요. 하지만 그러면 산소가 위험해지는 깊이가 더 얕아져요. // So some divers use air with more oxygen and less nitrogen. But then oxygen becomes dangerous at a shallower depth.
: 정리할게요. 부분 압력은 전체 압력에 비율을 곱한 값이에요. 몸은 비율이 아니라 부분 압력을 느껴요. // To sum up, partial pressure is total pressure times the fraction. Your body responds to partial pressure, not to the percent.
`);
