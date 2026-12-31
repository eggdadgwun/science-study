/* Grade 10 (SNC2D) 심화 카드(DEP)와 중간·기말 심화 문제(DXQ). 형식은 js/apply.js 맨 위에. 실험 숫자는 문제를 위해 만든 값 */
(window.DEP = window.DEP || []).push(String.raw`
@snc2d-b
# 세포 사진 한 장으로 시간을 재다 // Telling time from a single photo of cells
k 1,2
~tab [단계~Stage] | [정상 조직의 세포 수~Cells, normal tissue] | [의심 조직의 세포 수~Cells, suspicious tissue] ; [간기~Interphase] | 182 | 140 ; [전기~Prophase] | 9 | 30 ; [중기~Metaphase] | 4 | 14 ; [후기~Anaphase] | 2 | 7 ; [말기~Telophase] | 3 | 9
S 두 조직에서 세포를 200개씩 세었어요. 두 조직의 세포 주기는 모두 20시간이라고 해요. 오래 머무는 단계일수록 사진에 많이 찍혀요. // In each of two tissues, 200 cells were counted. Assume both have a cell cycle of 20 hours. The longer a stage lasts, the more cells are caught in it.
? 정상 조직에서 세포 하나가 분열(전기~말기)에 쓰는 시간을 구하고, 의심 조직이 어떻게 다른지 판단해 보세요. // In normal tissue, how long does a cell spend in mitosis (prophase to telophase)? How does the suspicious tissue differ?
- 분열 중인 세포의 비율(분열 지수)을 구한다 // Find the fraction of cells in mitosis, the mitotic index
- 그 비율을 전체 주기의 시간에 곱한다 // Multiply that fraction by the length of the cycle
> 9 + 4 + 2 + 3 = 18, 18 ÷ 200 = 9% :: 어느 순간에 보아도 100개 가운데 9개가 분열 중이에요. // At any moment, 9 cells in 100 are dividing.
> 0.09 × 20 = 1.8시간 || 0.09 × 20 = 1.8 h :: 세포의 9%가 분열 중이라는 것은 세포 하나가 시간의 9%를 분열에 쓴다는 뜻이에요. // If 9% of the cells are dividing, each cell spends about 9% of its time dividing.
> 의심 조직: 60 ÷ 200 = 30% || suspicious: 60 ÷ 200 = 30% :: 세 배 넘게 높아요. 분열을 멈추라는 신호를 듣지 않는 암일 수 있어요. // This is over three times higher, so it may be cancer, whose cells ignore the signals to stop dividing.
^ 두 조직의 합이 저마다 200이에요. 182 + 18, 140 + 60이 모두 맞아요. // Each column adds up to 200: 182 + 18 and 140 + 60.
? 분열 지수가 높으면 무조건 암일까요? // Does a high mitotic index always mean cancer?
> 뿌리 끝, 태아, 아무는 상처도 높음 || root tips, embryos and healing wounds are high too :: 정상으로 빨리 자라는 조직도 있어요. // Some normal tissues also grow quickly.
> 같은 자리의 정상 조직과 견주고 모양도 봄 || compare with normal tissue from the same place, and check shape :: 암세포는 핵이 크고 모양이 제각각이며 특수화되지 않아요. // Cancer cells often have large nuclei and irregular shapes, and are poorly specialized.
? 어떤 약은 염색체를 끌어당기는 방추사를 막아요. 약을 넣고 몇 시간 뒤 어느 단계의 수가 늘까요? // A drug blocks the spindle fibres that pull chromosomes apart. After a few hours, which stage increases?
> 중기에서 멈춤 → 중기의 수 증가 || stuck in metaphase → metaphase rises :: 염색체가 갈라지지 못해 후기로 넘어갈 수 없어요. // Chromosomes cannot separate, so cells cannot enter anaphase.
> 빨리 나뉘는 정상 세포도 해침 || it also harms normal fast-dividing cells :: 머리카락과 장의 세포가 다쳐 부작용이 생겨요. // Damage to hair and gut cells causes side effects.
! 사진에 많은 단계가 가장 중요한 단계라고 하기 → 오래 걸리는 단계라서 많이 찍힌 거예요 // The most common stage is the most important → It is common because it lasts longest
* 한순간의 비율이 시간을 알려 줘요. // A fraction at one moment tells you about time.
---
: 멈춰 있는 사진 한 장으로 시간을 잴 수 있을까요? 세포 사진이라면 할 수 있어요. // Can you measure time from one still photo? With a photo of cells, you can.
: 오래 걸리는 단계일수록 사진에 많이 찍혀요. 잠자는 시간이 길면 자는 모습이 많이 찍히는 것과 같죠. // The longer a stage lasts, the more cells are caught in it. If you sleep a lot, many photos will show you asleep.
$ 18 ÷ 200 = 9% :: 이백 개 가운데 열여덟 개가 분열하고 있었어요. // Of 200 cells, 18 were dividing.
? 주기가 스무 시간이라면 분열에는 얼마나 걸릴까요? // If the cycle takes 20 hours, how long does mitosis take?
$ 0.09 × 20 = 1.8시간 || 0.09 × 20 = 1.8 h :: 구 퍼센트니까 두 시간이 조금 안 돼요. 나머지는 모두 간기예요. // Nine percent is a little under 2 hours. The rest is interphase.
: 의심스러운 조직에서는 삼십 퍼센트가 분열하고 있었어요. 멈추라는 신호를 무시하는 것 같아요. // In the suspicious tissue, 30 percent were dividing. The cells seem to ignore the signal to stop.
: 정리할게요. 세포를 세어 비율을 구하면, 시간도 알고 병도 의심할 수 있어요. // To sum up, counting cells and finding a fraction can tell you about time, and can also warn of disease.
# 식물이 햇빛을 받으면 물을 잃는 까닭 // Why plants lose water to gain sugar
k 3,4
~gr [시각~hour of day] ; [상댓값~relative amount] ; [기공이 열린 정도~stomata open]= 4,5 8,60 11,90 13,45 15,75 18,30 21,5 | [잎의 물~water in leaf]= 4,100 8,92 11,75 13,65 15,72 18,85 21,95
S 무더운 여름날 해바라기 잎의 기공이 열린 정도와 잎에 든 물의 양을 하루 동안 쟀어요. // On a hot summer day, the opening of a sunflower's stomata and the water in its leaves were followed.
? 한낮인 13시쯤 기공이 반쯤 닫히는 까닭을 설명하고, 식물이 얻는 것과 잃는 것을 말해 보세요. // Explain why the stomata partly close around 13:00, and state what the plant gains and loses.
- 기공으로 드나드는 두 물질을 생각한다 // Think of the two substances that pass through stomata
- 두 곡선에서 무엇이 먼저 바뀌는지 본다 // See which curve changes first
> 4~11시: 기공 5 → 90, 물 100 → 75 || 4 to 11 h: stomata 5 → 90, water 100 → 75 :: CO₂를 받으려고 기공을 열면 물도 함께 증발해요. 뿌리가 올려 보내는 것보다 빨리 잃어요. // Opening stomata for CO₂ also lets water evaporate, faster than the roots can replace it.
> 13시: 물 65 → 공변세포가 물렁해짐 → 기공 45 || 13 h: water 65 → guard cells go limp → stomata 45 :: 공변세포는 물로 부풀어야 벌어져요. 물이 모자라면 저절로 닫혀요. // Guard cells must be swollen with water to bend open. When water runs short, they close.
> 물은 아끼지만 광합성도 줄어듦 || saves water but photosynthesis drops :: CO₂가 덜 들어오기 때문이에요. 식물은 말라 죽지 않으려고 당을 조금 포기해요. // Less CO₂ enters. The plant gives up some sugar to avoid drying out.
^ 기공이 닫힌 뒤 15시에는 잎의 물이 72로 회복되고 기공도 다시 열려요. 원인과 결과의 순서가 맞아요. // After the stomata close, leaf water recovers to 72 by 15:00 and they open again, so the order fits.
? 바람이 불면 13시의 값은 어떻게 달라질까요? // How would the 13:00 values change on a windy day?
> 잎 둘레의 축축한 공기가 날아감 || wind removes moist air near the leaf :: 농도 차가 커져 증산이 빨라져요. // The difference in moisture grows, so transpiration speeds up.
> 물은 더 낮고, 기공은 더 일찍 닫힘 || lower water, earlier closing :: 바람 부는 곳의 식물에 잎이 작거나 털이 많은 까닭이에요. // That is why plants in windy places often have small or hairy leaves.
? 사람이 뛸 때와 견주어 보세요. 사람의 어떤 기관계가 뿌리, 물관, 기공의 일을 할까요? // Compare this with a person running. Which organ systems do the jobs of roots, xylem and stomata?
> 소화계~뿌리, 순환계~물관, 호흡계~기공 || digestive: roots; circulatory: xylem; respiratory: stomata :: 물질을 들이고, 나르고, 기체를 바꾸는 일이 서로 짝이 돼요. // Taking in materials, moving them and exchanging gases match up.
> 식물에는 심장이 없음 || plants have no heart :: 증산이 물을 끌어 올리니, 물을 잃는 일이 곧 나르는 힘이에요. // Transpiration pulls water up, so losing water is also what moves it.
! 식물이 쉬려고 한낮에 기공을 닫는다고 하기 → 물이 모자라 공변세포가 물렁해진 결과예요 // Plants close stomata at noon to rest → It happens because guard cells lose water
* 기공은 당을 만드는 일과 물을 지키는 일 사이의 문이에요. // Stomata are the gate between making sugar and saving water.
---
: 해가 가장 센 한낮, 식물은 신나게 광합성을 할 것 같죠? 그런데 기공이 반이나 닫혀 있어요. // At midday the Sun is strongest, so you would expect plenty of photosynthesis. Yet the stomata are half closed.
: 기공을 열면 이산화 탄소가 들어오지만 물도 함께 빠져나가요. // Open stomata let carbon dioxide in, but they also let water out.
$ 100 → 65 :: 오전 내내 기공을 열어 둔 잎은 물을 삼십오나 잃었어요. // After a morning with open stomata, the leaf has lost 35 of its 100 units of water.
? 물이 모자라면 공변세포는 어떻게 될까요? // What happens to the guard cells when water runs short?
: 풍선에서 바람이 빠지듯 물렁해지고, 그 사이의 구멍이 닫혀요. // They go limp like balloons losing air, and the gap between them closes.
: 당은 덜 만들지만 말라 죽지는 않아요. 물이 회복되면 오후에 다시 열어요. // The plant makes less sugar, but it does not dry out. When the water recovers, the stomata open again in the afternoon.
: 정리할게요. 기공은 당과 물을 저울질하는 문이에요. 두 가지를 함께 생각하세요. // To sum up, stomata are a gate that balances sugar against water. Always think of both.
@snc2d-c
# 이름표가 떨어진 용액 네 병 // Four solutions without labels
k 1,3,4
~tab [병~Bottle] | [리트머스~Litmus] | [Na₂CO₃를 넣으면~Add Na₂CO₃] | [AgNO₃를 넣으면~Add AgNO₃] ; 1 | [붉어짐~turns red] | [기포~bubbles] | [흰 앙금~white solid] ; 2 | [변화 없음~no change] | [변화 없음~no change] | [흰 앙금~white solid] ; 3 | [푸르게 됨~turns blue] | [변화 없음~no change] | [갈색 앙금~brown solid] ; 4 | [변화 없음~no change] | [흰 앙금~white solid] | [흰 앙금~white solid]
S 네 병에는 HCl, NaCl, NaOH, CaCl₂ 용액이 하나씩 들어 있어요. 염화 이온은 은 이온과 만나 흰 앙금 AgCl이 되고, CaCO₃도 물에 녹지 않는 흰 고체예요. // The four bottles hold solutions of HCl, NaCl, NaOH and CaCl₂. Chloride ions form a white solid, AgCl, with silver ions. CaCO₃ is also a white solid that does not dissolve.
? 네 병의 정체를 밝히고, 1번과 4번에서 일어난 반응의 식을 계수를 맞추어 써 보세요. // Identify all four, and write balanced equations for the reactions of bottles 1 and 4 with Na₂CO₃.
- 리트머스로 산과 염기를 먼저 고른다 // Use litmus first to pick out the acid and the base
- 남은 둘은 탄산 이온으로 가른다 // Use carbonate to separate the other two
> 1 = HCl, 3 = NaOH :: 붉은 리트머스와 기포는 산, 푸른 리트머스는 염기의 증거예요. // Red litmus and bubbles show an acid, and blue litmus shows a base.
> 4 = CaCl₂, 2 = NaCl :: 칼슘 이온은 탄산 이온과 앙금을 만들지만, 나트륨 화합물은 물에 잘 녹아요. // Calcium ions form a solid with carbonate, but sodium compounds stay dissolved.
> 2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂ :: 산과 탄산염이 만나 이산화 탄소 기포가 나왔어요. // Acid and carbonate give bubbles of carbon dioxide.
> CaCl₂ + Na₂CO₃ → 2NaCl + CaCO₃ :: 이온이 짝을 바꾸는 이중 치환이고, CaCO₃가 앙금이에요. // This is double displacement, in which the ions swap partners. CaCO₃ is the solid.
^ 첫째 식의 원자는 양쪽 모두 H 2, Cl 2, Na 2, C 1, O 3개예요. // In the first equation both sides have 2 H, 2 Cl, 2 Na, 1 C and 3 O.
? AgNO₃만으로는 왜 1, 2, 4번을 가를 수 없을까요? // Why can AgNO₃ alone not separate bottles 1, 2 and 4?
> 셋 다 Cl⁻를 가짐 || all three contain Cl⁻ :: 앙금은 염화 이온이 있다는 것만 알려 줘요. // The solid shows only that chloride is present.
> 양이온은 다른 검사로 || test the positive ion another way :: H⁺는 리트머스, Ca²⁺는 탄산 이온으로 찾아요. // Find H⁺ with litmus and Ca²⁺ with carbonate.
? 시약 없이 네 용액을 서로 섞기만 해도 1번과 3번을 찾을 수 있을까요? // Could you find bottles 1 and 3 just by mixing the four solutions with one another?
> HCl + NaOH → NaCl + H₂O :: 두 병을 섞으면 앙금은 없지만 따뜻해져요. 중화는 열을 내요. // No solid forms, but the mixture warms up, because neutralization releases heat.
> 짝은 찾아도 누가 산인지는 모름 || finds the pair, not which is the acid :: 리트머스 한 장은 여전히 필요해요. 맛을 보는 일은 절대 안 돼요. // You still need one strip of litmus. Never taste chemicals.
! 앙금이 희니 같은 물질이라고 하기 → AgCl과 CaCO₃는 색만 같아요. 어떤 이온끼리 만났는지 따져요 // Both solids are white, so they are the same → AgCl and CaCO₃ share only their colour. Ask which ions met
* 검사마다 이온 하나를 묻고, 답을 모아 정체를 밝혀요. // Each test asks about one ion. Combine the answers to identify the substance.
---
: 과학실 선반에서 이름표가 떨어진 병 네 개를 찾았어요. 어떻게 주인을 찾아 줄까요? // Four bottles on the lab shelf have lost their labels. How can we find out what they are?
: 먼저 리트머스예요. 붉어진 병은 산, 푸르게 된 병은 염기예요. 벌써 둘을 찾았어요. // Start with litmus. The one that turns it red is the acid, and the one that turns it blue is the base. Two are found already.
? 색이 바뀌지 않은 둘은 어떻게 가를까요? // How do we tell apart the two that did not change it?
: 하나는 나트륨, 하나는 칼슘이 들어 있어요. 탄산 이온을 넣으면 칼슘만 하얀 앙금이 돼요. // One contains sodium and the other calcium. Add carbonate, and only the calcium forms a white solid.
$ CaCl₂ + Na₂CO₃ → 2NaCl + CaCO₃ :: 이온들이 짝을 바꾸었어요. 새로 생긴 탄산 칼슘은 물에 녹지 않아 가라앉아요. // The ions swapped partners. The new calcium carbonate does not dissolve, so it settles.
: 질산 은은 염화 이온이 있는지만 알려 줘요. 셋이나 하얘져서 이것만으로는 가를 수 없어요. // Silver nitrate only shows that chloride is there. Three bottles turn white, so it cannot decide alone.
: 정리할게요. 검사 하나는 질문 하나예요. 알맞은 순서로 물으면 정체가 드러나요. // To sum up, each test is one question. Ask them in a good order and the answer appears.
# 저울이 거짓말을 할까 // Is the scale lying?
k 2,3
~tab [실험~Experiment] | [반응 전 질량~Mass before] | [반응 뒤 질량~Mass after] ; [열린 컵: 베이킹 소다 + 식초~Open cup: baking soda + vinegar] | 158.4 g | 156.2 g ; [닫힌 봉지: 같은 양~Sealed bag: same amounts] | 158.4 g | 158.4 g ; [열린 접시: 마그네슘 태우기~Open dish: burning magnesium] | 2.4 g | 4.0 g
S 질량 보존 법칙을 확인하려던 학생이 세 가지 결과를 얻고 헷갈려 해요. 하나는 줄고, 하나는 그대로고, 하나는 늘었어요. // A student testing the law of conservation of mass got three confusing results. One went down, one stayed the same, and one went up.
? 세 결과를 모두 질량 보존 법칙으로 설명하고, 오간 기체의 질량을 구해 보세요. // Explain all three with the law of conservation of mass, and find the mass of gas that left or joined.
- 물질이 들어오거나 나갈 수 있는 길이 있는지 본다 // Check whether matter could enter or leave
- 차이를 기체의 질량으로 읽는다 // Read the difference as the mass of a gas
> 158.4 − 156.2 = 2.2 g의 CO₂가 나감 || 158.4 − 156.2 = 2.2 g of CO₂ left :: 열린 컵에서는 생긴 기체가 공기로 날아가 저울에서 벗어났어요. // In the open cup the gas escaped into the air, off the scale.
> 닫힌 봉지: 158.4 → 158.4 g || sealed bag: 158.4 → 158.4 g :: 같은 반응이지만 기체가 봉지 안에 갇혀서 그대로예요. // It is the same reaction, but the gas stayed in the bag.
> 4.0 − 2.4 = 1.6 g의 O₂가 결합 || 4.0 − 2.4 = 1.6 g of O₂ joined :: 2Mg + O₂ → 2MgO. 공기의 산소가 마그네슘에 붙어 무거워졌어요. // 2Mg + O₂ → 2MgO. Oxygen from the air bonded to the magnesium.
^ 마그네슘 2.4 g과 산소 1.6 g을 더하면 4.0 g이에요. 반응물을 모두 세면 언제나 같아요. // 2.4 g of magnesium plus 1.6 g of oxygen is 4.0 g. When every reactant is counted, the totals always match.
? 마그네슘 6.0 g을 완전히 태우면 산화 마그네슘은 몇 g 생길까요? // How much magnesium oxide forms when 6.0 g of magnesium burns completely?
> 6.0 ÷ 2.4 = 2.5배 || 6.0 ÷ 2.4 = 2.5 times :: 화합물이 되는 질량의 비는 늘 같아요. // The mass ratio in a compound is always the same.
> 4.0 × 2.5 = 10.0 g, 산소는 4.0 g || 4.0 × 2.5 = 10.0 g, using 4.0 g of oxygen :: 6.0 + 4.0 = 10.0으로 확인돼요. // Check: 6.0 + 4.0 = 10.0.
? 장작 1 kg을 태우면 재가 20 g만 남아요. 나머지는 사라졌을까요? // Burning 1 kg of wood leaves only 20 g of ash. Did the rest vanish?
> CO₂와 수증기로 날아감 || left as CO₂ and water vapour :: 나온 기체는 1 kg보다 더 무거워요. 공기의 산소가 더해졌기 때문이에요. // The gases have more than 1 kg of mass, because oxygen from the air was added.
> 큰 풍선으로 모두 모으면 확인 || capture everything to check :: 닫힌 곳에서 재야 공평해요. // Only a closed system gives a fair test.
! 가벼워졌으니 질량이 없어졌다고 하기 → 기체가 저울 밖으로 나갔을 뿐이에요 // It got lighter, so mass was destroyed → A gas simply left the scale
* 질량이 달라 보이면 드나든 기체를 찾으세요. // When the mass seems to change, look for a gas that came or went.
---
: 질량은 변하지 않는다고 배웠어요. 그런데 저울의 숫자가 줄기도 하고 늘기도 해요. 저울이 거짓말을 할까요? // You learned that mass is conserved. Yet the scale goes down in one test and up in another. Is it lying?
$ 158.4 − 156.2 = 2.2 g :: 식초와 베이킹 소다를 섞으니 이 점 이 그램이 줄었어요. 보글보글 나온 이산화 탄소의 질량이에요. // Mixing vinegar and baking soda lost 2.2 grams. That is the mass of the carbon dioxide that bubbled away.
: 닫힌 봉지에서 하면 기체가 갇혀 숫자가 그대로예요. // In a sealed bag the gas is trapped, so the reading does not change.
? 그럼 마그네슘은 탔는데 왜 더 무거워졌을까요? // Then why did magnesium get heavier when it burned?
$ 4.0 − 2.4 = 1.6 g :: 공기 속의 산소 일 점 육 그램이 달라붙었기 때문이에요. // Because 1.6 grams of oxygen from the air joined it.
: 장작이 재로 줄어드는 것도 마찬가지예요. 눈에 보이지 않는 기체가 되어 떠난 거예요. // It is the same with wood turning to ash. Most of it left as gases you cannot see.
: 정리할게요. 저울은 정직해요. 다만 저울 위에 무엇이 다 있는지는 우리가 따져야 해요. // To sum up, the scale is honest. It is up to us to check that everything is on it.
@snc2d-d
# 구름은 지구를 식힐까, 데울까 // Do clouds cool the Earth or warm it?
k 2,3
~tab [구름~Cloud] | [돌려보내는 햇빛 (W/m²)~Sunlight reflected (W/m²)] | [붙잡는 열 (W/m²)~Heat trapped (W/m²)] ; [낮고 두꺼운 구름~Low, thick cloud] | 90 | 25 ; [높고 얇은 구름~High, thin cloud] | 20 | 45
S 구름은 햇빛을 돌려보내 식히기도 하고, 땅에서 나가는 열을 붙잡아 데우기도 해요. 표는 두 구름의 하루 평균값이에요. // Clouds cool by reflecting sunlight and warm by trapping heat that leaves the ground. The table gives daily averages for two kinds of cloud.
? 구름마다 지구를 식히는지 데우는지 구하고, 온난화로 낮은 구름이 줄면 어떤 되먹임이 생길지 말해 보세요. // Find whether each cloud cools or warms the Earth. If warming reduces low cloud, what feedback results?
- 순효과 = 붙잡는 열 − 돌려보내는 햇빛 // Net effect = heat trapped − sunlight reflected
- 바뀐 결과가 처음의 온난화를 키우는지 줄이는지 본다 // Decide whether the result adds to or reduces the first warming
> 낮은 구름: 25 − 90 = −65 W/m² || low cloud: 25 − 90 = −65 W/m² :: 두껍고 밝아 햇빛을 많이 돌려보내니 식혀요. // Thick and bright, it reflects a lot of sunlight, so it cools.
> 높은 구름: 45 − 20 = +25 W/m² || high cloud: 45 − 20 = +25 W/m² :: 얇아서 햇빛은 지나가고, 차가워서 우주로 내보내는 열이 적으니 데워요. // Sunlight passes through it, and because it is cold it sends little heat to space, so it warms.
> 더워짐 → 낮은 구름 감소 → 햇빛 더 흡수 → 더 더워짐 || warming → less low cloud → more sunlight absorbed → more warming :: 결과가 원인을 키우는 양의 되먹임이에요. // The result strengthens the cause, so this is positive feedback.
^ 맑은 밤이 흐린 밤보다 추운 것은 열을 붙잡는 효과, 흐린 낮이 서늘한 것은 반사 효과와 맞아요. // Clear nights are colder than cloudy ones, which fits heat trapping, and cloudy days are cooler, which fits reflection.
? 밤에 생긴 낮은 구름은 식힐까요, 데울까요? // Does a low cloud at night cool or warm the ground?
> 반사할 햇빛 0 → +25 W/m² || no sunlight to reflect → +25 W/m² :: 밤에는 붙잡는 효과만 남아 데워요. // At night only the trapping is left, so it warms.
> 언제 생기는지도 중요 || timing matters :: 같은 구름이라도 낮과 밤의 효과가 반대예요. // The same cloud has opposite effects by day and by night.
? 바다 위에 소금물을 뿌려 낮은 구름을 밝게 하자는 제안이 있어요. 90이 100이 되면 순효과는 얼마이고, 무엇이 걱정일까요? // Some propose spraying sea water to brighten low clouds. If 90 becomes 100, what is the net effect, and what are the concerns?
> 25 − 100 = −75 W/m² :: 10만큼 더 식힐 수 있어요. // It cools by an extra 10.
> CO₂는 그대로, 비의 변화는 모름 || CO₂ stays, rain may change :: 바다 산성화는 막지 못하고, 멈추면 빠르게 더워질 수 있어요. // It does nothing about ocean acidification, and stopping it could bring rapid warming.
! 구름이 끼면 시원하니 구름은 늘 지구를 식힌다고 하기 → 높이와 두께, 밤낮에 따라 달라요 // Clouds make it cool, so they always cool the Earth → It depends on height, thickness and time of day
* 기후의 물음은 "들어오는 것과 나가는 것의 차이"로 풀어요. // Answer climate questions with the difference between energy in and energy out.
---
: 흐린 날은 시원하고, 흐린 밤은 포근해요. 구름은 지구의 편일까요, 아닐까요? // Cloudy days are cool, but cloudy nights are mild. Are clouds good or bad for a warming Earth?
: 구름은 두 가지 일을 해요. 햇빛을 돌려보내는 양산이면서, 열을 붙잡는 이불이기도 해요. // Clouds do two jobs. They are a sunshade that sends light back, and a blanket that holds heat in.
$ 25 − 90 = −65 W/m² :: 낮고 두꺼운 구름은 양산 노릇이 훨씬 커서 지구를 식혀요. // In low, thick clouds, the sunshade wins by far, so they cool the Earth.
? 그럼 높고 얇은 구름은 어떨까요? // What about high, thin clouds?
$ 45 − 20 = 25 W/m² :: 햇빛은 거의 지나가고 열은 붙잡으니 데우는 이불이에요. // They let most sunlight through and hold heat in, so they act as a warm blanket.
: 만약 더워져서 낮은 구름이 줄어들면 양산이 걷히는 셈이라 더 더워져요. 양의 되먹임이죠. // If warming removes low clouds, it is like closing the sunshade. It gets even warmer, which is positive feedback.
: 정리할게요. 들어오는 에너지와 나가는 에너지를 모두 세고, 그 차이로 판단하세요. // To sum up, count the energy coming in and the energy going out, and judge by the difference.
# 바다가 데워지는 데는 시간이 걸린다 // The ocean takes time to warm
k 1,2,4
~gr [해~year] ; [기온 변화 (°C)~temperature change (°C)] ; [배출을 계속~emissions continue]= 2020,1.2 2040,1.8 2060,2.5 2080,3.2 2100,3.9 | [2020년에 농도 고정~level fixed in 2020]= 2020,1.2 2040,1.45 2060,1.6 2080,1.68 2100,1.72
S 기후 모형의 두 시나리오예요. 하나는 배출이 이어지고, 하나는 공기 속 CO₂ 농도를 2020년 값에 묶어 두어요. 숫자는 단순하게 만든 예시예요. // Two climate model scenarios are shown. In one, emissions continue. In the other, the CO₂ level is held at its 2020 value. The numbers are simplified examples.
? 농도를 묶어 두었는데도 왜 기온이 더 오를까요? 2100년까지 막을 수 있는 온난화는 얼마일까요? // Why does it keep warming even when the CO₂ level is fixed? How much warming is avoided by 2100?
- 들어오는 에너지와 나가는 에너지가 같아졌는지 생각한다 // Ask whether energy in and energy out are balanced yet
- 두 곡선의 끝 값을 뺀다 // Subtract the end values of the curves
> 1.72 − 1.2 ≈ 0.5 °C 더 오름 || 1.72 − 1.2 ≈ 0.5 °C more :: 물은 비열이 커서 천천히 데워져요. 바다가 따라올 때까지 지구는 받는 것보다 적게 내보내요. // Water has a high specific heat, so oceans warm slowly. Until they catch up, Earth sends out less energy than it receives.
> 곡선이 점점 평평해짐 || the curve levels off :: 따뜻해질수록 내보내는 열이 늘어 새 균형에 가까워져요. // As Earth warms, it radiates more and approaches a new balance.
> 3.9 − 1.72 ≈ 2.2 °C를 막음 || 3.9 − 1.72 ≈ 2.2 °C avoided :: 이미 정해진 0.5보다 아직 막을 수 있는 몫이 훨씬 커요. // The part we can still prevent is far larger than the 0.5 already on the way.
^ 두 곡선 모두 2020년에 1.2에서 출발해요. 차이는 그 뒤의 선택에서만 생겨요. // Both curves start from 1.2 in 2020, so the gap comes only from later choices.
? 어느 추운 겨울, "이렇게 추운데 무슨 온난화냐"는 글이 올라왔어요. 어떻게 답할까요? // During a cold winter someone posts, "It's freezing, so where is the warming?" How would you answer?
> 한 주의 추위 = 날씨 || one cold week = weather :: 기후는 30년쯤의 평균이에요. // Climate is an average over about 30 years.
> 한 곳 ≠ 지구 || one place ≠ the planet :: 같은 날 다른 곳은 평년보다 더울 수 있으니 전체 평균을 봐요. // Other places may be warmer than normal that day, so look at the global average.
? 2040년에 두 곡선의 차이는 얼마이고, 정치인이 "효과가 없다"고 말하기 쉬운 까닭은 무엇일까요? // What is the gap in 2040, and why might a politician claim that "it isn't working"?
> 1.8 − 1.45 = 0.35 °C :: 처음 20년의 차이는 작아서 해마다의 들쭉날쭉함에 묻혀요. // The gap is small at first and hidden by year-to-year ups and downs.
> 2100년에는 여섯 배쯤 || about six times larger by 2100 :: 결과가 늦게 나타나니 멀리 보고 판단해야 해요. // Results come late, so we must judge over a long period.
! 배출을 줄이면 기온이 바로 내려간다고 하기 → 바다가 천천히 데워져 한동안 더 오른 뒤 평평해져요 // Cutting emissions makes it cooler right away → The slow ocean keeps warming for a while before it levels off
* 기후는 늦게 반응하니, 지금의 선택이 먼 뒤의 기온을 정해요. // Climate responds late, so today's choices set the temperature far in the future.
---
: 가스 불을 줄였는데도 냄비의 물은 한동안 더 뜨거워져요. 지구도 그래요. // Turn down the stove, and the pot still gets hotter for a while. The Earth is like that too.
: 이산화 탄소의 농도를 오늘 멈춰도 기온은 조금 더 올라요. // Even if the carbon dioxide level stopped rising today, the temperature would go up a little more.
? 왜 바로 멈추지 않을까요? // Why does it not stop at once?
: 바다 때문이에요. 물은 데우는 데 에너지가 많이 들어서, 아주 천천히 따라오거든요. // It is because of the ocean. Water needs a lot of energy to warm up, so it follows very slowly.
$ 1.72 − 1.2 ≈ 0.5 °C :: 이미 정해진 몫은 반 도쯤이에요. // About half a degree is already on the way.
$ 3.9 − 1.72 ≈ 2.2 °C :: 하지만 배출을 멈추어 막을 수 있는 몫은 이 점 이 도나 돼요. 네 배가 넘죠. // But the part we can prevent is 2.2 degrees, more than four times as much.
: 정리할게요. 결과가 늦게 온다고 효과가 없는 것이 아니에요. 그래서 일찍 시작해야 해요. // To sum up, late results do not mean no results. That is why we need to start early.
@snc2d-e
# 물속의 동전은 어디에 있을까 // Where is the coin under the water?
k 1,3
~tab [입사각 (물속)~Angle in water] | [굴절각 (공기)~Angle in air] ; 20° | 27° ; 40° | 59° ; 48° | 81° ; 50° | ?
S 물속의 전등에서 나온 빛이 물 위로 나오는 각도를 쟀어요. 물의 굴절률은 1.33, 공기는 1.00이에요. 각은 모두 법선에서 재요. // Light from a lamp under water was measured as it came out into the air. The refractive index of water is 1.33 and of air 1.00. All angles are from the normal.
? 50°일 때 어떤 일이 생기는지 계산으로 밝히고, 물속 동전이 왜 실제보다 얕게 보이는지 설명해 보세요. // Use a calculation to show what happens at 50°, and explain why a coin under water looks shallower than it is.
- 스넬 법칙에 넣어 sin 값을 구한다 // Use Snell's law to find the sine
- 눈은 빛이 곧게 왔다고 생각한다는 점을 쓴다 // Remember that the eye assumes light travels in straight lines
> 1.33 × sin 50° = 1.00 × sin θ → sin θ = 1.02 :: sin은 1보다 클 수 없으니 이런 굴절각은 없어요. // A sine cannot be greater than 1, so no such angle exists.
> 전반사: 모두 물속으로 반사 || total internal reflection: all light goes back into the water :: 임계각은 sin θ = 1 ÷ 1.33 = 0.752에서 48.8°예요. 50°는 이보다 커요. // The critical angle, from sin θ = 1 ÷ 1.33 = 0.752, is 48.8°, and 50° is larger.
> 동전의 빛은 나오며 법선에서 멀어짐 → 얕은 곳에서 온 듯 || light bends away from the normal → seems to come from higher up :: 눈은 꺾인 빛을 거꾸로 곧게 이어서, 실제보다 위에 있는 허상을 봐요. // The eye traces the bent rays straight back and sees a virtual image above the coin.
^ 48°에서 굴절각이 81°로 90°에 아주 가까웠어요. 조금만 더 커지면 나올 수 없다는 것과 맞아요. // At 48° the angle in air was already 81°, close to 90°, so just past it no light can leave.
? 물 대신 굴절률 1.50인 기름이라면 임계각은 커질까요, 작아질까요? // If the liquid were an oil with n = 1.50, would the critical angle be larger or smaller?
> 1 ÷ 1.50 = 0.667 → 41.8° :: 굴절률이 클수록 더 작은 각에서도 갇혀요. // The larger the index, the smaller the angle at which light is trapped.
> 다이아몬드: 1 ÷ 2.42 = 0.413 → 24.4° || diamond: 1 ÷ 2.42 = 0.413 → 24.4° :: 빛이 안에서 여러 번 반사되어 반짝여요. // Light reflects many times inside, which makes it sparkle.
? 물속에서 위를 올려다본 잠수부는 하늘을 어떻게 볼까요? // What does a diver looking up from under water see?
> 반각 48.8°의 둥근 창 안에 하늘 전체 || the whole sky within a circle, 48.8° from vertical :: 하늘의 모든 빛이 꺾여 이 원 안으로 들어와요. // Light from the entire sky is bent into this circle.
> 그 바깥은 거울 || outside it, a mirror :: 전반사 때문에 바닥이 비쳐 보여요. // Total internal reflection shows the bottom instead.
! 빛이 언제나 물 밖으로 나온다고 하기 → 임계각보다 크게 닿으면 모두 되돌아가요 // Light always gets out of water → Beyond the critical angle, all of it reflects back
* 계산한 sin 값이 1보다 크면 "틀렸다"가 아니라 "전반사"라는 답이에요. // A calculated sine above 1 is not a mistake. It means total internal reflection.
---
: 수영장 바닥의 동전을 주우려다 생각보다 깊어서 놀란 적 있나요? // Have you ever reached for a coin in a pool and found it deeper than you thought?
: 동전에서 나온 빛은 물 밖으로 나오며 꺾여요. 그런데 우리 눈은 빛이 곧게 왔다고 믿어요. // Light from the coin bends as it leaves the water. But our eyes believe that it came in a straight line.
: 그래서 꺾인 빛을 똑바로 이어 간 곳, 더 얕은 곳에 동전이 있다고 느끼는 거예요. // So we trace the bent light straight back and see the coin in a shallower place.
? 그런데 빛이 아주 비스듬히 닿으면 물 밖으로 나올 수 있을까요? // But can light get out if it hits the surface at a very steep slant?
$ sin θ = 1.02 :: 오십 도로 계산하면 사인이 일보다 커져요. 그런 각은 없어요. // Try 50 degrees and the sine comes out greater than 1. There is no such angle.
: 계산이 틀린 것이 아니에요. 빛이 하나도 나오지 못하고 모두 되돌아간다는 뜻이에요. // The calculation is not wrong. It means that no light gets out and all of it is reflected.
: 정리할게요. 굴절률이 큰 곳에서 작은 곳으로 갈 때는 전반사가 생기는지 꼭 확인하세요. // To sum up, when light goes from a higher index to a lower one, always check for total internal reflection.
# 상은 어디에 얼마나 크게 생길까 // Predict an image and test it
k 2,4
~tab [물체 거리 (cm)~Object distance (cm)] | [상 거리 (cm)~Image distance (cm)] | [상의 높이 (cm)~Image height (cm)] ; 60 | 30 | 2.0 ; 40 | 40 | 4.0 ; 30 | 60 | 8.0 ; 10 | ? | ?
S 볼록 렌즈 앞에 높이 4.0 cm인 촛불을 놓고 화면에 또렷한 상이 맺히는 곳을 찾았어요. 10 cm에 놓았을 때는 화면 어디에도 상이 없었어요. // A 4.0 cm candle was placed in front of a converging lens, and a screen was moved to find a sharp image. With the candle at 10 cm, no image formed anywhere on the screen.
? 초점 거리를 구하고, 10 cm일 때의 상이 어디에 어떻게 생기는지 계산해 보세요. // Find the focal length, then calculate where and how the image forms at 10 cm.
- 한 줄의 값으로 1/f를 구하고 다른 줄로 확인한다 // Find 1/f from one row and check it with another
- 그 f로 마지막 줄을 푼다 // Use that f for the last row
> 1/f = 1/60 + 1/30 = 3/60 → f = 20 cm :: 40 cm 줄로도 1/40 + 1/40 = 1/20이라 같아요. // The 40 cm row gives 1/40 + 1/40 = 1/20, the same.
> 1/d_i = 1/20 − 1/10 = −1/20 → d_i = −20 cm :: 음수는 상이 물체와 같은 쪽에 생기는 허상이라는 뜻이에요. 그래서 화면에 맺히지 않았어요. // A negative value means a virtual image on the same side as the object. That is why the screen showed nothing.
> m = −d_i ÷ d_o = 20 ÷ 10 = +2, 높이 2 × 4.0 = 8.0 cm || m = −d_i ÷ d_o = 20 ÷ 10 = +2, height 2 × 4.0 = 8.0 cm :: 배율이 양수라 바로 서 있고, 두 배로 커요. 돋보기로 쓰는 경우예요. // Positive means upright, and it is twice as tall. This is how a magnifying glass works.
^ 10 cm는 초점 거리 20 cm보다 짧아요. 볼록 렌즈는 물체가 초점 안에 있을 때만 허상을 만드니 맞아요. // 10 cm is less than the focal length of 20 cm, and a converging lens gives a virtual image only inside the focus.
? 촛불을 40 cm에서 30 cm로 옮기면 상은 왜 멀어지면서 커질까요? // As the candle moves from 40 cm to 30 cm, why does the image move away and grow?
> 1/d_i = 1/20 − 1/30 = 1/60 → 60 cm :: 물체가 초점에 가까울수록 나온 빛이 덜 모여 멀리 가서 만나요. // Nearer the focus, the rays leave less strongly converging and meet farther away.
> m = −60 ÷ 30 = −2 :: 상 거리가 물체 거리의 두 배니 크기도 두 배이고, 음수라 거꾸로예요. // The image distance is twice the object distance, so the image is twice as tall, and negative means inverted.
? 렌즈의 위쪽 절반을 종이로 가리면 화면의 상도 절반이 사라질까요? // If the top half of the lens is covered, does half of the image disappear?
> 상 전체가 남고 어두워짐 || whole image stays, but dimmer :: 물체의 모든 점에서 나온 빛이 렌즈의 어느 부분을 지나도 같은 곳에 모여요. // Light from every point of the object can pass through any part of the lens and still meet at the same place.
> 빛의 양만 절반 || only the amount of light is halved :: 사진기의 조리개가 이것을 이용해요. // The aperture of a camera works this way.
! d_i가 음수로 나오면 계산이 틀렸다고 지우기 → 허상이라는 뜻이니 그대로 해석해요 // A negative d_i must be an error → It means a virtual image, so interpret it
* 부호가 상의 종류를, 비가 상의 크기를 알려 줘요. // The sign tells you the kind of image, and the ratio tells you its size.
---
: 촛불을 렌즈 가까이 가져갔더니 화면에서 상이 사라졌어요. 상은 정말 없어졌을까요? // When the candle was moved close to the lens, the image vanished from the screen. Is it really gone?
$ 1/f = 1/60 + 1/30 → f = 20 cm :: 먼저 잘 맺힌 자료로 초점 거리를 구해요. 이십 센티미터예요. // First use the good data to find the focal length. It is 20 centimetres.
? 촛불을 초점보다 가까운 십 센티미터에 놓으면 어떻게 될까요? // What happens with the candle at 10 centimetres, inside the focus?
$ d_i = −20 cm :: 음수가 나왔어요. 화면 쪽이 아니라 촛불 쪽에 상이 있다는 신호예요. // The answer is negative. It signals that the image is on the candle's side, not the screen's side.
: 렌즈를 들여다보면 두 배로 커진 촛불이 똑바로 보여요. 바로 돋보기랍니다. // Look through the lens and you see the candle upright and twice as large. It is a magnifying glass.
: 빛이 실제로 모이지 않으니 화면에는 맺히지 않아요. 그래서 허상이라고 불러요. // The light does not really meet there, so no screen can show it. That is why it is called virtual.
: 정리할게요. 음수를 겁내지 마세요. 부호는 상이 어디에 있는지 알려 주는 말이에요. // To sum up, do not be afraid of a negative number. The sign tells you where the image is.
`);
(window.DXQ = window.DXQ || []).push(String.raw`
@snc2d-b
T1,2 피부 세포, 줄기세포, 신경 세포를 같은 조건에서 5일 동안 길러 수를 셌어요. 세 결과를 세포 주기와 특수화로 설명하고, 줄기세포가 5일 동안 몇 번 나뉘었는지 구하세요. 다친 척수를 고치기 어려운 까닭도 이 자료와 이으세요. // Skin cells, stem cells and nerve cells were grown for 5 days under the same conditions. Explain the three results using the cell cycle and specialization, find how many times the stem cells divided, and link the data to why spinal injuries are hard to repair.
~tab [세포~Cell type] | [처음~Day 0] | [5일 뒤~Day 5] ; [피부 세포~Skin] | 1000 | 4000 ; [줄기세포~Stem] | 1000 | 32 000 ; [신경 세포~Nerve] | 1000 | 980
+ 줄기세포가 32배, 곧 다섯 번 나뉘었다고 구한다 // Finds that stem cells increased 32 times, which is five divisions
+ 줄기세포는 아직 특수화되지 않았다고 설명한다 // Explains that stem cells are not yet specialized
+ 신경 세포는 주기를 멈추어 나뉘지 않는다고 설명한다 // Explains that nerve cells have left the cycle and do not divide
+ 척수의 신경 세포가 스스로 다시 채워지지 않는다고 잇는다 // Links this to spinal nerve cells not replacing themselves
= 줄기세포는 1000개에서 32 000개로 32배가 되었고, 2를 다섯 번 곱하면 32이므로 다섯 번, 곧 하루에 한 번쯤 나뉘었다. 아직 특수화되지 않아 세포 주기를 계속 돌 수 있기 때문이다. 피부 세포는 4배로 두 번 나뉘었는데, 닳은 피부를 메우려고 알맞게 분열한다. 신경 세포는 조금 죽었을 뿐 늘지 않았다. 신호를 전하도록 매우 특수화된 뒤 주기에서 빠져나와 간기에 머물기 때문이다. 그래서 척수가 다치면 남은 신경 세포가 나뉘어 빈자리를 채울 수 없고, 의사들은 줄기세포로 대신 채우는 방법을 연구한다. // Stem cells rose from 1000 to 32 000, a factor of 32. Since 2 multiplied five times is 32, they divided five times, or about once a day. They are not yet specialized, so they can keep going around the cell cycle. Skin cells increased 4 times, or two divisions, because they divide at a moderate rate to replace worn skin. The nerve cells did not increase, and a few died. Once highly specialized for carrying signals, they leave the cycle and stop dividing. After a spinal injury, the remaining nerve cells cannot divide to fill the gap, so doctors are studying ways to use stem cells instead.
T3,5 가슴이 아픈 환자 두 명의 검사 결과예요. 저마다 어느 기관계에 문제가 있는지 근거를 들어 판단하고, 엑스선 대신 초음파로 심장을 본 까닭도 설명하세요. // The table shows results for two patients with chest pain. Use evidence to judge which organ system has the problem in each, and explain why ultrasound was used for the heart and not an X-ray.
~tab # | [정상~Normal] | [환자 P~Patient P] | [환자 Q~Patient Q] ; [심장이 1분에 보내는 피~Blood pumped per minute] | 5.0 L | 2.8 L | 5.2 L ; [폐 엑스선~Lung X-ray] | [맑음~clear] | [맑음~clear] | [하얀 얼룩~white patch] ; [피의 산소 (%)~Blood oxygen (%)] | 98 | 95 | 86
+ P는 피의 양 2.8 L로 순환계의 문제라고 판단한다 // Judges that P has a circulatory problem from the 2.8 L
+ Q는 얼룩과 산소 86%로 호흡계의 문제라고 판단한다 // Judges that Q has a respiratory problem from the patch and 86% oxygen
+ 두 기관계가 함께 산소를 나른다고 설명한다 // Explains that both systems work together to deliver oxygen
+ 초음파는 움직이는 심장을 방사선 없이 보여 준다고 말한다 // States that ultrasound shows the moving heart without radiation
= P의 심장은 1분에 2.8 L만 보내 정상 5.0 L의 56%이다. 폐는 맑고 피의 산소도 95%로 거의 정상이니, 산소는 피에 잘 실리지만 피가 충분히 돌지 못하는 순환계의 문제이다. Q는 심장이 5.2 L로 정상인데 폐에 하얀 얼룩이 있고 산소가 86%로 낮아, 폐렴처럼 폐에서 산소를 받아들이지 못하는 호흡계의 문제이다. 두 기관계는 산소를 세포까지 함께 나르므로 어느 쪽이 고장 나도 비슷한 증상이 나온다. 초음파는 심장이 뛰는 모습을 실시간으로 보여 주어 보내는 피의 양을 잴 수 있고, 방사선도 쓰지 않는다. // Patient P's heart pumps only 2.8 L a minute, 56% of the normal 5.0 L. The lungs are clear and blood oxygen is nearly normal at 95%, so oxygen is loaded well but too little blood circulates. This is a circulatory problem. Patient Q's heart is normal at 5.2 L, but there is a white patch on the lung and oxygen is low at 86%. The lungs are not taking in enough oxygen, perhaps because of pneumonia, so this is a respiratory problem. The two systems deliver oxygen together, so a fault in either can feel similar. Ultrasound shows the heart beating in real time, so the volume pumped can be measured, and it uses no radiation.
C1,2 "암은 몸에 없던 나쁜 세포가 밖에서 들어온 것"이라고 믿는 열두 살 동생에게, 암이 어떻게 생기는지 설명하는 편지를 쓰세요. 세포 주기, DNA, 분열을 멈추는 신호를 쓰고, 피부암을 막는 방법 하나도 담으세요. // Your twelve-year-old sibling believes that "cancer is bad cells that come in from outside." Write a letter explaining how cancer starts. Use the cell cycle, DNA and stop signals, and include one way to help prevent skin cancer.
+ 암세포가 자기 몸의 세포에서 생긴다고 바로잡는다 // Corrects the idea by saying that cancer comes from the body's own cells
+ DNA가 바뀌어 신호를 듣지 않는다고 설명한다 // Explains that changed DNA makes a cell ignore signals
+ 나뉨이 멈추지 않아 덩어리가 된다고 말한다 // States that uncontrolled division forms a tumour
+ 햇빛 막기 같은 예방법을 DNA와 잇는다 // Links prevention, such as sunscreen, to protecting DNA
= 동생에게. 암은 감기처럼 밖에서 들어오는 것이 아니라 내 몸의 세포가 변해서 생겨. 건강한 세포는 필요할 때만 나뉘고, "이제 그만"이라는 신호를 들으면 멈춰. 언제 나뉠지 적어 둔 설명서가 DNA인데, 여러 번 다쳐서 글자가 바뀌면 세포가 멈추라는 신호를 못 알아들어. 그러면 세포 주기를 쉬지 않고 돌아 덩어리를 만들고, 일부는 피를 타고 다른 곳으로 가기도 해. 햇빛 속 자외선은 피부 세포의 DNA를 다치게 해. 그러니 밖에서 놀 때 모자를 쓰고 선크림을 바르자. // Dear little one, cancer does not come in from outside like a cold. It starts when one of our own cells changes. Healthy cells divide only when they are needed, and they stop when they get a "that's enough" signal. The instructions for when to divide are in the DNA. If the DNA is damaged many times and its letters change, the cell can no longer understand the stop signal. It goes around the cell cycle again and again and forms a lump called a tumour, and some cells may travel through the blood to other places. Ultraviolet light from the Sun can damage the DNA in skin cells, so let's wear hats and sunscreen when we play outside.
A3,4 우주 정거장에서 상추를 기르며 사람도 함께 살아요. 사람의 어떤 기관계와 식물의 어떤 조직이 서로에게 필요한 물질을 주고받는지 설명하고, 중력이 거의 없는 곳에서 뿌리와 물관의 일이 어려워지는 까닭과 해결 방법을 하나 제안하세요. // Astronauts grow lettuce on a space station. Explain which human organ systems and which plant tissues exchange materials that each other needs. Then say why the work of roots and xylem may be harder with almost no gravity, and suggest one solution.
+ 호흡계와 잎의 기공이 CO₂와 O₂를 주고받는다고 말한다 // States that the respiratory system and stomata exchange CO₂ and O₂
+ 소화계가 잎의 당을 쓴다고 말한다 // States that the digestive system uses sugars made in the leaf
+ 물이 아래로 스미지 않고 방울로 뭉쳐 뿌리에 고르게 닿지 않는다고 설명한다 // Explains that water does not drain down but clings in blobs, so it does not reach roots evenly
+ 심지나 바람 같은 알맞은 해결책을 낸다 // Suggests a sensible solution, such as wicks or a fan
= 사람의 호흡계는 이산화 탄소를 내보내고 산소를 받아들인다. 상추는 잎의 기공으로 그 이산화 탄소를 받아 잎살 조직에서 당과 산소를 만든다. 사람의 소화계는 상추의 당과 비타민을 얻으므로 서로 필요한 물질을 주고받는 셈이다. 물관이 물을 끌어 올리는 힘은 증산이라 중력이 없어도 일한다. 하지만 물이 아래로 스며들지 않고 방울로 뭉쳐, 어떤 뿌리는 물에 잠겨 산소가 모자라고 어떤 뿌리는 마른다. 젖은 천 심지로 물을 고르게 보내고, 선풍기로 잎 둘레의 축축한 공기를 날려 증산을 도우면 된다. // The human respiratory system gives off carbon dioxide and takes in oxygen. Lettuce takes in that carbon dioxide through its stomata and uses it in its mesophyll tissue to make sugar and oxygen. The digestive system then gets sugars and vitamins from the lettuce, so each supplies what the other needs. Xylem moves water by transpiration, which works without gravity. But water does not drain downward. It clings in blobs, so some roots are flooded and lack oxygen while others stay dry. A cloth wick could spread water evenly, and a fan could clear the moist air around the leaves to help transpiration.
A2,5 어느 병원이 무릎 연골이 닳은 환자에게 줄기세포 치료를 하려고 해요. 환자 자신의 골수에서 얻는 방법과 배아에서 얻는 방법이 있어요. 하나를 추천하고 특수화, 거부 반응, 윤리를 따지세요. 치료가 잘 되었는지 확인할 영상 기술도 골라 까닭을 쓰세요. // A hospital plans stem cell treatment for worn knee cartilage. Cells could come from the patient's own bone marrow or from embryos. Recommend one, considering specialization, rejection and ethics. Then choose an imaging technology to check whether it worked, with a reason.
+ 한 방법을 고르고 될 수 있는 세포의 범위를 비교한다 // Chooses one and compares the range of cells each can become
+ 자기 세포는 거부 반응이 적다고 말한다 // States that the patient's own cells are less likely to be rejected
+ 배아를 쓰는 데 대한 윤리 문제를 말한다 // Raises the ethical issue of using embryos
+ 연골을 보기에 MRI가 알맞다고 까닭과 함께 말한다 // Chooses MRI because it shows soft tissue such as cartilage
= 나는 환자 자신의 골수에서 얻은 줄기세포를 추천한다. 배아 줄기세포는 거의 모든 세포가 될 수 있지만, 골수의 줄기세포도 뼈와 연골 세포로 특수화할 수 있어 이 일에는 충분하다. 자기 세포라 면역계가 공격할 걱정이 적어 억제하는 약도 덜 쓴다. 배아를 쓰면 생명을 어떻게 볼지에 대한 윤리 문제도 생긴다. 다만 골수를 뽑는 일은 아프고 나이가 들면 세포가 적다. 결과는 MRI로 확인하겠다. 엑스선은 뼈는 잘 보여 주지만 무른 연골은 거의 보이지 않고, MRI는 무른 조직을 자세히 보여 주며 방사선도 쓰지 않는다. // I recommend stem cells from the patient's own bone marrow. Embryonic stem cells can become almost any cell, but marrow stem cells can specialize into bone and cartilage, which is enough here. Because they are the patient's own cells, the immune system is unlikely to attack them, so fewer drugs are needed. Using embryos also raises ethical questions about how we view early human life. On the other hand, collecting marrow is painful, and older people have fewer stem cells. I would check the result with MRI. X-rays show bone well but hardly show soft cartilage, while MRI shows soft tissue in detail and uses no radiation.
@snc2d-c
T2,3 베이킹 소다의 양을 늘리며 식초 100 mL와 반응시켜 생긴 CO₂를 쟀어요. 그래프가 꺾이는 까닭을 설명하고, 식초를 200 mL로 늘렸을 때 베이킹 소다 12 g에서 생길 CO₂를 예측하세요. // Different masses of baking soda were added to 100 mL of vinegar, and the CO₂ was measured. Explain why the graph levels off, and predict the CO₂ from 12 g of baking soda with 200 mL of vinegar.
~gr [베이킹 소다 (g)~baking soda (g)] ; [생긴 CO₂ (g)~CO₂ formed (g)] ; 0,0 2,1.05 4,2.1 6,3.15 8,3.7 10,3.7 12,3.7
+ 처음에는 베이킹 소다가 2 g 늘 때 CO₂가 약 1.05 g 는다고 말한다 // States that CO₂ rises by about 1.05 g for every 2 g at first
+ 평평한 곳에서는 식초의 산이 다 쓰였다고 설명한다 // Explains that the acid in the vinegar is used up where it levels off
+ 200 mL에서는 12 g이 모두 반응할 수 있다고 판단한다 // Judges that all 12 g can react with 200 mL
+ 약 6.3 g을 예측한다 // Predicts about 6.3 g
= 처음에는 베이킹 소다가 2 g 늘 때마다 CO₂가 1.05 g씩 고르게 는다. 산이 넉넉해서 넣은 만큼 모두 반응하기 때문이다. 3.7 g에서 평평해진 것은 식초 100 mL 속의 산이 다 쓰였다는 뜻이고, 그 뒤에 넣은 베이킹 소다는 바닥에 남는다. 3.7 ÷ 0.525 ≈ 7.0이므로 산 100 mL는 베이킹 소다 약 7 g과 반응한다. 식초가 200 mL이면 약 14 g까지 반응할 수 있으니 12 g은 모두 반응한다. 그러므로 CO₂는 12 × 0.525 = 6.3 g 생길 것이다. // At first, every extra 2 g of baking soda gives 1.05 g more CO₂, because there is plenty of acid and all of the soda reacts. The graph levels off at 3.7 g because the acid in 100 mL of vinegar has been used up, and any extra soda is left over. Since 3.7 ÷ 0.525 ≈ 7.0, that much acid reacts with about 7 g of baking soda. With 200 mL of vinegar, up to about 14 g could react, so all 12 g will. The CO₂ formed should be 12 × 0.525 = 6.3 g.
T1,3 금속 X의 산화물에는 두 가지가 있어요. 표를 보고 X 이온의 전하를 저마다 구해 이름을 X(로마 숫자) 꼴로 쓰고, 두 산화물 가운데 하나를 탄소와 함께 가열해 금속을 얻는 반응이 어떤 종류인지 설명하세요. // A metal X forms two oxides. Find the charge of X in each and name the oxides using Roman numerals. Then explain what type of reaction occurs when an oxide is heated with carbon to give the metal.
~tab [산화물~Oxide] | [화학식~Formula] | [색~Colour] ; 1 | X₂O | [붉은색~red] ; 2 | XO | [검은색~black]
+ 산화 이온이 O²⁻임을 쓴다 // Uses the oxide ion, O²⁻
+ X⁺와 X²⁺를 구한다 // Finds X⁺ and X²⁺
+ 산화 X(I), 산화 X(II)로 이름 붙인다 // Names them X(I) oxide and X(II) oxide
+ 탄소가 X의 자리를 차지하는 단일 치환이라고 설명한다 // Explains that carbon replaces X in a single displacement reaction
= 산소는 언제나 O²⁻ 이온이고, 화합물의 전하를 더하면 0이어야 한다. X₂O에서는 X 두 개가 +2를 나누므로 하나에 +1이고, 이름은 산화 X(I)이다. XO에서는 X 하나가 +2이므로 산화 X(II)이다. 색이 붉은색과 검은색으로 다른 것도 두 물질이 서로 다르다는 증거이다. 탄소와 함께 가열하면 2XO + C → 2X + CO₂처럼 탄소가 산소와 결합하며 X를 밀어낸다. 원소 하나가 화합물 속 원소의 자리를 차지하므로 단일 치환이다. 붉은 산화물과 검은 산화물을 만드는 구리가 X의 좋은 후보이다. // Oxygen forms the O²⁻ ion, and the charges in a compound must add to zero. In X₂O, two X ions share a charge of +2, so each is +1, and the name is X(I) oxide. In XO, one X ion is +2, so it is X(II) oxide. The different colours also show that they are different substances. When heated with carbon, as in 2XO + C → 2X + CO₂, carbon joins with the oxygen and pushes out X. One element takes the place of another in a compound, so this is single displacement. Copper, which has a red and a black oxide, is a good candidate for X.
C2,4 속이 쓰린 사람이 먹는 제산제에는 Mg(OH)₂나 CaCO₃가 들어 있어요. 두 물질이 위산 HCl과 반응하는 식을 계수를 맞추어 쓰고, 하나를 먹었을 때만 트림이 나오는 까닭을 약국 손님이 알아듣게 설명하세요. 많이 먹으면 안 되는 까닭도 쓰세요. // Antacids contain Mg(OH)₂ or CaCO₃. Write balanced equations for the reaction of each with stomach acid, HCl. Explain to a customer why only one of them causes burping, and why taking too many is a bad idea.
+ Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O를 쓴다 // Writes Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O
+ CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂를 쓴다 // Writes CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂
+ CO₂ 기체 때문에 트림이 나온다고 설명한다 // Explains that CO₂ gas causes the burping
+ 산이 너무 줄면 소화나 세균을 막는 일이 어려워진다고 말한다 // States that too little acid harms digestion or defence against germs
= 두 약 모두 위산을 중화해 속쓰림을 줄여 줍니다. 수산화 마그네슘은 Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O로 반응해 소금의 한 종류와 물만 만듭니다. 탄산 칼슘은 CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂로 반응해 이산화 탄소 기체도 만듭니다. 콜라를 마셨을 때처럼 이 기체가 위에서 올라와 트림이 나오는 것입니다. 많이 드시면 위의 pH가 너무 올라가 단백질이 잘 소화되지 않고, 음식에 섞인 세균도 덜 죽습니다. 설명서의 양을 지키고, 2주 넘게 쓰리면 의사를 만나세요. // Both medicines neutralize stomach acid and ease the burning. Magnesium hydroxide reacts as Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O and makes only a salt and water. Calcium carbonate reacts as CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, so it also makes carbon dioxide gas. As with a fizzy drink, that gas comes back up as a burp. If you take too many, the pH in your stomach rises too far. Protein is then not digested well, and fewer of the germs in your food are killed. Follow the dose on the label, and see a doctor if the pain lasts more than two weeks.
A4,5 화학 공장의 차가 넘어져 진한 염산이 도랑으로 흘렀어요. 소방대는 물로 씻어 내기, 수산화 나트륨 붓기, 탄산 칼슘 가루 뿌리기를 두고 고민해요. 하나를 추천하고 다른 두 방법의 위험을 쓰세요. 일하는 사람에게 필요한 WHMIS 정보와 보호구도 쓰세요. // A truck has spilled concentrated hydrochloric acid into a ditch. Firefighters are considering washing it with water, pouring in sodium hydroxide, or spreading powdered calcium carbonate. Recommend one, give the risks of the other two, and state the WHMIS information and protective gear that workers need.
+ 탄산 칼슘을 추천하고 중화한다고 설명한다 // Recommends calcium carbonate because it neutralizes the acid
+ 물로 씻으면 넓게 퍼진다고 말한다 // States that washing spreads the acid
+ 수산화 나트륨은 부식성이 있고 열을 많이 낸다고 말한다 // States that sodium hydroxide is corrosive and releases much heat
+ 부식성 표지나 SDS, 알맞은 보호구를 쓴다 // Names the corrosion symbol or SDS and suitable protective gear
= 탄산 칼슘 가루를 추천한다. 산과 만나 염화 칼슘, 물, 이산화 탄소가 되어 산을 중화하고, 많이 뿌려도 물에 거의 녹지 않아 도랑이 강한 염기가 될 걱정이 없다. 기포가 멈추면 산이 다 없어졌다는 표시도 된다. 물로 씻으면 산이 묽어지지만 양은 그대로라 강으로 넓게 퍼진다. 수산화 나트륨은 그것도 부식성이 강하고, 반응하며 열을 많이 내어 산이 튈 수 있으며, 지나치면 물이 강한 염기가 된다. 작업자는 부식성 그림 표지와 SDS로 위험과 응급 처치를 확인하고, 산에 견디는 장갑, 보안경, 보호복, 호흡 보호구를 갖추어야 한다. // I recommend powdered calcium carbonate. It reacts with the acid to form calcium chloride, water and carbon dioxide, which neutralizes the acid. Any excess hardly dissolves, so the ditch will not become strongly basic, and when the bubbling stops, the acid is gone. Washing with water dilutes the acid but does not remove it, so it would spread to the river. Sodium hydroxide is itself corrosive, and the reaction releases so much heat that acid could splash. Too much would leave the water strongly basic. Workers should check the corrosion pictogram and the SDS for hazards and first aid, and wear acid-resistant gloves, goggles, protective suits and breathing protection.
A1,3 해변 집의 물에는 철 이온이 많아 빨래에 붉은 얼룩이 생겨요. 물에 염기를 넣으면 Fe³⁺가 물에 녹지 않는 Fe(OH)₃가 되어 걸러 낼 수 있어요. FeCl₃와 NaOH가 반응하는 식을 계수를 맞추어 쓰고 반응의 종류를 말하세요. 이 방법으로 물을 처리할 때 마지막에 꼭 확인할 것도 까닭과 함께 쓰세요. // Well water at a cottage has so much iron that it stains the laundry. Adding a base turns Fe³⁺ into solid Fe(OH)₃, which can be filtered out. Write the balanced equation for FeCl₃ with NaOH and name the reaction type. Then state, with a reason, what must be checked at the end of the treatment.
+ FeCl₃ + 3NaOH → Fe(OH)₃ + 3NaCl을 쓴다 // Writes FeCl₃ + 3NaOH → Fe(OH)₃ + 3NaCl
+ 이중 치환이라고 말한다 // Names it as double displacement
+ Fe³⁺ 하나에 OH⁻ 세 개가 필요한 까닭을 전하로 설명한다 // Uses charge to explain why one Fe³⁺ needs three OH⁻
+ 남은 염기 때문에 pH를 확인해야 한다고 말한다 // States that the pH must be checked because base may remain
= 반응식은 FeCl₃ + 3NaOH → Fe(OH)₃ + 3NaCl이다. 양쪽 모두 Fe 1개, Cl 3개, Na 3개, O 3개, H 3개로 맞다. Fe³⁺의 전하가 +3이고 OH⁻는 −1이므로, 전하의 합이 0이 되려면 OH⁻가 세 개 필요하다. 두 화합물의 이온이 서로 짝을 바꾸므로 이중 치환이다. 생긴 Fe(OH)₃는 적갈색 고체라 거르면 빠지고, 물에는 소금이 조금 남는다. 마지막에는 pH를 꼭 재야 한다. 염기를 지나치게 넣으면 물이 강한 염기가 되어 피부와 눈을 해치기 때문이다. 남은 철의 농도도 함께 재는 것이 좋다. // The equation is FeCl₃ + 3NaOH → Fe(OH)₃ + 3NaCl. Each side has 1 Fe, 3 Cl, 3 Na, 3 O and 3 H. The iron ion has a charge of +3 and hydroxide has −1, so three OH⁻ are needed for the charges to add to zero. The ions of the two compounds swap partners, so this is double displacement. Fe(OH)₃ is a reddish-brown solid that a filter removes, leaving a little salt in the water. At the end the pH must be checked, because too much base would make the water harmful to skin and eyes. It is also wise to measure how much iron remains.
@snc2d-d
T2,3 어느 북극 바다의 자료예요. 얼음과 흡수한 햇빛의 관계를 숫자로 설명하고, 이 되먹임이 양인지 음인지 판단하세요. 얼음이 다 녹은 뒤에는 이 되먹임이 어떻게 될지도 추리하세요. // The table gives data for an Arctic sea. Use numbers to describe how ice relates to absorbed sunlight, and judge whether the feedback is positive or negative. Then infer what happens to this feedback once all the ice has melted.
~tab [해~Year] | [여름 얼음 (백만 km²)~Summer ice (million km²)] | [흡수한 햇빛 (%)~Sunlight absorbed (%)] | [물의 온도 (°C)~Water temperature (°C)] ; 1980 | 7.8 | 38 | −0.8 ; 2000 | 6.3 | 47 | −0.2 ; 2020 | 3.9 | 62 | 0.9
+ 얼음이 줄며 흡수와 온도가 오른 것을 숫자로 말한다 // Uses numbers to state that ice fell while absorption and temperature rose
+ 얼음의 반사율이 바닷물보다 높다고 설명한다 // Explains that ice has a higher albedo than water
+ 결과가 원인을 키우므로 양의 되먹임이라고 판단한다 // Judges it positive because the result strengthens the cause
+ 얼음이 없으면 더 줄 것이 없어 이 되먹임이 멈춘다고 추리한다 // Infers that this feedback ends when no ice is left to lose
= 1980년부터 2020년까지 얼음은 7.8에서 3.9로 절반이 되었고, 흡수한 햇빛은 38%에서 62%로, 물의 온도는 −0.8 °C에서 0.9 °C로 올랐다. 얼음은 햇빛을 많이 돌려보내지만 어두운 바닷물은 대부분 흡수한다. 얼음이 줄면 더 흡수하고, 물이 데워져 얼음이 더 녹는다. 결과가 처음의 변화를 키우므로 양의 되먹임이다. 1980~2000년보다 2000~2020년에 얼음이 더 빨리 준 것도 이와 맞는다. 여름 얼음이 다 없어지면 반사율이 더 낮아질 것이 없어 이 되먹임은 멈추지만, 많이 흡수하는 상태는 그대로 남아 바다는 계속 따뜻하다. // From 1980 to 2020 the ice halved, from 7.8 to 3.9 million km², while absorbed sunlight rose from 38% to 62% and the water warmed from −0.8 °C to 0.9 °C. Ice reflects much of the sunlight, but dark water absorbs most of it. Less ice means more absorption, which warms the water and melts more ice. The result strengthens the first change, so the feedback is positive. The faster loss of ice after 2000 fits this. Once the summer ice is gone, the albedo cannot fall any further, so this feedback stops. The high absorption remains, however, so the sea stays warm.
C1,4 할머니가 "내가 어릴 때도 더운 해가 있었으니 기후변화는 새로운 일이 아니다"라고 하세요. 날씨와 기후의 차이, 그리고 서로 다른 증거 두 가지를 써서 공손하게 답하는 말을 쓰세요. // Your grandmother says, "We had hot years when I was young too, so climate change is nothing new." Write a respectful reply that uses the difference between weather and climate and two independent kinds of evidence.
+ 한 해의 더위와 오랜 평균을 구별한다 // Distinguishes one hot year from a long-term average
+ 서로 다른 증거 둘을 바르게 든다 // Gives two correct, independent kinds of evidence
+ 사람의 활동과 잇는다 // Links the change to human activity
+ 할머니의 경험을 존중하는 말투를 쓴다 // Uses a tone that respects her experience
= 할머니 말씀대로 그때도 더운 해가 있었어요. 어느 한 해의 더위는 날씨라서 언제나 오르내려요. 기후는 30년쯤을 평균 낸 것인데, 요즘은 그 평균이 통째로 올라가 예전에 드물던 더위가 자주 와요. 증거는 하나가 아니에요. 온도계 기록은 지구 평균이 1.1 °C 넘게 올랐다고 하고, 온도계와 상관없는 빙하도 온 세계에서 줄고 있어요. 얼음 속 공기를 보면 지금의 이산화 탄소가 80만 년 동안 가장 많은데, 석탄과 석유를 많이 쓴 때부터 치솟았어요. 할머니가 어릴 때 겨울이 어땠는지도 더 들려주세요. // You are right, Grandma, there were hot years then too. One hot year is weather, and weather always goes up and down. Climate is the average over about 30 years, and now that whole average has moved up, so heat that used to be rare comes often. There is more than one kind of evidence. Thermometer records show that the global average has risen by more than 1.1 °C, and glaciers, which know nothing about thermometers, are shrinking around the world. Air trapped in old ice shows that carbon dioxide is higher now than at any time in 800 000 years, and it shot up once we began burning a lot of coal and oil. Please tell me more about the winters when you were a girl.
A2,4 인구 5만인 도시가 해마다 50만 톤의 CO₂를 내보내요. 10년 안에 20만 톤을 줄여야 하고 예산은 9000만 달러예요. 표에서 방법을 골라 목표와 예산에 맞는 계획을 세우고, 숫자에 나오지 않는 좋은 점이나 문제도 하나 쓰세요. // A city of 50 000 people emits 500 000 t of CO₂ a year. Within 10 years it must cut 200 000 t a year with a budget of $90 million. Choose measures that meet both limits, and discuss one benefit or problem that the numbers do not show.
~tab [방법~Measure] | [줄이는 양 (톤/년)~Cut (t/year)] | [비용 (백만 달러)~Cost (million $)] ; [건물 단열~Insulate buildings] | 80 000 | 40 ; [전기 버스~Electric buses] | 30 000 | 35 ; [열펌프~Heat pumps] | 90 000 | 30 ; [쓰레기장 메테인 모으기~Capture landfill methane] | 40 000 | 10
+ 합이 20만 톤 이상인 조합을 고른다 // Chooses a set that cuts at least 200 000 t
+ 비용이 9000만 달러 안임을 보인다 // Shows that the cost is within $90 million
+ 1톤에 드는 비용이나 효율을 견준다 // Compares cost per tonne or effectiveness
+ 숫자에 없는 좋은 점이나 문제를 쓴다 // Discusses a benefit or problem beyond the numbers
= 단열, 열펌프, 메테인 모으기를 고르겠다. 줄이는 양은 80 000 + 90 000 + 40 000 = 210 000톤으로 목표를 넘고, 비용은 40 + 30 + 10 = 80, 곧 8000만 달러로 예산 안이다. 해마다 줄이는 1톤에 드는 돈은 메테인이 250달러, 열펌프가 약 333달러, 단열이 500달러인데 전기 버스는 약 1167달러로 가장 비싸다. 메테인은 CO₂보다 열을 훨씬 많이 붙잡으므로 적은 돈으로 효과가 크다. 버스를 뺀 것은 아쉽다. 버스는 공기를 깨끗하게 하고 차 없는 사람을 돕기 때문이다. 남은 1000만 달러로 몇 대부터 시작하면 좋겠다. // I would choose insulation, heat pumps and methane capture. Together they cut 80 000 + 90 000 + 40 000 = 210 000 t, more than the target, for 40 + 30 + 10 = $80 million, within the budget. For each tonne cut per year, methane capture costs $250, heat pumps about $333 and insulation $500, while electric buses cost about $1167, the most. Methane traps far more heat than CO₂, so capturing it gives a large effect for little money. Leaving out the buses has a downside that the table does not show: they clean the air and help people without cars. The remaining $10 million could buy the first few.
@snc2d-e
T3,4 같은 모양의 렌즈 두 개를 굴절률이 다른 재료로 만들어 초점 거리를 쟀어요. 굴절률이 초점 거리에 주는 영향을 스넬 법칙으로 설명하고, 렌즈 A를 물(n = 1.33)속에 넣으면 초점 거리가 어떻게 될지 예측하세요. // Two lenses of identical shape were made from different materials. Use Snell's law to explain how the refractive index affects the focal length, and predict what happens to the focal length of lens A under water (n = 1.33).
~tab [렌즈~Lens] | [굴절률 n~Index n] | [공기 중 초점 거리~Focal length in air] ; A | 1.50 | 20.0 cm ; B | 1.75 | 13.3 cm
+ 굴절률이 클수록 초점 거리가 짧다고 말한다 // States that a larger index gives a shorter focal length
+ 표면에서 더 크게 꺾이기 때문이라고 설명한다 // Explains that light bends more at each surface
+ 물속에서는 두 굴절률의 차이가 작아진다고 말한다 // States that the difference between the indices is smaller in water
+ 초점 거리가 길어진다고 예측한다 // Predicts a longer focal length
= 모양이 같은데 B의 초점 거리는 13.3 cm로 A의 20.0 cm보다 짧다. 스넬 법칙에 따르면 두 물질의 굴절률 차이가 클수록 빛이 더 크게 꺾인다. B의 1.75는 공기의 1.00과 차이가 더 크므로 빛이 표면마다 많이 꺾여 가까운 곳에서 모인다. A를 물속에 넣으면 빛은 1.33에서 1.50으로 들어가 차이가 0.50에서 0.17로 줄어든다. 덜 꺾이므로 빛은 훨씬 먼 곳에서 모이고, 초점 거리는 20.0 cm보다 몇 배 길어질 것이다. 물속에서 눈을 뜨면 흐리게 보이는 것도 같은 까닭이다. // The shapes are the same, but B has a focal length of 13.3 cm, shorter than A's 20.0 cm. By Snell's law, the greater the difference between two indices, the more light bends. The index of B, 1.75, differs more from that of air, 1.00, so light bends more at each surface and meets closer to the lens. Under water, light would enter lens A from 1.33 into 1.50, so the difference shrinks from 0.50 to 0.17. The light bends less and meets much farther away, so the focal length should become several times longer than 20.0 cm. This is also why things look blurry when you open your eyes under water.
C2,3 자동차의 옆 거울에는 "사물이 보이는 것보다 가까이 있음"이라고 적혀 있고, 물속의 물고기는 실제보다 얕게 보여요. 두 경우 모두 눈이 속는 까닭을 설명하되, 하나는 반사, 하나는 굴절이라는 것과 두 상이 모두 허상이라는 것이 드러나게 쓰세요. // A car's side mirror says, "Objects in mirror are closer than they appear," and a fish in water looks shallower than it is. Explain why our eyes are fooled in each case, making clear that one is reflection and the other refraction, and that both images are virtual.
+ 옆 거울은 볼록 거울이라 작고 바로 선 상을 만든다고 말한다 // States that the mirror is convex and gives a smaller, upright image
+ 작게 보여 멀다고 느낀다고 설명한다 // Explains that a smaller image seems farther away
+ 물에서 나오는 빛이 법선에서 멀어지게 꺾인다고 설명한다 // Explains that light leaving water bends away from the normal
+ 두 상 모두 빛이 실제로 모이지 않는 허상이라고 말한다 // States that both are virtual because the light does not really meet there
= 우리 눈은 빛이 언제나 곧게 왔다고 여기고, 들어온 방향으로 선을 거꾸로 이어 물체의 자리를 정한다. 옆 거울은 넓은 곳을 보여 주는 볼록 거울이다. 반사된 빛이 퍼져서, 거꾸로 이으면 거울 뒤에 작고 바로 선 상이 생긴다. 차가 작게 보이니 뇌는 멀리 있다고 느끼지만 실제로는 가깝다. 물고기의 경우는 굴절이다. 빛이 물에서 공기로 나올 때 법선에서 멀어지게 꺾이므로, 거꾸로 이으면 실제보다 위에서 만난다. 두 곳 모두 빛이 정말로 모이는 것이 아니라 그런 것처럼 보일 뿐이므로 허상이고, 화면에 맺히지 않는다. // Our eyes assume that light always came in a straight line, so we trace it straight back to decide where an object is. A side mirror is convex, which gives a wide view. The reflected rays spread out, and traced back they form a small, upright image behind the mirror. The car looks small, so the brain judges it to be far away, although it is close. The fish involves refraction. Light leaving the water bends away from the normal, so the rays traced back meet above the real fish. In both cases the light does not really pass through the image. It only seems to. Both images are therefore virtual and cannot be shown on a screen.
A2,5 치과 의사가 쓸 입안 거울과 빛을 고르려고 해요. 이를 두 배로 크게, 바로 선 모습으로 보아야 해요. 거울은 이에서 2.0 cm 떨어져요. 알맞은 거울의 종류를 고르고 초점 거리를 구하세요. 전등은 백열전구와 LED 가운데 하나를 고르고 빛을 내는 방법으로 까닭을 쓰세요. // A dentist needs a mouth mirror and a lamp. The tooth must look upright and twice as large, with the mirror 2.0 cm from the tooth. Choose the type of mirror and find its focal length. Then choose an incandescent bulb or an LED, using how each produces light as your reason.
+ 오목 거울을 고르고 초점 안에 놓는다고 말한다 // Chooses a concave mirror with the tooth inside the focus
+ 상 거리 −4.0 cm를 구한다 // Finds an image distance of −4.0 cm
+ 초점 거리 4.0 cm를 구한다 // Finds a focal length of 4.0 cm
+ LED가 열을 적게 낸다고 빛을 내는 방법과 이어 설명한다 // Chooses the LED because it gives little heat, linked to how it makes light
= 바로 서고 커진 상을 만드는 거울은 물체가 초점 안에 있을 때의 오목 거울뿐이다. 볼록 거울과 평면거울은 크게 만들지 못한다. 배율이 +2이면 −d_i ÷ 2.0 = 2이므로 d_i = −4.0 cm이고, 상은 거울 뒤의 허상이다. 1/f = 1/2.0 − 1/4.0 = 1/4.0이므로 초점 거리는 4.0 cm이다. 물체 거리 2.0 cm가 초점 거리보다 짧으니 맞다. 전등은 LED를 고르겠다. 백열전구는 필라멘트를 뜨겁게 달구어 빛을 내서 에너지의 대부분이 열이 되고 입안이 뜨거워진다. LED는 반도체에서 전자가 에너지를 내놓으며 바로 빛을 내므로 훨씬 덜 뜨겁다. // Only a concave mirror, with the object inside its focus, gives an upright, enlarged image. Plane and convex mirrors cannot enlarge. A magnification of +2 means −d_i ÷ 2.0 = 2, so d_i = −4.0 cm, a virtual image behind the mirror. Then 1/f = 1/2.0 − 1/4.0 = 1/4.0, so the focal length is 4.0 cm. The object distance of 2.0 cm is less than this, as required. For the lamp I would choose the LED. An incandescent bulb makes light by heating a filament until it glows, so most of its energy becomes heat, which would be uncomfortable in the mouth. In an LED, electrons in a semiconductor release energy directly as light, so it stays much cooler.
`);
