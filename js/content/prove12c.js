/* 개념 더 깊이와 수식 완전 풀이: SCH4U. 쓰는 형식은 js/prove.js 첫머리 */
(globalThis.PROVE = globalThis.PROVE || []).push(String.raw`
@sch4u-b
#1
? 탄소는 왜 그렇게 많은 물질을 만드나요? :: 원자가 전자가 4개라 결합을 네 개 만들 수 있고, 탄소끼리 이어도 튼튼해요. 사슬, 가지, 고리, 이중 결합을 마음대로 섞을 수 있어서 레고 조각처럼 끝없이 조립돼요. // Why does carbon form so many compounds? :: Its 4 valence electrons allow four bonds, and carbon–carbon bonds are strong. Chains, branches, rings and double bonds combine endlessly, like building blocks.
= CₙH₂ₙ₊₂ :: 알케인의 일반식 // General formula of alkanes
" 탄소마다 수소가 2개씩 붙고, 양 끝에 하나씩 더 붙어요. // Each carbon carries 2 hydrogens, plus one extra at each end.
~pf alkane
% C n개 → 결합 자리 4n개 // n carbons → 4n bonding places :: 탄소는 저마다 손이 4개예요. // Each carbon has 4 hands.
% C-C 결합 = n − 1 // C-C bonds = n − 1 :: n개를 한 줄로 이으면 이음매는 n − 1개예요. 손가락 5개 사이가 4칸인 것과 같아요. // Joining n in a row takes n − 1 links, as 5 fingers have 4 gaps.
% 쓴 손 = 2(n − 1) // hands used = 2(n − 1) :: 이음매 하나에 양쪽 탄소가 손을 하나씩, 모두 2개를 써요. // Each link uses one hand from both carbons: 2.
% 남은 손 = 4n − 2(n − 1) = 2n + 2 // hands left = 4n − 2(n − 1) = 2n + 2 :: 4n − 2n + 2예요. −2에 −1을 곱해 +2가 되는 것을 조심해요. // This is 4n − 2n + 2. Note that −2 times −1 is +2.
% CₙH₂ₙ₊₂ :: 남은 손마다 수소가 하나씩 붙어요. // Every hand left holds one hydrogen.
> 메테인 n = 1: CH₄. 프로페인 n = 3: C₃H₈. 가지가 있어도 이음매 수는 n − 1이라 같은 식이에요. // Methane n = 1: CH₄. Propane n = 3: C₃H₈. Branched chains also have n − 1 links, so the formula holds.
* 이중 결합이나 고리가 하나 생길 때마다 손 2개를 더 쓰니 수소가 2개 줄어요. 알켄 CₙH₂ₙ, 알카인 CₙH₂ₙ₋₂예요. // Each double bond or ring uses 2 more hands, so 2 fewer hydrogens: alkenes CₙH₂ₙ, alkynes CₙH₂ₙ₋₂.
, n  4n  2n :: 탄소의 개수와 그 배수 // number of carbons and multiples
#2
? 작용기만 보면 성질을 알 수 있는 까닭은? :: 탄소-수소 부분은 거의 반응하지 않는 몸통이고, O나 N이 있는 자리는 전자가 치우쳐 반응이 일어나는 '손잡이'예요. 손잡이가 같으면 몸통이 달라도 비슷하게 행동해요. // Why does the functional group tell you the properties? :: The carbon–hydrogen part is a quiet body. Where O or N sits, electrons are uneven and reactions happen: it is the handle. Same handle, similar behaviour.
? 알코올은 왜 같은 크기의 알케인보다 높은 온도에서 끓나요? :: −OH끼리 수소 결합으로 서로 붙잡아서 떼어 내려면 열이 더 들어요. 프로페인은 −42 °C, 무게가 비슷한 에탄올은 78 °C에서 끓어요. // Why do alcohols boil higher than similar alkanes? :: Their −OH groups hold each other by hydrogen bonds, so more heat is needed. Propane boils at −42 °C; ethanol, of similar mass, at 78 °C.
? 알데하이드와 케톤은 무엇이 다른가요? :: 둘 다 C=O가 있어요. 사슬의 끝에 있어 H가 하나 붙으면 알데하이드, 가운데에 끼면 케톤이에요. 알데하이드는 그 H 자리에 O가 끼어들 수 있어 카복실산으로 쉽게 산화되지만 케톤은 잘 안 돼요. // How do aldehydes and ketones differ? :: Both have C=O. At the end of a chain, with an H attached, it is an aldehyde; in the middle, a ketone. An O can slip in at that H, so aldehydes oxidize easily to carboxylic acids and ketones do not.
? 에스터는 왜 향기가 나나요? :: 에스터에는 −OH가 없어 서로 수소 결합을 못 해요. 쉽게 증발해 코까지 날아와요. 바나나나 파인애플 향이 에스터예요. // Why do esters smell? :: They have no −OH, so they cannot hydrogen-bond with each other. They evaporate easily and reach your nose, as in banana and pineapple scents.
#3
? 첨가와 치환은 어떻게 골라지나요? :: 이중 결합이 있으면 그중 약한 쪽(π 결합)이 열리며 원자 둘이 붙어요(첨가). 단일 결합뿐이면 붙을 자리가 없으니 하나를 떼고 바꿔 넣어야 해요(치환). 그래서 브로민 물의 색이 바로 없어지면 이중 결합이 있다는 뜻이에요. // What decides addition or substitution? :: With a double bond, its weaker part (the π bond) opens and two atoms add. With only single bonds there is no room, so one atom must be swapped. That is why bromine water losing its colour at once shows a double bond.
= RCOOH + HOR′ → RCOOR′ + H₂O :: 에스터화 // Esterification
" 산과 알코올이 물 한 개를 내놓으며 손을 잡아요. // An acid and an alcohol join by releasing one water.
% R-CO-OH + H-O-R′ :: 만나는 자리를 마주 보게 적어요. R과 R′은 나머지 탄소 부분이에요. // Write the meeting ends facing each other. R and R′ are the remaining carbon parts.
% OH + H → H₂O :: 산에서 OH, 알코올에서 H가 떨어져 물이 돼요. 산소에 표시를 해 보면 물의 산소가 산에서 온 것을 알 수 있어요. // OH leaves the acid and H leaves the alcohol, making water. Labelled oxygen shows that the water's O comes from the acid.
% R-CO-O-R′ :: 손이 빈 자리끼리 이어져 −COO− 연결이 생겨요. // The free ends join into a −COO− link.
% CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O :: 아세트산과 에탄올로 해 봐요. 산 촉매를 넣고 데워요. // Example: acetic acid and ethanol, warmed with an acid catalyst.
> 원자 세기: 왼쪽 C 2 + 2 = 4, H 4 + 6 = 10, O 2 + 1 = 3. 오른쪽 C 4, H 8 + 2 = 10, O 2 + 1 = 3. // Count atoms: left C 2 + 2 = 4, H 4 + 6 = 10, O 2 + 1 = 3. Right C 4, H 8 + 2 = 10, O 2 + 1 = 3.
! 물을 넣으면 거꾸로 갈라져요(가수 분해). 그래서 물을 빼내면 에스터를 더 많이 얻어요. // Adding water splits it again (hydrolysis), so removing water gives more ester.
, R  R′ ; RCOOH ; HOR′ ; RCOOR′ ; CO  COO  R-CO-O-R′  R-CO-OH  H-O-R′ :: 나머지 탄소 부분, 산, 알코올, 에스터, 탄소와 산소의 이음 // the carbon parts, acid, alcohol, ester, carbon–oxygen links
#4
? 플라스틱마다 단단하기가 왜 다른가요? :: 사슬이 길고 가지런히 쌓이면 단단하고(고밀도), 가지가 많아 헐겁게 쌓이면 부드러워요(저밀도). 사슬끼리 진짜 결합으로 묶이면 녹지 않는 열경화성이 돼요. // Why do plastics differ in stiffness? :: Long chains packed neatly are stiff (high density); branched chains pack loosely and are soft (low density). If chains are truly bonded together, the plastic will not melt.
= n CH₂=CH₂ → (CH₂-CH₂)_(n) :: 첨가 중합 // Addition polymerization
" 이중 결합이 하나 열릴 때마다 양쪽에 손이 하나씩 생겨 줄줄이 이어져요. // Each double bond that opens frees a hand on both sides, so units link into a line.
% CH₂=CH₂ → −CH₂-CH₂− :: 이중 결합 두 줄 가운데 한 줄이 열려 양쪽 탄소에 빈손이 생겨요. // One of the two lines opens, leaving a free hand on each carbon.
% −CH₂-CH₂− + −CH₂-CH₂− → −CH₂-CH₂-CH₂-CH₂− :: 빈손끼리 잡아요. 끝에는 다시 빈손이 있어 계속 이어져요. // Free hands join. The ends are still free, so it goes on.
% (CH₂-CH₂)_(n) :: 되풀이되는 부분을 괄호로 묶고 개수 n을 적어요. 버려지는 원자가 없어 단량체 n개의 질량이 그대로예요. // Put the repeating part in brackets with n. No atoms are lost, so the mass is n monomers.
> 에틸렌 28 g/mol이 1000개 이어지면 28 000 g/mol이에요. // 1000 ethylene units at 28 g/mol make 28 000 g/mol.
* 축합 중합은 이음매마다 물이 하나 빠져요. 나일론과 단백질이 그래요. n개를 이으면 물은 n − 1개예요. // In condensation polymerization each link loses a water, as in nylon and protein: n units give n − 1 waters.
#5
? 에테르와 에스터는 이름만 비슷한가요? :: 에테르는 C-O-C로 산소 하나만 끼어 있고 반응을 잘 안 해요. 에스터는 옆 탄소에 =O가 있는 −COO−라 물로 갈라질 수 있어요. 아마이드는 O 대신 N이 이어진 −CONH−예요. // Are ethers and esters alike beyond the name? :: An ether is C-O-C, with one oxygen in the middle, and is unreactive. An ester is −COO−, with =O on the next carbon, and water can split it. An amide has N in place of that O: −CONH−.
= RCOOR′ + H₂O → RCOOH + HOR′ :: 가수 분해 // Hydrolysis
" 에스터화를 거꾸로 돌려, 물이 이음매를 잘라요. // Esterification run backward: water cuts the link.
% R-CO-O-R′ :: 자르는 자리는 C=O의 탄소와 그 옆 O 사이예요. // The cut is between the C=O carbon and the neighbouring O.
% H₂O = H + OH :: 물이 두 조각으로 나뉘어 들어가요. // Water goes in as two pieces.
% R-CO-OH + H-O-R′ :: C=O 쪽에 OH가 붙어 산, O-R′ 쪽에 H가 붙어 알코올이 돼요. // OH joins the C=O side to give the acid; H joins the O-R′ side to give the alcohol.
> 아마이드도 같은 자리에서 잘려 산과 아민이 돼요. 우리 몸이 단백질을 소화하는 것이 바로 이 반응이에요. // Amides are cut at the same place into an acid and an amine. This is how you digest protein.
! 염기로 하면 산이 이온(−COO⁻)이 되어 되돌아가지 못하고 끝까지 가요. 비누를 이렇게 만들어요. // With a base, the acid becomes the ion −COO⁻ and cannot go back, so it runs to completion. This is how soap is made.

@sch4u-c
#1
? 전자는 궤도를 도는 것이 아니라면 어떻게 있나요? :: 어디 있는지 정확히 말할 수 없고 '여기 있을 확률이 크다'고만 말할 수 있어요. 오비탈은 전자가 발견될 확률이 90%쯤인 구역이에요. 선풍기 날개처럼 흐릿한 구름으로 그리는 까닭이에요. // If electrons don't orbit, where are they? :: We cannot say exactly, only where they are likely to be. An orbital is a region with about a 90% chance of finding the electron, so we draw a fuzzy cloud.
= 전자 수 = 2n^2 // electrons = 2n^2 :: 껍질에 들어가는 최대 전자 수 // Maximum electrons in a shell
" 오비탈의 개수를 세고 하나에 두 개씩 넣어요. // Count the orbitals and put two electrons in each.
% l = 0, 1, …, n − 1 :: 껍질 n에는 모양이 다른 부껍질이 n가지 있어요. n = 3이면 s, p, d 세 가지예요. // Shell n has n kinds of subshell. For n = 3: s, p and d.
% 부껍질마다 오비탈 2l + 1개 // each subshell has 2l + 1 orbitals :: 방향의 가짓수예요. s는 1, p는 3, d는 5개예요. // The number of directions: 1 for s, 3 for p, 5 for d.
% 1 + 3 + 5 + … + (2n − 1) = n^2 :: 홀수를 n개 더하면 늘 n²이에요. 바둑돌을 ㄱ자로 1, 3, 5개씩 덧대면 정사각형이 커지는 것을 그려 보세요. // Adding the first n odd numbers always gives n². Picture adding L-shaped rows of 1, 3, 5 counters to grow a square.
% 2 × n^2 :: 오비탈 하나에 스핀이 반대인 전자 2개가 들어가요(파울리 배타 원리). // Each orbital holds 2 electrons of opposite spin (Pauli exclusion).
> n = 3: 1 + 3 + 5 = 9개의 오비탈, 전자 18개. // n = 3: 1 + 3 + 5 = 9 orbitals, 18 electrons.
! 최대로 들어갈 수 있는 수예요. 채우는 순서는 에너지를 따르니 4s가 3d보다 먼저 차요. // This is the maximum. Filling follows energy, so 4s fills before 3d.
, l  2l :: 부껍질의 번호, 그 두 배 // subshell number, and twice it
, s  p  d :: 부껍질의 모양 이름 // names of subshell shapes
#2
? 왜 전자쌍은 서로 밀어내나요? :: 모두 −전하라서예요. 풍선 여러 개의 꼭지를 묶으면 저절로 가장 멀리 벌어지는 것처럼 전자쌍도 그렇게 자리 잡아요. 원자의 위치만 이으면 분자의 모양이에요. // Why do electron pairs repel? :: They are all negative. Tie several balloons at the necks and they spread as far apart as they can. Electron pairs do the same, and joining the atoms gives the molecule's shape.
= 전자쌍 수 = {V + X − Q|2} // number of electron pairs = {V + X − Q|2} :: 중심 원자 둘레의 전자쌍 세기 // Counting pairs around the central atom
" 중심 원자 둘레의 전자를 모두 세어 둘씩 짝지어요. // Count all electrons around the central atom and pair them.
% V :: 중심 원자의 원자가 전자예요. NH₃의 N은 15족이라 5개예요. // The central atom's valence electrons. N in NH₃ is in group 15: 5.
% + X :: 단일 결합으로 붙은 원자가 하나씩 내놓은 전자예요. H 셋이면 3개예요. // One from each singly bonded atom. Three H give 3.
% − Q :: 이온의 전하를 고쳐요. +1이면 하나 잃었으니 빼고, −1이면 하나 더해요. // Correct for charge: subtract for +, add for −.
% {5 + 3 − 0|2} = 4 :: 둘씩 짝지으면 4쌍이라 사면체 모양으로 벌어져요. // In pairs that is 4, spreading into a tetrahedron.
% 4 − 3 = 1 :: 붙은 원자가 3개이니 한 쌍은 비공유 전자쌍이에요. 원자만 보면 삼각뿔이에요. // Three atoms are attached, so one pair is a lone pair. The atoms form a trigonal pyramid.
> CH₄ 109.5°, NH₃ 107°, H₂O 104.5°. 비공유 전자쌍은 한 핵에만 붙들려 더 넓게 퍼져서, 하나 늘 때마다 각이 2.5°쯤 줄어요. // CH₄ 109.5°, NH₃ 107°, H₂O 104.5°. A lone pair is held by only one nucleus and spreads wider, so each one closes the angle by about 2.5°.
! 이중 결합으로 붙은 O는 세는 법이 달라요. 그때는 이중 결합도 한 덩어리로 보고 덩어리의 수를 세요. CO₂는 두 덩어리라 직선이에요. // Double-bonded O is counted differently: treat a double bond as one group. CO₂ has two groups, so it is linear.
, V  X  Q :: 중심 원자의 원자가 전자, 붙은 원자의 수, 전하 // valence electrons of the central atom, atoms attached, charge
#3
? 분자 사이의 힘과 분자 속의 결합은 얼마나 다른가요? :: 물을 끓이면 분자끼리 떨어질 뿐 H-O 결합은 그대로예요. 떼는 데 1몰에 41 kJ쯤, 분자를 부수는 데는 920 kJ쯤 들어요. 끓는점은 약한 쪽, 분자 사이의 힘을 보여 줘요. // How do forces between molecules compare with bonds inside? :: Boiling water separates molecules but leaves H-O bonds intact. Separating takes about 41 kJ per mole; breaking the molecules apart about 920 kJ. Boiling point shows the weaker one.
? 런던 분산력은 극성이 없는데 어떻게 생기나요? :: 전자는 늘 움직여서 어느 순간에는 한쪽에 조금 몰려요. 그 순간의 −가 옆 분자의 전자를 밀어 똑같이 치우치게 하고, 둘이 잠깐 끌려요. 전자가 많을수록 쉽게 몰려 힘이 커요. 그래서 F₂는 기체, I₂는 고체예요. // How do London forces arise without polarity? :: Electrons keep moving, so for an instant more sit on one side. That pushes the neighbour's electrons the same way and the two attract briefly. More electrons shift more easily, so the force grows: F₂ is a gas, I₂ a solid.
? 수소 결합은 왜 N, O, F에서만 강한가요? :: 이 셋은 작고 전자를 아주 세게 당겨서, 붙은 H가 거의 맨몸의 양성자처럼 +를 드러내요. 옆 분자의 비공유 전자쌍에 바짝 다가갈 수 있어 힘이 세요. 얼음이 물에 뜨고 DNA 두 가닥이 붙는 것도 이 힘이에요. // Why is hydrogen bonding strong only with N, O and F? :: They are small and pull electrons very hard, leaving H almost a bare proton. It can come close to a neighbour's lone pair. This force makes ice float and holds DNA strands together.
#4
? 같은 고체인데 왜 성질이 이렇게 다른가요? :: 무엇이 무엇을 붙잡고 있는지가 달라요. 이온 고체는 +와 −가, 금속은 +이온과 떠다니는 전자가, 공유 그물 고체는 진짜 결합이, 분자 고체는 약한 분자 사이의 힘이 붙잡아요. 붙잡는 힘이 셀수록 녹는점이 높아요. // Why do solids differ so much? :: It depends on what holds what. Ionic solids: + and − ions. Metals: + ions and roaming electrons. Network solids: real bonds. Molecular solids: weak forces between molecules. The stronger the hold, the higher the melting point.
? 금속은 두드리면 펴지는데 소금은 왜 깨지나요? :: 금속의 층이 밀려도 떠다니는 전자가 여전히 사이를 메워 붙잡아요. 소금은 한 칸 밀리면 +와 +, −와 −가 마주 보게 되어 서로 밀어내며 쪼개져요. // Why do metals flatten but salt shatters? :: Slide a layer of metal and the roaming electrons still hold it. Slide salt by one place and + faces +, − faces −; they repel and it splits.
? 다이아몬드와 흑연은 둘 다 탄소인데? :: 다이아몬드는 탄소마다 넷과 묶여 사방이 단단해요. 흑연은 셋과 묶여 판이 되고, 판끼리는 약해서 미끄러져 연필심이 돼요. 남은 전자 하나가 판을 따라 움직여 흑연은 전기가 통해요. // Diamond and graphite are both carbon, so why the difference? :: In diamond each carbon bonds to four others, rigid in every direction. In graphite each bonds to three, making sheets that slide, so it writes. The spare electron moves along the sheet, so graphite conducts.
#5
? 보어 모형은 틀렸는데 왜 배우나요? :: 에너지가 띄엄띄엄하다는 핵심 생각은 맞고, 수소의 빛 스펙트럼을 정확히 맞혔어요. 다만 전자가 둘 넘으면 맞지 않고 전자가 정해진 길을 돈다는 그림이 틀렸어요. 과학은 맞는 부분을 남기며 고쳐 가요. // Why learn Bohr's model if it is wrong? :: Its key idea, that energy comes in steps, is right, and it matched hydrogen's spectrum. It fails for more electrons, and electrons do not follow set paths. Science keeps what works and repairs the rest.
= ΔE = 13.6({1|n₁^2} − {1|n₂^2}) eV :: 수소가 내는 빛의 에너지 // Energy of light from hydrogen
" 전자가 높은 계단에서 낮은 계단으로 내려올 때, 두 계단의 차이만큼 빛이 나와요. // When an electron drops between steps, light carries away the difference.
% E_n = −{13.6|n^2} eV :: 수소의 n번째 계단의 에너지예요. 완전히 떨어진 전자를 0으로 정해서, 붙잡힌 전자는 −예요. // The energy of step n in hydrogen. A free electron is set to 0, so a bound one is negative.
% ΔE = E_(n₂) − E_(n₁) :: 높은 계단 n₂에서 낮은 계단 n₁으로 내려온 차이예요. // The drop from the higher step n₂ to the lower step n₁.
% ΔE = −{13.6|n₂^2} + {13.6|n₁^2} :: 음수를 빼면 더하기가 돼요. // Subtracting a negative adds.
% ΔE = 13.6({1|n₁^2} − {1|n₂^2}) :: 13.6을 묶어요. // Factor out 13.6.
> 3 → 2: 13.6 × (1/4 − 1/9) = 13.6 × 0.1389 = 1.89 eV, 파장 1240 ÷ 1.89 = 656 nm의 빨간빛이에요. 실제 수소의 빨간 선과 같아요. // From 3 to 2: 13.6 × (1/4 − 1/9) = 13.6 × 0.1389 = 1.89 eV, wavelength 1240 ÷ 1.89 = 656 nm, the red line of real hydrogen.
, E_n ; E_(n₁)  E_(n₂) ; n₁  n₂  n₁^2  n₂^2 ; ΔE :: n번째 계단의 에너지, 낮은 계단과 높은 계단, 그 번호와 제곱, 에너지 차이 // energy of step n, lower and higher steps, their numbers and squares, energy difference

@sch4u-d
#1
? 결합이 끊어지면 에너지가 나온다는 말이 맞나요? :: 거꾸로예요. 붙은 자석을 떼려면 힘이 들듯 결합을 끊는 데는 늘 에너지가 들어요. 에너지가 나오는 것은 새 결합이 생길 때예요. 연료가 뜨거운 까닭은 새로 생기는 결합이 더 튼튼하기 때문이에요. // Does breaking bonds release energy? :: The opposite. Pulling magnets apart takes effort, and breaking bonds always costs energy. Energy comes out when new bonds form. Fuels give heat because the new bonds are stronger.
= ΔH = Σ끊은 결합 − Σ생긴 결합 // ΔH = Σbonds broken − Σbonds formed :: 결합 에너지로 구하는 반응열 // Reaction enthalpy from bond energies
" 결합을 끊느라 쓴 돈에서 새로 묶으며 받은 돈을 빼는 가계부예요. // An account: energy spent breaking bonds minus energy earned forming them.
% 반응물 → 흩어진 원자 : +Σ끊은 결합 // reactants → separate atoms : +Σbonds broken :: 생각 속에서 모든 결합을 끊어 원자로 흩어요. 에너지가 들어가니 +예요. // Imagine breaking every bond into atoms. Energy goes in, so +.
% 흩어진 원자 → 생성물 : −Σ생긴 결합 // separate atoms → products : −Σbonds formed :: 원자가 새로 묶이며 에너지를 내놓으니 −예요. // Atoms bond again and give energy out, so −.
% ΔH = Σ끊은 결합 − Σ생긴 결합 // ΔH = Σbonds broken − Σbonds formed :: 두 걸음을 더하면 처음에서 끝까지의 변화예요. // Add the two steps for the whole change.
> H₂ + Cl₂ → 2HCl: 끊기 436 + 243 = 679, 묶기 2 × 431 = 862, ΔH = 679 − 862 = −183 kJ. 열이 나와요. // H₂ + Cl₂ → 2HCl: breaking 436 + 243 = 679, forming 2 × 431 = 862, ΔH = 679 − 862 = −183 kJ, releasing heat.
! '생성물 − 반응물'이 아니라 '끊은 것 − 생긴 것'이에요. 결합 에너지는 끊는 데 드는 값이라 순서가 반대로 보여요. // It is broken − formed, not products − reactants, because bond energy is the cost of breaking.
= ΔH = −{mcΔT|n} :: 열량계로 잰 반응열 // Enthalpy from calorimetry
" 물이 얻은 열을 재서, 반응 1몰이 내놓은 열로 바꿔요. // Measure the heat the water gained and turn it into heat released per mole.
% q_물 = mcΔT // q_water = mcΔT :: 물의 온도 변화로 물이 얻은 열을 구해요. // Find the heat gained by the water from its temperature change.
% q_반응 = −q_물 // q_reaction = −q_water :: 물이 얻은 만큼 반응이 잃었어요(에너지 보존). 부호가 반대예요. // What water gained, the reaction lost (energy conservation), so the sign flips.
% ΔH = {q_반응|n} = −{mcΔT|n} // ΔH = {q_reaction|n} = −{mcΔT|n} :: 반응한 몰 수로 나누면 1몰의 값이에요. // Divide by the moles reacted for the value per mole.
> 물 100 g이 5.0 °C 오르고 0.040 mol이 반응: q = 100 × 4.18 × 5.0 = 2090 J, ΔH = −2.09 ÷ 0.040 = −52 kJ/mol. // 100 g of water warms 5.0 °C as 0.040 mol reacts: q = 100 × 4.18 × 5.0 = 2090 J, ΔH = −2.09 ÷ 0.040 = −52 kJ/mol.
! m은 온도가 변한 용액 전체의 질량이에요. 반응물의 질량이 아니에요. // m is the mass of solution that changed temperature, not of the reactant.
, q_물  q_반응  n :: 물이 얻은 열, 반응의 열, 반응한 몰 수 // q_water  q_reaction  n :: heat gained by water, heat of the reaction, moles reacted
#2
? 식을 뒤집으면 왜 부호가 바뀌나요? :: 올라간 계단을 내려오면 높이 변화의 부호가 반대가 돼요. 반응도 거꾸로 가면 내놓았던 열을 그대로 돌려받아야 해요. 그러지 않으면 갔다 오기만 해도 에너지가 공짜로 생겨요. // Why does flipping an equation flip the sign? :: Going back down stairs reverses the height change. A reverse reaction must take back exactly the heat given out, or a round trip would make free energy.
= ΔH° = ΣΔH°f(생성물) − ΣΔH°f(반응물) // ΔH° = ΣΔH°f(products) − ΣΔH°f(reactants) :: 표준 생성 엔탈피로 구하는 반응열 // Reaction enthalpy from formation enthalpies
" 반응물을 원소로 되돌렸다가 생성물로 다시 조립하는 길로 돌아가요. // Take a detour: return the reactants to elements, then build the products.
~pf hess
% 원소 → 생성물 : ΣΔH°f(생성물) // elements → products : ΣΔH°f(products) :: 생성 엔탈피의 뜻이에요. 원소에서 1몰을 만들 때의 열을, 계수만큼 더해요. // This is what formation enthalpy means. Add them, times the coefficients.
% 원소 → 반응물 : ΣΔH°f(반응물) // elements → reactants : ΣΔH°f(reactants) :: 반응물도 원소에서 만들 수 있어요. // Reactants can also be made from elements.
% 반응물 → 원소 : −ΣΔH°f(반응물) // reactants → elements : −ΣΔH°f(reactants) :: 거꾸로 가면 부호가 바뀌어요. // Reversing flips the sign.
% 반응물 → 원소 → 생성물 // reactants → elements → products :: 두 길을 이어요. 헤스 법칙에 따라 곧장 가든 돌아가든 ΔH의 합이 같아요. // Join the two. By Hess's law, the detour and the direct route have the same total ΔH.
% ΔH° = −ΣΔH°f(반응물) + ΣΔH°f(생성물) // ΔH° = −ΣΔH°f(reactants) + ΣΔH°f(products) :: 순서를 바꿔 쓰면 '생성물 − 반응물'이에요. // Reordered: products − reactants.
> CH₄ + 2O₂ → CO₂ + 2H₂O(l): [−393.5 + 2 × (−285.8)] − [−74.8 + 0] = −965.1 + 74.8 = −890.3 kJ. // CH₄ + 2O₂ → CO₂ + 2H₂O(l): [−393.5 + 2 × (−285.8)] − [−74.8 + 0] = −965.1 + 74.8 = −890.3 kJ.
! O₂ 같은 원소는 0이에요. 원소에서 원소를 만드는 것은 아무 일도 아니니까요. 계수 2를 곱하는 것을 잊지 마세요. // Elements such as O₂ are 0: making an element from itself is no change. Remember the coefficient 2.
#3
? 왜 온도가 조금만 올라도 반응이 훨씬 빨라지나요? :: 부딪치는 횟수는 2%쯤 늘 뿐이에요. 하지만 언덕(활성화 에너지)을 넘을 만큼 센 충돌은 드물어서, 조금만 더워져도 그 드문 충돌이 두 배 가까이 늘어요. // Why does a small temperature rise speed reactions so much? :: Collisions rise only about 2%. But collisions strong enough to clear the hill (activation energy) are rare, and slight warming can nearly double them.
= Ea(역) = Ea(정) − ΔH // Ea(rev) = Ea(fwd) − ΔH :: 되돌아가는 언덕의 높이 // Height of the reverse hill
" 언덕 꼭대기는 하나예요. 어느 쪽 기슭에서 재는지만 달라요. // There is one hilltop; only the side you measure from differs.
% Ea(정) = E_꼭대기 − E_반응물 // Ea(fwd) = E_top − E_reactants :: 왼쪽 기슭에서 꼭대기까지의 높이예요. // Height from the left side to the top.
% Ea(역) = E_꼭대기 − E_생성물 // Ea(rev) = E_top − E_products :: 오른쪽 기슭에서 꼭대기까지예요. // Height from the right side.
% Ea(정) − Ea(역) = E_생성물 − E_반응물 // Ea(fwd) − Ea(rev) = E_products − E_reactants :: 빼면 꼭대기가 지워져요. // Subtract and the top cancels.
% Ea(정) − Ea(역) = ΔH // Ea(fwd) − Ea(rev) = ΔH :: 두 기슭의 높이 차이가 바로 ΔH예요. // The difference between the two sides is ΔH.
> Ea(정) = 80, ΔH = −50이면 Ea(역) = 80 − (−50) = 130 kJ. 발열 반응은 되돌아가기가 더 힘들어요. // Ea(fwd) = 80, ΔH = −50: Ea(rev) = 80 − (−50) = 130 kJ. Exothermic reactions are harder to reverse.
* 촉매는 꼭대기를 낮춰 양쪽을 똑같이 줄여요. 기슭의 높이는 그대로라 ΔH는 변하지 않아요. // A catalyst lowers the top, cutting both equally. The sides stay put, so ΔH does not change.
, E_꼭대기  E_반응물  E_생성물 ; Ea(정)  Ea(역) :: 꼭대기와 양쪽 기슭의 에너지, 가는 언덕과 되돌아오는 언덕 // E_top  E_reactants  E_products ; Ea(fwd)  Ea(rev) :: energy at the top and at both sides, forward and reverse hills
= k = Ae^(−Ea/RT) :: 아레니우스 식 // Arrhenius equation
" 빠르기는 '부딪치는 횟수 × 언덕을 넘는 몫'이에요. // Rate is how often they collide times the share that clears the hill.
% k = A × (넘는 몫) // k = A × (share that clears) :: A는 알맞은 방향으로 부딪치는 횟수예요. // A is how often they collide the right way round.
% 넘는 몫 = e^(−Ea/RT) // share that clears = e^(−Ea/RT) :: 에너지가 Ea보다 큰 분자의 몫은 볼츠만이 찾은 이 모양이에요. Ea가 높을수록, T가 낮을수록 작아요. 이 부분은 통계 물리에서 나오는 결과라 여기서는 받아들여 써요. // The share of molecules with more than Ea has this form, found by Boltzmann. It shrinks for higher Ea or lower T. It comes from statistical physics, so we accept it here.
% ln k = ln A − {Ea|R} × {1|T} :: 양쪽에 자연로그를 씌우면 곱은 합이 되고 지수는 내려와요. y = b + mx 모양이라, 그래프의 기울기 −Ea/R에서 Ea를 구해요. // Take natural logs: products become sums and the exponent comes down. It is y = b + mx, so the slope −Ea/R gives Ea.
> Ea = 50 kJ/mol, 298 K → 308 K: 지수의 차이는 50 000/8.31 × (1/298 − 1/308) = 0.656, e^(0.656) = 1.9배. '10 °C에 약 2배'라는 말이 여기서 나와요. // Ea = 50 kJ/mol, 298 K to 308 K: the exponent changes by 50 000/8.31 × (1/298 − 1/308) = 0.656, and e^(0.656) = 1.9 times. Hence "about double per 10 °C".
, A ; ln ; e ; Ea/RT  Ea/R  −Ea/R :: 알맞게 부딪치는 횟수, 자연로그, 2.718, 언덕 높이를 분자의 에너지로 나눈 것 // frequency of proper collisions, natural log, 2.718, hill height compared with molecular energy
, y  b  mx :: 직선의 식에 쓰는 글자 // letters of a straight-line equation
#4
? 반응 차수는 왜 계수로 정할 수 없나요? :: 반응식은 처음과 끝만 보여 줘요. 실제로는 여러 단계를 거치고, 가장 느린 단계가 전체 빠르기를 정해요. 공항 줄에서 가장 느린 검색대가 전체를 정하는 것과 같아요. 그래서 꼭 실험으로 재야 해요. // Why can't coefficients give the order? :: The equation shows only start and end. Real reactions go in steps, and the slowest step sets the pace, like the slowest checkpoint at an airport. So order must be measured.
= 속도 = k[A]^m[B]^n // rate = k[A]^m[B]^n :: 반응 속도식 // Rate law
" 농도를 2배로 했을 때 빠르기가 몇 배가 되는지로 지수를 알아내요. // Find each exponent from how the rate changes when a concentration doubles.
% {속도₂|속도₁} = {k[2A]^m[B]^n|k[A]^m[B]^n} // {rate₂|rate₁} = {k[2A]^m[B]^n|k[A]^m[B]^n} :: 다른 것은 그대로 두고 [A]만 2배로 한 두 실험을 나눠요. // Divide two experiments that differ only in doubling [A].
% = {[2A]^m|[A]^m} = 2^m :: k와 [B]ⁿ이 지워지고 2ᵐ만 남아요. 하나씩만 바꾸는 까닭이에요. // k and [B]ⁿ cancel, leaving 2ᵐ. This is why we change one thing at a time.
% 1배 → m = 0, 2배 → m = 1, 4배 → m = 2 // ×1 → m = 0, ×2 → m = 1, ×4 → m = 2 :: 2⁰ = 1, 2¹ = 2, 2² = 4이니 몇 배인지 보면 지수가 나와요. // Since 2⁰ = 1, 2¹ = 2 and 2² = 4, the factor reveals m.
% k = {속도|[A]^m[B]^n} // k = {rate|[A]^m[B]^n} :: 지수를 다 찾으면 아무 실험이나 하나 넣어 k를 구해요. // With the exponents known, use any one experiment to find k.
> [A]를 2배로 하니 4배, [B]를 2배로 하니 2배면 속도 = k[A]²[B]이고, 전체 차수는 3이에요. // If doubling [A] gives ×4 and doubling [B] gives ×2, rate = k[A]²[B], third order overall.
. 1차: (mol/(L·s)) ÷ (mol/L) = 1/s. 차수마다 k의 단위가 달라요. // First order: (mol/(L·s)) ÷ (mol/L) = 1/s. The unit of k depends on the order.
! m, n은 계수가 아니라 실험 값이에요. 온도가 바뀌면 k가 바뀌고, 농도가 바뀌어도 k는 그대로예요. // m and n are measured, not coefficients. k changes with temperature, not with concentration.
, 2ᵐ ; ⁿ  ᵐ :: 2를 m번 곱한 것, 지수 // 2 multiplied m times, exponents
= t_(1/2) = {0.693|k} :: 1차 반응의 반감기 // Half-life of a first-order reaction
" 1차 반응은 얼마가 있든 절반이 되는 시간이 같아요. // A first-order reaction halves in the same time whatever the amount.
% [A] = [A]₀e^(−kt) :: 남은 양에 비례해 줄어드는 것은 모두 이 모양이에요. 방사성 붕괴도 1차예요. // Anything that falls in proportion to what is left has this form, radioactive decay included.
% ½ = e^(−kt) :: 절반이 남으면 [A]/[A]₀ = ½이에요. // At half, [A]/[A]₀ = ½.
% ln ½ = −kt → −0.693 = −kt :: 자연로그를 씌우면 지수가 내려와요. // Natural logs bring the exponent down.
% t_(1/2) = {0.693|k} :: k로 나눠요. [A]₀이 없으니 처음 양과 상관없어요. // Divide by k. There is no [A]₀, so the starting amount does not matter.
> k = 0.0231 /s면 0.693 ÷ 0.0231 = 30.0 s예요. // k = 0.0231 /s gives 0.693 ÷ 0.0231 = 30.0 s.
, t_(1/2) ; [A]₀ ; kt  −kt :: 반감기, 처음 농도, 속도 상수 × 시간 // half-life, starting concentration, rate constant × time
, rate₁  rate₂ :: 첫째와 둘째 실험의 속도 // rates in the first and second trials
#5
? 세 가지 변화의 에너지 크기는 왜 그렇게 다른가요? :: 상태 변화는 분자 사이의 약한 힘(1몰에 수십 kJ), 화학 반응은 원자 사이의 결합(수백 kJ), 핵반응은 핵 속의 강한 힘(수십억 kJ)을 건드려요. 붙잡은 힘이 셀수록 오가는 에너지가 커요. // Why do the three changes differ so much in energy? :: Changes of state touch weak forces between molecules (tens of kJ per mole), chemical reactions touch bonds (hundreds), nuclear reactions touch the strong force (billions). The stronger the hold, the more energy moves.
= E = Δmc^2 :: 핵반응의 에너지 // Energy of nuclear reactions
" 핵이 다시 짜이며 가벼워진 만큼이 에너지로 나와요. // The mass lost when nuclei rearrange comes out as energy.
% Δm = m_앞 − m_뒤 // Δm = m_before − m_after :: 반응 앞뒤의 질량을 정밀하게 재서 빼요. // Weigh precisely before and after, and subtract.
% ²H + ³H → ⁴He + n: 2.01410 + 3.01605 − 4.00260 − 1.00866 = 0.01889 g :: 중수소와 삼중수소 1몰씩의 핵융합이에요. 5 g 남짓에서 0.019 g이 줄어요. // Fusion of 1 mol each of deuterium and tritium. About 0.019 g vanishes from 5 g.
% E = 1.889 × 10^(−5) × (3.00 × 10^8)^2 = 1.70 × 10^12 J :: 질량을 kg으로 바꿔 넣어요. c²이 어마어마하게 커서 작은 질량도 큰 에너지예요. // Convert to kg. c² is so large that a tiny mass is a lot of energy.
> 메테인 1몰을 태운 890 kJ의 약 190만 배예요. // About 1.9 million times the 890 kJ from burning a mole of methane.
! 화학 반응에서도 질량은 줄지만 1몰에 10⁻⁸ g쯤이라 저울로 잴 수 없어요. 그래서 질량 보존을 그대로 써요. // Chemical reactions lose mass too, but only about 10⁻⁸ g per mole, too little to weigh. So we still use conservation of mass.
, Δm ; m_앞  m_뒤 :: 줄어든 질량, 반응 앞과 뒤의 질량 // Δm ; m_before  m_after :: mass lost, mass before and after

@sch4u-e
#1
? 평형이면 반응이 멈춘 건가요? :: 아니에요. 두 방향이 같은 빠르기로 계속 일어나서 양이 변하지 않을 뿐이에요. 들어오는 사람과 나가는 사람 수가 같은 가게처럼, 안의 인원은 같아도 사람은 바뀌어요. // Has the reaction stopped at equilibrium? :: No. Both directions continue at equal rates, so amounts stay steady, like a store where as many people enter as leave.
= K = {[C]^c[D]^d|[A]^a[B]^b} :: 평형 상수 // Equilibrium constant
" 가는 빠르기와 오는 빠르기가 같다는 한 줄에서 나와요. // It comes from one line: forward rate equals reverse rate.
% aA + bB ⇌ cC + dD :: 한 단계로 오가는 반응으로 생각해요. // Think of a reaction that goes both ways in a single step.
% 가는 속도 = k_정[A]^a[B]^b // forward rate = k_f[A]^a[B]^b :: 부딪칠 상대가 많을수록 빨라요. 한 단계라면 지수가 계수와 같아요. // More partners, more collisions. For a single step the exponents equal the coefficients.
% 오는 속도 = k_역[C]^c[D]^d // reverse rate = k_r[C]^c[D]^d :: 되돌아오는 쪽도 같아요. // The same for the reverse.
% k_정[A]^a[B]^b = k_역[C]^c[D]^d // k_f[A]^a[B]^b = k_r[C]^c[D]^d :: 평형에서는 두 속도가 같아요. // At equilibrium the two are equal.
% {k_정|k_역} = {[C]^c[D]^d|[A]^a[B]^b} = K // {k_f|k_r} = {[C]^c[D]^d|[A]^a[B]^b} = K :: k는 k끼리, 농도는 농도끼리 모아요. 왼쪽은 온도만으로 정해지는 수이니 오른쪽의 비도 늘 같아요. // Collect the k's and the concentrations. The left depends only on temperature, so the ratio on the right is constant too.
> H₂ + I₂ ⇌ 2HI에서 [H₂] = [I₂] = 0.11, [HI] = 0.78이면 K = 0.78² ÷ (0.11 × 0.11) = 50. // For H₂ + I₂ ⇌ 2HI with [H₂] = [I₂] = 0.11 and [HI] = 0.78: K = 0.78² ÷ (0.11 × 0.11) = 50.
* K가 1보다 훨씬 크면 생성물이 많고, 훨씬 작으면 반응물이 많이 남아요. 빠르기와는 상관없어요. // K much greater than 1 means mostly products; much less, mostly reactants. It says nothing about speed.
! 순수한 고체와 액체는 식에 넣지 않아요. 진하기가 변하지 않아서예요. 여러 단계인 반응도 단계마다의 식을 곱하면 같은 모양이 돼요. // Leave out pure solids and liquids, whose concentration does not change. For multi-step reactions, multiplying the steps gives the same form.
, C  D ; aA  bB  cC  dD ; [C]  [D] ; k_정  k_역 :: 생성물, 계수가 붙은 물질, 농도, 가는 쪽과 오는 쪽의 속도 상수 // C  D ; aA  bB  cC  dD ; [C]  [D] ; k_f  k_r :: products, substances with coefficients, concentrations, rate constants forward and in reverse
#2
? 평형은 왜 '방해를 줄이는 쪽'으로 가나요? :: 의지가 있는 것이 아니에요. 반응물을 더 넣으면 반응물끼리 부딪치는 일이 늘어 가는 속도가 빨라져요. 그러다 생성물이 늘어 오는 속도가 따라잡으면 새 평형이에요. 결과만 보면 넣은 것을 일부 없앤 것처럼 보여요. // Why does equilibrium shift to reduce a disturbance? :: There is no intention. Add reactant and forward collisions increase; products build until the reverse rate catches up. The outcome looks as if part of the addition was removed.
= Q < K → 오른쪽, Q > K → 왼쪽 // Q < K → right, Q > K → left :: 반응 지수로 방향 정하기 // Direction from the reaction quotient
" 지금의 비 Q를 목표 K와 견주면 어느 쪽으로 갈지 알아요. // Compare the present ratio Q with the target K to see which way it goes.
% Q = {[생성물]^c|[반응물]^a} // Q = {[products]^c|[reactants]^a} :: K와 똑같은 식에 '지금' 농도를 넣은 값이에요. // The same formula as K, using concentrations right now.
% 반응물을 넣음 → 분모 ↑ → Q < K // add reactant → bottom ↑ → Q < K :: 분모가 커지면 분수는 작아져요. // A larger bottom makes a smaller fraction.
% Q ↑ → K :: K까지 커지려면 분자(생성물)가 늘어야 하니 오른쪽으로 가요. // To rise to K, the top (products) must grow, so it moves right.
% N₂ + 3H₂ ⇌ 2NH₃: 부피 ½ → Q = K × {2^2|2 × 2^3} = {K|4} // N₂ + 3H₂ ⇌ 2NH₃: volume ½ → Q = K × {2^2|2 × 2^3} = {K|4} :: 부피를 절반으로 누르면 농도가 모두 2배예요. 위는 2², 아래는 2 × 2³ = 16이라 Q가 K의 ¼이 돼요. 그래서 분자 수가 적은 오른쪽으로 가요. // Halve the volume and every concentration doubles. The top gains 2², the bottom 2 × 2³ = 16, so Q is K/4 and it shifts right, to fewer molecules.
> 양쪽 분자 수가 같으면(H₂ + I₂ ⇌ 2HI) 위아래가 똑같이 4배라 Q = K, 눌러도 움직이지 않아요. // If both sides have equal molecules (H₂ + I₂ ⇌ 2HI), top and bottom both gain 4 and Q = K: no shift.
! 온도만은 달라요. 온도는 Q가 아니라 목표 K를 바꿔요. 발열 반응은 데우면 K가 작아져요. 촉매는 양쪽을 똑같이 빠르게 해 자리를 바꾸지 않아요. // Temperature is different: it changes the target K itself. Heating an exothermic reaction lowers K. A catalyst speeds both ways equally and shifts nothing.
, Q :: 지금 농도로 구한 비 // the ratio at present concentrations
, K/4 :: K의 4분의 1 // one quarter of K
#3
? pH가 1 작으면 얼마나 더 산성인가요? :: 10배예요. pH는 10을 몇 번 나눴는지 세는 눈금이에요. 레몬즙(pH 2)은 커피(pH 5)보다 10 × 10 × 10 = 1000배 진해요. // How much more acidic is one pH unit lower? :: Ten times. pH counts powers of ten. Lemon juice (pH 2) is 10 × 10 × 10 = 1000 times more acidic than coffee (pH 5).
= pH = −log[H⁺] :: pH의 뜻 // The meaning of pH
" 0.0001처럼 다루기 힘든 작은 수에서 0의 개수만 꺼내 쓰는 거예요. // It turns awkward small numbers such as 0.0001 into a count of powers of ten.
% [H⁺] = 10^(−pH) :: [H⁺]를 10의 거듭제곱으로 적었을 때 지수의 부호를 바꾼 수가 pH예요. // Write [H⁺] as a power of 10; pH is the exponent with its sign changed.
% log[H⁺] = −pH :: 로그는 '10을 몇 제곱해야 이 수가 되나'를 묻는 거예요. // A logarithm asks what power of 10 gives the number.
% pH = −log[H⁺] :: 양쪽에 −1을 곱해요. 농도가 보통 1보다 작아 로그가 음수라서, −를 붙이면 편한 양수가 돼요. // Multiply by −1. Concentrations are usually below 1, so the log is negative, and the − makes it a handy positive number.
> [H⁺] = 2.0 × 10⁻³이면 pH = −(0.30 − 3) = 2.70. // [H⁺] = 2.0 × 10⁻³ gives pH = −(0.30 − 3) = 2.70.
= pH + pOH = 14 :: 물의 자동 이온화 // Autoionization of water
" 물속에서 H⁺와 OH⁻는 시소예요. 하나가 늘면 다른 하나가 줄어 곱이 그대로예요. // H⁺ and OH⁻ in water are a seesaw: one rises as the other falls, keeping their product fixed.
% H₂O ⇌ H⁺ + OH⁻ :: 물 분자도 아주 조금 갈라져요. // Water itself splits very slightly.
% Kw = [H⁺][OH⁻] = 1.0 × 10^(−14) :: 평형 상수예요. 물은 순수한 액체라 뺐어요. 25 °C에서 잰 값이에요. // Its equilibrium constant, with pure liquid water left out, measured at 25 °C.
% log[H⁺] + log[OH⁻] = −14 :: 로그를 씌우면 곱이 합으로 바뀌어요. 10²× 10³ = 10⁵에서 지수를 더하는 것과 같아요. // Logs turn products into sums, as exponents add in 10² × 10³ = 10⁵.
% −log[H⁺] − log[OH⁻] = 14 :: 양쪽에 −1을 곱해요. // Multiply by −1.
% pH + pOH = 14 :: −log를 p라고 줄여 써요. // Shorten −log to p.
> 0.010 mol/L NaOH: pOH = 2.00, pH = 12.00. // 0.010 mol/L NaOH: pOH = 2.00, pH = 12.00.
! 14는 25 °C의 값이에요. 뜨거운 물은 Kw가 커서 중성이 pH 7보다 낮아요. 그래도 [H⁺] = [OH⁻]라 산성은 아니에요. // 14 holds at 25 °C. In hot water Kw is larger, so neutral is below pH 7, yet [H⁺] = [OH⁻], so it is not acidic.
= [H⁺] = √(Ka × C) :: 약산의 pH 어림 // Estimating the pH of a weak acid
" 아주 조금만 갈라지는 산은 어림셈 하나로 쉽게 풀려요. // An acid that barely splits can be solved with one approximation.
% HA ⇌ H⁺ + A⁻ :: 처음 C에서 x만큼 갈라지면 H⁺ = x, A⁻ = x, HA = C − x가 남아요. // Starting from C, if x splits: H⁺ = x, A⁻ = x, HA = C − x.
% Ka = {x × x|C − x} :: 평형 상수에 그대로 넣어요. // Put these into the equilibrium constant.
% Ka ≈ {x^2|C} :: x가 C의 5%보다 작으면 C − x를 C로 봐도 돼요. 100원에서 1원을 뺀 셈이에요. // If x is under 5% of C, treat C − x as C, like taking 1 cent from a dollar.
% x = √(Ka × C) :: C를 곱하고 제곱근을 씌워요. x가 바로 [H⁺]예요. // Multiply by C and take the root. x is [H⁺].
> 아세트산 0.10 mol/L, Ka = 1.8 × 10⁻⁵: √(1.8 × 10⁻⁶) = 1.3 × 10⁻³, pH = 2.87. 1.3%만 갈라졌으니 어림이 맞아요. // Acetic acid, 0.10 mol/L, Ka = 1.8 × 10⁻⁵: √(1.8 × 10⁻⁶) = 1.3 × 10⁻³, pH = 2.87. Only 1.3% split, so the shortcut is fine.
, x  x^2  C :: 갈라진 농도, 그 제곱, 처음 농도 // concentration that split, its square, starting concentration
#4
? 완충 용액은 어떻게 pH를 지키나요? :: 산을 잡는 A⁻와 염기를 잡는 HA를 둘 다 넉넉히 갖고 있어요. H⁺가 들어오면 A⁻가 붙잡고, OH⁻가 들어오면 HA가 H⁺를 내줘요. 비만 조금 바뀌고, pH는 비의 로그라서 거의 움직이지 않아요. // How does a buffer hold its pH? :: It has plenty of A⁻ to catch acid and HA to catch base. Added H⁺ is taken by A⁻; added OH⁻ gets H⁺ from HA. Only the ratio changes a little, and pH depends on its logarithm, so it hardly moves.
= pH = pKa + log{[A⁻]|[HA]} :: 헨더슨-하셀바흐 식 // Henderson–Hasselbalch equation
" 약산의 평형 상수에 로그를 씌운 것뿐이에요. // It is just the weak-acid constant with logs taken.
% Ka = {[H⁺][A⁻]|[HA]} :: HA ⇌ H⁺ + A⁻의 평형 상수예요. // The equilibrium constant of HA ⇌ H⁺ + A⁻.
% [H⁺] = Ka × {[HA]|[A⁻]} :: [HA]를 곱하고 [A⁻]로 나눠 [H⁺]만 남겨요. // Multiply by [HA] and divide by [A⁻] to isolate [H⁺].
% −log[H⁺] = −log Ka − log{[HA]|[A⁻]} :: 양쪽에 −log를 씌워요. 곱의 로그는 합이에요. // Take −log of both sides; the log of a product is a sum.
% −log{[HA]|[A⁻]} = log{[A⁻]|[HA]} :: 분수를 뒤집으면 로그의 부호가 바뀌어요. log ½ = −log 2처럼요. // Flipping a fraction changes the log's sign, as log ½ = −log 2.
% pH = pKa + log{[A⁻]|[HA]} :: −log Ka를 pKa로 줄여 써요. // Write −log Ka as pKa.
> 아세트산과 아세트산 이온이 0.20씩이면 pH = 4.74 + log 1 = 4.74. H⁺ 0.02가 들어오면 0.18/0.22, 4.74 − 0.09 = 4.65로 조금만 변해요. // With 0.20 each of acetic acid and acetate, pH = 4.74 + log 1 = 4.74. Add 0.02 of H⁺: 0.18/0.22 gives 4.74 − 0.09 = 4.65, a small change.
= Ksp = [Ag⁺][Cl⁻] = s^2 :: 용해도곱과 용해도 // Solubility product and solubility
" 거의 안 녹는 소금도 조금은 녹아 평형을 이뤄요. // Even an "insoluble" salt dissolves slightly and reaches equilibrium.
% AgCl(s) ⇌ Ag⁺ + Cl⁻ :: 고체가 있는 한 녹고 가라앉기를 되풀이해요. // While solid remains, it keeps dissolving and settling.
% K = [Ag⁺][Cl⁻] = Ksp :: 순수한 고체 AgCl은 식에서 빼니 분모가 없어요. // The pure solid is left out, so there is no bottom.
% [Ag⁺] = [Cl⁻] = s :: s mol/L가 녹으면 1 : 1로 갈라져 둘 다 s예요. // If s mol/L dissolves it splits 1 : 1, so both are s.
% Ksp = s^2 → s = √(Ksp) :: 곱하면 s²이니 제곱근을 씌워요. // The product is s², so take the root.
> Ksp = 1.8 × 10⁻¹⁰이면 s = 1.3 × 10⁻⁵ mol/L예요. // Ksp = 1.8 × 10⁻¹⁰ gives s = 1.3 × 10⁻⁵ mol/L.
* 이온의 곱 Q가 Ksp보다 크면 앙금이 생겨요. PbCl₂처럼 1 : 2면 [Cl⁻] = 2s라 Ksp = s × (2s)² = 4s³이에요. // If the ion product Q exceeds Ksp, a precipitate forms. For 1 : 2 salts such as PbCl₂, [Cl⁻] = 2s and Ksp = s × (2s)² = 4s³.
, s ; s^2  2s  4s³ :: 녹은 농도, 그 제곱과 배수 // dissolved concentration, its square and multiples
, Q :: 지금 농도로 구한 이온의 곱 // ion product at present concentrations
#5
? 물은 산인가요, 염기인가요? :: 상대에 따라 둘 다 돼요. 염산에게서는 H⁺를 받아 염기로, 암모니아에게는 H⁺를 주어 산으로 행동해요. 브뢴스테드-로리의 뜻에서 산과 염기는 이름표가 아니라 역할이에요. // Is water an acid or a base? :: Either, depending on its partner. It takes H⁺ from hydrochloric acid (a base) and gives H⁺ to ammonia (an acid). In the Brønsted–Lowry view these are roles, not labels.
= Ka × Kb = Kw :: 짝산과 짝염기의 관계 // Conjugate acid and base
" 산이 셀수록 그 짝염기는 약해요. // The stronger an acid, the weaker its conjugate base.
% Ka = {[H⁺][A⁻]|[HA]} :: 산 HA가 H⁺를 내놓는 정도예요. // How readily HA gives up H⁺.
% Kb = {[HA][OH⁻]|[A⁻]} :: 짝염기 A⁻가 물에서 H⁺를 빼앗는 반응 A⁻ + H₂O ⇌ HA + OH⁻의 상수예요. // The constant for the conjugate base taking H⁺ from water: A⁻ + H₂O ⇌ HA + OH⁻.
% Ka × Kb = {[H⁺][A⁻]|[HA]} × {[HA][OH⁻]|[A⁻]} :: 두 식을 곱해요. // Multiply the two.
% = [H⁺][OH⁻] = Kw :: 위아래에 있는 [HA]와 [A⁻]가 모두 지워져요. // [HA] and [A⁻] appear top and bottom and cancel.
> 아세트산 Ka = 1.8 × 10⁻⁵이면 아세트산 이온 Kb = 1.0 × 10⁻¹⁴ ÷ 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰. // Acetic acid has Ka = 1.8 × 10⁻⁵, so acetate has Kb = 1.0 × 10⁻¹⁴ ÷ 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰.
! 서로 짝인 산과 염기에만 써요. 아무 산과 아무 염기를 곱하면 안 돼요. // Use it only for a conjugate pair, not for any acid with any base.

@sch4u-f
#1
? 산소가 없는데도 산화라고 하나요? :: 처음에는 산소와 붙는 것을 산화라 불렀지만, 핵심은 전자를 잃는 것이었어요. 산소가 전자를 잘 빼앗아서 그렇게 보였을 뿐이에요. 그래서 나트륨이 염소에게 전자를 줘도 산화예요. // Is it oxidation without oxygen? :: The word first meant joining oxygen, but the essence is losing electrons; oxygen is just good at taking them. Sodium giving an electron to chlorine is oxidation too.
= Mn + 4 × (−2) = −1 :: 산화수 구하기 // Finding an oxidation number
" 산화수를 모두 더하면 전체 전하가 돼야 해요. // Oxidation numbers must add to the overall charge.
% MnO₄⁻ → −1 :: 이온 전체의 전하는 −1이에요. // The whole ion has charge −1.
% O → −2 :: 산소는 화합물에서 거의 늘 −2예요. 전자 2개를 가져가려 하니까요. // Oxygen is nearly always −2, since it tends to take 2 electrons.
% x + 4 × (−2) = −1 :: 망가니즈의 산화수를 x라 하고 더해요. // Let manganese be x and add.
% x = −1 + 8 = +7 :: 양쪽에 8을 더해요. // Add 8 to both sides.
> 산성에서 Mn²⁺로 바뀌면 +7 → +2, 전자 5개를 얻은 환원이에요. // Turning into Mn²⁺ in acid, it goes from +7 to +2: reduction, gaining 5 electrons.
, x :: 모르는 산화수 // the unknown oxidation number
= MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O :: 산성 용액의 반쪽 반응 맞추기 // Balancing a half-reaction in acid
" O는 물로, H는 H⁺로, 전하는 전자로, 이 순서면 늘 풀려요. // Fix O with water, H with H⁺, charge with electrons, in that order.
% MnO₄⁻ → Mn²⁺ :: Mn은 양쪽에 1개씩이에요. // Mn is 1 on each side.
% MnO₄⁻ → Mn²⁺ + 4H₂O :: 왼쪽에 O가 4개이니 오른쪽에 물 4개를 넣어요. 물속이라 물은 얼마든지 있어요. // 4 O on the left, so add 4 waters on the right. In solution water is plentiful.
% MnO₄⁻ + 8H⁺ → Mn²⁺ + 4H₂O :: 물 4개에 H가 8개이니 왼쪽에 H⁺ 8개를 넣어요. // 4 waters hold 8 H, so add 8 H⁺ on the left.
% −1 + 8 = +7, +2 → 5e⁻ :: 왼쪽 전하는 +7, 오른쪽은 +2예요. 왼쪽에 전자 5개를 넣어 +2로 맞춰요. // Left charge is +7, right is +2. Add 5 electrons on the left to match.
> 전하 −1 + 8 − 5 = +2, 맞아요. 전자 수 5가 산화수의 변화 7 − 2와도 같아요. // Charge: −1 + 8 − 5 = +2, correct. The 5 electrons also equal the change 7 − 2.
! 두 반쪽 반응을 더할 때는 전자 수가 같아지게 몇 배 한 뒤 전자를 지워요. // When adding two half-reactions, scale them so the electrons cancel.
#2
? 염다리는 왜 꼭 있어야 하나요? :: 전자가 빠져나간 쪽은 +가, 들어온 쪽은 −가 쌓여 곧 전자의 흐름이 막혀요. 염다리의 이온이 양쪽으로 가서 전하를 비겨 줘야 전류가 계속 흘러요. // Why is a salt bridge needed? :: Charge would build up, + where electrons leave and − where they arrive, and stop the flow at once. Ions from the bridge move in to balance it.
= E°전지 = E°환원전극 − E°산화전극 // E°cell = E°cathode − E°anode :: 표준 전지 전위 // Standard cell potential
" 전자를 당기는 두 힘의 차이가 전압이에요. // Voltage is the difference between two pulls on electrons.
% Cu²⁺ + 2e⁻ → Cu : +0.34 V, Zn²⁺ + 2e⁻ → Zn : −0.76 V :: 표에는 모두 환원(전자를 얻는 쪽)으로 적혀 있어요. 클수록 전자를 세게 당겨요. // Tables list everything as reduction. A larger value pulls electrons harder.
% Zn → Zn²⁺ + 2e⁻ : +0.76 V :: 구리가 이기니 아연은 거꾸로 산화돼요. 뒤집으면 부호가 바뀌어요. // Copper wins, so zinc runs backward as oxidation, and the sign flips.
% E°전지 = 0.34 + 0.76 = 1.10 V // E°cell = 0.34 + 0.76 = 1.10 V :: 두 전위를 더해요. // Add the two.
% 0.34 + 0.76 = 0.34 − (−0.76) :: 뒤집어 더하는 것은 표의 값을 그대로 빼는 것과 같아요. 그래서 '환원전극 − 산화전극' 식이 돼요. // Flipping and adding equals subtracting the table value. Hence cathode − anode.
> 1.10 V, 다니엘 전지의 값이에요. 양수라 저절로 전기가 생겨요. // 1.10 V, the Daniell cell. It is positive, so it makes electricity by itself.
! 식을 2배 해도 E°는 2배 하지 않아요. 전압은 전하 1 C마다의 에너지라서 에너지와 전하가 함께 2배가 되면 그대로예요. // Doubling an equation does not double E°. Voltage is energy per coulomb, and both double together.
#3
? 전기 분해와 갈바니 전지는 어떻게 반대인가요? :: 갈바니 전지는 저절로 일어나는 반응에서 전기를 얻고, 전기 분해는 전기를 넣어 저절로 안 되는 반응을 밀어붙여요. 휴대폰 전지는 쓸 때 갈바니 전지, 충전할 때 전기 분해예요. // How is electrolysis the reverse of a galvanic cell? :: A galvanic cell gets electricity from a spontaneous reaction; electrolysis uses electricity to force one that is not. A phone battery is galvanic in use and electrolytic while charging.
= m = {ItM|zF} :: 패러데이의 전기 분해 법칙 // Faraday's law of electrolysis
" 흘려보낸 전자의 수를 세면 달라붙은 금속의 질량을 알 수 있어요. // Count the electrons sent through to find the mass of metal deposited.
% Q = It :: 1초에 I 쿨롱씩 t초 동안 흘러요. // I coulombs each second for t seconds.
% F = 6.02 × 10^23 × 1.602 × 10^(−19) = 96 500 C/mol :: 전자 1몰의 전하예요. 개수에 하나의 전하를 곱했어요. // Charge on one mole of electrons: number times charge each.
% n(e⁻) = {Q|F} = {It|F} :: 전체 전하를 1몰의 전하로 나누면 전자의 몰 수예요. // Total charge ÷ charge per mole gives moles of electrons.
% n = {n(e⁻)|z} = {It|zF} :: Cu²⁺ + 2e⁻ → Cu처럼 금속 하나에 전자 z개가 들면 z로 나눠요. // If each metal atom takes z electrons, as 2 in Cu²⁺ + 2e⁻ → Cu, divide by z.
% m = nM = {ItM|zF} :: 몰 질량을 곱해 질량으로 바꿔요. // Multiply by molar mass.
> 구리, 5.00 A, 1시간(3600 s): 5.00 × 3600 × 63.55 ÷ (2 × 96 500) = 5.93 g. // Copper, 5.00 A for 1 h (3600 s): 5.00 × 3600 × 63.55 ÷ (2 × 96 500) = 5.93 g.
! 시간은 초로, z는 이온의 전하로 넣어요. 은(Ag⁺)은 1, 알루미늄(Al³⁺)은 3이에요. // Use seconds for time and the ion's charge for z: 1 for Ag⁺, 3 for Al³⁺.
, z ; zF  ItM ; M ; m ; n :: 금속 원자 하나에 드는 전자 수, 식에 나오는 곱, 몰 질량, 질량, 몰 수 // electrons per metal atom, products, molar mass, mass, moles
#4
? 철은 왜 소금기 있는 곳에서 빨리 녹스나요? :: 녹은 작은 전지예요. 한 자리에서 철이 전자를 내놓고, 다른 자리에서 산소가 그 전자를 받아요. 소금물은 이온을 실어 날라 염다리 구실을 하니 전류가 잘 흘러 빨리 녹슬어요. // Why does iron rust faster near salt? :: Rusting is a tiny cell. Iron gives electrons at one spot and oxygen takes them at another. Salt water carries ions like a salt bridge, so current flows easily.
= 4Fe + 3O₂ → 2Fe₂O₃ :: 녹의 반응식 세우기 // Building the rust equation
" 철이 잃은 전자와 산소가 얻은 전자의 수가 같아야 해요. // Electrons lost by iron must equal those gained by oxygen.
% Fe → Fe³⁺ + 3e⁻ :: 철은 끝까지 가면 전자 3개를 잃어요. 먼저 Fe²⁺가 됐다가 더 산화돼요. // In the end iron loses 3 electrons, passing through Fe²⁺.
% O₂ + 4e⁻ → 2O²⁻ :: 산소 분자는 원자마다 2개, 모두 4개를 얻어요. // An oxygen molecule gains 2 per atom: 4.
% 4Fe → 12e⁻, 3O₂ ← 12e⁻ :: 3과 4의 최소공배수 12로 맞춰요. 철에 4배, 산소에 3배예요. // Match at 12, the least common multiple of 3 and 4: iron × 4, oxygen × 3.
% 4Fe + 3O₂ → 2Fe₂O₃ :: Fe³⁺ 4개와 O²⁻ 6개가 모여 Fe₂O₃ 2개예요. 실제 녹에는 물도 붙어 있어요(Fe₂O₃·xH₂O). // 4 Fe³⁺ and 6 O²⁻ make 2 Fe₂O₃. Real rust also holds water (Fe₂O₃·xH₂O).
> 철 1.0 g이 다 녹슬면 159.7 ÷ (2 × 55.85) = 1.43 g이 돼요. 산소가 붙어 무거워져요. // 1.0 g of iron rusts to 159.7 ÷ (2 × 55.85) = 1.43 g. Added oxygen makes it heavier.
! 아연을 붙여 두면 아연이 먼저 전자를 내줘(−0.76 V < −0.44 V) 철을 지켜요. 구리를 붙이면 철이 먼저 나가 더 빨리 녹슬어요. // Attached zinc gives electrons first (−0.76 V < −0.44 V) and protects iron. Copper does the opposite and iron rusts faster.
, x :: 물의 개수 (정해져 있지 않음) // number of waters (not fixed)
#5
? 전극 하나의 전위는 왜 따로 잴 수 없나요? :: 전압계는 늘 두 점의 차이만 재요. 산의 높이를 바다를 0으로 정해 말하듯, 수소 전극을 0으로 정하고 나머지를 거기에 견줘요. 다른 것을 0으로 골라도 차이는 똑같아요. // Why can't one electrode be measured alone? :: A voltmeter only reads differences. As mountains are measured from sea level, the hydrogen electrode is set to 0. Choosing another zero would leave every difference the same.
= 0.76 = 0.00 − E° :: 아연의 표준 전위 재기 // Measuring zinc's potential
" 값을 정해 둔 수소와 짝지어, 전압계가 보여 준 차이로 모르는 쪽을 구해요. // Pair the unknown with hydrogen, whose value is set, and work back from the reading.
% 2H⁺ + 2e⁻ → H₂ : 0.00 V :: 약속으로 정한 기준이에요. // The agreed zero.
% E°전지 = 0.76 V // E°cell = 0.76 V :: 아연과 수소 전극을 이으니 0.76 V가 나오고, 전자는 아연에서 수소로 흘러요. // Joined to hydrogen, zinc gives 0.76 V, with electrons flowing from zinc to hydrogen.
% 0.76 = E°(수소) − E°(아연) // 0.76 = E°(hydrogen) − E°(zinc) :: 전자를 받는 수소가 환원전극, 내놓는 아연이 산화전극이에요. // Hydrogen receives electrons (cathode); zinc gives them (anode).
% E°(아연) = 0.00 − 0.76 = −0.76 V // E°(zinc) = 0.00 − 0.76 = −0.76 V :: 옮겨서 풀어요. 음수는 수소보다 전자를 약하게 당긴다는 뜻이에요. // Rearrange. Negative means it pulls electrons less than hydrogen does.
> 이 값으로 구리와의 전압을 맞혀 보면 0.34 − (−0.76) = 1.10 V로 실험과 같아요. // It predicts 0.34 − (−0.76) = 1.10 V with copper, as measured.
, E°(수소)  E°(아연) :: 수소 전극과 아연 전극의 표준 전위 // E°(hydrogen)  E°(zinc) :: standard potentials of hydrogen and zinc
`);
