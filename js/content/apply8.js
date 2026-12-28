/* Grade 8 응용 카드. 형식은 js/apply.js 맨 위에 */
(window.APL = window.APL || []).push(String.raw`
@g8-b
# 세포는 왜 커지지 않고 나뉠까 // Why cells divide instead of growing
k 2,3
~tab [한 변~Side] | 1 | 2 | 4 ; [겉넓이~Surface area] | 6 | 24 | 96 ; [부피~Volume] | 1 | 8 | 64
S 코끼리의 세포도 생쥐의 세포도 크기는 거의 비슷해요. 몸이 큰 동물은 세포가 큰 것이 아니라 세포가 많아요. 세포를 정육면체라고 생각하고 까닭을 찾아봐요. 표의 길이는 아주 작은 눈금 하나를 1로 센 거예요. // An elephant's cells are about the same size as a mouse's. A big animal has more cells, not bigger ones. To see why, imagine a cell as a cube. In the table, lengths are counted in tiny equal units.
? 한 변이 1, 2, 4인 세포에서 부피 1마다 돌아가는 겉넓이는 얼마일까요? 세포가 커지면 왜 살기 어려울까요? // For cells with sides of 1, 2 and 4, how much surface is there for each unit of volume? Why is it hard for a large cell to survive?
- 겉넓이는 산소와 양분이 들어오는 문의 넓이, 부피는 먹여 살릴 양이라고 생각한다 // Think of surface area as the size of the doorway for oxygen and nutrients, and volume as the amount to feed
- 겉넓이를 부피로 나눈다 // Divide surface area by volume
- 커질수록 이 값이 어떻게 되는지 본다 // See how the value changes as the cell grows
> {6|1} = 6,   {24|8} = 3,   {96|64} = 1.5 :: 한 변이 두 배가 될 때마다 부피 1에 돌아가는 문은 절반이 돼요. // Each time the side doubles, the doorway for each unit of volume is cut in half.
> 겉넓이: 4배,   부피: 8배 || surface: 4 times,   volume: 8 times :: 넓이는 가로와 세로 두 방향으로, 부피는 세 방향으로 늘기 때문이에요. // Area grows in two directions, but volume grows in three.
> 큰 세포 → 확산으로 들어오는 양이 모자람 || large cell → diffusion cannot supply enough :: 산소는 세포막으로만 들어와 안쪽까지 천천히 퍼져요. 먹일 곳은 8배인데 문은 4배뿐이에요. // Oxygen enters only through the membrane and spreads slowly inward. There is 8 times as much to feed, but only 4 times the doorway.
^ 한 변이 2일 때 겉넓이는 면 6개 × (2 × 2) = 24, 부피는 2 × 2 × 2 = 8이에요. 표와 맞아요. // For a side of 2, the surface is 6 faces × (2 × 2) = 24 and the volume is 2 × 2 × 2 = 8, matching the table.
? 한 변이 4인 세포 하나가 한 변이 2인 세포 여덟 개로 나뉘었어요. 전체 겉넓이는 얼마나 달라질까요? // One cell with a side of 4 divides into eight cells with sides of 2. How does the total surface area change?
> 8 × 24 = 192 :: 부피의 합은 8 × 8 = 64로 그대로예요. // The total volume is still 8 × 8 = 64.
> 192 ÷ 96 = 2배 || 192 ÷ 96 = 2 times :: 나뉘기만 해도 문이 두 배가 돼요. 그래서 세포는 커지다가 나뉘어요. // Just by dividing, the doorway doubles. That is why cells grow only so far and then divide.
? 부피가 똑같이 8인 두 세포가 있어요. 하나는 2 × 2 × 2, 하나는 4 × 4 × 0.5로 납작해요. 산소를 나르는 적혈구가 납작한 까닭을 설명해 보세요. // Two cells both have a volume of 8. One is 2 × 2 × 2 and the other is a flat 4 × 4 × 0.5. Use them to explain why red blood cells, which carry oxygen, are flat.
> 납작한 세포: 2 × (4 × 4) + 4 × (4 × 0.5) = 40 || flat cell: 2 × (4 × 4) + 4 × (4 × 0.5) = 40 :: 넓은 면 둘과 좁은 옆면 넷을 더해요. // Add two wide faces and four narrow sides.
> 40 > 24 :: 부피는 같은데 겉넓이가 훨씬 넓어요. 산소가 빨리 드나들고 가운데까지의 거리도 짧아요. // For the same volume it has far more surface. Oxygen moves in and out quickly, and the middle is never far away.
! 큰 동물은 세포도 크다고 하기 → 큰 동물은 세포의 수가 많아요. 세포의 크기는 대체로 비슷해요 // Big animals have big cells → Big animals have more cells, and the cells are usually of similar size
* 커지면 먹일 양이 문의 넓이보다 빨리 늘어요. 그래서 세포는 작아요. // As a cell grows, what it must feed increases faster than its doorway. That is why cells stay small.
---
: 코끼리의 세포는 생쥐의 세포보다 훨씬 클 것 같죠? 그런데 거의 똑같아요. 코끼리는 큰 벽돌이 아니라 많은 벽돌로 지은 집이에요. // You might expect an elephant's cells to be huge. They are about the same size as a mouse's. An elephant is built from more bricks, not bigger ones.
$ 겉넓이 = 문,   부피 = 먹일 양 || surface = doorway,   volume = what to feed :: 세포를 집이라고 해 볼게요. 겉넓이는 물건이 들어오는 문의 넓이이고, 부피는 먹여 살려야 할 식구예요. // Picture a cell as a house. The surface is the doorway where supplies come in, and the volume is the family to feed.
$ 6 → 3 → 1.5 :: 한 변이 두 배가 될 때마다 식구 한 명에게 돌아가는 문이 절반으로 줄어요. // Each time the side doubles, the doorway for each family member is cut in half.
? 왜 문과 식구가 똑같이 늘지 않을까요? // Why don't the doorway and the family grow at the same rate?
$ 겉넓이 4배,   부피 8배 || surface 4 times,   volume 8 times :: 넓이는 두 방향으로 늘지만 부피는 높이까지 세 방향으로 늘거든요. 그래서 먹일 양이 늘 앞서가요. // Area grows in two directions, but volume grows in three. So the need always runs ahead.
: 그럼 세포는 어떻게 할까요? 나뉘어요. 큰 식빵을 여러 조각으로 자르면 새 면이 생기듯, 나뉘면 문이 늘어나요. // So what does a cell do? It divides. Slicing a loaf of bread makes new surfaces, and dividing makes more doorway.
: 모양을 바꾸는 방법도 있어요. 적혈구는 납작해서 부피에 견주어 겉이 넓어요. 산소를 빨리 싣고 빨리 내리기에 좋죠. // Changing shape is another answer. A red blood cell is flat, so it has a lot of surface for its volume, which is great for loading and unloading oxygen.
: 정리할게요. 세포가 커지면 먹일 양이 문보다 빨리 늘어요. 그래서 세포는 작게 머물고, 자라면 나뉘어요. // To sum up, as a cell grows, its needs grow faster than its doorway. So cells stay small, and when they grow, they divide.
# 딸기에 설탕을 뿌리면 // Sugar on strawberries
k 3,2
~tab # | [처음~Start] | [1시간 뒤~After 1 h] ; [딸기~Strawberries] | 200 g | 170 g ; [설탕을 안 뿌린 딸기~No sugar] | 200 g | 198 g
S 잼을 만들려고 썬 딸기에 설탕을 뿌려 두었더니 물을 넣지 않았는데도 그릇에 빨간 즙이 고였어요. 설탕을 뿌리지 않은 딸기는 거의 그대로예요. // To make jam, you sprinkle sugar on sliced strawberries. An hour later there is red juice in the bowl, though you added no water. Strawberries without sugar hardly change.
? 설탕을 뿌린 딸기의 질량은 몇 퍼센트 줄었나요? 물은 왜 세포 밖으로 나왔을까요? // By what percent did the mass of the sugared strawberries go down? Why did water leave the cells?
- 줄어든 질량을 처음 질량으로 나눈다 // Divide the mass lost by the starting mass
- 세포 안과 밖 가운데 어디에 물의 비율이 높은지 정한다 // Decide whether the share of water is higher inside or outside the cells
- 물이 옮겨 간 방향과 이름을 말한다 // Name the process and the direction the water moved
> 200 − 170 = 30 g,   {30|200} = 0.15 = 15% :: 줄어든 것은 대부분 딸기에서 나온 물이에요. // Most of what was lost is water from the strawberries.
> 겉: 아주 진한 설탕물 || outside: very concentrated sugar water :: 뿌린 설탕이 겉의 물기에 녹아, 세포 밖은 설탕이 많고 물의 비율은 낮아졌어요. // The sugar dissolves in the moisture on the surface, so outside there is much sugar and a lower share of water.
> 물: 안 → 밖 (삼투) || water: inside → outside (osmosis) :: 물은 물의 비율이 높은 쪽에서 낮은 쪽으로 세포막을 지나가요. 설탕은 막을 쉽게 지나지 못해요. // Water crosses the membrane from where its share is higher to where it is lower. Sugar does not cross easily.
^ 설탕을 안 뿌린 딸기는 2 g, 곧 1퍼센트만 줄었어요. 그러니 큰 차이는 설탕 때문이라고 할 수 있어요. // Without sugar only 2 g, or 1 percent, was lost. So the large change can be linked to the sugar.
? 마른 건포도 10 g을 물에 담갔더니 16 g이 됐어요. 물은 어느 쪽으로 갔고, 질량은 몇 퍼센트 늘었나요? // Dry raisins with a mass of 10 g were soaked in water and became 16 g. Which way did water move, and by what percent did the mass increase?
> 물: 밖 → 안 || water: outside → inside :: 건포도 안은 당이 진하고 밖은 거의 물뿐이니, 이번에는 안으로 들어가요. // The inside of a raisin is full of sugar and the outside is nearly pure water, so this time water goes in.
> {16 − 10|10} = 0.60 = 60% :: 견주는 기준은 처음 질량인 10 g이에요. // We compare with the starting mass, 10 g.
? 냉장고가 없던 때에도 잼과 소금에 절인 생선은 오래 상하지 않았어요. 세균도 세포라는 점을 써서 까닭을 설명해 보세요. // Before refrigerators, jam and salted fish still kept for a long time. Explain why, using the fact that bacteria are cells.
> 진한 설탕·소금 → 세균 속의 물이 밖으로 || concentrated sugar or salt → water leaves the bacteria :: 세균의 세포막에서도 똑같이 삼투가 일어나요. // Osmosis works across a bacterium's membrane in the same way.
> 물을 잃은 세균 → 자라지 못함 || bacteria without water → cannot grow :: 음식을 상하게 하는 세균이 늘지 못하니 오래 두고 먹을 수 있어요. // The bacteria that spoil food cannot multiply, so the food keeps longer.
! 설탕이 딸기 속으로 들어가 물을 밀어냈다고 하기 → 물이 세포막을 지나 물의 비율이 낮은 바깥으로 나온 거예요 // Sugar went in and pushed the water out → Water crossed the membrane to the outside, where the share of water was lower
* 물은 언제나 진한 쪽을 묽게 하는 방향으로 움직인다고 기억하세요. // Remember that water moves in the direction that dilutes the more concentrated side.
---
: 딸기에 설탕을 뿌리고 한 시간 뒤에 와 보세요. 물을 한 방울도 안 넣었는데 그릇에 빨간 즙이 고여 있어요. 이 물은 어디서 왔을까요? // Sprinkle sugar on strawberries and come back in an hour. You added no water, yet there is red juice in the bowl. Where did it come from?
$ 200 g → 170 g :  −15% :: 딸기를 재 보면 답이 나와요. 30 그램이 줄었어요. 딸기 속에 있던 물이 빠져나온 거예요. // Weigh the berries and you have your answer. They lost 30 grams. The water came from inside them.
$ 밖: 설탕 많음, 물의 비율 낮음 || outside: much sugar, lower share of water :: 설탕이 겉에서 녹으면 세포 밖은 아주 진한 설탕물이 돼요. 물의 비율로 보면 안쪽이 더 높죠. // Sugar dissolves on the surface, so the outside becomes very concentrated. The share of water is now higher inside.
? 그러면 물은 어느 쪽으로 움직이고 싶어 할까요? // So which way will water move?
$ 물: 안 → 밖 || water: inside → outside :: 밖이에요. 물은 진한 쪽을 묽게 만드는 방향으로 가요. 이렇게 막을 지나는 물의 이동이 삼투예요. // Outward. Water goes in the direction that dilutes the concentrated side. This movement of water across a membrane is osmosis.
: 건포도는 반대예요. 안이 아주 달고 밖은 맹물이니까 물이 들어가서 통통해져요. 규칙은 하나인데 방향만 바뀐 거예요. // Raisins do the opposite. The inside is very sweet and the outside is plain water, so water goes in and they plump up. One rule, two directions.
: 이 규칙이 잼을 지켜 줘요. 세균이 잼에 떨어지면 자기 몸의 물을 빼앗겨 자랄 수가 없어요. 설탕이 독이라서가 아니라 물을 빼앗기기 때문이에요. // The same rule protects jam. A bacterium that lands in it loses its own water and cannot grow. Sugar is not a poison. It simply draws the water out.
: 정리할게요. 안과 밖 가운데 어디가 더 진한지 먼저 보세요. 물은 진한 쪽을 묽게 하러 가요. // To sum up, first ask which side is more concentrated. Water moves to dilute it.
# 달릴 때 심장이 하는 일 // What your heart does when you run
k 4,2
~tab # | [쉴 때~At rest] | [달릴 때~Running] ; [1분에 뛰는 횟수~Beats per minute] | 70 | 150 ; [한 번에 내보내는 피~Blood per beat] | 70 mL | 100 mL
S 달리기를 하면 다리 근육의 세포가 산소를 훨씬 많이 써요. 이 세포들은 폐에서 멀리 떨어져 있어서, 심장이 피를 보내 산소를 날라 줘야 해요. (숫자는 어른의 어림값이에요.) // When you run, the cells in your leg muscles use much more oxygen. They are far from the lungs, so the heart must send blood to carry oxygen to them. (The numbers are rough values for an adult.)
? 심장이 1분 동안 내보내는 피는 쉴 때와 달릴 때 저마다 몇 L일까요? 몇 배로 늘어나나요? // How many litres of blood does the heart pump in one minute at rest and when running? How many times greater is it?
- 한 번에 내보내는 양에 횟수를 곱한다 // Multiply the amount per beat by the number of beats
- mL를 L로 바꾼다 // Change mL to L
- 두 값을 나누어 몇 배인지 구한다 // Divide to find how many times greater
> 70 × 70 = 4900 mL = 4.9 L :: 한 번에 70 mL씩 70번이에요. 몸속 피 거의 전부가 1분에 한 바퀴 도는 셈이에요. // It is 70 mL, 70 times. That is almost all the blood in the body, once around each minute.
> 150 × 100 = 15 000 mL = 15 L :: 더 자주 뛸 뿐 아니라 한 번에 내보내는 양도 늘어요. // The heart beats more often, and it also pumps more each time.
> 15 ÷ 4.9 ≈ 3배 || 15 ÷ 4.9 ≈ 3 times :: 근육 세포가 에너지를 얻는 데 쓸 산소를 그만큼 더 나를 수 있어요. // It can carry that much more oxygen for muscle cells to release energy.
^ 횟수는 약 2.1배, 한 번의 양은 약 1.4배예요. 2.1 × 1.4 ≈ 3, 맞아요. // The beats are about 2.1 times and the amount per beat about 1.4 times. 2.1 × 1.4 ≈ 3, so it checks.
? 꾸준히 운동한 사람은 쉴 때 심장이 1분에 50번만 뛰어도 똑같이 4900 mL를 내보내요. 한 번에 몇 mL를 내보내는 걸까요? // A well-trained person's heart beats only 50 times a minute at rest, yet still pumps 4900 mL. How much does it pump with each beat?
> 4900 ÷ 50 = 98 mL :: 전체 양을 횟수로 나눠요. // Divide the total by the number of beats.
> 98 > 70 :: 한 번에 더 많이 내보내니 덜 자주 뛰어도 충분해요. 심장도 근육이라 훈련하면 튼튼해져요. // It pumps more each time, so fewer beats are enough. The heart is a muscle too, and training makes it stronger.
? 달리는 동안 함께 일하는 기관계를 세 가지 들고, 근육 세포의 미토콘드리아까지 산소가 가는 길을 차례로 써 보세요. // Name three organ systems that work together while you run, and trace the path of oxygen to the mitochondria of a muscle cell.
> 호흡계 → 순환계 → 근육계 || respiratory → circulatory → muscular system :: 폐가 산소를 받아들이고, 심장과 혈관이 나르고, 근육이 써요. // The lungs take in oxygen, the heart and vessels carry it, and the muscles use it.
> 공기 → 폐 → 피 → 근육 세포 → 미토콘드리아 || air → lungs → blood → muscle cell → mitochondria :: 폐에서 피로, 피에서 세포로 넘어갈 때는 확산으로 옮겨 가요. 기관계는 결국 세포 하나하나를 살리는 일을 해요. // It moves by diffusion from lungs to blood and from blood to cells. In the end, organ systems exist to keep every single cell alive.
! 숨을 빨리 쉬는 것만으로 근육에 산소가 간다고 하기 → 폐로 들어온 산소를 심장과 피가 날라 주어야 근육 세포에 닿아요 // Breathing faster is enough to feed the muscles → The heart and blood must carry the oxygen from the lungs to the muscle cells
* 기관계는 따로 일하지 않아요. 모두 세포에 산소와 양분을 전하는 한 팀이에요. // Organ systems do not work alone. They are one team that supplies cells with oxygen and nutrients.
---
: 손목에 손가락을 대고 맥박을 느껴 보세요. 이 작은 두드림 하나마다 심장이 피를 한 번씩 밀어내고 있어요. // Put your fingers on your wrist and feel your pulse. With each tiny tap, your heart pushes out blood once.
$ 70 × 70 = 4900 mL :: 가만히 앉아 있어도 1 분에 70 번, 한 번에 70 밀리리터쯤 내보내요. 곱하면 거의 5 리터예요. // Even sitting still, it beats about 70 times a minute and pumps about 70 millilitres each time. Multiply, and you get nearly 5 litres.
? 그럼 달리기를 시작하면 심장은 무엇을 바꿀까요? // When you start running, what does your heart change?
$ 150 × 100 = 15 000 mL :: 두 가지를 바꿔요. 더 자주 뛰고, 한 번에 더 많이 내보내요. 그래서 1 분에 15 리터, 세 배가 돼요. // Two things. It beats more often, and it pumps more each time. That makes 15 litres a minute, three times as much.
$ 폐 → 피 → 근육 세포 → 미토콘드리아 || lungs → blood → muscle cell → mitochondria :: 왜 이렇게 애쓸까요? 근육 세포 속 미토콘드리아가 산소를 기다리고 있거든요. 산소가 있어야 양분에서 에너지를 많이 얻어요. // Why work so hard? Mitochondria inside the muscle cells are waiting for oxygen. With it, they can release a lot of energy from food.
: 운동을 꾸준히 하면 심장이 튼튼해져서 한 번에 더 많이 내보내요. 그래서 쉴 때는 오히려 천천히 뛰어요. 느린 것이 약한 게 아니에요. // With regular exercise the heart gets stronger and pumps more per beat. So at rest it beats more slowly. Slow does not mean weak.
: 폐, 심장, 근육이 한 팀처럼 움직이는 것이 보이나요? 하나라도 멈추면 세포에 산소가 닿지 않아요. // Can you see the lungs, heart and muscles acting as one team? If any one stops, the oxygen never reaches the cells.
: 정리할게요. 기관계는 저마다 따로가 아니라, 몸속 세포 하나하나에 필요한 것을 전하려고 함께 일해요. // To sum up, organ systems work together to deliver what every cell in your body needs.
@g8-c
# 뗏목에 몇 명까지 탈 수 있을까 // How many people can the raft hold?
k 3,2
~float 0.5 ; [한 사람 50 kg~50 kg per person] ; [뗏목 2 × 1 × 0.3 m~raft 2 × 1 × 0.3 m] ; [민물~fresh water]
S 여름 캠프에서 스티로폼 판으로 뗏목을 만들어요. 가로 2 m, 세로 1 m, 두께 0.3 m이고 뗏목 자신의 질량은 18 kg이에요. 한 사람은 50 kg이라고 해요. // At summer camp you build a raft from a block of foam. It is 2 m long, 1 m wide and 0.3 m thick, and its own mass is 18 kg. Assume each person has a mass of 50 kg.
? 민물에서 뗏목이 완전히 잠기기 직전까지, 몇 명이 탈 수 있을까요? // In fresh water, how many people can ride before the raft goes completely under?
- 뗏목이 모두 잠길 때 밀어내는 물의 부피를 구한다 // Find the volume of water pushed aside when the raft is fully under
- 그 물의 질량이 떠받칠 수 있는 가장 큰 질량이다 // The mass of that water is the greatest mass that can be held up
- 뗏목 자신의 질량을 빼고 사람의 질량으로 나눈다 // Subtract the raft's own mass and divide by the mass of a person
> 2 × 1 × 0.3 = 0.6 m³ = 600 L :: 잠긴 부피만큼 물을 밀어내요. 1 m³는 1000 L예요. // The raft pushes aside as much water as the volume under water. One m³ is 1000 L.
> 600 L → 600 kg :: 물 1 L의 질량은 약 1 kg이에요. 아르키메데스의 원리에 따라 이만큼의 무게까지 떠받쳐요. // One litre of water has a mass of about 1 kg. By Archimedes' principle, the water holds up this much and no more.
> 600 − 18 = 582 kg :: 뗏목 자신도 물이 떠받쳐야 하니 먼저 빼요. // The water must hold up the raft itself, so subtract that first.
> 582 ÷ 50 = 11.6 → 11명 || 582 ÷ 50 = 11.6 → 11 people :: 12명이면 넘치니 반올림하지 않고 버려요. // Twelve would be too many, so round down.
^ 11명이면 11 × 50 + 18 = 568 kg으로 600보다 작고, 12명이면 618 kg으로 넘어요. // With 11 people the mass is 11 × 50 + 18 = 568 kg, below 600. With 12 it is 618 kg, too much.
? 4명만 탔을 때 뗏목은 물에 몇 cm 잠길까요? // How many centimetres of the raft are under water with only 4 people?
> 4 × 50 + 18 = 218 kg → 0.218 m³ :: 떠 있을 때는 전체 무게만큼만 물을 밀어내요. // A floating raft pushes aside only as much water as its total weight.
> 0.218 ÷ (2 × 1) = 0.109 m ≈ 11 cm :: 부피를 바닥 넓이로 나누면 잠긴 깊이예요. // Divide the volume by the area of the bottom to get the depth.
? 같은 크기의 뗏목을 밀도가 600 kg/m³인 통나무로 만들면 몇 명이 탈 수 있을까요? 안전을 생각하면 왜 그보다 적게 태워야 할까요? // If a raft of the same size is made of logs with a density of 600 kg/m³, how many people can ride? Why should even fewer be allowed?
> 0.6 × 600 = 360 kg :: 질량은 밀도에 부피를 곱해요. // Mass is density times volume.
> (600 − 360) ÷ 50 = 4.8 → 4명 || (600 − 360) ÷ 50 = 4.8 → 4 people :: 무거운 재료는 떠받치는 힘을 자기 무게에 많이 써 버려요. // A heavy material uses up much of the upward push on its own weight.
> 물결, 한쪽으로 몰림 → 여유가 필요 || waves, crowding to one side → leave a margin :: 물이 튀거나 사람이 움직이면 뒤집힐 수 있으니 절반쯤만 태우고 구명조끼를 입어요. // Waves and moving people can tip it, so carry about half as many and wear life jackets.
! 물에 뜨는 재료라면 몇 명이든 탈 수 있다고 하기 → 다 잠겼을 때 밀어내는 물의 무게가 한계예요 // A material that floats can carry any number of people → The limit is the weight of the water pushed aside when the raft is fully under
* 떠받칠 수 있는 한계 = 모두 잠겼을 때 밀어낸 물의 무게. // The most it can hold up = the weight of the water pushed aside when fully under.
---
: 호숫가에 스티로폼 뗏목이 있어요. 친구들이 하나둘 올라타요. 몇 번째 친구에서 발이 젖기 시작할까요? 물에 들어가지 않고도 알아낼 수 있어요. // There is a foam raft at the lake, and your friends climb on one by one. At which friend do feet get wet? You can find out without getting in the water.
$ 2 × 1 × 0.3 = 0.6 m³ = 600 L :: 먼저 뗏목이 다 잠겼다고 상상해요. 그때 밀려나는 물이 600 리터예요. // First imagine the raft completely under. It would push aside 600 litres of water.
$ 600 L의 물 → 600 kg || 600 L of water → 600 kg :: 물은 자기가 밀려난 무게만큼만 위로 떠받쳐 줘요. 물 600 리터는 600 킬로그램, 이것이 뗏목의 한계예요. // Water pushes up only as hard as the weight of the water moved aside. That is 600 kilograms, and it is the raft's limit.
? 그럼 600을 바로 50으로 나누면 될까요? 빠뜨린 손님이 하나 있어요. 누구일까요? // So can we just divide 600 by 50? We forgot one passenger. Who is it?
$ (600 − 18) ÷ 50 = 11.6 :: 뗏목 자신이에요. 자기 무게 18 킬로그램도 물이 떠받치고 있죠. 빼고 나누면 11.6 명이에요. // The raft itself. The water is holding up its 18 kilograms too. Subtract, divide, and you get 11.6.
: 여기서 반올림하면 큰일 나요. 열두 번째 친구가 타는 순간 뗏목은 물속으로 들어가요. 그래서 11 명이에요. // Do not round up. The moment a twelfth friend steps on, the raft goes under. So the answer is 11.
: 물론 진짜 캠프에서는 11 명도 태우면 안 돼요. 물결이 치고 사람이 움직이면 뒤집히니까, 여유를 넉넉히 두고 구명조끼를 꼭 입어요. // Of course, a real camp should never load 11. Waves and moving people can flip it, so leave plenty of margin and always wear life jackets.
: 정리할게요. 뜨는 물체의 한계는 다 잠겼을 때 밀어낸 물의 무게예요. 거기서 물체 자신의 무게부터 빼세요. // To sum up, the limit is the weight of the water pushed aside when it is fully under. Subtract the object's own weight first.
# 자동차를 들어 올리는 작은 힘 // A small force that lifts a car
k 4
~press 20 cm² ; 1000 cm² ; [힘 ?~force ?] ; 12 000 N
S 정비소에서는 유압 장치로 자동차를 들어 올려요. 작은 피스톤의 넓이는 20 cm², 큰 피스톤은 1000 cm²이고 둘 사이는 기름으로 가득 차 있어요. 자동차의 무게는 12 000 N이에요. // A garage uses a hydraulic lift to raise cars. The small piston has an area of 20 cm² and the large one 1000 cm², with oil filling the space between them. The car weighs 12 000 N.
? 자동차를 떠받치려면 작은 피스톤을 몇 N으로 눌러야 할까요? // How hard must the small piston be pushed to hold up the car?
- 큰 피스톤에 필요한 압력을 구한다 // Find the pressure needed under the large piston
- 갇힌 유체에서는 압력이 어디나 똑같이 전해진다는 것을 쓴다 // Use the fact that pressure passes equally through an enclosed fluid
- 작은 피스톤의 넓이를 곱해 힘을 구한다 // Multiply by the area of the small piston to find the force
> {12 000 N|1000 cm²} = 12 N/cm² :: 압력은 1 cm²마다 누르는 힘이에요. // Pressure is the force on each square centimetre.
> 작은 쪽의 압력도 12 N/cm² || the small side also has 12 N/cm² :: 파스칼의 원리예요. 갇힌 기름은 눌린 압력을 모든 방향으로 똑같이 전해요. // This is Pascal's principle. Enclosed oil passes pressure on equally in every direction.
> 12 × 20 = 240 N :: 좁은 피스톤에서는 같은 압력이 작은 힘으로 만들어져요. // On a small piston, a small force makes the same pressure.
^ 넓이가 1000 ÷ 20 = 50배이니 힘도 50배여야 해요. 240 × 50 = 12 000, 맞아요. // The area is 1000 ÷ 20 = 50 times larger, so the force should be too. 240 × 50 = 12 000, so it checks.
? 자동차를 1 cm 올리려면 작은 피스톤을 몇 cm 밀어야 할까요? // How far must the small piston move to raise the car by 1 cm?
> 큰 쪽에 들어갈 기름: 1000 × 1 = 1000 cm³ || oil needed on the large side: 1000 × 1 = 1000 cm³ :: 큰 피스톤 아래에 생기는 빈 곳을 기름이 채워야 해요. // Oil must fill the new space under the large piston.
> 1000 ÷ 20 = 50 cm :: 그 기름은 모두 작은 쪽에서 와요. 힘이 50분의 1인 대신 거리는 50배예요. // All that oil comes from the small side. The force is 50 times smaller, but the distance is 50 times greater.
? 자동차의 브레이크도 유압으로 움직여요. 관 속에 공기 방울이 들어가면 왜 위험할까요? // Car brakes are hydraulic too. Why is it dangerous if air bubbles get into the brake line?
> 기체: 입자 사이가 멀어 눌려 줄어듦 || gas: particles far apart, so it is compressed :: 액체는 거의 줄지 않지만 공기는 쉽게 줄어요. // Liquids are hardly compressed at all, but air is squeezed easily.
> 밟은 거리 → 공기를 누르는 데 쓰임 → 브레이크가 약함 || pedal motion → used up squeezing air → weak brakes :: 압력이 바퀴까지 제대로 전해지지 않아 차가 늦게 멈춰요. // The pressure does not reach the wheels properly, so the car takes longer to stop.
! 유압 장치가 힘을 공짜로 늘려 준다고 하기 → 힘이 커진 만큼 작은 쪽을 훨씬 길게 밀어야 해요 // A hydraulic lift gives extra force for free → You must push the small side much farther in exchange
* 압력은 같고 넓이가 다르다. 그래서 힘이 달라져요. // Same pressure, different areas. That is why the forces differ.
---
: 정비사가 손잡이를 몇 번 누르자 자동차가 스르르 올라가요. 자동차는 사람 스무 명보다 무거운데, 정비사가 그렇게 힘이 셀까요? // A mechanic pumps a handle a few times and a car glides upward. The car weighs more than a crowd of people. Is the mechanic that strong?
$ 압력 = 힘 ÷ 넓이 || pressure = force ÷ area :: 비밀은 압력이에요. 압력은 같은 넓이마다 얼마나 세게 누르는가예요. 뾰족한 연필심이 아픈 것도 넓이가 작아서죠. // The secret is pressure, which is how hard you push on each bit of area. A sharp pencil hurts because its tip has so little area.
$ 12 000 ÷ 1000 = 12 N/cm² :: 자동차를 넓은 피스톤 위에 올리면, 1 제곱센티미터는 12 뉴턴만 견디면 돼요. // Put the car on a wide piston, and each square centimetre carries only 12 newtons.
? 이 압력이 기름을 타고 작은 피스톤까지 가면 얼마가 될까요? // When this pressure travels through the oil to the small piston, what does it become?
$ 12 × 20 = 240 N :: 그대로 12 예요. 갇힌 액체는 압력을 똑같이 전하거든요. 작은 피스톤은 넓이가 20뿐이니 240 뉴턴이면 충분해요. // Still 12. An enclosed liquid passes pressure on unchanged. The small piston has an area of only 20, so 240 newtons is enough.
$ 1 cm 올리려면 50 cm || to rise 1 cm, push 50 cm :: 그런데 공짜는 없어요. 자동차를 1 센티미터 올리려면 작은 쪽을 50 센티미터나 밀어야 해요. 힘을 아낀 만큼 거리를 내는 거예요. // But nothing is free. To raise the car by 1 centimetre, you push the small side 50 centimetres. You save force and pay with distance.
: 공기 대신 기름을 쓰는 까닭도 있어요. 공기는 스펀지처럼 줄어들지만 액체는 거의 줄지 않아서, 누른 만큼 바로 전해져요. // There is a reason for oil and not air. Air squeezes like a sponge, but liquid hardly shrinks, so your push goes straight through.
: 정리할게요. 압력은 어디나 같고 넓이만 달라요. 넓은 쪽에서는 큰 힘이 나오고, 대신 조금만 움직여요. // To sum up, the pressure is the same everywhere and only the area differs. The wide side gives a large force but moves only a little.
# 이 왕관은 진짜 금일까 // Is this crown real gold?
k 2
~tab # | [밀도~Density] ; [금~Gold] | 19.3 g/cm³ ; [은~Silver] | 10.5 g/cm³ ; [왕관~Crown] | 491 g, 30 cm³
S 박물관에 금관이 새로 들어왔어요. 금만으로 만들었다고 하지만 의심스러워요. 왕관을 자르거나 녹이지 않고 알아내야 해요. 질량은 491 g이고, 물에 담갔더니 물이 30 cm³ 올라갔어요. // A museum receives a crown said to be pure gold, but the staff have doubts. They must find out without cutting or melting it. Its mass is 491 g, and when it was placed in water, the level rose by 30 cm³.
? 왕관의 밀도를 구하고, 순금인지 판단해 보세요. // Find the density of the crown and decide whether it is pure gold.
- 물이 올라간 부피가 왕관의 부피임을 쓴다 // The rise in the water is the volume of the crown
- 질량을 부피로 나눈다 // Divide mass by volume
- 금의 밀도와 견준다 // Compare with the density of gold
> 부피 = 30 cm³ || volume = 30 cm³ :: 왕관이 자리를 차지한 만큼 물이 올라가요. 모양이 복잡해도 부피를 알 수 있어요. // The water rises by as much space as the crown takes up, however complicated its shape.
> {491 g|30 cm³} ≈ 16.4 g/cm³ :: 밀도는 1 cm³마다의 질량이에요. // Density is the mass of each cubic centimetre.
> 16.4 < 19.3 → 순금이 아님 || 16.4 < 19.3 → not pure gold :: 밀도는 물질마다 정해진 성질이라 크기나 모양이 달라도 변하지 않아요. // Density is a property of the material and does not depend on size or shape.
^ 순금 30 cm³라면 19.3 × 30 = 579 g이어야 해요. 왕관은 491 g뿐이니 다른 것이 섞였어요. // Pure gold of 30 cm³ would be 19.3 × 30 = 579 g. The crown is only 491 g, so something else is mixed in.
? 순금으로 만든 491 g짜리 왕관이라면 물이 몇 cm³ 올라갈까요? // How far would the water rise, in cm³, for a pure gold crown of 491 g?
> 491 ÷ 19.3 ≈ 25.4 cm³ :: 부피는 질량을 밀도로 나눠요. // Volume is mass divided by density.
> 25.4 < 30 :: 가짜는 질량이 같아도 자리를 더 많이 차지해요. // With the same mass, the fake takes up more space.
? 왕관에 은이 섞였다면, 30 cm³ 가운데 은은 몇 cm³일까요? // If silver was mixed in, how many of the 30 cm³ are silver?
> 579 − 491 = 88 g :: 순금일 때보다 모자란 질량이에요. // This is how much mass is missing compared with pure gold.
> 19.3 − 10.5 = 8.8 g :: 금 1 cm³를 은으로 바꿀 때마다 8.8 g씩 가벼워져요. // Each cubic centimetre of gold replaced by silver loses 8.8 g.
> 88 ÷ 8.8 = 10 cm³ :: 은이 10 cm³, 금이 20 cm³예요. 확인하면 20 × 19.3 + 10 × 10.5 = 491로 맞아요. // There are 10 cm³ of silver and 20 cm³ of gold. Check: 20 × 19.3 + 10 × 10.5 = 491.
! 왕관이 무거우니 금이라고 하기 → 질량만으로는 알 수 없고, 부피로 나눈 밀도를 견줘야 해요 // It is heavy, so it must be gold → Mass alone tells nothing. Divide by volume and compare densities
* 물질을 가려낼 때는 무게가 아니라 밀도를 보세요. // To identify a material, look at its density, not its weight.
---
: 옛날 그리스에 아르키메데스라는 사람이 있었어요. 임금님이 왕관이 진짜 금인지 알아내라고 했는데, 왕관에 흠집을 내면 안 된대요. 여러분이라면 어떻게 할까요? // Long ago in Greek Sicily, a king asked Archimedes to find out whether his crown was real gold, without scratching it. What would you do?
$ 밀도 = 질량 ÷ 부피 || density = mass ÷ volume :: 열쇠는 밀도예요. 같은 크기로 잘랐을 때 얼마나 무거운가죠. 금은 아주 빽빽해서 19.3 이에요. // The key is density, how heavy each equal piece is. Gold is very dense, at 19.3.
? 질량은 저울로 재면 되는데, 저 울퉁불퉁한 왕관의 부피는 어떻게 잴까요? // A scale gives the mass. But how do you find the volume of something so bumpy?
$ 올라간 물 = 30 cm³ || rise in water = 30 cm³ :: 물에 담그면 돼요. 욕조에 들어가면 물이 올라오죠? 올라온 물이 바로 왕관의 부피예요. // Put it in water. When you get into a bath the water rises. That rise is exactly the volume of the crown.
$ 491 ÷ 30 ≈ 16.4 < 19.3 :: 이제 나눠요. 16.4, 금의 19.3 보다 작아요. 무언가 더 가벼운 금속이 섞였다는 뜻이에요. // Now divide. It comes to 16.4, less than gold's 19.3. Some lighter metal has been mixed in.
: 왕관을 손에 들면 꽤 묵직해서 금 같아요. 하지만 무거운 느낌은 믿으면 안 돼요. 커다란 은 덩어리도 무거우니까요. // In your hand the crown feels heavy, just like gold. But do not trust that feeling. A big lump of silver is heavy too.
: 밀도는 왕관이 크든 작든, 모양이 어떻든 바뀌지 않아요. 물질의 지문 같은 것이라서 이렇게 정체를 밝혀 줘요. // Density does not change with size or shape. It works like a fingerprint for materials, and that is how it reveals the truth.
: 정리할게요. 무엇으로 만들었는지 궁금하면 질량과 부피를 재서 나누세요. 답은 무게가 아니라 밀도에 있어요. // To sum up, to find out what something is made of, measure mass and volume and divide. The answer is in the density, not the weight.
@g8-d
# 냉장고를 트럭에 싣는 날 // Loading a fridge onto a truck
k 3,2,4
~slope 800 N ; [빗면 4 m~ramp 4 m] ; 1 m ; 250 N
S 이삿날이에요. 무게가 800 N인 냉장고를 높이 1 m인 트럭 짐칸에 실어야 해요. 길이 4 m인 빗면을 놓고 밀었더니 실제로는 250 N이 들었어요. // It is moving day. A fridge weighing 800 N must go into a truck whose floor is 1 m high. With a 4 m ramp, the push actually needed is 250 N.
? 빗면 덕분에 힘은 몇 분의 1이 됐나요? 빗면의 효율은 몇 퍼센트일까요? // How many times smaller is the force with the ramp? What is the ramp's efficiency?
- 물체의 무게를 실제 힘으로 나누어 역학적 이득을 구한다 // Divide the load by the actual force to find the mechanical advantage
- 꼭 필요한 일과 실제로 한 일을 저마다 구한다 // Find the useful work and the work actually done
- 꼭 필요한 일을 실제로 한 일로 나눈다 // Divide useful work by the work done
> 역학적 이득 = {800|250} = 3.2 || mechanical advantage = {800|250} = 3.2 :: 빗면이 없으면 800 N으로 들어야 하는데 3.2분의 1의 힘으로 됐어요. // Without the ramp you would need 800 N. The force is 3.2 times smaller.
> 꼭 필요한 일 = 800 × 1 = 800 J || useful work = 800 × 1 = 800 J :: 일은 힘에 힘의 방향으로 간 거리를 곱해요. 올린 높이는 1 m예요. // Work is force times the distance moved in the direction of the force. The fridge rises 1 m.
> 실제로 한 일 = 250 × 4 = 1000 J || work done = 250 × 4 = 1000 J :: 밀면서 간 거리는 빗면의 길이인 4 m예요. // You push along the whole 4 m of the ramp.
> {800|1000} = 0.80 = 80% :: 나머지 200 J은 마찰 때문에 열로 바뀌었어요. // The other 200 J turned into heat because of friction.
^ 효율은 100퍼센트를 넘을 수 없어요. 마찰이 없다면 힘은 800 ÷ 4 = 200 N인데, 실제는 250 N으로 더 크니 앞뒤가 맞아요. // Efficiency can never be more than 100 percent. Without friction the force would be 800 ÷ 4 = 200 N, and the real 250 N is larger, which makes sense.
? 길이 2 m인 빗면에서는 실제로 460 N이 들었어요. 역학적 이득과 효율을 구해 4 m 빗면과 견주어 보세요. // A 2 m ramp needs an actual force of 460 N. Find its mechanical advantage and efficiency, and compare it with the 4 m ramp.
> 800 ÷ 460 ≈ 1.7 :: 짧고 가파르니 힘을 덜 아껴 줘요. // It is short and steep, so it saves less force.
> 800 ÷ (460 × 2) = 800 ÷ 920 ≈ 87% :: 마찰을 받는 거리가 짧아 효율은 오히려 높아요. 힘이 적게 드는 기계가 늘 효율도 높은 것은 아니에요. // Friction acts over a shorter distance, so the efficiency is higher. The machine that needs less force is not always more efficient.
? 혼자서 낼 수 있는 힘이 160 N뿐이라면, 마찰이 없다고 할 때 빗면은 적어도 몇 m여야 할까요? 실제로는 왜 더 길어야 할까요? // If you can push with only 160 N, how long must the ramp be if there is no friction? Why must a real one be longer?
> 800 ÷ 160 = 5 m :: 마찰이 없으면 한 일이 800 J로 같으니 160 × 길이 = 800이에요. // Without friction the work is still 800 J, so 160 × length = 800.
> 마찰 → 필요한 힘 ↑ → 더 완만하게 || friction → more force → a gentler slope :: 마찰을 이기는 힘이 더 드니 빗면을 더 길게 해야 해요. 바퀴 달린 손수레를 쓰면 마찰을 줄일 수 있어요. // Extra force is needed against friction, so the ramp must be longer. A cart with wheels would reduce friction.
! 빗면을 쓰면 일이 줄어든다고 하기 → 힘은 줄지만 거리가 늘어, 마찰까지 더하면 일은 오히려 조금 늘어요 // A ramp reduces the work → It reduces the force but increases the distance, and with friction the work is a bit greater
* 기계는 일을 줄이는 것이 아니라 힘과 거리를 맞바꿔 줘요. // A machine does not reduce work. It trades force for distance.
---
: 이삿날, 여러분 앞에 냉장고가 서 있어요. 번쩍 들어 트럭에 올릴 수 있을까요? 허리를 다치기 전에 널빤지 하나를 가져와 봐요. // It is moving day and a fridge stands before you. Can you lift it into the truck? Before you hurt your back, go and get a plank.
$ 800 N → 250 N :: 그냥 들면 800 뉴턴인데 빗면에서 밀면 250 뉴턴이에요. 세 배 넘게 편해졌어요. // Lifting takes 800 newtons, but pushing up the ramp takes 250. That is more than three times easier.
? 그럼 빗면이 우리 대신 일을 해 준 걸까요? // So did the ramp do some of the work for us?
$ 800 × 1 = 800 J   250 × 4 = 1000 J :: 셈해 볼게요. 들면 800 줄, 빗면으로 밀면 1000 줄이에요. 오히려 일은 더 많이 했어요. // Let's check. Lifting takes 800 joules, while pushing up the ramp takes 1000. You actually did more work.
: 산에 오를 때와 같아요. 가파른 지름길은 짧지만 힘들고, 구불구불한 길은 편하지만 멀죠. 오른 높이는 똑같아요. // It is like hiking a mountain. The steep path is short but hard. The winding path is easy but long. You reach the same height.
$ 800 ÷ 1000 = 80% :: 더 들어간 200 줄은 어디로 갔을까요? 바닥과 비벼지면서 열이 됐어요. 그래서 이 빗면의 효율은 80 퍼센트예요. // Where did the extra 200 joules go? Rubbing against the ramp turned them into heat. So the efficiency is 80 percent.
: 바퀴를 달거나 바닥을 매끈하게 하면 효율이 올라가요. 그래도 100 퍼센트를 넘는 기계는 세상에 없어요. // Wheels or a smoother surface raise the efficiency. But no machine in the world goes above 100 percent.
: 정리할게요. 기계는 일을 줄여 주지 않아요. 힘을 줄이는 대신 거리를 늘려서, 우리가 할 수 있는 일로 바꿔 줘요. // To sum up, machines do not reduce work. They cut the force and stretch the distance, turning it into work we can manage.
# 바위를 움직이는 쇠막대 // Moving a boulder with a bar
k 3,2
~lev 1200 N ; 0.2 m ; 1.2 m ; [힘 ?~force ?]
S 텃밭 한가운데에 무게 1200 N인 바위가 있어요. 쇠막대를 바위 밑에 넣고 작은 돌을 받침점으로 놓았어요. 바위에서 받침점까지는 0.2 m, 받침점에서 손까지는 1.2 m예요. // A boulder weighing 1200 N sits in the middle of a garden. You slide a steel bar under it and use a small stone as the fulcrum. The boulder is 0.2 m from the fulcrum, and your hands are 1.2 m from it on the other side.
? 막대의 무게와 마찰을 무시하면, 손으로 몇 N을 눌러야 바위가 들릴까요? // Ignoring friction and the weight of the bar, how hard must you push to lift the boulder?
- 받침점에서 손까지가 바위까지의 몇 배인지 구한다 // Find how many times farther your hands are from the fulcrum than the boulder is
- 그 배수가 역학적 이득이다 // That number is the mechanical advantage
- 바위의 무게를 나눈다 // Divide the weight of the boulder by it
> {1.2|0.2} = 6 :: 손 쪽 팔이 6배 길어요. // The arm on your side is 6 times longer.
> 1200 ÷ 6 = 200 N :: 손이 6배 먼 거리를 움직이는 대신 힘은 6분의 1만 들어요. // Your hands move 6 times as far, so you need only one sixth of the force.
^ 양쪽의 힘 × 거리를 견줘요. 1200 × 0.2 = 240, 200 × 1.2 = 240, 같아요. // Compare force × distance on both sides. 1200 × 0.2 = 240 and 200 × 1.2 = 240, so they match.
? 동생은 150 N까지만 누를 수 있어요. 바위 쪽 거리가 그대로라면 손은 받침점에서 몇 m 떨어져야 할까요? // Your sister can push with only 150 N. If the boulder's distance stays the same, how far from the fulcrum must her hands be?
> 1200 ÷ 150 = 8 :: 역학적 이득이 8이 되어야 해요. // The mechanical advantage must be 8.
> 0.2 × 8 = 1.6 m :: 더 긴 막대를 쓰면 작은 힘으로도 돼요. 막대가 1.2 m뿐이라면 받침돌을 바위 쪽으로 더 가까이 옮겨도 좋아요. // A longer bar lets a smaller force do it. With only 1.2 m on her side, she could move the fulcrum closer to the boulder.
? 낚싯대나 젓가락은 손이 받침점에 가까워서 힘이 오히려 더 들어요. 역학적 이득이 1보다 작은데 왜 이런 도구를 쓸까요? // With a fishing rod or chopsticks, your hand is close to the fulcrum, so you need more force, not less. Why use a tool whose mechanical advantage is less than 1?
> 힘은 손해, 거리와 빠르기는 이득 || lose force, gain distance and speed :: 손을 조금만 움직여도 끝은 많이, 빨리 움직여요. // A small motion of your hand makes the tip move far and fast.
> 물고기나 콩은 가벼움 → 힘보다 움직임이 중요 || a fish or a bean is light → motion matters more than force :: 도구를 고를 때는 힘이 필요한지 움직임이 필요한지부터 물어요. // When choosing a tool, first ask whether you need force or motion.
! 긴 막대가 힘을 새로 만들어 낸다고 하기 → 손이 더 멀리 움직이는 대신 힘이 줄어요. 한 일은 줄지 않아요 // A longer bar creates extra force from nothing → Your hands move farther in exchange for less force. The work is not reduced
* 받침점에서 손이 멀수록 힘은 덜 들고, 더 많이 움직여야 해요. // The farther your hands are from the fulcrum, the less force you need and the farther you must move.
---
: 아르키메데스는 충분히 긴 지렛대와 받침점만 있으면 지구도 움직이겠다고 했대요. 허풍 같지만, 텃밭의 바위쯤은 우리도 정말 움직일 수 있어요. // Archimedes is said to have boasted that with a long enough lever he could move the Earth. We can at least move a boulder in the garden.
$ 바위 0.2 m ▲ 손 1.2 m || boulder 0.2 m ▲ hands 1.2 m :: 받침점을 바위 바로 옆에 두었어요. 바위 쪽은 짧고, 손 쪽은 길죠. // We put the fulcrum right beside the boulder. The boulder's side is short, and ours is long.
$ 1.2 ÷ 0.2 = 6 :: 길이를 나누면 여섯 배. 그러면 힘은 6 분의 1이면 돼요. // Divide the lengths and you get six. So we need only one sixth of the force.
$ 1200 ÷ 6 = 200 N :: 1200 뉴턴짜리 바위가 200 뉴턴으로 들려요. 쌀 한 포대를 드는 정도예요. // A boulder of 1200 newtons lifts with just 200, about like lifting a big sack of rice.
? 이상하지 않나요? 나머지 1000 뉴턴은 어디로 간 걸까요? // Isn't that strange? What happened to the other 1000 newtons?
: 대신 손이 많이 움직였어요. 바위가 5 센티미터 올라가는 동안 손은 30 센티미터를 내려가요. 힘을 아끼고 거리를 냈죠. // Your hands moved farther instead. While the boulder rises 5 centimetres, your hands go down 30. You saved force and paid with distance.
: 반대로 쓰는 지레도 있어요. 낚싯대는 힘은 더 들지만 끝이 휙 하고 빠르게 움직이죠. 가벼운 물고기에는 그게 더 좋아요. // Some levers work the other way. A fishing rod costs you force but its tip moves fast, and for a light fish that is better.
: 정리할게요. 받침점에서 손이 멀수록 힘은 덜 들고 많이 움직여요. 힘이 필요한지 움직임이 필요한지 먼저 물어보세요. // To sum up, the farther your hands are from the fulcrum, the less force and the more motion. Ask first which one you need.
# 급식 줄을 줄이는 방법 // Shortening the lunch line
k 1,4
~flow [주문 20초~order 20 s] > [조리 40초~cook 40 s] > [계산 15초~pay 15 s]
S 학교 매점에서 따뜻한 샌드위치를 팔아요. 학생 한 명마다 주문 20초, 조리 40초, 계산 15초가 걸리고, 단계마다 일하는 사람이 한 명씩 있어요. 점심시간은 45분인데 줄이 늘 길어요. // The school snack bar sells hot sandwiches. Each student takes 20 s to order, 40 s to cook for and 15 s to pay, with one worker at each step. Lunch lasts 45 minutes, and the line is always long.
? 이 시스템은 점심시간에 학생을 몇 명쯤 받을 수 있을까요? 어느 단계가 줄을 만들까요? // About how many students can this system serve during lunch? Which step causes the line?
- 시스템을 단계로 나누고 가장 느린 곳을 찾는다 // Split the system into steps and find the slowest
- 가장 느린 단계가 전체의 빠르기를 정한다 // The slowest step sets the pace for the whole
- 점심시간을 그 시간으로 나눈다 // Divide the lunch time by that step's time
> 가장 느린 단계: 조리 40초 || slowest step: cooking, 40 s :: 주문을 아무리 빨리 받아도 샌드위치는 40초에 하나씩만 나와요. // However fast orders come in, only one sandwich is ready every 40 s.
> 45 × 60 = 2700초 || 45 × 60 = 2700 s :: 단위를 초로 맞춰요. // Change minutes to seconds.
> 2700 ÷ 40 ≈ 67명 || 2700 ÷ 40 ≈ 67 students :: 가장 느린 단계를 지나는 수가 전체에서 나오는 수예요. // The number that gets through the slowest step is the number the system can serve.
^ 1분에 1.5명꼴이니 45분이면 약 67명이에요. 계산대는 15초면 되니 절반 넘는 시간을 쉬고 있어요. // That is 1.5 students a minute, or about 67 in 45 minutes. The cashier needs only 15 s, so is idle more than half the time.
? 조리하는 사람을 한 명 더 두면 몇 명까지 받을 수 있을까요? 그 돈으로 계산대를 하나 더 두는 것은 어떨까요? // How many can be served if a second cook is added? What if the money goes to a second cashier instead?
> 조리: 40 ÷ 2 = 20초마다 하나 || cooking: one every 40 ÷ 2 = 20 s :: 이제 주문과 조리가 똑같이 20초예요. // Now ordering and cooking both take 20 s.
> 2700 ÷ 20 = 135명 || 2700 ÷ 20 = 135 students :: 거의 두 배가 돼요. // That is about twice as many.
> 계산대 추가 → 여전히 67명 || second cashier → still 67 :: 느린 단계가 그대로면 다른 곳을 고쳐도 소용이 없어요. // If the slowest step stays the same, improving another step does nothing.
? 샌드위치를 미리 만들어 데워 두면 훨씬 빨라져요. 하지만 좋은 시스템인지는 빠르기만으로 정할 수 없어요. 더 살펴볼 것을 세 가지 말해 보세요. // Making sandwiches in advance and keeping them warm is much faster. But speed alone does not make a system good. Name three other things to consider.
> 안전: 알맞은 온도로 보관하나 || safety: is food kept at a safe temperature? :: 따뜻한 음식을 오래 두면 세균이 늘 수 있어요. // Bacteria can grow if warm food sits too long.
> 쓰레기: 남은 샌드위치는 || waste: what about leftovers? :: 미리 너무 많이 만들면 버리게 돼요. // Making too many means throwing some away.
> 사람: 알레르기, 일하는 사람, 값 || people: allergies, workers, price :: 시스템은 그것을 쓰고 일하는 사람에게도 좋아야 해요. // A system should also work for the people who use it and run it.
! 모든 단계를 조금씩 빠르게 하면 된다고 하기 → 가장 느린 단계를 찾아 먼저 고쳐야 전체가 빨라져요 // Speed up every step a little → Find the slowest step and fix it first, or the whole will not get faster
* 시스템의 빠르기는 가장 느린 단계가 정해요. // The slowest step sets the pace of a system.
---
: 점심시간 종이 울리자마자 뛰어갔는데 벌써 줄이 길어요. 앞을 보니 계산하는 사람은 심심해 보여요. 도대체 어디서 막힌 걸까요? // The lunch bell rings and you run, but the line is already long. Up front, the cashier looks bored. So where is it stuck?
$ 주문 20 → 조리 40 → 계산 15 (초) || order 20 → cook 40 → pay 15 (seconds) :: 매점도 시스템이에요. 배고픈 학생이 들어가고 샌드위치를 든 학생이 나오죠. 그 사이에 세 단계가 있어요. // A snack bar is a system. Hungry students go in, and students with sandwiches come out. There are three steps between.
? 셋 가운데 어느 단계가 전체의 빠르기를 정할까요? // Which of the three sets the pace for everything?
$ 40초에 한 명 || one student every 40 s :: 가장 느린 조리예요. 병을 거꾸로 들어도 물은 좁은 목만큼만 나오잖아요. 그래서 이런 곳을 병목이라고 불러요. // Cooking, the slowest. Turn a bottle upside down, and water leaves only as fast as the narrow neck allows. That is why we call it a bottleneck.
$ 2700 ÷ 40 ≈ 67 :: 45 분은 2700 초. 40 으로 나누면 67 명쯤이에요. 줄에 100 명이 서 있다면 서른 명 넘게 못 먹는 거죠. // 45 minutes is 2700 seconds. Divide by 40 and you get about 67. If 100 are waiting, more than thirty will go hungry.
: 계산대를 하나 더 두면 좋아 보이지만 아무것도 안 바뀌어요. 조리하는 사람을 한 명 더 두면 거의 두 배가 되죠. // Another cashier sounds helpful but changes nothing. Another cook nearly doubles the number.
: 하지만 빠른 것만이 좋은 시스템은 아니에요. 음식이 안전한지, 버리는 것은 없는지, 일하는 사람이 힘들지 않은지도 함께 봐야 해요. // But fast is not the same as good. We must also ask whether the food is safe, how much is wasted, and how the workers are doing.
: 정리할게요. 시스템을 고치고 싶으면 단계를 나누고, 가장 느린 곳을 찾아 거기부터 고치세요. // To sum up, to improve a system, split it into steps, find the slowest one, and start there.
@g8-e
# 똑똑 떨어지는 수도꼭지 // The dripping tap
k 1,4
~flow 🚰 [1초에 1방울~1 drop per second] > 💧 [한 방울 0.25 mL~0.25 mL per drop] > 📅 [하루 ? L~? L a day]
S 세면대의 수도꼭지에서 물이 1초에 한 방울씩 떨어져요. 한 방울은 약 0.25 mL예요. 지구에는 물이 많지만 우리가 쉽게 쓸 수 있는 민물은 아주 적고, 깨끗하게 만드는 데에도 에너지가 들어요. // A bathroom tap leaks one drop per second. A drop is about 0.25 mL. Earth has plenty of water, but very little is fresh water we can easily use, and cleaning it takes energy.
? 하루 동안, 그리고 한 해 동안 새는 물은 몇 L일까요? // How many litres leak in a day, and in a year?
- 하루가 몇 초인지 구한다 // Find the number of seconds in a day
- 방울의 수에 한 방울의 부피를 곱한다 // Multiply the number of drops by the volume of one drop
- 365를 곱해 한 해의 양을 구한다 // Multiply by 365 for the year
> 24 × 60 × 60 = 86 400초 || 24 × 60 × 60 = 86 400 s :: 1초에 한 방울이니 하루에 86 400방울이에요. // One drop per second means 86 400 drops a day.
> 86 400 × 0.25 = 21 600 mL = 21.6 L :: 1000 mL가 1 L예요. // There are 1000 mL in 1 L.
> 21.6 × 365 ≈ 7900 L :: 욕조를 한 번에 150 L쯤 채운다면 50번 넘게 채울 양이에요. // If a bath holds about 150 L, that fills it more than 50 times.
^ 4방울이 1 mL이니 1분에 15 mL, 1시간에 900 mL예요. 24를 곱하면 21.6 L로 같아요. // Four drops make 1 mL, so it is 15 mL a minute and 900 mL an hour. Times 24, that is 21.6 L again.
? 변기는 소리 없이 1분에 0.2 L씩 새기도 해요. 하루에 몇 L일까요? 수도꼭지의 몇 배일까요? // A toilet can leak silently at 0.2 L per minute. How many litres is that in a day? How many times as much as the tap?
> 0.2 × 60 × 24 = 288 L :: 하루는 1440분이에요. // There are 1440 minutes in a day.
> 288 ÷ 21.6 ≈ 13배 || 288 ÷ 21.6 ≈ 13 times :: 들리지 않는 곳이 더 많이 샐 수 있어요. 물통에 식용 색소를 넣고 기다려서 변기 안에 색이 비치면 새는 거예요. // The leak you cannot hear may be the bigger one. Put food colouring in the tank and wait. If colour shows up in the bowl, it leaks.
? “어차피 바다로 갔다가 비가 되어 돌아오니 물을 아낄 필요가 없다”는 말에 과학적으로 답해 보세요. // Give a scientific reply to this claim: “Water goes to the sea and comes back as rain, so there is no need to save it.”
> 물의 양은 그대로, 쓸 수 있는 곳과 때가 문제 || the amount stays the same, but where and when it is available matters :: 지하수나 호수에서 꺼내는 빠르기가 채워지는 빠르기보다 빠르면 그 지역의 물은 줄어요. // If we take water from the ground or a lake faster than it refills, that area's supply shrinks.
> 정수·펌프·데우기 → 에너지 || treating, pumping, heating → energy :: 물을 아끼면 이 에너지와 온실 기체도 줄어요. // Saving water also saves this energy and the greenhouse gases it causes.
! 한 방울씩이니 버려지는 물이 얼마 안 된다고 하기 → 작은 양도 쉬지 않고 이어지면 하루에 20 L가 넘어요 // It is only a drop, so little is wasted → A tiny leak that never stops adds up to over 20 L a day
* 작은 양 × 긴 시간 = 큰 양. 새는 곳부터 고치세요. // A small amount × a long time = a large amount. Fix leaks first.
---
: 조용한 밤, 욕실에서 똑, 똑, 똑 소리가 나요. 겨우 한 방울인데 굳이 일어나서 고쳐야 할까요? 셈해 보고 정하죠. // On a quiet night you hear a drip, drip, drip from the bathroom. It is only a drop. Is it worth fixing? Let's calculate and decide.
$ 하루 = 86 400초 || one day = 86 400 s :: 1 초에 한 방울이니 하루에 86400 방울이에요. 물방울은 밤에도 쉬지 않아요. // One drop each second makes 86400 drops a day. The drip never sleeps.
$ 86 400 × 0.25 mL = 21.6 L :: 네 방울이 모여야 겨우 1 밀리리터인데, 하루면 21 리터가 넘어요. 커다란 생수병 열 개쯤이에요. // Four drops make just one millilitre, yet in a day it is over 21 litres, about ten big bottles.
? 그럼 한 해가 지나면 욕조를 몇 번이나 채울 수 있을까요? // So in a year, how many bathtubs could it fill?
$ 21.6 × 365 ≈ 7900 L :: 약 7900 리터, 욕조 쉰 번이 넘어요. 고무 고리 하나만 갈면 막을 수 있는 물이에요. // About 7900 litres, more than fifty bathtubs, and a small rubber washer could stop it.
: 물은 돌고 도니까 괜찮다고 생각할 수도 있어요. 지구 전체의 물은 그대로 맞아요. 하지만 깨끗한 민물은 아주 조금뿐이고, 다시 채워지는 데 시간이 걸려요. // You may think it is fine, since water cycles. The total does stay the same. But clean fresh water is only a tiny part, and it takes time to refill.
: 게다가 이 물은 정수장에서 깨끗하게 만들고 펌프로 보낸 물이에요. 새는 물과 함께 에너지도 새고 있어요. // And this water was cleaned at a plant and pumped to your home. Energy is leaking away with it.
: 정리할게요. 작은 양도 긴 시간을 곱하면 커져요. 물을 아끼는 첫걸음은 새는 곳을 찾는 거예요. // To sum up, a small amount times a long time becomes large. The first step in saving water is finding the leaks.
# 강물을 더럽힌 곳 찾기 // Tracing pollution in a river
k 2,4
~tab [잰 곳~Site] | [질산염~Nitrate] ; [가: 숲을 나온 곳~A: below forest] | 1 mg/L ; [나: 농장을 지난 곳~B: below farms] | 7 mg/L ; [다: 습지를 지난 곳~C: below wetland] | 4 mg/L ; [라: 마을을 지난 곳~D: below town] | 5 mg/L
S 작은 강이 숲, 농장, 습지, 마을을 차례로 지나 호수로 흘러요. 호수에 조류가 너무 많아져서 학생들이 강을 따라 질산염을 쟀어요. 질산염은 비료와 하수에 많은 양분으로, 많아지면 조류가 크게 늘 수 있어요. (숫자는 예로 든 값이에요.) // A small river flows past a forest, farms, a wetland and a town, and into a lake. The lake has too much algae, so students measured nitrate along the river. Nitrate is a nutrient found in fertilizer and sewage, and too much of it can make algae grow. (The numbers are made up for this example.)
? 질산염이 가장 많이 들어온 곳은 어디일까요? 습지는 어떤 일을 했나요? // Where did the most nitrate enter the river? What did the wetland do?
- 강이 흐르는 차례대로 앞의 값과 견준다 // Compare each value with the one before it, in the direction of flow
- 가장 크게 늘어난 구간을 찾는다 // Find the stretch with the largest increase
- 줄어든 구간의 까닭을 생각한다 // Think about why one stretch shows a decrease
> 가 → 나: 7 − 1 = +6 mg/L || A → B: 7 − 1 = +6 mg/L :: 농장을 지나며 가장 크게 늘었어요. 비료가 빗물에 씻겨 들어왔을 수 있어요. // The largest rise is past the farms. Rain may have washed fertilizer into the river.
> 나 → 다: 4 − 7 = −3 mg/L || B → C: 4 − 7 = −3 mg/L :: 습지에서는 식물이 양분을 빨아들이고 흙 속의 세균도 질산염을 없애요. // In a wetland, plants take up nutrients and bacteria in the mud remove nitrate.
> 다 → 라: 5 − 4 = +1 mg/L || C → D: 5 − 4 = +1 mg/L :: 마을에서도 조금 들어왔지만 농장보다 훨씬 적어요. // The town adds some too, but much less than the farms.
^ 1 + 6 − 3 + 1 = 5로 마지막 값과 같아요. 가장 큰 값이 아니라 가장 크게 늘어난 곳을 찾는 것이 중요해요. // 1 + 6 − 3 + 1 = 5, the last value. The key is to look for the largest increase, not just the largest number.
? 마을에서 습지를 메워 주차장을 만들려고 해요. 습지에서 줄던 양이 줄지 않고 마을에서 늘어나는 양이 그대로라면, 라의 질산염은 얼마가 될까요? // The town plans to fill in the wetland for a parking lot. If the wetland no longer removes nitrate and the town adds the same amount, what will the value at D be?
> 7 + 1 = 8 mg/L :: 습지가 줄여 주던 3 mg/L이 그대로 내려가요. // The 3 mg/L that the wetland used to remove now flows downstream.
> 5 → 8: 60% 늘어남 || 5 → 8: up 60% :: 호수로 들어가는 양분이 크게 늘어 조류도 더 많아질 수 있어요. 빗물도 스며들지 못해요. // Much more nutrient reaches the lake, so algae could grow even more. Rain could no longer soak in there either.
? 이 자료만으로 농부가 잘못했다고 결론 내려도 될까요? 더 확인할 것과 함께할 해결 방법을 말해 보세요. // Is it fair to blame the farmers from these data alone? Say what else to check, and suggest a solution to work on together.
> 여러 날, 비 오기 전과 뒤에 다시 재기 || measure on several days, before and after rain :: 한 번 잰 값은 그날만의 일일 수 있어요. 농장 옆에 다른 물길이 들어오는지도 살펴요. // One set of values may show only that day. Also check for other streams or pipes joining near the farms.
> 강가에 풀과 나무 띠를 두기 || leave a strip of plants along the bank :: 뿌리가 흙과 양분을 붙잡아요. 비료를 알맞은 때에 알맞은 만큼만 주는 방법도 함께 써요. // Roots hold soil and nutrients. Using the right amount of fertilizer at the right time helps too.
! 값이 가장 높은 곳에 사는 사람이 모두 더럽혔다고 하기 → 물은 위에서 흘러오니, 바로 위의 값과 견주어 늘어난 만큼을 봐요 // Whoever is at the highest reading caused it all → Water comes from upstream, so compare with the reading just above and look at the increase
* 유역에서는 모두 이어져 있어요. 위에서 한 일이 아래에 나타나요. // In a watershed everything is connected. What happens upstream shows up downstream.
---
: 호수가 초록색으로 변했어요. 누가 그랬을까요? 오늘 우리는 물 탐정이에요. 강을 따라 걸으며 단서를 모아 봐요. // The lake has turned green. Who did it? Today we are water detectives. Let's walk along the river and collect clues.
$ 1 → 7 → 4 → 5 (mg/L) :: 숲을 나올 때 1, 농장을 지나 7, 습지를 지나 4, 마을을 지나 5 예요. 이 숫자들이 우리의 단서예요. // It is 1 leaving the forest, 7 after the farms, 4 after the wetland, and 5 after the town. These numbers are our clues.
? 마을의 값이 5 이니 마을이 5만큼 더럽힌 걸까요? // The town reads 5, so did the town add 5?
$ 다 → 라: +1 || C → D: +1 :: 아니에요. 마을에 들어올 때 벌써 4 였어요. 마을이 더한 것은 1 뿐이죠. 언제나 바로 위와 견주어야 해요. // No. The water was already at 4 when it arrived. The town added only 1. Always compare with the point just upstream.
$ 가 → 나: +6 || A → B: +6 :: 가장 크게 늘어난 곳은 농장이에요. 비가 오면 밭에 뿌린 비료가 씻겨 강으로 들어올 수 있어요. // The biggest jump is at the farms. Rain can wash fertilizer from the fields into the river.
$ 나 → 다: −3 || B → C: −3 :: 그런데 놀라운 곳이 있어요. 습지를 지나면 오히려 줄어요. 물풀과 세균이 양분을 붙잡아 주거든요. 습지는 강의 콩팥 같은 곳이에요. // But here is a surprise. The wetland lowers it. Water plants and bacteria catch the nutrients. A wetland works like the river's kidneys.
: 그렇다고 농부를 바로 탓하면 안 돼요. 하루만 잰 자료이고, 우리 모두 그 농장의 음식을 먹으니까요. 다시 재 보고, 함께 고칠 방법을 찾아야 해요. // That does not mean we should blame the farmers at once. This is one day's data, and we all eat the food they grow. Measure again, and look for solutions together.
: 정리할게요. 유역에서는 위에서 한 일이 아래에 나타나요. 원인을 찾을 때는 바로 위와 견주어 얼마나 늘었는지를 보세요. // To sum up, in a watershed, what happens upstream shows up downstream. To find a cause, look at the increase from the point just above.
# 얼음이 녹으면 바다는 얼마나 높아질까 // Melting ice and rising seas
k 3,1
~beak 🧊 [물에 뜬 얼음~floating ice] | [녹아도 높이 그대로~level stays the same] ; 🧊 [돌 위의 얼음~ice on a rock] | [녹으면 높아짐~level rises]
S 컵 두 개에 물을 같은 높이로 담았어요. 하나에는 얼음을 물에 띄우고, 다른 하나에는 물 위로 나온 돌 위에 얼음을 올렸어요. 얼음이 모두 녹은 뒤 뜬 얼음 쪽은 높이가 그대로였고, 돌 위의 얼음 쪽은 높아졌어요. // Two cups hold water at the same level. In one, ice floats in the water. In the other, ice sits on a rock above the water. After all the ice melted, the level in the floating-ice cup had not changed, but the other had risen.
? 북극해의 바다 얼음과 그린란드의 육지 얼음 가운데, 녹으면 바다를 더 높이는 것은 어느 쪽일까요? 까닭도 설명해 보세요. // Which raises the sea more when it melts, the sea ice of the Arctic Ocean or the land ice of Greenland? Explain why.
- 두 컵이 저마다 어느 얼음의 모형인지 정한다 // Decide which real ice each cup represents
- 뜬 얼음이 이미 밀어낸 물을 생각한다 // Think about the water that floating ice already pushes aside
- 실험 결과를 진짜 바다에 옮긴다 // Apply the result to the real ocean
> 뜬 얼음 = 바다 얼음,   돌 위의 얼음 = 육지 얼음 || floating ice = sea ice,   ice on rock = land ice :: 돌은 물 위로 나온 땅을 나타내요. // The rock stands for land above the sea.
> 뜬 얼음: 자기 무게만큼 이미 물을 밀어냄 || floating ice: already pushes aside its own weight of water :: 녹아서 생긴 물이 꼭 그 자리를 채우니 높이가 거의 그대로예요. // The meltwater fills just that space, so the level hardly changes.
> 육지 얼음 → 없던 물이 바다로 들어옴 → 높아짐 || land ice → new water enters the sea → it rises :: 그래서 그린란드와 남극의 얼음이 더 큰 걱정이에요. // That is why the ice on Greenland and Antarctica is the greater concern.
^ 음료에 뜬 얼음이 녹아도 컵이 넘치지 않는 것과 같아요. 얼음을 새로 넣을 때만 높아져요. // It is like a drink. Melting ice cubes do not make the glass overflow. Only adding more ice raises the level.
? 요즘 바다는 한 해에 약 4 mm씩 높아지고 있어요. 이대로라면 50년 뒤 몇 cm 높아질까요? 실제로는 더 클 수 있는 까닭은 무엇일까요? // The sea is now rising by about 4 mm a year. If this continues, how many centimetres will it rise in 50 years? Why might the real rise be greater?
> 4 × 50 = 200 mm = 20 cm :: 한 해의 양에 햇수를 곱해요. // Multiply the yearly rise by the number of years.
> 오르는 빠르기도 커지는 중 || the rate itself is increasing :: 지구가 더워질수록 얼음이 더 빨리 녹으니, 20 cm는 작게 잡은 값일 수 있어요. // As Earth warms, ice melts faster, so 20 cm may be an underestimate.
? 얼음이 하나도 녹지 않아도 따뜻해진 바다는 높아져요. 입자 이론으로 까닭을 설명하고, 바다 얼음이 녹는 것도 여전히 문제인 까닭을 말해 보세요. // Even if no ice melted, a warmer sea would rise. Explain why with the particle theory, and say why melting sea ice is still a problem.
> 데워짐 → 입자가 더 움직임 → 부피 ↑ || warmed → particles move more → volume ↑ :: 바다가 아주 깊어서 조금만 늘어나도 높이가 눈에 띄게 달라져요. // The ocean is so deep that even a slight expansion raises it noticeably.
> 흰 얼음 ↓ → 햇빛 흡수 ↑ → 더 더워짐 || less white ice → more sunlight absorbed → more warming :: 바다 얼음은 높이를 거의 바꾸지 않지만, 햇빛을 되돌려 보내던 흰 면과 북극곰의 사냥터가 사라져요. // Sea ice hardly changes the level, but we lose a white surface that reflects sunlight, and the hunting grounds of polar bears.
! 북극 바다의 얼음이 녹아서 바다가 높아진다고 하기 → 물에 뜬 얼음은 높이를 거의 바꾸지 않아요. 육지의 얼음과 데워져 늘어난 물이 바다를 높여요 // Melting sea ice makes the ocean rise → Floating ice hardly changes the level. Land ice and warmer, expanding water raise the sea
* 뜬 얼음인지, 땅 위의 얼음인지 먼저 물어보세요. // First ask whether the ice is floating or on land.
---
: 얼음이 가득한 물컵을 책상에 두고 깜빡했어요. 얼음이 다 녹으면 물이 넘칠까요? 이 작은 물음에 지구의 바다 이야기가 들어 있어요. // You leave a full glass of ice water on your desk and forget it. When the ice melts, will it overflow? This small question holds the story of Earth's oceans.
: 답은, 넘치지 않아요. 떠 있는 얼음은 이미 자기 무게만큼 물을 밀어내고 있어서, 녹으면 꼭 그 자리를 채울 뿐이에요. // The answer is no. Floating ice already pushes aside its own weight of water. When it melts, it just fills that space.
$ 뜬 얼음 → 그대로   땅 위의 얼음 → 높아짐 || floating ice → same   ice on land → rises :: 그런데 돌 위에 올려 둔 얼음은 달라요. 물속에 없던 물이 새로 들어오니까 높아지죠. // But ice sitting on a rock is different. New water flows in, so the level rises.
? 그럼 북극 바다의 얼음과 그린란드의 얼음은 저마다 어느 컵일까요? // So which cup is Arctic sea ice, and which is Greenland?
$ 북극해 = 뜬 얼음,   그린란드 = 땅 위의 얼음 || Arctic Ocean = floating,   Greenland = on land :: 북극해의 얼음은 바다에 떠 있어요. 그린란드의 얼음은 땅 위에 두껍게 쌓여 있죠. 바다를 높이는 것은 땅 위의 얼음이에요. // Arctic sea ice floats. Greenland's ice is piled thick on land. It is the land ice that raises the sea.
$ 4 mm × 50 = 20 cm :: 요즘 바다는 한 해에 4 밀리미터쯤 높아져요. 작아 보이지만 50 년이면 20 센티미터, 낮은 해안 마을에는 큰일이에요. // The sea now rises about 4 millimetres a year. It sounds small, but in 50 years that is 20 centimetres, a serious matter for low coastal towns.
: 얼음만이 까닭은 아니에요. 물도 데워지면 조금 부풀어요. 바다는 아주 깊어서 그 조금이 모이면 눈에 띄게 높아져요. // Ice is not the only reason. Water swells slightly when warmed, and in a very deep ocean that little bit adds up.
: 정리할게요. 얼음이 녹는다는 소식을 들으면 먼저 물어보세요. 물에 떠 있나요, 땅 위에 있나요? // To sum up, when you hear that ice is melting, ask first. Is it floating, or is it on land?
`);
