/* Grade 7 응용 카드. 형식은 js/apply.js 맨 위에 */
(window.APL = window.APL || []).push(String.raw`
@g7-b
# 연못에 큰 물고기를 풀었더니 // Bass in the pond
k 2,4
~web 0 🟢 [조류~Algae] ; 1 🦐 [물벼룩~Water fleas] ; 2 🐟 [작은 물고기~Minnows] ; 3 🐟 [배스~Bass] ; 1>2 2>3 3>4
S 마을 연못의 물이 해마다 초록색으로 흐려져요. 물에 떠서 사는 아주 작은 생산자인 조류가 너무 많아서예요. 누군가 “작은 물고기를 먹는 배스를 풀면 물이 맑아진다”고 해요. // A town pond turns cloudy green every summer, because there are too many algae, tiny producers that float in the water. Someone says, “Add bass, which eat minnows, and the water will clear.”
? 배스를 풀면 물벼룩과 조류의 수는 처음에 어떻게 바뀔까요? 물이 정말 맑아질 수 있을까요? // If bass are added, how will the numbers of water fleas and algae change at first? Could the water really clear?
- 화살표를 따라 누가 누구에게 먹히는지 찾는다 // Follow the arrows to find who is eaten by whom
- 배스에서 시작해 한 칸씩 내려가며 늘지 줄지 정한다 // Start at the bass and go down one step at a time, deciding “more” or “fewer”
- 마지막에 조류의 수를 물의 색과 잇는다 // Link the number of algae to the colour of the water
> 배스 ↑ → 작은 물고기 ↓ || bass ↑ → minnows ↓ :: 작은 물고기를 먹는 동물이 늘었으니 작은 물고기가 줄어요. // More animals eat the minnows, so there are fewer of them.
> 작은 물고기 ↓ → 물벼룩 ↑ || minnows ↓ → water fleas ↑ :: 물벼룩을 먹는 작은 물고기가 줄어 물벼룩이 더 많이 살아남아요. // Fewer minnows eat water fleas, so more water fleas survive.
> 물벼룩 ↑ → 조류 ↓ || water fleas ↑ → algae ↓ :: 물벼룩이 늘면 조류를 더 많이 먹어요. // More water fleas eat more algae.
> 조류 ↓ → 물이 맑아질 수 있음 || algae ↓ → clearer water is possible :: 물을 흐리게 하던 것이 줄었으니 물이 맑아질 수 있어요. // There is less of what made the water cloudy, so it can clear.
^ 위에서 내려가며 늘고 줄기가 번갈아 나왔어요. 바로 이웃한 두 생물은 반대로 바뀌었으니 앞뒤가 맞아요. // Going down the chain, “more” and “fewer” take turns. Each pair of neighbours changed in opposite ways, so the reasoning fits together.
? 추운 겨울에 작은 물고기가 거의 다 죽었어요. 배스가 없는 연못이라면 이듬해 봄 물의 색은 어떻게 될까요? // A cold winter kills most of the minnows in a pond with no bass. What happens to the colour of the water next spring?
> 작은 물고기 ↓ → 물벼룩 ↑ → 조류 ↓ || minnows ↓ → water fleas ↑ → algae ↓ :: 시작하는 곳이 작은 물고기일 뿐, 그 아래로 내려가는 길은 같아요. // We start at the minnows this time, but the path below them is the same.
> 물이 더 맑아짐 || clearer water :: 조류가 줄었으니 봄의 물은 전보다 맑을 거예요. // With fewer algae, the spring water should be clearer than before.
? 연못가 밭에서 살충제가 흘러들어 물벼룩만 크게 줄었어요. 조류, 작은 물고기, 배스는 저마다 어떻게 될까요? // Insecticide washes in from a field and kills most of the water fleas. What happens to the algae, the minnows and the bass?
> 물벼룩 ↓ → 조류 ↑ || water fleas ↓ → algae ↑ :: 조류를 먹는 동물이 줄어 조류가 늘고 물이 더 흐려져요. // Fewer animals eat the algae, so they increase and the water gets cloudier.
> 물벼룩 ↓ → 작은 물고기 ↓ → 배스 ↓ || water fleas ↓ → minnows ↓ → bass ↓ :: 위쪽으로는 먹이가 모자라 차례로 줄어요. 가운데가 바뀌면 위와 아래가 모두 바뀌어요. // Going up, each animal runs short of food, so numbers fall in turn. A change in the middle affects both directions.
! 배스가 조류를 먹지 않으니 조류와는 상관없다고 하기 → 바로 이어지지 않아도 먹이사슬을 따라 차례로 영향을 줘요 // Bass do not eat algae, so they cannot affect them → Even without a direct link, the effect travels along the chain one step at a time
* 하나가 바뀌면 화살표를 따라 한 칸씩, 늘까 줄까를 물어보세요. // When one thing changes, follow the arrows one step at a time and ask, “More or fewer?”
---
: 여름만 되면 마을 연못이 초록색 수프처럼 변한대요. 그런데 큰 물고기를 넣으면 물이 맑아진다니, 물고기가 청소부도 아닌데 이상하죠? // Every summer the town pond turns into green soup. Someone says a big fish will clear it. A fish is no janitor, so how could that work?
$ 조류 → 물벼룩 → 작은 물고기 → 배스 || algae → water fleas → minnows → bass :: 먼저 누가 누구를 먹는지부터 봐요. 초록색의 정체는 조류이고, 물벼룩이 그것을 먹고, 작은 물고기가 물벼룩을, 배스가 작은 물고기를 먹어요. // First, who eats whom? The green is algae. Water fleas eat algae, minnows eat water fleas, and bass eat minnows.
$ 배스 ↑ → 작은 물고기 ↓ || bass ↑ → minnows ↓ :: 이제 도미노를 하나 밀어 볼게요. 배스가 들어오면 작은 물고기가 먹혀서 줄어요. // Now push the first domino. When bass arrive, they eat minnows, so there are fewer minnows.
? 작은 물고기가 줄면 물벼룩에게는 좋은 소식일까요, 나쁜 소식일까요? // Fewer minnows. Is that good news or bad news for the water fleas?
$ 물벼룩 ↑ → 조류 ↓ || water fleas ↑ → algae ↓ :: 좋은 소식이죠. 자기를 먹던 동물이 줄었으니까요. 물벼룩이 늘면 조류를 더 많이 먹어 치우고, 물이 맑아질 수 있어요. // Good news, since fewer animals hunt them. More water fleas eat more algae, and the water can clear.
: 배스는 조류를 한 입도 먹지 않았어요. 그런데도 물의 색이 바뀌었죠. 먹이사슬에서는 멀리 있는 생물도 이렇게 이어져 있어요. // The bass never took one bite of algae, yet the colour of the water changed. In a food chain, even distant living things are connected.
: 그렇다고 아무 연못에나 물고기를 풀면 안 돼요. 원래 살지 않던 물고기라면 토종 생물을 모두 먹어 버릴 수도 있어요. 그래서 꼭 전문가가 먼저 조사해요. // That does not mean you should release fish anywhere. A fish that does not belong there could wipe out native species. Experts must study the pond first.
: 정리할게요. 하나가 바뀌면 화살표를 따라 한 칸씩 가면서 늘까, 줄까 하고 물어보세요. // To sum up, when one thing changes, go along the arrows one step at a time and ask, more or fewer?
# 냄새나는 퇴비 통 고치기 // Fixing a smelly compost bin
k 3,1
~tab # | A | B ; [물기~Moisture] | [흠뻑 젖음~soaking wet] | [촉촉함~damp] ; [뒤집기~Turning] | [안 함~never] | [주마다~weekly] ; [처음 마른 질량~Dry mass at start] | 10 kg | 10 kg ; [8주 뒤 마른 질량~Dry mass after 8 weeks] | 9 kg | 4 kg
S 학교 텃밭 동아리가 과일 껍질과 낙엽으로 퇴비를 만들어요. A 통은 냄새만 나고 그대로인데, B 통은 부슬부슬한 검은 흙처럼 됐어요. // A school garden club makes compost from fruit peels and leaves. Bin A just smells and hardly changes, while bin B has become dark and crumbly.
? 두 통에서 저마다 몇 퍼센트가 분해됐나요? 분해자를 떠올려 A 통이 느린 까닭과 고칠 방법을 말해 보세요. // What percent broke down in each bin? Think about decomposers to explain why bin A is slow and how to fix it.
- 줄어든 질량을 구해 처음 질량과 견준다 // Find the mass lost and compare it with the starting mass
- 분해하는 일은 누가 하는지, 그 생물에게 무엇이 필요한지 떠올린다 // Recall who does the breaking down and what those living things need
- 두 통의 다른 점을 그 필요와 잇는다 // Link the differences between the bins to those needs
> {10 − 9|10} = 0.10 = 10% :: A 통에서는 1 kg만 줄었어요. 처음 10 kg의 10분의 1이에요. // Bin A lost only 1 kg, one tenth of the 10 kg it started with.
> {10 − 4|10} = 0.60 = 60% :: B 통에서는 6 kg이 줄었으니 여섯 배나 많이 분해됐어요. // Bin B lost 6 kg, so six times as much broke down.
> 분해자에게 필요한 것: 먹이 + 물 + 산소 || decomposers need: food + water + oxygen :: 분해는 세균과 균류가 하는 일이에요. 이들도 살아 있어서 숨 쉴 산소가 있어야 빨리 일해요. // Bacteria and fungi do the work. They are alive too, and they work fastest when they have oxygen.
> 물이 가득 + 안 뒤집음 → 공기가 모자람 || soaked + never turned → not enough air :: A 통은 틈이 물로 차서 공기가 못 들어가요. 산소 없이도 사는 세균만 남아 느리고 냄새가 나요. // In bin A water fills the gaps and keeps air out. Mostly bacteria that live without oxygen are left, and they are slow and smelly.
> 마른 낙엽을 섞고 주마다 뒤집기 || mix in dry leaves and turn weekly :: 마른 낙엽이 물을 빨아들여 틈을 만들고, 뒤집으면 공기가 들어가요. // Dry leaves soak up water and open gaps, and turning lets air in.
^ A에 남은 9 kg과 줄어든 1 kg을 더하면 10 kg, B도 4 + 6 = 10 kg이에요. 처음 질량과 맞아요. // In A, 9 kg left plus 1 kg lost is 10 kg. In B, 4 + 6 = 10 kg. Both match the start.
? C 통은 처음 마른 질량이 15 kg이고 8주 뒤 9 kg이 남았어요. 분해된 비율로 보면 B보다 잘된 걸까요? // Bin C started with a dry mass of 15 kg and had 9 kg after 8 weeks. Judging by percent, did it do better than bin B?
> 15 − 9 = 6 kg :: 줄어든 양은 B와 똑같이 6 kg이에요. // The amount lost, 6 kg, is the same as in B.
> {6|15} = 0.40 = 40% < 60% :: 처음이 더 많았으니 비율은 작아요. 처음 양이 다를 때는 비율로 견주어야 공정해요. // It started with more, so the percent is smaller. When starting amounts differ, percent is the fair way to compare.
? 동아리 회원이 “이 자료로 뒤집기가 중요하다는 것이 증명됐다”고 해요. 이 말이 왜 성급한지 말하고, 확인할 실험을 계획해 보세요. // A club member says, “These data prove that turning is what matters.” Explain why that is too hasty, and plan a test.
> 다른 점이 둘: 물기, 뒤집기 || two differences: moisture, turning :: A와 B는 물기도 다르고 뒤집기도 달랐어요. 어느 쪽 덕분인지 이 자료로는 알 수 없어요. // The bins differed in both moisture and turning. These data cannot tell which one made the difference.
> 뒤집기만 다르게, 나머지는 같게 || change only turning, keep the rest the same :: 똑같이 촉촉한 통을 여럿 준비해 절반만 뒤집고, 8주 뒤 마른 질량을 견주어요. // Set up several equally damp bins, turn only half of them, and compare the dry masses after 8 weeks.
! 퇴비는 쓰레기가 저절로 사라지는 것이라고 하기 → 분해자가 먹어 양분, 이산화 탄소, 물로 바꾼 거예요 // Waste in compost just disappears → Decomposers turn it into nutrients, carbon dioxide and water
* 분해자도 살아 있어요. 먹이와 물과 공기를 챙겨 주면 물질이 빨리 돌아요. // Decomposers are alive. Give them food, water and air, and matter cycles faster.
---
: 퇴비 통 뚜껑을 열었는데 코를 막게 된다면, 그 통은 도와 달라고 말하는 중이에요. 무엇이 모자란지 우리가 진찰해 볼까요? // If you open a compost bin and have to hold your nose, the bin is asking for help. Let's be its doctor and find out what it lacks.
$ A: 10 → 9 kg   B: 10 → 4 kg :: 먼저 얼마나 분해됐는지 봐요. 똑같이 10에서 시작했는데 하나는 1만 줄고, 다른 하나는 6이 줄었어요. // First, how much broke down? Both began with 10, but one lost only 1 and the other lost 6.
$ 10% ,   60% :: 처음 양으로 나누면 10 퍼센트와 60 퍼센트. 여섯 배 차이네요. // Divide by the starting amount and you get 10 percent and 60 percent, a sixfold difference.
? 그런데 껍질과 낙엽을 분해한 것은 누구일까요? 통이 한 일은 아니겠죠? // But who broke down the peels and leaves? Surely not the bin itself?
$ 분해자: 먹이 + 물 + 산소 || decomposers: food + water + oxygen :: 세균과 버섯 같은 분해자예요. 이 일꾼들도 살아 있으니 숨을 쉬어야 해요. A 통은 물에 잠긴 교실에서 일하라고 한 것과 같아요. // Decomposers such as bacteria and fungi. These workers are alive and need to breathe. Bin A is like asking them to work in a flooded classroom.
$ 마른 낙엽 + 뒤집기 → 공기 || dry leaves + turning → air :: 처방은 간단해요. 마른 낙엽으로 물을 빨아들이고, 뒤집어서 공기를 넣어 줘요. // The cure is simple. Dry leaves soak up the water, and turning lets in air.
: 조심할 점이 하나 있어요. 두 통은 물기도 뒤집기도 달랐으니, 어느 쪽이 더 큰 까닭인지는 아직 몰라요. 하나만 다르게 해서 다시 실험해야 알 수 있어요. // One caution. The bins differed in both moisture and turning, so we cannot say which mattered more. We would need another test that changes only one thing.
: 정리할게요. 분해자도 살아 있는 일꾼이에요. 먹이와 물과 공기를 챙겨 주면 쓰레기가 빨리 흙의 양분으로 돌아가요. // To sum up, decomposers are living workers. With food, water and air, waste soon returns to the soil as nutrients.
# 거북이가 건너는 도로 // Turtles on the road
k 4,1
~bars [한 해 동안 차에 치인 거북 (마리)~Turtles hit in one year] ; 🚗 [울타리 전~Before fence]=50 ; 🐢 [울타리와 굴 만든 뒤~With fence and tunnel]=8
S 새 도로가 습지와 모래 언덕 사이를 지나가요. 거북은 습지에 살지만 알은 모래 언덕에 낳아서, 해마다 도로를 건너요. 조사 결과를 보고 도로 밑에 굴을 내고 양쪽에 울타리를 세웠어요. (숫자는 예로 든 값이에요.) // A new road runs between a wetland and a sandy hill. Turtles live in the wetland but lay eggs in the sand, so they cross every year. After a survey, a tunnel was built under the road with fences along both sides. (The numbers are made up for this example.)
? 차에 치이는 거북은 몇 퍼센트 줄었나요? 울타리만으로는 모자라고 굴까지 필요했던 까닭은 무엇일까요? // By what percent did the number of turtles hit go down? Why was a fence alone not enough, so that a tunnel was needed too?
- 줄어든 수를 처음 수로 나눈다 // Divide the decrease by the starting number
- 거북에게 필요한 두 곳을 찾는다 // Find the two places a turtle needs
- 울타리만 있을 때 거북이 무엇을 못 하게 되는지 생각한다 // Think about what a turtle could not do with only a fence
> 50 − 8 = 42 :: 한 해에 42마리가 덜 치였어요. // 42 fewer turtles were hit in a year.
> {42|50} = 0.84 = 84% :: 견주는 기준은 바뀌기 전의 수인 50이에요. // We compare with the number before the change, which is 50.
> 습지 (먹이) + 모래 언덕 (알) || wetland (food) + sandy hill (eggs) :: 거북이 대를 이으려면 두 곳이 모두 필요해요. // Turtles need both places to survive and have young.
> 울타리만 → 알을 못 낳음 → 새끼 ↓ || fence only → cannot nest → fewer young :: 차에는 안 치여도 두 서식지가 끊겨 새로 태어나는 거북이 줄어요. 굴이 둘을 다시 이어 줘요. // Cars would miss them, but their habitat would be cut in two and few young would hatch. The tunnel joins the halves again.
^ 50의 84퍼센트는 0.84 × 50 = 42마리예요. 남은 8마리와 더하면 50이 돼요. // 84 percent of 50 is 0.84 × 50 = 42. Adding the 8 that were still hit gives 50.
? 다른 도로에서는 개구리가 한 해 240마리 치였는데, 굴을 만든 뒤 60마리가 됐어요. 거북이 도로와 견주면 어느 쪽의 효과가 더 컸을까요? // On another road 240 frogs were hit in a year, and after a tunnel was built, 60. Compared with the turtle road, which change worked better?
> 240 − 60 = 180, {180|240} = 0.75 = 75% :: 줄어든 수는 180마리로 더 많지만, 비율은 75퍼센트예요. // The decrease of 180 is a larger number, but it is 75 percent.
> 84% > 75% :: 비율로 보면 거북이 도로의 효과가 더 커요. 마릿수만 보고 정하면 반대로 답하게 돼요. // By percent, the turtle road did better. Looking only at the number of animals would give the opposite answer.
? 어느 습지에 어른 거북이 100마리 살아요. 해마다 5마리가 죽고, 어른으로 자라는 거북은 2마리뿐이에요. 이대로라면 20년 뒤 몇 마리일까요? 왜 한 해에 몇 마리만 잃어도 큰일일까요? // A wetland has 100 adult turtles. Each year 5 die, but only 2 young grow into adults. If this goes on, how many will there be in 20 years? Why is losing just a few each year so serious?
> 2 − 5 = −3 (마리/년) || 2 − 5 = −3 (turtles per year) :: 해마다 셋씩 줄어요. // The number falls by three each year.
> 100 − 3 × 20 = 40 :: 20년 뒤에는 40마리예요. 절반도 안 남아요. // After 20 years there are 40, less than half.
> 늦게 자람 → 빨리 채우지 못함 || slow to mature → slow to recover :: 거북은 어른이 되기까지 여러 해가 걸려요. 늑대거북은 스무 해 가까이 걸리기도 해요. 그래서 잃은 어른을 금방 채우지 못해요. // Turtles take many years to grow up, nearly twenty for some snapping turtles. Lost adults cannot be replaced quickly.
! 울타리만 세우면 거북이 문제가 끝난다고 하기 → 서식지가 끊기지 않게 건널 길도 함께 만들어야 해요 // A fence alone solves the problem → Animals also need a safe way across, so their habitat is not cut in two
* 생물을 지키려면 생물만이 아니라 필요한 곳들과 그 사이의 길까지 지켜요. // To protect a species, protect the places it needs and the way between them.
---
: 온타리오의 도로에는 거북이가 그려진 표지판이 있어요. 귀여운 그림 같지만, 사실은 아주 심각한 이야기예요. // Some Ontario roads have signs with a turtle on them. They look cute, but the story behind them is serious.
$ 습지 ↔ 도로 ↔ 모래 언덕 || wetland ↔ road ↔ sandy hill :: 거북은 습지에서 먹고 살지만 알은 모래에 묻어요. 그런데 그 사이로 도로가 났어요. 집과 산부인과 사이에 고속도로가 생긴 셈이에요. // Turtles feed in the wetland but bury their eggs in sand. Then a road went between the two, like a highway between your home and the maternity ward.
$ 50 → 8 ,   {42|50} = 84% :: 굴과 울타리를 만들고 나서 50마리가 8마리로 줄었어요. 줄어든 42를 처음의 50으로 나누면 84 퍼센트예요. // After a tunnel and fences were built, 50 fell to 8. Divide the 42 saved by the original 50 and you get 84 percent.
? 울타리만 세우면 돈이 덜 들 텐데, 왜 굴까지 팠을까요? // A fence alone would cost less. So why dig a tunnel as well?
: 울타리만 있으면 차에는 안 치여요. 하지만 알을 낳으러 갈 수가 없죠. 지금 있는 거북은 살아도 다음 세대가 없어요. // With only a fence, no turtle is hit. But no turtle can reach the sand to nest. Today's turtles live, but there is no next generation.
$ 한 해에 −5 + 2 = −3 || each year −5 + 2 = −3 :: 숫자로도 볼까요? 다섯을 잃고 둘만 자라면 해마다 셋씩 줄어요. 작아 보여도 20년이면 100마리가 40마리가 돼요. // Look at the numbers. Lose five, gain two, and you are down three each year. It seems small, but in 20 years 100 turtles become 40.
: 거북은 아주 천천히 어른이 돼요. 토끼처럼 금방 다시 늘지 못하니 어른 한 마리가 정말 소중해요. // Turtles grow up very slowly. They cannot bounce back quickly as rabbits do, so every adult counts.
: 정리할게요. 동물을 지킨다는 것은 그 동물이 필요한 곳들과 그 사이의 길까지 지키는 일이에요. // To sum up, protecting an animal means protecting the places it needs and the path between them.
@g7-c
# 단풍나무 수액이 시럽이 되기까지 // From maple sap to syrup
k 3,4
~beak 🍁 80 L | [수액~sap] > 🔥 [끓이기~boil] | [물이 날아감~water leaves] > 🍯 2 L | [시럽~syrup]
S 이른 봄, 온타리오의 농장에서는 단풍나무에서 묽은 수액을 받아 오래 끓여요. 수액 40 L를 끓이면 시럽이 약 1 L 나와요. 수액 1 L에는 설탕이 약 20 g 녹아 있어요. // In early spring, Ontario farms collect thin sap from maple trees and boil it for a long time. About 40 L of sap makes 1 L of syrup. Each litre of sap holds about 20 g of dissolved sugar.
? 수액 80 L로 만든 시럽의 농도는 몇 g/L일까요? 끓이는 동안 무엇이 떠나고 무엇이 남았나요? // What is the concentration, in g/L, of syrup made from 80 L of sap? What left during the boiling, and what stayed?
- 시럽이 몇 L 나오는지 구한다 // Find how many litres of syrup there will be
- 수액 전체에 녹아 있는 설탕의 질량을 구한다 // Find the total mass of sugar in the sap
- 그 설탕이 시럽에 그대로 남는다고 보고 농도를 구한다 // Assume all that sugar stays in the syrup, and find the concentration
> 80 ÷ 40 = 2 L :: 40 L마다 1 L가 나오니 80 L에서는 2 L예요. // Every 40 L gives 1 L, so 80 L gives 2 L.
> 80 × 20 = 1600 g :: 1 L마다 20 g씩 80 L예요. // There are 20 g in each of the 80 litres.
> 설탕은 그대로, 물만 증발 || sugar stays, only water evaporates :: 물은 끓으면 수증기가 되어 날아가지만 설탕은 이 온도에서 기체가 되지 않아요. 이 성질의 차이로 둘을 나눠요. // Water becomes vapour and leaves, but sugar does not turn to gas at this temperature. That difference separates them.
> {1600 g|2 L} = 800 g/L :: 같은 설탕이 훨씬 작은 부피에 모였어요. // The same sugar is now packed into a much smaller volume.
^ 부피가 40분의 1이 됐으니 농도는 40배여야 해요. 20 × 40 = 800, 맞아요. // The volume became one fortieth, so the concentration should be 40 times greater. 20 × 40 = 800, so it checks.
? 다른 나무의 수액은 묽어서 1 L에 설탕이 10 g뿐이에요. 800 g/L인 시럽 1 L를 만들려면 이 수액이 몇 L 필요할까요? // Sap from another tree is thinner, with only 10 g of sugar per litre. How many litres are needed to make 1 L of syrup at 800 g/L?
> 필요한 설탕: 800 g || sugar needed: 800 g :: 시럽 1 L에 들어갈 설탕이에요. // This is the sugar in 1 L of syrup.
> 800 ÷ 10 = 80 L :: 1 L에서 10 g씩 모으니 80 L가 필요해요. 절반으로 묽으면 두 배를 끓여야 해요. // Each litre gives 10 g, so 80 L are needed. Half as sweet means twice as much to boil.
? 시럽을 너무 오래 끓인 뒤 식혔더니 바닥에 설탕 알갱이가 생겼어요. “포화”라는 말로 까닭을 설명하고, 되돌리는 방법을 말해 보세요. // Syrup was boiled too long, and as it cooled, sugar crystals formed at the bottom. Use the word “saturated” to explain why, and say how to undo it.
> 물 ↓ + 온도 ↓ → 녹일 수 있는 양 ↓ || less water + cooler → less sugar can dissolve :: 물이 줄었고, 식은 물은 설탕을 덜 녹여요. // There is less water, and cooler water dissolves less sugar.
> 넘친 설탕 → 결정 || extra sugar → crystals :: 포화된 양보다 많은 설탕은 녹아 있지 못하고 알갱이로 나와요. // Sugar beyond the saturated amount can come out of solution as crystals.
> 물을 조금 넣고 데우기 || add a little water and warm it :: 녹일 물을 늘리고 온도를 올리면 다시 녹아요. // More water and a higher temperature let the crystals dissolve again.
! 끓이면 설탕이 새로 생겨서 달아진다고 하기 → 설탕의 양은 그대로이고 물이 줄어 진해진 거예요 // Boiling makes new sugar, so it gets sweeter → The amount of sugar stays the same, and less water makes it more concentrated
* 용매가 떠나면 용질은 남아 더 진해져요. // When solvent leaves, the solute stays and the solution becomes more concentrated.
---
: 단풍나무에서 갓 받은 수액을 맛보면 거의 물맛이에요. 그런데 팬케이크에 뿌리는 시럽은 아주 달죠. 농부가 설탕을 넣은 걸까요? // Fresh maple sap tastes almost like water. Yet syrup on your pancakes is very sweet. Did the farmer add sugar?
$ 수액 40 L → 시럽 1 L || sap 40 L → syrup 1 L :: 아무것도 넣지 않았어요. 오히려 뺐죠. 수액 40 리터를 끓여야 겨우 시럽 1 리터가 나와요. // Nothing was added. Something was taken away. It takes 40 litres of sap to get just 1 litre of syrup.
? 그렇게 끓이는 동안 날아간 것은 무엇일까요? // So what flew away during all that boiling?
: 물이에요. 물은 수증기가 되어 떠나지만 설탕은 남아요. 부엌이 온통 김으로 가득 차는 까닭이 바로 이거예요. // Water. It leaves as vapour, but the sugar stays behind. That is why the sugar shack is full of steam.
$ 80 × 20 = 1600 g :: 이제 수액 80 리터로 해 봐요. 1 리터마다 설탕이 20 그램씩 있으니 모두 1600 그램이에요. // Now try 80 litres. With 20 grams of sugar in each litre, there are 1600 grams in all.
$ {1600 g|2 L} = 800 g/L :: 이 설탕이 고스란히 시럽 2 리터 안에 모여요. 1 리터에 800 그램, 처음보다 40 배 진하죠. // All of that ends up in 2 litres of syrup. That is 800 grams per litre, 40 times as concentrated as before.
: 끓이면 달아진다고 해서 설탕이 새로 생겼다고 생각하면 안 돼요. 교실에서 친구들이 나가고 여러분만 남으면, 여러분이 늘어난 것이 아니라 방이 비어 가는 거잖아요. // Do not think boiling made new sugar. Imagine a crowd shrinking around five friends. The friends did not multiply. Everyone else just left.
: 정리할게요. 용매가 떠나면 용질은 남아 진해져요. 성질이 다르면 나눌 수 있다는 것, 이것이 분리의 비밀이에요. // To sum up, when solvent leaves, the solute stays and gets more concentrated. Different properties are the secret of every separation.
# 바다 어항의 소금물 맞추기 // Salt water for a marine tank
k 3
~flow 🧂 [소금 ? g~? g of salt] > 💧 [물에 녹이기~dissolve in water] > 🐟 [소금물 20 L~20 L of salt water]
S 흰동가리를 키우려면 어항의 물이 바닷물처럼 1 L에 소금이 약 35 g 녹아 있어야 해요. 어항에는 소금물이 20 L 들어가요. // To keep clownfish, tank water must be like seawater, with about 35 g of salt in each litre. The tank holds 20 L of salt water.
? 소금은 몇 g 필요할까요? 어떤 차례로 만들어야 농도가 딱 맞을까요? // How many grams of salt are needed? In what order should you mix it to get the concentration right?
- 농도의 뜻을 말로 푼다: 용액 1 L마다 35 g // Put the concentration into words: 35 g in every litre of solution
- 용액의 부피를 곱해 소금의 질량을 구한다 // Multiply by the volume of solution to find the mass of salt
- 물을 언제 얼마나 넣을지 정한다 // Decide when to add water and how much
> 35 g/L × 20 L = 700 g :: 1 L마다 35 g씩 20번이에요. // It is 35 g, twenty times.
> 물 약 18 L에 소금 700 g을 먼저 녹임 || dissolve 700 g in about 18 L of water first :: 처음부터 물을 20 L 넣으면 소금이 들어간 만큼 부피가 조금 늘어 20 L를 넘어요. // If you start with a full 20 L of water, adding salt makes the volume a little more than 20 L.
> 물을 더 넣어 20 L 눈금까지 || add water up to the 20 L line :: 농도의 부피는 물이 아니라 용액 전체의 부피이기 때문이에요. // The volume in a concentration is that of the whole solution, not of the water alone.
^ 700 g ÷ 20 L = 35 g/L, 처음에 바란 농도와 같아요. // 700 g ÷ 20 L = 35 g/L, the concentration we wanted.
? 며칠 뒤 물이 증발해 20 L가 16 L로 줄었어요. 지금 농도는 얼마이고, 소금물과 민물 가운데 무엇을 채워야 할까요? // After some days, water evaporates and 20 L becomes 16 L. What is the concentration now? Should you top it up with salt water or fresh water?
> 700 g ÷ 16 L = 43.75 ≈ 44 g/L :: 소금은 증발하지 않아 700 g 그대로인데 부피만 줄었어요. // The salt does not evaporate. It is still 700 g in a smaller volume.
> 민물 4 L || 4 L of fresh water :: 떠난 것이 물뿐이니 물만 돌려주면 돼요. 소금물을 넣으면 점점 더 짜져요. // Only water left, so put back only water. Topping up with salt water would make it saltier each time.
? 새로 들일 물고기는 28 g/L에서 살아요. 소금 700 g이 든 20 L 용액을 이 농도로 묽게 하려면 민물을 몇 L 더 넣어야 할까요? // A new fish needs 28 g/L. How much fresh water must be added to the 20 L solution with 700 g of salt to dilute it?
> 700 ÷ 28 = 25 L :: 소금의 양은 그대로이니, 1 L에 28 g이 되는 전체 부피를 구해요. // The salt stays the same, so find the total volume that gives 28 g per litre.
> 25 − 20 = 5 L :: 구한 25 L는 전체 부피예요. 더 넣을 양은 그 차이인 5 L예요. // The 25 L is the total volume. The amount to add is the difference, 5 L.
! 물 20 L에 소금을 넣으면 용액도 꼭 20 L라고 하기 → 소금을 먼저 녹이고, 마지막에 20 L 눈금까지 물을 채워요 // 20 L of water plus salt is exactly 20 L of solution → Dissolve the salt first, then add water up to the 20 L line
* 농도는 “용액 1 L마다 몇 g”이에요. 물이 드나들어도 용질의 양은 그대로예요. // Concentration means “grams in each litre of solution”. When water comes or goes, the amount of solute stays the same.
---
: 흰동가리 한 마리를 데려왔어요. 그런데 수돗물에 넣으면 이 물고기는 살 수 없어요. 집에 작은 바다를 만들어 줘야 해요. // You bring home a clownfish. It cannot live in tap water. You need to build a small ocean at home.
$ 35 g/L :: 바닷물에는 1 리터마다 소금이 35 그램쯤 녹아 있어요. 이 말을 곱셈으로 바꾸는 것이 전부예요. // Seawater has about 35 grams of salt in each litre. The whole problem is turning that sentence into a multiplication.
$ 35 × 20 = 700 g :: 1 리터에 35 그램이니 20 리터면 스무 배, 700 그램이에요. 설탕 봉지보다 조금 가벼운 양이죠. // At 35 grams per litre, 20 litres needs twenty times that, 700 grams.
? 그럼 물 20 리터를 먼저 붓고 소금을 넣으면 될까요? // So do we pour in 20 litres of water and then add the salt?
: 그러면 20 리터를 조금 넘어 버려요. 소금을 먼저 녹인 다음 눈금까지 물을 채우는 것이 맞아요. 리터는 물이 아니라 다 만든 용액의 부피거든요. // Then you would go a little past 20 litres. Dissolve the salt first, then fill to the line. The litres are for the finished solution, not the water.
$ 700 g ÷ 16 L ≈ 44 g/L :: 며칠 지나 물이 줄었어요. 소금은 날아가지 않으니 물은 더 짜졌죠. 물고기에게는 위험해요. // Days pass and the water level drops. The salt cannot fly away, so the water is saltier, which is risky for the fish.
: 이때 소금물을 채우고 싶어지지만 참으세요. 떠난 것은 물뿐이니 민물만 돌려주면 처음 농도로 돌아와요. // You may want to top it up with salt water, but resist. Only water left, so add only fresh water and you are back where you began.
: 정리할게요. 농도는 용액 1 리터마다 몇 그램인지예요. 물이 드나들 때 용질은 그대로라는 것만 잡으면 길을 잃지 않아요. // To sum up, concentration is grams in each litre of solution. Hold on to the fact that the solute stays the same, and you will not get lost.
# 따뜻한 탄산음료는 왜 뿜을까 // Why does warm pop spray?
k 1,3
~gr [온도 (°C)~temperature (°C)] ; [물 1 L에 녹는 이산화 탄소 (g)~g of carbon dioxide per 1 L of water] ; 0,3.3 10,2.3 20,1.7 30,1.3
S 탄산음료의 톡 쏘는 맛은 물에 녹아 있는 이산화 탄소 기체 때문이에요. 그래프는 병뚜껑을 열어 둔 보통의 기압에서 물 1 L에 녹을 수 있는 이산화 탄소의 최대 양이에요. // Pop fizzes because carbon dioxide gas is dissolved in it. The graph shows the most carbon dioxide that 1 L of water can hold at ordinary air pressure, as when the bottle is open.
? 10 °C에서 이산화 탄소로 포화된 물 1 L를 30 °C로 데우면 기체가 몇 g 빠져나올까요? 입자의 움직임으로 까닭을 말해 보세요. // One litre of water is saturated with carbon dioxide at 10 °C. How many grams of gas come out if it is warmed to 30 °C? Explain using the motion of particles.
- 그래프에서 두 온도의 값을 읽는다 // Read the values at both temperatures on the graph
- 두 값의 차이가 더는 녹아 있지 못하는 양이다 // The difference is the amount that can no longer stay dissolved
- 데우면 기체 입자가 어떻게 되는지 떠올린다 // Recall what warming does to gas particles
> 10 °C: 2.3 g,   30 °C: 1.3 g :: 가로축의 온도에서 위로 올라가 선과 만나는 점을 읽어요. // Go up from each temperature on the horizontal axis to the line.
> 2.3 − 1.3 = 1.0 g :: 따뜻한 물은 1.3 g만 붙잡아 둘 수 있으니 나머지 1.0 g이 나와요. // Warm water can hold only 1.3 g, so the other 1.0 g comes out.
> 더 데움 → 입자가 더 빨리 움직임 → 물에서 벗어남 || warmer → faster particles → they escape the water :: 빨라진 기체 입자는 물 입자가 끌어당기는 힘을 이기고 거품이 되어 떠나요. // Faster gas particles overcome the pull of the water particles and leave as bubbles.
^ 그래프가 오른쪽으로 갈수록 내려가니 데우면 기체가 나오는 것이 맞아요. 답이 2.3보다 작은 것도 그럴듯해요. // The line falls to the right, so warming should release gas. The answer is also less than 2.3, as it must be.
? 강에 녹아 있는 산소도 이렇게 따뜻할수록 줄어요. 공장이 따뜻한 물을 강에 내보내면 송어가 왜 힘들어할까요? // Oxygen in a river also decreases as the water warms. Why do trout struggle when a factory releases warm water into the river?
> 물의 온도 ↑ → 녹은 산소 ↓ || warmer water → less dissolved oxygen :: 이산화 탄소처럼 산소도 따뜻한 물에 덜 녹아요. // Like carbon dioxide, oxygen dissolves less in warm water.
> 송어: 숨 쉴 산소가 모자람 || trout: not enough oxygen to breathe :: 송어는 아가미로 물에 녹은 산소를 받아들여요. 물 자체가 깨끗해도 숨 쉬기가 어려워져요. // Trout take in dissolved oxygen through their gills. Even if the water is clean, it becomes hard to breathe.
? 친구가 “데우면 설탕이 더 많이 녹으니 기체도 더 많이 녹는다”고 해요. 두 경우가 왜 다른지 입자로 설명해 보세요. // A friend says, “Warm water dissolves more sugar, so it must dissolve more gas.” Use particles to explain why the two cases differ.
> 설탕: 데우면 덩어리에서 더 잘 떨어져 나옴 || sugar: warming helps particles leave the solid :: 설탕 입자는 서로 붙어 있어서, 빨라진 물 입자가 떼어 내기 쉬워져요. // Sugar particles hold on to each other, and faster water particles pull them away more easily.
> 기체: 데우면 물 밖으로 더 잘 빠져나감 || gas: warming helps particles leave the water :: 기체 입자는 이미 떨어져 있어요. 빨라지면 물 밖으로 달아나기 쉬울 뿐이에요. // Gas particles are already apart. Moving faster only helps them escape the water.
! 무엇이든 데우면 더 많이 녹는다고 하기 → 설탕 같은 고체는 대개 그렇지만 기체는 반대로 덜 녹아요 // Everything dissolves better when warm → Most solids such as sugar do, but gases dissolve less
* 고체는 대개 데우면, 기체는 식히면 더 많이 녹아요. // Most solids dissolve more when warm, and gases dissolve more when cold.
---
: 여름날 차 안에 두었던 탄산음료를 열었다가 옷이 다 젖은 적 있나요? 냉장고에서 꺼낸 병은 얌전한데 말이에요. 범인을 찾아봐요. // Have you ever opened a can of pop left in a hot car and been soaked? A cold one behaves. Let's find the culprit.
: 톡 쏘는 맛의 주인공은 이산화 탄소라는 기체예요. 공장에서 억지로 물속에 밀어 넣은 거죠. 이 기체는 늘 밖으로 나가고 싶어 해요. // The fizz is carbon dioxide gas, forced into the water at the factory. That gas is always ready to get out.
$ 10 °C: 2.3 g   30 °C: 1.3 g :: 그래프를 읽어요. 물 1 리터가 10 도에서는 2.3 그램을 붙잡는데 30 도에서는 1.3 그램밖에 못 붙잡아요. // Read the graph. One litre holds 2.3 grams at 10 degrees, but only 1.3 at 30 degrees.
? 그럼 붙잡지 못한 1 그램은 어디로 갈까요? // So where does the extra 1 gram go?
$ 2.3 − 1.3 = 1.0 g → 거품 || 2.3 − 1.3 = 1.0 g → bubbles :: 거품이 되어 나와요. 병 속에 모여 있다가 뚜껑을 여는 순간 음료까지 밀고 나오는 거예요. // It comes out as bubbles. It gathers inside the closed bottle, and when you open the cap it pushes the drink out too.
: 까닭은 입자에 있어요. 데우면 입자가 빨라지죠. 신이 나서 뛰는 아이의 손을 붙잡고 있기 어려운 것처럼, 물도 빨라진 기체 입자를 놓치고 말아요. // The reason is in the particles. Warm particles move faster. Just as it is hard to hold the hand of an excited child, water loses its grip on fast gas particles.
: 여기서 조심하세요. 설탕은 따뜻한 물에 더 잘 녹아요. 그래서 무엇이든 데우면 잘 녹는다고 생각하기 쉬운데, 기체는 정반대예요. // Be careful here. Sugar dissolves better in warm water, so it is easy to think everything does. Gases do the opposite.
: 정리할게요. 고체는 대개 데우면, 기체는 식히면 더 많이 녹아요. 탄산음료는 차갑게 두고 천천히 여세요. // To sum up, most solids dissolve more when warm, and gases when cold. Keep your pop cold and open it slowly.
@g7-d
# 눈 쌓인 창고 지붕은 안전할까 // Is the snowy roof safe?
k 2,4
~roof 0.5 m ; 8 m × 5 m ; [창고~Shed]
S 오타와에 눈이 0.5 m 쌓였어요. 가로 8 m, 세로 5 m인 평평한 창고 지붕은 눈을 6000 kg까지 견디게 지었어요. 마른 눈은 1 m³에 약 100 kg, 녹다가 젖은 눈은 약 400 kg이에요. (어림값이에요.) // Half a metre of snow has fallen in Ottawa. A flat shed roof, 8 m by 5 m, was built to hold up to 6000 kg of snow. Dry snow is about 100 kg per m³, and wet, melting snow about 400 kg per m³. (These are rough values.)
? 마른 눈일 때와 젖은 눈일 때 지붕은 저마다 안전할까요? // Is the roof safe with dry snow? With wet snow?
- 지붕 위 눈의 부피를 구한다 // Find the volume of snow on the roof
- 1 m³의 질량을 곱해 눈의 질량을 구한다 // Multiply by the mass of 1 m³ to find the mass of snow
- 견딜 수 있는 6000 kg과 견준다 // Compare with the limit of 6000 kg
> 8 × 5 × 0.5 = 20 m³ :: 눈은 넓이가 지붕과 같고 높이가 0.5 m인 상자 모양이에요. // The snow is a box with the area of the roof and a height of 0.5 m.
> 마른 눈: 20 × 100 = 2000 kg || dry snow: 20 × 100 = 2000 kg :: 6000 kg보다 작으니 안전해요. // This is under 6000 kg, so it is safe.
> 젖은 눈: 20 × 400 = 8000 kg || wet snow: 20 × 400 = 8000 kg :: 6000 kg을 넘으니 위험해요. 두께는 같아도 물을 머금어 네 배나 무거워요. // This is over 6000 kg, so it is dangerous. The depth is the same, but the water makes it four times as heavy.
^ 젖은 눈의 질량은 마른 눈의 네 배여야 해요. 2000 × 4 = 8000, 맞아요. // Wet snow should have four times the mass of dry snow. 2000 × 4 = 8000, so it checks.
? 이 지붕은 젖은 눈이 몇 m 쌓일 때까지 견딜 수 있을까요? // How deep can wet snow get before this roof reaches its limit?
> 6000 ÷ 400 = 15 m³ :: 견딜 수 있는 질량을 부피로 바꿔요. // Change the mass limit into a volume.
> 15 ÷ (8 × 5) = 0.375 m :: 부피를 지붕의 넓이로 나누면 두께예요. 약 38 cm면 치워야 해요. // Divide the volume by the area of the roof to get the depth. At about 38 cm it must be cleared.
? 이웃집은 같은 크기인데 지붕이 가파른 삼각형이에요. 큰 눈이 와도 더 안전한 까닭을 두 가지 말해 보세요. // The house next door is the same size but has a steep triangular roof. Give two reasons why it is safer in heavy snow.
> 눈이 미끄러져 내림 → 하중 ↓ || snow slides off → smaller load :: 가파르면 눈이 많이 쌓이지 못해 힘이 작아져요. // On a steep roof less snow can pile up, so the force is smaller.
> 삼각형 뼈대 → 모양이 안 바뀜 || triangular frame → keeps its shape :: 삼각형은 세 변의 길이가 정해지면 찌그러지지 않아 누르는 힘을 양쪽 벽으로 잘 넘겨줘요. // A triangle cannot be pushed out of shape, so it passes the load well to the walls on both sides.
! 눈의 두께가 같으면 무게도 같다고 하기 → 젖은 눈은 물을 머금어 몇 배나 무거워요 // Snow of the same depth has the same weight → Wet snow holds water and can be several times heavier
* 하중은 두께만이 아니라 무엇이 쌓였는지까지 보고 셈해요. // To find a load, look at what is piled up, not just how deep it is.
---
: 겨울 아침, 창고 지붕에 눈이 무릎 높이까지 쌓였어요. 어제는 괜찮았는데 오늘 낮에 비가 온대요. 삽을 들고 올라가야 할까요? // On a winter morning the snow on the shed roof is knee-deep. Yesterday it was fine, but rain is coming today. Is it time to clear the roof?
$ 8 × 5 × 0.5 = 20 m³ :: 먼저 눈이 얼마나 되는지 봐요. 지붕 넓이에 두께를 곱하면 커다란 눈 상자, 20 세제곱미터예요. // First, how much snow is there? Multiply the area by the depth and you get a giant box of snow, 20 cubic metres.
$ 마른 눈 20 × 100 = 2000 kg || dry snow 20 × 100 = 2000 kg :: 보송보송한 눈이면 2000 킬로그램. 지붕은 6000까지 견디니 여유가 있어요. // If it is light and dry, that is 2000 kilograms. The roof can take 6000, so there is room to spare.
? 비가 눈에 스며들면 두께는 그대로인데 무엇이 달라질까요? // When rain soaks into the snow, the depth stays the same. What changes?
$ 젖은 눈 20 × 400 = 8000 kg || wet snow 20 × 400 = 8000 kg :: 질량이에요. 마른 수건과 물에 적신 수건을 들어 보면 알죠. 8000 킬로그램이면 지붕의 한계를 훌쩍 넘어요. // The mass. Lift a dry towel, then a soaked one, and you will feel it. At 8000 kilograms it is far past the limit.
: 그래서 비가 오기 전에 치워야 해요. 다만 지붕에 올라가는 것은 위험하니, 땅에서 긴 눈 갈퀴로 끌어내리거나 전문가를 부르는 것이 좋아요. // So clear it before the rain. But climbing on a roof is dangerous. Use a long roof rake from the ground, or call a professional.
: 눈은 늘 있는 무게가 아니라 왔다 갔다 하는 무게예요. 이런 것을 동하중이라고 하고, 설계하는 사람은 가장 나쁜 날을 생각해서 셈해요. // Snow is not always there. It comes and goes, so it is a live load, and designers plan for the worst day.
: 정리할게요. 얼마나 두꺼운지만 보지 말고 무엇이 쌓였는지도 보세요. 같은 두께라도 젖은 눈은 몇 배 무거워요. // To sum up, do not look only at how deep it is, but at what it is. At the same depth, wet snow is several times heavier.
# 흔들리지 않는 전망대 // A lookout tower that does not sway
k 4,1
~poly 4 [사각형: 찌그러짐~square: folds] ; 4x [대각선 하나: 버팀~one diagonal: holds] ; 3 [삼각형: 버팀~triangle: holds]
S 캠프에서 통나무로 전망대를 지어요. 옆면은 모두 네 면이고, 한 면마다 사각형 칸이 위아래로 둘 있어요. 그런데 밀면 흔들거려요. // At camp you build a lookout tower from logs. It has four sides, and each side has two square panels, one above the other. But it sways when pushed.
? 모든 칸이 찌그러지지 않게 하려면 대각선 통나무가 적어도 몇 개 필요할까요? 왜 그럴까요? // What is the least number of diagonal logs needed so that no panel can fold? Why?
- 사각형이 왜 찌그러지는지 생각한다 // Think about why a square folds
- 사각형 하나를 삼각형으로 바꾸는 데 필요한 수를 찾는다 // Find how many logs turn one square into triangles
- 칸의 수를 세어 곱한다 // Count the panels and multiply
> 사각형: 변의 길이는 그대로, 각만 바뀜 → 찌그러짐 || square: sides stay, angles change → folds :: 모서리가 경첩처럼 돌아가기 때문이에요. // The corners turn like hinges.
> 대각선 1개 → 삼각형 2개 || 1 diagonal → 2 triangles :: 삼각형은 세 변의 길이가 정해지면 각도 정해져서 움직이지 못해요. // Once a triangle's three sides are fixed, its angles are fixed too, so it cannot move.
> 4면 × 2칸 = 8칸 → 대각선 8개 || 4 sides × 2 panels = 8 panels → 8 diagonals :: 한 칸에 하나씩이면 모든 칸이 삼각형으로 나뉘어요. // With one in each panel, every panel is split into triangles.
^ 칸이 8개이고 대각선을 넣으면 삼각형이 16개가 돼요. 사각형으로 남은 칸이 없으니 충분해요. // There are 8 panels, and the diagonals make 16 triangles. No square is left over, so this is enough.
? 놀이터에 막대 다섯 개로 만든 오각형 틀과 여섯 개로 만든 육각형 틀이 있어요. 찌그러지지 않게 하려면 대각선이 저마다 몇 개 필요할까요? // A playground has a frame of five bars (a pentagon) and one of six bars (a hexagon). How many diagonals does each need so that it cannot fold?
> 오각형 → 삼각형 3개 → 대각선 2개 || pentagon → 3 triangles → 2 diagonals :: 한 꼭짓점에서 이웃하지 않은 두 꼭짓점으로 그으면 돼요. // From one corner, draw to the two corners that are not next to it.
> 육각형 → 삼각형 4개 → 대각선 3개 || hexagon → 4 triangles → 3 diagonals :: 변이 하나 늘 때마다 대각선도 하나 더 필요해요. 변의 수에서 3을 뺀 만큼이에요. // Each extra side needs one more diagonal, so the number is the sides minus 3.
? 아래층 한 칸은 드나드는 문이라 대각선을 넣을 수 없어요. 이 칸을 튼튼하게 할 다른 방법과, 전망대 전체가 넘어지지 않게 할 방법을 말해 보세요. // One lower panel is the doorway, so it cannot have a diagonal. Suggest another way to strengthen it, and a way to keep the whole tower from tipping.
> 모서리마다 작은 삼각형 판 || a small triangular plate in each corner :: 문은 비워 두면서 모서리의 각이 바뀌지 않게 붙잡아요. // This leaves the door open while keeping the corner angles from changing.
> 바닥을 넓게, 무거운 것은 아래에 || wide base, heavy things low :: 무게중심이 낮고 바닥이 넓으면 기울어도 무게중심이 바닥 밖으로 잘 나가지 않아요. // With a low centre of gravity and a wide base, it can lean more before the centre of gravity passes the edge of the base.
! 더 굵은 통나무를 쓰면 사각형도 안 찌그러진다고 하기 → 모서리가 돌아가는 것이 문제라서 삼각형으로 받쳐야 해요 // Thicker logs stop a square from folding → The turning corners are the problem, so brace it with triangles
* 흔들리는 사각형에는 대각선 하나. 삼각형은 모양이 바뀌지 않아요. // One diagonal for each wobbly square. Triangles keep their shape.
---
: 통나무로 멋진 전망대를 지었어요. 그런데 올라가니 배처럼 흔들흔들해요. 더 굵은 나무로 다시 지어야 할까요? // You built a fine log tower. But when you climb it, it rocks like a boat. Should you rebuild it with thicker logs?
$ 사각형: 변은 그대로, 각이 바뀜 || square: sides stay, angles change :: 문제는 굵기가 아니에요. 상자의 위아래를 떼고 옆으로 밀면 납작해지죠. 변의 길이는 그대로인데 모서리가 접히는 거예요. // Thickness is not the problem. Take a box, open both ends, and push it sideways. It goes flat. The sides keep their length, but the corners fold.
? 그럼 변이 몇 개인 모양이 절대로 접히지 않을까요? // So which shape can never fold?
$ 대각선 1개 → 삼각형 2개 || 1 diagonal → 2 triangles :: 삼각형이에요. 그래서 사각형에 대각선 하나만 넣어 주면 단단한 삼각형 두 개가 돼요. 다시 지을 필요가 없어요. // The triangle. So put one diagonal in a square and you have two rigid triangles. There is no need to rebuild.
$ 4 × 2 = 8 :: 옆면이 넷이고 한 면에 칸이 둘이니 모두 여덟 칸. 대각선도 여덟 개면 돼요. // Four sides with two panels each make eight panels, so eight diagonals will do.
: 둘레를 보세요. 공사장의 비계, 송전탑, 철교까지 온통 삼각형이에요. 가벼운 막대로도 튼튼해지는 비결이죠. // Look around. Scaffolding, power line towers and railway bridges are full of triangles. That is how thin bars become strong.
: 그런데 삼각형은 찌그러지는 것을 막아 줄 뿐이에요. 통째로 넘어지는 것은 다른 문제라서, 바닥을 넓게 하고 무거운 짐은 아래에 둬야 해요. // Triangles only stop folding, though. Tipping over is another matter. For that, make the base wide and keep heavy things low.
: 정리할게요. 흔들리는 사각형을 만나면 대각선을 하나 그어 삼각형으로 만들어 주세요. // To sum up, when you meet a wobbly square, draw one diagonal and turn it into triangles.
# 출렁다리에 알맞은 재료 고르기 // Choosing materials for a footbridge
k 3,1
~tab [재료~Material] | [누르는 힘에~When pushed] | [당기는 힘에~When pulled] ; [콘크리트~Concrete] | [강함~strong] | [약함~weak] ; [강철 줄~Steel cable] | [휘어 버림~bends away] | [강함~strong] ; [나무판~Wood planks] | [꽤 강함~fairly strong] | [꽤 강함~fairly strong]
S 계곡에 줄로 매단 보행자 다리를 놓아요. 양쪽에 높은 탑이 서고, 탑에서 내려온 줄이 바닥을 붙잡아요. 사람이 지나가면 바닥은 조금 휘어요. // A footbridge will hang across a gorge. A tall tower stands at each end, and cables from the towers hold up the deck. The deck bends a little when people cross.
? 탑, 줄, 바닥에는 저마다 어떤 힘이 생길까요? 표를 보고 알맞은 재료를 골라 보세요. // What internal forces act in the towers, the cables and the deck? Use the table to choose a material for each.
- 부분마다 눌리는지, 당겨지는지, 휘는지 정한다 // Decide whether each part is squeezed, pulled or bent
- 표에서 그 힘에 강한 재료를 찾는다 // Find a material in the table that is strong against that force
- 고른 까닭을 힘의 이름과 함께 말한다 // Give the reason, naming the force
> 탑: 위에서 눌림 → 압축력 → 콘크리트 || towers: pushed down → compression → concrete :: 줄에 걸린 무게가 탑을 아래로 눌러요. 누르는 힘에 강한 재료가 알맞아요. // The weight on the cables pushes the towers down, so choose a material that is strong when pushed.
> 줄: 양쪽으로 당겨짐 → 인장력 → 강철 줄 || cables: pulled at both ends → tension → steel cable :: 줄은 당기는 힘만 받을 수 있어요. 누르면 휘어 버려요. // A cable can only resist pulling. If pushed, it simply bends.
> 바닥: 위는 눌리고 아래는 당겨짐 → 나무판 || deck: top squeezed, bottom pulled → wood planks :: 휘면 두 힘이 함께 생기니 둘 다 어느 정도 견디는 재료가 좋아요. // Bending makes both forces at once, so choose a material that can take some of each.
^ 고른 재료를 하나씩 표에 다시 대 보세요. 받는 힘이 “약함”이나 “휘어 버림”인 칸에 걸린 부분이 없어요. // Check each choice against the table. No part faces a force where its material is “weak” or “bends away”.
? 바닥을 얇은 콘크리트만으로 만들자는 사람이 있어요. 어디가 먼저 갈라질까요? 어떻게 고치면 될까요? // Someone suggests a thin deck of plain concrete. Where would it crack first? How could you fix that?
> 아랫면: 인장력 → 콘크리트는 약함 || bottom: tension → concrete is weak :: 사람이 서면 아래로 휘면서 아랫면이 당겨져요. 거기서 먼저 갈라져요. // Under a person the deck bends down and its bottom is pulled apart, so it cracks there first.
> 아래쪽에 철근 넣기 || put steel bars near the bottom :: 당기는 힘은 강철이, 누르는 힘은 콘크리트가 맡게 나눠요. // Steel then takes the pulling and concrete the pushing.
? 다리를 줄 4개가 똑같이 나누어 매달아요. 전체 질량이 2000 kg이고, 줄 하나는 600 kg까지 견뎌요. 줄 하나가 끊어지면 어떻게 될까요? // Four cables share the bridge equally. The total mass is 2000 kg, and each cable can hold 600 kg. What happens if one cable snaps?
> 2000 ÷ 4 = 500 kg < 600 kg :: 네 줄이 모두 있을 때는 저마다 500 kg이라 안전해요. // With all four, each holds 500 kg, which is safe.
> 2000 ÷ 3 = 667 kg > 600 kg :: 셋이 나누면 한 줄이 견딜 수 있는 양을 넘어요. 나머지도 차례로 끊어질 수 있어요. // Shared by three, the load is more than one cable can hold, so the others may snap in turn.
> 더 튼튼한 줄이나 더 많은 줄 || stronger cables or more of them :: 하나가 끊어져도 버티게 여유를 두는 것이 안전한 설계예요. // A safe design leaves a margin, so that it holds even if one part fails.
! 가장 튼튼한 재료 하나로 모두 만들면 된다고 하기 → 부분마다 받는 힘이 달라서 그 힘에 맞는 재료를 골라요 // Just build everything from the one strongest material → Each part faces a different force, so match the material to the force
* 먼저 “눌리나, 당겨지나?”를 묻고 재료를 고르세요. // First ask, “Is it pushed or pulled?” Then choose the material.
---
: 계곡을 건너는 출렁다리 위에 서 있다고 상상해 보세요. 여러분의 무게는 지금 어디로 가고 있을까요? 그 길을 따라가면 재료가 정해져요. // Imagine standing on a hanging footbridge over a gorge. Where is your weight going right now? Follow its path and the materials choose themselves.
$ 사람 → 바닥 → 줄 → 탑 → 땅 || you → deck → cables → towers → ground :: 여러분이 바닥을 누르고, 바닥은 줄에 매달려 있고, 줄은 탑에 걸려 있고, 탑은 땅을 눌러요. // You push on the deck, the deck hangs from the cables, the cables hang from the towers, and the towers push on the ground.
$ 줄: 인장력   탑: 압축력 || cables: tension   towers: compression :: 줄은 양쪽에서 당겨지니 인장력이에요. 탑은 위에서 눌리니 압축력이고요. // The cables are pulled from both ends, so that is tension. The towers are pushed from above, so that is compression.
? 그럼 탑을 줄로 만들고 줄을 콘크리트로 만들면 어떻게 될까요? // So what if we built the towers from cable and the cables from concrete?
: 웃기죠. 줄로 만든 탑은 서 있지도 못하고, 콘크리트로 만든 줄은 당기자마자 갈라질 거예요. 재료마다 잘하는 일이 달라요. // Silly, isn't it? A tower of cable could not even stand, and a concrete cable would crack as soon as it was pulled. Each material has its own talent.
$ 바닥: 위 = 압축력, 아래 = 인장력 || deck: top = compression, bottom = tension :: 바닥은 조금 까다로워요. 휘면서 위는 눌리고 아래는 당겨지거든요. 두 가지를 모두 어느 정도 견디는 나무판이 알맞아요. // The deck is trickier. As it bends, the top is squeezed and the bottom is pulled. Wood planks can take some of both.
: 마지막으로 욕심을 하나 내요. 줄 하나가 끊어져도 버티게 만드는 거예요. 좋은 설계는 잘될 때가 아니라 잘못될 때를 생각해요. // One last wish. Make it hold even if one cable snaps. Good design thinks about what could go wrong, not only what goes right.
: 정리할게요. 재료를 고르기 전에 먼저 물어보세요. 여기는 눌리나요, 당겨지나요? // To sum up, before you choose a material, ask first. Is this part pushed or pulled?
@g7-e
# 어디부터 고쳐야 난방비가 줄까 // Where should we stop the heat loss?
k 2,4
~bars [어느 집에서 새는 열 (전체를 100으로)~Heat lost from one house (out of 100)] ; 🧱 [벽~Walls]=35 ; 🏠 [지붕~Roof]=30 ; 🪟 [창문~Windows]=20 ; 💨 [틈새~Gaps]=15
S 오타와의 한 가족이 겨울 난방비를 줄이려고 해요. 조사해 보니 열이 벽, 지붕, 창문, 틈새로 새고 있어요. 고치면 지붕은 새는 열이 절반으로, 창문도 절반으로, 틈새는 {1|5}로 줄어요. (숫자는 예로 든 값이에요.) // An Ottawa family wants to cut its winter heating bill. A survey shows heat escaping through the walls, roof, windows and gaps. Repairs would cut the loss through the roof to half, through the windows to half, and through the gaps to {1|5}. (The numbers are made up for this example.)
? 한 곳만 고친다면 지붕, 창문, 틈새 가운데 어디를 고쳐야 새는 열이 가장 많이 줄까요? // If they fix only one, the roof, the windows or the gaps, which saves the most heat?
- 곳마다 고친 뒤 얼마가 줄어드는지 구한다 // For each place, find how much less heat escapes after the repair
- 줄어든 양을 서로 견준다 // Compare the savings
- 어떤 열의 이동을 막은 것인지 말한다 // Name the kind of heat transfer each repair slows
> 지붕: 30 − 15 = 15 || roof: 30 − 15 = 15 :: 30의 절반만 새니 15가 줄어요. 지붕 밑의 단열재는 공기를 가두어 전도와 대류를 늦춰요. // Half of 30 still escapes, so 15 is saved. Insulation traps air and slows conduction and convection.
> 창문: 20 − 10 = 10 || windows: 20 − 10 = 10 :: 유리를 두 겹으로 하면 사이의 공기층이 전도를 늦춰요. // With two panes, the layer between them slows conduction.
> 틈새: 15 − 3 = 12 || gaps: 15 − 3 = 12 :: 15의 5분의 1인 3만 새요. 틈을 막으면 따뜻한 공기가 직접 빠져나가지 못해요. // Only one fifth of 15, which is 3, still escapes. Sealing gaps stops warm air from flowing out.
> 지붕 15 > 틈새 12 > 창문 10 || roof 15 > gaps 12 > windows 10 :: 한 곳만 고른다면 지붕이에요. // If they choose only one, it should be the roof.
^ 지붕을 고친 뒤 새는 열은 35 + 15 + 20 + 15 = 85예요. 100에서 15가 줄었으니 맞아요. // With the roof fixed, the loss is 35 + 15 + 20 + 15 = 85. That is 15 less than 100, so it checks.
? 고치는 돈이 지붕은 1500달러, 틈새는 60달러예요. 돈을 생각하면 무엇부터 해야 할까요? // Fixing the roof costs $1500, and sealing the gaps costs $60. Considering cost, what should come first?
> 지붕: 1500 ÷ 15 = 100달러 || roof: 1500 ÷ 15 = $100 :: 새는 열을 1만큼 줄이는 데 드는 돈이에요. // This is the cost of saving 1 part of the heat.
> 틈새: 60 ÷ 12 = 5달러 || gaps: 60 ÷ 12 = $5 :: 같은 효과에 훨씬 적은 돈이 들어요. 틈새부터 막고, 돈이 모이면 지붕을 고치면 좋아요. // The same saving costs far less. Seal the gaps first, then fix the roof when there is money.
? 지붕과 틈새를 모두 고쳤어요. 난방비가 새는 열에 비례한다면, 한 해 1000달러이던 난방비는 얼마가 될까요? 온실 기체와는 어떤 관계가 있을까요? // They fix both the roof and the gaps. If the bill is in proportion to the heat lost, what does a $1000 yearly bill become? How is this linked to greenhouse gases?
> 100 − 15 − 12 = 73 :: 새는 열이 처음의 73퍼센트가 됐어요. // The heat loss is now 73 percent of what it was.
> 1000 × 0.73 = 730달러 || 1000 × 0.73 = $730 :: 한 해에 270달러를 아껴요. // They save $270 a year.
> 태우는 천연가스 ↓ → 이산화 탄소 ↓ || less natural gas burned → less carbon dioxide :: 가스로 난방한다면 덜 태우는 만큼 온실 기체도 덜 나와요. // If the house is heated with gas, burning less also means less greenhouse gas.
! 가장 많이 새는 벽부터 무조건 고쳐야 한다고 하기 → 새는 양이 아니라 고쳐서 줄어드는 양과 드는 돈을 견줘요 // Always fix the walls first because they leak the most → Compare how much each repair saves and what it costs, not just how much leaks
* 얼마나 새는지보다 “고치면 얼마나 줄어드는지”를 물으세요. // Ask not only how much leaks, but how much a repair would save.
---
: 겨울에 집을 데우는 일은 구멍 난 양동이에 물을 붓는 것과 비슷해요. 더 세게 붓기 전에 구멍부터 막는 편이 낫겠죠? // Heating a house in winter is like pouring water into a leaky bucket. Before you pour faster, it makes sense to plug the holes.
$ 벽 35 · 지붕 30 · 창문 20 · 틈새 15 || walls 35 · roof 30 · windows 20 · gaps 15 :: 이 집의 구멍은 네 군데예요. 전체를 100으로 보면 벽이 35로 가장 크고, 틈새가 15로 가장 작아요. // This house has four leaks. Out of 100, the walls are the largest at 35, and the gaps are the smallest at 15.
? 그럼 가장 작은 틈새는 신경 쓰지 않아도 될까요? // So can we ignore the gaps, since they are the smallest?
$ 틈새 15 → 3 :  −12 || gaps 15 → 3 :  −12 :: 아니에요. 틈새는 막으면 거의 다 막혀요. 15가 3이 되니 12나 줄어들죠. 창문을 바꾸는 것보다 효과가 커요. // No. Gaps can be sealed almost completely. From 15 down to 3 saves 12, more than new windows would.
$ 지붕 30 → 15 :  −15 || roof 30 → 15 :  −15 :: 지붕은 절반으로 줄어 15를 아껴요. 하나만 고른다면 지붕이 이겨요. // Fixing the roof cuts its loss in half and saves 15. If you can choose only one, the roof wins.
: 그런데 지붕 공사는 비싸고, 틈새를 막는 테이프는 싸요. 진짜 살림에서는 돈까지 생각해야 하니 틈새부터 막는 것이 똑똑해요. // But roof work is expensive, and weather strips are cheap. In real life cost matters too, so sealing the gaps first is the smart move.
: 단열재가 열을 만드는 것은 아니에요. 털옷처럼 공기를 가두어 열이 떠나는 것을 늦출 뿐이에요. // Insulation does not make heat. Like a wool sweater, it traps air and slows the heat that is leaving.
: 정리할게요. 얼마나 새는지만 보지 말고, 고치면 얼마나 줄고 돈은 얼마나 드는지 함께 보세요. // To sum up, do not look only at how much leaks. Ask how much a repair saves and what it costs.
# 호숫가의 바람은 어디서 불까 // Which way does the lake breeze blow?
k 2,3
~gr [시각 (시)~time (hour)] ; [온도 (°C)~temperature (°C)] ; [땅~Land]= 2,16 8,19 14,31 20,22 24,17 | [호수~Lake]= 2,20 8,20 14,21 20,21 24,20
S 맑은 여름날, 온타리오호 바닷가 같은 모래밭에 놀러 갔어요. 그래프는 하루 동안 땅과 호수 물의 온도예요. // On a sunny summer day you visit a sandy beach on Lake Ontario. The graph shows the temperatures of the land and the lake water during the day.
? 오후 2시에 바람은 호수에서 땅으로 불까요, 땅에서 호수로 불까요? 대류로 설명해 보세요. // At 2 p.m., does the wind blow from the lake to the land or from the land to the lake? Explain with convection.
- 14시에 땅과 호수의 온도를 읽는다 // Read the land and lake temperatures at 14:00
- 어느 쪽 공기가 더 데워져 올라갈지 정한다 // Decide where the air is warmed more and rises
- 올라간 자리를 어느 쪽 공기가 채우는지 본다 // See which air moves in to take its place
> 땅 31 °C,   호수 21 °C || land 31 °C,   lake 21 °C :: 같은 햇빛을 받아도 모래는 빨리 뜨거워지고 물은 천천히 데워져요. // In the same sunlight, sand heats up quickly and water slowly.
> 땅 위의 공기: 데워짐 → 가벼워짐 → 올라감 || air over land: warmed → less dense → rises :: 데워진 공기는 입자 사이가 멀어져 같은 부피에서 더 가벼워요. // In warm air the particles are farther apart, so the same volume is lighter.
> 호수 위의 찬 공기가 채움 → 호수에서 땅으로 || cooler lake air moves in → lake to land :: 올라간 자리로 옆의 찬 공기가 들어와요. 이 흐름이 시원한 바람이에요. // Cooler air flows in from the side to fill the space. That flow is the refreshing breeze.
^ 여름 낮 물가에서 시원한 바람이 물 쪽에서 부는 것을 떠올려 보세요. 결과와 맞아요. // Think of a summer afternoon at the beach. The cool breeze comes off the water, which matches the result.
? 새벽 2시에는 바람의 방향이 어떻게 될까요? // What is the wind direction at 2 a.m.?
> 땅 16 °C < 호수 20 °C || land 16 °C < lake 20 °C :: 밤에는 땅이 빨리 식어 이제 호수가 더 따뜻해요. // At night the land cools quickly, and now the lake is warmer.
> 호수 위에서 올라감 → 땅에서 호수로 || air rises over the lake → land to lake :: 올라가는 곳이 바뀌었으니 바람의 방향도 거꾸로예요. // The air now rises over the lake, so the wind reverses.
? 하루에 두 번쯤 바람이 거의 멎는 때가 있어요. 그래프에서 몇 시쯤인지 찾고 까닭을 말해 보세요. // About twice a day the breeze nearly stops. Find roughly when on the graph, and explain why.
> 두 선이 만나는 곳: 약 9시, 약 21시 || where the lines cross: about 9:00 and 21:00 :: 땅과 호수의 온도가 같아지는 때예요. // These are the times when land and lake have the same temperature.
> 온도 차 0 → 대류를 일으킬 까닭이 없음 || no temperature difference → nothing drives convection :: 어느 쪽 공기도 더 가볍지 않으니 호수와 땅 때문에 부는 바람은 멎어요. // Neither side's air is lighter, so the breeze between lake and land stops.
! 더운 공기가 올라가면서 바람도 땅에서 호수로 분다고 하기 → 바람은 비어 가는 쪽으로 들어오니 낮에는 호수에서 땅으로 불어요 // Hot air rises over the land, so the wind blows out to the lake → Air flows in to replace the rising air, so by day it blows from the lake to the land
* 데워진 쪽에서 올라가고, 덜 데워진 쪽에서 바람이 불어와요. // Air rises where it is warmer, and the breeze comes from the cooler side.
---
: 한여름 모래밭에서 맨발로 뛰어 본 적 있나요? 모래는 발이 델 만큼 뜨거운데 물은 차가워요. 똑같은 해를 똑같은 시간 동안 받았는데 말이에요. // Have you ever run barefoot over a hot summer beach? The sand burns your feet, yet the water is cool, though both got the same sunshine for the same time.
$ 14시: 땅 31 °C,  호수 21 °C || 14:00: land 31 °C,  lake 21 °C :: 그래프도 그렇게 말해요. 오후 두 시에 땅은 31 도, 호수는 21 도. 물은 좀처럼 뜨거워지지 않아요. // The graph agrees. At two in the afternoon, the land is at 31 degrees and the lake at 21. Water is slow to heat up.
$ 땅 위 공기 ↑ 올라감 || air over land ↑ rises :: 뜨거운 모래가 바로 위의 공기를 데워요. 데워진 공기는 가벼워져 열기구처럼 올라가요. // The hot sand warms the air just above it. Warm air is lighter and rises like a hot-air balloon.
? 공기가 올라가고 나면 그 자리는 텅 빈 채로 있을까요? // When that air rises, does the space stay empty?
$ 호수 → 땅 || lake → land :: 아니죠. 호수 위의 찬 공기가 얼른 밀려 들어와요. 우리가 물가에서 맞는 시원한 바람이 바로 이거예요. // No. Cool air over the lake rushes in. That is the refreshing breeze you feel at the shore.
: 밤에는 이야기가 뒤집혀요. 땅은 빨리 식고 물은 천천히 식어서 이제 호수가 더 따뜻해요. 그래서 바람도 땅에서 호수로 불어요. // At night the story flips. Land cools quickly and water slowly, so now the lake is warmer and the wind blows from land to lake.
: 외울 필요는 없어요. 지금 어느 쪽이 더 따뜻한지만 물으면, 공기가 거기서 올라가고 바람은 반대쪽에서 온다는 것을 알 수 있어요. // There is nothing to memorize. Just ask which side is warmer now. Air rises there, and the breeze comes from the other side.
: 정리할게요. 더 따뜻한 쪽에서 공기가 올라가고, 덜 따뜻한 쪽에서 바람이 불어와요. // To sum up, air rises on the warmer side, and the breeze comes from the cooler side.
# 햇빛으로 데우는 캠핑 샤워 // A solar shower for camping
k 2,4,1
~gr [시간 (분)~time (minutes)] ; [물의 온도 (°C)~water temperature (°C)] ; [흰 봉지~White bag]= 0,20 10,22 20,24 30,26 | [검은 봉지~Black bag]= 0,20 10,26 20,32 30,38
S 캠핑장에서 물 10 L가 든 봉지를 햇볕에 두고 샤워할 물을 데워요. 흰 봉지와 검은 봉지에 똑같은 물을 넣고 30분 동안 온도를 쟀어요. // At a campsite you leave a bag with 10 L of water in the sun to warm it for a shower. A white bag and a black bag were filled with the same water and measured for 30 minutes.
? 두 봉지의 물은 1분에 몇 도씩 데워졌나요? 어떤 열의 이동 때문에 차이가 났을까요? // How many degrees per minute did the water in each bag warm? Which kind of heat transfer explains the difference?
- 30분 동안 올라간 온도를 읽는다 // Read how much the temperature rose in 30 minutes
- 시간으로 나누어 1분에 오른 온도를 구한다 // Divide by the time to get the rise per minute
- 다른 것은 색뿐이니 색이 무엇을 바꾸는지 생각한다 // Only the colour differs, so think about what colour changes
> 검은 봉지: (38 − 20) ÷ 30 = 0.6 °C/분 || black bag: (38 − 20) ÷ 30 = 0.6 °C/min :: 30분 동안 18도 올랐어요. // It rose by 18 degrees in 30 minutes.
> 흰 봉지: (26 − 20) ÷ 30 = 0.2 °C/분 || white bag: (26 − 20) ÷ 30 = 0.2 °C/min :: 6도만 올랐으니 검은 봉지의 3분의 1이에요. // It rose by only 6 degrees, a third as much.
> 햇빛 = 복사 → 검은색은 흡수, 흰색은 반사 || sunlight = radiation → black absorbs, white reflects :: 태양과 봉지 사이는 멀고 거의 비어 있어서 열은 복사로만 와요. 검은 겉면은 이 에너지를 더 많이 받아들여요. // The space between the Sun and the bag is mostly empty, so the energy comes by radiation. A black surface takes in more of it.
^ 검은 봉지의 선이 세 배 가파르게 올라가요. 0.6 ÷ 0.2 = 3, 맞아요. // The black bag's line rises three times as steeply. 0.6 ÷ 0.2 = 3, so it checks.
? 샤워하기 좋은 온도는 41 °C예요. 같은 빠르기로 데워진다면 20 °C 물이 든 검은 봉지를 햇볕에 몇 분 두어야 할까요? // A good shower is 41 °C. If the black bag keeps warming at the same rate, how many minutes will it take from 20 °C?
> 41 − 20 = 21 °C :: 올려야 할 온도예요. // This is the rise we need.
> 21 ÷ 0.6 = 35분 || 21 ÷ 0.6 = 35 min :: 1분에 0.6도씩 오르니 35분이에요. 실제로는 물이 뜨거워질수록 둘레로 열을 많이 빼앗겨 조금 더 걸려요. // At 0.6 degrees per minute it takes 35 minutes. In reality it takes a bit longer, because hotter water loses more heat to its surroundings.
? 북극의 눈 위에 검은 그을음이 앉으면 눈이 더 빨리 녹아요. 그러면 그 아래 어두운 땅이나 바다가 드러나요. 이 일이 왜 점점 빨라질 수 있는지 설명해 보세요. // When black soot settles on Arctic snow, the snow melts faster and uncovers dark land or sea. Explain why this process can speed itself up.
> 흰 눈 ↓ → 반사 ↓, 흡수 ↑ || less white snow → less reflected, more absorbed :: 하얀 봉지가 검은 봉지로 바뀐 셈이에요. // It is as if a white bag turned into a black one.
> 더 따뜻해짐 → 눈이 더 녹음 → 다시 처음으로 || warmer → more snow melts → back to the start :: 결과가 다시 원인이 되어 되풀이되니 점점 빨라질 수 있어요. // The result becomes the cause again, so the cycle can keep speeding up.
! 검은색은 열을 만들어 내는 색이라고 하기 → 검은 겉면은 오는 빛을 더 많이 흡수할 뿐이에요. 햇빛이 없으면 데워지지 않아요 // Black is a colour that makes heat → A black surface only absorbs more of the light that arrives. Without sunlight it does not warm up
* 햇빛의 열은 복사로 와요. 검은 것은 많이 받아들이고 흰 것은 되돌려 보내요. // The Sun's heat arrives by radiation. Dark surfaces take in more, and white ones send it back.
---
: 캠핑 사흘째, 드디어 샤워를 하고 싶어요. 그런데 전기도 가스도 없어요. 있는 것은 햇빛과 물 봉지 두 개뿐이에요. // It is day three of camping and you really want a shower. There is no electricity and no gas, just sunshine and two water bags.
$ 검정: 20 → 38 °C   흰색: 20 → 26 °C || black: 20 → 38 °C   white: 20 → 26 °C :: 똑같은 물을 똑같이 30 분 두었는데, 검은 봉지는 38 도, 흰 봉지는 26 도가 됐어요. 다른 것은 색뿐이에요. // The same water sat for the same 30 minutes, yet the black bag reached 38 degrees and the white one 26. Only the colour was different.
$ 18 ÷ 30 = 0.6 ,   6 ÷ 30 = 0.2 :: 1 분에 얼마나 오르는지 구해 봐요. 0.6 도와 0.2 도, 꼭 세 배 차이예요. // How much per minute? It is 0.6 and 0.2 degrees, exactly three times the difference.
? 검은색에는 뜨거운 물질이 들어 있는 걸까요? // Is there something hot inside the colour black?
: 아니에요. 어두운 방에 두면 어느 봉지도 데워지지 않아요. 검은 겉면은 오는 빛을 받아들이고 흰 겉면은 되돌려 보낼 뿐이에요. // No. In a dark room neither bag warms up at all. A black surface just takes in the light that arrives, while a white one sends it back.
$ 복사: 빈 공간도 지남 || radiation: crosses empty space :: 태양과 우리 사이는 거의 텅 비어 있어요. 닿아 있지도 않고 공기가 나르지도 않는데 열이 오는 길, 이것이 복사예요. // The space between us and the Sun is almost empty. Nothing touches and no air carries the heat. That is radiation.
: 이 원리로 눈 덮인 북극도 볼 수 있어요. 하얀 눈이 녹아 어두운 바다가 드러나면 햇빛을 더 많이 받아들이고, 그래서 더 녹아요. 커다란 흰 봉지가 검은 봉지로 바뀌는 셈이죠. // The same idea explains the snowy Arctic. When white snow melts and dark sea appears, more sunlight is absorbed, so more melts. A giant white bag is turning into a black one.
: 정리할게요. 햇빛의 열은 복사로 오고, 어두운 색은 받아들이고 밝은 색은 돌려보내요. // To sum up, the Sun's heat comes by radiation. Dark colours take it in, and light colours send it back.
`);
