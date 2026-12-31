/* Grade 7 심화 카드(DEP)와 중간·기말 심화 문제(DXQ). 형식은 js/apply.js 맨 위에. 실험 숫자는 문제를 위해 만든 값 */
(window.DEP = window.DEP || []).push(String.raw`
@g7-b
# 여름 호수에서 물고기가 떼로 죽은 까닭 // Why did the fish die in the summer lake?
k 2,3,4
~gr [비 온 뒤 날짜~days after the storm] ; [물에 녹은 산소 (mg/L)~dissolved oxygen (mg/L)] ; 0,9 3,11 6,8 9,4 12,2 15,5
S 큰비가 내려 밭의 비료가 호수로 씻겨 들어갔어요. 며칠 뒤 물이 초록색이 되었다가 다시 맑아졌는데, 12일째에 물고기가 떼로 떠올랐어요. 물고기는 대부분 산소가 5 mg/L보다 적으면 버티기 어려워요. // A storm washed fertilizer from farm fields into a lake. The water turned green, then cleared, and on day 12 many dead fish floated up. Most fish struggle when oxygen falls below 5 mg/L.
? 산소가 처음에는 늘었다가 크게 줄어든 까닭을 원인과 결과로 이어 설명해 보세요. // Explain as a chain of causes why the oxygen first rose and then fell so far.
- 그래프를 오르는 곳과 내리는 곳으로 나눈다 // Split the graph into the rise and the fall
- 각 구간에서 늘어난 생물이 생산자인지 분해자인지 정한다 // Decide whether producers or decomposers grew in each part
- 산소를 만드는 일과 쓰는 일을 견준다 // Compare making oxygen with using it
> 0~3일: 9 → 11 mg/L || days 0 to 3: 9 → 11 mg/L :: 비료의 양분으로 조류가 빨리 늘고, 광합성으로 산소를 내놓아요. 물이 초록색이 된 때예요. // Algae grow fast on the nutrients and release oxygen by photosynthesis. This is when the water turned green.
> 3~12일: 11 → 2 mg/L || days 3 to 12: 11 → 2 mg/L :: 양분이 떨어지자 조류가 죽고, 죽은 조류를 먹는 분해자가 크게 늘어 산소를 써 버려요. // When the nutrients run out the algae die. Decomposers feeding on them multiply and use up oxygen.
> 2 < 5 → 물고기가 숨을 못 쉼 || 2 < 5 → fish cannot breathe :: 비료가 물고기를 바로 해친 것이 아니라 산소를 거쳐 해쳤어요. // The fertilizer did not poison the fish directly. It harmed them through the oxygen.
^ 15일에 산소가 다시 오르는 것도 맞아요. 분해할 조류가 줄면 산소를 쓰는 분해자도 줄어요. // The rise on day 15 fits too. With fewer dead algae left, fewer decomposers use oxygen.
? 7일째에 산소가 6.5 mg/L인 것을 보고 "호수는 건강하다"고 해도 될까요? // On day 7 the oxygen is about 6.5 mg/L. Is it fair to say the lake is healthy?
> 값은 괜찮지만 줄어드는 중 || fine for now, but falling :: 한 번 잰 값보다 바뀌는 방향이 더 많은 것을 알려 줘요. 사흘에 4쯤씩 줄고 있어요. // The direction of change tells more than one reading. It is falling by about 4 every three days.
> 며칠 뒤 5 아래로 내려감 || below 5 within days :: 그래프를 이어 그리면 미리 알 수 있어요. // Extending the graph would have warned us.
? 물고기를 더 풀어 넣자는 의견과 물가에 풀과 나무를 심자는 의견이 있어요. 무엇이 다시 일어나는 것을 막을까요? // Some people want to restock the fish. Others want to plant grass and trees along the shore. Which prevents it from happening again?
> 물고기 풀기 → 원인은 그대로 || restock → cause remains :: 다음 큰비에 같은 일이 일어나요. // The next storm would repeat the story.
> 물가 식물 → 비료를 먼저 흡수 || shoreline plants → take up fertilizer first :: 뿌리가 양분을 붙잡아 사슬의 첫 고리를 끊어요. // Roots trap the nutrients and break the first link of the chain.
! 비료의 독 때문에 물고기가 죽었다고 하기 → 조류, 분해자, 산소를 차례로 거친 결과예요 // The fertilizer poisoned the fish → The effect passed through algae, decomposers and oxygen
* 생태계의 한 곳을 바꾸면 여러 단계를 거쳐 먼 곳에서 결과가 나타나요. // A change in one part of an ecosystem can show up far away, several steps later.
---
: 비가 그친 지 열이틀, 호수에 물고기가 떠올랐어요. 범인은 누구일까요? // Twelve days after the storm, dead fish floated on the lake. Who is to blame?
: 단서는 밭에서 씻겨 온 비료예요. 그런데 비료는 처음에 물고기가 아니라 조류를 키웠어요. // The first clue is fertilizer washed in from the fields. But at first it fed the algae, not the fish.
$ 9 → 11 mg/L :: 조류가 늘어 광합성을 많이 하니 산소가 오히려 늘었어요. // More algae meant more photosynthesis, so oxygen actually went up.
? 그럼 산소는 왜 갑자기 줄었을까요? // Then why did the oxygen suddenly drop?
$ 11 → 2 mg/L :: 양분이 떨어져 조류가 죽자 분해자가 잔치를 벌였어요. 분해자는 숨을 쉬며 산소를 써요. // The nutrients ran out and the algae died. Decomposers had a feast, and they use oxygen as they work.
: 산소가 바닥나니 물고기가 숨을 쉴 수 없었어요. 죽은 물고기를 다시 채워도 비료가 또 오면 소용없어요. // With the oxygen gone, the fish could not breathe. Restocking will not help if the fertilizer comes again.
: 정리할게요. 결과만 보지 말고, 생산자와 분해자와 산소를 한 줄로 이어 보세요. // To sum up, do not stop at the result. Link the producers, the decomposers and the oxygen in one chain.
# 늑대가 돌아오자 나무가 자랐다 // The wolves came back and the trees grew
k 2,4
~tab [해~Year] | [늑대~Wolves] | [큰사슴~Elk] | [어린 버드나무 키 (cm)~Young willow height (cm)] ; 0 | 0 | 1200 | 30 ; 5 | 25 | 800 | 60 ; 10 | 40 | 500 | 140
S 어느 공원에서 오래전에 사라진 늑대를 다시 풀어 주었어요. 표는 그 뒤 10년의 조사예요. 늑대는 버드나무를 먹지 않아요. // A park brought back wolves, which had been gone for many years. The table shows the next ten years. Wolves do not eat willows.
? 늑대가 버드나무를 자라게 한 셈이에요. 어떻게 그럴 수 있는지 자료로 설명해 보세요. // In a way, the wolves made the willows grow. Use the data to explain how.
- 먹이사슬을 그린다 // Draw the food chain
- 한 단계씩 늘었는지 줄었는지 화살표를 붙인다 // Mark each step as up or down
> 버드나무 → 큰사슴 → 늑대 || willow → elk → wolf :: 늑대와 버드나무 사이에 큰사슴이 있어요. // The elk stand between the wolves and the willows.
> 늑대 0 → 40, 큰사슴 1200 → 500 || wolves 0 → 40, elk 1200 → 500 :: 잡아먹히고 늑대를 피해 다니느라 큰사슴이 절반 아래로 줄었어요. // Elk were hunted and had to keep moving, so they fell to less than half.
> 버드나무 30 → 140 cm || willows 30 → 140 cm :: 새순을 뜯는 큰사슴이 줄어 버드나무가 자랄 틈이 생겼어요. // With fewer elk eating the shoots, the willows had time to grow.
^ 큰사슴이 줄어든 두 때에 모두 버드나무가 자랐어요. 순서가 설명과 맞아요. // The willows grew in both periods when elk fell, so the order fits the explanation.
? 버드나무가 자라면 비버와 물새에게는 어떤 일이 생길까요? // As the willows grow, what may happen to beavers and water birds?
> 비버의 먹이와 집 재료가 늘어남 || more food and building wood for beavers :: 비버는 버드나무로 댐을 지어요. // Beavers build dams from willow.
> 댐 → 연못 → 물새가 살 곳 || dam → pond → home for water birds :: 늑대의 영향이 먹이사슬 밖의 비생물 요소까지 이어져요. // The effect of the wolves reaches even the abiotic parts, such as ponds.
? 같은 10년 동안 겨울이 점점 따뜻해졌다는 것이 알려졌어요. "늑대 때문"이라는 결론은 어떻게 바뀌어야 할까요? // We learn that winters also got warmer during those ten years. How should the conclusion change?
> 따뜻한 겨울도 버드나무를 자라게 할 수 있음 || warmer winters can also help willows :: 원인일 수 있는 것이 둘이면 하나로 정할 수 없어요. // With two possible causes, we cannot choose just one.
> 늑대가 없는 비슷한 공원과 견주기 || compare with a similar park without wolves :: 날씨는 같고 늑대만 다른 곳이 공평한 비교예요. // A place with the same weather but no wolves gives a fair comparison.
! 늑대가 버드나무를 보살폈다고 하기 → 큰사슴이 줄어서 생긴 간접 효과예요 // Wolves take care of willows → It is an indirect effect of having fewer elk
* 맨 위 소비자가 바뀌면 생산자까지 차례로 바뀔 수 있어요. // A change at the top of a food chain can pass all the way down to the producers.
---
: 늑대는 고기만 먹어요. 그런데 늑대가 돌아온 공원에서 버드나무가 쑥쑥 자랐어요. // Wolves eat only meat. Yet in the park where they returned, the willows shot up.
$ 버드나무 → 큰사슴 → 늑대 || willow → elk → wolf :: 비밀은 둘 사이에 있는 큰사슴이에요. 큰사슴은 버드나무의 새순을 좋아해요. // The secret is the elk in between. Elk love to eat young willow shoots.
? 늑대가 늘면 큰사슴은, 또 버드나무는 어떻게 될까요? // If wolves increase, what happens to the elk, and then to the willows?
$ 1200 → 500 :: 큰사슴은 절반보다 적어졌고, 남은 큰사슴도 한곳에 오래 머물지 못했어요. // The elk fell to less than half, and those left could not stay long in one place.
$ 30 → 140 cm :: 뜯기지 않은 버드나무는 네 배 넘게 자랐어요. // Left alone, the willows grew to more than four times their height.
: 하지만 과학자는 여기서 멈추지 않아요. 날씨도 함께 바뀌었다면 늑대가 없는 공원과 견주어야 해요. // But scientists do not stop here. If the weather changed too, they compare with a park that has no wolves.
: 정리할게요. 먹이사슬에서는 바로 옆만 보지 말고, 두 칸 떨어진 곳의 영향도 찾아보세요. // To sum up, in a food chain, look for effects two steps away, not just next door.
@g7-c
# 녹으면 부피는 어디로 갔을까 // Where did the volume go?
k 1,3
~tab [섞은 것~Mixture] | [따로 잰 부피의 합~Volumes added] | [섞은 뒤 부피~Volume after mixing] | [섞은 뒤 질량~Mass after mixing] ; [물 50 mL + 설탕 50 g~Water 50 mL + sugar 50 g] | 81 mL | 80 mL | 100 g ; [구슬 50 mL + 모래 50 mL~Marbles 50 mL + sand 50 mL] | 100 mL | 82 mL | 205 g
S 지우는 물에 설탕을 녹인 뒤 부피가 조금 줄어든 것을 보고 "설탕의 일부가 사라졌다"고 했어요. 녹인 뒤의 질량은 100 g이었고, 물 50 mL의 질량은 50 g이에요. // Jiwoo dissolved sugar in water and saw the volume shrink a little. "Some sugar disappeared," Jiwoo said. The mass after mixing was 100 g, and 50 mL of water has a mass of 50 g.
? 지우의 말이 맞는지 질량으로 확인하고, 부피가 줄어든 까닭을 입자로 설명해 보세요. // Use mass to test Jiwoo's idea, and explain the smaller volume with particles.
- 사라졌는지는 부피가 아니라 질량으로 따진다 // Test "disappeared" with mass, not volume
- 구슬과 모래를 큰 입자와 작은 입자의 모형으로 쓴다 // Use marbles and sand as a model of big and small particles
> 50 + 50 = 100 g :: 섞기 전과 뒤의 질량이 같으니 아무것도 사라지지 않았어요. // The mass is the same before and after, so nothing disappeared.
> 구슬 모형: 100 → 82 mL || marble model: 100 → 82 mL :: 모래가 구슬 사이의 빈틈으로 들어가서 부피가 줄어요. // Sand slips into the spaces between the marbles, so the total volume is smaller.
> 물과 설탕: 81 → 80 mL || water and sugar: 81 → 80 mL :: 입자 사이에도 빈틈이 있어, 물 입자와 설탕 입자가 서로의 틈을 채워요. // Particles have spaces between them too, and water and sugar particles fill each other's gaps.
^ 질량은 그대로인데 부피만 줄었으니, 같은 입자가 더 촘촘히 모인 것이라는 설명과 맞아요. // Mass stayed the same while volume shrank, which fits the same particles being packed closer.
? 구슬 모형이 설탕물과 다른 점은 무엇일까요? // How is the marble model different from real sugar water?
> 구슬과 모래는 멈춰 있음 || marbles and sand sit still :: 진짜 입자는 늘 움직여서 저절로 고르게 퍼져요. // Real particles always move and spread out evenly on their own.
> 구슬과 모래는 서로 끌어당기지 않음 || marbles and sand do not attract :: 물 입자는 설탕 입자를 끌어당겨 떼어 내요. // Water particles attract sugar particles and pull them apart.
? 설탕물을 저울 위에 두고 하루 뒤에 재니 97 g이 되었어요. 이번에는 무엇이 줄었고, 어떻게 확인할까요? // A day later the sugar water on the scale reads 97 g. What was lost this time, and how could you check?
> 100 − 97 = 3 g의 물이 증발 || 100 − 97 = 3 g of water evaporated :: 뚜껑이 없어 물 입자가 공기로 날아갔어요. // With no lid, water particles escaped into the air.
> 뚜껑을 덮고 다시 재기 || repeat with a lid :: 뚜껑을 덮었을 때 100 g 그대로라면 증발 때문이에요. // If it stays at 100 g with a lid, evaporation was the cause.
! 부피가 줄었으니 물질이 사라졌다고 하기 → 물질의 양은 질량으로 따져요 // Less volume means some matter vanished → Use mass to judge the amount of matter
* 녹을 때 질량은 더해지지만, 부피는 꼭 더해지지 않아요. // When things dissolve, masses add up, but volumes may not.
---
: 물에 설탕을 녹였더니 부피가 예상보다 조금 작아요. 설탕이 사라진 걸까요? // Sugar dissolves in water and the volume is a little smaller than expected. Did some sugar vanish?
$ 50 + 50 = 100 g :: 저울에 올리면 바로 알 수 있어요. 물과 설탕의 질량이 고스란히 남아 있어요. // A scale gives the answer. All the mass of the water and the sugar is still there.
? 질량은 그대로인데 부피는 왜 줄었을까요? // If the mass is the same, why is the volume smaller?
: 구슬이 든 통에 모래를 부어 보세요. 모래가 구슬 사이로 쏙쏙 들어가죠. // Pour sand into a jar of marbles. The sand slips right in between them.
$ 100 → 82 mL :: 더하면 백인데 섞으면 팔십이예요. 빈틈이 채워졌기 때문이에요. // Added up it should be 100, but mixed it is 82, because the gaps were filled.
: 물과 설탕의 입자 사이에도 이런 빈틈이 있어요. 다만 진짜 입자는 스스로 움직이고 서로 끌어당겨요. // Water and sugar particles have gaps like this too. But real particles move on their own and attract each other.
: 정리할게요. 물질이 사라졌는지 궁금하면 부피가 아니라 질량을 재세요. // To sum up, if you wonder whether matter has vanished, measure mass, not volume.
# 네 가지가 섞인 가루를 하나도 잃지 않고 나누기 // Separating a four-part mixture without losing any
k 2,4
~tab [물질~Substance] | [자석에 붙음~Magnetic] | [물에 녹음~Dissolves in water] | [물에 뜸~Floats] | [넣은 양~Amount used] ; [철가루~Iron filings] | O | X | X | 12 g ; [소금~Salt] | X | O | X | 20 g ; [모래~Sand] | X | X | X | 30 g ; [코르크 가루~Cork bits] | X | X | O | 3 g
S 철가루, 소금, 모래, 코르크 가루가 한 그릇에 섞였어요. 네 가지를 모두 마른 상태로 되찾아야 해요. // Iron filings, salt, sand and cork bits are mixed in one bowl. You must recover all four, dry.
? 가장 알맞은 순서를 정하고, 단계마다 어떤 성질을 쓰는지 말해 보세요. // Choose the best order and name the property used at each step.
- 물을 넣기 전에 할 일을 먼저 찾는다 // Find what should be done before adding water
- 단계마다 한 가지 물질만 다르게 움직이는 성질을 고른다 // At each step, pick a property that sets one substance apart
> 1 자석으로 철가루 12 g || 1 magnet: iron, 12 g :: 물을 넣으면 철이 젖어 녹슬 수 있으니 마른 상태에서 먼저 해요. // Do this dry and first, because wet iron can rust.
> 2 물을 넣고 코르크 걷기 3 g || 2 add water, skim cork, 3 g :: 코르크는 뜨고, 모래는 가라앉고, 소금은 녹아서 세 가지가 한꺼번에 갈라져요. // Cork floats, sand sinks and salt dissolves, so one step sorts all three.
> 3 거르기로 모래 30 g || 3 filter: sand, 30 g :: 녹은 소금은 거름종이를 지나가고 모래는 남아요. // Dissolved salt passes through the paper and sand stays.
> 4 증발로 소금 20 g || 4 evaporate: salt, 20 g :: 물만 날아가고 소금이 남아요. // Only the water leaves and the salt stays.
^ 12 + 3 + 30 + 20 = 65 g이면 하나도 잃지 않았어요. // If the total is 12 + 3 + 30 + 20 = 65 g, nothing was lost.
? 되찾은 모래가 31.5 g이었어요. 모래가 늘어난 걸까요? // The recovered sand was 31.5 g. Did the sand grow?
> 덜 말랐거나 소금물이 남음 || still wet, or salt water left in it :: 넣은 것보다 많으면 다른 것이 섞여 있다는 뜻이에요. // More than you put in means something else is mixed in.
> 맑은 물로 헹구고 완전히 말리기 || rinse with clean water and dry fully :: 헹군 물도 소금물에 더해야 소금을 잃지 않아요. // Add the rinse water to the salt water so no salt is lost.
? 소금 대신 설탕이 섞였다면 마지막 단계를 센 불로 해도 될까요? // If sugar were used instead of salt, could you use strong heat for the last step?
> 센 불 → 설탕이 탐 || strong heat → sugar burns :: 타면 다른 물질이 되어 되찾을 수 없어요. // Burning turns it into another substance.
> 낮은 온도에서 천천히 증발 || evaporate slowly at low heat :: 분리 방법은 물질이 변하지 않게 골라야 해요. // A separation method must not change the substance.
! 처음부터 물을 붓기 → 마른 철을 먼저 빼야 녹슬지 않아요 // Adding water first → Take out the dry iron first so it does not rust
* 분리의 순서는 "다음 단계가 망치지 않을 것"을 기준으로 정해요. // Order the steps so that no step spoils the next one.
---
: 철가루와 소금과 모래와 코르크가 한 그릇에 섞였어요. 탐정처럼 하나씩 불러내 볼까요? // Iron, salt, sand and cork are mixed in one bowl. Let's call them out one at a time, like detectives.
? 물부터 부어도 될까요? // Is it a good idea to pour in water first?
: 아니에요. 철은 젖으면 녹슬 수 있으니 마른 상태에서 자석으로 먼저 꺼내요. // No. Wet iron can rust, so lift it out dry with a magnet first.
: 이제 물을 부어요. 코르크는 뜨고, 모래는 가라앉고, 소금은 녹아요. 한 번에 세 가지가 갈라졌어요. // Now add water. The cork floats, the sand sinks and the salt dissolves. One step sorts all three.
: 코르크를 걷고, 모래를 거르고, 남은 소금물을 증발시켜요. // Skim off the cork, filter out the sand, and evaporate the salt water that is left.
$ 12 + 3 + 30 + 20 = 65 g :: 마지막으로 모두 더해서 처음과 같은지 확인해요. // Finally, add everything up and compare with the start.
: 정리할게요. 어떤 성질을 쓸지와 함께, 어떤 순서로 쓸지도 생각하세요. // To sum up, think about which property to use, and also about the order.
@g7-d
# 다리는 가운데가 가장 약할까 // Is a bridge weakest in the middle?
k 2,3,4
~tab [트럭의 자리 (왼쪽 끝에서)~Truck position (from left end)] | [왼쪽 기둥이 받는 힘~Left support force] | [오른쪽 기둥이 받는 힘~Right support force] ; 0 m | 40 000 N | 0 N ; 5 m | 30 000 N | 10 000 N ; 10 m | 20 000 N | 20 000 N ; 15 m | 10 000 N | ?
S 길이 20 m인 다리가 양쪽 끝의 기둥 두 개로 버텨요. 무게 40 000 N인 트럭이 왼쪽에서 오른쪽으로 천천히 건너요. 다리 자체의 무게는 빼고 생각해요. // A 20 m bridge rests on a support at each end. A 40 000 N truck crosses slowly from left to right. Ignore the weight of the bridge itself.
? 규칙을 찾아 빈칸을 채우고, 기둥 하나는 얼마까지 버티게 만들어야 하는지 정해 보세요. // Find the pattern, fill in the blank, and decide how much force each support must be able to take.
- 두 기둥이 받는 힘의 합을 살핀다 // Look at the sum of the two support forces
- 트럭이 5 m 갈 때마다 바뀌는 양을 찾는다 // Find the change for every 5 m
> 30 000 + 10 000 = 40 000 N :: 어느 줄에서나 합은 트럭의 무게와 같아요. 기둥 둘이 짐을 나누어 받쳐요. // The sum in every row equals the truck's weight. The two supports share the load.
> 40 000 − 10 000 = 30 000 N :: 트럭이 오른쪽에 가까우니 오른쪽 기둥이 더 많이 받쳐요. // The truck is nearer the right end, so the right support carries more.
> 기둥 하나가 40 000 N 전부 || one support takes all 40 000 N :: 트럭이 기둥 바로 위에 있을 때가 가장 힘들어요. 반씩만 버티게 만들면 무너져요. // The worst case is the truck right above a support. A support built for half the load would fail.
^ 0 m와 20 m는 서로 거울처럼 같아야 해요. 규칙대로 하면 20 m에서 오른쪽이 40 000 N이 되어 맞아요. // The two ends should mirror each other. The pattern gives 40 000 N on the right at 20 m, as expected.
? 그런데 다리의 바닥판은 트럭이 가운데 있을 때 가장 많이 휘어요. 바닥판 위쪽과 아래쪽에는 어떤 힘이 생길까요? // The deck, however, bends most when the truck is in the middle. What internal forces act on its top and bottom?
> 위쪽은 압축력, 아래쪽은 인장력 || top: compression, bottom: tension :: 아래로 휘면 위는 눌리고 아래는 당겨져요. // As it sags, the top is squeezed and the bottom is stretched.
> 콘크리트는 당기면 약함 → 아래에 철근 || concrete is weak in tension → steel in the bottom :: 재료의 약한 곳을 다른 재료로 채워요. // One material covers the weakness of the other.
? 가운데에 기둥을 하나 더 세우면 무엇이 좋아지고, 무엇을 더 따져야 할까요? // If a third support is added in the middle, what improves, and what else must be considered?
> 기둥 사이가 10 m로 줄어 덜 휨 || gaps shrink to 10 m, less sagging :: 받침 사이가 짧을수록 바닥판이 적게 휘어요. // A shorter gap bends less.
> 배가 다니는 길, 물살, 비용 || boats, currents, cost :: 튼튼함만이 아니라 쓰임새와 환경도 함께 따져요. // Strength is not the only thing. Use and environment matter too.
! 기둥은 언제나 짐을 반씩 나눈다고 하기 → 짐이 가까운 기둥이 더 많이 받쳐요 // Supports always share the load equally → The support nearer the load carries more
* 구조물은 평균이 아니라 가장 힘든 순간에 맞추어 만들어요. // Design a structure for its worst moment, not for the average.
---
: 트럭 한 대가 다리를 건너고 있어요. 다리를 받치는 기둥 둘은 똑같이 힘들까요? // A truck is crossing a bridge. Do the two supports work equally hard?
$ 30 000 + 10 000 = 40 000 N :: 두 기둥이 받는 힘을 더하면 언제나 트럭의 무게예요. // Add the two support forces and you always get the weight of the truck.
? 그럼 트럭이 한쪽 기둥 바로 위에 있으면 어떻게 될까요? // So what happens when the truck is right above one support?
: 그 기둥이 혼자 다 받쳐요. 그래서 기둥마다 트럭 전체를 버틸 만큼 튼튼해야 해요. // That support carries everything. So each one must be strong enough for the whole truck.
: 바닥판은 달라요. 트럭이 가운데 있을 때 가장 많이 휘어요. // The deck is different. It bends most when the truck is in the middle.
: 휘어진 판의 위쪽은 눌리고 아래쪽은 당겨져요. 당기는 힘에 약한 콘크리트 아래쪽에 철근을 넣는 까닭이에요. // The top of a bent deck is squeezed and the bottom is stretched. That is why steel goes into the bottom of concrete, which is weak when pulled.
: 정리할게요. 부분마다 가장 힘든 순간이 달라요. 그 순간을 찾아 그에 맞게 설계하세요. // To sum up, each part has its own worst moment. Find it and design for it.
# 높은 건물이 바람에 버티는 법 // How tall buildings stand up to wind
k 1,2,4
~tab [모형~Model] | [높이~Height] | [바닥 너비~Base width] | [넘어진 바람 (선풍기 단계)~Fan level that tipped it] | [쓴 재료~Material used] ; A | 60 cm | 10 cm | 2 | 80 g ; B | 60 cm | 20 cm | 4 | 110 g ; C | 60 cm | 10 cm [+ 바닥에 추~+ weight at base] | 4 | 180 g ; D | 30 cm | 10 cm | 4 | 45 g
S 한 모둠이 종이로 건물 모형 네 개를 만들고 선풍기 바람을 1단계부터 올리며 넘어질 때를 보았어요. // A group built four paper towers and turned up a fan from level 1 until each one tipped over.
? A와 견주어 B, C, D가 저마다 더 안정된 까닭을 말하고, 60 cm 건물에 가장 알맞은 것을 골라 보세요. // Compared with A, explain why B, C and D are each more stable. Then choose the best design for a 60 cm building.
- 한 번에 한 가지만 다른 모형끼리 견준다 // Compare models that differ in one way
- 무게중심과 바닥 너비로 까닭을 말한다 // Use centre of gravity and base width to explain
> B: 바닥 10 → 20 cm || B: base 10 → 20 cm :: 바닥이 넓으면 더 많이 기울어야 무게중심이 바닥 밖으로 나가요. // With a wider base, it must tilt farther before its centre of gravity passes the edge.
> C: 바닥에 추 || C: weight at the base :: 무게중심이 낮아지고 무거워져 바람이 넘기기 어려워요. // The centre of gravity is lower and the tower is heavier, so wind tips it less easily.
> D: 높이 60 → 30 cm || D: height 60 → 30 cm :: 바람을 받는 넓이가 줄고 무게중심도 낮아요. 하지만 필요한 높이가 아니에요. // Less area catches the wind and the centre of gravity is low, but it is not tall enough.
> 60 cm 가운데 B가 재료 110 g으로 가장 적음 || of the 60 cm towers, B needs least, 110 g :: 같은 4단계를 버티면서 C보다 70 g을 아껴요. // It also reaches level 4 and saves 70 g compared with C.
^ B와 C가 모두 4단계예요. 재료의 양을 견주어야 고를 수 있으니 기준을 둘 쓴 것이 맞아요. // B and C both reach level 4, so a second criterion, material, is needed to choose.
? 땅값이 비싸 바닥을 넓힐 수 없는 도시라면 어떤 방법이 있을까요? // In a city where land is expensive and the base cannot be wider, what could be done?
> 땅속 깊이 기초를 묻기 || deep foundations :: C처럼 아래를 무겁게 하고 땅이 붙잡게 해요. // Like C, this puts weight low down, and the ground holds it.
> 위로 갈수록 가늘게 || make it narrower toward the top :: 바람을 받는 넓이도 줄고 무게중심도 낮아져요. // This cuts the wind area at the top and lowers the centre of gravity.
? 이 실험만으로 "B가 A보다 두 배 튼튼하다"고 해도 될까요? // Do these tests show that B is "twice as strong" as A?
> 단계 숫자는 바람의 힘이 아님 || a level number is not a force :: 4단계 바람이 2단계의 꼭 두 배라는 보장이 없어요. // Level 4 may not be exactly double level 2.
> 잰 것은 튼튼함이 아니라 안정성 || stability was tested, not strength :: 넘어지는 것과 부서지는 것은 달라요. // Tipping over and breaking are different failures.
! 무거우면 무조건 안정되다고 하기 → 무게가 어디에 있는지가 중요해요 // Heavier is always more stable → Where the weight sits is what matters
* 낮은 무게중심, 넓은 바닥, 적은 바람 넓이가 안정을 만들어요. // A low centre of gravity, a wide base and little wind area make a structure stable.
---
: 종이로 만든 건물 네 채가 선풍기 앞에 섰어요. 누가 끝까지 버틸까요? // Four paper towers stand in front of a fan. Which will last?
: 가장 먼저 넘어진 것은 에이예요. 높은데 바닥은 좁죠. // Tower A fell first. It is tall, but its base is narrow.
: 바닥을 두 배로 넓힌 비는 훨씬 잘 버텼어요. 무게중심이 바닥 밖으로 나가기 어렵기 때문이에요. // Tower B, with a base twice as wide, did much better. Its centre of gravity does not easily pass the edge.
? 바닥을 넓힐 땅이 없으면 어떻게 할까요? // What if there is no room for a wider base?
: 시처럼 아래쪽을 무겁게 해요. 진짜 건물은 땅속 깊이 기초를 묻어요. // Make the bottom heavy, like tower C. Real buildings have foundations deep in the ground.
$ 180 − 110 = 70 g :: 하지만 비와 시가 똑같이 버틴다면, 재료를 칠십 그램 덜 쓰는 비가 나아요. // But if B and C resist equally, B is better because it uses 70 grams less.
: 정리할게요. 안정되게 만드는 방법은 여럿이에요. 쓸 수 있는 땅과 재료를 따져 골라요. // To sum up, there are several ways to make a structure stable. Choose by the land and materials you have.
@g7-e
# 두 물을 섞으면 몇 도가 될까 // What temperature will the mixture be?
k 1,2
~tab [섞은 것~Mixture] | [뜨거운 물~Hot water] | [찬물~Cold water] | [섞은 뒤~After mixing] ; 1 | 100 mL, 80 °C | 100 mL, 20 °C | 50 °C ; 2 | 100 mL, 80 °C | 200 mL, 20 °C | 40 °C ; 3 | 100 mL, 80 °C | 300 mL, 20 °C | ?
S 욕조에 뜨거운 물과 찬물을 섞으려고 해요. 먼저 작은 컵으로 세 번 섞어 보았어요. 밖으로 새는 열은 거의 없게 했어요. // You want to mix hot and cold water for a bath. First you test with small cups, letting almost no heat escape.
? 규칙을 찾아 셋째 컵의 온도를 예측해 보세요. // Find the rule and predict the temperature of the third cup.
- 뜨거운 물이 잃은 열과 찬물이 얻은 열이 같다고 본다 // The heat lost by the hot water equals the heat gained by the cold
- 온도 차 60 °C를 물의 양에 따라 나눈다 // Share out the 60 °C difference by amount of water
> 80 − 20 = 60 °C :: 두 물의 온도 차예요. 이 차이가 물 전체에 나누어져요. // This is the difference between them, and it is shared over all the water.
> 2번: 60 ÷ 3 = 20, 20 + 20 = 40 °C || cup 2: 60 ÷ 3 = 20, 20 + 20 = 40 °C :: 물이 모두 세 몫이라 찬물은 셋으로 나눈 하나만큼 올라가요. 잰 값과 맞아요. // There are three equal parts of water, so the cold rises by one third. This matches the data.
> 3번: 60 ÷ 4 = 15, 20 + 15 = 35 °C || cup 3: 60 ÷ 4 = 15, 20 + 15 = 35 °C :: 이번에는 물이 네 몫이에요. // This time there are four parts.
^ 찬물이 많아질수록 50, 40, 35로 20 °C에 가까워져요. 20 아래로 내려가는 일은 없어요. // With more cold water the result goes 50, 40, 35, moving toward 20 °C but never below it.
? 실제로 섞었더니 35 °C가 아니라 33 °C였어요. 열은 어디로 갔을까요? // When you try it, the result is 33 °C, not 35 °C. Where did the heat go?
> 컵과 공기로 이동 || to the cup and the air :: 열은 물끼리만 옮겨 가지 않고 닿은 것 모두로 전도되고, 표면에서 공기로도 나가요. // Heat moves into everything the water touches and from the surface into the air.
> 스티로폼 컵과 뚜껑 쓰기 || use a foam cup and lid :: 전도와 대류를 줄이면 예측에 가까워져요. // Less conduction and convection brings it closer to the prediction.
? 80 °C 물 한 컵과 35 °C 욕조 물 200 L 가운데 열에너지가 더 많은 것은 무엇일까요? // Which has more thermal energy: a cup of water at 80 °C, or 200 L of bath water at 35 °C?
> 욕조 물 || the bath water :: 온도는 낮아도 움직이는 입자가 수백 배나 많아요. // It is cooler, but it has hundreds of times more moving particles.
> 온도 ≠ 열에너지 || temperature ≠ thermal energy :: 온도는 입자 하나의 평균 움직임, 열에너지는 모두를 합친 것이에요. // Temperature is about the average particle. Thermal energy is the total.
! 온도끼리 더하거나 언제나 가운데라고 하기 → 물의 양에 따라 많은 쪽에 가까워져요 // Add the temperatures, or always take the middle → The result is closer to the larger amount
* 잃은 열과 얻은 열이 같고, 온도는 양이 많은 쪽에 가까워져요. // Heat lost equals heat gained, and the temperature ends up closer to the larger amount.
---
: 욕조 물이 너무 뜨거워요. 찬물을 얼마나 섞어야 할까요? 컵으로 먼저 실험해 봐요. // The bath is too hot. How much cold water should you add? Let's test it with cups first.
: 같은 양을 섞으면 온도는 딱 가운데가 돼요. 팔십 도와 이십 도면 오십 도죠. // Mix equal amounts and you land right in the middle. Eighty and twenty degrees give fifty.
? 찬물을 세 배로 넣으면 어떻게 될까요? // What if you add three times as much cold water?
$ 60 ÷ 4 = 15 °C :: 뜨거운 물 한 몫, 찬물 세 몫, 모두 네 몫이에요. 온도 차 육십을 넷으로 나눠요. // One part hot and three parts cold make four parts. Share the difference of 60 among four.
$ 20 + 15 = 35 °C :: 찬물이 십오 도 올라 삼십오 도가 돼요. // The cold water rises by 15 degrees to 35.
: 진짜로 재면 조금 더 낮아요. 컵과 공기도 열을 받아 가기 때문이에요. // A real test gives a little less, because the cup and the air take some heat as well.
: 정리할게요. 열은 뜨거운 곳에서 찬 곳으로 옮겨 가고, 양이 많은 쪽이 결과를 끌어당겨요. // To sum up, heat moves from hot to cold, and the larger amount pulls the result toward itself.
# 눈밭은 햇빛을 돌려보낸다 // Snow sends sunlight back
k 2,3,4
~bars [돌려보내는 햇빛 (%)~Sunlight reflected (%)] ; [새 눈~Fresh snow]=85 ; [마른 풀~Dry grass]=25 ; [숲~Forest]=15 ; [바닷물~Sea water]=6
S 북쪽 바다의 얼음이 해마다 줄고 있어요. 얼음 위의 눈은 햇빛을 대부분 돌려보내지만 바닷물은 거의 다 흡수해요. // Sea ice in the Arctic is shrinking. Snow on ice reflects most sunlight, but sea water absorbs almost all of it.
? 햇빛 100단위가 올 때 눈 덮인 얼음과 바닷물이 흡수하는 양을 견주고, 얼음이 녹으면 왜 더 빨리 녹게 되는지 설명해 보세요. // For every 100 units of sunlight, compare what snowy ice and sea water absorb. Then explain why melting leads to faster melting.
- 흡수 = 100 − 반사 // Absorbed = 100 − reflected
- 결과가 다시 원인이 되는지 화살표로 그려 본다 // Draw arrows to see whether the result feeds the cause
> 눈: 100 − 85 = 15 || snow: 100 − 85 = 15 :: 눈은 15단위만 흡수해서 차갑게 남아요. // Snow absorbs only 15 units, so it stays cold.
> 바닷물: 100 − 6 = 94 || sea water: 100 − 6 = 94 :: 바닷물은 6배 넘게 흡수해요. // Sea water absorbs more than six times as much.
> 얼음 녹음 → 바다 드러남 → 더 흡수 → 더 녹음 || ice melts → sea exposed → more absorbed → more melting :: 결과가 다시 처음의 원인을 키우는 고리예요. // The result feeds back and strengthens the cause.
^ 94 ÷ 15는 약 6.3이에요. "6배 넘게"라는 말과 맞아요. // 94 ÷ 15 is about 6.3, which fits "more than six times".
? 눈 위에 검댕이 내려앉아 85%가 60%로 줄었어요. 흡수하는 햇빛은 몇 배가 될까요? // Soot settles on the snow and its reflection drops from 85% to 60%. How many times more sunlight is absorbed?
> 100 − 60 = 40, 40 ÷ 15 ≈ 2.7배 || 100 − 60 = 40, 40 ÷ 15 ≈ 2.7 times :: 반사가 25만 줄어도 흡수는 거의 세 배예요. 처음 흡수량이 작았기 때문이에요. // Reflection fell by only 25, but absorption almost tripled, because it was so small to begin with.
> 더러워진 눈은 더 빨리 녹음 || dirty snow melts faster :: 겨울 길가의 검은 눈에서도 볼 수 있어요. // You can see this with dirty snow beside roads.
? 이 고리는 온실 효과와 같은 것일까요? // Is this loop the same as the greenhouse effect?
> 눈: 들어오는 햇빛을 반사 || snow: reflects incoming sunlight :: 햇빛이 땅에 흡수되기 전에 돌려보내는 일이에요. // Sunlight is sent back before the ground absorbs it.
> 온실 기체: 나가는 열을 붙잡음 || greenhouse gases: trap outgoing heat :: 서로 다른 일이지만, 온실 기체가 늘어 따뜻해지면 이 고리도 빨라져요. // They are different, but extra greenhouse gases warm the Earth and speed up this loop.
! 얼음이 줄어도 물이 그만큼 시원하게 해 준다고 하기 → 어두운 물은 햇빛을 더 흡수해 더 따뜻해져요 // Sea water keeps things as cool as ice did → Dark water absorbs more sunlight and warms up
* 밝은 표면이 줄면 흡수하는 햇빛이 늘어 변화가 스스로 커져요. // When bright surfaces shrink, more sunlight is absorbed and the change strengthens itself.
---
: 눈밭에 서면 눈이 부시죠. 눈이 햇빛을 거의 다 돌려보내기 때문이에요. // Standing on snow is dazzling, because snow sends back almost all the sunlight.
$ 100 − 85 = 15 :: 눈은 백 가운데 열다섯만 흡수해요. // Snow absorbs only 15 out of every 100 units.
$ 100 − 6 = 94 :: 얼음이 녹아 드러난 바닷물은 아흔넷을 흡수해요. // The sea water that is uncovered when ice melts absorbs 94.
? 그럼 드러난 바다 옆의 얼음은 어떻게 될까요? // So what happens to the ice next to that open water?
: 따뜻해진 물 때문에 더 녹고, 바다는 더 넓게 드러나요. 결과가 다시 원인을 키우는 거예요. // The warmer water melts more of it, and even more sea is uncovered. The result feeds the cause.
: 온실 기체는 나가는 열을 붙잡는 것이라 이 일과 달라요. 하지만 둘은 함께 북극을 데워요. // Greenhouse gases trap heat that is leaving, which is different. But the two work together to warm the Arctic.
: 정리할게요. 변화가 스스로를 키우는 고리를 찾으면 앞으로의 일을 더 잘 예측할 수 있어요. // To sum up, finding loops where a change strengthens itself helps you predict what comes next.
`);
(window.DXQ = window.DXQ || []).push(String.raw`
@g7-b
T2,4 섬에 토끼와 여우와 풀만 있어요. 표는 여우가 병에 걸린 뒤의 조사예요. 토끼와 풀이 저마다 왜 이렇게 바뀌었는지 설명하고, 8년 뒤에 토끼가 어떻게 될지 근거를 들어 예측하세요. // An island has only grass, rabbits and foxes. The table shows surveys after a disease hit the foxes. Explain the changes in the rabbits and the grass, and predict, with a reason, what will happen to the rabbits by year 8.
~tab [해~Year] | [여우~Foxes] | [토끼~Rabbits] | [풀로 덮인 땅~Land covered by grass] ; 0 | 40 | 300 | 80% ; 2 | 10 | 700 | 55% ; 4 | 8 | 1100 | 20%
+ 여우가 줄어 토끼가 덜 잡아먹혔다고 설명한다 // Explains that fewer foxes meant fewer rabbits were eaten
+ 토끼가 늘어 풀이 줄었다고 잇는다 // Links more rabbits to less grass
+ 표의 숫자를 근거로 쓴다 // Uses numbers from the table
+ 먹이가 모자라 토끼가 줄 것이라고 예측하고 까닭을 말한다 // Predicts that rabbits will fall because food runs short
= 여우가 40마리에서 8마리로 줄자 잡아먹히는 토끼가 적어져, 토끼는 300마리에서 1100마리로 늘었어요. 토끼가 많아지니 풀을 자라는 것보다 빨리 먹어 풀로 덮인 땅이 80%에서 20%로 줄었어요. 이대로라면 8년 뒤에는 토끼가 크게 줄 것이라고 예측해요. 풀이 거의 없어 많은 토끼가 굶고 새끼도 적게 낳을 것이기 때문이에요. 토끼가 줄고 나면 풀이 천천히 되살아날 수 있어요. // When the foxes fell from 40 to 8, fewer rabbits were eaten, so the rabbits rose from 300 to 1100. That many rabbits ate grass faster than it could grow back, and the covered land fell from 80% to 20%. By year 8 I predict that the rabbits will drop sharply, because there is almost no grass left, so many will starve and fewer young will be born. After that, the grass may slowly recover.
T1,3 같은 흙과 낙엽을 넣은 통 세 개를 조건을 달리하여 두었어요. 6주 뒤 남은 낙엽의 질량이에요. 분해가 가장 빠른 조건을 찾고 까닭을 설명하세요. 또 "온도만 중요하다"는 말을 이 자료로 판단하세요. // Three bins held the same soil and leaves under different conditions. The table gives the leaf mass left after 6 weeks. Find the condition with the fastest decay and explain why. Then use the data to judge the claim that only temperature matters.
~tab [통~Bin] | [온도~Temperature] | [물기~Moisture] | [처음 낙엽~Leaves at start] | [남은 낙엽~Leaves left] ; A | 25 °C | [축축함~damp] | 100 g | 35 g ; B | 25 °C | [마름~dry] | 100 g | 88 g ; C | 5 °C | [축축함~damp] | 100 g | 80 g
+ A에서 65 g이 줄어 가장 빠르다고 말한다 // States that A lost 65 g, the most
+ 분해자가 살아 있는 생물이라 따뜻함과 물이 필요하다고 설명한다 // Explains that decomposers are living things that need warmth and water
+ A와 B를 견주어 물기의 영향을 보인다 // Compares A and B to show the effect of moisture
+ "온도만"이라는 말이 틀렸다고 판단한다 // Judges that the claim is wrong
= A는 100 g 가운데 65 g이 분해되어 가장 빨랐어요. B는 12 g, C는 20 g만 줄었어요. 분해자인 세균과 곰팡이는 살아 있는 생물이라 따뜻하고 물이 있어야 활발하게 일해요. "온도만 중요하다"는 말은 틀려요. A와 B는 온도가 25 °C로 같은데 물기만 달라도 65 g과 12 g으로 크게 달랐기 때문이에요. A와 C를 견주면 온도도 영향을 준다는 것을 알 수 있어요. 그러니 둘 다 중요해요. // Bin A was fastest, because 65 g of its 100 g decayed, compared with only 12 g in B and 20 g in C. Decomposers such as bacteria and fungi are living things, so they work best when it is warm and damp. The claim is wrong. A and B were both at 25 °C and only the moisture was different, yet they lost 65 g and 12 g. Comparing A and C shows that temperature matters as well, so both factors are important.
C2,3 한 학생이 "분해자가 없어도 식물은 햇빛만 있으면 계속 자란다"고 했어요. 물질의 순환과 에너지의 흐름을 구별하며, 이 말이 왜 틀렸는지 편지로 설명하세요. // A student says, "Even without decomposers, plants can keep growing as long as there is sunlight." Write a letter explaining why this is wrong, making clear the difference between the cycling of matter and the flow of energy.
+ 햇빛은 에너지를 준다고 바르게 말한다 // States correctly that sunlight supplies energy
+ 식물에는 흙의 양분도 필요하다고 말한다 // States that plants also need nutrients from soil
+ 분해자가 죽은 것의 양분을 흙으로 돌려준다고 설명한다 // Explains that decomposers return nutrients to the soil
+ 에너지는 새로 들어오지만 물질은 돌려써야 한다고 구별한다 // Contrasts energy, which keeps arriving, with matter, which must be reused
= 친구에게. 햇빛이 식물에 필요하다는 말은 맞아. 햇빛은 식물이 먹이를 만드는 에너지를 주고, 태양에서 날마다 새로 들어와. 하지만 식물은 흙에서 질소 같은 양분도 얻어야 해. 이 물질은 밖에서 새로 들어오지 않고 지구에서 계속 돌려써. 낙엽과 죽은 동물 속에 든 양분을 흙으로 돌려주는 것이 분해자야. 분해자가 없으면 양분은 죽은 것 속에 갇히고, 흙은 점점 메말라 햇빛이 아무리 좋아도 식물은 자라지 못해. 에너지는 흐르고 물질은 돈다고 기억해 줘. // Dear friend, you are right that plants need sunlight. It gives them the energy to make food, and new energy arrives from the Sun every day. But plants also need nutrients, such as nitrogen, from the soil. This matter does not keep arriving from space. It has to be used again and again. Decomposers break down dead leaves and animals and return their nutrients to the soil. Without them, the nutrients would stay locked in dead matter, the soil would run out, and plants would stop growing even in bright sunshine. Remember that energy flows, but matter cycles.
A1,4 숲 한가운데로 도로를 내려고 해요. 1안은 숲을 똑바로 지나는 5 km 길이고, 2안은 숲 가장자리를 도는 8 km 길이에요. 숲에는 넓은 곳을 돌아다니는 곰과 봄마다 연못으로 가는 개구리가 살아요. 한 안을 고르고, 고른 안이 주는 피해를 줄일 방법도 하나 제안하세요. // A road is planned near a forest. Plan 1 is a 5 km road straight through the forest. Plan 2 is an 8 km road around the edge. Bears that roam widely and frogs that travel to a pond each spring live there. Choose a plan and suggest one way to reduce the harm it still causes.
+ 한 안을 분명히 고른다 // Clearly chooses one plan
+ 숲이 조각나는 일이 곰이나 개구리에게 주는 영향을 설명한다 // Explains how splitting the forest affects the bears or frogs
+ 다른 안의 좋은 점도 공평하게 말한다 // Fairly states an advantage of the other plan
+ 고른 안의 피해를 줄일 알맞은 방법을 낸다 // Gives a suitable way to reduce the harm of the chosen plan
= 저는 숲 가장자리를 도는 2안을 고르겠어요. 1안은 숲을 두 조각으로 나누어 곰이 먹이와 짝을 찾아 돌아다니기 어렵고, 개구리는 연못에 가려면 도로를 건너다 많이 죽을 거예요. 1안은 3 km 짧아서 연료와 아스팔트를 덜 쓴다는 좋은 점이 있어요. 하지만 한번 조각난 숲은 되돌리기 어려워요. 2안도 가장자리의 생물에게 소음과 자동차 사고를 줄 수 있으니, 도로 밑에 동물이 다니는 굴을 만들고 울타리로 그쪽을 안내하면 좋겠어요. // I choose Plan 2, the road around the edge. Plan 1 would cut the forest in two, so bears could not roam freely to find food and mates, and many frogs would be killed crossing the road to their pond. Plan 1 is 3 km shorter, so it would use less fuel and asphalt, but a forest is very hard to join up again once it has been split. Plan 2 can still harm animals at the edge through noise and collisions. To reduce this, I would build tunnels under the road, with fences that guide the animals to them.
A2,3 화성에 갈 우주선 안에 사람, 물풀, 분해자가 함께 사는 작은 생태계를 만들려고 해요. 물질은 새로 실을 수 없고 빛은 전등으로 줘요. 산소와 양분이 떨어지지 않으려면 세 생물이 저마다 무엇을 주고받아야 하는지 설명하고, 물풀이 절반 죽으면 생길 문제도 말하세요. // A spaceship to Mars will carry a small ecosystem of people, water plants and decomposers. No new matter can be loaded, and lamps supply light. Explain what each group must give and take so that oxygen and nutrients do not run out. Then describe a problem that would follow if half the plants died.
+ 물풀이 산소와 먹이를 만든다고 말한다 // States that the plants make oxygen and food
+ 사람이 이산화 탄소와 배설물을 내놓는다고 말한다 // States that people give off carbon dioxide and wastes
+ 분해자가 배설물을 식물의 양분으로 바꾼다고 설명한다 // Explains that decomposers turn waste into plant nutrients
+ 물풀이 줄면 산소가 줄거나 이산화 탄소가 쌓인다고 예측한다 // Predicts falling oxygen or rising carbon dioxide if plants die
= 물풀은 전등 빛과 이산화 탄소로 먹이와 산소를 만들고, 사람은 그것을 먹고 숨 쉬며 이산화 탄소와 배설물을 내놓아요. 분해자는 배설물과 죽은 잎을 분해해 물풀이 쓸 양분으로 바꿔요. 이렇게 하면 같은 물질이 세 무리 사이를 계속 돌아요. 물풀이 절반 죽으면 산소를 만드는 양이 크게 줄고, 이산화 탄소는 덜 흡수되어 쌓여요. 게다가 죽은 물풀을 분해하느라 분해자가 산소를 더 써서, 사람이 숨 쉴 산소가 위험하게 모자랄 수 있어요. // The plants use lamp light and carbon dioxide to make food and oxygen. People eat the food, breathe the oxygen, and give off carbon dioxide and wastes. Decomposers break down the wastes and dead leaves into nutrients for the plants, so the same matter keeps moving among the three groups. If half the plants died, much less oxygen would be made and carbon dioxide would build up. Decomposers would also use extra oxygen while breaking down the dead plants, so the people could run dangerously short of oxygen.
@g7-c
T2,4 맑은 액체 세 병이 있어요. 하나는 증류수, 하나는 소금물, 하나는 설탕물이에요. 표의 결과로 저마다 무엇인지 알아내고, 맛을 보지 않고 A를 순물질이라고 판단한 까닭을 설명하세요. // Three bottles hold clear liquids: distilled water, salt water and sugar water. Use the results to identify each one, and explain, without tasting, how you know which is a pure substance.
~tab [병~Bottle] | [끓기 시작한 온도~Began to boil at] | [끓는 동안 온도~While boiling] | [모두 증발시킨 뒤~After evaporation] ; A | 100 °C | [그대로~steady] | [아무것도 없음~nothing left] ; B | 101 °C | [조금씩 오름~rises slowly] | [흰 결정~white crystals] ; C | 100 °C | [조금씩 오름~rises slowly] | [갈색으로 변하는 끈끈한 것~sticky, turns brown]
+ A는 물, B는 소금물, C는 설탕물이라고 알아낸다 // Identifies A as water, B as salt water and C as sugar water
+ 끓는 동안 온도가 그대로인 것을 순물질의 근거로 쓴다 // Uses the steady boiling temperature as evidence of a pure substance
+ 남은 것이 없다는 점을 근거로 쓴다 // Uses the fact that nothing was left
+ 끓는 온도가 오르는 까닭을 물이 줄어 용액이 진해지는 것과 잇는다 // Links the rising temperature to the solution getting stronger as water leaves
= A는 증류수, B는 소금물, C는 설탕물이에요. A는 끓는 동안 온도가 100 °C에 머물렀고, 다 증발한 뒤 아무것도 남지 않았어요. 한 가지 입자만 있는 순물질이라는 뜻이에요. B에는 흰 결정이 남았으니 소금이 녹아 있었고, C에는 끈끈하고 갈색으로 타는 것이 남았으니 설탕이에요. B와 C의 온도가 끓는 동안 올라간 것은 물만 날아가면서 남은 용액이 점점 진해졌기 때문이에요. 이렇게 성질이 변하는 것은 혼합물의 특징이에요. // A is distilled water, B is salt water and C is sugar water. While A boiled, its temperature stayed at 100 °C, and nothing was left after it evaporated, so it contained only one kind of particle and is a pure substance. B left white crystals, which are salt. C left a sticky solid that turned brown, which is sugar. The temperatures of B and C rose during boiling because only the water left, so the solutions became stronger and stronger. A property that changes in this way shows a mixture.
T1,3 물 100 g에 물질 X와 Y를 저마다 40 g씩 넣고 온도를 바꾸었어요. 녹은 양이 표와 같아요. 60 °C에서 만든 두 용액을 10 °C로 식히면 저마다 몇 g이 가라앉는지 구하고, X와 Y가 섞인 가루에서 X를 되찾는 방법을 제안하세요. // At each temperature, 40 g of X and 40 g of Y are added to separate beakers of 100 g of water. The table shows how much dissolves. Find how much solid appears when each 60 °C solution is cooled to 10 °C, and suggest a way to recover X from a mixture of X and Y.
~tab [온도~Temperature] | [녹은 X~X dissolved] | [녹은 Y~Y dissolved] ; 10 °C | 8 g | 35 g ; 60 °C | 40 g | 37 g
+ X는 32 g이 나온다고 구한다 // Finds that 32 g of X appears
+ Y는 2 g이 나온다고 구한다 // Finds that 2 g of Y appears
+ 뜨거운 물에 녹인 뒤 식히는 방법을 낸다 // Suggests dissolving in hot water and then cooling
+ 거르면 X가 남고 Y는 대부분 물에 녹아 있다고 설명한다 // Explains that filtering keeps X while most Y stays dissolved
= X는 60 °C에서 40 g 녹았다가 10 °C에서는 8 g만 녹을 수 있으니 40 − 8 = 32 g이 가라앉아요. Y는 37 − 35 = 2 g만 가라앉아요. X의 용해도는 온도에 따라 크게 바뀌고 Y는 거의 그대로예요. 이 차이를 써서 섞인 가루를 뜨거운 물에 모두 녹인 뒤 10 °C로 식히면 X가 많이 결정으로 나와요. 이것을 거르면 X는 거름종이에 남고 Y는 대부분 물에 녹은 채 빠져나가요. 차가운 물로 조금 헹구면 더 깨끗해져요. // At 60 °C, 40 g of X was dissolved, but only 8 g can stay dissolved at 10 °C, so 40 − 8 = 32 g settles out. For Y it is only 37 − 35 = 2 g. The solubility of X changes a lot with temperature, while that of Y hardly changes. To use this, I would dissolve the mixture in hot water and cool it to 10 °C, so that most of X forms crystals. Filtering would then keep X on the paper, while most of Y passes through in the water. Rinsing with a little cold water would make X cleaner.
C1,2 "모든 균일한 것은 순물질이다"라고 믿는 친구가 있어요. 설탕물, 공기, 순금을 예로 들고 입자 그림을 말로 묘사하여, 균일 혼합물과 순물질의 차이를 설명하세요. // A friend believes that everything uniform is a pure substance. Using sugar water, air and pure gold as examples, and describing particle diagrams in words, explain the difference between a homogeneous mixture and a pure substance.
+ 균일하다는 것은 어느 곳이나 같아 보인다는 뜻이라고 말한다 // Explains that uniform means the same throughout
+ 설탕물이나 공기에는 여러 입자가 섞여 있다고 묘사한다 // Describes sugar water or air as having more than one kind of particle
+ 순금은 한 가지 입자뿐이라고 묘사한다 // Describes pure gold as having only one kind of particle
+ 친구의 말을 분명히 바로잡는다 // Clearly corrects the friend's statement
= 균일하다는 말은 어디를 떠도 똑같다는 뜻이지, 한 가지 물질이라는 뜻은 아니에요. 설탕물은 어느 곳이나 똑같이 달고 맑지만, 입자를 그리면 물 입자 사이사이에 설탕 입자가 고르게 퍼져 있어요. 공기도 질소, 산소 같은 여러 입자가 골고루 섞인 것이에요. 이런 것을 균일 혼합물이라고 해요. 순금을 그리면 똑같은 입자만 가지런히 줄지어 있어서 순물질이에요. 그러니 순물질은 모두 균일하지만, 균일하다고 모두 순물질인 것은 아니에요. // Uniform means that every part is the same. It does not mean there is only one substance. Sugar water is equally clear and sweet everywhere, but a particle diagram would show sugar particles spread evenly among water particles. Air is also an even mix of different particles, such as nitrogen and oxygen. These are homogeneous mixtures. A diagram of pure gold would show rows of identical particles, so it is a pure substance. All pure substances are uniform, but not everything uniform is a pure substance.
A3,4 바닷가 마을의 우물에 소금기가 스며들어 물 1 L에 소금이 4 g 녹아 있어요. 마실 물에는 1 L에 0.5 g이 넘지 않아야 해요. 깨끗한 물을 섞는 방법과 증류하는 방법 가운데 하나를 골라 마을에 제안하세요. 섞는다면 우물물 1 L를 몇 L까지 늘려야 하는지도 구하세요. // Sea salt has seeped into a village well, so each litre holds 4 g of salt. Drinking water should have no more than 0.5 g per litre. Compare adding clean water with distilling, and recommend one. If clean water is added, to what volume must 1 L of well water be increased?
+ 4 ÷ 0.5 = 8 L를 구한다 // Finds 4 ÷ 0.5 = 8 L
+ 섞기에는 깨끗한 물 7 L가 더 필요하다고 말한다 // States that 7 L of clean water would be needed
+ 증류는 물만 증발시켜 소금을 남긴다고 설명한다 // Explains that distilling evaporates the water and leaves the salt
+ 에너지나 물의 양을 따져 까닭 있는 제안을 한다 // Recommends one with a reason based on energy or water supply
= 우물물 1 L에 소금이 4 g 있으니, 1 L에 0.5 g이 되려면 4 ÷ 0.5 = 8 L로 늘려야 해요. 깨끗한 물 7 L가 필요한 셈인데, 그만큼 있다면 그 물을 바로 마시는 편이 나아요. 거르기로는 녹은 소금을 뺄 수 없어요. 그래서 저는 증류를 제안해요. 물을 끓여 수증기만 모아 식히면 소금은 그릇에 남아요. 다만 끓이는 데 에너지가 많이 드니, 햇빛으로 물을 증발시키는 장치를 쓰면 연료를 아낄 수 있어요. // One litre holds 4 g of salt, so to reach 0.5 g per litre it must be spread over 4 ÷ 0.5 = 8 L. That needs 7 L of clean water, and a village with that much clean water could simply drink it. Filtering would not help, because dissolved salt passes through a filter. I recommend distilling. When the water is boiled and the vapour is collected and cooled, the salt stays behind. Boiling uses a lot of energy, so a still heated by sunlight would save fuel.
A1,4 향수 가게에서 꽃잎의 향을 뽑아요. 꽃잎을 알코올에 담그면 향 물질이 녹아 나오고, 꽃잎은 녹지 않아요. 알코올은 78 °C에서 끓고, 향 물질은 200 °C가 넘어야 끓어요. 꽃잎에서 향 물질만 얻는 과정을 차례로 쓰고, 단계마다 입자에 일어나는 일을 설명하세요. // A perfume maker takes scent from petals. Scent dissolves in alcohol, but the petals do not. Alcohol boils at 78 °C and the scent only above 200 °C. List the steps for getting the scent alone, and explain what happens to the particles at each step.
+ 담가서 향을 녹이는 단계를 쓴다 // Includes soaking to dissolve the scent
+ 걸러서 꽃잎을 뺀다 // Filters out the petals
+ 78 °C쯤으로 데워 알코올만 증발시킨다 // Warms to about 78 °C so only the alcohol leaves
+ 한 단계 넘게 입자의 움직임이나 크기로 설명한다 // Explains at least one step using particle motion, attraction or size
= 먼저 꽃잎을 알코올에 담가요. 알코올 입자가 향 입자를 끌어당겨 떼어 내고, 두 입자가 고르게 섞여요. 다음으로 거름종이에 걸러요. 꽃잎 조각은 종이의 구멍보다 커서 남고, 녹은 향과 알코올 입자는 아주 작아 지나가요. 마지막으로 용액을 78 °C쯤으로 데워요. 알코올 입자는 빨리 움직여 공기 속으로 떠나지만, 향 물질은 200 °C가 넘어야 끓으니 대부분 남아요. 날아간 알코올을 식혀 모으면 다시 쓸 수 있고, 불이 붙기 쉬우니 불꽃은 멀리해야 해요. // First, soak the petals in alcohol. Alcohol particles attract the scent particles, pull them away and mix evenly with them. Next, filter the mixture. Pieces of petal are bigger than the holes in the paper and stay behind, while the tiny dissolved scent and alcohol particles pass through. Finally, warm the solution to about 78 °C. The alcohol particles move fast enough to leave, but the scent boils only above 200 °C, so most of it remains. The alcohol vapour can be cooled and used again. Alcohol catches fire easily, so keep flames away.
@g7-d
T2,3,4 같은 종이 한 장으로 모양이 다른 세 보를 만들어 책 사이에 걸치고, 휘어 무너질 때까지 동전을 올렸어요. 어떤 모양이 왜 튼튼한지 안에서 생기는 힘으로 설명하고, 이 실험을 더 믿을 수 있게 할 방법을 두 가지 쓰세요. // Three beams of different shapes were made from identical sheets of paper and laid between two books. Coins were added until each collapsed. Use internal forces to explain which shape is strongest and why, and give two ways to make the test more reliable.
~tab [모양~Shape] | [높이~Height] | [무너질 때 동전~Coins at collapse] ; [평평한 종이~Flat sheet] | 0.1 mm | 2 ; [ㄷ자로 접음~Folded into a U] | 1 cm | 38 ; [주름 접기~Folded into pleats] | 1 cm | 74
+ 주름 접은 모양이 74개로 가장 튼튼하다고 말한다 // States that the pleated beam held most, 74 coins
+ 휠 때 위는 압축력, 아래는 인장력을 받는다고 설명한다 // Explains that bending puts the top in compression and the bottom in tension
+ 높이나 접힌 면이 많을수록 덜 휜다고 잇는다 // Links height or many folds to less bending
+ 되풀이하기, 같은 간격 두기 같은 알맞은 방법을 둘 쓴다 // Gives two sound improvements, such as repeating and keeping the gap equal
= 주름 접은 종이가 동전 74개로 가장 튼튼했어요. 평평한 종이의 37배예요. 보가 휘면 위쪽은 눌리는 압축력을, 아래쪽은 당겨지는 인장력을 받아요. 접으면 종이에 높이가 생겨 위와 아래가 멀리 떨어지고, 이 두 힘에 버티기 쉬워져요. 주름은 세로로 선 면이 여러 개라 ㄷ자보다도 덜 휘어요. 더 믿을 수 있게 하려면 모양마다 세 번 넘게 되풀이해 평균을 내고, 책 사이의 거리와 동전을 놓는 자리를 똑같이 맞추어야 해요. // The pleated sheet was strongest. It held 74 coins, 37 times as many as the flat sheet. When a beam bends, its top is squeezed by compression and its bottom is stretched by tension. Folding gives the paper height, which moves the top and bottom farther apart and helps the beam resist both forces. The pleats have many upright sides, so they bend even less than the U shape. To be more reliable, I would test each shape at least three times and take the average, and I would keep the gap between the books and the position of the coins the same.
A1,4 태풍이 자주 오는 섬에 대피소를 지으려고 해요. 후보는 높은 뼈대 구조, 낮은 돔 모양 껍데기 구조, 두꺼운 벽돌로 채운 속이 찬 구조예요. 돌과 흙은 많지만 철은 배로 실어 와야 해요. 하나를 골라 바람, 재료, 안전을 따져 정하고, 고른 것의 약점도 하나 쓰세요. // An island often hit by hurricanes needs a shelter. The choices are a tall frame structure, a low dome-shaped shell, or a solid structure of thick brick. Stone and soil are plentiful, but steel must come by ship. Choose one by weighing wind, materials and safety, and state one weakness of your choice.
+ 하나를 골라 구조의 종류를 바르게 부른다 // Chooses one and names its structure type correctly
+ 바람이 주는 힘과 모양을 이어 설명한다 // Links the force of the wind to the shape
+ 섬에서 구할 수 있는 재료를 따진다 // Considers the materials available on the island
+ 고른 것의 약점을 솔직하게 쓴다 // Gives an honest weakness of the choice
= 저는 낮은 돔 모양 껍데기 구조를 고르겠어요. 돔은 둥글어서 바람이 옆으로 비껴 흐르고, 누르는 힘을 표면 전체에 나누어요. 또 낮고 바닥이 넓어 무게중심이 낮으니 잘 넘어지지 않아요. 돌과 흙벽돌은 누르는 힘에 강하고 섬에 많으니 돔을 만들기 좋아요. 높은 뼈대 구조는 바람을 많이 받고 철을 실어 와야 해요. 속이 찬 구조는 튼튼하지만 재료에 견주어 사람이 들어갈 곳이 좁아요. 돔의 약점은 문과 창문을 내면 그 둘레가 약해지는 것이라, 문을 작게 하고 테두리를 두껍게 해야 해요. // I choose the low dome, which is a shell structure. Wind flows around its curved surface, and the dome spreads pushing forces over the whole shell. It is low and wide, so its centre of gravity is low and it does not tip easily. Stone and earth brick are strong under compression and plentiful on the island. A tall frame would catch more wind and need steel brought by ship. A solid structure is strong but leaves little room for people compared with the material used. The weakness of a dome is that doors and windows weaken the shell around them, so I would keep the openings small and thicken their edges.
C2,3 놀이터의 그네 줄, 미끄럼틀 기둥, 나사로 조인 손잡이에서 생기는 안쪽 힘을 저마다 말하고, 놀이터를 점검하는 사람에게 부분마다 무엇을 살펴야 하는지 알려 주는 점검표 글을 쓰세요. // Name the internal force in the chains of a playground swing, in the posts of a slide and in a handle being screwed tight. Then write checklist notes telling an inspector what to look for in each part.
+ 그네 줄은 인장력이라고 말한다 // Names tension in the swing chain
+ 기둥은 압축력, 돌리는 손잡이는 비틀림력이라고 말한다 // Names compression in the posts and torsion in the twisted handle
+ 힘마다 생길 수 있는 고장을 알맞게 잇는다 // Links each force to a likely kind of failure
+ 점검하는 사람이 할 일을 분명하게 쓴다 // Gives clear instructions for the inspector
= 놀이터 점검표예요. 첫째, 그네 줄은 아이의 무게로 아래로 당겨져 인장력을 받아요. 줄이 늘어나거나 고리가 닳아 얇아진 곳을 찾고, 있으면 바로 바꾸세요. 둘째, 미끄럼틀 기둥은 위에서 눌리는 압축력을 받아요. 기둥이 휘거나 바닥이 꺼지지 않았는지 옆에서 똑바로 보세요. 셋째, 나사로 조인 손잡이는 돌리는 힘 때문에 비틀림력을 받아요. 나사가 헐거운지, 비스듬한 금이 갔는지 손으로 살짝 돌려 보세요. 하나라도 이상하면 고칠 때까지 쓰지 못하게 막으세요. // Playground checklist. First, the swing chains are pulled by the child's weight, so they are in tension. Look for stretched links or places where the metal has worn thin, and replace them at once. Second, the posts of the slide are pushed down from above, so they are in compression. Look along each post from the side to see whether it has bent or sunk. Third, a handle that is screwed tight is twisted, so it is under torsion. Turn it gently by hand to find loose screws, and look for slanted cracks. If anything is wrong, close that equipment until it is repaired.
@g7-e
T1,2 뜨거운 코코아를 세 컵에 똑같이 담고 식는 것을 쟀어요. 전도, 대류, 증발 가운데 무엇이 가장 큰 차이를 만들었는지 자료로 판단하고, 그렇게 판단한 비교를 밝히세요. // The same hot cocoa was poured into three cups and left to cool. Use the data to judge what made the biggest difference, the cup wall or the lid, and state which cups you compared.
~tab [컵~Cup] | [처음~Start] | [20분 뒤~After 20 min] ; [금속 컵, 뚜껑 없음~Metal, no lid] | 80 °C | 48 °C ; [스티로폼 컵, 뚜껑 없음~Foam, no lid] | 80 °C | 56 °C ; [스티로폼 컵, 뚜껑 있음~Foam, with lid] | 80 °C | 69 °C
+ 금속과 스티로폼의 차이 8 °C를 구한다 // Finds the 8 °C difference between metal and foam
+ 뚜껑이 있고 없는 차이 13 °C를 구한다 // Finds the 13 °C difference made by the lid
+ 한 가지만 다른 컵끼리 견주었다고 밝힌다 // States that the cups compared differ in only one way
+ 뚜껑이 대류와 증발을 막는다고 설명한다 // Explains that a lid reduces convection and evaporation
= 뚜껑이 더 큰 차이를 만들었어요. 재질만 다른 금속 컵과 스티로폼 컵을 견주면 48 °C와 56 °C로 8 °C 차이예요. 스티로폼은 전도가 잘 안 되어 옆으로 새는 열을 줄였어요. 뚜껑만 다른 두 스티로폼 컵을 견주면 56 °C와 69 °C로 13 °C 차이예요. 뚜껑이 없으면 데워진 공기가 위로 올라가는 대류와 물이 증발하는 일로 열이 많이 빠져나가요. 금속 컵과 뚜껑 덮은 스티로폼 컵은 두 가지가 달라서 바로 견줄 수 없어요. // The lid made the bigger difference. The metal and foam cups without lids differ only in material, and they ended at 48 °C and 56 °C, a difference of 8 °C. Foam conducts heat poorly, so less escaped through the wall. The two foam cups differ only in the lid, and they ended at 56 °C and 69 °C, a difference of 13 °C. Without a lid, heat leaves by convection, as warm air rises, and by evaporation. The metal cup and the lidded foam cup differ in two ways, so comparing them directly would not be fair.
C2,3 바닷가에서 낮에는 바다에서, 밤에는 땅에서 바람이 불어요. 땅과 물이 데워지는 빠르기, 대류, 입자의 움직임을 써서, 바람이 하루에 두 번 방향을 바꾸는 까닭을 순서대로 설명하세요. // At the seashore, the wind blows from the sea by day and from the land at night. Using how fast land and water heat up, convection and particle motion, explain step by step why the wind changes direction twice a day.
+ 땅이 물보다 빨리 데워지고 빨리 식는다고 말한다 // States that land heats up and cools down faster than water
+ 데워진 공기는 입자 사이가 멀어져 올라간다고 설명한다 // Explains that warm air rises because its particles spread apart
+ 낮의 바람을 순서대로 설명한다 // Explains the daytime wind in order
+ 밤에는 반대가 된다고 설명한다 // Explains that the pattern reverses at night
= 땅은 물보다 빨리 데워지고 빨리 식어요. 낮에는 햇빛에 땅이 먼저 뜨거워지고, 땅에 닿은 공기도 데워져요. 데워진 공기의 입자는 빨리 움직이며 서로 멀어져 가벼워지니 위로 올라가요. 그 빈자리로 바다 위의 시원한 공기가 밀려와 바다에서 땅으로 바람이 불어요. 밤에는 땅이 먼저 식어서 바다가 더 따뜻해요. 이번에는 바다 위의 공기가 올라가고 땅 위의 찬 공기가 바다로 흘러가요. 따뜻한 쪽이 바뀌니 대류의 방향도 바뀌는 것이에요. // Land heats up and cools down faster than water. By day the Sun heats the land first, and the air touching it warms up. The particles in the warm air move faster and spread apart, so this air is less dense and rises. Cooler air from above the sea moves in to replace it, so the wind blows from sea to land. At night the land cools first, and the sea is now warmer. Air rises above the sea, and cool air from the land flows out to take its place. The warm side has switched, so the convection current switches too.
A2,4 어느 학교의 겨울 난방에서 빠져나가는 열과 고치는 비용이에요. 예산은 6000달러예요. 1000달러로 줄이는 열을 견주어 무엇을 고칠지 정하고, 이 일이 온실 기체를 줄이는 까닭도 설명하세요. // The table shows how each repair would cut the heat a school loses in winter, and its cost. The budget is $6000. Compare the heat saved per $1000, decide what to repair, and explain why this also reduces greenhouse gases.
~tab [고칠 곳~Repair] | [줄어드는 열 (단위)~Heat saved (units)] | [비용~Cost] ; [문틈 막기~Seal door gaps] | 12 | $1000 ; [지붕 단열~Insulate the roof] | 30 | $5000 ; [창문 바꾸기~Replace windows] | 24 | $8000
+ 1000달러마다 12, 6, 3단위를 구한다 // Finds 12, 6 and 3 units per $1000
+ 문틈과 지붕을 골라 6000달러에 맞춘다 // Chooses the gaps and the roof, which total $6000
+ 열이 새는 방법 하나를 바르게 말한다 // Correctly names a way that heat escapes
+ 연료를 덜 태워 이산화 탄소가 줄어든다고 잇는다 // Links less fuel burned to less carbon dioxide
= 1000달러로 줄이는 열은 문틈이 12단위, 지붕이 30 ÷ 5 = 6단위, 창문이 24 ÷ 8 = 3단위예요. 그래서 문틈과 지붕을 고치면 6000달러를 꼭 맞게 쓰면서 42단위를 줄일 수 있어요. 문틈으로는 따뜻한 공기가 빠져나가는 대류로, 지붕으로는 전도로 열이 새는데, 단열재 속의 갇힌 공기가 이것을 막아요. 새는 열이 줄면 보일러가 천연가스를 덜 태워도 같은 온도를 지킬 수 있어요. 그러면 온실 기체인 이산화 탄소도 적게 나와요. // For each $1000, sealing gaps saves 12 units, insulating the roof saves 30 ÷ 5 = 6 units and replacing windows saves 24 ÷ 8 = 3 units. Sealing the gaps and insulating the roof uses exactly $6000 and saves 42 units. Warm air escapes through gaps by convection, and heat passes through the roof by conduction, which the trapped air in insulation slows down. With less heat lost, the furnace burns less natural gas to keep the same temperature, so it gives off less carbon dioxide, a greenhouse gas.
`);
