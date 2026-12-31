/* 개념 더 깊이와 수식 완전 풀이: SCH3U. 쓰는 형식은 js/prove.js 첫머리 */
(globalThis.PROVE = globalThis.PROVE || []).push(String.raw`
@sch3u-b
#1
? 주기율표의 원자량은 왜 소수인가요? :: 원자 하나의 질량수는 정수지만, 자연에는 무게가 조금씩 다른 동위 원소가 섞여 있어요. 주기율표의 값은 그 섞인 비율로 낸 평균이에요. 35.45인 염소 원자는 하나도 없지만, 많이 모아 평균 내면 35.45예요. // Why are atomic masses on the periodic table decimals? :: One atom has a whole mass number, but nature mixes isotopes of slightly different mass. The table shows the average for that mixture. No chlorine atom has mass 35.45, yet a large sample averages 35.45.
= 평균 원자량 = Σ(질량 × 존재 비율) // average atomic mass = Σ(mass × abundance) :: 평균 원자량 // Average atomic mass
" 많이 있는 동위 원소를 그만큼 더 크게 쳐 주는 평균이에요. // An average that counts common isotopes more.
% 100개 가운데 75.8개는 34.97 u, 24.2개는 36.97 u // out of 100: 75.8 at 34.97 u and 24.2 at 36.97 u :: 염소로 해 봐요. 비율 75.8%는 100개에 75.8개라는 뜻이에요. // Take chlorine. An abundance of 75.8% means 75.8 out of every 100.
% 전체 질량 = 75.8 × 34.97 + 24.2 × 36.97 // total mass = 75.8 × 34.97 + 24.2 × 36.97 :: 종류마다 개수 × 하나의 질량을 구해 더해요. // For each kind, multiply count by mass, then add.
% 평균 = {75.8 × 34.97 + 24.2 × 36.97|100} // average = {75.8 × 34.97 + 24.2 × 36.97|100} :: 평균은 전체 ÷ 개수예요. // Average is total ÷ count.
% = 0.758 × 34.97 + 0.242 × 36.97 :: 100으로 먼저 나눠 두면 비율이 소수로 바뀌어요. 그래서 '질량 × 비율'을 더하는 식이 돼요. // Dividing by 100 first turns percents into decimals, giving "mass × abundance" added up.
> 26.51 + 8.95 = 35.45 u. 34.97 쪽에 더 가까운 것은 가벼운 쪽이 많기 때문이에요. // 26.51 + 8.95 = 35.45 u. It is nearer 34.97 because the lighter isotope is more common.
* 답은 늘 가장 가벼운 것과 가장 무거운 것 사이에 있어야 해요. 벗어나면 계산이 틀린 거예요. // The answer must lie between the lightest and heaviest isotopes. If not, recheck.
! 두 질량을 그냥 더해 2로 나누면 안 돼요. 반반 섞였을 때만 맞아요. // Do not just add the two and halve. That works only for a 50:50 mix.
#2
? 오른쪽으로 갈수록 전자가 늘어나는데 왜 원자가 작아지나요? :: 같은 주기에서는 전자가 같은 껍질에 들어가요. 그 사이 양성자도 하나씩 늘어 핵이 더 세게 당기니 껍질이 안쪽으로 오그라들어요. 안쪽 전자의 가림막 수는 그대로라 당기는 힘이 고스란히 세져요. // Why do atoms shrink to the right when electrons are added? :: Across a period, electrons go into the same shell while protons also increase, so the nucleus pulls harder and the shell tightens. The shielding by inner electrons stays the same, so the extra pull is felt fully.
? 아래로 갈수록 왜 전자를 쉽게 잃나요? :: 껍질이 하나씩 더해져 바깥 전자가 핵에서 멀고, 안쪽 전자들이 핵의 +를 가려요. 멀고 가려지면 붙잡는 힘이 약해 이온화 에너지가 작아져요. 그래서 칼륨이 나트륨보다 물과 더 격렬하게 반응해요. // Why is it easier to lose electrons lower in a group? :: Each new shell puts the outer electron farther out, and inner electrons shield the nucleus. Farther and shielded means a weaker hold and lower ionization energy, so potassium reacts with water more violently than sodium.
? 네 가지 경향을 한 번에 외우는 방법은? :: '핵이 바깥 전자를 얼마나 세게 잡는가' 하나만 생각해요. 오른쪽 위로 갈수록 세게 잡아요. 그러면 반지름은 작고, 이온화 에너지, 전기 음성도, 전자 친화도는 커요. 플루오린이 전기 음성도 1등인 까닭이에요. // How can I remember all the trends at once? :: Think only of how tightly the nucleus holds the outer electrons. It is tightest toward the top right: small radius, high ionization energy, electronegativity and electron affinity. That is why fluorine is the most electronegative.
#3
? 이온 결합과 공유 결합은 딱 나뉘나요? :: 아니에요. 전자를 똑같이 나눠 갖는 것부터 완전히 넘기는 것까지 이어진 눈금이에요. 전기 음성도 차이는 그 눈금 위의 자리를 알려 줘요. 1.7은 편하게 나누려고 정한 선일 뿐이에요. // Is there a sharp line between ionic and covalent? :: No. It is a scale from equal sharing to full transfer. The electronegativity difference shows where a bond sits. The cutoff of 1.7 is only a convenient line.
= ΔEN = EN_큰 − EN_작은 // ΔEN = EN_large − EN_small :: 전기 음성도 차이 // Electronegativity difference
" 줄다리기에서 두 편의 힘 차이예요. 차이가 클수록 전자가 한쪽으로 끌려가요. // The strength gap in a tug-of-war. The bigger it is, the more the electrons are pulled to one side.
% H-H: 2.20 − 2.20 = 0 :: 같은 원자끼리는 비겨서 전자가 한가운데 있어요. 무극성 공유 결합이에요. // Equal atoms tie, so the electrons stay in the middle: nonpolar covalent.
% H-Cl: 3.16 − 2.20 = 0.96 :: 염소가 조금 세서 전자가 염소 쪽으로 치우쳐요. 염소는 δ−, 수소는 δ+인 극성 공유 결합이에요. // Chlorine is somewhat stronger, so electrons lean its way. Chlorine is δ−, hydrogen δ+: polar covalent.
% Na-Cl: 3.16 − 0.93 = 2.23 :: 차이가 아주 커서 전자가 사실상 넘어가요. Na⁺와 Cl⁻의 이온 결합이에요. // The gap is so large that the electron is effectively transferred: ionic, Na⁺ and Cl⁻.
> 0.5 아래는 무극성, 0.5~1.7은 극성, 1.7 위는 이온으로 봐요. 책마다 경계가 조금 달라요. // Below 0.5 is nonpolar, 0.5 to 1.7 polar, above 1.7 ionic. Books differ slightly on the limits.
! 늘 큰 값에서 작은 값을 빼요. 차이는 음수가 될 수 없어요. // Always subtract the smaller from the larger. The difference is never negative.
, EN ; EN_큰  EN_작은 ; δ− ; δ+ :: 전기 음성도, 그중 큰 값과 작은 값, 살짝 음성, 살짝 양성 // EN ; EN_large  EN_small ; δ− ; δ+ :: electronegativity, the larger and smaller value, slightly negative, slightly positive
, δ :: 조금 치우친 부분 전하 // a small partial charge
#4
? 왜 어떤 이름에는 로마 숫자가 붙나요? :: 철처럼 전하가 여러 가지인 금속은 이름만으로 어느 이온인지 알 수 없어요. 그래서 철(II), 철(III)처럼 전하를 적어요. 나트륨처럼 늘 +1인 금속에는 필요 없어요. // Why do some names carry Roman numerals? :: Metals such as iron can have more than one charge, so the name alone is unclear. Iron(II) and iron(III) state the charge. Sodium is always +1 and needs none.
= x + 3 × (−1) = 0 :: 모르는 금속의 전하 찾기 // Finding an unknown metal charge
" 화합물 전체는 전기를 띠지 않으니 전하를 모두 더하면 0이에요. // A compound has no overall charge, so all the charges add to 0.
% FeCl₃: Fe 1개, Cl 3개 // FeCl₃: 1 Fe, 3 Cl :: 화학식의 아래 숫자가 개수예요. // Subscripts give the counts.
% Cl → −1 :: 염소는 17족이라 전자 하나를 얻어 −1이에요. 아는 것부터 적어요. // Chlorine is in group 17 and gains one electron: −1. Write what you know first.
% x + 3 × (−1) = 0 :: 모르는 철의 전하를 x로 두고 모두 더해 0이라고 해요. // Let iron's charge be x and set the total to 0.
% x − 3 = 0 → x = +3 :: 양쪽에 3을 더해요. 그래서 염화 철(III)이에요. // Add 3 to both sides. The name is iron(III) chloride.
> 확인: +3 + (−1) + (−1) + (−1) = 0. // Check: +3 + (−1) + (−1) + (−1) = 0.
! 로마 숫자는 철의 개수가 아니라 전하예요. FeCl₃에서 우연히 염소의 수와 같을 뿐이고, Fe₂O₃도 철(III)이에요. // The numeral is the charge, not a count. In FeCl₃ it happens to match the chlorines; Fe₂O₃ is also iron(III).
, x :: 모르는 전하 // the unknown charge
#5
? 분자 화합물에는 왜 일, 이, 삼 같은 수를 붙이나요? :: 비금속끼리는 여러 비율로 결합할 수 있어요. CO와 CO₂, NO₂와 N₂O₄처럼요. 전하로 비율을 정할 수 없으니 이름에 개수를 직접 적어요. 이온 화합물은 전하가 비율을 정해 주니 필요 없어요. // Why do molecular compounds use mono-, di-, tri-? :: Nonmetals can combine in several ratios, such as CO and CO₂ or NO₂ and N₂O₄. Charge cannot fix the ratio, so the name states the numbers. In ionic compounds charge fixes it, so no prefixes are needed.
? 어떤 동위 원소가 방사성인가요? :: 핵 속의 양성자끼리는 서로 밀어요. 중성자가 접착제처럼 붙잡는데, 그 비율이 알맞지 않으면 불안정해서 입자나 에너지를 내보내며 안정한 쪽으로 바뀌어요. 탄소-14는 중성자가 많아서 하나가 양성자로 바뀌며 질소-14가 돼요. // Which isotopes are radioactive? :: Protons in a nucleus repel, and neutrons act as glue. If the ratio is off, the nucleus is unstable and gives off particles or energy until it settles. Carbon-14 has too many neutrons, so one turns into a proton, making nitrogen-14.
? 방사선은 늘 위험하기만 한가요? :: 세포의 DNA를 다치게 할 수 있어 양을 줄여야 해요. 하지만 그 성질로 암세포를 없애고(코발트-60), 몸속을 찍고(테크네튬-99m), 연기를 알아채고(아메리슘-241), 유물의 나이도 재요. 얼마나, 얼마 동안, 어디에 쬐는지가 중요해요. // Is radiation only dangerous? :: It can damage DNA, so exposure should be kept low. The same property kills cancer cells (cobalt-60), images the body (technetium-99m), detects smoke (americium-241) and dates artifacts. How much, how long and where are what matter.

@sch3u-c
#1
? 반응의 종류를 어떻게 빨리 알아보나요? :: 반응물의 모양을 봐요. 둘이 하나로 = 합성, 하나가 여럿으로 = 분해, 원소 + 화합물 = 단일 치환, 화합물 + 화합물 = 이중 치환, 탄소·수소 물질 + O₂ = 연소예요. // How do I spot the reaction type quickly? :: Look at the reactants. Two into one: synthesis. One into several: decomposition. Element + compound: single displacement. Compound + compound: double displacement. A carbon-hydrogen fuel + O₂: combustion.
? 이중 치환은 언제 정말로 일어나나요? :: 이온들이 짝을 바꿔도 모두 물에 녹아 있으면 달라진 것이 없어요. 앙금, 기체, 물 가운데 하나가 생겨 이온이 용액에서 빠져나가야 반응이 일어난 거예요. // When does double displacement really happen? :: If all the ions stay dissolved after swapping partners, nothing has changed. A reaction happens only when a precipitate, gas or water forms and takes ions out of solution.
? 계수는 바꾸고 아래 숫자는 왜 안 바꾸나요? :: 앞의 계수는 분자의 개수, 아래 숫자는 분자가 무엇인지를 나타내요. H₂O를 H₂O₂로 바꾸면 물이 과산화 수소가 돼 버려요. 물질은 그대로 두고 개수만 맞춰야 해요. // Why change coefficients but not subscripts? :: Coefficients count molecules; subscripts say what the molecule is. Changing H₂O to H₂O₂ turns water into hydrogen peroxide. Keep the substances and change only how many.
#2
? 활동도 서열은 무엇을 줄 세운 건가요? :: 전자를 얼마나 쉽게 내주는지예요. 위에 있는 금속은 전자를 쉽게 주고 이온이 되려 해요. 그래서 아래 금속의 이온을 만나면 전자를 건네고 자기가 용액으로 들어가요. // What does the activity series rank? :: How easily metals give up electrons. A higher metal gives them away readily and becomes an ion, so when it meets ions of a lower metal it hands over electrons and dissolves.
= Zn + Cu²⁺ → Zn²⁺ + Cu :: 단일 치환의 전자 이동 // Electron transfer in single displacement
" 겉으로는 자리를 바꾼 것처럼 보이지만 실제로는 전자 두 개가 옮겨 갔어요. // It looks like a swap of places, but really two electrons moved.
% Zn + CuSO₄ → ZnSO₄ + Cu :: 아연 조각을 황산 구리 용액에 넣으면 구리가 붙고 파란색이 옅어져요. // Put zinc in copper(II) sulfate: copper coats it and the blue fades.
% Zn + Cu²⁺ + SO₄²⁻ → Zn²⁺ + SO₄²⁻ + Cu :: 물에 녹은 것은 이온으로 떨어져 있으니 풀어 적어요. // Dissolved salts are separate ions, so write them apart.
% Zn + Cu²⁺ → Zn²⁺ + Cu :: 양쪽에 똑같이 있는 SO₄²⁻(구경꾼 이온)를 지워요. // Remove SO₄²⁻, unchanged on both sides (a spectator ion).
% Zn → Zn²⁺ + 2e⁻ :: 아연은 전자 2개를 잃었어요. // Zinc lost 2 electrons.
% Cu²⁺ + 2e⁻ → Cu :: 구리 이온은 그 2개를 얻었어요. 두 줄을 더하면 전자가 지워지고 위의 식이 돼요. // Copper ions gained those 2. Add the two lines: electrons cancel and the equation above returns.
> 전하 확인: 왼쪽 0 + 2 = 2, 오른쪽 2 + 0 = 2. // Charge check: left 0 + 2 = 2, right 2 + 0 = 2.
! 거꾸로 구리를 황산 아연에 넣으면 아무 일도 없어요. 구리가 서열에서 아래라 아연 이온에게 전자를 줄 수 없어요. // Copper in zinc sulfate does nothing. Copper is lower in the series and cannot give electrons to zinc ions.
#3
? 불완전 연소는 왜 위험한가요? :: 산소가 모자라면 탄소가 산소를 하나만 붙잡아 CO가 돼요. CO는 냄새도 색도 없는데 피 속 헤모글로빈에 산소보다 200배쯤 잘 붙어, 산소가 실려 갈 자리를 빼앗아요. // Why is incomplete combustion dangerous? :: With too little oxygen, carbon grabs only one oxygen and forms CO. It has no smell or colour, yet binds to hemoglobin about 200 times more strongly than oxygen, taking its place.
= CH₄ + 2O₂ → CO₂ + 2H₂O :: 완전 연소의 계수 맞추기 // Balancing complete combustion
" 탄소, 수소, 산소 차례로 맞추면 헤매지 않아요. // Go in order: carbon, hydrogen, then oxygen.
% CH₄ + O₂ → CO₂ + H₂O :: 완전 연소면 생성물은 늘 CO₂와 H₂O예요. 먼저 뼈대를 적어요. // Complete combustion always gives CO₂ and H₂O. Write the skeleton first.
% C: 1 = 1 :: 탄소는 양쪽에 1개씩이라 됐어요. // Carbon: 1 on each side, done.
% H: 4 = 2 × 2 → 2H₂O :: 왼쪽 수소가 4개인데 물 하나에 2개이니 물이 2개 필요해요. // There are 4 H on the left and each water holds 2, so we need 2 waters.
% O: 2 + 2 = 4 → 2O₂ :: 오른쪽 산소는 CO₂에 2개, 물 둘에 2개로 4개예요. 산소 분자 하나에 2개이니 2개가 필요해요. O₂는 혼자 있어 다른 것을 흔들지 않으니 마지막에 맞춰요. // The right has 2 O in CO₂ and 2 in the waters: 4. Each O₂ has 2, so we need 2. O₂ stands alone and disturbs nothing, so do it last.
> C 1 = 1, H 4 = 4, O 4 = 4. 질량으로도 16 + 64 = 44 + 36 = 80 g. // C 1 = 1, H 4 = 4, O 4 = 4. By mass: 16 + 64 = 44 + 36 = 80 g.
* 산소가 모자라면 2CH₄ + 3O₂ → 2CO + 4H₂O예요. CH₄ 1개에 드는 O₂가 2개에서 1.5개로 줄었어요. // Short of oxygen: 2CH₄ + 3O₂ → 2CO + 4H₂O. Each CH₄ gets 1.5 O₂ instead of 2.
#4
? 금속 산화물과 비금속 산화물은 왜 반대로 행동하나요? :: 금속 산화물 속의 O²⁻는 물에서 H⁺를 빼앗아 OH⁻를 만들어 염기성이 돼요. 비금속 산화물은 물과 붙어 H⁺를 잘 내놓는 산이 돼요. // Why do metal and nonmetal oxides behave oppositely? :: O²⁻ in a metal oxide takes H⁺ from water and leaves OH⁻, making it basic. Nonmetal oxides join with water into acids that readily give up H⁺.
= SO₃ + H₂O → H₂SO₄ :: 산성비가 생기는 길 // How acid rain forms
" 석탄 속의 황이 공기와 물을 차례로 만나 황산이 돼요. // Sulfur in coal meets air and then water, ending as sulfuric acid.
% S + O₂ → SO₂ :: 석탄에 든 황이 타요. S 1개, O 2개로 맞아요. // Sulfur in coal burns: 1 S and 2 O on each side.
% 2SO₂ + O₂ → 2SO₃ :: 공기에서 천천히 산소를 하나 더 붙여요. O를 세면 4 + 2 = 6 = 2 × 3이에요. // In the air it slowly gains another oxygen. O count: 4 + 2 = 6 = 2 × 3.
% SO₃ + H₂O → H₂SO₄ :: 구름의 물과 만나 황산이 돼요. H 2, S 1, O 4로 맞아요. // It meets cloud water and becomes sulfuric acid: 2 H, 1 S, 4 O.
% CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂ :: 이 비가 대리석을 녹여요. 호수에 석회석 가루를 뿌려 산을 없애는 것도 같은 반응이에요. // This rain eats marble. Spreading limestone in a lake to neutralize acid uses the same reaction.
> 황 32 g이 다 바뀌면 황산 98 g이 생겨요. 가벼운 황에 산소 4개와 수소 2개가 붙었으니까요. // 32 g of sulfur ends as 98 g of sulfuric acid, since four oxygens and two hydrogens join it.
! 보통 비도 CO₂가 녹아 pH 5.6쯤이에요. 이보다 낮아야 산성비라고 해요. // Ordinary rain is about pH 5.6 from dissolved CO₂. Only lower values count as acid rain.

@sch3u-d
#1
? 몰은 왜 필요한가요? :: 반응은 원자 개수로 일어나는데 원자는 셀 수 없이 작아요. 저울로 잴 수 있는 것은 질량뿐이에요. 은행이 동전을 세지 않고 무게로 세듯, 몰은 질량과 개수를 이어 주는 다리예요. // Why do we need the mole? :: Reactions happen by numbers of atoms, but atoms are too small to count, and we can only weigh. Just as a bank counts coins by weight, the mole links mass and number.
= n = {m|M} :: 질량에서 몰로 // From mass to moles
" 전체 질량이 1몰 묶음의 질량으로 몇 묶음인지 세요. // Count how many one-mole bundles are in the mass.
% 1 mol → M g :: 물의 몰 질량은 18.0 g/mol이에요. 물 한 묶음(1몰)이 18.0 g이라는 뜻이에요. // Water's molar mass is 18.0 g/mol: one bundle (1 mol) weighs 18.0 g.
% n mol → n × M g :: 묶음이 n개면 질량은 n배예요. 달걀 한 판이 1.8 kg이면 3판은 5.4 kg인 것과 같아요. // n bundles weigh n times as much, as 3 cartons at 1.8 kg weigh 5.4 kg.
% m = nM :: 그 전체 질량이 m이에요. // That total is m.
% n = {m|M} :: 양쪽을 M으로 나눠요. // Divide both sides by M.
> 물 36.0 g: 36.0 ÷ 18.0 = 2.00 mol. // Water, 36.0 g: 36.0 ÷ 18.0 = 2.00 mol.
. g ÷ (g/mol) = g × (mol/g) = mol // g ÷ (g/mol) = g × (mol/g) = mol
= N = n × 6.02 × 10^23 :: 몰에서 개수로 // From moles to number of particles
" 한 묶음에 든 개수를 묶음 수에 곱해요. // Multiply bundles by the number in each.
% 1 mol = 6.02 × 10^23 :: 탄소-12 원자 6.02 × 10²³개가 거의 정확히 12 g이에요. 그래서 원자량의 숫자에 g만 붙이면 1몰의 질량이 되도록 이 수를 골랐어요. // 6.02 × 10²³ carbon-12 atoms weigh almost exactly 12 g. The number was chosen so that atomic mass in grams is the mass of one mole.
% N = n × 6.02 × 10^23 :: 2판이면 달걀이 2 × 30개인 것처럼 곱해요. // Multiply, as 2 dozen is 2 × 12.
> 물 2.00 mol은 분자 1.20 × 10²⁴개예요. 원자로는 분자마다 3개이니 3.61 × 10²⁴개예요. // 2.00 mol of water is 1.20 × 10²⁴ molecules. With 3 atoms each, that is 3.61 × 10²⁴ atoms.
! 무엇을 세는지 꼭 확인해요. 분자를 묻는지 원자를 묻는지에 따라 답이 달라요. // Check what is being counted: molecules or atoms give different answers.
, nM  n × M :: 몰 수 × 몰 질량 = 질량 // moles × molar mass = mass
#2
? 실험식과 분자식은 어떻게 다른가요? :: 실험식은 원자 수의 가장 간단한 비, 분자식은 실제 개수예요. 포도당 C₆H₁₂O₆의 실험식은 CH₂O예요. 성분을 분석하면 비율만 나오니 먼저 실험식을 얻고, 몰 질량을 알아야 분자식을 알 수 있어요. // How do empirical and molecular formulas differ? :: The empirical formula is the simplest ratio; the molecular formula is the actual count. Glucose C₆H₁₂O₆ has empirical formula CH₂O. Analysis gives only the ratio, so you also need the molar mass.
= % = {원소의 질량|전체 질량} × 100% // % = {mass of element|total mass} × 100% :: 조성 백분율 // Percentage composition
" 전체를 100으로 봤을 때 그 원소가 차지하는 몫이에요. // The element's share when the whole is 100.
% H₂O: 2 × 1.01 + 16.00 = 18.02 :: 물 1몰의 질량을 원소별로 적어요. // Write the mass of 1 mol of water by element.
% H: {2.02|18.02} × 100% = 11.2% :: 수소의 몫을 전체로 나누고 100을 곱해요. // Divide hydrogen's part by the whole, times 100.
% O: {16.00|18.02} × 100% = 88.8% :: 산소도 똑같이 해요. // Same for oxygen.
> 11.2 + 88.8 = 100. 다 더해 100이 되는지 늘 확인해요. // 11.2 + 88.8 = 100. Always check that they add to 100.
= 분자식 = 실험식 × {M_분자|M_실험식} // molecular formula = empirical formula × {M_molecular|M_empirical} :: 실험식에서 분자식까지 // From percentages to the molecular formula
" 퍼센트 → 그램 → 몰 → 정수비 → 몇 배, 다섯 걸음이에요. // Percent, grams, moles, whole-number ratio, multiple: five steps.
% 40.0% C, 6.7% H, 53.3% O → 100 g: 40.0 g, 6.7 g, 53.3 g :: 100 g이 있다고 치면 퍼센트가 그대로 그램이 돼요. 비율은 양과 상관없으니 편한 양을 골라도 돼요. // Pretend you have 100 g and percent becomes grams. A ratio does not depend on the amount, so pick an easy one.
% {40.0|12.0} = 3.33, {6.7|1.01} = 6.6, {53.3|16.0} = 3.33 :: 화학식은 개수의 비라서 질량을 몰로 바꿔야 해요. 원자마다 무게가 달라 질량비를 그대로 쓰면 틀려요. // A formula is a ratio of numbers, so convert mass to moles. Atoms differ in weight, so mass ratios would mislead.
% 3.33 : 6.6 : 3.33 = 1 : 2 : 1 :: 가장 작은 값 3.33으로 모두 나눠요. 실험식은 CH₂O예요. // Divide by the smallest, 3.33. The empirical formula is CH₂O.
% {180|30.0} = 6 :: 실험식의 질량은 12 + 2 + 16 = 30이고, 따로 잰 몰 질량이 180이면 실험식이 6번 들어 있어요. // The empirical mass is 12 + 2 + 16 = 30. If the measured molar mass is 180, six units fit.
% CH₂O × 6 = C₆H₁₂O₆ :: 아래 숫자마다 6을 곱해요. // Multiply every subscript by 6.
! 비가 1 : 1.5면 반올림하지 말고 모두 2배 해서 2 : 3으로 만들어요. 1.33이면 3배예요. // For 1 : 1.5 do not round; double to 2 : 3. For 1.33, multiply by 3.
, M_분자  M_실험식 :: 분자의 몰 질량, 실험식의 몰 질량 // M_molecular  M_empirical :: molar mass of the molecule, molar mass of the empirical unit
#3
? 왜 그램끼리 바로 비교하면 안 되나요? :: 화학 반응식의 계수는 개수의 비예요. 볼트 1개와 너트 2개를 맞출 때 무게가 아니라 개수를 세는 것과 같아요. 그램은 몰로 바꿔 개수를 맞추고 다시 그램으로 돌아와야 해요. // Why not compare grams directly? :: Coefficients are ratios of numbers. Matching 1 bolt with 2 nuts means counting, not weighing. Convert grams to moles, match the numbers, then return to grams.
= m_B = {m_A|M_A} × {b|a} × M_B :: 화학량론 한 줄 식 // Stoichiometry in one line
" A의 질량에서 B의 질량까지 세 걸음을 이은 식이에요. aA가 bB와 짝이에요. // Three steps joined, from the mass of A to the mass of B, where aA pairs with bB.
% n_A = {m_A|M_A} :: 걸음 1: 아는 질량을 몰로 바꿔요. // Step 1: change the known mass to moles.
% {n_B|n_A} = {b|a} → n_B = n_A × {b|a} :: 걸음 2: 몰의 비는 계수의 비와 같아요. A가 a개 반응할 때 B는 b개라서 아무리 많아도 비가 같아요. // Step 2: moles follow the coefficients. Every a of A goes with b of B, however many there are.
% m_B = n_B × M_B :: 걸음 3: 구한 몰을 다시 질량으로 바꿔요. // Step 3: change back to mass.
% m_B = {m_A|M_A} × {b|a} × M_B :: 셋을 이어 붙여요. // Join the three.
> 2H₂ + O₂ → 2H₂O에서 H₂ 4.04 g: 4.04 ÷ 2.02 = 2.00 mol → 물 2.00 mol → 36.0 g이에요. // In 2H₂ + O₂ → 2H₂O with 4.04 g of H₂: 4.04 ÷ 2.02 = 2.00 mol, so 2.00 mol of water, 36.0 g.
. g ÷ (g/mol) × (mol/mol) × (g/mol) = g // g ÷ (g/mol) × (mol/mol) × (g/mol) = g
! 반응물이 둘 다 주어지면 저마다 만들 수 있는 양을 구해 작은 쪽을 골라요. 먼저 떨어지는 것이 한계 반응물이에요. // If both reactants are given, find what each could make and take the smaller. The one that runs out is the limiting reactant.
, m_A  m_B ; n_A  n_B ; M_A  M_B ; b/a ; b  aA  bB :: 두 물질의 질량, 몰 수, 몰 질량, 계수의 비, 계수와 그것이 붙은 물질 // masses of the two substances, moles, molar masses, ratio of coefficients, coefficient and substances with coefficients
#4
? 수득률은 왜 100%가 안 되나요? :: 반응이 끝까지 안 가거나, 다른 반응이 끼어들거나, 거르고 옮기다가 흘려요. 100%를 넘는다면 덜 말라 물이 섞였거나 불순물이 있다는 신호예요. // Why is yield below 100%? :: The reaction may not finish, side reactions happen, and product is lost in filtering and transfer. Above 100% signals leftover water or impurities.
= 수득률 = {실제|이론} × 100% // percentage yield = {actual|theoretical} × 100% :: 수득률 // Percentage yield
" 계산으로 나올 수 있는 최대량 가운데 실제로 얻은 몫이에요. // The share you actually got of the calculated maximum.
% 이론 수득량 = 화학량론으로 구한 최대 질량 // theoretical yield = maximum mass from stoichiometry :: 한계 반응물이 모두 바뀌었다고 치고 계산해요. // Assume all of the limiting reactant is converted.
% {실제|이론} // {actual|theoretical} :: 실제로 잰 질량을 그 최대로 나누면 몫이 나와요. // Divide the measured mass by that maximum.
% × 100% :: 1을 100으로 보는 퍼센트로 바꿔요. // Express it out of 100.
% 실제 = 이론 × {수득률|100%} // actual = theoretical × {yield|100%} :: 거꾸로 실제 양을 물으면 이렇게 옮겨요. // Rearranged when the actual amount is asked.
> 이론 36.0 g, 실제 30.6 g: 30.6 ÷ 36.0 × 100% = 85.0%. // Theoretical 36.0 g, actual 30.6 g: 30.6 ÷ 36.0 × 100% = 85.0%.
* 단계가 여럿이면 곱해요. 80%씩 세 단계면 0.8³ = 51%만 남아요. 그래서 공장은 단계를 줄이려 해요. // For several steps, multiply. Three steps at 80% leave 0.8³ = 51%, so factories try to use fewer steps.
#5
? 어디서 온 물이든 성분비가 같은가요? :: 네. 바닷물에서 얻든 불에서 얻든 순수한 물은 늘 산소와 수소가 약 8 : 1의 질량비예요. 분자 하나의 모양이 정해져 있기 때문이에요. 혼합물은 섞는 대로 비가 달라져요. // Is water always the same in composition? :: Yes. From the sea or from a flame, pure water is always about 8 : 1 oxygen to hydrogen by mass, because each molecule is built the same way. Mixtures can have any ratio.
= {m_O|m_H} = {16.00|2.02} = 7.92 :: 일정 성분비 법칙 // Law of definite proportions
" 분자가 몇 개든 질량비가 같다는 것을 개수로 증명해요. // Counting shows that the mass ratio is the same however many molecules there are.
% 물 분자 1개: H 2개, O 1개 // 1 water molecule: 2 H and 1 O :: 분자의 구성은 늘 같아요. // Every molecule is built alike.
% 물 분자 x개: H 2x개, O x개 // x molecules: 2x H and x O :: 분자가 x개면 원자도 모두 x배예요. // With x molecules, every atom count is multiplied by x.
% m_H = 2x × 1.01, m_O = x × 16.00 :: 개수에 하나의 질량(u)을 곱해요. // Multiply counts by mass per atom (u).
% {m_O|m_H} = {16.00x|2.02x} = 7.92 :: 나누면 x가 지워져요. 양이 얼마든 비가 같다는 증명이에요. // Divide and x cancels: the ratio is the same for any amount.
> 물 9.0 g이면 산소 8.0 g, 수소 1.0 g이에요. // 9.0 g of water holds 8.0 g of oxygen and 1.0 g of hydrogen.
! CO와 CO₂처럼 다른 화합물이면 비도 달라요. 같은 탄소에 붙는 산소의 비가 1 : 2로 간단한 정수비인 것이 배수 비례 법칙이에요. // Different compounds such as CO and CO₂ differ. For the same carbon their oxygen is in a 1 : 2 ratio, the law of multiple proportions.
, m_O  m_H ; x ; 2x  2.02x  16.00x :: 산소와 수소의 질량, 분자의 개수, 그 배수 // masses of oxygen and hydrogen, number of molecules, and multiples

@sch3u-e
#1
? 물은 소금을 어떻게 떼어 내나요? :: 물 분자는 산소 쪽이 살짝 −, 수소 쪽이 살짝 +예요. 산소 쪽은 Na⁺를, 수소 쪽은 Cl⁻를 여럿이 둘러싸 당겨요. 결정이 붙잡는 힘보다 물의 끌림이 크면 하나씩 떨어져 나와요. // How does water pull salt apart? :: The oxygen side of water is slightly −, the hydrogen side slightly +. Oxygens crowd around Na⁺ and hydrogens around Cl⁻. If their pull beats the crystal's hold, ions leave one by one.
? '비슷한 것끼리 녹인다'는 왜 맞나요? :: 물 분자끼리는 서로 세게 당겨요. 기름처럼 극성이 없는 것은 그 사이에 끼어들 만큼 물을 당기지 못해 밀려나요. 기름끼리는 약하게 붙어 있어 비슷한 기름은 쉽게 섞여요. // Why does "like dissolves like" work? :: Water molecules pull strongly on each other. Nonpolar oil cannot attract water enough to get between them, so it is squeezed out. Oils hold each other weakly, so similar oils mix easily.
? 설탕물은 왜 전기가 안 통하나요? :: 설탕은 분자째로 흩어져 전하를 띤 것이 없어요. 소금은 이온으로 흩어져 전하를 나를 수 있어요. 녹았는지가 아니라 이온이 있는지가 중요해요. // Why doesn't sugar water conduct? :: Sugar spreads as whole, uncharged molecules. Salt spreads as ions that carry charge. What matters is ions, not merely dissolving.
#2
? 농도를 나타내는 방법이 왜 여러 가지인가요? :: 쓰는 곳이 달라서예요. 반응을 계산할 때는 개수가 필요해 mol/L, 식초병처럼 물건에는 %, 호수의 납처럼 아주 적은 것은 ppm이 편해요. // Why are there several ways to state concentration? :: Uses differ. For reactions you need numbers, so mol/L; for labels such as vinegar, percent; for traces such as lead in a lake, ppm.
= C = {n|V} :: 몰 농도 // Molar concentration
" 용액 1 L에 용질이 몇 몰 들었는지예요. // How many moles of solute are in each litre of solution.
% V L에 n mol // n mol in V L :: 고르게 섞여 있으니 어디를 떠도 진하기가 같아요. // It is evenly mixed, so any sample is equally strong.
% 1 L에 {n|V} mol // {n|V} mol in 1 L :: 전체를 리터 수로 나누면 1 L의 몫이에요. // Divide by the litres to get the share of one litre.
% C = {n|V} :: 이 몫에 농도 C라는 이름을 붙였어요. // We call this share C.
% n = CV :: V를 곱하면 들어 있는 양이에요. 적정과 반응 계산에서 가장 많이 써요. // Multiply by V for the amount inside, the form used most in titration.
% C = {m|MV} :: n = m ÷ M을 넣으면 질량에서 바로 구해요. // Put in n = m ÷ M to go straight from mass.
> NaCl 5.85 g을 녹여 0.500 L로: 5.85 ÷ 58.5 = 0.100 mol, 0.100 ÷ 0.500 = 0.200 mol/L. // 5.85 g of NaCl made up to 0.500 L: 5.85 ÷ 58.5 = 0.100 mol, and 0.100 ÷ 0.500 = 0.200 mol/L.
! V는 넣은 물의 부피가 아니라 다 만든 용액의 부피예요. mL는 1000으로 나눠요. // V is the volume of finished solution, not of added water. Divide mL by 1000.
, CV  MV  V :: 농도 × 부피, 몰 질량 × 부피, 부피 // concentration × volume, molar mass × volume, volume
= ppm = {용질의 mg|용액의 L} // ppm = {mg of solute|L of solution} :: 묽은 용액의 ppm // ppm in dilute solutions
" 백만 개 가운데 몇 개인지를, 물에서는 1 L에 몇 mg인지로 잴 수 있어요. // Parts per million can be read, in water, as mg in each litre.
% ppm = {용질의 질량|용액의 질량} × 10^6 // ppm = {mass of solute|mass of solution} × 10^6 :: 뜻 그대로예요. 백만을 곱해요. // The definition: multiply by a million.
% 묽은 용액 1 L ≈ 1 kg = 10^6 mg // 1 L of dilute solution ≈ 1 kg = 10^6 mg :: 물의 밀도가 1 kg/L이고 용질은 아주 적으니까요. 1 kg = 1000 g = 1 000 000 mg예요. // Water is 1 kg/L and there is very little solute. 1 kg = 1000 g = 1 000 000 mg.
% {1 mg|10^6 mg} × 10^6 = 1 ppm :: 1 L에 1 mg이면 백만분의 1이니 딱 1 ppm이에요. // 1 mg in 1 L is one part in a million: exactly 1 ppm.
> 물 2.0 L에 납 0.010 mg이면 0.005 ppm이에요. 캐나다 먹는 물의 기준이 이 값이에요. // 0.010 mg of lead in 2.0 L is 0.005 ppm, the Canadian drinking water limit.
#3
? 묽히면 무엇이 그대로이고 무엇이 변하나요? :: 주스에 물을 부어도 주스 알갱이의 수는 그대로예요. 넓게 흩어질 뿐이라 농도만 줄어요. '그대로인 것'을 찾으면 식이 저절로 나와요. // What stays and what changes on dilution? :: Adding water to juice does not change the amount of juice, only spreads it out, so only concentration falls. Find what stays the same and the equation writes itself.
= C₁V₁ = C₂V₂ :: 묽히기 // Dilution
" 물을 붓기 전과 뒤에 용질의 몰 수가 같아요. // Moles of solute are equal before and after adding water.
% n₁ = C₁V₁ :: 붓기 전 용질의 양: 농도 × 부피예요. // Solute before: concentration × volume.
% n₂ = C₂V₂ :: 부은 뒤 용질의 양이에요. // Solute after.
% n₁ = n₂ :: 물만 넣었으니 용질은 늘지도 줄지도 않아요. 이것이 증명의 핵심이에요. // Only water was added, so solute is neither gained nor lost. This is the heart of the proof.
% C₁V₁ = C₂V₂ :: 두 식을 이어요. // Join them.
% V₁ = {C₂V₂|C₁} :: 진한 용액을 얼마나 떠야 하는지 물으면 C₁로 나눠요. // To find how much stock to take, divide by C₁.
> 12.0 mol/L로 0.600 mol/L 용액 500 mL: 0.600 × 500 ÷ 12.0 = 25.0 mL를 뜨고 물을 넣어 500 mL로 채워요. // To make 500 mL of 0.600 mol/L from 12.0 mol/L: take 0.600 × 500 ÷ 12.0 = 25.0 mL and fill to 500 mL.
. 양쪽에 부피가 하나씩 있으니 mL끼리, L끼리 단위만 같으면 돼요. // Volume appears once on each side, so mL with mL or L with L both work.
! 넣을 물은 500 − 25 = 475 mL예요. 진한 산은 꼭 물에 산을 천천히 부어요. // The water to add is 500 − 25 = 475 mL. With acids, always add acid slowly to water.
, n₁  n₂ :: 붓기 전과 뒤의 용질 몰 수 // moles of solute before and after
#4
? 알짜 이온 반응식은 왜 쓰나요? :: 물속에서 정말로 바뀐 것만 남기기 위해서예요. 염산과 수산화 나트륨이든, 질산과 수산화 칼륨이든 알짜로는 모두 H⁺ + OH⁻ → H₂O 하나예요. 서로 달라 보이던 반응이 같은 일임을 알 수 있어요. // Why write net ionic equations? :: To keep only what really changed. Hydrochloric acid with sodium hydroxide and nitric acid with potassium hydroxide are both H⁺ + OH⁻ → H₂O. Reactions that looked different turn out to be the same.
= H⁺ + OH⁻ → H₂O :: 중화의 알짜 이온 반응식 // Net ionic equation for neutralization
" 구경만 한 이온을 지우면 산과 염기가 만나는 일의 핵심이 남아요. // Remove the ions that only watched, and the core of neutralization is left.
% HCl + NaOH → NaCl + H₂O :: 전체 반응식이에요. // The full equation.
% H⁺ + Cl⁻ + Na⁺ + OH⁻ → Na⁺ + Cl⁻ + H₂O :: 센 산, 센 염기, 녹는 염은 물속에서 이온이에요. 물은 거의 분자라 풀지 않아요. // Strong acids, strong bases and soluble salts are ions in water. Water stays as molecules.
% H⁺ + OH⁻ → H₂O :: 양쪽에 똑같이 있는 Na⁺와 Cl⁻를 지워요. // Cross out Na⁺ and Cl⁻, unchanged on both sides.
= C_AV_A × b = C_BV_B × a :: 적정 // Titration
" 딱 중화되면 산과 염기의 몰 수가 반응식의 비 a : b와 같아요. // At exact neutralization, moles of acid and base match the ratio a : b.
% n_A = C_AV_A, n_B = C_BV_B :: 저마다 농도 × 부피로 몰을 구해요. // Moles of each are concentration × volume.
% {n_A|n_B} = {a|b} :: 계수의 비예요. H₂SO₄ + 2NaOH면 a = 1, b = 2예요. // The coefficient ratio. For H₂SO₄ + 2NaOH, a = 1 and b = 2.
% n_A × b = n_B × a :: 대각선으로 곱해 분수를 없애요. // Cross-multiply to clear the fractions.
% C_AV_A × b = C_BV_B × a :: n 자리에 넣어요. // Substitute for the n's.
> 0.100 mol/L NaOH 25.0 mL가 HCl 20.0 mL를 중화하면(1 : 1) C = 0.100 × 25.0 ÷ 20.0 = 0.125 mol/L예요. // 25.0 mL of 0.100 mol/L NaOH neutralizes 20.0 mL of HCl (1 : 1): C = 0.100 × 25.0 ÷ 20.0 = 0.125 mol/L.
! 황산처럼 H⁺를 둘 내는 산은 1 : 2예요. 비를 빼먹으면 답이 2배 틀려요. // Acids that give two H⁺, such as sulfuric, are 1 : 2. Forget it and you are off by a factor of 2.
, C_A  C_B ; V_A  V_B ; C_AV_A  C_BV_B  n_A  n_B ; b :: 산과 염기의 농도, 부피, 몰 수, 염기의 계수 // concentrations of acid and base, volumes, moles, coefficient of the base
#5
? 온도가 오르면 고체는 잘 녹고 기체는 왜 빠져나가나요? :: 고체는 대부분 결정에서 떼어 낼 에너지가 필요해 따뜻할수록 잘 녹아요. 기체는 이미 떨어져 있고 물에 약하게 붙들려 있어, 따뜻해져 빨라지면 물 밖으로 달아나요. // Why do solids dissolve better when warm, but gases escape? :: Most solids need energy to leave the crystal, so warmth helps. Gas molecules are already separate and only weakly held, so when they speed up they escape.
= S = kP :: 헨리 법칙 // Henry's law
" 물 위의 기체 압력이 2배면 녹는 양도 2배예요. // Double the gas pressure above the water and twice as much dissolves.
% 들어가는 빠르기 ∝ P // rate in ∝ P :: 압력이 크면 1초에 수면을 때리는 기체 분자가 그만큼 많아요. // Higher pressure means proportionally more molecules hit the surface each second.
% 나가는 빠르기 ∝ S // rate out ∝ S :: 녹아 있는 기체가 많을수록 수면으로 나오는 것도 많아요. // The more gas is dissolved, the more leaves each second.
% 들어가는 빠르기 = 나가는 빠르기 // rate in = rate out :: 더 변하지 않을 때는 둘이 같아요. 그때 녹아 있는 양이 용해도 S예요. // When nothing changes any more, the two are equal. The amount dissolved then is the solubility S.
% S ∝ P → S = kP :: 비례를 등호로 바꾸는 수 k는 기체와 온도마다 정해져 있어요. // The constant k depends on the gas and the temperature.
% {S₁|P₁} = {S₂|P₂} :: k가 같으니 두 경우를 바로 이을 수 있어요. // k is the same, so two situations can be linked directly.
> 콜라 속 CO₂를 4기압으로 눌러 넣었다가 뚜껑을 열면 위쪽 CO₂ 압력이 0.0004기압으로 떨어져 거의 다 빠져나오려 해요. 그래서 거품이 나요. // Cola is sealed with CO₂ at about 4 atm. Opened, the CO₂ pressure above falls to 0.0004 atm, so nearly all of it wants to leave: bubbles.
, S₁  S₂  P₁  P₂ ; S ; k :: 두 상황의 용해도와 압력, 용해도, 비례 상수 // solubility and pressure in two situations, solubility, constant

@sch3u-f
#1
? 절대 영도는 왜 −273 °C인가요? :: 기체를 식히면 부피가 고르게 줄어요. 그 직선을 이어 그려 보면 어떤 기체든 −273 °C에서 부피가 0이 돼요. 부피가 음수일 수는 없으니 그보다 낮은 온도는 없어요. // Why is absolute zero −273 °C? :: Cool a gas and its volume shrinks steadily. Extend that line and for every gas it reaches zero at −273 °C. Volume cannot be negative, so no temperature is lower.
= T = t + 273 :: 켈빈으로 바꾸기 // Converting to kelvin
" 눈금 한 칸의 크기는 같고 0의 자리만 옮긴 거예요. // The size of a degree is the same; only the zero has moved.
~pf charles
% V = V₀(1 + {t|273}) :: 재어 보면 0 °C의 부피 V₀에서 1 °C 식을 때마다 V₀의 1/273씩 줄어요. // Measured: from the volume V₀ at 0 °C, each degree of cooling removes 1/273 of V₀.
% V = 0 → t = −273 :: 괄호 안이 0이 되는 온도예요. // This is where the bracket becomes 0.
% V = V₀ × {273 + t|273} :: 1을 273/273으로 바꿔 분수를 하나로 합쳐요. // Write 1 as 273/273 and combine.
% T = t + 273 → V = {V₀|273}T :: 273 + t를 새 온도 T라고 부르면 V가 T에 딱 비례해요. 이것이 켈빈을 쓰는 까닭이에요. // Call 273 + t the new temperature T, and V is directly proportional to T. That is why we use kelvins.
> 25 °C = 298 K. 온도 차이 10 °C는 그대로 10 K예요. // 25 °C = 298 K. A difference of 10 °C is still 10 K.
! 비율로 계산하는 기체 식에서는 꼭 K를 써요. 10 °C에서 20 °C는 2배가 아니라 283 K에서 293 K로 3.5% 오른 거예요. // Gas laws use ratios, so always use K. From 10 °C to 20 °C is not double; it is 283 K to 293 K, up 3.5%.
, t  V₀ :: 섭씨 온도, 0 °C일 때의 부피 // temperature in °C, volume at 0 °C
#2
? 풍선을 누르면 왜 압력이 커지나요? :: 압력은 분자가 벽을 때리는 힘이에요. 방이 절반으로 좁아지면 벽까지 거리가 짧아져 같은 분자가 두 배 자주 때려요. 그래서 압력이 두 배예요. // Why does squeezing raise pressure? :: Pressure is molecules hitting the walls. In half the space they reach the walls twice as often, so pressure doubles.
= {P₁V₁|T₁} = {P₂V₂|T₂} :: 결합 기체 법칙 // Combined gas law
" 압력, 부피, 온도가 함께 변해도 PV ÷ T는 그대로예요. // However P, V and T change together, PV ÷ T stays the same.
% P₁V₁ = P₂V′ (T₁ 일정) // P₁V₁ = P₂V′ (constant T₁) :: 두 걸음으로 나눠요. 먼저 온도는 그대로 두고 압력만 P₁에서 P₂로 바꿔요. 보일 법칙이고, 중간 부피를 V′이라 해요. // Do it in two steps. First keep the temperature and change only the pressure from P₁ to P₂. That is Boyle's law; call the in-between volume V′.
% V′ = {P₁V₁|P₂} :: P₂로 나눠 중간 부피를 구해요. // Divide by P₂ for the in-between volume.
% {V′|T₁} = {V₂|T₂} (P₂ 일정) // {V′|T₁} = {V₂|T₂} (constant P₂) :: 이제 압력은 그대로 두고 온도만 T₁에서 T₂로 바꿔요. 샤를 법칙이에요. // Now hold the pressure and change the temperature from T₁ to T₂. That is Charles's law.
% {P₁V₁|P₂T₁} = {V₂|T₂} :: V′ 자리에 첫 걸음의 결과를 넣으면 중간 상태가 사라져요. // Substitute the first result for V′ and the in-between state disappears.
% {P₁V₁|T₁} = {P₂V₂|T₂} :: 양쪽에 P₂를 곱해요. // Multiply both sides by P₂.
> 100 kPa, 2.0 L, 300 K를 200 kPa, 450 K로: V₂ = 100 × 2.0 × 450 ÷ (300 × 200) = 1.5 L. 눌러서 절반, 데워서 1.5배예요. // 100 kPa, 2.0 L, 300 K taken to 200 kPa and 450 K: V₂ = 100 × 2.0 × 450 ÷ (300 × 200) = 1.5 L. Halved by pressure, then 1.5 times by heating.
* 변하지 않는 것은 양쪽에서 지워요. T가 같으면 보일, P가 같으면 샤를, V가 같으면 게이뤼삭 법칙이에요. // Cancel whatever stays the same: constant T gives Boyle, constant P Charles, constant V Gay-Lussac.
! 기체의 양이 변하면(새거나 넣거나) 쓸 수 없어요. // It fails if gas leaks out or is added.
, V′ ; P₂V′  P₂T₁ :: 중간 단계의 부피, 그 곱들 // volume at the in-between stage, and products
#3
? R은 도대체 무엇인가요? :: 압력, 부피, 몰, 온도의 단위를 이어 주는 환율이에요. 어떤 기체든 1몰, 1 K마다 PV가 8.31씩 있다는 뜻이고, 기체의 종류와 상관없어요. // What is R? :: An exchange rate linking the units of pressure, volume, moles and temperature. Any gas has PV equal to 8.31 for each mole and each kelvin, whatever the gas.
= PV = nRT :: 이상 기체 방정식 // Ideal gas law
" 분자 수가 많거나 뜨거울수록 압력과 부피의 곱이 커져요. // More molecules or a higher temperature make pressure × volume larger.
% {PV|T} = 일정 (n이 같을 때) // {PV|T} = constant (for fixed n) :: 결합 기체 법칙이에요. // The combined gas law.
% V ∝ n (P, T가 같을 때) // V ∝ n (at the same P and T) :: 아보가드로 법칙: 풍선 두 개를 합치면 분자도 부피도 2배예요. // Avogadro's law: merge two equal balloons and both molecules and volume double.
% {PV|T} ∝ n → {PV|T} = nR :: 그 일정한 값이 n에 비례하니 비례 상수를 R이라 해요. // The constant is proportional to n; call the proportionality constant R.
% PV = nRT :: 양쪽에 T를 곱해요. // Multiply both sides by T.
% R = {101.3 × 22.4|1 × 273} = 8.31 :: 0 °C, 101.3 kPa에서 기체 1몰이 22.4 L라는 실험 값을 넣으면 R이 나와요. // Put in the measured 22.4 L for 1 mol at 0 °C and 101.3 kPa to find R.
> 25 °C, 100 kPa에서 기체 1.00 mol: V = 1.00 × 8.31 × 298 ÷ 100 = 24.8 L. // 1.00 mol at 25 °C and 100 kPa: V = 1.00 × 8.31 × 298 ÷ 100 = 24.8 L.
. (kPa·L)/(mol·K) × mol × K = kPa·L이라 PV와 맞아요. P는 kPa, V는 L, T는 K여야 해요. // (kPa·L)/(mol·K) × mol × K = kPa·L, matching PV. Use kPa, L and K.
! 압력이 아주 높거나 온도가 아주 낮으면 어긋나요. 분자의 크기와 서로 당기는 힘을 0으로 쳤기 때문이에요. // It drifts at very high pressure or low temperature, because it ignores the size of molecules and their attraction.
, nR  nRT  PV :: 식에 나오는 곱 // products in the formula
= M = {dRT|P} :: 밀도로 몰 질량 구하기 // Molar mass from density
" 기체 1 L의 무게만 재면 어떤 기체인지 짐작할 수 있어요. // Weigh one litre of a gas and you can tell which gas it may be.
% PV = {m|M}RT :: n 자리에 m ÷ M을 넣어요. // Replace n with m ÷ M.
% M = {mRT|PV} :: M을 곱하고 PV로 나눠요. // Multiply by M and divide by PV.
% M = {dRT|P} :: m ÷ V가 밀도 d(g/L)예요. // m ÷ V is density d (g/L).
> 0 °C, 101.3 kPa에서 1.96 g/L이면 1.96 × 8.31 × 273 ÷ 101.3 = 43.9 g/mol, CO₂(44.0)예요. // 1.96 g/L at 0 °C and 101.3 kPa: 1.96 × 8.31 × 273 ÷ 101.3 = 43.9 g/mol, which fits CO₂ (44.0).
, d ; dRT  mRT :: 밀도(g/L), 식에 나오는 곱 // density (g/L), and products
#4
? 오존은 좋은 건가요, 나쁜 건가요? :: 높이에 따라 달라요. 성층권(15~35 km)의 오존은 자외선을 막아 주고, 땅 근처의 오존은 폐를 다치게 하는 스모그예요. 같은 물질이라도 자리가 역할을 정해요. // Is ozone good or bad? :: It depends on height. In the stratosphere (15–35 km) it blocks ultraviolet; near the ground it is smog that harms lungs.
= Cl + O₃ → ClO + O₂ :: 염소 원자가 오존을 없애는 순환 // The chlorine cycle that destroys ozone
" 염소 원자는 일을 마치고 되살아나 다음 오존을 또 부숴요. // A chlorine atom comes back after each job and attacks the next ozone.
% CFC + 자외선 → Cl // CFC + UV → Cl :: 냉매였던 CFC는 아래쪽에서는 튼튼하지만, 높은 곳의 센 자외선이 Cl 원자를 떼어 내요. // CFCs, once used as refrigerants, are stable low down, but strong UV up high breaks off a Cl atom.
% Cl + O₃ → ClO + O₂ :: 염소가 오존에서 산소 하나를 빼앗아요. // Chlorine takes one oxygen from ozone.
% ClO + O → Cl + O₂ :: ClO가 떠돌던 산소 원자를 만나면 Cl이 다시 나와요. // ClO meets a free oxygen atom and releases Cl again.
% O₃ + O → 2O₂ :: 두 식을 더해요. 양쪽에 똑같이 있는 Cl과 ClO를 지우면 오존만 없어졌어요. Cl은 촉매예요. // Add the two and cancel Cl and ClO, found on both sides. Only ozone is lost: Cl is a catalyst.
> O를 세면 3 + 1 = 4 = 2 × 2로 맞아요. Cl 원자 하나가 오존 수만 개를 없앨 수 있어요. // O count: 3 + 1 = 4 = 2 × 2. One Cl atom can destroy tens of thousands of ozone molecules.
! 1987년 몬트리올 의정서로 CFC를 줄인 뒤 오존층은 천천히 회복하고 있어요. 온실 효과와는 다른 문제예요. // Since the 1987 Montreal Protocol cut CFCs, the ozone layer has been slowly recovering. It is a separate problem from the greenhouse effect.
#5
? 섞인 기체는 서로 압력을 방해하지 않나요? :: 이상 기체의 분자는 너무 작고 멀리 떨어져 있어 서로를 거의 모르는 듯 움직여요. 저마다 혼자 있을 때처럼 벽을 때리니, 전체 압력은 그냥 더하면 돼요. // Don't mixed gases interfere? :: Ideal gas molecules are so small and far apart that they barely notice each other. Each hits the walls as if alone, so pressures simply add.
= P_전체 = P₁ + P₂ + P₃ // P_total = P₁ + P₂ + P₃ :: 부분 압력 법칙 // Law of partial pressures
" 전체 압력은 기체마다 혼자 있을 때의 압력을 더한 값이에요. // The total is the sum of what each gas would exert alone.
% P₁ = {n₁RT|V}, P₂ = {n₂RT|V} :: 같은 통에 있으니 V와 T가 같아요. 기체마다 PV = nRT를 써요. // They share a container, so V and T are the same. Use PV = nRT for each.
% P₁ + P₂ = {(n₁ + n₂)RT|V} :: 분모가 같은 분수를 더하고 RT를 묶어요. // Add fractions with the same bottom and factor out RT.
% n₁ + n₂ = n_전체 // n₁ + n₂ = n_total :: 분자 수를 모두 더하면 전체예요. // The amounts add to the total.
% P₁ + P₂ = {n_(전체)RT|V} = P_전체 // P₁ + P₂ = {n_(total)RT|V} = P_total :: 오른쪽은 섞인 기체 전체의 압력이에요. // The right side is the pressure of the whole mixture.
% {P₁|P_전체} = {n₁|n_전체} // {P₁|P_total} = {n₁|n_total} :: 나누면 RT/V가 지워져요. 압력의 몫은 개수의 몫과 같아요. // Divide and RT/V cancels: a gas's share of pressure equals its share of molecules.
> 공기의 21%가 산소이니 101.3 kPa 가운데 산소는 0.21 × 101.3 = 21 kPa예요. // Air is 21% oxygen, so oxygen's part of 101.3 kPa is 0.21 × 101.3 = 21 kPa.
! 물 위에서 모은 기체에는 수증기가 섞여 있어요. 전체에서 그 온도의 수증기 압력을 빼야 해요. // Gas collected over water contains water vapour. Subtract the vapour pressure at that temperature.
, n₁  n₂ ; n_전체 ; n₁RT  n₂RT  RT/V  RT :: 기체마다의 몰 수, 전체 몰 수, 식에 나오는 곱 // n₁  n₂ ; n_total ; n₁RT  n₂RT  RT/V  RT :: moles of each gas, total moles, products
`);
