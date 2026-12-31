/* 개념 더 깊이와 수식 완전 풀이: SBI4U. 쓰는 형식은 js/prove.js 첫머리 */
(globalThis.PROVE = globalThis.PROVE || []).push(String.raw`
@sbi4u-b
#1
? 녹말과 셀룰로스는 둘 다 포도당인데 왜 하나만 먹을 수 있나요? :: 포도당을 잇는 방향이 달라요. 녹말은 α 연결이라 사슬이 돌돌 말리고 우리 효소가 맞물려요. 셀룰로스는 β 연결이라 포도당이 하나씩 뒤집혀 곧은 섬유가 되고, 맞는 효소가 우리에게 없어요. 재료가 같아도 모양이 기능을 정해요. // Starch and cellulose are both glucose, so why can we digest only one? :: The links face different ways. Starch's α links coil and fit our enzymes. Cellulose's β links flip every other glucose, making straight fibres that our enzymes do not fit. Same material, but shape decides function.
? 지방은 왜 탄수화물보다 에너지가 많나요? :: 산소가 이미 많이 붙은 분자는 조금 탄 장작과 같아요. 지방은 거의 C-H로만 되어 있어 산소와 결합할 여지가 많아 1 g에 약 37 kJ, 탄수화물은 17 kJ를 내요. // Why does fat hold more energy than carbohydrate? :: A molecule already full of oxygen is like partly burned wood. Fat is almost all C-H bonds with much left to oxidize: about 37 kJ per gram against 17 for carbohydrate.
= 물 분자 수 = n − 1 // water molecules = n − 1 :: 탈수 합성에서 나오는 물 // Water released in dehydration synthesis
" 구슬 n개를 이으면 이음매가 n − 1개, 이음매마다 물이 하나예요. // Joining n beads takes n − 1 links, and each link releases one water.
% 2개 → 이음매 1, 3개 → 이음매 2 // 2 units → 1 link, 3 units → 2 links :: 작은 수로 세어 보면 규칙이 보여요. 울타리 기둥 3개 사이가 2칸인 것과 같아요. // Count small cases: like 3 fence posts with 2 gaps.
% n개 → 이음매 n − 1 // n units → n − 1 links :: 첫 단위는 혼자 놓이고, 그 뒤로 하나 붙일 때마다 이음매가 하나씩 늘어요. // The first unit stands alone; each one added brings one link.
% -OH + H- → -O- + H₂O :: 이음매 하나를 만들 때 OH와 H가 빠져 물 한 분자가 돼요. // Making a link removes OH and H as one water.
% M = nM₁ − 18.0(n − 1) :: 그래서 큰 분자의 질량은 조각의 합에서 빠진 물만큼 가벼워요. // So the large molecule weighs the sum of the parts minus the lost water.
> 아미노산 3개(글라이신 75.0 g/mol)를 이으면 225.0 − 2 × 18.0 = 189.0 g/mol이에요. // Three glycines (75.0 g/mol) join to 225.0 − 2 × 18.0 = 189.0 g/mol.
! 고리로 이으면 끝도 붙으니 이음매가 n개예요. 끝이 있는 사슬일 때만 n − 1이에요. // In a ring the ends join too, giving n links. n − 1 is for open chains.
, n  M  M₁  nM₁ :: 이은 조각의 수, 큰 분자의 몰 질량, 조각의 몰 질량, 조각들의 합 // number of units, molar mass of the product, of one unit, and of all units
, -O- :: 조각 사이의 산소 이음 // the oxygen link between units
#2
? 아미노산 하나가 바뀌었을 뿐인데 왜 큰 병이 되나요? :: 3차 구조는 곁가지끼리의 밀고 당김으로 정해져요. 낫 모양 적혈구 병은 물을 좋아하는 글루탐산 하나가 물을 싫어하는 발린으로 바뀐 거예요. 그 자리가 다른 헤모글로빈에 달라붙어 긴 섬유가 되고 적혈구가 휘어요. // Why can one changed amino acid cause serious disease? :: Side chains pushing and pulling set the 3D shape. In sickle cell disease one water-loving glutamic acid becomes water-fearing valine. That spot sticks to other hemoglobins, forming fibres that bend the cell.
? 네 단계 구조를 줄에 비유하면? :: 1차는 구슬을 꿴 순서, 2차는 줄이 용수철이나 병풍처럼 규칙적으로 접힌 부분, 3차는 그 줄 전체가 뭉친 모양, 4차는 뭉치 여러 개를 맞춘 거예요. 1차가 정해지면 나머지는 대부분 저절로 정해져요. // Can I picture the four levels as string? :: Primary is the order of beads, secondary the regular coils and pleats, tertiary the whole string balled up, quaternary several balls fitted together. The primary order mostly determines the rest.
? 달걀은 식혀도 왜 날달걀로 돌아가지 않나요? :: 풀린 사슬의 물을 싫어하는 부분이 서로 엉켜 덩어리가 됐기 때문이에요. 순서(1차 구조)는 그대로지만 엉킨 실타래가 저절로 풀리지 않아요. 약하게 풀린 어떤 단백질은 되돌아오기도 해요. // Why doesn't a boiled egg turn raw when cooled? :: The unfolded chains' water-fearing parts tangle into clumps. The order is intact but the knot does not undo itself. Some gently unfolded proteins can refold.
#3
? 효소는 언덕을 어떻게 낮추나요? :: 기질을 알맞은 방향으로 나란히 붙잡고, 결합을 살짝 비틀어 끊어지기 쉽게 하고, 산이나 염기 노릇을 하는 곁가지를 곁에 대 줘요. 우연히 부딪칠 일을 작업대 위에 올려 주는 셈이에요. ΔG는 바꾸지 못해요. // How does an enzyme lower the hill? :: It holds substrates in the right position, strains bonds so they break easily, and brings acidic or basic side chains close. It is a workbench instead of a chance collision. It does not change ΔG.
? 기질을 많이 넣으면 왜 속도가 더 안 늘어나나요? :: 효소의 자리가 모두 차면 계산대가 꽉 찬 가게와 같아요. 손님이 더 와도 처리하는 속도는 그대로예요. 이때의 속도가 최대 속도이고, 더 빠르게 하려면 효소를 늘려야 해요. // Why does the rate level off with more substrate? :: Once every active site is busy, it is like a shop with all checkouts full. More customers do not speed it up. That is the maximum rate; only more enzyme raises it.
? 경쟁적 저해제인지 그래프로 어떻게 알아보나요? :: 기질을 아주 많이 넣었을 때 원래 최대 속도에 다가가면 경쟁적이에요. 기질이 수로 밀어낼 수 있으니까요. 끝까지 낮은 채로 평평해지면 비경쟁적이에요. 효소 일부가 아예 고장 난 것과 같아요. // How can I spot a competitive inhibitor on a graph? :: If plenty of substrate brings the rate back near the normal maximum, it is competitive, since substrate can outnumber it. If it stays flat below, it is non-competitive, as if some enzyme were broken.
#4
? 산소는 그냥 지나가는데 Na⁺는 왜 못 지나가나요? :: 막의 가운데는 기름층이에요. 산소는 전하가 없고 작아 기름에 섞여 지나가요. Na⁺는 물 분자들이 전하를 감싸 붙들고 있어, 기름에 들어가려면 그 물을 다 떼어 내야 해서 에너지가 많이 들어요. // Why can O₂ cross but not Na⁺? :: The middle of the membrane is oily. Small, uncharged O₂ mixes in. Na⁺ is wrapped in water molecules and would have to shed them to enter oil, which costs much energy.
? 삼투의 방향은 어떻게 기억하나요? :: 물도 많은 쪽에서 적은 쪽으로 가요. 소금이 진한 쪽은 물이 '적은' 쪽이에요. 그래서 물은 진한 쪽으로 가요. 짠 음식을 먹으면 세포에서 물이 빠져나와 목이 말라요. // How do I remember the direction of osmosis? :: Water too goes from more to less. The salty side has less water, so water moves to the concentrated side. Salty food draws water from your cells and makes you thirsty.
? Na⁺/K⁺ 펌프는 왜 그렇게 에너지를 쓰나요? :: 안팎의 이온 차이는 물을 채워 둔 댐과 같아요. 신경 신호를 보내고 포도당을 함께 들여오는 일이 이 댐을 써요. 이온은 계속 새기 때문에 쉬는 동안에도 몸이 쓰는 에너지의 5분의 1 넘게 펌프에 들어가요. // Why spend so much energy on the Na⁺/K⁺ pump? :: The ion difference is like water behind a dam. Nerve signals and glucose uptake run on it. Ions keep leaking, so the pumps use over a fifth of your resting energy.
#5
? 단백질은 어떻게 가야 할 곳을 아나요? :: 단백질 사슬 앞쪽의 짧은 아미노산 줄이 주소표예요. 이 표가 있으면 리보솜이 소포체에 붙어 안으로 밀어 넣어요. 골지체는 당을 붙이거나 자르며 우체국처럼 분류해 소포에 담아 보내요. // How does a protein know where to go? :: A short stretch at its start is an address label. With it, the ribosome docks on the ER and threads the chain in. The Golgi trims and tags it like a post office and ships it in vesicles.
? 산화와 환원을 헷갈리지 않으려면? :: 잃으면 산화, 얻으면 환원이에요. 전자는 −라서 얻으면 산화수가 '줄어드니' 환원(reduction)이에요. 세포에서는 H가 붙으면 전자도 따라오므로 NAD⁺ → NADH는 환원이에요. // How do I keep oxidation and reduction straight? :: OIL RIG: oxidation is loss, reduction is gain. Electrons are negative, so gaining them reduces the oxidation number. In cells electrons travel with H, so NAD⁺ → NADH is reduction.
? 리소좀이 터지면 세포가 녹지 않나요? :: 조금 터져도 괜찮아요. 그 효소는 pH 5쯤에서만 잘 일하는데 세포질은 7.2라 거의 멈춰요. 한꺼번에 많이 터지면 세포가 죽어요. 위험한 도구를 방에 가두고 그 방에서만 켜지게 한 이중 안전장치예요. // If a lysosome bursts, does the cell dissolve? :: A small leak is fine: its enzymes work near pH 5, and cytoplasm at 7.2 nearly stops them. Many bursting at once does kill the cell. It is a double lock: walled in, and active only inside.

@sbi4u-c
#1
? 결합을 '끊는데' 왜 에너지가 나오나요? :: 끊는 일 자체에는 에너지가 들어요. ATP는 물과 만나 ADP와 인산이 되는데, 새로 생긴 쪽의 결합이 더 튼튼하고 −전하끼리의 밀침도 줄어요. 쓴 것보다 받은 것이 많아 그 차이가 나오는 거예요. // If breaking bonds costs energy, why does ATP release it? :: The breaking does cost energy. But ATP reacts with water to form ADP and phosphate, whose bonds are stronger and whose negative charges repel less. More is gained than spent, and the difference comes out.
= ΔG_전체 = ΔG₁ + ΔG₂ // ΔG_total = ΔG₁ + ΔG₂ :: 반응 묶기 (공액) // Coupling reactions
" 혼자서는 못 가는 반응도 더 크게 내려가는 반응과 묶으면 가요. // A reaction that cannot go alone can go when tied to a bigger downhill one.
% 포도당 + Pi → 포도당-6-인산 + H₂O: +14 // glucose + Pi → glucose-6-phosphate + H₂O: +14 :: 오르막이라 저절로 일어나지 않아요. 단위는 kJ/mol이에요. // Uphill, so it does not go by itself. Units are kJ/mol.
% ATP + H₂O → ADP + Pi: −30.5 :: 크게 내려가는 반응이에요. // Steeply downhill.
% 포도당 + ATP → 포도당-6-인산 + ADP // glucose + ATP → glucose-6-phosphate + ADP :: 두 식을 더하면 양쪽의 Pi와 H₂O가 지워져요. 진짜로는 인산이 물을 거치지 않고 바로 옮겨 가요. // Add them; Pi and H₂O cancel. In the cell the phosphate passes directly.
% ΔG = +14 + (−30.5) = −16.5 :: ΔG도 헤스 법칙처럼 더할 수 있어요. 처음과 끝만으로 정해지기 때문이에요. // ΔG values add, as in Hess's law, because they depend only on start and end.
> −16.5는 음수라 저절로 일어날 수 있어요. // −16.5 is negative, so it can proceed.
! 따로따로 일어나면 에너지는 열로 사라져요. 효소가 두 일을 한자리에서 묶어 줘야 해요. // If they happen separately, the energy is lost as heat. An enzyme must join the two in one place.
, ΔG ; ΔG₁  ΔG₂ ; ΔG_전체 ; Pi ; ADP :: 쓸 수 있는 에너지의 변화, 두 반응의 값, 합, 무기 인산, 인산이 두 개 남은 것 // ΔG ; ΔG₁  ΔG₂ ; ΔG_total ; Pi ; ADP :: change in usable energy, its value for each reaction, their sum, inorganic phosphate, ATP after losing one phosphate
#2
? 왜 한 번에 태우지 않나요? :: 종이에 불을 붙이듯 한 번에 태우면 거의 다 열이 돼 세포가 상해요. 폭포를 여러 단의 물레방아로 나누듯, 조금씩 내려오며 단마다 에너지를 받아 두어요. // Why not burn glucose all at once? :: Burned at once, almost all would be heat and would harm the cell. Like splitting a waterfall into many water wheels, stepping down lets the cell catch energy at each step.
? 수소 이온의 댐은 어떻게 ATP를 만드나요? :: 전자가 전달계를 따라 내려오며 준 에너지로 H⁺를 막 사이 공간에 퍼 올려요. 가득 찬 H⁺가 ATP 합성 효소라는 좁은 문으로 돌아오면서 회전축을 돌리고, 그 힘으로 ADP에 인산을 붙여요. 정말로 도는 작은 터빈이에요. // How does the H⁺ dam make ATP? :: Energy from electrons moving down the chain pumps H⁺ across the membrane. The crowded H⁺ flows back through ATP synthase, spins its rotor, and the motion attaches phosphate to ADP. It is a real rotating turbine.
= 10 × 2.5 + 2 × 1.5 + 4 = 32 :: 포도당 1개의 ATP 세기 // Counting ATP from one glucose
" 단계마다 나온 것을 표로 모아 ATP로 바꿔요. // Collect what each stage makes and convert to ATP.
% 해당 과정: 2 ATP, 2 NADH // glycolysis: 2 ATP, 2 NADH :: 4개를 만들고 2개를 먼저 썼으니 남는 것은 2개예요. // It makes 4 but spends 2 first, leaving 2.
% 피루브산 산화: 2 NADH // pyruvate oxidation: 2 NADH :: 피루브산이 2개라 하나씩, 모두 2개예요. // One for each of the 2 pyruvates.
% 크렙스 회로: 2 ATP, 6 NADH, 2 FADH₂ // Krebs cycle: 2 ATP, 6 NADH, 2 FADH₂ :: 포도당 하나에 회로가 두 바퀴 돌아요. // The cycle turns twice per glucose.
% NADH = 2 + 2 + 6 = 10, FADH₂ = 2, ATP = 2 + 2 = 4 :: 종류끼리 더해요. // Add by type.
% 10 × 2.5 + 2 × 1.5 = 28 :: NADH 하나는 ATP 약 2.5개, FADH₂는 전자를 더 아래에서 넣어 약 1.5개예요. // Each NADH gives about 2.5 ATP; FADH₂ enters lower and gives about 1.5.
% 28 + 4 = 32 :: 바로 만든 4개를 더해요. // Add the 4 made directly.
> 세포에 따라 30~32예요. 예전 책의 36~38은 NADH를 3, FADH₂를 2로 어림한 값이에요. // The range is 30–32 depending on the cell. Older books' 36–38 rounded NADH to 3 and FADH₂ to 2.
#3
? 발효의 목적이 ATP가 아니라면 무엇인가요? :: NAD⁺를 되찾는 거예요. 해당 과정은 NAD⁺라는 빈 수레가 있어야 돌아요. 산소가 없으면 수레를 비울 곳이 없어 모두 짐을 실은 채 멈춰요. 발효는 그 짐을 피루브산에 부려 수레를 비워 줘요. // If not ATP, what is fermentation for? :: Getting NAD⁺ back. Glycolysis needs these empty carts. Without oxygen there is nowhere to unload and it stops. Fermentation unloads onto pyruvate, emptying the carts.
? 발효는 얼마나 손해인가요? :: 포도당 하나에 ATP가 2개뿐이라 32개의 약 6%예요. 하지만 100배 가까이 빨리 돌릴 수 있어서 전력 질주처럼 짧고 센 운동에는 쓸모가 있어요. // How wasteful is fermentation? :: Only 2 ATP per glucose, about 6% of 32. But it can run nearly 100 times faster, so it suits short, hard bursts such as a sprint.
? 빵이 부풀 때와 근육이 지칠 때의 발효는 무엇이 다른가요? :: 효모는 피루브산에서 CO₂를 떼어 낸 뒤 전자를 주어 에탄올을 만들어요. 그 CO₂가 빵을 부풀려요. 우리 근육은 CO₂를 떼지 않고 바로 전자를 주어 젖산을 만들어요. 운동 뒤 며칠 가는 근육통은 젖산이 아니라 근육의 작은 상처 때문이에요. // How do rising bread and tired muscles differ? :: Yeast removes CO₂ from pyruvate, then adds electrons to make ethanol; the CO₂ raises bread. Our muscles add electrons directly, making lactate. Soreness days later comes from tiny muscle damage, not lactate.
#4
? 산소가 CO₂가 아니라 물에서 나왔다는 것을 어떻게 알았나요? :: 1941년 무거운 산소(¹⁸O)로 표시한 물을 조류에게 주니 나온 산소가 무거웠어요. CO₂에 표시했을 때는 나온 산소가 무겁지 않았어요. 표시한 원자를 따라가는 방법이에요. // How do we know the O₂ comes from water? :: In 1941 algae given water labelled with heavy oxygen (¹⁸O) released heavy O₂. With labelled CO₂ they did not. Following labelled atoms settles it.
? 명반응과 캘빈 회로는 어떻게 서로 기대나요? :: 명반응은 빛으로 ATP와 NADPH라는 충전된 전지를 만들고, 캘빈 회로는 그 전지로 CO₂를 당으로 바꾼 뒤 빈 전지를 돌려줘요. 어두워지면 충전이 끊겨 캘빈 회로도 곧 멈춰요. // How do the two stages depend on each other? :: Light reactions charge the batteries ATP and NADPH; the Calvin cycle spends them to turn CO₂ into sugar and returns them empty. In the dark, charging stops and the cycle soon does too.
= 3CO₂ + 9ATP + 6NADPH → G3P :: 캘빈 회로의 셈 // The Calvin cycle's budget
" 탄소의 개수를 따라가면 왜 세 번 돌아야 당 조각 하나가 남는지 보여요. // Follow the carbons to see why three turns leave one sugar piece.
% 3 × 1C + 3 × 5C = 18C :: CO₂ 3개가 탄소 5개짜리 RuBP 3개에 붙어요. // Three CO₂ join three 5-carbon RuBP.
% 18C = 6 × 3C :: 곧 갈라져 탄소 3개짜리(3-PGA)가 6개 돼요. // They split at once into six 3-carbon molecules (3-PGA).
% 6 ATP + 6 NADPH :: 6개를 저마다 G3P로 올리는 데 하나씩 들어요. // Raising each of the six to G3P takes one of each.
% 6 × 3C − 1 × 3C = 15C = 3 × 5C :: G3P 하나는 밖으로 나가고, 남은 5개로 RuBP 3개를 되살려요. 이때 ATP 3개가 더 들어요. // One G3P leaves; the other five rebuild three RuBP, costing 3 more ATP.
> 6 + 3 = ATP 9개, NADPH 6개. 포도당 하나는 G3P 2개라 두 배인 ATP 18, NADPH 12가 들어요. // 6 + 3 = 9 ATP and 6 NADPH. Glucose needs 2 G3P, so 18 ATP and 12 NADPH.
, C  G3P  RuBP  3-PGA  NADPH :: 탄소 원자, 회로에서 나오는 당 조각, CO₂를 붙잡는 분자, 처음 생기는 분자, 전자를 나르는 분자 // carbon atoms, the sugar piece made, the CO₂ catcher, the first product, the electron carrier
#5
? 생물은 질서를 만드니 제2법칙을 어기나요? :: 어기지 않아요. 방을 치우면 방은 정돈되지만 우리 몸은 음식을 태워 열을 내보내요. 방과 바깥을 합치면 흐트러짐이 늘었어요. 법칙은 '전체'에 대한 거예요. // Do living things break the second law by making order? :: No. Tidying a room orders the room, but your body burns food and gives off heat. Room plus surroundings became more disordered. The law is about the total.
= ΔG = ΔH − TΔS :: 깁스 자유 에너지 // Gibbs free energy
" 저절로 일어나려면 우주 전체의 무질서도가 늘어야 해요. 그것을 우리 쪽의 값만으로 적은 식이에요. // A change goes by itself only if total disorder grows. This writes that condition using only the system's own values.
% ΔS_전체 = ΔS + ΔS_둘레 > 0 // ΔS_total = ΔS + ΔS_surr > 0 :: 제2법칙이에요. 안쪽과 둘레의 합이 늘어야 해요. // The second law: inside plus surroundings must increase.
% ΔS_둘레 = {−ΔH|T} // ΔS_surr = {−ΔH|T} :: 반응이 열을 내놓으면(ΔH가 음수) 둘레가 그 열을 받아 더 흐트러져요. 이미 뜨거운 둘레라면 효과가 작아 T로 나눠요. // Heat released (negative ΔH) disorders the surroundings. If they are already hot the effect is smaller, so divide by T.
% ΔS − {ΔH|T} > 0 :: 넣어요. // Substitute.
% ΔH − TΔS < 0 :: 양쪽에 −T를 곱해요. 음수를 곱하면 부등호가 뒤집혀요. // Multiply by −T. Multiplying by a negative flips the inequality.
% ΔG = ΔH − TΔS < 0 :: 왼쪽 묶음에 ΔG라는 이름을 붙이면 '음수면 저절로'라는 규칙이 돼요. // Name the left side ΔG and the rule is: negative means it can go by itself.
> 얼음 녹기: ΔH = +6010 J, ΔS = +22.0 J/K. 10 °C(283 K)에서 6010 − 6226 = −216 J이라 녹고, −10 °C(263 K)에서 6010 − 5786 = +224 J이라 안 녹아요. // Melting ice: ΔH = +6010 J, ΔS = +22.0 J/K. At 10 °C (283 K): 6010 − 6226 = −216 J, it melts. At −10 °C (263 K): 6010 − 5786 = +224 J, it does not.
! 저절로 갈 수 있다는 것이 빠르다는 뜻은 아니에요. 종이는 공기 중에서 저절로 타는 쪽이지만 성냥이 없으면 그대로예요. // Able to go does not mean fast. Paper in air favours burning, yet sits unchanged without a match.
, ΔS_전체  ΔS_둘레 ; ΔS ; ΔH ; TΔS ; T :: 전체와 둘레의 무질서도 변화, 안쪽의 무질서도 변화, 드나든 열, 그 곱, 절대 온도 // ΔS_total  ΔS_surr ; ΔS ; ΔH ; TΔS ; T :: total and surroundings' change in disorder, the system's own, heat change, product, absolute temperature

@sbi4u-d
#1
? A는 왜 T와만 짝이 맞나요? :: 두 가지가 맞아야 해요. 첫째, 큰 염기(A, G)와 작은 염기(C, T)가 만나야 사다리의 폭이 고르게 돼요. 둘째, 수소 결합 자리가 A-T는 2개, G-C는 3개로 들어맞아요. 두 조건을 모두 채우는 짝은 이것뿐이에요. // Why does A pair only with T? :: Two things must fit. A large base (A, G) with a small one (C, T) keeps the ladder's width even. And hydrogen-bond positions match: 2 for A-T, 3 for G-C. Only these pairs satisfy both.
? 반보존적 복제는 어떻게 증명했나요? :: 메셀슨과 스탈은 세균을 무거운 질소에서 기른 뒤 가벼운 질소로 옮겼어요. 한 번 복제한 뒤에는 DNA가 모두 중간 무게, 두 번 뒤에는 중간과 가벼운 것이 반반이었어요. 원래 가닥이 하나씩 남아야만 이렇게 돼요. // How was semiconservative replication proved? :: Meselson and Stahl grew bacteria in heavy nitrogen, then moved them to light. After one copy all DNA was medium weight; after two, half medium and half light. That happens only if each new DNA keeps one old strand.
= %A = %T, %G = %C, %A + %G = 50% :: 샤가프의 규칙 // Chargaff's rules
" 하나만 알아도 네 염기의 비율을 모두 알 수 있어요. // One value gives you all four bases.
% A의 수 = T의 수, G의 수 = C의 수 // count of A = count of T, count of G = count of C :: 두 가닥에서 A 맞은편에는 늘 T, G 맞은편에는 늘 C가 있어요. // Opposite every A is a T, and opposite every G a C.
% %A + %T + %G + %C = 100% :: 모두 더하면 전체예요. // All together make the whole.
% 2 × %A + 2 × %G = 100% :: T를 A로, C를 G로 바꿔 써요. // Replace T with A and C with G.
% %A + %G = 50% :: 2로 나눠요. // Divide by 2.
> A가 30%면 T도 30%, G는 50 − 30 = 20%, C도 20%예요. // If A is 30%, T is 30%, G is 50 − 30 = 20% and C is 20%.
! 두 가닥인 DNA에만 맞아요. 한 가닥인 RNA나 일부 바이러스에서는 어긋나요. // Only for double-stranded DNA. Single-stranded RNA and some viruses do not follow it.
#2
? 왜 DNA에서 바로 단백질을 만들지 않나요? :: DNA는 하나뿐인 원본이라 핵에 두고, 필요한 쪽만 mRNA로 복사해 내보내요. 원본이 안전하고, 복사본을 많이 만들면 단백질도 많이 만들고, 필요 없으면 복사본만 버리면 돼요. // Why not make protein straight from DNA? :: DNA is the only original, kept in the nucleus. Copy the needed page as mRNA and send that. The original stays safe, more copies mean more protein, and copies can be thrown away.
? 암호표는 어떻게 읽나요? :: DNA 주형 3′-TAC-5′ → mRNA 5′-AUG-3′ → 메싸이오닌이에요. 표는 mRNA로 찾아요. 한 아미노산에 코돈이 여럿이라 셋째 글자가 바뀌어도 그대로일 때가 많아요. 실수에 강하게 된 암호예요. // How do I use the codon table? :: Template DNA 3′-TAC-5′ gives mRNA 5′-AUG-3′, which is methionine. Look up the mRNA. Most amino acids have several codons, so a changed third letter often makes no difference: the code tolerates errors.
= 4^n ≥ 20 → n = 3 :: 코돈은 왜 세 글자인가 // Why codons have three letters
" 글자 네 개로 스무 가지 이상의 낱말을 만들려면 몇 글자가 필요한지 세요. // How many letters per word do you need for at least 20 words from 4 letters?
% n = 1 → 4 :: 한 글자면 A, U, G, C 네 가지뿐이에요. // One letter: only A, U, G, C.
% n = 2 → 4 × 4 = 16 :: 첫 글자마다 둘째 글자가 4가지예요. 아직 20에 못 미쳐요. // Each first letter has 4 second letters. Still under 20.
% n = 3 → 4 × 4 × 4 = 64 :: 셋이면 넘쳐요. 그래서 셋이 가장 짧은 길이예요. // Three is more than enough, so 3 is the shortest length that works.
% 64 − 3 = 61 → 20 // 64 − 3 = 61 → 20 :: 멈춤 코돈 3개를 빼도 61개가 20가지를 나눠 맡아 평균 3개씩이에요. // Without 3 stop codons, 61 share 20 amino acids, about 3 each.
> 아미노산 100개짜리 단백질의 암호는 300글자에 멈춤 코돈 3글자를 더해 303글자예요. // A protein of 100 amino acids needs 300 letters plus a 3-letter stop: 303.
, n :: 한 낱말의 글자 수 // letters per word
#3
? 한 글자가 빠지는 것이 바뀌는 것보다 왜 심한가요? :: 세 글자씩 띄어 읽기 때문이에요. 하나가 바뀌면 그 낱말만 달라지지만, 하나가 빠지면 뒤의 띄어쓰기가 모두 밀려요. 세 개가 한꺼번에 빠지면 낱말 하나만 없어지고 뒤는 멀쩡해요. // Why is a missing letter worse than a changed one? :: Letters are read in threes. A change affects one word; a loss shifts every word after it. If exactly three are lost, only one word disappears.
? 모든 세포의 DNA가 같은데 왜 눈과 간이 다른가요? :: 같은 요리책에서 다른 쪽을 펴 놓았어요. 전사 인자가 어느 유전자를 읽을지 정하고, 안 쓰는 유전자는 메틸기를 붙여 단단히 접어 둬요. 책이 아니라 펼친 쪽이 세포를 다르게 만들어요. // If all cells share DNA, why do eye and liver differ? :: They have the same cookbook open at different pages. Transcription factors choose which genes to read; unused ones are tagged with methyl groups and folded away.
? lac 오페론은 왜 똑똑한 스위치인가요? :: 젖당이 없으면 젖당을 자르는 효소는 짐이에요. 억제 단백질이 막고 있다가, 젖당이 들어와 억제 단백질에 붙으면 떨어져 나가요. 다 써서 젖당이 없어지면 다시 막아요. 쓸 것이 곧 켜는 신호예요. // Why is the lac operon a clever switch? :: Without lactose its enzymes are wasted effort, so a repressor blocks the genes. Lactose, once inside, knocks the repressor off. When it is used up, the block returns. The food itself is the "on" signal.
#4
? 전기 영동에서 짧은 조각이 왜 멀리 가나요? :: DNA는 길이마다 −전하가 고르게 있어 당기는 힘 ÷ 길이는 모두 같아요. 차이는 그물이 만들어요. 긴 조각은 그물에 자꾸 걸리고 짧은 것은 쏙쏙 빠져나가요. // Why do short pieces go farther in a gel? :: DNA has even negative charge along its length, so the pull per length is equal. The mesh makes the difference: long pieces snag, short ones slip through.
= N = N₀ × 2^n :: PCR로 늘어난 DNA의 수 // DNA copies made by PCR
" 한 번 돌 때마다 2배가 되니 2를 도는 횟수만큼 곱해요. // Each cycle doubles it, so multiply by 2 once per cycle.
% N₀ → 2N₀ :: 한 분자의 두 가닥을 떼고 저마다 짝을 새로 만들면 둘이 돼요. // Separate the two strands, build a partner for each, and one becomes two.
% 2N₀ → 2 × 2N₀ = 2^2N₀ :: 두 번째에는 둘이 저마다 둘로 돼요. // In cycle two, each of these doubles.
% N = N₀ × 2^n :: n번 되풀이하면 2를 n번 곱해요. // After n cycles, 2 has been multiplied n times.
% 2^10 = 1024 ≈ 10^3 → 2^30 ≈ 10^9 :: 10번마다 천 배라고 기억하면 어림하기 쉬워요. // Remember: every 10 cycles is about 1000 times.
> 5분자를 20번 돌리면 5 × 2²⁰ = 5 × 1 048 576 ≈ 520만 개예요. // 5 molecules after 20 cycles: 5 × 2²⁰ = 5 × 1 048 576 ≈ 5.2 million.
! 영원히 2배가 되지는 않아요. 프라이머와 재료가 떨어지면 느려져요. // It does not double forever; primers and materials run out.
, N ; N₀ ; 2N₀  2^2N₀ ; n :: 나중 수, 처음 수, 그 배수, 돌린 횟수 // final number, starting number, multiples, number of cycles
#5
? 틀린 글자는 얼마나 자주 고쳐지나요? :: DNA 중합 효소는 10만 글자에 하나쯤 틀려요. 곧바로 되돌아가 고치고, 나중에 다른 효소가 또 검사해서 마지막에는 10억 글자에 하나쯤만 남아요. 그래도 사람 DNA가 60억 글자라 세포가 나뉠 때 몇 개는 생겨요. // How often are errors fixed? :: DNA polymerase errs about once in 100 000 letters. It proofreads at once, and other enzymes check later, leaving about one in a billion. With 6 billion letters, a few still appear at each division.
? 허시와 체이스는 무엇을 보였나요? :: 바이러스는 단백질과 DNA뿐이에요. 단백질에만 있는 황과 DNA에만 있는 인에 방사성 표시를 하고 세균을 감염시켰더니, 인만 세균 안으로 들어갔어요. 자손을 만드는 지시서가 DNA라는 뜻이에요. // What did Hershey and Chase show? :: The virus is only protein and DNA. They labelled sulfur (only in protein) and phosphorus (only in DNA). Only the phosphorus entered bacteria, so DNA carries the instructions.
? 돌연변이는 모두 나쁜가요? :: 대부분은 아무 영향이 없고, 몇은 해롭고, 가끔 이로워요. 어른이 되어도 젖당을 소화하는 능력은 스위치 자리의 한 글자가 바뀐 덕분이에요. 돌연변이가 없다면 진화의 재료도 없어요. // Are all mutations bad? :: Most do nothing, some harm, a few help. Digesting lactose as an adult comes from one changed letter in a switch region. Without mutation, evolution would have no raw material.

@sbi4u-e
#1
? 난방 온도 조절기는 음성인가요, 양성인가요? :: 음성이에요. 추우면 켜고 더우면 꺼서 '변화와 반대로' 움직여요. 좋고 나쁨이 아니라 방향이 반대라서 음성이라고 해요. 마이크를 스피커에 가까이 대면 삐 하고 커지는 것은 양성이에요. // Is a thermostat negative or positive feedback? :: Negative: it heats when cold and stops when warm, acting against the change. "Negative" means opposite, not bad. A microphone squealing near a speaker is positive.
? 열이 나는 것은 항상성이 망가진 건가요? :: 아니에요. 뇌가 목표 온도를 39 °C로 올린 거예요. 그래서 37 °C인데도 춥다고 느껴 떨어요. 열은 균이 자라기 힘들게 해요. 나을 때 목표가 내려오면 더워서 땀이 나요. // Is a fever a failure of homeostasis? :: No. The brain has raised the target to 39 °C, so at 37 °C you feel cold and shiver. Fever slows germs. When the target drops you feel hot and sweat.
? 양성 되먹임은 어떻게 멈추나요? :: 스스로는 못 멈추고 끝나는 사건이 필요해요. 아기가 태어나면 목을 미는 자극이 사라져 옥시토신이 줄어요. 피가 굳을 때도 상처가 막히면 멈춰요. 그래서 몸은 '확실히 끝내야 하는 일'에만 써요. // How does positive feedback stop? :: It needs an ending event. Birth removes the pressure and oxytocin falls; clotting stops once the wound is sealed. The body uses it only for jobs that must be completed.
#2
? 신호는 전선의 전기처럼 흐르나요? :: 달라요. 막의 한 자리에서 Na⁺가 들어와 +가 되면 옆자리의 문이 열리고, 그 옆이 또 열리는 도미노예요. 지나간 자리는 잠깐 열리지 않아(불응기) 신호가 뒤로 가지 않아요. // Does the signal flow like current in a wire? :: No. Na⁺ entering one spot opens the gates next door, like dominoes. The spot just passed cannot reopen for a moment (refractory period), so the signal does not go back.
? 세게 부딪친 것과 살짝 닿은 것은 어떻게 구별하나요? :: 신호 하나의 크기는 늘 같아요. 센 자극은 1초에 더 여러 번, 더 많은 신경 세포가 신호를 보내요. 북을 세게 치는 대신 자주 치는 거예요. // How is a hard knock told from a light touch? :: Every signal has the same size. A stronger stimulus fires more often and in more neurons: like beating a drum faster, not harder.
= t = {d|v} :: 신호가 가는 시간 // Travel time of a nerve signal
" 거리를 빠르기로 나누면 시간이에요. 말이집의 차이를 숫자로 느낄 수 있어요. // Distance ÷ speed is time. It lets you feel the difference myelin makes.
% v = {d|t} :: 빠르기의 뜻이에요. // The meaning of speed.
% vt = d :: 양쪽에 t를 곱해요. // Multiply both sides by t.
% t = {d|v} :: 양쪽을 v로 나눠요. // Divide both sides by v.
> 발끝까지 1.0 m: 말이집이 있으면(100 m/s) 0.010 s, 없으면(1.0 m/s) 1.0 s. 돌을 밟았을 때 아야 하기 전에 발부터 떼는 까닭이에요. // From the toe, 1.0 m: with myelin (100 m/s) 0.010 s; without (1.0 m/s) 1.0 s. That is why the foot lifts before the ache arrives.
! 시냅스를 건널 때마다 0.5 ms쯤 더 걸려요. 반사는 시냅스가 적어 빨라요. // Each synapse adds about 0.5 ms. Reflexes are fast because they have few.
, t  d  v  vt :: 시간, 거리, 빠르기, 그 곱 // time, distance, speed, and their product
#3
? 인슐린과 글루카곤은 어떻게 짝을 이루나요? :: 밥을 먹어 혈당이 오르면 인슐린이 세포의 문을 열어 포도당을 넣고 간에 저장하게 해요. 굶으면 글루카곤이 간의 저장분을 풀어요. 브레이크와 가속 페달처럼 두 개가 있어야 정밀하게 맞출 수 있어요. // How do insulin and glucagon work together? :: After a meal insulin opens cells to glucose and tells the liver to store it. When fasting, glucagon releases the store. Like brake and accelerator, two controls give fine adjustment.
? 호르몬은 온몸을 도는데 왜 일부만 반응하나요? :: 라디오 전파는 어디나 가지만 그 주파수에 맞춘 라디오만 소리를 내요. 맞는 수용체가 있는 세포만 반응해요. 같은 호르몬도 세포마다 안의 설비가 달라 다른 일을 시켜요. // Hormones go everywhere, so why do only some cells respond? :: Radio waves are everywhere, but only a tuned radio plays. Only cells with the right receptor respond, and the same hormone can trigger different jobs in different cells.
? 단백질 호르몬은 들어가지도 않는데 어떻게 큰 효과를 내나요? :: 초인종을 누르는 셈이에요. 겉의 수용체에 하나가 붙으면 안에서 심부름꾼(cAMP)이 수백 개 생기고, 저마다 효소를 켜요. 단계마다 불어나 적은 양으로도 큰 일을 해요. // How can a protein hormone have big effects without entering? :: It rings the doorbell. One bound outside makes hundreds of messengers (cAMP) inside, each switching on enzymes. Amplified at every step, a little does a lot.
#4
? 왜 다 걸러 놓고 다시 거두나요? :: 해로운 것을 골라 버리려면 모든 독을 알아야 해요. 서랍을 정리할 때 다 쏟아 놓고 필요한 것만 다시 넣으면, 모르는 것은 저절로 버려져요. 처음 만나는 물질도 치울 수 있는 방법이에요. // Why filter everything, then take it back? :: Picking out harmful things needs a list of every toxin. Emptying a drawer and returning only what you need throws out the unknown automatically, even substances never met before.
= 재흡수 비율 = {거른 양 − 오줌|거른 양} // fraction reabsorbed = {filtered − urine|filtered} :: 콩팥이 되찾는 비율 // How much the kidney recovers
" 거른 것 가운데 오줌으로 나가지 않은 몫이에요. // The share of the filtrate that does not leave as urine.
% 거른 양 = 0.125 L/분 × 1440분 = 180 L // filtered = 0.125 L/min × 1440 min = 180 L :: 1분에 125 mL를 거르고 하루는 60 × 24 = 1440분이에요. // The kidneys filter 125 mL a minute, and a day has 60 × 24 = 1440 minutes.
% 되찾은 양 = 180 − 1.5 = 178.5 L // reabsorbed = 180 − 1.5 = 178.5 L :: 거른 것은 되찾거나 오줌이 되거나 둘 중 하나예요. // Filtrate is either recovered or becomes urine.
% {178.5|180} × 100% = 99.2% :: 전체로 나눠 비율로 바꿔요. // Divide by the total for a percentage.
> 되찾는 비율이 99.2%에서 98.4%로 조금만 떨어져도 오줌은 1.5 L에서 2.9 L로 거의 두 배예요. ADH가 조금만 줄어도 화장실에 자주 가는 까닭이에요. // If recovery slips from 99.2% to 98.4%, urine nearly doubles from 1.5 L to 2.9 L. That is why slightly less ADH sends you to the washroom.
! 혈액은 5 L쯤인데 180 L를 거른다는 것은 같은 피를 하루에 수십 번 거른다는 뜻이에요. // You have only about 5 L of blood, so 180 L means the same blood is filtered dozens of times a day.
#5
? 숨을 참으면 왜 괴로운가요? :: 산소가 모자라서보다 CO₂가 쌓여서예요. CO₂가 늘면 H⁺가 늘고, 뇌가 이것을 재어 숨을 쉬라고 재촉해요. 잠수 전에 일부러 빨리 숨 쉬면 CO₂만 줄어 신호가 늦게 와서, 산소가 떨어져 정신을 잃을 수 있어 위험해요. // Why does holding your breath hurt? :: Less from low oxygen than from rising CO₂. More CO₂ means more H⁺, which the brain senses. Hyperventilating before a dive lowers CO₂ and delays the alarm, so a diver may black out: dangerous.
? 배란은 왜 한 번 치솟은 LH로 일어나나요? :: 평소 에스트로겐은 LH를 누르지만(음성), 난포가 자라 높은 농도가 이틀쯤 이어지면 거꾸로 LH를 밀어 올려요(양성). 스위치가 음성에서 양성으로 바뀌는 드문 예예요. 뒤에는 프로게스테론이 다시 눌러요. // Why does an LH surge trigger ovulation? :: Estrogen normally holds LH down (negative). When a follicle keeps estrogen high for about two days, it pushes LH up instead (positive), a rare switch. Later progesterone presses it down again.
= pH = 6.1 + log{[HCO₃⁻]|[CO₂]} :: 혈액의 pH // The pH of blood
" 콩팥이 맡은 HCO₃⁻와 폐가 맡은 CO₂의 비가 pH를 정해요. // The ratio of HCO₃⁻ (kidneys) to CO₂ (lungs) sets the pH.
% CO₂ + H₂O ⇌ H⁺ + HCO₃⁻ :: 중간의 탄산을 건너뛰고 적었어요. // Written without the carbonic acid in between.
% K = {[H⁺][HCO₃⁻]|[CO₂]} :: 평형 상수예요. 물은 뺐어요. // Its equilibrium constant, leaving out water.
% [H⁺] = K × {[CO₂]|[HCO₃⁻]} :: [H⁺]만 남겨요. CO₂가 늘면 산성이 되는 것이 바로 보여요. // Isolate [H⁺]: more CO₂ means more acid.
% pH = −log K + log{[HCO₃⁻]|[CO₂]} :: 양쪽에 −log를 씌워요. 뒤집힌 분수는 부호가 바뀌어요. −log K는 6.1이에요. // Take −log. Flipping the fraction changes the sign, and −log K is 6.1.
> 24 mmol/L와 1.2 mmol/L면 비가 20, log 20 = 1.30이라 pH = 7.4예요. // 24 and 1.2 mmol/L give a ratio of 20; log 20 = 1.30, so pH = 7.4.
* 콩팥이 HCO₃⁻를 잃어 18로 줄어도, 폐가 CO₂를 0.9로 낮추면 비는 다시 20이에요. 서로 메워 주는 거예요. // If HCO₃⁻ falls to 18, the lungs can lower CO₂ to 0.9 and restore the ratio of 20.
, K  mmol/L :: 평형 상수, 1 L에 몇 밀리몰 // equilibrium constant, millimoles per litre

@sbi4u-f
#1
? 밀도가 같으면 같은 상태인가요? :: 아니에요. 어떻게 흩어져 있는지도 봐야 해요. 먹이가 몰린 곳에 뭉치거나(무리), 자리다툼으로 고르게 떨어지거나(펭귄 둥지), 아무렇게나 흩어져요(민들레). 뭉친 무리는 방형구를 어디에 놓느냐에 따라 값이 크게 달라져 여러 번 재야 해요. // Is equal density the same situation? :: No, spacing matters too. Animals may clump around food, space out evenly (penguin nests) or scatter randomly (dandelions). For clumped groups the count depends on where the quadrat lands, so sample many times.
= N = {M × n|m} :: 표지-재포획 // Mark–recapture
" 잘 섞였다면 다시 잡은 작은 무리의 표시 비율이 전체의 표시 비율과 같아요. // If well mixed, the marked share in a small sample equals the marked share in the whole.
% 전체에서 표시된 비율 = {M|N} // marked share of the whole = {M|N} :: 처음 M마리를 잡아 표시하고 놓아줬어요. 전체 N은 몰라요. // M animals were caught, marked and released. N is unknown.
% 표본에서 표시된 비율 = {m|n} // marked share of the sample = {m|n} :: 나중에 n마리를 잡으니 그중 m마리에 표시가 있어요. // Later n are caught, m of them marked.
% {m|n} = {M|N} :: 국을 잘 저으면 한 숟갈의 짜기가 냄비 전체와 같은 것처럼 두 비율이 같다고 봐요. // As a spoonful of well-stirred soup tastes like the pot, take the shares as equal.
% m × N = M × n :: 엇갈려 곱해요. 양쪽에 n과 N을 곱한 것과 같아요. // Cross-multiply (multiply both sides by n and N).
% N = {M × n|m} :: m으로 나눠요. // Divide by m.
> 40마리에 표시, 다시 50마리 중 8마리: 40 × 50 ÷ 8 = 250마리. 확인: 8/50 = 16%, 40/250 = 16%. // 40 marked, then 8 of 50 recaptured: 40 × 50 ÷ 8 = 250. Check: 8/50 = 16% and 40/250 = 16%.
! 표시가 떨어지거나 표시한 동물이 덫을 피하면 m이 작아져 N을 실제보다 크게 어림해요. // If marks fall off or marked animals avoid traps, m is too small and N comes out too large.
, M  N  m  n :: 표시한 수, 전체 수, 다시 잡은 것 중 표시된 수, 다시 잡은 수 // marked, total, marked in the recapture, recaptured
#2
? K는 변하지 않는 수인가요? :: 아니에요. 가뭄이 들면 먹이가 줄어 K가 내려가고, 사람은 농업과 의학으로 K를 올려 왔어요. 새끼가 태어나는 데 시간이 걸려 개체 수가 K를 훌쩍 넘었다가 굶어 뚝 떨어지기도 해요. // Is K a fixed number? :: No. Drought lowers it, and humans raised theirs with farming and medicine. Because births lag, a population may overshoot K and then crash.
= {dN|dt} = rN{K − N|K} :: 로지스트 생장 // Logistic growth
" 한 마리마다 늘어나는 몫에, 아직 남은 자리의 비율을 곱해요. // Growth per individual times the share of room still left.
~pf logistic
% ΔN = B − D = bN − dN = (b − d)N :: 태어난 수와 죽은 수는 무리가 클수록 많아요. 한 마리당 비율 b와 d를 N에 곱해요. // Births and deaths grow with the group, so multiply N by the rates per individual, b and d.
% r = b − d → {dN|dt} = rN :: 차이를 r이라 하면 J자 생장이에요. N이 클수록 더 빨리 늘어요. // Call the difference r: J-shaped growth, faster as N grows.
% 남은 자리의 비율 = {K − N|K} // share of room left = {K − N|K} :: 자리 K개 가운데 N개가 찼으니 K − N개가 남았어요. 전체로 나누면 비율이에요. // Of K places N are taken, so K − N remain. Divide by K for a share.
% {dN|dt} = rN × {K − N|K} :: 늘 수 있는 만큼 가운데 남은 자리의 비율만 실제로 늘어요. 가장 단순한 가정이고, 실험실의 효모나 짚신벌레에서 잘 맞아요. // Only that share of the possible growth happens. It is the simplest assumption and fits yeast and Paramecium in the lab.
% N(K − N)은 N = {K|2}일 때 가장 큼 // N(K − N) is largest at N = {K|2} :: 합이 K로 정해진 두 수 N과 K − N의 곱은 둘이 같을 때 가장 커요. 둘레가 같은 직사각형 중 정사각형이 가장 넓은 것과 같아요. // Two numbers with a fixed sum K have the largest product when equal, as a square is the largest rectangle for a given perimeter.
> r = 0.50, K = 1000: N = 100이면 50 × 0.90 = 45, N = 500이면 250 × 0.50 = 125, N = 900이면 450 × 0.10 = 45마리/년. // r = 0.50, K = 1000: at N = 100, 50 × 0.90 = 45; at 500, 250 × 0.50 = 125; at 900, 450 × 0.10 = 45 per year.
* N이 K보다 아주 작으면 괄호가 1에 가까워 J자와 같고, N = K면 0, N > K면 음수라 줄어들어요. 식 하나에 세 모습이 다 있어요. // When N is far below K the bracket is near 1 (J-shaped); at N = K it is 0; above K it is negative and numbers fall.
, B ; D ; b  d ; bN  dN ; r ; rN ; K ; dt :: 태어난 수, 죽은 수, 한 마리당 태어나고 죽는 비율, 그 곱, 한 마리당 늘어나는 비율, 그 곱, 환경 수용력, 아주 짧은 시간 // births, deaths, rates per individual, products, net growth rate per individual, product, carrying capacity, a very short time
, {dN|dt} :: 수가 늘어나는 빠르기 // how fast the number grows
, dN/dt :: 수가 늘어나는 빠르기 // how fast the number grows
#3
? 밀도 의존인지 어떻게 가려내나요? :: '빽빽할수록 한 마리가 당할 위험이 커지나?'를 물어요. 전염병은 붙어 살수록 잘 옮으니 의존이에요. 한파는 열 마리든 만 마리든 같은 비율을 죽이니 비의존이에요. 죽은 수가 아니라 비율을 봐야 해요. // How do I tell if a factor depends on density? :: Ask: is each individual at greater risk when crowded? Disease, yes. A cold snap kills the same share of ten or ten thousand, so no. Look at the share, not the number, that dies.
? r 전략과 K 전략은 왜 갈라지나요? :: 쓸 수 있는 에너지는 정해져 있어요. 작은 새끼 수천 마리에 나눠 뿌리면 대부분 죽어도 몇은 새 땅을 차지해요. 한 마리에 몰아주면 경쟁이 심한 곳에서도 살아남아요. 자주 뒤집히는 환경은 앞쪽이, 안정된 환경은 뒤쪽이 유리해요. // Why do r and K strategies differ? :: Energy is limited. Spread over thousands of tiny young, a few claim new ground. Put into one, it can survive strong competition. Unstable places favour the first, stable ones the second.
? 이 지식이 보호에 왜 필요한가요? :: 코끼리나 북극곰 같은 K 전략 동물은 1년에 조금만 더 죽어도 메우지 못해요. 토끼는 절반을 잡아도 곧 회복해요. 그래서 같은 수를 잡아도 종마다 규칙이 달라야 해요. // Why does this matter for conservation? :: K strategists such as elephants cannot replace even slightly higher losses; rabbits recover from losing half. Hunting rules must differ by species.
#4
? 포식자가 있으면 먹이 동물에게 나쁘기만 한가요? :: 한 마리에게는 그렇지만 무리에게는 아닐 수 있어요. 약하고 병든 것이 먼저 잡혀 병이 덜 퍼지고, 수가 K를 넘어 풀을 다 뜯어 먹는 일도 막아요. // Is a predator only bad for its prey? :: For one animal, yes, but not always for the group. The weak and sick go first, disease spreads less, and overgrazing beyond K is prevented.
? 인구 피라미드에서 무엇을 읽나요? :: 밑이 넓으면 아이가 많아 앞으로 부모가 될 사람이 많으니 계속 늘어요. 위아래가 비슷하면 멈추고, 밑이 좁으면 줄어요. 아이를 둘씩만 낳기로 해도 밑이 넓은 나라는 수십 년 더 늘어요(인구 관성). // What does an age pyramid tell me? :: A wide base means many future parents: growth. Even sides mean steady; a narrow base, decline. A wide-based country keeps growing for decades even at two children each (momentum).
= t₂ = {70|증가율(%)} // t₂ = {70|growth rate (%)} :: 두 배가 되는 햇수 // Doubling time
" 해마다 r%씩 늘 때 몇 년 만에 두 배가 되는지 어림해요. // Estimate how long steady growth of r% a year takes to double.
% N = N₀e^(rt) :: 늘 일정한 비율로 느는 것의 식이에요. 여기서 r은 소수예요(2% = 0.02). // Constant-rate growth, with r as a decimal (2% = 0.02).
% 2 = e^(rt) :: 두 배면 N/N₀ = 2예요. // Doubling means N/N₀ = 2.
% rt = ln 2 = 0.693 :: 자연로그를 씌우면 지수가 내려와요. // Natural logs bring the exponent down.
% t = {0.693|r} = {69.3|r%} ≈ {70|r%} :: 퍼센트로 쓰려고 위아래에 100을 곱해요. 70은 2, 5, 7, 10으로 잘 나뉘어 편해요. // Multiply top and bottom by 100 to use percent. 70 is handy because 2, 5, 7 and 10 divide it.
> 2%면 35년. 확인: 1.02^(35) = 2.00배예요. // At 2%: 35 years. Check: 1.02^(35) = 2.00.
! 증가율이 늘 같을 때만이에요. 지금 세계 인구 증가율은 0.9%쯤이고 줄고 있어, 78년 뒤에 두 배가 되지는 않아요. // Only for a constant rate. World growth is about 0.9% and falling, so it will not double in 78 years.
, t₂  N₀  N/N₀  rt  r  ln  e  t :: 두 배가 되는 시간, 처음 수, 몇 배인지, 증가율 × 시간, 증가율, 자연로그, 2.718, 시간 // doubling time, starting number, how many times larger, rate × time, growth rate, natural log, 2.718, time
, r% :: 퍼센트로 쓴 증가율 // growth rate as a percent
#5
? 왜 10%만 다음 단계로 가나요? :: 먹은 것의 많은 부분은 숨 쉬고 움직이고 체온을 지키는 데 쓰여 열이 돼요. 뼈나 섬유처럼 소화되지 않고 나가는 것도 있고, 먹히지 않고 죽는 것도 있어요. 몸에 남은 것만 다음 동물이 먹을 수 있어요. // Why does only 10% pass on? :: Much of what is eaten is spent on breathing, moving and warmth and becomes heat. Some, like bone and fibre, passes undigested, and some prey die uneaten. Only what stays in the body can be eaten next.
= E_n = E₁ × 0.10^(n − 1) :: 영양 단계의 에너지 // Energy at each trophic level
" 한 단계 오를 때마다 0.10을 한 번씩 곱해요. // Multiply by 0.10 for every step up.
% E₂ = E₁ × 0.10 :: 1차 소비자는 생산자의 10분의 1을 받아요. // Primary consumers receive a tenth.
% E₃ = E₂ × 0.10 = E₁ × 0.10^2 :: 그것의 10분의 1이 또 올라가요. // A tenth of that goes on.
% E_n = E₁ × 0.10^(n − 1) :: n번째 단계까지는 n − 1걸음을 올라가요. // Reaching level n takes n − 1 steps.
% 곡식을 바로: 0.10^1, 소를 거쳐: 0.10^2 // eat grain: 0.10^1, via cattle: 0.10^2 :: 사람이 어느 단계에서 먹는지 견줘요. // Compare the level at which people eat.
> 곡식 10 000 kJ을 바로 먹으면 1000 kJ, 소를 거치면 100 kJ이에요. 열 배 차이예요. // 10 000 kJ of grain gives 1000 kJ eaten directly, 100 kJ through cattle: ten times less.
! 10%는 평균이고 실제로는 5~20%로 달라요. 풀밖에 자라지 않는 땅에서는 소를 기르는 것이 알맞을 수도 있어요. // 10% is an average; real values run from 5 to 20%. Where only grass grows, grazing may still make sense.
, E_n ; E₁  E₂  E₃ ; n :: n번째 단계의 에너지, 첫째부터 셋째 단계의 에너지, 단계의 번호 // energy at level n, at levels one to three, level number
`);
