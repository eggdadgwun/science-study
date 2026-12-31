/* Grade 12 화학 (SCH4U) 응용 카드. 형식은 js/apply.js 맨 위에 */
(window.APL = window.APL || []).push(String.raw`
@sch4u-b
# 숨 한 번으로 술을 찾아내는 법 // Finding alcohol in one breath
k 2,3
~flow 🍺 [에탄올 CH₃CH₂OH~ethanol CH₃CH₂OH] > 🔬 [에탄알 CH₃CHO~ethanal CH₃CHO] > 🧪 [에탄산 CH₃COOH~ethanoic acid CH₃COOH]
S 옛 음주 측정기는 주황색 중크로뮴산 이온(Cr₂O₇²⁻)이 에탄올을 산화시키며 초록색 Cr³⁺로 바뀌는 것을 이용했어요. 핏속 에탄올은 폐에서 숨으로 나오는데, 피 1 mL에는 숨 2100 mL만큼의 에탄올이 들어 있어요. // Early breath testers used orange dichromate ions (Cr₂O₇²⁻), which oxidize ethanol and turn into green Cr³⁺. Ethanol passes from blood into breath in the lungs, and 1 mL of blood holds as much ethanol as 2100 mL of breath.
? 피 100 mL에 에탄올이 0.080 g이면 숨 1 L에는 몇 mg이 들어 있을까요? 에탄올은 어떤 작용기로 바뀌나요? // If 100 mL of blood holds 0.080 g of ethanol, how many mg are in 1 L of breath? What functional groups does ethanol turn into?
- 피의 농도를 1 L로 바꾼 뒤 2100으로 나눈다 // Convert blood concentration to 1 L, then divide by 2100
- 1차 알코올이 산화되는 순서를 떠올린다 // Recall the steps in oxidizing a primary alcohol
> 0.080 g/100 mL = 0.80 g/L :: 단위를 맞추려고 100 mL를 1 L로 늘렸어요. // Scale 100 mL up to 1 L to match units.
> 0.80 ÷ 2100 = 3.8 × 10^-4 g/L = 0.38 mg/L :: 숨에는 아주 조금만 들어 있어, 색이 뚜렷하게 바뀌는 반응이 필요해요. // Breath holds very little, so a reaction with a strong colour change is needed.
> −OH → −CHO → −COOH :: 1차 알코올은 알데하이드를 거쳐 카복실산이 돼요. 탄소에 붙은 O는 늘고 H는 줄어요. // A primary alcohol becomes an aldehyde and then a carboxylic acid, gaining O and losing H at that carbon.
^ 0.38 mg/L × 2100 = 798 mg/L ≈ 0.80 g/L로 처음 값과 같아요. // 0.38 mg/L × 2100 = 798 mg/L ≈ 0.80 g/L, as before.
? 2-프로판올(소독용)과 2-메틸-2-프로판올이 숨에 있다면 색이 바뀔까요? // Would 2-propanol (rubbing alcohol) or 2-methyl-2-propanol in the breath change the colour?
> 2-프로판올: 2차 → 케톤, 색 바뀜 || 2-propanol: secondary → ketone, colour changes :: −OH가 달린 탄소에 H가 하나 있어 산화될 수 있어요. 그래서 측정기를 속일 수 있어요. // The carbon with −OH has one H, so it can be oxidized. It could give a false reading.
> 2-메틸-2-프로판올: 3차 → 반응 없음 || 2-methyl-2-propanol: tertiary → no reaction :: 그 탄소에 H가 없어 C−C 결합을 끊지 않고는 산화되지 않아요. // That carbon has no H, so it cannot be oxidized without breaking a C−C bond.
? 간도 에탄올을 같은 순서로 산화해요. 어떤 사람은 두 번째 단계의 효소가 약해 얼굴이 붉어지고 속이 울렁거려요. 어떤 물질이 쌓인 것일까요? // The liver oxidizes ethanol in the same order. In some people the enzyme for the second step is weak, and they flush and feel sick. What builds up?
> 에탄알이 쌓임 || ethanal builds up :: 첫 단계는 빠른데 다음 단계가 막히면 가운데 물질이 남아요. // If the first step is fast and the next is slow, the substance in between collects.
> C=O가 단백질과 반응 || its C=O reacts with proteins :: 알데하이드는 반응성이 커서 몸에 해롭고, 암의 위험도 높여요. // Aldehydes are reactive and harmful, and they raise the risk of cancer.
! 산화는 언제나 산소 기체와 반응하는 것이라고 하기 → 탄소가 O를 얻거나 H를 잃으면 산화예요 // Oxidation always means reacting with oxygen gas → It is oxidation whenever carbon gains O or loses H
* 1차 알코올은 카복실산까지, 2차는 케톤까지, 3차는 산화되지 않아요. // Primary alcohols go to acids, secondary to ketones, and tertiary do not oxidize.
---
: 후 하고 한 번 불었을 뿐인데 술을 마셨는지 알 수 있어요. 옛 측정기 속에는 색이 바뀌는 화학 반응이 숨어 있었죠. // One puff of breath can reveal that someone has been drinking. Early testers hid a colour-changing reaction inside.
$ 0.080 g/100 mL = 0.80 g/L :: 피 1리터에 0.8그램이면 캐나다에서 법으로 정한 한계에 이르는 양이에요. // At 0.8 grams per litre of blood, a driver has reached the legal limit in Canada.
$ 0.80 ÷ 2100 = 0.38 mg/L :: 숨에는 그 2100분의 1, 1리터에 0.38밀리그램뿐이에요. // Breath holds one part in 2100 of that, just 0.38 milligrams per litre.
: 그래서 조금만 있어도 색이 뚜렷하게 바뀌는 반응을 써요. 주황색이 초록색이 되면 에탄올이 산화된 거예요. // So we need a reaction whose colour shifts clearly with a tiny amount. When orange turns green, ethanol has been oxidized.
$ −OH → −CHO → −COOH :: 알코올이 알데하이드를 거쳐 카복실산이 돼요. 식초의 그 산이에요. // The alcohol becomes an aldehyde and then a carboxylic acid, the same one that is in vinegar.
? 그럼 모든 알코올이 이렇게 산화될까요? // So does every alcohol oxidize this way?
: 하이드록시기가 달린 탄소에 수소가 몇 개 있는지 보세요. 둘이면 산까지, 하나면 케톤까지, 없으면 반응하지 않아요. // Count the hydrogens on the carbon that carries the hydroxyl group. Two means it goes to an acid, one stops at a ketone, and none means no reaction.
: 정리할게요. 유기물의 산화는 수소를 잃고 산소를 얻는 일이에요. 어디까지 가는지는 그 탄소의 수소가 정해요. // To sum up, oxidizing an organic molecule means losing hydrogen and gaining oxygen. The hydrogens on that carbon decide how far it goes.
# 아스피린을 만들고 지키기 // Making and keeping aspirin
k 2,3,5
~tab [물질~Substance] | [몰 질량 (g/mol)~Molar mass (g/mol)] | [작용기~Functional groups] ; [살리실산~salicylic acid] | 138.1 | −OH, −COOH ; [아스피린~aspirin] | 180.2 | [에스터~ester], −COOH
S 아스피린은 살리실산의 −OH를 에스터로 바꾸어 만들어요. 살리실산 1몰에서 아스피린 1몰이 나와요. 실험에서 살리실산 2.00 g으로 아스피린 2.10 g을 얻었어요. // Aspirin is made by turning the −OH of salicylic acid into an ester. One mole of salicylic acid gives one mole of aspirin. In a lab, 2.00 g of salicylic acid gave 2.10 g of aspirin.
? 수득률을 구하고, 100%가 아닌 까닭을 써 보세요. // Find the percent yield, and explain why it is not 100%.
- 질량을 몰로 바꾸어 이론값을 구한다 // Convert to moles to find the theoretical yield
- 실제 값을 이론값으로 나눈다 // Divide the actual yield by the theoretical
> 2.00 ÷ 138.1 = 0.01448 mol :: 반응은 분자 수로 짝을 지으니 먼저 몰로 바꿔요. // Molecules react one to one, so convert to moles first.
> 0.01448 × 180.2 = 2.61 g :: 모두 바뀐다면 얻을 질량이에요. 원자가 더 붙어 처음보다 무거워요. // This is the mass if all of it reacted. It is heavier because atoms were added.
> 2.10 ÷ 2.61 = 80% :: 덜 반응했거나, 차가운 물로 씻고 거를 때 조금 녹아 나갔어요. // Some did not react, and some dissolved while it was washed and filtered.
^ 180.2 ÷ 138.1 ≈ 1.30이니 이론값은 2.00의 1.3배인 2.6 g이에요. // 180.2 ÷ 138.1 ≈ 1.30, so the theoretical yield is 1.3 times 2.00, or 2.6 g.
? 오래된 아스피린 병을 열면 식초 냄새가 나요. 무슨 반응이 일어났을까요? // An old bottle of aspirin smells of vinegar. What reaction has taken place?
> 에스터 + 물 → 살리실산 + 에탄산 || ester + water → salicylic acid + ethanoic acid :: 습기가 에스터 결합을 가수 분해했어요. 식초 냄새는 에탄산이에요. // Moisture hydrolysed the ester bond, and the smell is ethanoic acid.
> 마른 곳, 뚜껑을 꼭 || keep dry, with the lid tight :: 물이 없으면 가수 분해할 수 없어요. 욕실 선반은 좋지 않아요. // Without water there is no hydrolysis. A bathroom shelf is a poor place.
? 만든 것이 순수한지 FeCl₃ 용액으로 검사해요. 이 용액은 벤젠 고리에 바로 붙은 −OH를 만나면 보라색이 돼요. 결과를 어떻게 읽을까요? // Purity is checked with FeCl₃ solution, which turns purple with an −OH attached directly to a benzene ring. How do you read the result?
> 보라색 → 살리실산이 남음 || purple → salicylic acid remains :: 살리실산에는 고리에 붙은 −OH가 있어요. // Salicylic acid still has its −OH on the ring.
> 색 변화 없음 → 순수함 || no change → pure :: 아스피린에서는 그 −OH가 에스터로 바뀌었어요. −COOH의 OH는 이 검사에 나타나지 않아요. // In aspirin that −OH has become an ester. The OH in −COOH does not show up in this test.
! 2.10 g이 2.00 g보다 많으니 수득률이 105%라고 하기 → 몰로 바꾼 이론값 2.61 g과 견주어야 해요 // 2.10 g from 2.00 g is a 105% yield → Compare with the theoretical yield, 2.61 g, found from moles
* 에스터는 물을 내놓으며 생기고, 물을 만나면 끊어져요. // Water leaves when an ester forms from an acid and an alcohol, and water can break the ester apart.
---
: 버드나무 껍질을 달여 마시면 열이 내린다는 것은 아주 오래된 지혜예요. 화학자들은 그 성분을 조금 고쳐 아스피린을 만들었어요. // People have long known that tea from willow bark brings down a fever. Chemists changed its ingredient slightly and made aspirin.
: 원래 성분에서 나온 살리실산은 속을 몹시 쓰리게 했어요. 그래서 하이드록시기 하나를 에스터로 바꾸었죠. // Salicylic acid, from that ingredient, badly upset the stomach. So they turned one hydroxyl group into an ester.
$ 2.00 g → 0.01448 mol → 2.61 g :: 살리실산 2그램이 모두 바뀌면 아스피린 2.61그램이 돼요. 질량이 아니라 몰로 짝을 지어야 해요. // If 2 grams of salicylic acid all reacted, we would get 2.61 grams of aspirin. We match moles, not grams.
$ 2.10 ÷ 2.61 = 80% :: 실제로 얻은 것은 2.1그램이니 수득률은 80 퍼센트예요. // We actually got 2.1 grams, so the yield is 80 percent.
? 그런데 오래된 아스피린 병에서 왜 식초 냄새가 날까요? // But why does an old aspirin bottle smell like vinegar?
: 공기 속의 물이 에스터를 도로 잘라 놓은 거예요. 이것을 가수 분해라고 하고, 떨어져 나온 것이 식초의 산이에요. // Water from the air has cut the ester apart again. That is hydrolysis, and the piece that came off is the acid in vinegar.
: 그래서 약은 습한 욕실이 아니라 마른 서랍에 두는 것이 좋아요. // So medicine belongs in a dry drawer, not in a damp bathroom.
: 정리할게요. 수득률은 몰로 구한 이론값과 견주고, 에스터는 물을 조심해야 해요. // To sum up, compare the yield with a theoretical value found from moles, and keep esters away from water.
# 물에 띄워 플라스틱 가르기 // Sorting plastics by floating
k 4
~tab [플라스틱~Plastic] | [밀도 (g/cm³)~Density (g/cm³)] | [되풀이 단위~Repeating unit] ; PP | 0.90 | −CH₂−CH(CH₃)− ; HDPE | 0.95 | −CH₂−CH₂− ; PS | 1.05 | −CH₂−CH(C₆H₅)− ; PET | 1.38 | [폴리에스터~polyester]
S 재활용 공장에서는 잘게 부순 플라스틱을 액체에 넣어 뜨는 것과 가라앉는 것으로 나눠요. 물은 1.00, 물과 에탄올을 섞은 것은 0.93, 소금물은 1.15 g/cm³예요. // A recycling plant drops shredded plastic into liquids and separates what floats from what sinks. Water is 1.00 g/cm³, a water–ethanol mixture 0.93 and salt water 1.15.
? 세 액체로 네 가지를 모두 나누는 순서를 짜 보세요. // Plan an order of steps that separates all four with the three liquids.
- 둘씩 나눌 수 있는 액체를 먼저 쓴다 // Start with a liquid that splits them two and two
- 밀도가 액체보다 작으면 뜬다 // A plastic floats if its density is lower than the liquid's
> 물: PP·HDPE 뜸, PS·PET 가라앉음 || water: PP, HDPE float; PS, PET sink :: 1.00을 사이에 두고 둘씩 갈라져요. // They split on either side of 1.00.
> 물-에탄올(0.93): PP만 뜸 || water–ethanol (0.93): only PP floats :: 0.90 < 0.93 < 0.95로 둘 사이에 있는 액체예요. // This liquid lies between them, 0.90 < 0.93 < 0.95.
> 소금물(1.15): PS만 뜸 || salt water (1.15): only PS floats :: 1.05 < 1.15 < 1.38이에요. // Here 1.05 < 1.15 < 1.38.
^ 액체의 밀도가 언제나 나누려는 두 플라스틱의 밀도 사이에 있어요. // Each liquid's density lies between the two plastics being separated.
? HDPE와 LDPE는 되풀이 단위가 같은데 왜 LDPE(0.92)가 더 가볍고 잘 휠까요? // HDPE and LDPE have the same repeating unit. Why is LDPE (0.92) less dense and more flexible?
> LDPE: 가지가 많은 사슬 || LDPE: branched chains :: 가지가 걸려 사슬이 가까이 포개지지 못해요. // Branches keep the chains from packing closely.
> 사슬 사이가 멂 → 힘이 약함 || farther apart → weaker forces :: 런던 힘은 가까울수록 세요. HDPE는 곧은 사슬이 촘촘해 단단해요. // London forces are stronger up close. HDPE's straight chains pack tightly and make it stiff.
? PET는 화학적으로 단량체까지 되돌릴 수 있는데 PP는 어려워요. 중합의 종류로 설명해 보세요. // PET can be chemically returned to its monomers, but PP cannot easily. Explain from the type of polymerization.
> PET: 축합 → 에스터 결합 → 가수 분해 || PET: condensation → ester bonds → hydrolysis :: 물을 내놓으며 이어진 곳은 물을 넣어 끊을 수 있어요. // Links that formed by losing water can be broken by adding it.
> PP: 첨가 → C−C 뼈대 || PP: addition → C−C backbone :: 뼈대가 모두 튼튼한 C−C라 물이 공격할 자리가 없어요. // Its backbone is all strong C−C bonds, with nowhere for water to attack.
! 무거운 조각이 가라앉는다고 하기 → 크기가 아니라 밀도가 액체보다 큰지로 정해져요 // Heavy pieces sink → What matters is whether the density is greater than the liquid's, not the size
* 사슬의 구조가 밀도와 재활용 방법을 함께 정해요. // Chain structure decides both density and how a plastic can be recycled.
---
: 파란 재활용 통에 넣은 병들은 공장에서 잘게 부서져요. 뒤섞인 조각을 어떻게 다시 나눌까요? // The bottles in your blue bin are shredded at a plant. How are the mixed pieces sorted again?
: 놀랍게도 첫 번째 도구는 물이에요. 물보다 밀도가 작으면 뜨고, 크면 가라앉아요. // Surprisingly, the first tool is water. Pieces less dense than water float, and denser ones sink.
$ 0.90, 0.95 | 1.05, 1.38 :: 물에 넣으면 피피와 에이치디피이는 뜨고, 피에스와 페트는 가라앉아요. 단번에 둘씩 나뉘었죠. // In water, PP and HDPE float while PS and PET sink. One step splits them two and two.
? 그럼 함께 뜬 피피와 에이치디피이는 어떻게 나눌까요? // Then how do we split PP and HDPE, which both float?
$ 0.90 < 0.93 < 0.95 :: 밀도가 둘 사이에 있는 액체를 만들면 돼요. 물에 에탄올을 섞어 0.93으로 맞추면 피피만 떠요. // Make a liquid whose density lies between them. Mix ethanol into water to reach 0.93, and only PP floats.
: 같은 폴리에틸렌이라도 가지가 많은 사슬은 성기게 쌓여 가볍고 말랑해요. 곧은 사슬은 촘촘해서 단단하죠. // Even in polyethylene, branched chains pack loosely, so the plastic is light and soft. Straight chains pack tightly and make it stiff.
: 나눈 뒤에도 길이 달라요. 페트는 에스터 결합을 물로 끊어 처음 재료로 돌릴 수 있지만, 피피의 탄소 뼈대는 그러기 어려워요. // After sorting, their paths differ. Water can cut PET's ester bonds and return it to its starting materials, but the carbon backbone of PP resists that.
: 정리할게요. 사이에 있는 밀도를 찾으면 나눌 수 있고, 결합의 종류를 보면 되돌리는 방법을 알 수 있어요. // To sum up, find a density in between and you can separate them. Look at the bonds and you know how to recycle them.
@sch4u-c
# 주황색 가로등 속의 원자 // The atoms inside orange street lights
k 1,5
~bars [나트륨의 전자가 가진 에너지 (eV)~energy of sodium's outer electron (eV)] ; 3s=0 ; 3p=2.10 ; 4s=3.19 ; 3d=3.62
S 오래된 가로등이 주황색인 것은 안에 든 나트륨 때문이에요. 나트륨의 파장은 589 nm예요. h = 6.63 × 10^-34 J·s, c = 3.00 × 10^8 m/s, 1 eV = 1.60 × 10^-19 J예요. // Old street lights glow orange because they contain sodium, which emits at 589 nm. Use h = 6.63 × 10^-34 J·s, c = 3.00 × 10^8 m/s and 1 eV = 1.60 × 10^-19 J.
? 이 빛의 광자 에너지를 eV로 구하고, 어느 오비탈 사이의 이동인지 그림에서 찾아보세요. // Find the photon energy in eV, and use the chart to identify the orbitals involved.
- E = hc/λ로 광자의 에너지를 구한다 // Find the photon energy with E = hc/λ
- 두 준위의 차이가 같은 곳을 찾는다 // Find two levels with that difference
> E = 6.63 × 10^-34 × 3.00 × 10^8 ÷ 589 × 10^-9 = 3.38 × 10^-19 J :: 파장은 m로 바꾸어 넣어요. // Convert the wavelength to metres.
> 3.38 × 10^-19 ÷ 1.60 × 10^-19 = 2.11 eV :: 아주 작은 J보다 eV가 견주기 쉬워요. // Electronvolts are easier to compare than tiny numbers of joules.
> 3p → 3s: 2.10 − 0 = 2.10 eV :: 들뜬 전자가 3s로 떨어지며 꼭 그 차이만큼을 빛으로 내보내요. // The excited electron falls to 3s and gives out exactly the difference as light.
^ 노란 주황빛은 보이는 빛(1.8~3.1 eV) 안에 있으니 2.1 eV는 알맞아요. // Visible light runs from 1.8 to 3.1 eV, so 2.1 eV is reasonable for yellow-orange.
? 나트륨의 바닥상태 전자 배치를 쓰고, 왜 3s의 전자 하나가 빛을 내는 일을 맡는지 설명해 보세요. // Write sodium's ground-state configuration, and explain why the single 3s electron does the glowing.
> 1s²2s²2p⁶3s¹ :: 전자 11개를 낮은 곳부터 채웠어요. // The 11 electrons fill from the lowest level up.
> 가장 바깥, 가장 느슨함 || outermost and most loosely held :: 안쪽 전자는 핵에 세게 붙들려 훨씬 큰 에너지가 있어야 올라가요. // The inner electrons are held tightly and need far more energy to move up.
? LED 가로등은 흰빛이라 색이 잘 보이지만, 천문대는 나트륨등을 더 좋아해요. 까닭을 써 보세요. // LED lights are white and show colours well, yet observatories prefer sodium lamps. Explain why.
> 나트륨: 거의 한 가지 파장 || sodium: almost a single wavelength :: 필터로 589 nm만 막으면 별빛의 나머지를 볼 수 있어요. // A filter for 589 nm alone leaves the rest of the starlight.
> 흰 LED: 여러 파장이 이어짐 || white LED: a broad band of wavelengths :: 모든 색에 섞여 들어와 걸러 낼 수 없어요. // It mixes into every colour and cannot be filtered out.
! 전자가 올라갈 때 빛을 낸다고 하기 → 올라갈 때는 에너지를 받고, 떨어질 때 빛을 내요 // Electrons give off light as they rise → They absorb energy to rise and emit light when they fall
* 원자가 내는 빛의 색은 두 준위의 에너지 차이예요. // The colour of an atom's light is the energy gap between two levels.
---
: 밤길을 물들이던 주황색 가로등, 기억나나요? 유리 속에는 소금의 재료이기도 한 나트륨이 들어 있어요. // Do you remember the orange street lights that coloured the night? Inside the glass is sodium, the same element found in salt.
: 전기를 흘리면 나트륨의 바깥 전자가 에너지를 받아 위층으로 올라가요. 하지만 오래 머물지 못하고 내려오죠. // Electricity gives sodium's outer electron energy to jump upstairs. But it cannot stay long, and it drops back down.
$ E = hc/λ = 3.38 × 10^-19 J :: 내려올 때 나오는 빛의 에너지를 파장으로 구할 수 있어요. 플랑크 상수에 빛의 속력을 곱하고 파장으로 나눠요. // We can find the energy of the light from its wavelength. Multiply Planck's constant by the speed of light and divide by the wavelength.
$ 2.11 eV :: 전자볼트로 바꾸면 2.1이에요. // In electronvolts, that is about 2.1.
? 그래프에서 차이가 2.1인 두 층은 어디일까요? // Which two levels on the chart are 2.1 apart?
$ 3p → 3s :: 3피와 3에스예요. 계단의 높이가 정해져 있으니 빛의 색도 언제나 같아요. // They are 3p and 3s. The height of the step is fixed, so the colour is always the same.
: 천문대가 이 등을 좋아하는 까닭도 여기 있어요. 색이 하나뿐이라 그것만 가리면 별이 보이거든요. // This is also why observatories like these lamps. There is only one colour to block, and then the stars show.
: 정리할게요. 전자는 정해진 층에만 있을 수 있고, 층 사이의 차이가 빛의 색이 돼요. // To sum up, electrons can exist only on set levels, and the gap between levels becomes the colour of light.
# 물이 −80 °C에서 끓지 않는 까닭 // Why water does not boil at −80 °C
k 2,3
~gr [주기~period] ; [끓는점 (°C)~boiling point (°C)] ; [16족 H₂X~group 16, H₂X]= 2,100 3,-60 4,-41 5,-2 | [14족 XH₄~group 14, XH₄]= 2,-161 3,-112 4,-88 5,-52
S 16족 원소의 수소 화합물(H₂O, H₂S, H₂Se, H₂Te)과 14족(CH₄, SiH₄, GeH₄, SnH₄)의 끓는점이에요. // Here are the boiling points of the hydrogen compounds of group 16 (H₂O, H₂S, H₂Se, H₂Te) and group 14 (CH₄, SiH₄, GeH₄, SnH₄).
? 물이 다른 셋의 경향을 따랐다면 몇 도에서 끓었을까요? 실제와의 차이를 설명해 보세요. // If water followed the trend of the other three, at about what temperature would it boil? Explain the difference from the real value.
- 3~5주기의 경향을 2주기로 이어 본다 // Extend the trend of periods 3 to 5 back to period 2
- 분자의 모양과 분자 사이의 힘을 따진다 // Consider molecular shape and intermolecular forces
> −2, −41, −60 → 2주기는 약 −80 °C || −2, −41, −60 → about −80 °C at period 2 :: 분자가 작아질수록 전자가 적어 런던 힘이 약해지고 끓는점이 내려가요. // Smaller molecules have fewer electrons, weaker London forces and lower boiling points.
> 100 − (−80) = 180 °C 높음 || 100 − (−80) = 180 °C higher :: 물에는 더 센 힘이 따로 있다는 증거예요. // This shows that water has some stronger force.
> O−H···O 수소 결합 || O−H···O hydrogen bonds :: O는 작고 전자를 세게 당겨 H가 강한 (+)를 띠고, 옆 분자의 고립 전자쌍에 끌려요. // O is small and pulls electrons strongly, so H becomes strongly positive and is drawn to a lone pair on a neighbour.
^ 14족은 CH₄까지 곧게 내려가요. 탄소는 전기음성도가 낮고 고립 전자쌍도 없어 수소 결합을 하지 않으니까요. // Group 14 falls steadily all the way to CH₄, because carbon has low electronegativity and no lone pairs, so there are no hydrogen bonds.
? H₂O와 CH₄는 둘 다 전자쌍이 넷인데, 왜 하나는 극성이고 하나는 무극성일까요? // H₂O and CH₄ both have four electron pairs. Why is one polar and the other not?
> CH₄: 정사면체, 쌍극자가 비김 || CH₄: tetrahedral, dipoles cancel :: 네 결합이 모두 같고 고르게 퍼져 있어요. // Four identical bonds point evenly in all directions.
> H₂O: 굽은 모양(104.5°), 비기지 않음 || H₂O: bent (104.5°), they do not cancel :: 고립 전자쌍 두 개가 결합을 한쪽으로 밀어요. // Two lone pairs push the bonds to one side.
? 물이 정말 −80 °C에서 끓었다면 지구는 어떤 모습일까요? // What would Earth be like if water really boiled at −80 °C?
> 바다 없이 모두 수증기 || no oceans, only vapour :: 지구의 평균 온도 15 °C는 끓는점보다 훨씬 높아요. // Earth's average, 15 °C, would be far above the boiling point.
> 세포 속 액체도 없음 → 생명이 없음 || no liquid in cells → no life :: 우리는 수소 결합 덕분에 살아요. // We owe our lives to hydrogen bonds.
! 물이 끓을 때 수소와 산소가 떨어진다고 하기 → 분자 사이의 수소 결합이 끊어질 뿐, O−H 공유 결합은 그대로예요 // Boiling splits water into hydrogen and oxygen → Only hydrogen bonds between molecules break, not the covalent O−H bonds
* 경향에서 크게 벗어난 점은 다른 힘이 있다는 신호예요. // A point far off the trend is a sign of another force at work.
---
: 물이 100도에서 끓는 것은 당연해 보이죠? 그런데 화학자의 눈에는 아주 이상한 일이에요. // Water boiling at 100 degrees seems perfectly normal. To a chemist, it is very strange.
: 산소와 같은 줄에 있는 황, 셀레늄, 텔루륨의 수소 화합물을 보세요. 분자가 작아질수록 끓는점이 내려가요. // Look at the hydrogen compounds of sulfur, selenium and tellurium, in the same column as oxygen. The smaller the molecule, the lower it boils.
? 이 줄을 그대로 이으면 물은 몇 도에서 끓어야 할까요? // If we continue that line, where should water boil?
$ −2, −41, −60 → −80 °C :: 영하 80도쯤이에요. 그렇다면 바다는 모두 수증기였겠죠. // Around minus 80 degrees. Then every ocean would be vapour.
$ 100 − (−80) = 180 :: 실제는 그보다 180도나 높아요. 물 분자를 서로 붙잡는 특별한 힘이 있다는 뜻이에요. // The real value is 180 degrees higher. Something special must be holding water molecules together.
: 바로 수소 결합이에요. 산소가 전자를 세게 당겨 수소가 양성이 되고, 옆 분자의 산소에 달라붙어요. // It is the hydrogen bond. Oxygen pulls electrons so strongly that hydrogen turns positive and clings to the oxygen next door.
: 물이 굽은 모양인 것도 중요해요. 곧은 모양이었다면 양쪽의 당김이 비겨 극성이 없었을 거예요. // Water's bent shape matters too. If it were straight, the pulls would cancel and it would not be polar.
: 정리할게요. 자료가 경향에서 벗어나면 까닭을 물으세요. 물의 까닭은 수소 결합이에요. // To sum up, when a point breaks the trend, ask why. For water, the answer is hydrogen bonding.
# 금반지는 왜 순금이 아닐까 // Why gold rings are not pure gold
k 4
~tab [재료~Material] | [금 (질량 %)~Gold (% by mass)] | [굳기 (HV)~Hardness (HV)] ; [24K 금~24K gold] | 100 | 25 ; [18K 금~18K gold] | 75 | 150 ; [14K 금~14K gold] | 58.5 | 170
S 캐럿(K)은 금이 24 가운데 몇인지를 뜻해요. 18K 금은 나머지를 구리와 은으로 채운 합금이에요. 여기서는 구리만 섞었다고 해요. (Au 197.0, Cu 63.55 g/mol) // Karats (K) tell how many parts in 24 are gold. The rest of 18K gold is copper and silver. Here, assume it is only copper. (Au 197.0, Cu 63.55 g/mol)
? 18K 반지 8.00 g에 든 금과 구리의 원자 수의 비를 구하고, 조금 섞었을 뿐인데 훨씬 단단해지는 까닭을 써 보세요. // Find the ratio of gold atoms to copper atoms in an 8.00 g ring of 18K gold, and explain why it is so much harder than pure gold.
- 질량을 나누어 저마다 몰로 바꾼다 // Split the mass and convert each part to moles
- 금속 결합과 원자 층의 미끄러짐을 떠올린다 // Think about metallic bonding and sliding layers
> Au: 6.00 ÷ 197.0 = 0.0305 mol :: 8.00 g의 75퍼센트가 금이에요. // Gold is 75 percent of 8.00 g.
> Cu: 2.00 ÷ 63.55 = 0.0315 mol :: 구리는 가벼워서 질량은 적어도 원자가 많아요. // Copper atoms are light, so a small mass holds many.
> Au : Cu ≈ 1 : 1 :: 질량으로는 25퍼센트인데 원자로는 절반이에요. 조금 섞은 것이 아니었어요. // Copper is 25 percent by mass but half of the atoms. That is not a small addition at all.
> 크기가 다른 원자 → 층이 잘 미끄러지지 않음 || atoms of different size → layers cannot slide easily :: 울퉁불퉁한 층은 서로 걸려요. 그래서 25에서 150으로 단단해져요. // Uneven layers catch on each other, raising the hardness from 25 to 150.
^ 6.00 + 2.00 = 8.00 g으로 맞고, 원자 하나는 금이 구리보다 약 3배 무거우니 질량비 3 : 1이면 원자 수는 1 : 1이에요. // 6.00 + 2.00 = 8.00 g. A gold atom is about 3 times heavier, so a 3 : 1 mass ratio gives 1 : 1 in atoms.
? 반지를 망치로 두드리면 납작해지는데, 소금 결정을 두드리면 깨져요. 까닭을 써 보세요. // Hammer a ring and it flattens. Hammer a salt crystal and it shatters. Explain why.
> 금속: 층이 밀려도 전자가 붙잡음 || metal: electrons still hold shifted layers :: 떠다니는 전자가 어느 자리에서나 양이온을 붙들어요. // The free electrons hold the positive ions wherever they move.
> 소금: 같은 전하끼리 마주 봄 → 밀어냄 || salt: like charges line up → repel :: 한 칸만 밀려도 +와 +가 만나 갈라져요. // A shift of one place brings + next to +, and the crystal splits.
? 구리를 섞으면 전기를 더 잘 통할까요? 전선에는 왜 순수한 구리를 쓸까요? // Does mixing in copper make gold conduct better? Why is pure copper used in wires?
> 합금 → 전자가 자주 부딪힘 || alloy → electrons scatter more :: 크기가 다른 원자가 섞이면 전자의 길이 고르지 않아 저항이 커져요. // Atoms of mixed sizes make the electrons' path uneven, which raises resistance.
> 전선: 단단함보다 낮은 저항 || wires: low resistance matters more than hardness :: 쓰임에 따라 좋은 재료가 달라요. // The best material depends on the job.
! 18K는 원자의 75%가 금이라고 하기 → 질량의 75퍼센트이고, 원자로는 약 절반이에요 // 75% of the atoms in 18K gold are gold → It is 75 percent by mass and about half by atoms
* 크기가 다른 원자는 금속의 층이 미끄러지는 것을 막아요. // Atoms of a different size keep a metal's layers from sliding.
---
: 순금 반지는 이로 깨물면 자국이 날 만큼 물러요. 그래서 날마다 끼는 반지에는 다른 금속을 섞어요. // Pure gold is so soft that a bite can leave a mark. So rings for daily wear are mixed with other metals.
: 금속 속에서는 원자가 층층이 쌓여 있고, 떠다니는 전자가 풀처럼 붙들고 있어요. 층이 미끄러져도 풀은 떨어지지 않죠. // In a metal, atoms are stacked in layers with free electrons holding them like glue. Even when the layers slide, the glue does not let go.
$ Au 0.0305 mol,  Cu 0.0315 mol :: 8그램짜리 18케이 반지를 몰로 바꾸어 보면 금과 구리의 원자 수가 거의 같아요. // Convert an 8 gram ring of 18 karat gold to moles, and there are about as many copper atoms as gold.
? 질량은 금이 세 배나 많은데 어떻게 원자 수가 같을까요? // There is three times as much gold by mass, so how can the numbers be equal?
: 금 원자 하나가 구리 원자보다 세 배쯤 무겁기 때문이에요. 볼링공과 탁구공을 세는 것과 비슷해요. // Because one gold atom is about three times heavier than a copper atom. It is like counting heavy balls and light balls.
$ 25 → 150 HV :: 크기가 다른 원자가 끼면 층이 울퉁불퉁해져 잘 미끄러지지 않아요. 그래서 여섯 배나 단단해져요. // With atoms of another size mixed in, the layers become bumpy and hard to slide. The metal is six times harder.
: 소금이라면 층이 밀리는 순간 같은 전하끼리 마주 보며 깨져 버렸을 거예요. // In salt, a shifted layer would bring like charges face to face, and the crystal would crack.
: 정리할게요. 금속은 층이 미끄러져서 휘고, 크기가 다른 원자를 섞으면 덜 미끄러져 단단해져요. // To sum up, metals bend because layers slide, and mixing in atoms of a different size makes them hard by blocking the slide.
@sch4u-d
# 캠핑 버너는 열을 얼마나 낭비할까 // How much heat does a camp stove waste?
k 1
~tab [무엇~What] | [값~Value] ; [물~Water] | 1.00 kg, 10 °C → 100 °C ; [탄 프로페인~Propane burned] | 14.0 g ; [연소열~Heat of combustion] | 2220 kJ/mol ; [물의 비열~Specific heat of water] | 4.18 J/g·°C
S 캠핑장에서 프로페인(C₃H₈, 44.1 g/mol) 버너로 물을 끓였어요. 효율은 나온 열 가운데 물이 받은 비율이에요. // At a campsite, water was boiled on a propane (C₃H₈, 44.1 g/mol) stove. Efficiency is the share of the released heat that the water receives.
? 버너의 효율을 구해 보세요. 나머지 열은 어디로 갔을까요? // Find the efficiency of the stove. Where did the rest of the heat go?
- 물이 받은 열을 q = mcΔT로 구한다 // Find the heat gained by water with q = mcΔT
- 연료가 낸 열을 몰로 구해 견준다 // Find the heat from the fuel using moles, then compare
> q = 1000 × 4.18 × 90 = 376 000 J = 376 kJ :: 비열의 단위가 J/g이니 질량을 g으로 넣어요. // The specific heat is per gram, so use grams.
> 14.0 ÷ 44.1 = 0.317 mol :: 연소열은 1몰의 값이라 몰로 바꿔요. // The heat of combustion is per mole.
> 0.317 × 2220 = 705 kJ :: 버너가 실제로 낸 열이에요. // This is the heat the stove released.
> 376 ÷ 705 = 53% :: 나머지 47퍼센트는 냄비와 공기를 데우고 바람에 날아갔어요. // The other 47 percent warmed the pot and the air and blew away.
^ 완벽한 버너라면 376 ÷ 2220 × 44.1 = 7.5 g이면 돼요. 14 g의 약 절반이니 맞아요. // A perfect stove would need 376 ÷ 2220 × 44.1 = 7.5 g, about half of 14 g, which agrees.
? 냄비 뚜껑과 바람막이로 효율을 70%로 올리면 물 1 kg마다 몇 g을 아낄까요? // If a lid and windscreen raise the efficiency to 70%, how many grams are saved per kg of water?
> 376 ÷ 0.70 = 537 kJ → 10.7 g :: 필요한 열을 효율로 나누면 연료가 내야 할 열이에요. // Divide the heat needed by the efficiency to get what the fuel must release.
> 14.0 − 10.7 = 3.3 g :: 4분의 1쯤 아껴요. 가방도 가벼워져요. // That is almost a quarter saved, and a lighter pack.
? 이 실험으로 프로페인의 연소열을 잰다면 얼마가 나올까요? 책의 값과 견주어 보세요. // If you used this experiment to measure the heat of combustion, what value would you get? Compare it with the book.
> 376 ÷ 0.317 = 1190 kJ/mol :: 물이 받은 열만 세었기 때문이에요. // It counts only the heat that reached the water.
> 1190은 2220의 54% → 열 손실 || 1190 is 54% of 2220 → heat loss :: 그래서 진짜 측정은 물속에 잠긴 닫힌 통, 봄베 열량계로 해요. // That is why real measurements use a sealed container under water, a bomb calorimeter.
! 2220 kJ에 14.0 g을 바로 곱하기 → 1몰의 값이니 먼저 몰로 바꿔요 // Multiply 2220 kJ by 14.0 g → The value is per mole, so convert to moles first
* 물이 받은 열은 연료가 낸 열보다 언제나 적게 재어져요. // The heat measured in the water is always less than the heat the fuel released.
---
: 캠핑장에서 물 1킬로그램을 끓이면 가스가 얼마나 들까요? 그리고 그 열은 정말 다 물로 갈까요? // How much gas does it take to boil a kilogram of water at a campsite? And does all that heat really reach the water?
$ 1000 × 4.18 × 90 = 376 kJ :: 물이 받은 열부터 구해요. 질량 곱하기 비열 곱하기 온도 변화, 376킬로줄이에요. // Start with the heat the water gained. Mass times specific heat times temperature change gives 376 kilojoules.
$ 14.0 ÷ 44.1 = 0.317 mol :: 이제 연료예요. 연소열은 1몰의 값이니 그램을 몰로 바꿔요. // Now the fuel. The heat of combustion is per mole, so turn grams into moles.
$ 0.317 × 2220 = 705 kJ :: 버너는 705킬로줄을 냈어요. // The stove released 705 kilojoules.
? 물이 받은 것은 376이죠. 나머지는 사라진 걸까요? // The water got 376. Has the rest vanished?
: 사라지지 않았어요. 냄비를 데우고, 공기를 데우고, 바람을 타고 날아갔어요. 효율은 53 퍼센트예요. // Not at all. It warmed the pot, warmed the air and drifted off on the wind. The efficiency is 53 percent.
: 뚜껑을 덮고 바람막이를 세우면 효율이 올라가요. 같은 라면을 가스 4분의 1을 아끼고 끓일 수 있죠. // Put on a lid and set up a windscreen, and the efficiency rises. You can cook the same noodles with about a quarter less gas.
: 정리할게요. 에너지는 보존되지만, 우리가 원하는 곳으로 모두 가지는 않아요. 그 비율이 효율이에요. // To sum up, energy is conserved, but not all of it goes where we want. The share that does is the efficiency.
# 우주선을 미는 액체 // The liquid that pushes spacecraft
k 2,5
~tab [물질~Substance] | ΔH°f (kJ/mol) ; N₂H₄(l) | +50.6 ; N₂H₄(g) | +95.4 ; H₂O(g) | −241.8 ; N₂(g), O₂(g) | 0
S 하이드라진(N₂H₄, 32.05 g/mol)은 우주선의 작은 로켓에 쓰여요. 산소와 만나면 N₂H₄(l) + O₂(g) → N₂(g) + 2H₂O(g)로 타요. // Hydrazine (N₂H₄, 32.05 g/mol) fuels small rockets on spacecraft. With oxygen it burns as N₂H₄(l) + O₂(g) → N₂(g) + 2H₂O(g).
? 표의 생성열로 이 반응의 ΔH를 구하고, 연료 1 g이 내는 열을 구해 보세요. // Use the enthalpies of formation to find ΔH, then find the heat released per gram of fuel.
- 생성물의 합에서 반응물의 합을 뺀다 // Subtract the sum for reactants from the sum for products
- 몰 질량으로 나눠 1 g의 값을 구한다 // Divide by molar mass for the value per gram
> 생성물: 0 + 2 × (−241.8) = −483.6 || products: 0 + 2 × (−241.8) = −483.6 :: 물이 2몰이니 두 배예요. 원소 N₂의 생성열은 0이에요. // There are 2 mol of water, so double it. N₂ is an element, so its value is 0.
> 반응물: +50.6 + 0 || reactants: +50.6 + 0 :: 하이드라진은 원소보다 에너지가 높아 이미 불안정해요. // Hydrazine sits above its elements in energy, so it is already unstable.
> ΔH = −483.6 − 50.6 = −534.2 kJ :: 음수이니 열을 내놓는 발열 반응이에요. // It is negative, so the reaction is exothermic.
> 534.2 ÷ 32.05 = 16.7 kJ/g :: 우주선은 무게가 중요하니 1 g의 값으로 견주어요. // Mass matters in space, so we compare per gram.
^ 원소를 거쳐 가는 길로 확인하면, 하이드라진을 원소로 되돌리며 50.6을 내놓고 물 2몰을 만들며 483.6을 더 내놓으니 합이 534.2예요. // Go by way of the elements: breaking hydrazine back to N₂ and H₂ releases 50.6, and forming 2 mol of water releases 483.6 more, for 534.2 in all.
? 결합 에너지로도 구해 보세요. 기체로 볼게요. (N−N 160, N−H 390, O=O 498, N≡N 945, O−H 463 kJ/mol) // Now estimate it from bond energies, with everything as a gas. (N−N 160, N−H 390, O=O 498, N≡N 945, O−H 463 kJ/mol)
> 끊음: 160 + 4 × 390 + 498 = 2218 || broken: 160 + 4 × 390 + 498 = 2218 :: 결합을 끊을 때는 에너지가 들어요. // Breaking bonds takes energy in.
> 만듦: 945 + 4 × 463 = 2797 → 2218 − 2797 = −579 || formed: 945 + 4 × 463 = 2797 → 2218 − 2797 = −579 :: 액체를 기체로 바꾸는 데 드는 약 45 kJ를 빼지 않아 −534와 달라요. // It differs from −534 because the roughly 45 kJ needed to turn the liquid into gas is not included.
? 이 반응이 이렇게 많은 열을 내는 까닭을 결합에서 찾아보세요. // Look at the bonds and explain why this reaction releases so much heat.
> 약한 N−N (160) → 센 N≡N (945) || weak N−N (160) → strong N≡N (945) :: 가장 센 결합 가운데 하나가 새로 생기며 많은 에너지가 나와요. // One of the strongest bonds known is formed, releasing a great deal of energy.
> 뜨거운 기체 3몰 → 추진력 || 3 mol of hot gas → thrust :: 액체가 갑자기 많은 기체가 되어 빠르게 뿜어져 나가요. // A liquid suddenly becomes a lot of gas, which rushes out.
! 결합을 끊으면 에너지가 나온다고 하기 → 끊을 때는 들고, 만들 때 나와요 // Breaking bonds releases energy → Breaking takes energy in, and forming gives it out
* ΔH = 생성물의 생성열 − 반응물의 생성열이에요. // ΔH = formation enthalpies of products − those of reactants.
---
: 우주에는 공기도, 주유소도 없어요. 그래서 우주선은 작고 힘센 연료를 싣고 다녀요. 하이드라진이 그중 하나예요. // There is no air in space, and no gas station. So spacecraft carry small, powerful fuels. Hydrazine is one of them.
: 반응의 열을 직접 재지 않고도 구할 수 있어요. 물질마다 원소에서 만들어질 때의 열을 적은 표가 있거든요. // We can find the heat of a reaction without measuring it. There is a table of the heat involved when each substance forms from its elements.
$ 2 × (−241.8) = −483.6 :: 생성물은 물 2몰과 질소예요. 질소는 원소라 0이고, 물은 두 배로 세요. // The products are two moles of water and nitrogen. Nitrogen is an element, so it counts as zero, and water counts twice.
$ −483.6 − 50.6 = −534.2 kJ :: 여기에서 하이드라진의 값을 빼면 약 마이너스 534킬로줄이에요. // Subtract hydrazine's value, and we get about minus 534 kilojoules.
? 왜 이렇게 많은 열이 나올까요? 결합을 들여다볼까요? // Why so much heat? Shall we look at the bonds?
$ N−N 160 → N≡N 945 :: 약한 질소 단일 결합이 끊어지고, 아주 센 삼중 결합이 생겨요. 센 결합이 생길수록 에너지가 많이 나와요. // A weak nitrogen single bond breaks, and a very strong triple bond forms. The stronger the new bond, the more energy comes out.
: 게다가 액체가 뜨거운 기체로 바뀌어 뿜어져 나가니 우주선을 밀기에 안성맞춤이에요. 다만 독성이 커서 다룰 때 아주 조심해야 해요. // The liquid also turns into hot gas that rushes out, which is perfect for pushing a spacecraft. But it is very toxic and must be handled with great care.
: 정리할게요. 길이 달라도 처음과 끝이 같으면 열은 같아요. 이것이 헤스 법칙이에요. // To sum up, whatever the route, the same start and end give the same heat. That is Hess's law.
# 염소 원자 하나가 오존을 부수는 법 // How one chlorine atom destroys ozone
k 3,4
~tab [실험~Trial] | [O₃] (mol/L) | [Cl] (mol/L) | [처음 속도~Initial rate] ; 1 | 1.0 | 1.0 | 2.0 ; 2 | 2.0 | 1.0 | 4.0 ; 3 | 2.0 | 3.0 | 12
S 프레온에서 떨어져 나온 염소 원자는 높은 하늘의 오존을 부숴요. 표는 농도와 속도를 견주기 쉽게 줄여 쓴 상대 값이에요. 활성화 에너지는 염소가 없을 때 17 kJ/mol, 있을 때 2 kJ/mol쯤이에요. // Chlorine atoms from CFCs destroy ozone high in the atmosphere. The table uses relative values to make comparison easy. The activation energy is about 17 kJ/mol without chlorine and about 2 kJ/mol with it.
? 표에서 속도 법칙을 찾고 k를 구해 보세요. 오존과 염소가 모두 절반이 되면 속도는 어떻게 될까요? // Find the rate law from the table and calculate k. What happens to the rate if both ozone and chlorine are halved?
- 한 가지 농도만 바뀐 두 실험을 견준다 // Compare trials in which only one concentration changes
- 농도가 몇 배일 때 속도가 몇 배인지 본다 // Compare the factor in rate with the factor in concentration
> 1 → 2: [O₃] 2배, 속도 2배 → 1차 || 1 → 2: [O₃] × 2, rate × 2 → first order :: 2^1 = 2이니 지수는 1이에요. // 2^1 = 2, so the exponent is 1.
> 2 → 3: [Cl] 3배, 속도 3배 → 1차 || 2 → 3: [Cl] × 3, rate × 3 → first order :: 3^1 = 3이에요. // 3^1 = 3.
> 속도 = k[O₃][Cl], k = 2.0 || rate = k[O₃][Cl], k = 2.0 :: 실험 1의 값을 넣으면 2.0 = k × 1.0 × 1.0이에요. // Put in trial 1: 2.0 = k × 1.0 × 1.0.
> 절반 × 절반 = 4분의 1 || half × half = one quarter :: 두 농도의 영향을 곱해요. // The two effects multiply.
^ 실험 3으로 확인하면 2.0 × 2.0 × 3.0 = 12로 맞아요. // Trial 3 checks: 2.0 × 2.0 × 3.0 = 12.
? 두 단계가 이어져요. Cl + O₃ → ClO + O₂, 그다음 ClO + O → Cl + O₂. 염소의 구실은 무엇이고 ClO는 무엇일까요? // Two steps follow each other: Cl + O₃ → ClO + O₂, then ClO + O → Cl + O₂. What is the role of chlorine, and what is ClO?
> 합: O₃ + O → 2O₂ || sum: O₃ + O → 2O₂ :: 양쪽에 있는 Cl과 ClO를 지웠어요. // Cl and ClO appear on both sides and cancel.
> Cl = 촉매, ClO = 중간체 || Cl = catalyst, ClO = intermediate :: Cl은 먼저 쓰였다가 되살아나고, ClO는 생겼다가 쓰여 없어져요. // Cl is used and then returned. ClO is made and then used up.
? 염소의 양은 오존보다 훨씬 적은데 왜 피해가 클까요? // There is far less chlorine than ozone. Why is the damage so great?
> 하나가 수천 번 되풀이 || one atom repeats thousands of times :: 촉매는 쓰여 없어지지 않아 하나가 오존 수만 개까지 부술 수 있어요. // A catalyst is not used up, so one atom can destroy up to tens of thousands of ozone molecules.
> 활성화 에너지 17 → 2 || activation energy 17 → 2 :: 넘을 언덕이 낮아 추운 하늘에서도 빨라요. 프레온을 금지한 뒤 오존층은 조금씩 회복하고 있어요. // The hill is so low that it is fast even in the cold. Since CFCs were banned, the ozone layer has slowly been recovering.
! 균형 맞춘 식의 계수를 지수로 쓰기 → 지수는 실험으로 구해야 해요 // Use the coefficients of the balanced equation as exponents → Orders must be found by experiment
* 하나만 바꾸어 견주면 속도 법칙이 보여요. // Change one thing at a time and the rate law appears.
---
: 냉장고에서 새어 나온 기체가 20킬로미터 위의 하늘에 구멍을 냈어요. 그 주인공은 염소 원자예요. // Gas that leaked from refrigerators opened a hole in the sky, 20 kilometres up. The culprit is the chlorine atom.
: 반응이 얼마나 빠른지 알아보려면 한 번에 하나씩만 바꿔 봐야 해요. // To learn what controls the speed of a reaction, change just one thing at a time.
$ [O₃] ×2 → 속도 ×2 || [O₃] ×2 → rate ×2 :: 오존만 두 배로 하니 속도도 두 배. 그러면 1차예요. // Double only the ozone and the rate doubles. That is first order.
$ 속도 = k[O₃][Cl] || rate = k[O₃][Cl] :: 염소를 세 배로 해도 속도가 세 배예요. 그래서 둘을 곱한 식이 돼요. // Triple the chlorine and the rate triples. So the rate law multiplies the two.
? 염소는 오존보다 훨씬 적은데 왜 그렇게 무서울까요? // There is much less chlorine than ozone, so why is it so dangerous?
: 염소는 오존을 부수고 나서 다시 멀쩡한 염소로 돌아와요. 그리고 다음 오존을 찾아가죠. 촉매이기 때문이에요. // After destroying an ozone molecule, chlorine comes back unharmed and looks for the next one. It is a catalyst.
$ 17 → 2 kJ/mol :: 염소가 있으면 넘어야 할 언덕이 17에서 2로 낮아져요. 추운 하늘에서도 쉽게 넘을 수 있어요. // With chlorine, the energy hill drops from 17 to 2. It is easy to cross even in the cold of the upper air.
: 정리할게요. 속도 법칙은 실험으로 찾고, 촉매는 언덕을 낮추면서 스스로는 줄지 않아요. // To sum up, rate laws come from experiments, and a catalyst lowers the hill without being used up.
`);
(window.APL = window.APL || []).push(String.raw`
@sch4u-e
# 황산 공장의 저울질 // The balancing act in a sulfuric acid plant
k 1,2
~tab mol/L | SO₂ | O₂ | SO₃ ; [처음~Initial] | 0.80 | 0.40 | 0 ; [변화~Change] | ? | ? | ? ; [평형~Equilibrium] | ? | ? | 0.60
S 비료와 배터리에 쓰는 황산은 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH = −198 kJ로 시작해요. 어떤 온도의 통에서 평형에 이르니 SO₃가 0.60 mol/L였어요. // Sulfuric acid, used in fertilizers and batteries, begins with 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH = −198 kJ. In a vessel at one temperature, SO₃ reached 0.60 mol/L at equilibrium.
? 표를 채우고 K를 구해 보세요. // Complete the table and find K.
- 변화는 계수의 비를 따른다 // Changes follow the ratio of coefficients
- 평형 농도를 K 식에 넣는다 // Put equilibrium concentrations into the K expression
> 변화: −0.60, −0.30, +0.60 || change: −0.60, −0.30, +0.60 :: SO₃가 2 생길 때 SO₂는 2, O₂는 1이 쓰여요. // For every 2 SO₃ made, 2 SO₂ and 1 O₂ are used.
> 평형: 0.20, 0.10, 0.60 || equilibrium: 0.20, 0.10, 0.60 :: 처음 값에서 변화를 더해요. // Add the change to the initial value.
> K = 0.60² ÷ (0.20² × 0.10) = 90 :: 계수가 지수가 돼요. 1보다 훨씬 크니 생성물이 많은 평형이에요. // Coefficients become exponents. K is well above 1, so products are favoured.
^ 황 원자는 처음 0.80, 평형에서 0.20 + 0.60 = 0.80으로 그대로예요. // Sulfur atoms: 0.80 at first, and 0.20 + 0.60 = 0.80 at equilibrium.
? 온도를 낮추면 SO₃의 비율이 높아져요. 그런데 공장은 왜 450 °C쯤에서 할까요? // Cooling raises the share of SO₃. So why do plants run at about 450 °C?
> 발열 → 식히면 오른쪽, K 커짐 || exothermic → cooling shifts right, K rises :: 열을 생성물처럼 생각하면, 열을 빼면 열을 내는 쪽으로 가요. // Treat heat as a product. Remove it, and the system moves to make more.
> 너무 식히면 느림 → 촉매와 타협 || too cool is too slow → compromise with a catalyst :: 많이 얻는 것과 빨리 얻는 것이 부딪혀요. V₂O₅ 촉매가 있어도 400 °C는 넘어야 빨라요. // Yield and speed pull in opposite directions. Even with a V₂O₅ catalyst, it must be above about 400 °C to go fast.
? 공장에서 생긴 SO₃를 곧바로 빼내면 어떤 점이 좋을까요? K는 바뀔까요? // What is gained by removing SO₃ as it forms? Does K change?
> Q < K → 오른쪽으로 계속 || Q < K → keeps moving right :: 생성물이 줄면 평형이 그것을 채우려고 움직여, SO₂를 거의 모두 바꿀 수 있어요. // With less product, the system moves to replace it, and nearly all the SO₂ is converted.
> K는 그대로 || K stays the same :: K를 바꾸는 것은 온도뿐이에요. // Only temperature changes K.
! 평형이면 반응물과 생성물의 농도가 같다고 하기 → 앞뒤 반응의 속도가 같은 것이고 농도는 다를 수 있어요 // At equilibrium the concentrations are equal → The forward and reverse rates are equal, and concentrations can differ
* 처음, 변화, 평형을 표로 적으면 K가 보여요. // Write initial, change and equilibrium in a table, and K follows.
---
: 황산은 세계에서 가장 많이 만드는 화학 물질 가운데 하나예요. 그 공장의 고민은 평형이에요. // Sulfuric acid is one of the most widely made chemicals in the world. The factory's puzzle is equilibrium.
: 이산화 황이 산소와 만나 삼산화 황이 되는데, 만들어진 것이 다시 돌아가기도 해요. 그래서 모두 바뀌지는 않죠. // Sulfur dioxide joins oxygen to make sulfur trioxide, but some of the product turns back. So it never converts completely.
$ −0.60, −0.30, +0.60 :: 삼산화 황이 0.6 생겼다면 이산화 황은 0.6, 산소는 절반인 0.3이 쓰였어요. 식의 계수대로예요. // If 0.6 of the trioxide formed, then 0.6 of the dioxide and half as much oxygen, 0.3, were used, just as the coefficients say.
$ K = 0.60² ÷ (0.20² × 0.10) = 90 :: 남은 농도를 넣으면 케이는 90이에요. 생성물이 넉넉한 평형이죠. // Put in what remains and K is 90, an equilibrium rich in product.
? 열을 내는 반응이니 차갑게 하면 더 많이 얻어요. 그럼 아주 차갑게 하면 될까요? // The reaction gives off heat, so cooling gives more product. Should we make it very cold?
: 그러면 너무 느려서 하루에 조금밖에 못 만들어요. 많이 얻는 것과 빨리 얻는 것 사이에서 타협해야 해요. // Then it would be so slow that little is made in a day. The plant must compromise between a high yield and a high speed.
: 그래서 450도쯤에서 촉매를 쓰고, 생긴 것은 바로 빼내요. 빈자리를 채우려고 반응이 계속 앞으로 가거든요. // So it runs near 450 degrees with a catalyst and removes the product at once. The reaction keeps moving forward to fill the gap.
: 정리할게요. 평형의 위치는 온도, 농도, 압력으로 옮길 수 있지만, 케이를 바꾸는 것은 온도뿐이에요. // To sum up, you can shift an equilibrium with temperature, concentration or pressure, but only temperature changes K.
# 수영장 물의 pH가 중요한 까닭 // Why pool pH matters
k 3,5
~gr pH ; [HOCl의 비율 (%)~percent as HOCl] ; ~5,100 5.5,99 6,97 6.5,91 7,77 7.5,51 8,25 8.5,10 9,3 9.5,1 10,0
S 수영장의 세균을 죽이는 것은 대부분 하이포아염소산(HOCl)이에요. HOCl ⇌ H⁺ + OCl⁻, Ka = 3.0 × 10^-8이고, OCl⁻는 살균력이 훨씬 약해요. // In a pool, most of the killing of germs is done by hypochlorous acid, HOCl. HOCl ⇌ H⁺ + OCl⁻ has Ka = 3.0 × 10^-8, and OCl⁻ is a much weaker disinfectant.
? pH 7.5와 8.5에서 HOCl이 차지하는 비율을 구하고 견주어 보세요. // Find and compare the fraction present as HOCl at pH 7.5 and at pH 8.5.
- pH에서 [H⁺]를 구한다 // Find [H⁺] from pH
- Ka 식을 바꾸어 [HOCl]/[OCl⁻] = [H⁺]/Ka로 쓴다 // Rearrange Ka to get [HOCl]/[OCl⁻] = [H⁺]/Ka
> pH 7.5: [H⁺] = 10^-7.5 = 3.2 × 10^-8 :: pH는 [H⁺]의 지수에 음의 부호를 붙인 수예요. // pH is the negative of the exponent of [H⁺].
> 3.2 ÷ 3.0 ≈ 1.05 → 1.05 ÷ 2.05 = 51% :: 산과 짝염기가 거의 반반이에요. // The acid and its conjugate base are about half and half.
> pH 8.5: 0.105 → 0.105 ÷ 1.105 = 9.5% :: pH가 1 오르면 [H⁺]가 10분의 1이 되니 비도 10분의 1이에요. // One pH unit up means one tenth of the [H⁺], so the ratio is one tenth.
> 51 ÷ 9.5 ≈ 5배 약해짐 || 51 ÷ 9.5 ≈ 5 times weaker :: 염소를 똑같이 넣어도 살균력이 5분의 1쯤으로 떨어져요. // The same chlorine kills only about one fifth as well.
^ pKa = −log(3.0 × 10^-8) = 7.52예요. pH가 pKa와 같으면 반반이니 7.5에서 약 50퍼센트가 맞아요. // pKa = −log(3.0 × 10^-8) = 7.52. When pH equals pKa it is half and half, so about 50 percent at 7.5 is right.
? 그럼 pH를 6으로 낮추면 97%나 되는데 왜 그렇게 하지 않을까요? // At pH 6 it would be 97%. Why not lower the pH that far?
> 산성 물 → 눈과 쇠가 상함 || acidic water → harms eyes and metal :: 눈물의 pH는 약 7.4라 멀어질수록 따가워요. 사다리와 관도 녹슬어요. // Tears have a pH of about 7.4, so eyes sting. Ladders and pipes corrode too.
> 7.2~7.8로 타협 || compromise: 7.2 to 7.8 :: 살균과 편안함을 함께 지키는 범위예요. // This range balances killing germs with comfort.
? 수영장 pH가 8.2일 때 염산을 넣는 까닭을 브뢴스테드-로리의 말로 써 보세요. // A pool is at pH 8.2 and the operator adds hydrochloric acid. Explain why, in Brønsted–Lowry terms.
> OCl⁻ + H₃O⁺ → HOCl + H₂O :: 염기인 OCl⁻가 양성자를 받아 짝산인 HOCl이 돼요. // The base OCl⁻ accepts a proton and becomes its conjugate acid, HOCl.
> 염소를 더 넣지 않아도 살균력 회복 || more killing power without more chlorine :: 다만 진한 산을 염소 약품과 바로 섞으면 독성 염소 기체가 나오니 절대 안 돼요. // But never mix concentrated acid directly with chlorine products, because toxic chlorine gas forms.
! pH가 7.5에서 8.5로 오르면 조금 바뀐 것이라고 하기 → [H⁺]가 10분의 1이 되어 비율이 크게 바뀌어요 // From pH 7.5 to 8.5 is a small change → [H⁺] falls to one tenth and the ratio changes greatly
* pH가 pKa와 같을 때 산과 짝염기가 반반이에요. // When pH equals pKa, acid and conjugate base are half and half.
---
: 수영장에서 안전 요원이 물을 떠서 색을 보는 것을 본 적 있나요? 염소만이 아니라 산성도를 재는 거예요. // Have you seen a lifeguard scoop up pool water and check its colour? The test is not only for chlorine but for acidity.
: 염소를 물에 넣으면 두 가지 모습으로 있어요. 세균을 잘 죽이는 하이포아염소산과, 양성자를 잃어 힘이 약한 이온이에요. // Chlorine in water exists in two forms. One is hypochlorous acid, a strong killer of germs. The other is the ion left when it loses a proton, which is weak.
$ [HOCl]/[OCl⁻] = [H⁺]/Ka :: 둘의 비율은 산성도가 정해요. 수소 이온이 많으면 센 쪽이 많아져요. // Acidity sets the ratio. The more hydrogen ions, the more there is of the strong form.
$ pH 7.5 → 51% :: 피에이치 7.5에서는 반반쯤이에요. // At pH 7.5, it is about half and half.
? 8.5로 겨우 1만 올라가면 얼마나 줄어들까요? // If the pH rises by just 1, to 8.5, how far does it drop?
$ pH 8.5 → 9.5% :: 10 퍼센트도 안 돼요. 피에이치가 1 오르면 수소 이온은 10분의 1이 되기 때문이에요. // To under 10 percent, because one step up in pH cuts the hydrogen ions to one tenth.
: 그래서 염소를 자꾸 더 넣기보다 산성도를 먼저 맞춰야 해요. 너무 산성이면 눈이 따가우니 7.2에서 7.8 사이로 지켜요. // So fix the acidity first instead of adding more and more chlorine. Too much acid stings the eyes, so pools stay between 7.2 and 7.8.
: 정리할게요. 약산은 산성도에 따라 모습을 바꾸고, 반반이 되는 곳이 바로 피케이에이예요. // To sum up, a weak acid changes form with acidity, and the halfway point is its pKa.
# 콩팥돌은 물로 막을 수 있을까 // Can water prevent kidney stones?
k 4
~tab [오줌의 양~Urine volume] | Ca²⁺ (mol/L) | [옥살산 이온 (mol/L)~Oxalate (mol/L)] ; 1 L | 1.5 × 10⁻³ | 2.0 × 10⁻⁶ ; 2 L | ? | ?
S 콩팥돌은 대부분 옥살산 칼슘(CaC₂O₄)이에요. Ksp = 2.3 × 10^-9예요. 어떤 사람의 오줌에서 자유로운 Ca²⁺는 1.5 × 10^-3, 옥살산 이온은 2.0 × 10^-6 mol/L예요. // Most kidney stones are calcium oxalate, CaC₂O₄, with Ksp = 2.3 × 10^-9. In one person's urine, free Ca²⁺ is 1.5 × 10^-3 and free oxalate 2.0 × 10^-6 mol/L.
? 돌이 생길 수 있는지 Q로 판단하고, 물을 많이 마셔 오줌이 두 배가 되면 어떻게 되는지 구해 보세요. // Use Q to judge whether a stone can form. Then find what happens if drinking more water doubles the urine volume.
- 이온 농도의 곱 Q를 구한다 // Find Q, the product of ion concentrations
- Q가 Ksp보다 크면 침전이 생긴다 // If Q is greater than Ksp, a solid can form
> Q = 1.5 × 10^-3 × 2.0 × 10^-6 = 3.0 × 10^-9 :: 이온이 1 : 1이라 그대로 곱해요. // The ions are 1 : 1, so just multiply.
> 3.0 > 2.3 → 돌이 생길 수 있음 || 3.0 > 2.3 → a stone can form :: 녹아 있을 수 있는 한계를 넘었어요. // The limit of what can stay dissolved has been passed.
> 두 배 묽힘: Q = 7.5 × 10^-4 × 1.0 × 10^-6 = 7.5 × 10^-10 || doubled volume: Q = 7.5 × 10^-4 × 1.0 × 10^-6 = 7.5 × 10^-10 :: 두 농도가 모두 절반이 되니 곱은 4분의 1이에요. // Both concentrations halve, so the product falls to one quarter.
> 0.75 < 2.3 → 안전 || 0.75 < 2.3 → safe :: 물만으로 한계 아래로 내려왔어요. // Water alone brought it below the limit.
^ 3.0 ÷ 4 = 0.75로 맞아요. // 3.0 ÷ 4 = 0.75, which agrees.
? 의사는 시금치(옥살산이 많음)를 먹을 때 우유를 함께 먹으라고 해요. 칼슘이 늘면 돌이 더 생길 것 같은데 왜 그럴까요? // Doctors advise having milk with spinach, which is rich in oxalate. More calcium should mean more stones, so why?
> 장에서 CaC₂O₄(s)로 침전 || CaC₂O₄(s) forms in the gut :: 공통 이온이 많으면 옥살산이 고체가 되어 피로 흡수되지 않고 똥으로 나가요. // With plenty of calcium, oxalate becomes a solid, is not absorbed and leaves with the stool.
> 오줌의 옥살산이 줄어듦 || less oxalate reaches the urine :: 침전이 어디에서 생기느냐가 중요해요. // What matters is where the solid forms.
? 또 다른 돌인 인산 칼슘은 염기성 오줌에서 더 잘 생겨요. 까닭을 써 보세요. // Calcium phosphate stones form more easily in basic urine. Explain why.
> HPO₄²⁻ + OH⁻ → PO₄³⁻ + H₂O :: 염기가 H⁺를 떼어 가면 PO₄³⁻가 많아져요. // Base removes H⁺, so there is more PO₄³⁻.
> Q 커짐 → 침전 || Q rises → solid forms :: 그래서 돌의 종류를 알아야 알맞은 치료를 고를 수 있어요. // So the type of stone must be known before choosing a treatment.
! 물을 마시면 돌이 녹아 없어진다고 하기 → 새 돌을 막는 데 좋고, 이미 생긴 것은 아주 천천히만 녹아요 // Drinking water dissolves stones away → It helps prevent new ones, and existing stones dissolve only very slowly
* Q > Ksp면 침전, Q < Ksp면 녹아 있어요. // If Q > Ksp, a solid forms. If Q < Ksp, it stays dissolved.
---
: 콩팥돌은 겪어 본 사람이 가장 아픈 일로 꼽기도 해요. 그런데 가장 좋은 예방법은 놀랍도록 간단해요. // People who have had a kidney stone often call it the worst pain of their life. Yet the best prevention is surprisingly simple.
: 돌의 정체는 칼슘과 옥살산이 만난 고체예요. 오줌 속에 두 이온이 너무 많으면 서로 붙어 굳어요. // The stone is a solid made from calcium and oxalate. When urine holds too much of both ions, they join and harden.
$ Q = 3.0 × 10^-9 :: 두 농도를 곱해 볼게요. 이것이 지금의 상태, 큐예요. // Multiply the two concentrations. This is Q, the state right now.
$ 3.0 > 2.3 :: 녹을 수 있는 한계인 2.3보다 크죠. 돌이 생길 수 있어요. // It is larger than the limit of 2.3, so a stone can form.
? 물을 많이 마셔 오줌이 두 배가 되면 큐도 절반이 될까요? // If drinking more doubles the urine, does Q drop to half?
$ 3.0 ÷ 4 = 0.75 :: 4분의 1이 돼요. 칼슘도 절반, 옥살산도 절반이니 곱하면 그렇죠. 이제 한계보다 훨씬 작아요. // It drops to a quarter. Calcium halves and oxalate halves, so the product is a quarter. Now it is well below the limit.
: 시금치에 우유를 곁들이라는 말도 같은 화학이에요. 장에서 미리 굳혀 버리면 콩팥까지 가지 못하거든요. // Having milk with spinach is the same chemistry. If the solid forms in the gut, it never reaches the kidneys.
: 정리할게요. 지금의 곱을 한계와 견주면, 가라앉을지 녹아 있을지 알 수 있어요. // To sum up, compare the product now with the limit, and you know whether it will settle out or stay dissolved.
@sch4u-f
# 검게 변한 은수저 되살리기 // Rescuing tarnished silver
k 1,2,5
~tab [반쪽 반응 (환원)~Half-reaction (reduction)] | E° (V) ; Ag₂S + 2e⁻ → 2Ag + S²⁻ | −0.69 ; Al³⁺ + 3e⁻ → Al | −1.66
S 은수저가 검어지는 것은 공기 속 황 화합물과 만나 Ag₂S가 되기 때문이에요. 알루미늄 포일을 깐 그릇에 수저를 놓고 뜨거운 소금물과 베이킹 소다를 부으면 다시 반짝여요. // Silver spoons turn black because sulfur compounds in the air form Ag₂S. Lay the spoon on aluminum foil in a bowl, pour in hot water with salt and baking soda, and it shines again.
? 무엇이 산화되고 환원되는지 밝히고, 전체 반응식과 표준 전지 전위를 구해 보세요. // Identify what is oxidized and reduced, and find the overall equation and the standard cell potential.
- E°가 더 큰 쪽이 환원된다 // The half-reaction with the higher E° is the reduction
- 전자의 수를 맞추어 더한다 // Balance the electrons and add
> 환원: 3Ag₂S + 6e⁻ → 6Ag + 3S²⁻ || reduction: 3Ag₂S + 6e⁻ → 6Ag + 3S²⁻ :: −0.69가 −1.66보다 크니 은이 전자를 받아요. // −0.69 is higher than −1.66, so silver takes the electrons.
> 산화: 2Al → 2Al³⁺ + 6e⁻ || oxidation: 2Al → 2Al³⁺ + 6e⁻ :: 전자는 2와 3의 최소공배수 6으로 맞춰요. // The electrons match at 6, the least common multiple of 2 and 3.
> 3Ag₂S + 2Al → 6Ag + 3S²⁻ + 2Al³⁺ :: 은은 녹아 나가지 않고 수저로 돌아와요. // The silver is not lost. It returns to the spoon.
> E° = −0.69 − (−1.66) = +0.97 V :: 양수이니 저절로 일어나요. // It is positive, so the reaction is spontaneous.
^ 전하는 왼쪽 0, 오른쪽 3 × (−2) + 2 × (+3) = 0으로 맞아요. // Charge is 0 on the left and 3 × (−2) + 2 × (+3) = 0 on the right.
? 수저가 포일에 닿지 않으면 왜 잘 안 될까요? 소금은 무슨 일을 할까요? // Why does it fail if the spoon does not touch the foil? What does the salt do?
> 닿아야 전자가 건너감 || contact lets electrons cross :: 닿은 곳이 갈바니 전지의 도선이에요. // The point of contact is the wire of a galvanic cell.
> 소금 = 전해질 || salt = electrolyte :: 염다리처럼 이온이 움직여 전하가 쌓이지 않게 해요. // Like a salt bridge, its ions move and stop charge from building up.
? 은 광택제로 문질러 닦는 방법과 견주어, 오래된 유물에는 어느 쪽이 좋을까요? // Compared with rubbing with silver polish, which is better for an antique?
> 문지름: Ag₂S를 깎아 냄 → 은을 잃음 || polish: scrapes off Ag₂S → loses silver :: 여러 번 닦으면 무늬가 닳아요. // Repeated polishing wears away the pattern.
> 전지: 은이 되돌아옴 || cell: silver is returned :: 하지만 일부러 검게 둔 무늬까지 사라질 수 있으니 전문가에게 먼저 물어야 해요. // But it can also remove dark detail left on purpose, so ask an expert first.
! 때가 녹아서 없어진다고 하기 → 은 이온이 전자를 받아 은으로 돌아온 거예요 // The tarnish simply dissolves → Silver ions gain electrons and turn back into silver
* E°가 큰 쪽은 환원, 작은 쪽은 산화돼요. // The higher E° is reduced, and the lower is oxidized.
---
: 서랍 속 은수저가 까맣게 변했어요. 문지르지 않고도 반짝이게 하는 부엌의 마술이 있어요. // The silver spoon in the drawer has turned black. There is kitchen magic that makes it shine without rubbing.
: 검은 것은 은이 황과 만난 물질이에요. 은이 전자를 잃은 상태죠. 그럼 전자를 돌려주면 돼요. // The black layer is silver joined with sulfur. The silver has lost electrons, so we need to give them back.
? 전자를 기꺼이 내놓을 금속은 무엇일까요? // Which metal would gladly give up its electrons?
$ −1.66 < −0.69 :: 알루미늄이에요. 표에서 값이 더 작을수록 전자를 쉽게 내놓아요. // Aluminum. In the table, the lower the value, the more easily a metal gives electrons away.
$ E° = −0.69 − (−1.66) = +0.97 V :: 두 값의 차이는 0.97볼트. 양수이니 저절로 일어나요. // The difference is 0.97 volts. It is positive, so the reaction runs by itself.
: 수저를 포일에 꼭 닿게 놓아야 전자가 건너가요. 소금물은 이온이 다니는 길이고요. 그릇이 통째로 전지가 된 거예요. // The spoon must touch the foil so electrons can cross. The salt water is the path for ions. The whole bowl has become a battery.
: 문질러 닦으면 은이 깎여 나가지만, 이 방법은 은을 수저로 돌려보내요. // Polishing scrapes silver away, but this method sends it back to the spoon.
: 정리할게요. 전자를 잃으면 산화, 얻으면 환원이에요. 표준 전위를 견주면 누가 줄지 알 수 있어요. // To sum up, losing electrons is oxidation and gaining them is reduction. Standard potentials tell you who will give.
# 알루미늄 캔을 꼭 재활용해야 하는 까닭 // Why aluminum cans should always be recycled
k 3,5
~tab [무엇~What] | [값~Value] ; [알루미늄~Aluminum] | 27.0 g/mol, Al³⁺ + 3e⁻ → Al ; [공장의 전압~Voltage used] | 4.5 V ; [패러데이 상수~Faraday constant] | 96 500 C/mol ; [빈 캔 하나~One empty can] | 14 g
S 알루미늄은 녹인 산화 알루미늄을 전기 분해해 얻어요. 재활용은 캔을 녹이기만 하면 되어 에너지가 5%쯤만 들어요. 1 kWh = 3.6 × 10^6 J예요. // Aluminum is made by electrolysis of melted aluminum oxide. Recycling only needs to melt the can and takes about 5% of the energy. 1 kWh = 3.6 × 10^6 J.
? 알루미늄 1.00 kg을 만드는 데 드는 전기를 kWh로 구해 보세요. // Find the electricity, in kWh, needed to make 1.00 kg of aluminum.
- 질량 → 몰 → 전자의 몰 → 전하의 순서로 간다 // Go from mass to moles to moles of electrons to charge
- 에너지 = 전하 × 전압 // Energy = charge × voltage
> 1000 ÷ 27.0 = 37.0 mol :: 원자가 몇 몰인지부터 구해요. // First find the moles of atoms.
> 37.0 × 3 = 111 mol e⁻ :: Al³⁺ 하나가 전자 셋을 받아요. // Each Al³⁺ takes three electrons.
> 111 × 96 500 = 1.07 × 10^7 C :: 전자 1몰의 전하를 곱해요. // Multiply by the charge of one mole of electrons.
> 1.07 × 10^7 × 4.5 = 4.8 × 10^7 J ≈ 13 kWh :: 1 V는 1 C마다 1 J이에요. // One volt is one joule per coulomb.
^ 실제 공장도 1 kg에 13~15 kWh를 쓰니 알맞은 값이에요. // Real plants use 13 to 15 kWh per kilogram, so this is reasonable.
? 캔 하나를 재활용하면 얼마나 아끼고, 10 W LED 전등을 몇 시간 켤 수 있을까요? // How much energy does recycling one can save, and for how many hours could it run a 10 W LED?
> 0.014 × 13.4 = 0.19 kWh, 95% 아낌 → 0.18 kWh || 0.014 × 13.4 = 0.19 kWh, save 95% → 0.18 kWh :: 재활용에 드는 5퍼센트는 빼야 해요. // Subtract the 5 percent that recycling needs.
> 180 Wh ÷ 10 W = 18 h :: 캔 하나로 밤 사흘쯤 불을 밝혀요. // One can lights about three evenings.
? 왜 알루미늄은 소금물처럼 물에 녹여 전기 분해하지 않을까요? // Why not electrolyse aluminum ions dissolved in water, which would be cooler?
> 2H₂O + 2e⁻ → H₂ + 2OH⁻ (−0.83 V) :: Al³⁺(−1.66 V)보다 물이 먼저 환원돼요. // Water is reduced before Al³⁺ (−1.66 V).
> 알루미늄 대신 H₂가 나옴 || H₂ forms instead of aluminum :: 그래서 물이 없는 녹은 소금에서, 빙정석을 섞어 약 960 °C에서 해요. // So it is done with no water, in melted salts with cryolite at about 960 °C.
! 전자를 원자 하나에 하나로 세기 → Al³⁺는 3개가 필요하니 전하가 3배예요 // Count one electron per atom → Al³⁺ needs three, so the charge is three times larger
* 전하 = 전자의 몰 × 96 500, 에너지 = 전하 × 전압이에요. // Charge = moles of electrons × 96 500, and energy = charge × voltage.
---
: 음료수 캔은 흔하지만, 알루미늄은 한때 금보다 귀했어요. 광석에서 떼어 내기가 너무 어려웠거든요. // Drink cans are everywhere, but aluminum was once more precious than gold. It was that hard to pull from its ore.
: 알루미늄 이온은 전자를 받기 싫어해요. 그래서 전기로 억지로 밀어 넣어요. 이것이 전기 분해예요. // Aluminum ions do not want electrons, so we force them on with electricity. That is electrolysis.
$ 37.0 × 3 = 111 mol e⁻ :: 1킬로그램은 37몰이고, 이온 하나에 전자가 셋씩 필요해요. 모두 111몰이죠. // One kilogram is 37 moles, and each ion needs three electrons. That makes 111 moles.
$ 111 × 96 500 × 4.5 = 4.8 × 10^7 J :: 전하로 바꾸고 전압을 곱하면 에너지가 나와요. 약 13킬로와트시예요. // Turn that into charge and multiply by the voltage to get the energy, about 13 kilowatt hours.
? 물에 녹여서 하면 더 쉽지 않을까요? // Wouldn't it be easier to dissolve it in water?
: 그러면 물이 먼저 전자를 가로채 수소가 나와요. 그래서 960도로 녹인 뜨거운 액체에서 해야 해요. // Then water would grab the electrons first and give hydrogen. So it must be done in a melted liquid at 960 degrees.
$ 5% :: 하지만 한 번 만든 알루미늄은 녹이기만 하면 돼요. 에너지가 5 퍼센트면 충분해요. // But once aluminum has been made, it only needs melting. That takes about 5 percent of the energy.
: 정리할게요. 캔 속에는 이온에게 전자를 돌려준 에너지가 들어 있어요. 버리면 그 전기를 버리는 셈이에요. // To sum up, a can holds the energy spent giving electrons back to ions. Throw it out and you throw out that electricity.
# 수소 버스는 어떻게 달릴까 // How a hydrogen bus runs
k 2,5
~flow ⚪ H₂ → 2H⁺ + 2e⁻ > ⚡ [전자는 도선으로~electrons go through the wire] > 🚌 [모터~motor] > 💧 O₂ + 4H⁺ + 4e⁻ → 2H₂O
S 연료 전지는 수소를 태우지 않고 전지처럼 반응시켜 전기를 만들어요. 표준 전위는 O₂ 쪽이 +1.23 V, H⁺ 쪽이 0.00 V예요. 실제 버스에서는 전지 하나가 0.70 V쯤을 내요. // A fuel cell does not burn hydrogen but reacts it as a battery does. The standard potential is +1.23 V on the O₂ side and 0.00 V on the H⁺ side. In a real bus, each cell gives about 0.70 V.
? 이론 전압을 구하고, 350 V 모터에 필요한 전지의 수를 구해 보세요. 배기관에서는 무엇이 나올까요? // Find the theoretical voltage and the number of cells needed for a 350 V motor. What comes out of the tailpipe?
- 환원 전극의 E°에서 산화 전극의 E°를 뺀다 // Subtract the anode's E° from the cathode's
- 전지를 직렬로 이으면 전압이 더해진다 // Voltages add in series
> E° = 1.23 − 0.00 = 1.23 V :: 수소 전극은 기준이라 0이에요. // The hydrogen electrode is the reference, 0.
> 350 ÷ 0.70 = 500개 || 350 ÷ 0.70 = 500 cells :: 막과 접점의 저항 때문에 실제 전압은 1.23보다 낮아요. // The real voltage is below 1.23 because of resistance and slow steps at the electrodes.
> 2H₂ + O₂ → 2H₂O :: H⁺와 전자가 지워지고 물만 남아요. // H⁺ and electrons cancel, and only water is left.
^ 효율은 0.70 ÷ 1.23 ≈ 57퍼센트예요. 휘발유 엔진의 20~35퍼센트보다 높아요. // The voltage efficiency is 0.70 ÷ 1.23 ≈ 57 percent, higher than the 20 to 35 percent of a gasoline engine.
? 수소 1.00 kg(2.016 g/mol)이 0.70 V로 내는 에너지는 몇 kWh일까요? // How many kWh does 1.00 kg of hydrogen (2.016 g/mol) give at 0.70 V?
> 496 mol × 2 = 992 mol e⁻ :: H₂ 하나가 전자 둘을 내요. // Each H₂ gives two electrons.
> 992 × 96 500 × 0.70 = 6.7 × 10^7 J ≈ 19 kWh :: 버스가 1 km에 1.2 kWh쯤 쓴다면 15 km쯤 달려요. // If a bus uses about 1.2 kWh per km, that is about 15 km.
? “수소 버스는 온실가스가 0”이라는 광고는 맞을까요? // Is the ad “Hydrogen buses have zero greenhouse gas emissions” correct?
> 달릴 때는 물뿐 || only water while driving :: 배기관만 보면 맞아요. // This is true at the tailpipe.
> 천연가스로 만든 수소 → CO₂ || hydrogen from natural gas → CO₂ :: 지금은 대부분 이렇게 만들어요. 수력이나 풍력으로 물을 전기 분해해야 정말로 깨끗해요. // Most hydrogen is made this way today. It is truly clean only when water is electrolysed with hydro or wind power.
! 연료 전지가 수소를 태워 열로 달린다고 하기 → 산화와 환원을 떼어 놓아 전자를 도선으로 보내요 // A fuel cell burns hydrogen for heat → It separates oxidation from reduction and sends the electrons through a wire
* 산화와 환원을 떼어 놓으면 전자에게 일을 시킬 수 있어요. // Keep oxidation and reduction apart, and the electrons can do work.
---
: 배기관에서 매연 대신 물이 똑똑 떨어지는 버스가 있어요. 캐나다는 이 기술을 일찍부터 키워 온 나라예요. // There is a bus that drips water from its tailpipe instead of smoke. Canada was an early leader in this technology.
: 수소를 태우면 뜨겁기만 해요. 연료 전지는 수소와 산소를 막으로 갈라 놓고, 전자만 바깥 도선으로 돌아가게 해요. // Burning hydrogen just makes heat. A fuel cell keeps hydrogen and oxygen apart with a membrane and sends the electrons around through a wire.
$ H₂ → 2H⁺ + 2e⁻ :: 한쪽에서 수소가 전자를 내놓아요. 양성자는 막을 지나고, 전자는 모터를 돌리러 가요. // On one side, hydrogen gives up electrons. The protons cross the membrane, and the electrons go off to turn the motor.
$ E° = 1.23 V → 0.70 V :: 이론으로는 1.23볼트인데 실제로는 0.7볼트쯤이에요. // In theory each cell gives 1.23 volts, but in practice it is about 0.7.
? 그렇게 작은 전압으로 어떻게 버스를 움직일까요? // How can so small a voltage move a bus?
$ 350 ÷ 0.70 = 500 :: 얇은 전지 500장을 샌드위치처럼 포개요. 직렬이니 전압이 모두 더해져요. // Five hundred thin cells are stacked like sandwiches. They are in series, so the voltages add.
: 다만 그 수소를 천연가스로 만들었다면 공장에서는 이산화 탄소가 나와요. 깨끗한지는 만드는 방법까지 보아야 알 수 있죠. // But if the hydrogen was made from natural gas, the plant released carbon dioxide. To judge how clean it is, look at how it was made.
: 정리할게요. 전지는 산화와 환원을 떼어 놓아, 전자가 도선으로 돌아가며 일하게 하는 장치예요. // To sum up, a cell keeps oxidation and reduction apart, so electrons must travel the wire and do work on the way.
`);
