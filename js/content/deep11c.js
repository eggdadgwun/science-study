/* Grade 11 화학 (SCH3U) 심화 카드(DEP)와 중간·기말 심화 문제(DXQ). 형식은 js/apply.js 맨 위에. 실험 숫자는 문제를 위해 만든 값 */
(window.DEP = window.DEP || []).push(String.raw`
@sch3u-b
# 이온화 에너지 표에서 원소 찾기 // Finding an element from ionization energies
k 2,3,4
~tab [원소~Element] | IE₁ | IE₂ | IE₃ | IE₄ (kJ/mol) ; X | 738 | 1451 | 7733 | 10 540 ; Y | 1000 | 2252 | 3357 | 4556
S 3주기 원소 X와 Y의 전자를 하나씩 떼어 내는 데 드는 에너지예요. Y의 여섯째 값은 8496, 일곱째 값은 27 107 kJ/mol이에요. // The table shows the energy needed to remove electrons one at a time from X and Y, both in Period 3. For Y, the sixth value is 8496 and the seventh is 27 107 kJ/mol.
? X와 Y가 무엇인지 밝히고, 둘이 만드는 화합물의 화학식과 이름을 써 보세요. // Identify X and Y, then give the formula and name of the compound they form.
- 값이 갑자기 크게 뛰는 곳을 찾는다 // Find where the energy suddenly jumps
- 그 앞까지의 수가 원자가 전자의 수다 // The number of electrons before the jump is the number of valence electrons
> X: 7733 ÷ 1451 ≈ 5.3배 → 원자가 전자 2개 → Mg || X: 7733 ÷ 1451 ≈ 5.3 times → 2 valence electrons → Mg :: 셋째 전자는 안쪽의 꽉 찬 껍질에서 떼어야 해서 훨씬 힘들어요. // The third electron comes from a full inner shell, so it is far harder to remove.
> Y: 27 107 ÷ 8496 ≈ 3.2배, 여섯 개 뒤 → S || Y: 27 107 ÷ 8496 ≈ 3.2 times, after six → S :: 여섯째까지는 고르게 늘다가 일곱째에서 뛰니 16족이에요. // The values rise steadily up to the sixth and jump at the seventh, so Y is in Group 16.
> Mg²⁺ + S²⁻ → MgS, 황화 마그네슘 || Mg²⁺ + S²⁻ → MgS, magnesium sulfide :: 금속은 2개를 잃고 비금속은 2개를 얻어 전하가 맞아요. // The metal loses two electrons and the nonmetal gains two, so the charges balance.
^ 첫 이온화 에너지가 Y(1000)에서 더 커요. 같은 주기에서 오른쪽으로 갈수록 커지는 경향과 맞아요. // The first ionization energy is larger for Y (1000), as expected farther right in the same period.
? 떼어 낸 전자가 많아질수록 값이 늘 커지는 까닭은 무엇일까요? // Why does each electron always take more energy than the one before?
> 같은 양성자가 더 적은 전자를 당김 || the same protons pull on fewer electrons :: 남은 전자끼리의 반발이 줄고 이온이 작아져요. // The remaining electrons repel less, and the ion shrinks.
> 갑자기 뛰는 것은 껍질이 바뀐 때 || a jump means a new shell :: 고른 증가와 뛰는 증가를 구별해야 해요. // Tell the steady rise apart from the sudden jump.
? 알루미늄의 첫 이온화 에너지는 578로 마그네슘의 738보다 작아요. 경향과 어긋나는 까닭을 추리해 보세요. // Aluminum's first value, 578, is lower than magnesium's 738. Suggest why it breaks the trend.
> Al의 셋째 원자가 전자는 새 부껍질에 있음 || Al's third valence electron is in a new subshell :: 3p 전자는 3s보다 에너지가 높고 안쪽 전자에 가려져 떼기 쉬워요. // A 3p electron has higher energy than 3s and is shielded, so it leaves more easily.
> 경향은 법칙이 아니라 큰 흐름 || a trend is not a law :: 어긋나는 곳이 전자 배치를 더 자세히 알려 줘요. // The exceptions reveal finer details of electron arrangement.
! 가장 큰 값이 있는 곳에서 끊기 → 바로 앞 값과의 비가 갑자기 커지는 곳에서 끊어요 // Cut at the largest value → Cut where the ratio to the previous value suddenly jumps
* 뛰는 자리를 세면 족을, 족을 알면 화학식을 알 수 있어요. // The jump gives the group, and the group gives the formula.
---
: 원소의 이름표를 떼어 냈어요. 남은 것은 전자를 하나씩 떼는 데 드는 에너지뿐이에요. // The element's name has been removed. All we have left is the energy needed to pull off its electrons, one by one.
$ 738 → 1451 → 7733 :: 첫째와 둘째는 비슷하게 늘다가, 셋째에서 다섯 배로 뛰어요. // The first two rise gently, and then the third jumps fivefold.
? 왜 셋째 전자만 이렇게 떼기 힘들까요? // Why is the third electron so hard to remove?
: 바깥 껍질의 전자를 다 떼어 냈기 때문이에요. 셋째는 안쪽의 꽉 찬 껍질에 있어요. // Because the outer shell is already empty. The third comes from a full inner shell.
: 그러니 바깥 전자는 둘, 삼 주기의 마그네슘이에요. 같은 방법으로 다른 원소는 황이에요. // So it has two outer electrons, and in Period 3 that means magnesium. The same method shows that the other is sulfur.
$ Mg²⁺ + S²⁻ → MgS :: 하나는 둘을 주고 하나는 둘을 받아요. 짝이 딱 맞죠. // One gives away two and the other takes two. They match perfectly.
: 정리할게요. 숫자가 갑자기 뛰는 곳 앞까지 세면, 바깥 전자의 수가 나와요. // To sum up, count the electrons before the sudden jump, and you have the number of outer electrons.
# 녹는점과 전기로 결합 알아내기 // Working out bonding from properties
k 3,4,5
~tab [물질~Substance] | [녹는점 (°C)~Melting point (°C)] | [고체의 전기~Conducts as solid] | [녹은 액체의 전기~Conducts when melted] ; A | 801 | [안 통함~no] | [통함~yes] ; B | −112 | [안 통함~no] | [안 통함~no] ; C | 1710 | [안 통함~no] | [안 통함~no] ; D | 1538 | [통함~yes] | [통함~yes]
S 네 물질은 NaCl, PCl₃, SiO₂, Fe 가운데 하나씩이에요. // The four substances are NaCl, PCl₃, SiO₂ and Fe, in some order.
? 물질을 하나씩 짝짓고, 저마다 녹을 때 무엇이 끊어지는지 설명해 보세요. // Match each substance, and explain what must be overcome when each one melts.
- 고체와 액체의 전기 전도로 먼저 나눈다 // Sort first by conduction as solid and as liquid
- 남은 둘은 녹는점으로 가른다 // Separate the remaining two by melting point
> D = Fe: 고체도 통함 → 금속 결합 || D = Fe: solid conducts → metallic :: 자유롭게 움직이는 전자가 있어요. // It has electrons that move freely.
> A = NaCl: 녹아야 통함 → 이온 결합 || A = NaCl: only melted → ionic :: 고체에서는 이온이 묶여 있다가 녹으면 움직여요. // The ions are locked in the solid and move once it melts.
> B = PCl₃: −112 °C → 분자 물질 || B = PCl₃: −112 °C → molecular :: 분자 안의 결합이 아니라 분자 사이의 약한 힘만 끊으면 돼요. // Only weak forces between molecules are overcome, not the bonds inside them.
> C = SiO₂: 1710 °C → 공유 그물 || C = SiO₂: 1710 °C → covalent network :: 모든 원자가 공유 결합으로 이어져 있어 강한 결합 자체를 끊어야 해요. // All the atoms are joined by covalent bonds, so those strong bonds must break.
^ B와 C는 모두 비금속끼리의 공유 결합인데 녹는점이 1800 °C 넘게 달라요. 결합의 종류만이 아니라 구조도 봐야 한다는 뜻이에요. // B and C both have covalent bonds between nonmetals, yet they melt over 1800 °C apart. Structure matters as well as bond type.
? PCl₃의 이름과 PCl₅의 이름을 쓰고, NaCl은 왜 "일염화 나트륨"이라고 하지 않는지 말해 보세요. // Name PCl₃ and PCl₅, and say why NaCl is not called "sodium monochloride."
> 삼염화 인, 오염화 인 || phosphorus trichloride, phosphorus pentachloride :: 비금속끼리는 여러 비율이 가능해서 수를 밝혀요. // Nonmetals can combine in several ratios, so the numbers are stated.
> Na⁺와 Cl⁻는 1:1뿐 || Na⁺ and Cl⁻ only combine 1:1 :: 이온의 전하가 비율을 정하니 수를 말할 필요가 없어요. // The charges fix the ratio, so no prefix is needed.
? PCl₃를 물에 녹이면 전기가 잘 통해요. 녹인 액체는 통하지 않았는데 왜일까요? // PCl₃ added to water gives a solution that conducts well, although liquid PCl₃ does not. Why?
> PCl₃ + 3H₂O → H₃PO₃ + 3HCl :: 물과 반응해 산이 생기고, 산이 이온을 내놓아요. // It reacts with water to form acids, which release ions.
> 녹은 것이 아니라 새 물질이 됨 || a new substance, not just dissolved :: 전기가 통한다고 이온 물질이라 단정하면 안 돼요. // Conducting in water does not prove that a substance is ionic.
! 공유 결합 물질은 모두 녹는점이 낮다고 하기 → 분자는 낮지만 그물 구조는 매우 높아요 // All covalent substances melt at low temperatures → Molecules do, but covalent networks melt very high
* 전기는 움직이는 전하를, 녹는점은 끊어야 할 힘을 알려 줘요. // Conductivity shows moving charges, and melting point shows the force that must be overcome.
---
: 하얀 가루와 액체와 금속이 있어요. 전기를 흘려 보고 녹여 보는 것만으로 정체를 알 수 있을까요? // Here are four substances. Can you identify them just by melting them and testing whether they conduct?
: 고체일 때부터 전기가 통하면 금속이에요. 전자가 자유롭게 돌아다니니까요. // If the solid already conducts, it is a metal, because its electrons are free to move.
: 녹아야만 통한다면 이온 물질이에요. 굳어 있을 때는 이온이 제자리에 묶여 있거든요. // If it conducts only when melted, it is ionic. In the solid, the ions are locked in place.
? 어느 때도 통하지 않는 둘은 어떻게 가를까요? // How do we separate the two that never conduct?
$ −112 °C | 1710 °C :: 녹는점이 하늘과 땅 차이예요. 하나는 분자끼리 살짝 붙어 있고, 하나는 모든 원자가 단단히 이어져 있어요. // Their melting points are worlds apart. In one, molecules barely cling together. In the other, every atom is firmly bonded.
: 둘 다 공유 결합이지만 구조가 달라요. 그래서 결합의 이름만으로는 부족해요. // Both have covalent bonds but different structures, so naming the bond is not enough.
: 정리할게요. 전기로 전하의 움직임을 보고, 녹는점으로 끊어야 할 힘을 보세요. // To sum up, use conductivity to see whether charges move, and melting point to see how strong the forces are.
@sch3u-c
# 활동도 서열을 직접 만들기 // Building an activity series yourself
k 1,2
~tab [금속 \\ 용액~Metal \\ Solution] | A(NO₃)₂ | B(NO₃)₂ | C(NO₃)₂ | AgNO₃ ; A | - | [반응~reacts] | [없음~none] | [반응~reacts] ; B | [없음~none] | - | [없음~none] | [반응~reacts] ; C | [반응~reacts] | [반응~reacts] | - | [반응~reacts]
S 이름을 모르는 금속 A, B, C를 다른 금속의 용액에 넣었어요. A, B, C의 이온은 모두 2+예요. // Unknown metals A, B and C were placed in solutions of the other metals. Their ions are all 2+.
? 네 금속을 활동도가 큰 차례로 놓고, 묽은 염산에서 기포를 낼 금속이 무엇인지 알려면 무엇이 더 필요한지 말해 보세요. // Rank the four metals by activity. What more would you need to know to predict which ones bubble in dilute acid?
- 금속마다 몇 개의 용액과 반응했는지 센다 // Count how many solutions each metal reacts with
- 많이 밀어낼수록 위에 놓는다 // The more it displaces, the higher it goes
> C 3개, A 2개, B 1개, Ag 0개 || C 3, A 2, B 1, Ag 0 :: 활동도가 큰 금속이 전자를 주고 작은 금속의 이온을 밀어내요. // A more active metal gives electrons to the ions of a less active one and pushes them out.
> C > A > B > Ag :: 모든 칸이 이 차례와 맞는지 확인해요. // Check that every cell in the table agrees.
> 2AgNO₃ + B → B(NO₃)₂ + 2Ag :: B는 전자 2개를 내고 Ag⁺는 하나씩 받으니 은 이온이 둘 필요해요. // B gives up two electrons and each Ag⁺ takes one, so two silver ions are needed.
> 산은 H의 자리를 알아야 함 || for acid, we need the place of H :: 수소보다 위의 금속만 산에서 H₂를 내요. 표에는 산 실험이 없어요. // Only metals above hydrogen release H₂ from acid, and the table has no acid test.
^ 표에서 A가 B를 밀어내면 B는 A를 밀어내지 못해야 해요. 세 쌍 모두 한쪽만 반응했어요. // If A displaces B, then B must not displace A. In all three pairs only one direction reacts.
? A, B, C가 Zn, Cu, Mg 가운데 하나씩이라면 저마다 무엇일까요? // If A, B and C are Zn, Cu and Mg in some order, which is which?
> C = Mg, A = Zn, B = Cu :: 활동도 서열이 Mg > Zn > Cu > Ag예요. // The activity series is Mg > Zn > Cu > Ag.
> 산에서는 Mg, Zn만 기포 || in acid only Mg and Zn bubble :: 구리는 수소보다 아래라 묽은 염산과 반응하지 않아요. // Copper is below hydrogen, so it does not react with dilute hydrochloric acid.
? 구리 그릇에 AgNO₃ 용액을 담아 두면 어떻게 될까요? 은그릇에 Cu(NO₃)₂를 담으면요? // What happens if AgNO₃ solution is stored in a copper pot? And Cu(NO₃)₂ in a silver pot?
> Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag :: 구리 그릇이 녹아 용액이 푸르게 되고 은이 달라붙어요. // The copper dissolves, the solution turns blue and silver coats the pot.
> 은그릇: 반응 없음 || silver pot: no reaction :: 은은 구리를 밀어내지 못해요. 용액을 담는 그릇은 서열에서 더 아래에 있어야 해요. // Silver cannot displace copper. A container must be lower in the series than the metal in the solution.
! 용액 속의 금속이 활동적이어야 반응한다고 하기 → 넣은 금속이 더 활동적일 때만 밀어내요 // The metal in solution must be more active → The added metal must be the more active one
* 이긴 횟수를 세면 서열이 되고, 서열은 해 보지 않은 반응도 예측해요. // Count the wins to get the series, and the series predicts reactions you have not tried.
---
: 금속들이 씨름 대회를 열었어요. 센 금속이 약한 금속을 용액 밖으로 밀어내요. // The metals are holding a wrestling match. The stronger one throws the weaker one out of the solution.
$ 3 | 2 | 1 | 0 :: 시는 세 번, 에이는 두 번, 비는 한 번 이겼고, 은은 한 번도 못 이겼어요. // C won three times, A twice and B once. Silver never won.
? 이 표만으로 산에서 기포를 낼 금속도 알 수 있을까요? // Can this table also tell us which metals will bubble in acid?
: 아직은 몰라요. 산과의 씨름 상대는 수소인데, 수소가 이 대회에 나오지 않았거든요. // Not yet. In acid the opponent is hydrogen, and hydrogen did not take part.
: 이름을 알면 풀려요. 마그네슘과 아연은 수소보다 세고, 구리와 은은 약해요. // Names solve the problem. Magnesium and zinc beat hydrogen, while copper and silver do not.
$ Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag :: 그래서 은 용액을 구리 그릇에 담으면 그릇이 녹아요. // So if you store a silver solution in a copper pot, the pot dissolves.
: 정리할게요. 이긴 횟수로 서열을 세우고, 서열로 새로운 반응을 예측하세요. // To sum up, rank the metals by wins, and use the ranking to predict new reactions.
# 불꽃의 색이 알려 주는 것 // What the colour of a flame tells you
k 3,4
~tab # | [버너 1 (공기구멍 열림)~Burner 1 (air open)] | [버너 2 (공기구멍 막힘)~Burner 2 (air blocked)] ; [불꽃~Flame] | [푸름~blue] | [노랗고 그을음~yellow, sooty] ; CO₂ (ppm) | 5200 | 3100 ; CO (ppm) | 6 | 240 ; [물 1 L를 끓인 시간~Time to boil 1 L] | 4.0 [분~min] | 6.5 [분~min]
S 같은 프로페인(C₃H₈)을 같은 빠르기로 태우는 버너 두 개 위의 공기를 쟀어요. 천연가스에는 황 화합물이 조금 섞여 있기도 해요. // The air above two burners using propane, C₃H₈, at the same rate was tested. Fuels may also contain traces of sulfur compounds.
? 두 버너의 연소를 반응식으로 견주고, 버너 2가 위험하면서 느린 까닭을 설명해 보세요. // Compare the combustion in the two burners using equations, and explain why burner 2 is both dangerous and slow.
- 산소가 넉넉한지로 완전·불완전 연소를 가른다 // Use the oxygen supply to tell complete from incomplete combustion
- 생성물에 남은 에너지를 생각한다 // Think about the energy left in the products
> C₃H₈ + 5O₂ → 3CO₂ + 4H₂O :: 완전 연소예요. C 3개, H 8개를 맞추면 산소 원자는 10개, 곧 O₂ 5개예요. // Complete combustion. Balancing 3 C and 8 H needs 10 O atoms, or 5 O₂.
> C₃H₈ + 3O₂ → 2CO + C + 4H₂O :: 산소가 모자라 CO와 그을음이 생기는 한 가지 예예요. 노란빛은 뜨거운 그을음이 내요. // One example with too little oxygen, giving CO and soot. Glowing soot makes the flame yellow.
> 더 탈 수 있는 CO와 C가 남음 → 열이 적음 || CO and C could still burn → less heat :: 내놓지 못한 에너지가 생성물에 남아 물이 늦게 끓어요. // Energy is left in the products, so the water boils more slowly.
^ 둘째 식의 산소는 왼쪽 6개, 오른쪽 2 + 4 = 6개로 맞아요. // In the second equation there are 6 O atoms on the left and 2 + 4 = 6 on the right.
? 버너 2를 켠 방에서 CO가 200 ppm이 되면 몇 시간 안에 머리가 아프고 위험해져요. 먼저 해야 할 일은 무엇일까요? // At 200 ppm of CO, people get headaches within a few hours and are in danger. What should be done first?
> 밖으로 나가고 신고 || get out, then call for help :: CO는 냄새도 색도 없어서 참고 고치려 하면 안 돼요. // CO has no smell or colour, so do not stay to fix the burner.
> 그다음에 공기구멍 청소 || later, clean the air holes :: 산소가 다시 넉넉하면 푸른 불꽃으로 돌아와요. // With enough oxygen, the blue flame returns.
? 연료의 황이 타면 무엇이 생기고, 비를 어떻게 바꿀까요? // What forms when sulfur in a fuel burns, and how does it change rain?
> S + O₂ → SO₂, 2SO₂ + O₂ → 2SO₃ :: 비금속 산화물이에요. // These are nonmetal oxides.
> SO₃ + H₂O → H₂SO₄ :: 비금속 산화물은 물과 만나 산이 되어 산성비를 만들어요. 완전 연소라도 황이 있으면 깨끗하지 않아요. // Nonmetal oxides form acids with water, giving acid rain. Even complete combustion is not clean if there is sulfur.
! 노란 불꽃이 밝으니 더 뜨겁다고 하기 → 그을음이 빛날 뿐이고, 푸른 불꽃이 더 뜨거워요 // A bright yellow flame is hotter → It is only glowing soot, and the blue flame is hotter
* 산소의 양이 생성물을 바꾸고, 생성물이 열과 안전을 정해요. // The oxygen supply decides the products, and the products decide the heat and the safety.
---
: 가스레인지의 불꽃이 어느 날 푸른색에서 노란색으로 바뀌었어요. 그냥 두어도 될까요? // One day the flame on your stove changes from blue to yellow. Is it safe to ignore?
: 노란색은 그을음이 뜨거워져 내는 빛이에요. 산소가 모자란다는 신호죠. // The yellow is light from hot soot. It is a sign that oxygen is running short.
$ C₃H₈ + 5O₂ → 3CO₂ + 4H₂O :: 산소가 넉넉하면 프로페인 하나에 산소 다섯이 만나 깨끗하게 타요. // With plenty of oxygen, one propane meets five oxygen molecules and burns cleanly.
? 산소가 모자라면 무엇이 남을까요? // What is left when there is not enough oxygen?
: 냄새도 색도 없는 일산화 탄소와 검은 그을음이에요. 아직 탈 수 있는 것이 남았으니 열도 적게 나와요. // Carbon monoxide, which you cannot see or smell, and black soot. These could still burn, so less heat came out.
: 그래서 노란 불꽃은 위험하면서 느려요. 공기를 바꾸고, 구멍을 청소해야 해요. // So a yellow flame is both dangerous and slow. Get fresh air, and have the burner cleaned.
: 정리할게요. 연소 문제에서는 먼저 산소가 넉넉한지 묻고, 그다음에 생성물을 쓰세요. // To sum up, in combustion problems, first ask whether there is enough oxygen, and then write the products.
@sch3u-d
# 두 반응물이 모두 정해져 있을 때 // When both reactants are given
k 1,3,4
~tab [물질~Substance] | [질량~Mass] | [몰 질량~Molar mass] ; N₂ | 56.0 g | 28.0 g/mol ; H₂ | 9.00 g | 2.00 g/mol ; NH₃ | [실제로 얻음~actual] 40.8 g | 17.0 g/mol
S 암모니아 공장의 작은 시험이에요. N₂ + 3H₂ → 2NH₃ 반응에 질소 56.0 g과 수소 9.00 g을 넣었어요. // In a small trial at an ammonia plant, 56.0 g of nitrogen and 9.00 g of hydrogen react by N₂ + 3H₂ → 2NH₃.
? 한계 반응물을 찾고 수득률과 남은 반응물의 질량을 구해 보세요. // Find the limiting reactant, the percentage yield and the mass of reactant left over.
- 두 반응물을 모두 몰로 바꾼다 // Convert both reactants to moles
- 반응식의 비로 어느 쪽이 먼저 떨어지는지 본다 // Use the ratio to see which runs out first
> N₂: 56.0 ÷ 28.0 = 2.00 mol, H₂: 9.00 ÷ 2.00 = 4.50 mol :: 질량으로는 질소가 많지만 몰로 견주어야 해요. // There is more nitrogen by mass, but the comparison must be in moles.
> N₂ 2.00 mol에는 H₂ 6.00 mol 필요 > 4.50 → H₂가 한계 || 2.00 mol N₂ needs 6.00 mol H₂ > 4.50 → H₂ limits :: 수소가 먼저 떨어지니 생성물의 양은 수소가 정해요. // Hydrogen runs out first, so it sets the amount of product.
> NH₃: 4.50 × 2/3 = 3.00 mol, 3.00 × 17.0 = 51.0 g :: 이론적 수득량이에요. // This is the theoretical yield.
> 40.8 ÷ 51.0 = 80.0% :: 실제 값을 이론값으로 나누어요. // Divide actual by theoretical.
^ 완전히 반응하면 쓴 N₂는 1.50 mol, 42.0 g이라 14.0 g이 남아요. 56.0 + 9.00 = 65.0 = 51.0 + 14.0으로 질량이 맞아요. // For full reaction, 1.50 mol or 42.0 g of N₂ is used and 14.0 g is left. The masses agree: 56.0 + 9.00 = 65.0 = 51.0 + 14.0.
? 수소를 3.00 g 더 넣으면 이론적 수득량은 얼마가 될까요? 6.00 g을 더 넣으면요? // What is the theoretical yield with 3.00 g more hydrogen? With 6.00 g more?
> 12.00 g = 6.00 mol → NH₃ 4.00 mol = 68.0 g :: 이제 두 반응물이 꼭 맞게 다 쓰여요. // Now both reactants are used up exactly.
> 15.00 g → 그대로 68.0 g || 15.00 g → still 68.0 g :: 이번에는 질소가 한계 반응물이라 수소를 더 넣어도 늘지 않아요. // Nitrogen is now limiting, so extra hydrogen makes no difference.
? 공장은 왜 일부러 한 반응물을 넘치게 넣을까요? 이 공장에서는 어느 쪽을 넘치게 할까요? // Why do factories use one reactant in excess on purpose? Which one here?
> 비싼 쪽을 남김없이 쓰려고 || to use up the expensive one :: 질소는 공기에서 얻어 싸니 질소를 넘치게 해요. // Nitrogen comes cheaply from air, so it is the one in excess.
> 남은 N₂는 다시 돌려 씀 || recycle the leftover N₂ :: 원자 경제도 100%라 버리는 것이 없어요. // The product contains every atom, so nothing needs to be wasted.
! 질량이 적은 쪽이 한계 반응물이라고 하기 → 몰로 바꾸고 계수로 나누어 견주어요 // The one with less mass is limiting → Convert to moles and compare using the coefficients
* 몰로 바꾸고, 비로 견주고, 한계 반응물로 계산해요. // Convert to moles, compare by ratio, and calculate from the limiting reactant.
---
: 햄버거 빵이 열 개인데 고기가 네 장이면, 햄버거는 몇 개일까요? 네 개죠. 화학 반응도 똑같아요. // If you have ten buns but only four patties, how many burgers can you make? Four. Chemical reactions work the same way.
$ 2.00 mol | 4.50 mol :: 질소는 이 몰, 수소는 사 점 오 몰이에요. 수소가 더 많아 보이죠? // There are 2 moles of nitrogen and 4.5 moles of hydrogen. Hydrogen seems to be plentiful.
? 그런데 질소 하나에 수소가 셋씩 필요하다면 누가 먼저 떨어질까요? // But if each nitrogen needs three hydrogens, which runs out first?
: 질소 이 몰에는 수소 육 몰이 필요해요. 사 점 오뿐이니 수소가 먼저 떨어져요. // Two moles of nitrogen need 6 moles of hydrogen. We have only 4.5, so hydrogen runs out first.
$ 4.50 × 2/3 = 3.00 mol → 51.0 g :: 먼저 떨어진 수소가 암모니아의 양을 정해요. 오십일 그램이 가장 많이 얻을 수 있는 양이에요. // The one that runs out decides the product. At most we can get 51 grams of ammonia.
$ 40.8 ÷ 51.0 = 80.0% :: 실제로는 사십 점 팔 그램을 얻었으니 수득률은 팔십 퍼센트예요. // We actually got 40.8 grams, a yield of 80 percent.
: 정리할게요. 질량에 속지 말고 몰로 바꾼 다음, 반응식의 비로 견주세요. // To sum up, do not be fooled by mass. Convert to moles and compare using the ratio in the equation.
# 재와 물에서 화학식을 되찾기 // Recovering a formula from water and CO₂
k 1,2,5
~flow 🔥 [시료~Sample] 3.00 g > 💧 H₂O 1.80 g > 💨 CO₂ 4.40 g > ❓ CₓHᵧO_z
S 식초에서 얻은 순수한 물질 3.00 g을 산소 속에서 모두 태워 H₂O 1.80 g과 CO₂ 4.40 g을 모았어요. 이 물질에는 C, H, O만 들어 있고 몰 질량은 60.0 g/mol이에요. // A pure 3.00 g sample from vinegar was burned completely, giving 1.80 g of H₂O and 4.40 g of CO₂. It contains only C, H and O, and its molar mass is 60.0 g/mol.
? 실험식과 분자식을 구해 보세요. // Find the empirical and molecular formulas.
- C는 CO₂에서, H는 H₂O에서 구한다 // Get C from the CO₂ and H from the H₂O
- O는 전체 질량에서 뺀 나머지로 구한다 // Find O as what is left of the total mass
> C: 4.40 ÷ 44.0 = 0.100 mol → 1.20 g :: CO₂의 탄소는 모두 시료에서 왔어요. // All the carbon in the CO₂ came from the sample.
> H: 1.80 ÷ 18.0 = 0.100 mol H₂O → H 0.200 mol = 0.20 g :: 물 하나에 수소가 두 개예요. // Each water molecule holds two hydrogen atoms.
> O: 3.00 − 1.20 − 0.20 = 1.60 g → 0.100 mol :: 생성물의 산소에는 태울 때 넣은 산소도 섞여 있어, 질량을 빼서 구해야 해요. // The oxygen in the products includes the oxygen added for burning, so it must be found by subtraction.
> C : H : O = 1 : 2 : 1 → CH₂O, 60.0 ÷ 30.0 = 2 → C₂H₄O₂ :: 실험식 질량의 두 배이니 첨자를 모두 두 배로 해요. // The molar mass is twice the empirical mass, so double every subscript.
^ C₂H₄O₂ 3.00 g은 0.0500 mol이고 탄소는 0.100 mol이라 처음 값과 같아요. 아세트산이에요. // 3.00 g of C₂H₄O₂ is 0.0500 mol, which holds 0.100 mol of C, as found. It is acetic acid.
? 포도당 C₆H₁₂O₆ 3.00 g을 태워도 똑같이 H₂O 1.80 g과 CO₂ 4.40 g이 나와요. 왜 그럴까요? // Burning 3.00 g of glucose, C₆H₁₂O₆, also gives 1.80 g of H₂O and 4.40 g of CO₂. Why?
> 실험식이 똑같이 CH₂O || same empirical formula, CH₂O :: 질량 백분율이 같으면 태운 결과도 같아요. // The same percentage composition gives the same combustion results.
> 몰 질량 180 ÷ 30.0 = 6 → C₆H₁₂O₆ || molar mass 180 ÷ 30.0 = 6 → C₆H₁₂O₆ :: 그래서 몰 질량을 따로 재야 분자식을 가릴 수 있어요. // That is why molar mass must be measured separately.
? 다른 나라의 식초에서 얻은 시료 5.00 g에는 탄소가 몇 g 들어 있어야 할까요? 2.10 g이 나왔다면 무슨 뜻일까요? // How much carbon should a 5.00 g sample from another country's vinegar contain? What if 2.10 g were found?
> 5.00 × 1.20 ÷ 3.00 = 2.00 g :: 일정 성분비 법칙에 따라 어디서 왔든 탄소는 40.0%예요. // By the law of definite proportions it is 40.0% carbon, wherever it came from.
> 2.10 g → 순수하지 않음 || 2.10 g → not pure :: 탄소가 더 많은 다른 물질이 섞였다는 뜻이에요. // Something richer in carbon is mixed in.
! 생성물의 산소를 모두 시료의 산소로 세기 → 태울 때 들어간 O₂가 섞여 있으니 질량을 빼서 구해요 // Counting all the oxygen in the products as the sample's → It includes added O₂, so find it by subtraction
* 원자는 사라지지 않으니, 생성물에서 처음 물질을 되찾을 수 있어요. // Atoms are never lost, so the products can reveal the starting substance.
---
: 태워 버린 물질의 화학식을 알아낼 수 있을까요? 연기와 물을 모으면 할 수 있어요. // Can you find the formula of something you have burned up? Yes, if you collect the gas and the water.
$ 4.40 ÷ 44.0 = 0.100 mol C :: 이산화 탄소 속의 탄소는 모두 처음 물질에서 왔어요. 영 점 일 몰이에요. // All the carbon in the carbon dioxide came from the sample. That is 0.1 moles.
$ 0.100 × 2 = 0.200 mol H :: 물 분자 하나에는 수소가 둘이니 두 배를 해요. // Each water molecule has two hydrogens, so double it.
? 산소는 왜 똑같은 방법으로 구할 수 없을까요? // Why can we not find the oxygen in the same way?
: 태울 때 넣어 준 산소가 섞였기 때문이에요. 그래서 처음 질량에서 탄소와 수소를 빼서 구해요. // Because the oxygen we burned it with is mixed in. So we subtract carbon and hydrogen from the starting mass.
$ CH₂O × 2 = C₂H₄O₂ :: 비는 일 대 이 대 일이에요. 몰 질량이 두 배이니 분자식은 두 배, 바로 아세트산이에요. // The ratio is 1 to 2 to 1. The molar mass is twice as large, so we double the formula. It is acetic acid.
: 정리할게요. 탄소와 수소는 세고, 산소는 빼고, 마지막에 몰 질량으로 크기를 정하세요. // To sum up, count the carbon and hydrogen, subtract to get the oxygen, and use molar mass to set the size.
@sch3u-e
# 물속의 납을 앙금으로 재기 // Measuring lead in water with a precipitate
k 2,4
~flow 🧪 [폐수~Waste water] 250 mL > ➕ KI [넉넉히~in excess] > 🟡 PbI₂ [앙금~solid] 1.153 g > ⚖️ [거르고 말림~filter and dry]
S 배터리 공장의 폐수 250 mL에 KI를 넉넉히 넣어 노란 PbI₂ 1.153 g을 얻었어요. 몰 질량은 PbI₂ 461.0, Pb 207.2 g/mol이에요. // Excess KI was added to 250 mL of waste water from a battery plant, giving 1.153 g of yellow PbI₂. Molar masses are 461.0 g/mol for PbI₂ and 207.2 g/mol for Pb.
? 폐수의 납 이온 농도를 mol/L와 mg/L로 구하고, KI를 왜 넉넉히 넣는지 설명해 보세요. // Find the lead ion concentration in mol/L and mg/L, and explain why excess KI is used.
- 알짜 이온 반응식을 쓴다 // Write the net ionic equation
- 앙금의 몰에서 납의 몰로 간다 // Go from moles of solid to moles of lead
> Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s) :: K⁺와 NO₃⁻는 그대로 남는 구경꾼 이온이에요. // K⁺ and NO₃⁻ are spectator ions.
> 1.153 ÷ 461.0 = 0.002501 mol :: PbI₂ 하나에 납이 하나니 Pb²⁺도 같은 몰이에요. // Each PbI₂ holds one Pb, so the moles of Pb²⁺ are equal.
> 0.002501 ÷ 0.250 = 0.0100 mol/L :: 부피를 L로 바꾸어 나누어요. // Divide by the volume in litres.
> 0.0100 × 207.2 = 2.07 g/L = 2070 mg/L :: 방류 기준이 보통 1 mg/L 아래이니 그대로 버리면 안 돼요. // Discharge limits are usually below 1 mg/L, so this must not be released.
^ 앙금 속 납은 1.153 × 207.2 ÷ 461.0 = 0.518 g이고, 250 mL에 0.518 g이면 1 L에 2.07 g이에요. // The lead in the solid is 1.153 × 207.2 ÷ 461.0 = 0.518 g in 250 mL, or 2.07 g per litre.
? KI를 모자라게 넣었다면 계산한 농도는 어떻게 될까요? // If too little KI had been added, how would the calculated value change?
> 납이 남아 앙금이 적음 → 실제보다 낮게 나옴 || lead left in solution → too low :: 넉넉히 넣어야 납이 한계 반응물이 되어 모두 가라앉아요. // Excess makes lead the limiting reactant, so all of it settles.
> 거른 물에 KI 한 방울 더 → 노랗지 않으면 끝 || add a drop of KI to the filtrate → no yellow means done :: 다 가라앉았는지 확인하는 방법이에요. // This checks that nothing is left.
? 앙금을 덜 말렸다면, 또 뜨거운 물로 헹궜다면 값이 저마다 어떻게 바뀔까요? // What if the solid was not fully dried? What if it was rinsed with hot water?
> 덜 말림 → 높게 || not dry → too high :: 물의 질량까지 납으로 세게 돼요. // The mass of water is counted as lead iodide.
> 뜨거운 물 → 낮게 || hot water → too low :: PbI₂는 뜨거운 물에 더 잘 녹아 씻겨 나가요. 찬물로 조금만 헹궈요. // PbI₂ is more soluble in hot water and washes away. Rinse with a little cold water.
! 앙금의 질량을 그대로 납의 질량이라고 하기 → 앙금에는 아이오딘도 들어 있으니 몰로 바꾸어 납만 세요 // The mass of solid is the mass of lead → It also contains iodine, so use moles to count only lead
* 보이지 않는 이온은 앙금으로 바꾸어 저울로 재요. // Turn an invisible ion into a solid, and you can weigh it.
---
: 맑아 보이는 폐수에 납이 얼마나 들어 있을까요? 눈에는 안 보이지만 저울로 잴 수 있어요. // The waste water looks clear. How much lead is in it? You cannot see it, but you can weigh it.
$ Pb²⁺ + 2I⁻ → PbI₂ :: 아이오딘화 이온을 넣으면 납이 샛노란 앙금이 되어 가라앉아요. // Add iodide ions and the lead settles as a bright yellow solid.
? 아이오딘화 칼륨은 딱 맞게 넣을까요, 넉넉히 넣을까요? // Should we add exactly enough potassium iodide, or plenty?
: 넉넉히요. 그래야 납이 하나도 물에 남지 않아요. // Plenty, so that no lead is left in the water.
$ 1.153 ÷ 461.0 = 0.002501 mol :: 앙금의 질량을 몰로 바꾸면, 그대로 납의 몰이에요. // Turn the mass of the solid into moles, and you have the moles of lead.
$ 0.002501 ÷ 0.250 = 0.0100 mol/L :: 부피로 나누면 농도예요. 일 리터에 이 그램이 넘으니 그냥 버리면 안 돼요. // Divide by the volume to get the concentration. It is over 2 grams per litre, far too much to release.
: 정리할게요. 이온을 앙금으로 바꾸고, 말리고, 재고, 몰로 되짚어 가세요. // To sum up, turn the ion into a solid, dry it, weigh it, and work back through moles.
# 적정으로 식초의 산 재기 // Titrating vinegar
k 2,3,4
~tab [시도~Trial] | [처음 눈금 (mL)~Initial reading (mL)] | [나중 눈금 (mL)~Final reading (mL)] ; 1 | 0.50 | 18.10 ; 2 | 18.10 | 34.85 ; 3 | 1.20 | 17.90 ; 4 | 17.90 | 34.65
S 식초 10.0 mL에 물을 넣어 100.0 mL로 묽힌 뒤, 그 10.00 mL를 0.0500 mol/L NaOH로 적정했어요. CH₃COOH + NaOH → CH₃COONa + H₂O, 아세트산의 몰 질량은 60.0 g/mol이에요. // Vinegar (10.0 mL) was diluted to 100.0 mL. Portions of 10.00 mL were titrated with 0.0500 mol/L NaOH: CH₃COOH + NaOH → CH₃COONa + H₂O. The molar mass of acetic acid is 60.0 g/mol.
? 처음 식초의 농도를 mol/L로 구하고, 병에 적힌 "5% (50 g/L)"가 맞는지 판단해 보세요. // Find the concentration of the original vinegar in mol/L, and judge whether the label "5% (50 g/L)" is right.
- 믿을 만한 시도만 골라 평균을 낸다 // Average only the trials that agree
- 묽힌 용액의 농도를 구한 뒤 되돌린다 // Find the diluted concentration, then undo the dilution
> 17.60, 16.75, 16.70, 16.75 → 첫째를 뺌 || 17.60, 16.75, 16.70, 16.75 → leave out the first :: 첫 시도는 대강 재는 연습이라 다른 값과 1 mL 가까이 달라요. // The first was a rough trial and is almost 1 mL off.
> 평균 16.73 mL × 0.0500 mol/L = 0.837 mmol || mean 16.73 mL × 0.0500 mol/L = 0.837 mmol :: 산과 염기가 1:1이니 아세트산도 0.837 mmol이에요. // The ratio is 1:1, so there is also 0.837 mmol of acetic acid.
> 0.837 ÷ 10.00 = 0.0837 mol/L → × 10 = 0.837 mol/L :: 열 배로 묽혔으니 되돌리려면 열 배를 해요. // It was diluted ten times, so multiply by 10.
> 0.837 × 60.0 = 50.2 g/L ≈ 50 g/L :: 병의 표시와 0.4%만 달라 맞다고 볼 수 있어요. // It differs from the label by only 0.4%, so the label is correct.
^ 식초 10.0 mL에는 0.502 g이 들어 있고, 10 mL의 5%는 0.50 g이라 맞아요. // 10.0 mL of vinegar holds 0.502 g, and 5% of 10 mL is 0.50 g.
? 왜 식초를 바로 적정하지 않고 묽혔을까요? // Why dilute the vinegar and not titrate it directly?
> 바로 하면 167 mL 필요 || direct: 167 mL needed :: 뷰렛은 50 mL뿐이라 여러 번 채우면 오차가 쌓여요. // A burette holds only 50 mL, and refilling it adds error.
> 또는 식초를 1 mL만 → 재는 오차가 큼 || or use only 1 mL → large error :: 적은 부피는 눈금 오차의 비율이 커요. // With a small volume, reading errors matter more.
? 삼각 플라스크를 증류수로 헹궈 물기가 남았어요. 뷰렛에 물기가 남은 것과 어떻게 다를까요? // The flask was still wet with distilled water. How is that different from a wet burette?
> 플라스크: 영향 없음 || flask: no effect :: 물이 늘어도 산의 몰은 그대로예요. // Extra water does not change the moles of acid.
> 뷰렛: NaOH가 묽어짐 → 더 많이 들어감 → 농도가 높게 나옴 || burette: NaOH diluted → more used → result too high :: 그래서 뷰렛은 NaOH 용액으로 헹궈요. // So rinse the burette with NaOH solution.
! 네 시도를 모두 평균 내기 → 연습 시도를 빼고 0.1 mL 안에서 맞는 값만 써요 // Averaging all four trials → Drop the rough trial and use values within 0.1 mL
* 적정은 몰을 세는 일이에요. 묽힌 만큼은 마지막에 되돌려요. // Titration counts moles. Undo the dilution at the end.
---
: 식초병에 오 퍼센트라고 적혀 있어요. 정말일까요? 방울방울 세어 확인해 봐요. // The label says 5 percent. Is it true? Let's check it drop by drop.
? 네 번의 결과 가운데 하나만 유난히 커요. 그것도 평균에 넣을까요? // One of the four results is clearly larger. Should we include it in the average?
: 첫 시도는 어디쯤에서 색이 바뀌는지 알아보는 연습이에요. 빼고 나머지 셋으로 평균을 내요. // The first trial is practice, to find roughly where the colour changes. Leave it out and average the other three.
$ 16.73 × 0.0500 = 0.837 mmol :: 염기의 몰을 구하면, 일 대 일이니 산의 몰도 똑같아요. // Find the moles of base. The ratio is one to one, so the moles of acid are the same.
$ 0.0837 × 10 = 0.837 mol/L :: 식초를 열 배로 묽혔으니 열 배를 해서 되돌려요. // The vinegar was diluted ten times, so multiply by 10 to go back.
$ 0.837 × 60.0 = 50.2 g/L :: 일 리터에 오십 그램, 곧 오 퍼센트예요. 병은 정직했어요. // That is 50 grams in a litre, or 5 percent. The label was honest.
: 정리할게요. 연습 값은 빼고, 몰로 이어 가고, 묽힌 만큼 되돌리세요. // To sum up, drop the practice value, connect through moles, and undo the dilution.
@sch3u-f
# 에어백 속 기체의 압력 // The pressure in an air bag
k 2,3
~tab [값~Quantity] | [자료~Data] ; NaN₃ | 97.5 g (65.0 g/mol) ; [반응~Reaction] | 2NaN₃ → 2Na + 3N₂ ; [에어백의 부피~Bag volume] | 55.0 L ; [기체의 온도~Gas temperature] | 27 °C
S 자동차가 부딪히면 아자이드화 나트륨이 분해되어 질소가 에어백을 채워요. R = 8.314 kPa·L/(mol·K)예요. // In a crash, sodium azide decomposes and nitrogen fills the air bag. R = 8.314 kPa·L/(mol·K).
? 에어백 속 질소의 압력을 구해 보세요. // Find the pressure of the nitrogen in the bag.
- 질량 → 몰 → 질소의 몰 순서로 간다 // Go from mass to moles to moles of nitrogen
- PV = nRT에 켈빈을 넣는다 // Use kelvins in PV = nRT
> 97.5 ÷ 65.0 = 1.50 mol :: 고체는 기체 법칙에 바로 넣을 수 없으니 먼저 몰로 바꿔요. // A solid cannot go into a gas law, so change it to moles first.
> 1.50 × 3/2 = 2.25 mol N₂ :: 반응식의 계수의 비예요. // This uses the ratio of coefficients.
> P = 2.25 × 8.314 × 300 ÷ 55.0 = 102 kPa :: 27 + 273 = 300 K예요. 대기압 101.3보다 아주 조금 높아요. // 27 + 273 = 300 K. The result is just above atmospheric pressure, 101.3.
^ 표준에 가까운 온도에서 기체 1 mol은 약 25 L이니, 2.25 mol은 약 56 L예요. 55.0 L 봉지가 거의 대기압으로 부푸는 것과 맞아요. // Near room temperature 1 mol of gas fills about 25 L, so 2.25 mol fills about 56 L, close to the 55.0 L bag at normal pressure.
? 추운 날 −23 °C에서 터지면 압력은 얼마일까요? 부피는 그대로라고 해요. // What is the pressure if the gas is at −23 °C on a cold day, with the same volume?
> 102 × 250 ÷ 300 = 85 kPa :: 온도가 6분의 5가 되니 압력도 6분의 5예요. 바깥보다 낮아 덜 부풀어요. // The temperature is 5/6 as large, so the pressure is too. It is below the outside pressure, so the bag would be softer.
> 실제로는 반응열이 기체를 데움 || in reality the reaction heats the gas :: 그래서 설계할 때 뜨거운 날과 추운 날을 모두 시험해요. // Designers therefore test on both hot and cold days.
? 위험한 나트륨이 남아요. 10Na + 2KNO₃ → K₂O + 5Na₂O + N₂로 없앨 때, 질소가 더 생기면 압력은 얼마나 늘까요? // Dangerous sodium is left. When it is removed by 10Na + 2KNO₃ → K₂O + 5Na₂O + N₂, how much does the extra nitrogen add?
> Na 1.50 mol → N₂ 0.150 mol :: 10 : 1의 비예요. // The ratio is 10 : 1.
> 2.40 ÷ 2.25 × 102 ≈ 109 kPa :: 온도와 부피가 같으면 압력은 몰에 비례해요. 설계할 때 이 몫까지 셈해야 해요. // With the same temperature and volume, pressure is proportional to moles. The design must allow for it.
! 온도를 °C로 넣거나 NaN₃의 몰을 그대로 쓰기 → 켈빈으로 바꾸고 계수의 비를 곱해요 // Using °C, or the moles of NaN₃ directly → Convert to kelvins and multiply by the mole ratio
* 몰은 고체의 세계와 기체의 세계를 잇는 다리예요. // Moles are the bridge between solids and gases.
---
: 부딪히는 순간, 눈 깜짝할 사이에 에어백이 부풀어요. 그 속의 기체는 고체 알약에서 나왔어요. // In a crash, the air bag fills in the blink of an eye. The gas inside came from a solid.
$ 97.5 ÷ 65.0 = 1.50 mol :: 고체 구십칠 점 오 그램은 일 점 오 몰이에요. // The 97.5 grams of solid is 1.5 moles.
$ 1.50 × 3/2 = 2.25 mol :: 반응식을 보면 고체 둘에서 질소 셋이 나오니, 이 점 이오 몰의 기체가 생겨요. // In the equation, two of the solid give three nitrogens. So we get 2.25 moles of gas.
? 이만큼의 기체가 오십오 리터 봉지를 채우면 얼마나 빵빵할까요? // How firm will a 55 litre bag be with this much gas?
$ P = 102 kPa :: 대기압보다 조금 높아요. 단단한 벽이 아니라 푹신한 쿠션이 되기에 알맞아요. // Just above normal air pressure. That makes it a soft cushion and not a hard wall.
: 추운 날에는 압력이 낮아져 덜 부풀어요. 그래서 설계하는 사람은 겨울 날씨까지 시험해요. // On a cold day the pressure is lower and the bag is softer. So designers test it in winter conditions too.
: 정리할게요. 질량에서 몰로, 몰에서 압력으로 가세요. 온도는 꼭 켈빈이에요. // To sum up, go from mass to moles and from moles to pressure. And always use kelvins.
# 풍선은 하늘 어디까지 올라갈까 // How high can a weather balloon go?
k 1,2,5
~tab [높이~Altitude] | [기압 (kPa)~Pressure (kPa)] | [온도 (°C)~Temperature (°C)] ; [땅~Ground] | 101 | 15 ; 10 km | 26.5 | −50 ; 20 km | 5.5 | −57 ; 30 km | 1.2 | −47
S 기상 풍선에 땅에서 헬륨 2.00 m³를 넣었어요. 이 풍선은 부피가 90 m³가 되면 터져요. // A weather balloon is filled with 2.00 m³ of helium on the ground. It bursts when its volume reaches 90 m³.
? 10 km와 30 km에서의 부피를 구하고, 터지는 높이가 어디쯤인지 판단해 보세요. // Find the volume at 10 km and 30 km, and judge roughly where the balloon bursts.
- 헬륨의 양이 그대로이니 결합 기체 법칙을 쓴다 // The amount of helium is fixed, so use the combined gas law
- 압력의 효과와 온도의 효과를 따로 어림한다 // Estimate the pressure and temperature effects separately
> 10 km: 2.00 × (101 ÷ 26.5) × (223 ÷ 288) = 5.90 m³ :: 압력이 줄어 3.8배로 커지려 하지만, 추워서 0.77배로 줄어요. // Lower pressure would expand it 3.8 times, but the cold shrinks it by a factor of 0.77.
> 20 km: 2.00 × (101 ÷ 5.5) × (216 ÷ 288) = 27.5 m³ :: 압력의 효과가 훨씬 커요. // The pressure effect is much larger.
> 30 km: 2.00 × (101 ÷ 1.2) × (226 ÷ 288) = 132 m³ > 90 :: 30 km에 닿기 전, 27~28 km쯤에서 터져요. // It bursts before 30 km, at roughly 27 to 28 km.
^ 높이 10 km마다 부피가 네댓 배씩 커져요. 27.5에서 90까지는 3.3배이니 20 km에서 7~8 km 더 올라간 곳이 알맞아요. // The volume grows 4 to 5 times every 10 km. From 27.5 to 90 is a factor of 3.3, so 7 to 8 km above 20 km is reasonable.
? 더 높이 보내려면 헬륨을 더 넣어야 할까요, 덜 넣어야 할까요? // To go higher, should you put in more helium or less?
> 덜 넣기 → 늦게 터짐 || less → bursts later :: 처음 부피가 작으면 90 m³에 더 높은 곳에서 닿아요. // Starting smaller, it reaches 90 m³ at a greater height.
> 너무 적으면 뜨지 못함 || too little → it cannot lift :: 뜨는 힘이 장비의 무게보다 커야 해요. // The lift must exceed the weight of the instruments.
? 헬륨에 공기가 섞여 부분 압력이 헬륨 81 kPa, 공기 20 kPa이었다면 무엇이 달라질까요? // Suppose air got in, with partial pressures of 81 kPa for helium and 20 kPa for air. What changes?
> 부피의 변화: 그대로 || volume change: the same :: 기체 법칙은 기체의 종류를 가리지 않아요. // The gas laws do not depend on the kind of gas.
> 헬륨 80%뿐 → 뜨는 힘이 줄어듦 || only 80% helium → less lift :: 몰 분율은 81 ÷ 101 = 0.80이에요. 공기 쪽은 뜨는 데 도움이 안 돼요. // The mole fraction is 81 ÷ 101 = 0.80, and the air part gives no lift.
! 위는 추우니 풍선이 쪼그라든다고 하기 → 압력이 훨씬 크게 줄어 부풀어요 // It is cold up high, so the balloon shrinks → Pressure falls much more, so it expands
* 두 효과가 맞설 때는 저마다의 배수를 구해 곱해요. // When two effects compete, find the factor for each and multiply.
---
: 하늘로 보낸 기상 풍선은 끝없이 올라갈까요? 아니에요. 점점 커지다가 터져요. // Does a weather balloon rise forever? No. It keeps growing until it bursts.
: 높이 올라가면 두 가지가 바뀌어요. 압력이 줄어 부풀고, 추워져 쪼그라들어요. // Two things change as it climbs. Lower pressure makes it expand, and the cold makes it shrink.
? 둘 가운데 누가 이길까요? // Which one wins?
$ 101 ÷ 26.5 = 3.8, 223 ÷ 288 = 0.77 :: 십 킬로미터에서 압력은 삼 점 팔 배로 키우고, 추위는 조금만 줄여요. 압력이 이겨요. // At 10 kilometres, pressure expands it 3.8 times, while the cold shrinks it only a little. Pressure wins.
$ V = 132 m³ > 90 m³ :: 삼십 킬로미터에서는 백삼십이가 되어야 하는데, 구십에서 터지니 거기까지 못 가요. // At 30 kilometres it would be 132 cubic metres. But it bursts at 90, so it never gets there.
: 더 높이 보내고 싶으면 헬륨을 조금 덜 넣어요. 늦게 부풀어 늦게 터지거든요. // To send it higher, use a little less helium. It grows later and bursts later.
: 정리할게요. 바뀌는 것이 둘이면 배수를 따로 구해 곱하세요. 어느 쪽이 큰지도 보여요. // To sum up, when two things change, find each factor and multiply. You will also see which one matters more.
`);
(window.DXQ = window.DXQ || []).push(String.raw`
@sch3u-b
T1,5 어느 원소의 동위 원소를 조사했어요. 평균 원자량을 구하고 어떤 원소인지 밝히세요. 이 원소의 다른 동위 원소 X-64는 반감기가 13시간인 방사성이고 의료 영상에 쓰여요. X-64가 자연에서 거의 발견되지 않는 까닭도 설명하세요. // The isotopes of an element are listed. Find its average atomic mass and identify it. Another isotope, X-64, is radioactive with a half-life of 13 hours and is used in medical imaging. Explain why almost none is found in nature.
~tab [동위 원소~Isotope] | [질량 (u)~Mass (u)] | [존재 비율~Abundance] ; X-63 | 62.93 | 69.15% ; X-65 | 64.93 | 30.85%
+ 가중 평균을 바르게 세운다 // Sets up a correct weighted average
+ 63.55 u를 구하고 구리라고 밝힌다 // Finds 63.55 u and identifies copper
+ 반감기가 짧아 이미 붕괴했다고 설명한다 // Explains that its short half-life means it has already decayed
+ 화학적 성질이 같아 몸에서 구리처럼 움직인다고 말한다 // States that it behaves chemically like ordinary copper in the body
= 평균 원자량은 62.93 × 0.6915 + 64.93 × 0.3085 = 43.52 + 20.03 = 63.55 u이고, 주기율표의 구리와 같다. 두 동위 원소의 한가운데인 64보다 작은 것은 가벼운 X-63이 더 많기 때문이다. Cu-64는 13시간마다 절반이 되므로 열흘이면 반감기가 18번 지나 처음의 약 40만분의 1만 남는다. 지구가 생길 때 있었더라도 오래전에 모두 사라졌고, 쓰려면 원자로나 가속기에서 새로 만들어야 한다. 전자의 수가 같아 화학적 성질은 보통 구리와 같으므로, 몸에서 구리가 가는 곳을 따라가며 사진에 비춘다. // The average is 62.93 × 0.6915 + 64.93 × 0.3085 = 43.52 + 20.03 = 63.55 u, which matches copper. It is below 64, the midpoint, because the lighter X-63 is more common. Cu-64 is halved every 13 hours, so in ten days it goes through about 18 half-lives and only about 1 part in 400 000 remains. Any present when Earth formed vanished long ago, so it must be made in a reactor or accelerator. Its electrons are the same as those of ordinary copper, so it has the same chemical properties and shows on a scan where copper goes in the body.
T2,3 네 원소의 전기 음성도와 원자 반지름이에요. 결합 A-B, C-D, A-D의 극성을 전기 음성도 차이로 견주고, 어떤 쌍이 이온 결합을 할지 판단하세요. 원자 반지름과 전기 음성도의 관계도 까닭과 함께 설명하세요. // The table lists electronegativity and atomic radius. Compare the bonds A–B, C–D and A–D using electronegativity differences, and decide which pair forms an ionic bond. Also explain the relationship between radius and electronegativity.
~tab [원소~Element] | [전기 음성도~Electronegativity] | [원자 반지름 (pm)~Atomic radius (pm)] ; A | 0.8 | 227 ; B | 1.0 | 197 ; C | 2.6 | 75 ; D | 4.0 | 60
+ 차이 0.2, 1.4, 3.2를 구한다 // Finds differences of 0.2, 1.4 and 3.2
+ A-D가 이온 결합이라고 판단한다 // Judges that A–D is ionic
+ C-D는 극성 공유, A-B는 금속끼리라고 말한다 // States that C–D is polar covalent and A–B joins two metals
+ 반지름이 작을수록 핵이 공유 전자를 세게 당긴다고 설명한다 // Explains that a smaller radius lets the nucleus attract shared electrons more strongly
= 전기 음성도의 차이는 A-B가 0.2, C-D가 1.4, A-D가 3.2이다. A-D는 1.7보다 훨씬 커서 전자가 A에서 D로 거의 옮겨 가는 이온 결합이다. C-D는 1.4라서 전자를 나누되 D 쪽으로 치우친 극성 공유 결합이다. A-B는 차이가 작지만, 둘 다 전기 음성도가 1 안팎으로 낮은 금속이므로 공유 결합이 아니라 금속 결합을 한다. 표에서 반지름이 작을수록 전기 음성도가 크다. 원자가 작으면 핵과 결합 전자 사이가 가깝고 가리는 안쪽 껍질도 적어서 더 세게 당기기 때문이다. // The differences are 0.2 for A–B, 1.4 for C–D and 3.2 for A–D. The A–D value is far above 1.7, so electrons are almost completely transferred from A to D, giving an ionic bond. At 1.4, C–D is polar covalent, with the electrons shared but pulled toward D. The A–B difference is small, but both elements have low values near 1 and are metals, so they form metallic bonds and not covalent ones. In the table, a smaller radius goes with a higher electronegativity. In a small atom, the nucleus is closer to the bonding electrons and there are fewer inner shells to shield them, so it attracts them more strongly.
C3,4 병원 창고에 N₂O, NO₂, NaNO₂, Na₃N이라고 적힌 네 병이 있어요. 저마다 이름을 쓰고 이온 물질과 분자 물질로 나누세요. 그리고 이름을 비슷하게 부르면 왜 위험한지, 직원이 따라야 할 이름 규칙 두 가지를 안내문으로 쓰세요. // A hospital store has four bottles labelled N₂O, NO₂, NaNO₂ and Na₃N. Name each one and classify it as ionic or molecular. Then write a notice explaining why careless names are dangerous, with two naming rules for staff to follow.
+ 일산화 이질소와 이산화 질소를 바르게 쓴다 // Correctly names dinitrogen monoxide and nitrogen dioxide
+ 아질산 나트륨과 질화 나트륨을 바르게 쓴다 // Correctly names sodium nitrite and sodium nitride
+ 이온과 분자 물질로 바르게 나눈다 // Correctly classifies ionic and molecular substances
+ 두 가지 규칙을 까닭이나 예와 함께 쓴다 // Gives two rules with a reason or an example
= 직원 여러분께. N₂O는 일산화 이질소로 마취에 쓰는 기체이고, NO₂는 이산화 질소로 폐를 해치는 기체입니다. 둘은 비금속끼리 만난 분자 물질입니다. NaNO₂는 아질산 나트륨, Na₃N은 질화 나트륨으로 둘 다 금속 이온이 든 이온 물질입니다. "질소 산화물"이라고만 부르면 마취 기체 대신 독성 기체를 내줄 수 있습니다. 규칙 1: 비금속끼리는 일, 이, 삼처럼 원자의 수를 꼭 말합니다. 규칙 2: 이온은 이름 전체를 읽습니다. 질화(N³⁻), 아질산(NO₂⁻), 질산(NO₃⁻)은 서로 다른 이온입니다. 이름과 함께 화학식을 두 번 확인하세요. // To all staff: N₂O is dinitrogen monoxide, a gas used as an anesthetic, and NO₂ is nitrogen dioxide, a gas that damages the lungs. Both are molecular, made of nonmetals only. NaNO₂ is sodium nitrite and Na₃N is sodium nitride. Both contain metal ions, so they are ionic. Asking only for "nitrogen oxide" could bring a toxic gas in place of an anesthetic. Rule 1: for two nonmetals, always say the prefixes, such as mono, di and tri. Rule 2: say the full name of the ion. Nitride (N³⁻), nitrite (NO₂⁻) and nitrate (NO₃⁻) are different ions. Always check the name against the formula twice.
A2,3 인공 관절에 쓸 재료와 뼈에 붙일 코팅을 고르려고 해요. 타이타늄(금속), 소금 같은 이온 결정, 다이아몬드(공유 그물) 가운데 관절 막대에 알맞은 것을 고르고, 나머지 둘의 문제를 결합으로 설명하세요. 코팅으로 쓰는 인산 칼슘 Ca₃(PO₄)₂의 화학식이 왜 이렇게 되는지도 쓰세요. // You are choosing a material for the rod of an artificial joint. Choose among titanium (a metal), an ionic crystal and diamond (a covalent network), and explain the problems of the other two in terms of bonding. Then show why the coating, calcium phosphate, has the formula Ca₃(PO₄)₂.
+ 타이타늄을 고르고 금속 결합으로 휘어도 부서지지 않는다고 설명한다 // Chooses titanium because metallic bonding lets it bend without shattering
+ 이온 결정은 층이 밀리면 같은 전하가 만나 쪼개진다고 설명한다 // Explains that shifting layers bring like charges together, so ionic crystals crack
+ 다이아몬드는 방향이 정해진 결합이라 충격에 깨진다고 말한다 // States that diamond's fixed bonds make it shatter under impact
+ 3 × (+2) + 2 × (−3) = 0을 보인다 // Shows that 3 × (+2) + 2 × (−3) = 0
= 막대는 타이타늄이 알맞다. 금속에서는 양이온들이 자유롭게 움직이는 전자 속에 있어서, 층이 조금 밀려도 전자가 다시 이들을 붙든다. 그래서 걷는 충격에 살짝 휘어도 부서지지 않는다. 이온 결정은 단단하지만 층이 한 칸 밀리면 같은 전하끼리 마주 보아 서로 밀어내며 쪼개지고, 몸속의 물에도 녹기 쉽다. 다이아몬드는 가장 단단하지만 공유 결합의 방향이 정해져 있어 크게 부딪히면 깨진다. 코팅에서 칼슘 이온은 Ca²⁺, 인산 이온은 PO₄³⁻이다. 전하가 0이 되려면 3 × (+2) + 2 × (−3) = 0이어야 하므로 Ca₃(PO₄)₂이고, 뼈와 비슷한 성분이라 뼈가 잘 붙는다. // Titanium suits the rod. In a metal, positive ions sit in a sea of mobile electrons, so if layers slip a little, the electrons still hold them together. The rod can flex with each step without breaking. An ionic crystal is hard, but if a layer shifts by one position, like charges face each other, repel, and the crystal cracks. Many also dissolve in body fluids. Diamond is the hardest, but its covalent bonds point in fixed directions, so a strong blow shatters it. In the coating, calcium is Ca²⁺ and phosphate is PO₄³⁻. For a total charge of zero, 3 × (+2) + 2 × (−3) = 0, so the formula is Ca₃(PO₄)₂. It is similar to the mineral in bone, so bone grows onto it well.
A1,5 라돈-222는 땅속 우라늄에서 생기는 방사성 기체로 반감기가 3.8일이에요. 어느 집 지하실의 값이 800 Bq/m³이고 캐나다의 기준은 200 Bq/m³예요. 새 라돈이 들어오지 않는다면 기준 아래로 내려가는 데 며칠 걸리는지 구하고, 실제로는 문을 닫고 기다리면 안 되는 까닭과 할 일을 제안하세요. // Radon-222 is a radioactive gas that seeps from uranium in the ground, with a half-life of 3.8 days. A basement measures 800 Bq/m³, and the Canadian guideline is 200 Bq/m³. If no new radon entered, how long would it take to fall to the guideline? Explain why closing the door and waiting does not work in practice, and recommend what to do.
+ 반감기 두 번이 필요하다고 구한다 // Finds that two half-lives are needed
+ 7.6일을 구한다 // Finds 7.6 days
+ 땅에서 새 라돈이 계속 들어온다고 설명한다 // Explains that new radon keeps entering from the ground
+ 바닥 틈을 막거나 밖으로 빼는 방법을 제안한다 // Suggests sealing cracks or venting the gas outside
= 800에서 400, 다시 200이 되려면 반감기가 두 번 지나야 하므로 2 × 3.8 = 7.6일이 걸린다. 하지만 이것은 새 라돈이 없을 때의 이야기이다. 땅속의 우라늄은 반감기가 수십억 년이라 거의 줄지 않고 라돈을 계속 만들며, 라돈은 바닥의 틈으로 끊임없이 들어온다. 문을 닫아 두면 오히려 쌓인다. 라돈은 비활성 기체라 냄새도 색도 없지만, 들이마신 뒤 붕괴하면 폐 세포의 DNA를 다치게 해 암의 위험을 높인다. 바닥의 틈을 막고, 바닥 밑에 관을 넣어 환풍기로 집 밖에 빼내야 한다. 그 뒤 석 달 넘게 다시 재어 확인한다. // Falling from 800 to 400 and then to 200 takes two half-lives, or 2 × 3.8 = 7.6 days. But this assumes that no new radon arrives. Uranium in the ground has a half-life of billions of years, so it hardly decreases and keeps producing radon, which keeps seeping in through cracks in the floor. Closing the door would let it build up. Radon is a noble gas with no smell or colour, but when it decays inside the lungs it can damage DNA and raise the risk of cancer. The cracks should be sealed, and a pipe under the floor with a fan should send the gas outdoors. Then the level should be measured again for at least three months.
@sch3u-c
T1,2 초록 가루 하나를 가열하니 기체가 나오고 검은 고체가 남았어요. 표의 결과로 기체가 무엇인지, 검은 고체에 든 금속이 무엇인지 추리하고, 처음 가루의 화학식과 분해 반응식을 제안하세요. // A green powder was heated, giving a gas and a black solid. Use the results to identify the gas and the metal in the black solid. Then propose the formula of the powder and an equation for its decomposition.
~tab [시험~Test] | [결과~Result] ; [기체를 석회수에 통과~Gas through limewater] | [뿌옇게 흐려짐~turns cloudy] ; [검은 고체 + 묽은 황산~Black solid + dilute sulfuric acid] | [푸른 용액, 기포 없음~blue solution, no bubbles] ; [푸른 용액에 철못~Iron nail in the blue solution] | [붉은 금속이 붙음~reddish metal coats it]
+ 석회수로 기체가 CO₂임을 추리한다 // Identifies CO₂ from the limewater
+ 푸른 용액과 붉은 금속으로 구리를 추리한다 // Identifies copper from the blue solution and reddish metal
+ 철이 구리를 밀어낸 단일 치환이라고 설명한다 // Explains that iron displaces copper in a single displacement
+ CuCO₃ → CuO + CO₂를 쓴다 // Writes CuCO₃ → CuO + CO₂
= 석회수가 뿌옇게 흐려졌으니 기체는 CO₂이다. 검은 고체는 산과 만나 기포 없이 푸른 용액이 되었으므로 금속이 아니라 금속 산화물이고, 푸른색은 Cu²⁺의 색이다. 철못에 붉은 금속이 붙은 것은 Fe + CuSO₄ → FeSO₄ + Cu, 곧 활동도가 큰 철이 구리를 밀어낸 단일 치환이다. 그러므로 검은 고체는 CuO이다. 처음 가루는 가열하면 CuO와 CO₂로 나뉘니 탄산 구리(II)이고, 반응식은 CuCO₃ → CuO + CO₂이다. 물질 하나가 둘로 나뉘는 분해 반응이다. 산과 반응한 식은 CuO + H₂SO₄ → CuSO₄ + H₂O이다. // Limewater turned cloudy, so the gas is CO₂. The black solid gave a blue solution with acid and no bubbles, so it is a metal oxide and not a metal, and blue is the colour of Cu²⁺. The reddish metal on the nail comes from Fe + CuSO₄ → FeSO₄ + Cu, a single displacement in which the more active iron pushes out copper. So the black solid is CuO. The powder splits into CuO and CO₂ when heated, so it is copper(II) carbonate: CuCO₃ → CuO + CO₂. One substance breaks into two, so this is decomposition. The reaction with acid was CuO + H₂SO₄ → CuSO₄ + H₂O.
T3,4 어느 도시가 석탄 발전소를 천연가스 발전소로 바꾼 뒤 자료를 얻었어요. 숫자로 변화를 설명하고, CO₂도 줄었지만 SO₂가 훨씬 더 크게 준 까닭을 연료의 성분으로 설명하세요. 비의 pH 변화가 SO₂의 감소만큼 크지 않은 까닭도 하나 추리하세요. // A city replaced a coal power station with one burning natural gas. Describe the changes with numbers. Use the composition of the fuels to explain why SO₂ fell much more than CO₂. Then suggest one reason why the pH of the rain did not recover fully.
~tab # | [석탄~Coal] | [천연가스~Natural gas] ; CO₂ ([천 톤/년~kt/year]) | 4000 | 1900 ; SO₂ ([톤/년~t/year]) | 26 000 | 40 ; [비의 pH~pH of rain] | 4.3 | 4.9
+ CO₂가 약 53%, SO₂가 99% 넘게 줄었다고 구한다 // Finds that CO₂ fell by about 53% and SO₂ by over 99%
+ 석탄에는 황이 섞여 있다고 설명한다 // Explains that coal contains sulfur
+ 메테인에도 탄소가 있어 CO₂는 나온다고 설명한다 // Explains that methane still contains carbon, so CO₂ forms
+ 다른 곳의 오염이나 NOₓ, CO₂의 산성을 이유로 든다 // Suggests pollution from elsewhere, NOₓ, or natural acidity from CO₂
= CO₂는 4000에서 1900천 톤으로 약 53% 줄고, SO₂는 26 000에서 40톤으로 99.8% 줄었으며, 비의 pH는 4.3에서 4.9로 올랐다. 석탄에는 황이 섞여 있어 S + O₂ → SO₂로 타지만, 정제한 천연가스에는 황이 거의 없다. 메테인은 CH₄ + 2O₂ → CO₂ + 2H₂O로 타므로 CO₂는 여전히 나온다. 다만 수소가 많아 같은 에너지를 낼 때 CO₂가 적다. pH가 5.6까지 돌아오지 않은 것은 자동차와 높은 온도의 연소에서 나오는 질소 산화물도 산을 만들고, 바람을 타고 다른 지역의 SO₂가 오기 때문일 것이다. // CO₂ fell from 4000 to 1900 kt, about 53%, while SO₂ fell from 26 000 to 40 t, or 99.8%, and the pH of rain rose from 4.3 to 4.9. Coal contains sulfur, which burns by S + O₂ → SO₂, but purified natural gas has almost none. Methane burns by CH₄ + 2O₂ → CO₂ + 2H₂O, so CO₂ is still produced, although its high share of hydrogen means less CO₂ for the same energy. The pH did not return to 5.6, probably because nitrogen oxides from cars and hot flames also form acids, and because wind carries SO₂ from other regions.
C1,3 산업 안전 강사가 되어, 밀폐된 지하실에서 휘발유 발전기를 돌리면 안 되는 까닭을 노동자에게 설명하는 글을 쓰세요. 옥테인 C₈H₁₈의 완전 연소와 CO가 생기는 불완전 연소의 균형 맞춘 식을 쓰고, 두 반응이 시간이 지나며 바뀌는 까닭을 담으세요. // As a safety trainer, write an explanation for workers of why a gasoline generator must never run in a closed basement. Include balanced equations for the complete combustion of octane, C₈H₁₈, and for incomplete combustion that forms CO, and explain why one changes to the other over time.
+ 2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O를 쓴다 // Writes 2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O
+ 2C₈H₁₈ + 17O₂ → 16CO + 18H₂O를 쓴다 // Writes 2C₈H₁₈ + 17O₂ → 16CO + 18H₂O
+ 산소가 줄어 불완전 연소로 바뀐다고 설명한다 // Explains that falling oxygen shifts it to incomplete combustion
+ CO가 냄새 없이 헤모글로빈을 막는다고 알리고 할 일을 쓴다 // Warns that odourless CO blocks hemoglobin and says what to do
= 여러분, 발전기는 처음에는 깨끗하게 타는 것처럼 보입니다. 공기가 넉넉하면 2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O로 타니까요. 하지만 닫힌 지하실에서는 산소가 빠르게 줄고 이산화 탄소가 쌓입니다. 산소가 모자라면 2C₈H₁₈ + 17O₂ → 16CO + 18H₂O처럼 일산화 탄소가 생깁니다. 필요한 산소가 25에서 17로 줄어든 것을 보세요. 이 기체는 냄새도 색도 없고, 피의 헤모글로빈에 산소보다 200배쯤 세게 붙어 몸을 질식시킵니다. 졸리다고 느낄 때는 이미 늦습니다. 발전기는 언제나 밖에, 창문에서 멀리 두고, 경보기를 달고, 머리가 아프면 바로 나가십시오. // At first a generator seems to burn cleanly, because with plenty of air the reaction is 2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O. But in a closed basement, oxygen drops quickly and carbon dioxide builds up. When oxygen runs short, carbon monoxide forms, as in 2C₈H₁₈ + 17O₂ → 16CO + 18H₂O. Notice that the oxygen needed has dropped from 25 to 17. This gas has no smell or colour. It binds to hemoglobin about 200 times more strongly than oxygen and suffocates you from the inside. By the time you feel sleepy, it may be too late. Always run a generator outdoors and far from windows, install an alarm, and leave at once if your head aches.
A2,4 바닷물 속에 묻힌 강철 관을 지키려고 해요. 마그네슘 덩어리를 붙이는 방법, 구리로 감싸는 방법, 산화 칼슘으로 둘레의 물을 염기로 바꾸는 방법이 제안되었어요. 활동도 서열과 산화물의 성질로 저마다 판단하고 하나를 고르세요. // A steel pipe lies in sea water. Three ideas are proposed: attach blocks of magnesium, wrap the pipe in copper, or use calcium oxide to make the surrounding water basic. Judge each one using the activity series and the properties of oxides, and choose one.
+ 마그네슘이 철보다 활동적이라 먼저 부식된다고 설명한다 // Explains that magnesium is more active than iron and corrodes first
+ 구리는 철의 부식을 오히려 빠르게 한다고 판단한다 // Judges that copper would speed up corrosion of the iron
+ CaO + H₂O → Ca(OH)₂로 염기가 된다고 쓴다 // Writes CaO + H₂O → Ca(OH)₂ to show it is basic
+ 까닭을 들어 하나를 고른다 // Chooses one with reasons
= 마그네슘은 활동도 서열에서 철보다 위에 있어 전자를 먼저 내놓고 자신이 부식된다. 관은 그대로 남고, 덩어리가 닳으면 바꾸면 된다. 구리는 철보다 아래에 있다. 구리로 감싸다가 흠집이 나면 철이 더 활동적인 쪽이 되어, 바닷물 속에서 오히려 더 빨리 녹슨다. 산화 칼슘은 금속 산화물이라 CaO + H₂O → Ca(OH)₂로 염기를 만들고, 염기에서는 철이 천천히 녹슨다. 하지만 바다에서는 곧 씻겨 나가고 둘레의 생물을 해친다. 그래서 마그네슘 덩어리를 고르겠다. 잠수부가 해마다 남은 양을 살펴 바꾸는 비용은 관을 새로 까는 것보다 훨씬 적다. // Magnesium is above iron in the activity series, so it gives up electrons first and corrodes in place of the steel. The pipe survives, and worn blocks can be replaced. Copper is below iron. If the copper wrap were scratched, the iron would be the more active metal and would rust even faster in salt water. Calcium oxide is a metal oxide that forms a base, CaO + H₂O → Ca(OH)₂, and iron rusts slowly in basic conditions. In the sea, however, it would soon wash away and harm nearby life. I would choose the magnesium blocks. Having divers check and replace them each year costs far less than laying a new pipe.
A1,4 산성 광산 폐수(H₂SO₄)로 오염된 호수를 되살리려고 해요. 석회석 CaCO₃와 소석회 Ca(OH)₂의 중화 반응식을 저마다 쓰고, 하나를 골라 까닭을 쓰세요. 호수의 산을 없애도 광산을 그대로 두면 안 되는 까닭도 쓰세요. // A lake polluted by acid mine water, H₂SO₄, is to be restored. Write a neutralization equation for limestone, CaCO₃, and one for slaked lime, Ca(OH)₂. Choose one with reasons. Also explain why treating the lake is not enough if the mine is left as it is.
+ CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂를 쓴다 // Writes CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂
+ Ca(OH)₂ + H₂SO₄ → CaSO₄ + 2H₂O를 쓴다 // Writes Ca(OH)₂ + H₂SO₄ → CaSO₄ + 2H₂O
+ 지나친 양의 안전, 빠르기, 값 가운데 하나로 고른다 // Chooses based on safety of excess, speed or cost
+ 황이 든 광석이 계속 산을 만든다고 설명한다 // Explains that sulfur-bearing ore keeps producing acid
= 석회석은 CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂로, 소석회는 Ca(OH)₂ + H₂SO₄ → CaSO₄ + 2H₂O로 산을 중화한다. 나는 석회석을 고르겠다. 물에 거의 녹지 않아 많이 뿌려도 물이 강한 염기가 되지 않고, 캐서 부수기만 하면 되어 싸다. 소석회는 더 빠르지만 지나치면 pH가 크게 올라 물고기를 해친다. 석회석의 겉에 CaSO₄가 덮여 반응이 느려질 수 있으므로 고운 가루로 뿌린다. 광산에 남은 황화물 광석은 비와 산소를 만날 때마다 황산을 새로 만든다. 광석 더미를 흙이나 물로 덮어 산소를 막지 않으면 해마다 다시 뿌려야 한다. // Limestone neutralizes the acid by CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂, and slaked lime by Ca(OH)₂ + H₂SO₄ → CaSO₄ + 2H₂O. I would choose limestone. It hardly dissolves, so any excess will not make the lake strongly basic, and it is cheap because it only needs to be crushed. Slaked lime works faster, but too much raises the pH enough to harm fish. A coating of CaSO₄ can slow the limestone, so it should be a fine powder. Sulfide ore left at the mine makes new sulfuric acid whenever it meets rain and oxygen. Unless the waste is covered with soil or water to keep oxygen out, the lake will need treatment every year.
@sch3u-d
T1,3,4 Zn + 2HCl → ZnCl₂ + H₂ 반응에서 0.500 mol/L HCl 100 mL에 아연의 양을 바꾸며 수소를 모았어요. 어떤 시도에서 한계 반응물이 바뀌는지 계산으로 밝히고, 시도 2의 수득률을 구하세요. (Zn 65.4, H₂ 2.02 g/mol) // Zinc was added in different amounts to 100 mL of 0.500 mol/L HCl: Zn + 2HCl → ZnCl₂ + H₂. Use calculations to show where the limiting reactant changes, and find the percentage yield in trial 2. (Zn 65.4 g/mol, H₂ 2.02 g/mol)
~tab [시도~Trial] | [아연 (g)~Zinc (g)] | [얻은 H₂ (g)~H₂ collected (g)] ; 1 | 0.654 | 0.0198 ; 2 | 1.31 | 0.0364 ; 3 | 2.62 | 0.0480
+ HCl 0.0500 mol에는 아연 0.0250 mol(1.64 g)이 필요하다고 구한다 // Finds that 0.0500 mol of HCl needs 0.0250 mol, or 1.64 g, of zinc
+ 시도 1, 2는 아연, 3은 HCl이 한계 반응물이라고 밝힌다 // Shows that zinc limits trials 1 and 2 and HCl limits trial 3
+ 시도 2의 이론값 약 0.0405 g을 구한다 // Finds a theoretical yield of about 0.0405 g in trial 2
+ 수득률 약 90%를 구한다 // Finds a yield of about 90%
= HCl은 0.100 × 0.500 = 0.0500 mol이고, 계수의 비가 1 : 2이므로 아연 0.0250 mol, 곧 1.64 g과 꼭 맞게 반응한다. 시도 1(0.654 g)과 2(1.31 g)는 1.64 g보다 적으므로 아연이 한계 반응물이고, 시도 3(2.62 g)은 많으므로 HCl이 한계 반응물이다. 바뀌는 곳은 시도 2와 3 사이의 1.64 g이다. 시도 2에서 아연은 1.31 ÷ 65.4 = 0.0200 mol이니 H₂도 0.0200 mol, 이론값은 0.0405 g이다. 수득률은 0.0364 ÷ 0.0405 = 90%이다. 수소가 마개에서 새거나 물에 조금 녹았을 것이다. // There is 0.100 × 0.500 = 0.0500 mol of HCl. With a 1 : 2 ratio, it reacts exactly with 0.0250 mol of zinc, or 1.64 g. Trials 1 (0.654 g) and 2 (1.31 g) have less than this, so zinc is limiting. Trial 3 (2.62 g) has more, so HCl is limiting. The change happens at 1.64 g, between trials 2 and 3. In trial 2 there is 1.31 ÷ 65.4 = 0.0200 mol of zinc, so 0.0200 mol of H₂, a theoretical yield of 0.0405 g. The yield is 0.0364 ÷ 0.0405 = 90%. Some hydrogen probably leaked past the stopper or dissolved in the water.
C2,5 두 학생이 구리 산화물을 분석했어요. 지민의 시료는 구리 4.00 g에 산소 1.01 g, 하나의 시료는 구리 4.00 g에 산소 0.504 g이 들어 있었어요. 하나는 "일정 성분비 법칙이 틀렸다"고 해요. 두 화합물의 실험식을 구하고, 하나의 오해를 바로잡는 설명을 쓰세요. (Cu 63.55, O 16.00 g/mol) // Two students analyzed oxides of copper. Jimin's sample had 1.01 g of oxygen for 4.00 g of copper, and Hana's had 0.504 g for 4.00 g. Hana says that the law of definite proportions must be wrong. Find both empirical formulas and write an explanation that corrects the misunderstanding. (Cu 63.55 g/mol, O 16.00 g/mol)
+ 지민의 실험식 CuO를 구한다 // Finds CuO for Jimin's sample
+ 하나의 실험식 Cu₂O를 구한다 // Finds Cu₂O for Hana's sample
+ 법칙은 같은 화합물에만 적용된다고 설명한다 // Explains that the law applies to samples of the same compound
+ 산소의 비가 2 : 1인 것을 두 화합물의 증거로 쓴다 // Uses the 2 : 1 ratio of oxygen as evidence of two compounds
= 구리 4.00 g은 4.00 ÷ 63.55 = 0.0629 mol이다. 지민의 산소는 1.01 ÷ 16.00 = 0.0631 mol로 비가 1 : 1이니 CuO이다. 하나의 산소는 0.504 ÷ 16.00 = 0.0315 mol로 비가 2 : 1이니 Cu₂O이다. 하나야, 법칙은 틀리지 않았어. 일정 성분비 법칙은 "같은 화합물이면 어디서 얻든 질량비가 같다"는 뜻이야. 너희 둘은 서로 다른 화합물을 가지고 있었어. 구리의 양이 같을 때 산소가 1.01 대 0.504, 곧 2 : 1로 딱 떨어지는 것이 바로 증거야. 원자는 쪼개지지 않고 하나씩 더해지기 때문이지. 색도 하나는 검고 하나는 붉을 거야. // The copper is 4.00 ÷ 63.55 = 0.0629 mol. Jimin's oxygen is 1.01 ÷ 16.00 = 0.0631 mol, a 1 : 1 ratio, so the oxide is CuO. Hana's oxygen is 0.504 ÷ 16.00 = 0.0315 mol, a 2 : 1 ratio of copper to oxygen, so it is Cu₂O. Hana, the law is not wrong. It says that samples of the same compound always have the same mass ratio, wherever they come from. You two had different compounds. The evidence is that, for the same mass of copper, the oxygen is 1.01 to 0.504, a neat 2 : 1. Atoms are added whole, never in pieces. Your samples should look different too: CuO is black and Cu₂O is red.
A3,4 하루에 CO₂ 1.00 kg을 내쉬는 우주인을 위해 LiOH로 CO₂를 없애요. 2LiOH + CO₂ → Li₂CO₃ + H₂O이고 실제 효율은 80.0%예요. 우주인 3명이 10일 동안 쓸 LiOH의 질량을 구하고, NaOH(40.0 g/mol) 대신 비싼 LiOH(23.9 g/mol)를 쓰는 까닭을 계산으로 설명하세요. (CO₂ 44.0 g/mol) // Each astronaut breathes out 1.00 kg of CO₂ a day, which is removed by 2LiOH + CO₂ → Li₂CO₃ + H₂O at an actual efficiency of 80.0%. Find the mass of LiOH needed for 3 astronauts for 10 days. Then use a calculation to explain why costly LiOH (23.9 g/mol) is used and not NaOH (40.0 g/mol). (CO₂ 44.0 g/mol)
+ CO₂ 30.0 kg, 약 682 mol을 구한다 // Finds 30.0 kg, about 682 mol, of CO₂
+ LiOH 약 1364 mol, 32.6 kg을 구한다 // Finds about 1364 mol, or 32.6 kg, of LiOH
+ 효율로 나누어 약 40.7 kg을 구한다 // Divides by the efficiency to get about 40.7 kg
+ NaOH라면 약 68 kg이 필요해 발사 비용이 크다고 설명한다 // Explains that NaOH would need about 68 kg, raising the launch cost
= CO₂는 3 × 10 × 1.00 = 30.0 kg이고 30 000 ÷ 44.0 = 682 mol이다. LiOH는 두 배인 1364 mol이 필요하므로 1364 × 23.9 = 32 600 g, 곧 32.6 kg이다. 그러나 80.0%만 반응하므로 32.6 ÷ 0.800 = 40.7 kg을 실어야 한다. NaOH도 같은 비로 반응하지만 몰 질량이 커서 1364 × 40.0 ÷ 0.800 = 68 200 g, 곧 68.2 kg이 든다. 27 kg이 넘게 차이 난다. 우주로 물건을 보내는 값은 1 kg에 매우 비싸므로, LiOH가 비싸더라도 전체 비용은 오히려 적다. 긴 임무라면 되살려 쓰는 흡수제가 더 낫다. // The CO₂ is 3 × 10 × 1.00 = 30.0 kg, or 30 000 ÷ 44.0 = 682 mol. Twice as much LiOH is needed, 1364 mol, with a mass of 1364 × 23.9 = 32 600 g, or 32.6 kg. Only 80.0% reacts, so 32.6 ÷ 0.800 = 40.7 kg must be carried. NaOH reacts in the same ratio but has a larger molar mass, so it would take 1364 × 40.0 ÷ 0.800 = 68 200 g, or 68.2 kg, which is over 27 kg more. Launching each kilogram is very expensive, so LiOH costs less overall even though it is dearer to buy. For long missions, an absorber that can be reused would be better still.
@sch3u-e
T2,4 0.100 mol/L BaCl₂ 50.0 mL에 0.100 mol/L Na₂SO₄를 조금씩 넣으며 용액의 전기 전도도를 쟀어요. 그래프에서 기울기가 바뀌는 까닭을 이온으로 설명하고, 알짜 이온 반응식과 생긴 앙금의 질량을 구하세요. (BaSO₄ 233.4 g/mol) // As 0.100 mol/L Na₂SO₄ was added to 50.0 mL of 0.100 mol/L BaCl₂, the conductivity was measured. Use ions to explain why the slope changes, write the net ionic equation and find the mass of precipitate formed. (BaSO₄ 233.4 g/mol)
~gr [넣은 Na₂SO₄ (mL)~Na₂SO₄ added (mL)] ; [전도도 (상댓값)~conductivity (relative)] ; 0,100 10,96 20,92 30,88 40,84 50,80 60,92 70,104 80,115
+ Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)를 쓴다 // Writes Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)
+ 50 mL까지는 Ba²⁺가 앙금이 되고 Na⁺로 바뀐다고 설명한다 // Explains that up to 50 mL, Ba²⁺ is removed as a solid and replaced by Na⁺
+ 50 mL 뒤에는 남는 이온이 늘어 전도도가 오른다고 설명한다 // Explains that after 50 mL the extra ions raise the conductivity
+ 0.00500 mol, 1.17 g을 구한다 // Finds 0.00500 mol, or 1.17 g
= 알짜 이온 반응식은 Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)이다. 처음 50 mL까지는 넣은 SO₄²⁻가 모두 앙금이 되어 용액에 남지 않고, Ba²⁺가 사라진 자리를 Na⁺ 두 개가 채운다. 부피까지 늘어 묽어지므로 전도도가 조금씩 내려간다. 50 mL에서 BaCl₂ 0.00500 mol과 Na₂SO₄ 0.00500 mol이 꼭 맞게 반응해 Ba²⁺가 다 떨어진다. 그 뒤에는 넣은 Na⁺와 SO₄²⁻가 그대로 녹아 있어 전도도가 빠르게 오른다. 앙금은 0.0500 × 0.100 = 0.00500 mol이므로 0.00500 × 233.4 = 1.17 g이다. // The net ionic equation is Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s). Up to 50 mL, all the added SO₄²⁻ becomes solid, and each Ba²⁺ removed is replaced by two Na⁺. The volume also grows and dilutes the solution, so the conductivity falls slowly. At 50 mL, 0.00500 mol of BaCl₂ has reacted exactly with 0.00500 mol of Na₂SO₄, and the Ba²⁺ has run out. After that, the added Na⁺ and SO₄²⁻ stay dissolved, so the conductivity rises quickly. The precipitate is 0.0500 × 0.100 = 0.00500 mol, or 0.00500 × 233.4 = 1.17 g.
C1,5 "뜨거운 물에는 무엇이든 더 잘 녹는다"는 말이 요리책에 있어요. 설탕, 소금, 산소의 예로 이 말을 바로잡는 글을 쓰세요. 물 분자와 녹는 입자 사이의 끌림을 설명하고, 여름에 강의 물고기가 떼로 죽는 일과도 이으세요. // A cookbook says, "Everything dissolves better in hot water." Write a correction using sugar, table salt and oxygen as examples. Explain the attractions between water molecules and the dissolving particles, and connect this to fish kills in rivers in summer.
+ 설탕은 크게, 소금은 거의 늘지 않는다고 말한다 // States that sugar's solubility rises a lot but salt's hardly changes
+ 산소는 더울수록 덜 녹는다고 말한다 // States that oxygen dissolves less as water warms
+ 물의 극성과 이온 또는 수소 결합의 끌림을 설명한다 // Explains water's polarity and its attraction to ions or hydrogen-bonding molecules
+ 더운 강에서 산소가 줄어 물고기가 죽는 것과 잇는다 // Links warm rivers to low oxygen and fish deaths
= 그 말은 설탕에는 맞지만 모두에게 맞지는 않는다. 물은 한쪽이 조금 음성, 한쪽이 조금 양성인 극성 분자이다. 설탕은 물과 수소 결합을 하며 떨어져 나오는데, 뜨거우면 입자가 빨리 움직여 훨씬 많이 녹는다. 소금에서는 물 분자가 Na⁺와 Cl⁻를 둘러싸 떼어 내지만, 녹는 양은 0 °C와 100 °C에서 거의 같다. 산소는 반대이다. 무극성이라 물과의 끌림이 약해서, 데우면 빨라진 분자가 물에서 빠져나간다. 여름에 강이 30 °C가 되면 녹아 있는 산소가 줄어드는데 물고기는 따뜻할수록 산소를 더 쓰므로, 떼로 죽는 일이 생긴다. // The statement is true for sugar but not for everything. Water is polar, with a slightly negative end and a slightly positive end. Sugar forms hydrogen bonds with water, and in hot water the faster particles pull it apart much more, so far more dissolves. With table salt, water molecules surround Na⁺ and Cl⁻ and pull them away, but the amount that dissolves is almost the same at 0 °C and 100 °C. Oxygen does the opposite. It is nonpolar and only weakly attracted to water, so in warm water its faster molecules escape. When a river reaches 30 °C in summer, it holds less oxygen just when the warm fish need more, so many can die at once.
A2,3,4 수영장(부피 5.0 × 10^5 L)의 pH가 낮아져 H⁺가 3.2 × 10^-5 mol/L가 되었어요. 이것을 6.3 × 10^-8 mol/L로 되돌리려고 해요. 완충 작용을 무시하고 필요한 NaOH의 몰과 질량을 구하고, 12.0 mol/L NaOH 용액이라면 몇 mL인지 구하세요. 이 용액을 다룰 때의 안전과, 계산한 양을 한꺼번에 붓지 않는 까닭도 쓰세요. (NaOH 40.0 g/mol) // The pH of a pool of 5.0 × 10^5 L has fallen, so H⁺ is 3.2 × 10^-5 mol/L. It must be brought back to 6.3 × 10^-8 mol/L. Ignoring buffering, find the moles and mass of NaOH needed, and the volume in mL of 12.0 mol/L NaOH. State the safety steps for this solution, and explain why it should not be poured in all at once. (NaOH 40.0 g/mol)
+ 약 16 mol을 구한다 // Finds about 16 mol
+ 약 640 g을 구한다 // Finds about 640 g
+ 약 1300 mL를 구한다 // Finds about 1300 mL
+ 보호구나 섞는 차례 같은 안전을 쓴다 // States safety steps such as protective gear or mixing order
+ 나누어 넣고 다시 재는 까닭을 쓴다 // Explains adding it in portions and measuring again
= 없애야 할 H⁺는 (3.2 × 10^-5 − 6.3 × 10^-8) × 5.0 × 10^5 ≈ 16 mol이다. H⁺ + OH⁻ → H₂O로 1 : 1이니 NaOH도 16 mol, 16 × 40.0 = 640 g이 필요하다. 12.0 mol/L 용액이라면 16 ÷ 12.0 = 1.33 L, 약 1300 mL이다. 진한 NaOH는 피부와 눈을 심하게 해치므로 보안경과 장갑을 갖추고, 물에 용액을 천천히 넣으며 섞는다. 묽힐 때 열이 많이 나기 때문이다. 한꺼번에 부으면 그 자리의 pH가 위험하게 높아진다. 실제 물에는 탄산수소 이온 같은 완충 물질이 있어 계산과 다르므로, 사람이 없을 때 조금씩 넣고 섞은 뒤 pH를 다시 재야 한다. // The H⁺ to remove is (3.2 × 10^-5 − 6.3 × 10^-8) × 5.0 × 10^5 ≈ 16 mol. In H⁺ + OH⁻ → H₂O the ratio is 1 : 1, so 16 mol of NaOH is needed, or 16 × 40.0 = 640 g. For a 12.0 mol/L solution that is 16 ÷ 12.0 = 1.33 L, about 1300 mL. Concentrated NaOH seriously harms skin and eyes, so wear goggles and gloves, and add the solution slowly to water while stirring, because diluting it releases a lot of heat. Pouring it in at one spot would make the pH there dangerously high. Real pool water also contains buffers such as hydrogen carbonate, so the calculation is not exact. Add a little at a time with no swimmers present, mix, and measure the pH again.
@sch3u-f
T2,3 온도 300 K에서 0.100 mol인 기체 세 가지의 부피와 압력을 쟀어요. PV 값을 구해 이상 기체 방정식의 예측과 견주고, 어떤 기체가 어떤 조건에서 가장 크게 벗어나는지, 그 까닭을 분자 운동론의 가정으로 설명하세요. // At 300 K, 0.100 mol samples of gases were measured. Calculate PV and compare it with the ideal gas prediction. Identify which gas departs most and under what conditions, and explain why using the assumptions of kinetic molecular theory.
~tab [기체~Gas] | [압력 (kPa)~Pressure (kPa)] | [부피 (L)~Volume (L)] ; He | 100 | 2.49 ; NH₃ | 100 | 2.46 ; NH₃ | 1000 | 0.221
+ 이상 값 nRT ≈ 249 kPa·L를 구한다 // Finds the ideal value, nRT ≈ 249 kPa·L
+ PV 249, 246, 221을 구한다 // Finds PV values of 249, 246 and 221
+ 압력이 높은 암모니아가 약 11% 벗어난다고 밝힌다 // Identifies ammonia at high pressure as about 11% off
+ 분자 사이의 끌림을 무시한 가정이 어긋난다고 설명한다 // Explains that the assumption of no attraction between molecules fails
= 이상 기체라면 PV = nRT = 0.100 × 8.314 × 300 = 249 kPa·L이다. 헬륨은 100 × 2.49 = 249로 꼭 맞는다. 암모니아는 100 kPa에서 246으로 1%쯤 작고, 1000 kPa에서 221로 약 11% 작다. 분자 운동론은 분자가 서로 끌지 않고 자신의 부피도 없다고 가정한다. 헬륨은 작고 무극성이라 이 가정에 가깝다. 암모니아는 극성이고 수소 결합을 하므로 서로 끌어당겨 부피가 예측보다 작아진다. 압력이 높으면 분자 사이가 가까워져 이 끌림이 더 커진다. 온도를 높이면 분자가 빨라져 끌림의 효과가 줄고 이상 기체에 가까워질 것이다. // For an ideal gas, PV = nRT = 0.100 × 8.314 × 300 = 249 kPa·L. Helium gives 100 × 2.49 = 249, a perfect match. Ammonia gives 246 at 100 kPa, about 1% low, and 221 at 1000 kPa, about 11% low. Kinetic molecular theory assumes that molecules do not attract one another and have no volume of their own. Helium, small and nonpolar, comes close to this. Ammonia is polar and forms hydrogen bonds, so its molecules pull together and the volume is smaller than predicted. At high pressure they are closer, so the attraction matters more. Heating the gas would make the molecules faster and bring it closer to ideal behaviour.
C4,5 "우리가 마시는 공기의 21%가 산소이니, 높은 산에서도 숨쉬기는 똑같다"는 등산객에게, 부분 압력으로 답하는 안내문을 쓰세요. 땅(101 kPa)과 정상(34 kPa)의 산소 부분 압력을 구하고, 지표면의 오존과 성층권의 오존이 산을 오르는 사람에게 주는 서로 다른 영향도 담으세요. // A hiker says, "Air is 21% oxygen everywhere, so breathing on a high mountain is the same." Write a notice that answers this using partial pressure. Calculate the partial pressure of oxygen at sea level (101 kPa) and at the summit (34 kPa). Include the different effects of ground-level and stratospheric ozone on a climber.
+ 땅에서 약 21 kPa을 구한다 // Finds about 21 kPa at sea level
+ 정상에서 약 7.1 kPa을 구한다 // Finds about 7.1 kPa at the summit
+ 비율은 같아도 분자의 수가 줄어 피에 덜 녹는다고 설명한다 // Explains that the fraction is the same but fewer molecules enter the blood
+ 지표면 오존은 해롭고 성층권 오존은 자외선을 막는다고 쓴다 // States that ground-level ozone harms while stratospheric ozone blocks UV
= 등산객 여러분, 21%라는 비율은 산꼭대기에서도 맞습니다. 하지만 몸은 비율이 아니라 압력을 느낍니다. 땅에서 산소의 부분 압력은 0.21 × 101 = 21 kPa이지만, 34 kPa인 정상에서는 0.21 × 34 = 7.1 kPa로 3분의 1뿐입니다. 한 번 숨 쉴 때 들어오는 산소 분자가 그만큼 적어 피에 덜 실립니다. 천천히 오르고, 머리가 아프면 내려오세요. 햇빛도 조심하세요. 성층권의 오존은 자외선을 막아 주는 방패이지만, 높은 곳에서는 걸러 줄 공기가 적어 자외선이 더 강합니다. 산 아래 도시의 지표면 오존은 폐를 자극하는 오염 물질이니, 스모그가 짙은 날에는 출발을 미루세요. // Hikers, the figure of 21% is correct even at the summit. But your body responds to pressure, not to percentage. At sea level the partial pressure of oxygen is 0.21 × 101 = 21 kPa. At the summit, where the air is at 34 kPa, it is 0.21 × 34 = 7.1 kPa, only one third as much. Each breath brings in that many fewer oxygen molecules, so less enters your blood. Climb slowly, and go down if you get a headache. Watch the sun as well. Ozone in the stratosphere is a shield against ultraviolet light, but there is less air above you at altitude, so the UV is stronger. Ground-level ozone in the city below is a pollutant that irritates the lungs, so delay your start on smoggy days.
A3,5 잠수부의 공기통(12.0 L)에 20 °C에서 공기가 2.00 × 10^4 kPa로 들어 있어요. 통 속 기체의 몰을 구하고, 깊이 20 m(300 kPa, 10 °C)에서 쓸 수 있는 부피와, 1분에 20 L를 숨 쉴 때 버틸 수 있는 시간을 구하세요. 산소의 부분 압력이 160 kPa을 넘으면 위험해요. 이 깊이에서 산소 21%인 공기가 안전한지도 판단하세요. // A diver's 12.0 L tank holds air at 2.00 × 10^4 kPa and 20 °C. Find the moles of gas. Then find the volume available at 20 m (300 kPa, 10 °C) and how long it lasts at 20 L per minute. Oxygen is dangerous above a partial pressure of 160 kPa. Judge whether air with 21% oxygen is safe at this depth.
+ 약 98.5 mol을 구한다 // Finds about 98.5 mol
+ 300 kPa에서 약 773 L를 구한다 // Finds about 773 L at 300 kPa
+ 약 38분을 구하고 남겨 둘 공기를 말한다 // Finds about 38 min and mentions keeping a reserve
+ 산소 63 kPa이 160 kPa보다 낮아 안전하다고 판단한다 // Judges that 63 kPa of oxygen is below 160 kPa and safe
= 공기의 양은 n = PV ÷ RT = 2.00 × 10^4 × 12.0 ÷ (8.314 × 293) = 98.5 mol이다. 깊이 20 m에서의 부피는 V = nRT ÷ P = 98.5 × 8.314 × 283 ÷ 300 = 773 L이다. 통 자체에 12 L가 남으니 쓸 수 있는 것은 약 760 L이다. 1분에 20 L를 쓰면 약 38분이지만, 올라올 때 멈추는 시간과 비상용으로 4분의 1쯤 남겨야 하므로 28분쯤으로 계획한다. 산소의 부분 압력은 0.21 × 300 = 63 kPa로 160 kPa보다 훨씬 낮아 안전하다. 더 깊이 내려가면 압력이 커져 같은 통으로 버티는 시간이 짧아지고, 질소도 피에 더 많이 녹는다. // The amount of air is n = PV ÷ RT = 2.00 × 10^4 × 12.0 ÷ (8.314 × 293) = 98.5 mol. At 20 m its volume is V = nRT ÷ P = 98.5 × 8.314 × 283 ÷ 300 = 773 L. About 12 L stays in the tank, so roughly 760 L can be used. At 20 L per minute this lasts about 38 minutes, but a diver should keep about a quarter for safety stops and emergencies, so I would plan for 28 minutes. The partial pressure of oxygen is 0.21 × 300 = 63 kPa, well below 160 kPa, so it is safe. Deeper down, the higher pressure would shorten the time and dissolve more nitrogen in the blood.
`);
