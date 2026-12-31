/* Grade 8 심화 카드(DEP)와 중간·기말 심화 문제(DXQ). 형식은 js/apply.js 맨 위에. 실험 숫자는 문제를 위해 만든 값 */
(window.DEP = window.DEP || []).push(String.raw`
@g8-b
# 감자 조각의 질량이 말해 주는 것 // What the mass of a potato piece tells us
k 2,3
~gr [설탕물의 농도 (%)~sugar solution (%)] ; [질량 변화 (%)~change in mass (%)] ; 0,12 5,6 10,0 15,-5 20,-9
S 같은 크기로 자른 감자 조각을 농도가 다른 설탕물에 하룻밤 두고 질량이 몇 퍼센트 바뀌었는지 쟀어요. // Equal pieces of potato sat overnight in sugar solutions of different strengths. The graph shows the percent change in mass.
? 감자 세포 속 용액은 어느 농도의 설탕물과 맞먹을까요? 그렇게 말할 수 있는 까닭을 설명해 보세요. // Which sugar solution matches the liquid inside the potato cells, and how do you know?
- 질량이 늘면 물이 들어오고, 줄면 나간 것으로 본다 // Gaining mass means water came in, losing mass means it left
- 변화가 0인 곳을 그래프에서 찾는다 // Find where the change is zero
> 0%, 5% → 질량 증가 || 0%, 5% → mass goes up :: 밖이 세포 안보다 묽어서 물이 세포막을 지나 안으로 들어왔어요. // The outside is weaker than the inside, so water moves in through the cell membrane.
> 15%, 20% → 질량 감소 || 15%, 20% → mass goes down :: 밖이 더 진해서 물이 밖으로 빠졌어요. // The outside is stronger, so water moves out.
> 10% → 변화 0 || 10% → no change :: 들어오는 물과 나가는 물이 같으니 안과 밖의 농도가 맞먹어요. // Equal amounts of water move in and out, so the two sides match.
^ 그래프는 농도가 커질수록 계속 내려가고 0을 한 번만 지나요. 답이 하나뿐이라는 뜻이에요. // The graph falls steadily and crosses zero only once, so there is just one answer.
? 처음 질량이 8.0 g인 조각이 0% 물에 있었다면 몇 g이 되었을까요? // A piece with a starting mass of 8.0 g was in the 0% water. What is its new mass?
> 8.0 × 0.12 = 0.96 g :: 12% 늘었다는 것은 처음 질량의 12%만큼 물이 들어왔다는 뜻이에요. // A 12% gain means water equal to 12% of the starting mass came in.
> 8.0 + 0.96 ≈ 9.0 g :: 크기가 조금씩 다른 조각을 공평하게 견주려고 그램이 아니라 퍼센트를 써요. // Percent, not grams, lets us compare pieces of slightly different sizes fairly.
? 0% 물에 둔 감자는 단단해지지만, 같은 물에 둔 적혈구는 터져요. 왜 다를까요? // In pure water the potato becomes firm, but a red blood cell bursts. Why the difference?
> 감자 세포 → 세포벽이 버팀 || potato cell → cell wall holds :: 세포벽이 부푸는 것을 막아 단단해질 뿐이에요. // The wall stops the swelling, so the cell only becomes firm.
> 적혈구 → 세포막뿐 || red blood cell → membrane only :: 동물 세포에는 세포벽이 없어서 물이 계속 들어오면 막이 찢어져요. // An animal cell has no wall, so the membrane tears as water keeps coming in.
! 설탕이 감자 속으로 들어가 무거워졌다고 하기 → 막을 쉽게 지나는 것은 물이에요 // Sugar moved in and made it heavier → It is water that passes easily through the membrane
* 변화가 0이 되는 농도를 찾으면 보이지 않는 세포 속을 알 수 있어요. // Finding the concentration that gives zero change reveals the hidden inside of a cell.
---
: 세포 속은 눈으로 볼 수 없어요. 그런데 저울 하나로 그 속의 농도를 알아낼 수 있답니다. // You cannot see inside a cell. Yet with nothing but a scale, you can find how concentrated it is.
: 감자를 여러 설탕물에 하룻밤 담가 두고 질량을 재요. // Leave potato pieces overnight in different sugar solutions, then find their mass.
: 묽은 물에서는 무거워지고 진한 물에서는 가벼워져요. 물이 들어오거나 나간 거예요. // In weak solutions they get heavier. In strong ones they get lighter. Water has moved in or out.
? 그럼 무거워지지도 가벼워지지도 않는 곳은 무슨 뜻일까요? // Then what does it mean if the mass does not change at all?
$ 10% → 0 :: 안과 밖의 농도가 맞먹는다는 뜻이에요. 그래서 십 퍼센트 설탕물이 답이에요. // It means inside and outside match, so the answer is the ten percent solution.
: 맹물에서 감자는 세포벽 덕분에 단단해지기만 해요. 세포벽이 없는 적혈구라면 터지고 말아요. // In plain water, the cell wall only lets the potato get firm. A red blood cell has no wall, so it bursts.
: 정리할게요. 삼투는 물의 이동이고, 변화가 없는 점이 가장 많은 것을 알려 줘요. // To sum up, osmosis is the movement of water, and the point of no change tells us the most.
# 숨이 찬 사람의 몸에서 어디가 문제일까 // Where is the problem when someone is out of breath?
k 2,4
~tab # | [건강한 사람~Healthy] | [환자 A~Patient A] | [환자 B~Patient B] ; [폐가 받은 산소~Oxygen taken in by lungs] | 100 | 100 | 60 ; [피가 나르는 산소~Oxygen carried by blood] | 95 | 50 | 57 ; [근육 세포의 에너지~Energy made in muscle cells] | 90 | 47 | 54
S 두 환자가 모두 계단에서 숨이 차요. 표는 건강한 사람을 100으로 놓고 단계마다 산소와 에너지를 나타낸 것이에요. // Two patients both get out of breath on the stairs. The table follows oxygen and energy step by step, with 100 as the healthy intake.
? 두 환자는 저마다 어느 기관계에 문제가 있을까요? // Which organ system has the problem in each patient?
- 산소가 지나는 길을 순서대로 적는다 // Write down the path of the oxygen in order
- 값이 처음으로 크게 떨어지는 곳을 찾는다 // Find the first step where the value drops sharply
> A: 100 → 50 :: 폐까지는 정상인데 피에서 반으로 줄었어요. 순환계에 문제가 있어요. // The lungs are normal, but the amount is halved in the blood, so the circulatory system is the problem.
> B: 60 → 57 :: 처음부터 적게 들어왔고, 그 뒤로는 거의 줄지 않아요. 호흡계에 문제가 있어요. // Too little came in at the start and little is lost after that, so the respiratory system is the problem.
> 47, 54 → 둘 다 에너지 부족 || 47, 54 → both short of energy :: 미토콘드리아는 멀쩡해도 산소가 모자라면 에너지를 적게 만들어요. // The mitochondria are fine, but without enough oxygen they release less energy.
^ 건강한 사람은 단계마다 5씩만 줄어요. A의 50, B의 40은 그보다 훨씬 큰 차이예요. // The healthy person loses only 5 at each step. Drops of 50 in A and 40 in B are far larger.
? 피에서 산소를 나르는 것은 적혈구예요. 환자 A에게 어떤 검사가 도움이 될까요? // Red blood cells carry oxygen. Which test would help patient A?
> 적혈구의 수를 세기 || count the red blood cells :: 적혈구가 모자라면 폐가 좋아도 산소를 다 나르지 못해요. // With too few red blood cells, even good lungs cannot get the oxygen delivered.
> 심장이 보내는 피의 양도 재기 || measure blood pumped by the heart :: 심장이 약해도 같은 숫자가 나올 수 있으니 둘을 갈라야 해요. // A weak heart could give the same numbers, so both must be checked.
? 어떤 병은 미토콘드리아를 망가뜨려요. 표의 숫자가 어떻게 보일까요? // Some diseases damage mitochondria. What would the numbers look like?
> 100, 95, 그리고 낮은 값 || 100, 95, then a low value :: 산소는 세포까지 잘 도착하지만 쓰지 못해요. // Oxygen reaches the cells but cannot be used.
> 기관이 아니라 세포의 문제 || a cell problem, not an organ problem :: 세포, 조직, 기관, 기관계 가운데 어느 층의 문제인지 가려야 해요. // Decide which level is at fault: cell, tissue, organ or system.
! 숨이 차니 무조건 폐가 문제라고 하기 → 산소가 지나는 길의 어디서나 막힐 수 있어요 // Out of breath means bad lungs → The path of oxygen can fail at any step
* 기관계는 이어달리기예요. 처음으로 크게 떨어진 곳이 문제의 자리예요. // Organ systems work like a relay. The first big drop shows where the problem is.
---
: 두 사람이 똑같이 숨이 차요. 그런데 아픈 곳은 서로 다르대요. // Two people are equally out of breath. Yet the problem is in a different place for each.
: 산소가 가는 길을 따라가 봐요. 폐에서 피로, 피에서 근육 세포로 가요. // Follow the oxygen. It goes from the lungs to the blood, and from the blood to the muscle cells.
$ 100 → 50 :: 첫째 환자는 폐까지는 멀쩡한데 피에서 반으로 줄었어요. // The first patient has normal lungs, but the amount is cut in half in the blood.
? 그럼 처음부터 육십만 들어온 둘째 환자는 어디가 문제일까요? // The second patient takes in only 60 at the start. Where is that problem?
: 폐, 곧 호흡계예요. 그 뒤로는 거의 줄지 않으니 피는 제 일을 잘하고 있어요. // It is in the lungs, the respiratory system. Little is lost after that, so the blood is doing its job.
: 두 사람 모두 마지막에는 근육 세포의 미토콘드리아가 산소를 못 받아 에너지가 모자라요. // In both, the mitochondria in the muscle cells end up short of oxygen, so energy runs low.
: 정리할게요. 결과가 같아도 원인은 다를 수 있어요. 길을 따라가며 처음 떨어진 곳을 찾으세요. // To sum up, the same result can have different causes. Follow the path and find the first drop.
@g8-c
# 배에서 닻을 내리면 연못의 물은 높아질까 // Drop the anchor: does the pond rise?
k 2,3
~tab # | [배 안의 닻~Anchor in boat] | [바닥의 닻~Anchor on bottom] ; [닻의 질량~Anchor mass] | 80 kg | 80 kg ; [닻의 부피~Anchor volume] | 10 L | 10 L ; [닻이 밀어낸 물~Water displaced by it] | ? | ?
S 작은 연못에 쇠 닻을 실은 배가 떠 있어요. 닻의 질량은 80 kg, 부피는 10 L이고, 물 1 L의 질량은 1 kg이에요. // A boat with an iron anchor floats on a small pond. The anchor has a mass of 80 kg and a volume of 10 L. One litre of water has a mass of 1 kg.
? 닻을 물속에 던져 바닥에 가라앉히면 연못의 물 높이는 올라갈까요, 내려갈까요? // If the anchor is thrown into the water and sinks, does the pond level rise or fall?
- 떠 있을 때 밀어내는 물은 무게로 따진다 // While floating, the water displaced depends on weight
- 가라앉았을 때 밀어내는 물은 부피로 따진다 // Once sunk, it depends on volume
> 배 안: 80 kg → 물 80 L || in the boat: 80 kg → 80 L of water :: 떠 있는 물체는 자기 무게만큼의 물을 밀어내요. 닻 때문에 배가 80 L를 더 밀어내고 있었어요. // A floating object pushes aside its own weight of water. The anchor made the boat displace 80 L more.
> 바닥: 부피 10 L → 물 10 L || on the bottom: volume 10 L → 10 L of water :: 가라앉은 물체는 제 부피만큼만 밀어내요. // A sunken object displaces only its own volume.
> 80 − 10 = 70 L 덜 밀어냄 || 80 − 10 = 70 L less displaced :: 밀어낸 물이 줄었으니 물 높이는 내려가요. // Less water is pushed aside, so the level falls.
^ 닻의 밀도는 80 ÷ 10 = 8 kg/L로 물의 8배예요. 그래서 밀어낸 물도 8배 차이가 나요. // The anchor's density is 80 ÷ 10 = 8 kg/L, eight times that of water, so the two displaced volumes differ by a factor of 8.
? 닻 대신 질량 80 kg, 부피 100 L인 통나무를 배에서 내려 띄우면 어떻게 될까요? // Instead, an 80 kg log with a volume of 100 L is moved from the boat into the water. What happens?
> 밀도 80 ÷ 100 = 0.8 kg/L → 뜸 || density 80 ÷ 100 = 0.8 kg/L → floats :: 물보다 밀도가 작아서 떠요. // It is less dense than water, so it floats.
> 80 L → 80 L, 높이 그대로 || 80 L → 80 L, no change :: 배 안에서도 물 위에서도 떠 있으니 똑같이 무게만큼 밀어내요. // It floats either way, so it displaces its weight both times.
? 닻을 줄로 매달아 물속에 완전히 담갔지만 바닥에는 닿지 않았어요. 배가 줄을 붙들 때 물 높이는 어떨까요? // The anchor hangs from the boat on a rope, fully under water but not touching the bottom. What is the level now?
> 처음과 같음 || same as at the start :: 배와 닻을 합친 전체가 여전히 떠 있으니, 밀어낸 물의 무게도 전체 무게와 같아요. // Boat and anchor together are still floating, so the water displaced still equals their total weight.
> 바닥에 닿는 순간 내려감 || falls when it rests on the bottom :: 바닥이 닻을 받치기 시작하면 물이 받칠 무게가 줄어요. // Once the bottom holds the anchor, the water has less weight to support.
! 닻이 물에 들어갔으니 물이 올라간다고 하기 → 배에 있을 때 이미 더 많은 물을 밀어내고 있었어요 // The anchor goes in, so the water rises → It was already displacing more water while in the boat
* 떠 있으면 무게만큼, 가라앉으면 부피만큼 물을 밀어내요. // Floating things displace their weight. Sunken things displace their volume.
---
: 과학자들도 헷갈렸다는 수수께끼예요. 배에서 무거운 닻을 던지면 연못 물은 올라갈까요? // Here is a puzzle that has fooled even scientists. If you throw a heavy anchor out of a boat, does the pond rise?
$ 80 kg → 80 L :: 닻이 배 안에 있을 때는 떠 있어요. 그래서 무게만큼, 팔십 리터를 밀어내요. // In the boat, the anchor is floating. So it pushes aside its own weight of water, 80 litres.
? 바닥에 가라앉은 닻은 물을 얼마나 밀어낼까요? // How much water does the anchor push aside once it has sunk?
$ 10 L :: 자기 부피인 십 리터뿐이에요. 나머지 무게는 바닥이 받쳐요. // Only its own volume, 10 litres. The bottom holds up the rest of the weight.
$ 80 − 10 = 70 L :: 밀어낸 물이 칠십 리터 줄었으니 물 높이는 내려가요. // The water pushed aside drops by 70 litres, so the level goes down.
: 통나무였다면 물 위에서도 떠 있으니 높이가 그대로예요. // A log would float on the water too, so the level would not change.
: 정리할게요. 뜨는지 가라앉는지부터 정하면, 무게로 셀지 부피로 셀지 알 수 있어요. // To sum up, decide first whether it floats or sinks. Then you know whether to use weight or volume.
# 주사기 두 개로 만든 로봇 팔 // A robot arm made from two syringes
k 1,4
~tab # | [작은 주사기~Small syringe] | [큰 주사기~Large syringe] ; [넓이~Area] | 2 cm² | 10 cm² ; [힘~Force] | 6 N | ? ; [움직인 거리~Distance moved] | 5 cm | ?
S 물을 채운 주사기 두 개를 관으로 이어 로봇 팔을 만들었어요. 작은 주사기를 6 N으로 5 cm 밀어요. // Two syringes filled with water are joined by a tube to move a robot arm. The small one is pushed 5 cm with a force of 6 N.
? 큰 주사기가 미는 힘과 움직이는 거리를 구해 보세요. // Find the force and the distance at the large syringe.
- 압력은 물 어디서나 같다고 놓는다 // Pressure is the same everywhere in the water
- 옮겨 간 물의 부피도 같다고 놓는다 // The volume of water moved is also the same
> P = 6 ÷ 2 = 3 N/cm² :: 압력은 힘을 넓이로 나눈 값이에요. // Pressure is force divided by area.
> F = 3 × 10 = 30 N :: 같은 압력이 5배 넓은 곳을 미니 힘도 5배예요. // The same pressure acts on 5 times the area, so the force is 5 times greater.
> 2 × 5 = 10 cm³, 10 ÷ 10 = 1 cm :: 작은 쪽에서 밀려난 물 10 cm³가 넓은 관에 들어가니 1 cm만 올라가요. // The 10 cm³ pushed out of the small side fills the wide one to a depth of only 1 cm.
^ 6 × 5 = 30, 30 × 1 = 30이에요. 힘과 거리의 곱이 같으니 공짜로 얻은 것은 없어요. // 6 × 5 = 30 and 30 × 1 = 30. Force times distance is equal, so nothing was gained for free.
? 관에 공기 방울이 들어가자 팔이 물컹하고 덜 움직여요. 왜 그럴까요? // Air bubbles got into the tube and the arm became spongy and moved less. Why?
> 공기는 눌러짐 || air can be compressed :: 기체 입자는 사이가 멀어, 밀면 먼저 공기가 줄어들어요. // Gas particles are far apart, so pushing squeezes the air first.
> 물은 거의 안 눌러짐 || water hardly compresses :: 액체 입자는 이미 가까이 붙어 있어 힘을 바로 전해요. // Liquid particles are already close, so they pass the push on at once.
? 물 대신 꿀을 넣으면 팔이 내는 힘과 빠르기는 어떻게 될까요? // What happens to the force and speed of the arm if honey replaces the water?
> 멈춘 뒤의 힘은 같음 || same force once it stops :: 압력과 넓이가 같으면 액체의 종류는 상관없어요. // With the same pressure and area, the type of liquid does not matter.
> 움직임은 느려짐 || slower movement :: 점성이 커서 좁은 관을 지나기 어려워요. 추운 날에는 더 느려져요. // High viscosity makes it hard to flow through the narrow tube, and cold makes it worse.
! 힘이 다섯 배니 일도 다섯 배라고 하기 → 움직인 거리가 5분의 1이에요 // Five times the force means five times the work → The distance is only one fifth
* 유압은 힘을 키우는 대신 거리를 내줘요. // Hydraulics gain force by giving up distance.
---
: 주사기 두 개와 물만 있으면 힘이 센 로봇 팔을 만들 수 있어요. // With two syringes and some water, you can build a strong robot arm.
$ 6 ÷ 2 = 3 N/cm² :: 작은 주사기를 밀면 물속의 압력이 어디서나 똑같이 커져요. // Push the small syringe and the pressure rises equally everywhere in the water.
$ 3 × 10 = 30 N :: 큰 주사기는 넓으니 같은 압력으로도 힘이 삼십 뉴턴이 돼요. // The large syringe has more area, so the same pressure gives 30 newtons.
? 힘을 다섯 배로 얻었으니 손해 본 것은 없을까요? // We gained five times the force. Did we lose anything?
: 거리예요. 작은 쪽을 오 센티미터 밀어도 큰 쪽은 일 센티미터만 움직여요. // Yes, distance. Push the small side 5 centimetres and the large side moves only 1.
: 공기 방울이 들어가면 팔이 물컹해져요. 공기는 눌리지만 물은 거의 눌리지 않기 때문이에요. // Air bubbles make the arm spongy, because air can be squeezed and water hardly can.
: 정리할게요. 압력이 같다는 것과 부피가 같다는 것, 이 둘이면 유압 문제를 풀 수 있어요. // To sum up, equal pressure and equal volume are all you need to solve hydraulic problems.
@g8-d
# 기계 셋을 이어 놓으면 // Three machines in a row
k 2,3,4
~flow 🔋 [넣은 에너지~Energy in] 1000 J > ⚙️ [모터 80%~Motor 80%] > ⚙️ [기어 90%~Gears 90%] > 📦 [도르래 50%~Pulley 50%]
S 창고의 승강기는 모터, 기어, 도르래를 차례로 거쳐 짐을 올려요. 저마다 효율이 80%, 90%, 50%예요. // A warehouse lift raises boxes through a motor, then gears, then a pulley. Their efficiencies are 80%, 90% and 50%.
? 전기 1000 J을 넣으면 짐을 올리는 데 쓰이는 에너지는 몇 J이고, 전체 효율은 얼마일까요? // Of 1000 J of electrical energy, how much actually lifts the box? What is the overall efficiency?
- 한 단계의 출력을 다음 단계의 입력으로 쓴다 // The output of one step is the input of the next
- 마지막 값을 처음 값으로 나눈다 // Divide the last value by the first
> 1000 × 0.80 = 800 J :: 모터에서 200 J이 열로 빠져나가요. // The motor loses 200 J as heat.
> 800 × 0.90 = 720 J :: 기어는 800 J을 받아 그 가운데 90%를 넘겨요. // The gears receive 800 J and pass on 90% of it.
> 720 × 0.50 = 360 J :: 도르래의 마찰에서 절반이 사라져요. // Friction in the pulley takes half.
> 360 ÷ 1000 = 36% :: 전체 효율은 가장 나쁜 단계보다도 낮아요. // The overall efficiency is lower than even the worst step.
^ 0.80 × 0.90 × 0.50 = 0.36이에요. 곱한 값과 같으니 맞아요. // 0.80 × 0.90 × 0.50 = 0.36, the same answer.
? 부품 하나만 바꿀 수 있어요. 모터를 90%로 바꾸기와 도르래를 75%로 바꾸기 가운데 무엇이 나을까요? // You can upgrade only one part: the motor to 90% or the pulley to 75%. Which is better?
> 모터: 0.90 × 0.90 × 0.50 = 0.405 || motor: 0.90 × 0.90 × 0.50 = 0.405 :: 36%에서 40.5%로 조금 나아져요. // A small gain, from 36% to 40.5%.
> 도르래: 0.80 × 0.90 × 0.75 = 0.54 || pulley: 0.80 × 0.90 × 0.75 = 0.54 :: 가장 약한 곳을 고치니 훨씬 크게 좋아져요. // Fixing the weakest step helps far more.
? 짐의 무게가 600 N이라면 전기 1000 J로 몇 m 올릴 수 있을까요? 효율이 100%라면요? // If the box weighs 600 N, how high can 1000 J lift it? What if the efficiency were 100%?
> 360 ÷ 600 = 0.60 m :: 일은 힘 곱하기 거리니 거꾸로 나누면 높이가 나와요. // Work is force times distance, so divide to find the height.
> 1000 ÷ 600 ≈ 1.67 m :: 이보다 높이 올릴 수 있다고 광고하는 기계는 믿으면 안 돼요. // Do not trust any machine that claims to do better than this.
! 효율을 더하거나 평균 내기 → 차례로 이어진 단계의 효율은 곱해요 // Add or average the efficiencies → For steps in a row, multiply them
* 이어진 시스템은 가장 약한 고리를 고칠 때 가장 많이 좋아져요. // A chain of machines improves most when you fix its weakest link.
---
: 승강기 안에서는 기계 셋이 이어달리기를 해요. 에너지가 바통이에요. // Inside the lift, three machines run a relay race, and energy is the baton.
$ 1000 × 0.80 = 800 J :: 모터가 팔십 퍼센트를 넘겨요. 나머지는 열이 되어 빠져나갔어요. // The motor passes on 80 percent. The rest escaped as heat.
$ 800 × 0.90 = 720 J :: 기어는 처음의 천이 아니라 받은 팔백에서 시작해요. // The gears start from the 800 they received, not from the original 1000.
? 마지막 도르래가 절반을 잃으면 얼마가 남을까요? // If the last pulley loses half, how much is left?
$ 720 × 0.50 = 360 J :: 삼백육십 줄이에요. 넣은 것의 삼십육 퍼센트뿐이죠. // It is 360 joules, only 36 percent of what we put in.
: 하나만 고칠 수 있다면 좋은 모터보다 나쁜 도르래를 먼저 고치세요. // If you can fix only one part, choose the poor pulley before the good motor.
: 정리할게요. 이어진 효율은 곱하고, 가장 약한 고리부터 고쳐요. // To sum up, multiply efficiencies in a row, and fix the weakest link first.
# 힘을 줄이면 무엇을 내주어야 할까 // What do you pay for using less force?
k 2,3
~tab [방법~Method] | [미는 힘~Effort] | [민 거리~Effort distance] | [올린 높이~Height] ; [바로 들기~Lift straight up] | 400 N | 1.0 m | 1.0 m ; [경사로 A~Ramp A] | 250 N | 2.0 m | 1.0 m ; [경사로 B~Ramp B] | 140 N | 4.0 m | 1.0 m
S 무게 400 N인 상자를 높이 1.0 m인 무대에 올려요. 세 가지 방법으로 힘과 거리를 쟀어요. // A 400 N box must go up onto a stage 1.0 m high. The force and distance were measured for three methods.
? 방법마다 한 일과 효율을 구하고, 힘과 효율이 함께 좋아질 수 있는지 살펴보세요. // Find the work and the efficiency for each method. Can force and efficiency improve together?
- 사람이 한 일 = 미는 힘 × 민 거리 // Work done by the person = effort × effort distance
- 쓸모 있는 일 = 상자 무게 × 높이 // Useful work = weight × height
> 쓸모 있는 일 = 400 × 1.0 = 400 J || useful work = 400 × 1.0 = 400 J :: 어떤 방법이든 상자를 1 m 올린 결과는 같아요. // Whatever the method, the box ends up 1 m higher.
> A: 250 × 2.0 = 500 J, 400 ÷ 500 = 80% :: 100 J은 바닥과의 마찰로 열이 되었어요. // Friction turned 100 J into heat.
> B: 140 × 4.0 = 560 J, 400 ÷ 560 ≈ 71% :: 더 긴 길을 밀며 마찰을 더 오래 이겨야 했어요. // The longer path means working against friction for longer.
> 힘 400 → 250 → 140, 일 400 → 500 → 560 || force 400 → 250 → 140, work 400 → 500 → 560 :: 힘은 줄었지만 한 일은 오히려 늘었어요. // The force went down, but the work went up.
^ 한 일은 언제나 400 J보다 크거나 같아야 해요. 세 값 모두 그래요. // The work can never be less than 400 J, and all three values agree.
? 경사로 B의 바닥에 굴림대를 깔아 마찰을 거의 없앴어요. 미는 힘은 얼마에 가까워질까요? // Rollers on ramp B remove almost all friction. What does the effort approach?
> 400 ÷ 4.0 = 100 N :: 마찰이 없으면 한 일이 꼭 400 J이니, 4 m로 나누면 돼요. // Without friction the work is exactly 400 J, so divide by 4 m.
> 이론 이득 4.0 ÷ 1.0 = 4 || ideal advantage 4.0 ÷ 1.0 = 4 :: 마찰이 있을 때의 실제 이득은 400 ÷ 140 ≈ 2.9였어요. // With friction the actual advantage was 400 ÷ 140 ≈ 2.9.
? 무대 앞에는 3 m의 자리밖에 없고, 한 사람이 안전하게 밀 수 있는 힘은 200 N이에요. 어떻게 하면 좋을까요? // There is only 3 m of space, and one person can safely push with 200 N. What would you do?
> A는 250 N이라 혼자는 위험, B는 자리가 모자람 || A needs 250 N, B does not fit :: 두 조건을 모두 따져야 해요. // Both limits must be checked.
> A에 굴림대를 깔거나 둘이 밀기 || put rollers on A, or push with two people :: 마찰이 없다면 A는 400 ÷ 2.0 = 200 N까지 줄어요. // Without friction, ramp A would need only 400 ÷ 2.0 = 200 N.
! 힘이 덜 드니 일도 덜 한다고 하기 → 거리가 길어져 일은 같거나 더 많아요 // Less force means less work → The distance is longer, so the work is equal or greater
* 단순 기계는 힘을 줄여 주지만 일을 줄여 주지는 않아요. // Simple machines reduce force, but not work.
---
: 무거운 상자를 무대에 올려야 해요. 경사로를 쓰면 정말 일이 줄어들까요? // A heavy box must go up on stage. Does a ramp really save work?
$ 400 × 1.0 = 400 J :: 바로 들면 사백 줄이에요. 이것이 꼭 필요한 일이에요. // Lifting it straight up takes 400 joules. That is the least work possible.
$ 140 × 4.0 = 560 J :: 긴 경사로는 힘이 백사십 뉴턴뿐이지만 사 미터를 밀어야 해서 일은 더 많아요. // The long ramp needs only 140 newtons, but over 4 metres, so the work is greater.
? 더 들어간 백육십 줄은 어디로 갔을까요? // Where did the extra 160 joules go?
: 상자와 경사로가 비비며 생긴 열이 되었어요. 그래서 효율은 칠십일 퍼센트예요. // It became heat as the box rubbed against the ramp. So the efficiency is 71 percent.
: 그래도 경사로를 쓰는 까닭은, 사람이 낼 수 있는 힘에 한계가 있기 때문이에요. // We still use ramps, because there is a limit to the force a person can give.
: 정리할게요. 기계는 힘과 거리를 바꾸어 줄 뿐이고, 마찰은 언제나 제 몫을 떼어 가요. // To sum up, machines only trade force for distance, and friction always takes its share.
@g8-e
# 도시가 생기면 강물은 왜 갑자기 불어날까 // Why does a river rise so fast after a city is built?
k 1,2
~gr [비 온 뒤 시간 (시간)~time after rain (hours)] ; [강물의 양 (m³/초)~river flow (m³/s)] ; [숲일 때~as forest]= 0,5 4,8 8,14 12,20 18,16 24,11 | [도시일 때~as city]= 0,5 3,28 6,45 9,26 12,14 18,6 24,4
S 같은 유역에 같은 양의 비가 왔어요. 하나는 숲이던 때, 하나는 도시가 들어선 뒤의 강물이에요. // The same amount of rain fell on the same watershed, once when it was forest and once after a city was built.
? 두 곡선의 가장 높은 값과 그때를 견주고, 물이 어디로 갔는지로 차이를 설명해 보세요. // Compare the peaks and their times, and explain the difference by tracing where the water went.
- 봉우리의 높이와 시간을 읽는다 // Read the height and time of each peak
- 스며든 물과 흘러간 물로 나눈다 // Split the rain into water that soaked in and water that ran off
> 숲: 12시간, 20 m³/초 || forest: 12 hours, 20 m³/s :: 잎과 흙이 비를 붙잡고 땅속으로 천천히 보내요. // Leaves and soil hold the rain and pass it slowly underground.
> 도시: 6시간, 45 m³/초 || city: 6 hours, 45 m³/s :: 아스팔트에는 물이 스며들지 못해 하수관을 타고 한꺼번에 강으로 가요. // Water cannot soak into pavement, so it rushes through drains to the river.
> 45 ÷ 20 ≈ 2.3배, 두 배 빨리 || 45 ÷ 20 ≈ 2.3 times, twice as early :: 같은 비인데도 홍수의 위험이 훨씬 커졌어요. // The rain was the same, but the flood risk is much greater.
^ 24시간에는 도시의 강물이 4로 숲의 11보다 적어요. 빨리 다 흘러가 버렸다는 설명과 맞아요. // At 24 hours the city river is at 4, below the forest's 11. That fits water having rushed away.
? 비가 오지 않는 여름에 도시의 강은 왜 숲의 강보다 더 마를까요? // In a dry summer, why does the city's river shrink more than the forest's?
> 덜 스며듦 → 지하수가 적음 || less soaks in → less groundwater :: 마른 때의 강물은 지하수가 천천히 새어 나와 채워요. // In dry weather, rivers are fed by groundwater seeping out.
> 홍수와 가뭄이 함께 심해짐 || floods and dry spells both get worse :: 원인은 하나, 땅이 물을 저장하지 못하는 것이에요. // There is one cause: the ground no longer stores water.
? 도시는 물이 스미는 포장, 옥상 정원, 강둑 높이기를 살피고 있어요. 하류 마을까지 생각하면 무엇이 나을까요? // The city is considering permeable paving, green roofs and higher river banks. Thinking of towns downstream, which are better?
> 강둑 → 물을 하류로 더 빨리 보냄 || banks → send water downstream faster :: 우리 도시는 막지만 아랫마을의 홍수는 더 커질 수 있어요. // They protect the city but may worsen floods below it.
> 스미는 포장, 옥상 정원 → 봉우리를 낮춤 || paving and roofs → lower the peak :: 비를 붙잡아 숲의 곡선에 가까워지게 해요. // They hold rain and bring the curve closer to the forest one.
! 도시에는 비가 더 많이 와서 홍수가 난다고 하기 → 비가 같아도 스며들지 못하면 넘쳐요 // Cities flood because it rains more there → The same rain floods if it cannot soak in
* 땅이 물을 붙잡으면 홍수도 가뭄도 약해져요. // When the ground holds water, both floods and dry spells become milder.
---
: 똑같은 비가 왔는데 숲일 때는 괜찮던 강이, 도시가 되자 넘쳐 버렸어요. // The same rain fell. The river was fine when the land was forest, but it flooded once there was a city.
: 숲의 비는 잎에 맺히고 흙에 스며들어 천천히 강으로 가요. // In a forest, rain clings to leaves, soaks into soil, and travels slowly to the river.
? 그럼 아스팔트에 떨어진 비는 어디로 갈까요? // So where does rain that lands on pavement go?
: 스며들 곳이 없으니 하수관을 타고 한꺼번에 강으로 몰려가요. // It has nowhere to soak in, so it rushes through the drains to the river all at once.
$ 45 ÷ 20 ≈ 2.3 :: 그래서 강물의 봉우리가 두 배 넘게 높고, 시간도 반으로 빨라졌어요. // That makes the peak more than twice as high and brings it in half the time.
: 땅속에 저장된 물이 없으니 비가 그치면 강이 금방 말라요. // With no water stored underground, the river also dries up quickly after the rain.
: 정리할게요. 물 문제를 풀려면 비의 양만 보지 말고, 땅이 물을 붙잡는지 살펴보세요. // To sum up, look not only at how much rain falls, but at whether the land can hold it.
# 마을의 수돗물, 어떤 처리를 고를까 // Choosing water treatment for a town
k 2,4
~tab [처리 방법~Treatment] | [흙알갱이 제거~Removes dirt] | [세균 제거~Removes bacteria] | [질산염 제거~Removes nitrate] | [1년 비용~Cost per year] ; [가라앉히고 거르기~Settle and filter] | 95% | 60% | 0% | $20 000 ; [염소 소독~Chlorine] | 0% | 99.9% | 0% | $5000 ; [역삼투막~Reverse osmosis] | 99% | 99% | 90% | $90 000
S 마을 물에는 1 L에 세균이 10 000마리, 질산염이 30 mg 들어 있어요. 질산염은 10 mg/L를 넘으면 아기에게 위험해요. 상류에는 비료를 많이 쓰는 밭이 있어요. // Each litre of a town's raw water holds 10 000 bacteria and 30 mg of nitrate. Nitrate above 10 mg/L is dangerous for babies. Farms upstream use a lot of fertilizer.
? "거르기 + 염소"만으로 충분할까요? 단계마다 남는 양을 구해 판단해 보세요. // Is "filter + chlorine" enough? Work out what is left after each step.
- 오염 물질마다 따로 계산한다 // Work out each pollutant separately
- 남는 비율을 차례로 곱한다 // Multiply by the fraction left at each step
> 세균: 10 000 × 0.40 = 4000마리 || bacteria: 10 000 × 0.40 = 4000 :: 거르기로 60%가 빠지고 40%가 남아요. // Filtering removes 60% and leaves 40%.
> 4000 × 0.001 = 4마리 || 4000 × 0.001 = 4 left :: 염소가 남은 것의 99.9%를 없애요. 흙알갱이를 먼저 빼야 염소가 잘 들어요. // Chlorine kills 99.9% of the rest. Removing dirt first helps the chlorine work.
> 질산염: 30 → 30 mg/L || nitrate: 30 → 30 mg/L :: 물에 녹은 물질은 거르기에도 염소에도 걸리지 않아요. 30 > 10이니 아기에게 위험해요. // Dissolved substances are not caught by the filter or by chlorine. 30 > 10, so it is unsafe for babies.
^ 거르기는 고체, 소독은 생물, 막은 녹은 물질을 맡아요. 오염 물질의 종류가 셋이니 한 방법으로는 부족해요. // Filtering handles solids, disinfecting handles living things and membranes handle dissolved ones, so one method cannot do all three jobs.
? 역삼투막을 쓰면 질산염은 얼마가 되고, 기준에 맞을까요? // With reverse osmosis, how much nitrate is left? Does it meet the limit?
> 30 × 0.10 = 3 mg/L :: 10 mg/L보다 낮아 안전해요. // This is below 10 mg/L, so it is safe.
> 비용은 거르기 + 염소의 90 000 ÷ 25 000 = 3.6배 || cost is 90 000 ÷ 25 000 = 3.6 times as much :: 효과만이 아니라 마을이 낼 수 있는지도 따져요. // The town must also ask whether it can afford it.
? 돈이 모자란 마을이 질산염을 줄일 다른 방법은 없을까요? // Is there another way to cut nitrate if the town cannot afford this?
> 상류 밭의 비료를 줄이고 물가에 식물 심기 || use less fertilizer upstream, plant the banks :: 유역 전체가 한 시스템이니 들어오기 전에 막는 것이 가장 싸요. // The watershed is one system, so stopping it at the source is cheapest.
> 효과가 나올 때까지 아기용 물 따로 주기 || supply bottled water for babies until then :: 지하수가 맑아지는 데는 여러 해가 걸려요. // Groundwater can take years to clear.
! 물이 맑고 소독했으니 안전하다고 하기 → 녹아 있는 물질은 보이지 않고 소독으로도 없어지지 않아요 // Clear, disinfected water is safe → Dissolved pollutants are invisible and are not removed by disinfecting
* 처리 방법은 오염 물질의 종류에 맞추고, 가능하면 근원에서 막아요. // Match the treatment to the pollutant, and stop it at the source if you can.
---
: 컵에 담긴 물이 맑아요. 소독도 했대요. 마셔도 될까요? // The water in the cup is clear. It has even been disinfected. Is it safe to drink?
$ 10 000 × 0.40 = 4000 :: 거르기를 하면 세균이 만 마리에서 사천 마리로 줄어요. // Filtering cuts the bacteria from 10 thousand to 4 thousand.
$ 4000 × 0.001 = 4 :: 염소로 소독하면 네 마리만 남아요. 세균은 거의 해결됐어요. // Chlorine leaves only 4. The bacteria are almost dealt with.
? 그런데 비료에서 온 질산염도 줄었을까요? // But has the nitrate from the fertilizer gone down too?
: 아니에요. 녹아 있는 물질은 거르기도 소독도 그냥 지나가요. 그대로 삼십이에요. // No. Dissolved substances pass straight through filters and chlorine. It is still at 30.
: 막을 쓰면 없앨 수 있지만 비싸요. 상류에서 비료를 덜 쓰는 것이 더 나은 방법일 수 있어요. // A membrane can remove it, but at a high cost. Using less fertilizer upstream may be the better way.
: 정리할게요. 무엇이 들어 있는지 먼저 알고, 그에 맞는 방법을 고르세요. // To sum up, find out what is in the water first, then choose the method that fits.
`);
(window.DXQ = window.DXQ || []).push(String.raw`
@g8-b
T2,3 적혈구를 네 가지 소금물에 넣고 10분 뒤 살펴본 결과예요. 물이 움직인 방향을 농도마다 설명하고, 병원에서 정맥에 넣는 용액의 농도로 무엇이 알맞은지 근거를 들어 고르세요. // Red blood cells were placed in four salt solutions for 10 minutes. Explain which way water moved in each, and choose, with evidence, the best strength for a fluid put into a vein.
~tab [소금물~Salt solution] | [적혈구의 모습~Red blood cells] | [부피 변화~Volume change] ; 0% | [모두 터짐~all burst] | - ; 0.5% | [부풀어 오름~swollen] | +25% ; 0.9% | [그대로~normal] | 0% ; 3% | [쭈글쭈글함~shrivelled] | −35%
+ 0%와 0.5%에서 물이 세포 안으로 들어왔다고 설명한다 // Explains that water moved into the cells in 0% and 0.5%
+ 3%에서 물이 밖으로 나갔다고 설명한다 // Explains that water moved out in 3%
+ 0.9%에서는 들어오고 나가는 물이 같다고 말한다 // States that the movement is balanced at 0.9%
+ 부피가 그대로라는 근거로 0.9%를 고른다 // Chooses 0.9% because the volume did not change
= 물은 세포막을 지나 묽은 쪽에서 진한 쪽으로 움직여요. 0%와 0.5%는 세포 안보다 묽어서 물이 세포 안으로 들어왔고, 세포가 부풀거나 터졌어요. 적혈구에는 세포벽이 없어 버티지 못해요. 3%는 세포 안보다 진해서 물이 밖으로 나가 35%나 쭈그러들었어요. 0.9%에서는 부피 변화가 0%이니 들어오는 물과 나가는 물의 양이 같아요. 정맥에 넣는 용액은 적혈구를 해치지 않아야 하므로 0.9%가 알맞아요. // Water moves through the cell membrane from the weaker solution toward the stronger one. The 0% and 0.5% solutions are weaker than the inside of the cells, so water moved in and the cells swelled or burst. They have no cell wall to resist. The 3% solution is stronger, so water moved out and the cells shrank by 35%. In 0.9% the volume change was 0%, so equal amounts of water moved in and out. A fluid for a vein must not damage blood cells, so 0.9% is the best choice.
T1,2 세 가지 세포를 현미경으로 보고 표를 만들었어요. 세포마다 식물의 것인지 동물의 것인지, 그리고 어떤 일을 하는지 근거를 들어 추리하세요. 표만으로 확실히 알 수 없는 것도 하나 말하세요. // Three cells were studied with a microscope. For each, infer with evidence whether it is from a plant or an animal and what job it may do. Also state one thing the table cannot tell you for certain.
~tab [세포~Cell] | [세포벽~Cell wall] | [엽록체~Chloroplasts] | [미토콘드리아~Mitochondria] ; P | [있음~yes] | [많음~many] | [있음~some] ; Q | [없음~no] | [없음~none] | [매우 많음~very many] ; R | [있음~yes] | [없음~none] | [있음~some]
+ P와 R은 세포벽이 있어 식물 세포라고 추리한다 // Infers that P and R are plant cells because of the cell wall
+ P는 엽록체로 광합성을 하는 잎 세포라고 추리한다 // Infers that P is a leaf cell that carries out photosynthesis
+ Q는 에너지를 많이 쓰는 근육 같은 동물 세포라고 추리한다 // Infers that Q is an animal cell that needs much energy, such as muscle
+ 표만으로는 알 수 없는 것을 하나 알맞게 말한다 // Gives one reasonable limit of the data
= P와 R은 세포벽이 있으니 식물 세포예요. P에는 엽록체가 많아서 햇빛으로 양분을 만드는 잎의 세포일 거예요. R은 세포벽이 있지만 엽록체가 없으니 햇빛이 닿지 않는 뿌리의 세포일 수 있어요. Q는 세포벽도 엽록체도 없어 동물 세포이고, 에너지를 내는 미토콘드리아가 매우 많으니 쉬지 않고 움직이는 근육 세포일 거예요. 하지만 표만으로는 확실하지 않아요. 버섯 같은 균류도 세포벽이 있고 엽록체가 없으니 R이 균류의 세포일 수도 있어요. // P and R have cell walls, so they are probably plant cells. P has many chloroplasts, so it is likely a leaf cell that makes food using sunlight. R has a wall but no chloroplasts, so it may come from a root, where no light reaches. Q has neither a wall nor chloroplasts, so it is an animal cell. Its very many mitochondria, which release energy, suggest a muscle cell that works constantly. The table cannot settle everything, though. Fungi also have cell walls and no chloroplasts, so R could be a fungal cell.
C2,4 "근육 세포 하나가 일하려면 온몸이 도와야 한다"는 말을 설명하는 과학관 안내문을 쓰세요. 세포, 조직, 기관, 기관계라는 말과 미토콘드리아를 모두 쓰고, 산소가 폐에서 근육 세포까지 가는 길을 순서대로 담으세요. // Write a museum panel explaining the statement, "It takes a whole body to keep one muscle cell working." Use the words cell, tissue, organ, organ system and mitochondria, and give in order the path of oxygen from the lungs to a muscle cell.
+ 세포, 조직, 기관, 기관계의 순서를 바르게 쓴다 // Uses the levels cell, tissue, organ and system in the correct order
+ 산소가 폐에서 피로, 피에서 세포로 가는 길을 쓴다 // Gives the path from lungs to blood to cell
+ 미토콘드리아가 산소로 에너지를 낸다고 말한다 // States that mitochondria use oxygen to release energy
+ 두 기관계 이상이 함께 일하는 것을 보여 준다 // Shows at least two organ systems working together
= 근육 세포 하나도 혼자서는 일할 수 없어요! 비슷한 근육 세포가 모여 근육 조직이 되고, 여러 조직이 모여 근육이라는 기관이 되며, 기관들이 힘을 합쳐 근육계를 이뤄요. 세포 속의 미토콘드리아는 양분과 산소로 에너지를 내요. 그 산소는 호흡계의 폐로 들어와 피에 실리고, 순환계의 심장이 피를 밀어 가는 혈관까지 보내면 산소가 근육 세포 속으로 퍼져 들어가요. 양분은 소화계가 보내 주죠. 팔을 한 번 굽히는 데에도 네 기관계가 함께 일한답니다. // Not even one muscle cell can work alone! Similar muscle cells form muscle tissue, several tissues form an organ called a muscle, and organs together make up the muscular system. Inside each cell, mitochondria use food and oxygen to release energy. The oxygen enters the lungs of the respiratory system and passes into the blood. The heart, part of the circulatory system, pumps that blood into tiny vessels, where oxygen spreads into the muscle cell. The digestive system supplies the food. Bending your arm just once takes four systems working together.
A3,4 병원에서 콩팥이 상한 환자의 피를 기계로 걸러요. 피는 작은 물질만 지나는 얇은 막의 한쪽으로 흐르고, 막의 반대쪽에는 깨끗한 용액이 흘러요. 노폐물은 빠지고 양분과 세포는 남아야 해요. 막과 용액이 어떤 조건을 갖추어야 하는지 설명하고, 용액을 계속 새것으로 바꾸는 까닭도 쓰세요. // A machine filters the blood of a patient whose kidneys have failed. Blood flows along one side of a thin membrane that lets only small particles through. A clean solution flows on the other side. Wastes must leave, but nutrients and blood cells must stay. Explain what the membrane and the solution must be like, and why fresh solution is supplied all the time.
+ 막의 구멍이 세포보다 작고 노폐물보다 커야 한다고 말한다 // States that the pores must be smaller than cells but larger than waste particles
+ 노폐물이 진한 피에서 묽은 용액으로 확산한다고 설명한다 // Explains that wastes diffuse from blood into the solution
+ 용액의 양분 농도를 피와 같게 해야 한다고 말한다 // States that the solution should have the same nutrient level as blood
+ 용액을 바꾸어야 농도 차가 유지된다고 설명한다 // Explains that fresh solution keeps the concentration difference
= 막의 구멍은 혈액 세포보다 작고 노폐물 입자보다 커야 해요. 그러면 세포는 피에 남고 노폐물은 지나갈 수 있어요. 노폐물은 진한 피에서 노폐물이 없는 용액으로 확산해요. 그런데 당 같은 양분도 작아서 막을 지나니, 용액에 양분을 피와 같은 농도로 넣어야 해요. 그러면 양쪽이 같아 양분이 줄지 않아요. 용액을 그대로 두면 노폐물이 쌓여 피와 농도가 같아지고 확산이 멈춰요. 새 용액을 계속 흘리면 농도 차가 유지되어 노폐물이 끝까지 빠져나가요. // The pores in the membrane must be smaller than blood cells but larger than waste particles, so cells stay in the blood while wastes can pass. Wastes diffuse from the blood, where they are concentrated, into the solution, which has none. Nutrients such as sugar are small too, so the solution must contain them at the same concentration as the blood. Then they do not leave. If the solution stood still, wastes would build up until both sides were equal and the net movement would stop. A steady flow of fresh solution keeps the difference large, so wastes keep leaving.
A1,3 감자튀김 공장에서 자른 감자를 튀기기 전에 진한 소금물에 잠깐 담가요. 담그면 튀기는 시간이 줄고 기름도 덜 들어요. 세포와 삼투로 까닭을 설명하고, 너무 오래 담갔을 때 생길 문제도 하나 예측하세요. // A factory dips cut potatoes briefly in strong salt water before frying. This shortens the frying time and saves oil. Explain why, using cells and osmosis, and predict one problem if they were left in too long.
+ 소금물이 세포 속보다 진하다고 말한다 // States that the salt water is stronger than the inside of the cells
+ 물이 세포 밖으로 나온다고 설명한다 // Explains that water leaves the cells
+ 증발시킬 물이 줄어 튀기는 시간이 준다고 잇는다 // Links less water to evaporate with less frying time
+ 너무 짜거나 물러지는 문제를 예측한다 // Predicts that the potato would be too salty or limp
= 감자는 수많은 세포로 이루어져 있고 세포마다 물이 들어 있어요. 담근 소금물은 세포 속보다 진해서 물이 세포막을 지나 밖으로 나와요. 그러면 감자 속의 물이 줄어들어요. 튀길 때는 먼저 물이 증발해야 겉이 바삭해지는데, 날려 보낼 물이 적으니 시간과 기름이 덜 들어요. 너무 오래 담그면 물이 많이 빠져 세포가 쭈그러들고, 감자가 흐물흐물해져 기계에서 부러지기 쉬워요. 겉에 소금이 많이 배어 지나치게 짤 수도 있어요. // A potato is made of many cells, and each cell holds water. The salt water is stronger than the liquid inside the cells, so water moves out through the cell membranes. That leaves less water in the potato. During frying, water has to evaporate before the outside turns crisp, so with less water to remove, the job takes less time and oil. If the pieces soaked too long, the cells would lose so much water that the potato would become limp and break in the machines. It could also taste too salty.
@g8-c
T2,3 질량과 부피가 다른 물체 네 개를 물(1.0 g/cm³)과 소금물(1.2 g/cm³)에 넣으려고 해요. 저마다 밀도를 구해 어디에서 뜨고 가라앉는지 예측하고, 물에 떠 있는 물체가 밀어낸 물의 부피도 구하세요. // Four objects will be placed in water (1.0 g/cm³) and in salt water (1.2 g/cm³). Find each density, predict where each one floats or sinks, and find the volume of water displaced by the one that floats in water.
~tab [물체~Object] | [질량~Mass] | [부피~Volume] ; A | 45 g | 50 cm³ ; B | 66 g | 60 cm³ ; C | 65 g | 50 cm³ ; D | 80 g | 10 cm³
+ 밀도 0.9, 1.1, 1.3, 8.0 g/cm³를 구한다 // Finds densities of 0.9, 1.1, 1.3 and 8.0 g/cm³
+ A는 두 곳에서 모두, B는 소금물에서만 뜬다고 예측한다 // Predicts that A floats in both and B only in salt water
+ C와 D는 모두 가라앉는다고 예측한다 // Predicts that C and D sink in both
+ A가 물 45 cm³를 밀어낸다고 구한다 // Finds that A displaces 45 cm³ of water
= 밀도는 질량을 부피로 나눈 값이에요. A는 45 ÷ 50 = 0.9, B는 66 ÷ 60 = 1.1, C는 65 ÷ 50 = 1.3, D는 80 ÷ 10 = 8.0 g/cm³예요. 액체보다 밀도가 작으면 뜨니 A는 물과 소금물에서 모두 뜨고, B는 물에서는 가라앉지만 소금물에서는 떠요. C와 D는 1.2보다 커서 두 곳에서 모두 가라앉아요. 물에 떠 있는 A는 자기 질량과 같은 물 45 g을 밀어내고, 그 부피는 45 cm³예요. 나머지 5 cm³는 물 위로 나와 있어요. // Density is mass divided by volume. A is 45 ÷ 50 = 0.9, B is 66 ÷ 60 = 1.1, C is 65 ÷ 50 = 1.3 and D is 80 ÷ 10 = 8.0 g/cm³. An object floats if it is less dense than the liquid, so A floats in both liquids, while B sinks in water but floats in salt water. C and D are denser than 1.2 g/cm³, so they sink in both. Floating in water, A displaces its own mass of water, 45 g, which has a volume of 45 cm³. The other 5 cm³ stays above the surface.
T1,2 같은 공을 여러 액체에 떨어뜨려 바닥까지 가는 시간을 쟀어요. "밀도가 큰 액체일수록 공이 느리게 떨어진다"는 주장을 자료로 판단하고, 점성만의 영향을 알아보려면 실험을 어떻게 바꾸어야 하는지 쓰세요. // The same ball was dropped through four liquids and timed to the bottom. Use the data to judge the claim "the denser the liquid, the slower the ball falls." Then explain how to change the test to see the effect of viscosity alone.
~tab [액체~Liquid] | [밀도 (g/cm³)~Density (g/cm³)] | [시간 (초)~Time (s)] ; [물~Water] | 1.00 | 0.6 ; [소금물~Salt water] | 1.20 | 0.7 ; [식용유~Vegetable oil] | 0.92 | 2.4 ; [시럽~Syrup] | 1.35 | 9.8
+ 식용유가 가장 밀도가 작은데도 물보다 느리다고 지적한다 // Points out that oil is least dense yet slower than water
+ 주장이 맞지 않는다고 판단한다 // Judges that the claim is not supported
+ 점성이 시간을 더 크게 바꾼다고 설명한다 // Explains that viscosity affects the time more
+ 밀도가 같은 액체나 온도만 바꾼 한 액체를 쓰자고 제안한다 // Suggests liquids of equal density, or one liquid at different temperatures
= 이 주장은 자료와 맞지 않아요. 식용유는 밀도가 0.92로 가장 작은데, 공이 떨어지는 데 2.4초가 걸려 물의 네 배예요. 또 소금물은 물보다 밀도가 크지만 시간은 0.1초밖에 늘지 않았어요. 시간을 크게 바꾼 것은 흐르기 어려운 정도인 점성이에요. 점성만의 영향을 보려면 시럽 한 가지를 차갑게, 보통으로, 따뜻하게 하여 같은 공과 같은 깊이로 떨어뜨리면 돼요. 온도가 바뀌어도 밀도는 거의 그대로이고 점성이 크게 달라지기 때문이에요. 저마다 세 번씩 되풀이해요. // The data do not support the claim. Vegetable oil has the lowest density, 0.92, yet the ball took 2.4 s, four times as long as in water. Salt water is denser than water, but the time rose by only 0.1 s. What changes the time most is viscosity, or resistance to flow. To test viscosity alone, I would use one liquid, such as syrup, at cold, room and warm temperatures, with the same ball and the same depth. Warming changes its viscosity a lot but its density very little. I would repeat each test three times.
C3,4 물고기는 부레의 크기를 바꾸어 떠오르거나 가라앉고, 잠수함은 물탱크에 물을 넣거나 빼요. 두 방법을 견주며, 질량과 부피 가운데 무엇을 바꾸는지가 분명하게 드러나도록 설명하세요. 깊은 곳에서 부레가 겪는 문제도 압력으로 설명하세요. // Fish rise or sink by changing the size of a swim bladder, while submarines take in or push out water. Compare the two methods, making clear which one changes mass and which changes volume. Also use pressure to explain a problem for the swim bladder in deep water.
+ 물고기는 부피를 바꾼다고 말한다 // States that the fish changes its volume
+ 잠수함은 질량을 바꾼다고 말한다 // States that the submarine changes its mass
+ 두 방법 모두 평균 밀도를 바꾼다고 묶는다 // Links both to a change in average density
+ 깊은 곳에서는 압력이 커져 부레가 작아진다고 설명한다 // Explains that greater pressure at depth squeezes the bladder smaller
= 두 방법은 모두 평균 밀도를 물과 견주어 바꾸는 일이지만, 바꾸는 것이 달라요. 물고기는 부레에 기체를 채워 부피를 키워요. 질량은 거의 그대로인데 부피가 커지니 밀도가 작아져 떠올라요. 잠수함은 부피가 그대로이고, 탱크에 물을 넣어 질량을 늘리면 밀도가 커져 가라앉아요. 물을 밀어내면 다시 떠올라요. 물고기가 깊이 내려가면 물의 압력이 커져 부레가 눌려 작아져요. 그러면 부피가 줄고 밀도가 커져 더 가라앉기 쉬우니, 기체를 더 채워야 해요. // Both methods work by changing average density compared with the water, but they change different things. A fish adds gas to its swim bladder and increases its volume. Its mass stays nearly the same, so its density falls and it rises. A submarine keeps its volume but takes water into its tanks, which increases its mass and density, so it sinks. Pushing the water out makes it rise again. When a fish swims deeper, the greater water pressure squeezes its bladder smaller. Its volume drops and its density rises, so it tends to sink more, and it must add gas to balance.
A2,4 치과 의자는 유압으로 올라가요. 펌프 쪽 넓이는 4 cm², 의자를 받치는 쪽 넓이는 80 cm²이고, 의자와 환자의 무게는 1200 N이에요. 펌프에 필요한 힘을 구하고, 의자를 10 cm 올리려면 펌프로 밀어야 할 거리도 구하세요. 이 의자에 공기가 아닌 기름을 쓰는 까닭도 쓰세요. // A dentist's chair is raised by hydraulics. The pump side has an area of 4 cm² and the lifting side 80 cm². The chair and patient weigh 1200 N. Find the force needed at the pump and the total distance it must push to raise the chair 10 cm. Also explain why oil is used and not air.
+ 압력 15 N/cm²를 구한다 // Finds a pressure of 15 N/cm²
+ 펌프의 힘 60 N을 구한다 // Finds a pump force of 60 N
+ 펌프의 거리 200 cm를 구한다 // Finds a pump distance of 200 cm
+ 기름은 거의 눌리지 않아 의자가 출렁이지 않는다고 설명한다 // Explains that oil hardly compresses, so the chair does not bounce
= 의자 쪽의 압력은 1200 ÷ 80 = 15 N/cm²예요. 압력은 기름 어디서나 같으니 펌프에는 15 × 4 = 60 N만 있으면 돼요. 의자를 10 cm 올리려면 기름 80 × 10 = 800 cm³가 옮겨 가야 하니, 펌프는 모두 800 ÷ 4 = 200 cm를 밀어야 해요. 짧게 여러 번 나누어 밀면 돼요. 힘은 20분의 1이지만 거리는 20배예요. 공기는 누르면 부피가 줄어 환자가 움직일 때마다 의자가 출렁일 거예요. 기름은 거의 눌리지 않아 의자가 제자리에 단단히 멈춰요. // The pressure under the chair is 1200 ÷ 80 = 15 N/cm². The pressure is the same throughout the oil, so the pump needs only 15 × 4 = 60 N. Raising the chair 10 cm takes 80 × 10 = 800 cm³ of oil, so the pump must push a total of 800 ÷ 4 = 200 cm, in many short strokes. The force is 20 times smaller, but the distance is 20 times longer. Air shrinks when squeezed, so the chair would bounce each time the patient moved. Oil hardly compresses, so the chair stays firmly in place.
A1,3 바다에서 기름이 새었어요. 기름은 밀도가 0.9 g/cm³이고 점성이 커요. 울타리로 둘러 걷어 내는 방법, 불에 태우는 방법, 약품으로 잘게 흩는 방법이 있어요. 기름의 성질을 써서 하나를 추천하고, 추운 날에 달라질 점도 쓰세요. // Oil has spilled at sea. It has a density of 0.9 g/cm³ and a high viscosity. It could be fenced in and skimmed off, burned, or broken into droplets with chemicals. Recommend one method using the properties of the oil, and say what would change on a very cold day.
+ 기름이 바닷물보다 밀도가 작아 뜬다고 말한다 // States that oil floats because it is less dense than sea water
+ 뜨는 성질을 이용한 방법을 고르고 까닭을 말한다 // Chooses a method and links it to floating
+ 다른 방법의 나쁜 점을 하나 말한다 // Gives a drawback of another method
+ 추우면 점성이 커져 달라지는 점을 말한다 // States how higher viscosity in the cold changes things
= 저는 울타리로 둘러 걷어 내는 방법을 추천해요. 기름은 밀도가 0.9로 바닷물의 약 1.03보다 작아 물 위에 떠 있어요. 그래서 떠 있는 울타리로 가두고 겉에서 걷어 낼 수 있고, 기름을 바다에서 실제로 없앨 수 있어요. 태우면 검은 연기가 공기를 더럽히고, 약품으로 흩으면 기름이 물속으로 퍼져 물고기가 삼킬 수 있어요. 추운 날에는 기름의 점성이 더 커져 덜 퍼지니 가두기는 쉽지만, 펌프로 빨아올리기는 어려워요. 파도가 높으면 울타리를 넘을 수 있다는 약점도 있어요. // I recommend fencing the oil in and skimming it. Its density, 0.9 g/cm³, is less than that of sea water, about 1.03, so the oil floats. That means a floating barrier can hold it and it can be taken off the surface, which truly removes it from the sea. Burning it would send black smoke into the air, and chemicals would spread droplets through the water, where fish could swallow them. On a cold day the oil becomes more viscous. It spreads less, so it is easier to contain but harder to pump. One weakness is that high waves can carry oil over the barrier.
@g8-d
T2,3,4 한 모둠이 움직도르래로 무게가 다른 짐을 1.0 m 들어 올리며 당긴 힘을 쟀어요. 당긴 거리는 언제나 2.0 m예요. 짐마다 효율을 구하고, 짐이 무거울수록 효율이 달라지는 까닭을 설명하세요. // A group lifted different loads 1.0 m with a movable pulley and measured the pulling force. The rope was always pulled 2.0 m. Find the efficiency for each load and explain why it changes as the load gets heavier.
~tab [짐의 무게~Load] | [당긴 힘~Effort] ; 10 N | 10 N ; 40 N | 25 N ; 100 N | 55 N
+ 쓸모 있는 일과 한 일을 바르게 구한다 // Correctly finds useful work and work done
+ 효율 50%, 80%, 약 91%를 구한다 // Finds efficiencies of 50%, 80% and about 91%
+ 짐이 무거울수록 효율이 커진다고 말한다 // States that efficiency rises with load
+ 도르래 자체의 무게를 드는 일이 늘 비슷하게 든다고 설명한다 // Explains that lifting the pulley itself always costs about the same
= 쓸모 있는 일은 짐의 무게에 1.0 m를, 한 일은 당긴 힘에 2.0 m를 곱해요. 10 N일 때는 10 ÷ 20 = 50%, 40 N일 때는 40 ÷ 50 = 80%, 100 N일 때는 100 ÷ 110 ≈ 91%예요. 짐이 무거울수록 효율이 커져요. 버려지는 일은 저마다 10 J로 같아요. 짐과 함께 도르래 자신도 들어 올려야 하는데, 도르래의 무게는 짐과 상관없이 같기 때문이에요. 짐이 가벼우면 이 10 J이 큰 몫을 차지하고, 무거우면 작은 몫이 돼요. 그러니 짐을 모아 한 번에 올리는 편이 좋아요. // Useful work is the load times 1.0 m, and work done is the effort times 2.0 m. For 10 N the efficiency is 10 ÷ 20 = 50%, for 40 N it is 40 ÷ 50 = 80%, and for 100 N it is 100 ÷ 110 ≈ 91%. Efficiency rises as the load gets heavier. The wasted work is 10 J every time, because the pulley itself must be lifted along with the load, and its weight never changes. For a light load, that 10 J is a large share of the total, but for a heavy load it is a small one. It is better to lift several items together.
C1,4 학교 식기 세척기를 새로 사려고 해요. 이것을 하나의 시스템으로 보고 입력, 출력, 되먹임을 설명한 뒤, "효율 100%인 세척기를 사 주세요"라는 학생의 부탁에 답하는 글을 쓰세요. // The school is buying a new dishwasher. Describe it as a system, with its inputs, outputs and feedback. Then write a reply to a student who asks, "Please buy one that is 100% efficient."
+ 입력을 둘 넘게 쓴다 // Gives at least two inputs
+ 쓸모 있는 출력과 버려지는 출력을 나눈다 // Separates useful outputs from waste outputs
+ 온도 감지 같은 되먹임을 설명한다 // Describes feedback, such as a temperature sensor
+ 마찰과 열 때문에 100%는 될 수 없다고 설명한다 // Explains that friction and lost heat make 100% impossible
= 좋은 의견 고마워요. 식기 세척기는 하나의 시스템이에요. 전기, 물, 세제, 더러운 그릇이 들어가고, 깨끗한 그릇이 쓸모 있는 출력으로 나와요. 더러운 물, 소리, 주방으로 새는 열은 버려지는 출력이에요. 안의 감지기가 물의 온도를 재서 모자라면 더 데우는데, 이것이 되먹임이에요. 하지만 효율이 100%인 기계는 없어요. 모터에는 마찰이 있고, 뜨거운 물의 열은 언제나 조금 새어 나가기 때문이에요. 대신 물과 전기를 적게 쓰는 제품을 고르고, 그릇을 가득 채워 돌리는 규칙을 함께 만들어요. // Thank you for your suggestion. A dishwasher is a system. Electricity, water, detergent and dirty dishes go in, and the useful output is clean dishes. Dirty water, noise and heat that leaks into the kitchen are waste outputs. A sensor checks the water temperature and turns on the heater if it is too low, which is feedback. However, no machine can be 100% efficient. There is always friction in the motor, and some heat always escapes from the hot water. Instead, let's choose a model that uses less water and electricity, and make a rule to run it only when it is full.
A1,3 휠체어를 타는 학생이 높이 0.6 m인 무대에 올라가야 해요. 학생과 휠체어의 무게는 900 N이에요. 길이 6 m인 경사로와 전동 승강기 가운데 하나를 추천하세요. 마찰이 없을 때 경사로에서 드는 힘을 구하고, 사람과 비용까지 따지세요. // A student who uses a wheelchair needs to reach a stage 0.6 m high. Together the student and chair weigh 900 N. Recommend either a 6 m ramp or an electric lift. Find the force needed on the ramp without friction, and consider people as well as cost.
+ 필요한 일 540 J을 구한다 // Finds that 540 J of work is needed
+ 경사로의 힘 90 N을 구한다 // Finds a force of 90 N on the ramp
+ 스스로 오를 수 있는지나 고장 같은 사람 쪽 까닭을 든다 // Gives a human reason, such as independence or breakdowns
+ 비용이나 자리를 따져 분명히 추천한다 // Makes a clear recommendation that considers cost or space
= 올리는 데 필요한 일은 900 × 0.6 = 540 J이에요. 6 m 경사로에서는 마찰이 없다면 540 ÷ 6 = 90 N이면 되니, 바로 드는 힘의 10분의 1이에요. 실제로는 마찰 때문에 조금 더 들어요. 저는 경사로를 추천해요. 전기나 고장 걱정 없이 학생이 스스로 원할 때 오를 수 있고, 무거운 악기를 옮기는 사람도 함께 쓸 수 있어요. 승강기는 자리를 적게 차지하지만 비싸고 정기 점검이 필요해요. 다만 팔 힘이 약한 학생도 있으니 가운데에 쉴 자리와 손잡이를 만들어야 해요. // The work needed is 900 × 0.6 = 540 J. On a 6 m ramp without friction, the force is 540 ÷ 6 = 90 N, one tenth of lifting straight up. Friction makes the real force a little larger. I recommend the ramp. The student can go up independently at any time, with no worry about power or breakdowns, and people moving heavy instruments can use it too. A lift takes less space, but it costs more and needs regular inspection. Some students have weaker arms, so the ramp should have a handrail and a flat place to rest halfway.
@g8-e
T2,4 냇물을 따라 네 곳에서 물을 검사했어요. 오염이 들어온 곳과 그 원인을 추리하고, D에서 값이 좋아진 까닭을 설명하세요. 확실히 하려면 무엇을 더 조사해야 하는지도 쓰세요. // Water was tested at four places along a stream. Infer where the pollution enters and what may cause it, explain why the values improve at D, and say what else you would check to be sure.
~tab [곳 (하류로)~Site (going downstream)] | [질산염 (mg/L)~Nitrate (mg/L)] | [산소 (mg/L)~Oxygen (mg/L)] ; A [숲~forest] | 1 | 10 ; B [밭 옆~beside farm] | 12 | 9 ; C [연못~pond] | 9 | 3 ; D [습지 뒤~after wetland] | 2 | 8
+ A와 B 사이에서 질산염이 들어왔다고 추리한다 // Infers that nitrate enters between A and B
+ 밭의 비료를 원인으로 든다 // Names farm fertilizer as the likely cause
+ C의 산소 감소나 D의 회복을 생물의 활동으로 설명한다 // Uses living things to explain the low oxygen at C or the recovery at D
+ 알맞은 추가 조사를 말한다 // Suggests a suitable further check
= 질산염이 A에서 1이다가 B에서 12로 뛰었으니, 오염은 A와 B 사이에서 들어왔어요. 거기에 밭이 있으니 비에 씻긴 비료가 원인일 거예요. C에서는 양분을 먹고 늘어난 조류가 죽어 분해되면서 산소가 3까지 줄었어요. D에서는 습지의 식물이 질산염을 흡수하고, 물이 천천히 지나며 맑아져서 질산염은 2로 줄고 산소는 8로 늘었어요. 확실히 하려면 비 온 날과 맑은 날에 밭의 배수로 바로 위와 아래를 따로 검사하고, 다른 공장이나 하수관이 없는지도 살펴야 해요. // Nitrate jumps from 1 at A to 12 at B, so the pollution enters between them. A farm lies there, so fertilizer washed off by rain is the likely cause. At C, algae that grew on the nutrients died and decomposed, which used up oxygen and brought it down to 3. At D, wetland plants had taken up nitrate and the slow water had cleared, so nitrate fell to 2 and oxygen rose to 8. To be sure, I would test just above and just below the farm's drain on rainy and dry days, and check for other sources such as pipes.
C1,3 "빙하가 녹으면 마실 물이 늘어나니 좋은 일"이라는 글이 인터넷에 올라왔어요. 빙하에 기대어 사는 마을의 물이 처음과 나중에 어떻게 달라지는지, 그리고 바다와 기후에 주는 영향까지 넣어 답글을 쓰세요. // An online post says, "Melting glaciers are good because they give us more fresh water." Write a reply that explains how water changes, at first and later, for a town that depends on a glacier, and also covers effects on the sea or climate.
+ 처음에는 강물이 늘 수 있다고 인정한다 // Admits that river flow may rise at first
+ 나중에는 빙하가 줄어 여름 물이 모자라게 된다고 설명한다 // Explains that summer water runs short once the glacier shrinks
+ 육지의 얼음이 녹으면 해수면이 올라간다고 말한다 // States that melting land ice raises sea level
+ 정중하고 분명하게 글의 주장을 바로잡는다 // Corrects the post clearly and politely
= 처음 몇 해만 보면 맞는 말일 수 있어요. 빙하가 빨리 녹는 동안에는 강물이 늘어나거든요. 하지만 빙하는 겨울에 눈을 모아 두었다가 마른 여름에 조금씩 내주는 물 저금통이에요. 저금통이 작아지면 여름에 강이 말라 마을과 밭에 물이 모자라게 돼요. 녹은 물의 대부분은 마시기 전에 바다로 흘러가요. 육지의 얼음이 녹은 물은 해수면을 높여 바닷가 마을을 잠기게 하고, 하얀 얼음이 줄면 햇빛을 덜 돌려보내 지구가 더 따뜻해져요. 그래서 좋은 일로만 볼 수 없어요. // For the first few years you may be partly right, because rivers do carry more water while a glacier melts quickly. But a glacier works like a savings bank. It stores snow in winter and gives out water slowly through the dry summer. As it shrinks, the river runs low in summer, and towns and farms go short. Most of the meltwater also flows to the sea before anyone can drink it. Water from land ice raises the sea level and floods coastal towns, and with less white ice to reflect sunlight, the Earth warms further. So melting glaciers are not good news overall.
A1,2,4 여름마다 물이 모자란 마을이 세 가지를 살피고 있어요. 지금 모자란 물은 하루 300 m³예요. 표를 보고 하나 또는 둘을 골라 모자란 물을 채우는 계획을 세우고, 환경에 주는 영향까지 따져 까닭을 쓰세요. // A town that runs short of water every summer is studying three options. It needs another 300 m³ a day. Use the table to choose one or two options that cover the shortage, and justify your plan, including its effect on the environment.
~tab [방법~Option] | [하루에 얻거나 아끼는 물~Water gained or saved per day] | [비용~Cost] | [환경~Environment] ; [낡은 관 고치기~Fix leaking pipes] | 180 m³ | $200 000 | [나쁜 영향 거의 없음~almost no harm] ; [새 우물 파기~Drill a new well] | 400 m³ | $150 000 | [지하수가 해마다 0.5 m 낮아짐~groundwater drops 0.5 m a year] ; [집마다 절수 기구~Water-saving taps] | 130 m³ | $60 000 | [나쁜 영향 없음~no harm]
+ 고른 방법의 물을 더해 300 m³ 이상임을 보인다 // Shows that the chosen water adds up to at least 300 m³
+ 비용을 더해 견준다 // Adds and compares costs
+ 지하수가 줄어드는 문제를 설명한다 // Explains the problem of falling groundwater
+ 오래갈 수 있는지를 따져 분명히 정한다 // Decides clearly, considering whether it can last
= 저는 낡은 관을 고치고 절수 기구를 다는 것을 함께 고르겠어요. 두 가지를 더하면 하루 180 + 130 = 310 m³라 모자란 300 m³를 채워요. 비용은 200 000 + 60 000 = 260 000달러예요. 새 우물은 150 000달러로 더 싸고 혼자서 400 m³를 주지만, 지하수가 해마다 0.5 m씩 낮아져 20년이면 10 m나 내려가요. 채워지는 것보다 빨리 퍼내면 우물이 마르고, 지하수로 채워지는 냇물과 습지도 줄어요. 돈이 더 들어도 새는 물을 막는 방법이 오래갈 수 있어요. // I would fix the leaking pipes and also install water-saving taps. Together they give 180 + 130 = 310 m³ a day, which covers the 300 m³ shortage, at a cost of 200 000 + 60 000 = $260 000. The new well is cheaper, at $150 000, and gives 400 m³ by itself, but the groundwater would drop 0.5 m every year, or 10 m in 20 years. Pumping faster than rain can refill it would dry up the well and shrink the streams and wetlands fed by groundwater. Stopping the waste costs more now, but it can last.
`);
