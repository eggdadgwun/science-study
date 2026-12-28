/* Grade 10 (SNC2D) 응용 카드. 형식은 js/apply.js 맨 위에 */
(window.APL = window.APL || []).push(String.raw`
@snc2d-b
# 우표만 한 피부로 등을 덮기 // Covering a back with a stamp of skin
k 1,2
~flow 🔬 [건강한 피부 4 cm²~4 cm² of healthy skin] > 🧫 [2일마다 2배~doubles every 2 days] > 🩹 [필요한 넓이 1024 cm²~1024 cm² needed]
S 크게 덴 환자의 등에 피부가 1024 cm² 필요해요. 병원은 건강한 피부를 4 cm²만 떼어 접시에서 길러요. 세포가 체세포 분열을 해서 2일마다 넓이가 두 배가 된다고 해요. (숫자는 셈하기 쉽게 정했어요.) // A burn patient needs 1024 cm² of skin on their back. The hospital takes just 4 cm² of healthy skin and grows it in dishes. The cells divide by mitosis, and the area doubles every 2 days. (Numbers are simplified.)
? 필요한 넓이까지 기르는 데 며칠이 걸릴까요? 그리고 왜 환자 자신의 피부로 길러야 할까요? // How many days will it take to grow enough skin? Why should the patient's own skin be used?
- 몇 배로 늘려야 하는지 구한다 // Find how many times larger the area must become
- 두 배를 몇 번 해야 하는지 센다 // Count how many doublings that takes
- 체세포 분열로 생긴 세포의 유전 정보를 생각한다 // Think about the genetic information in cells made by mitosis
> 1024 ÷ 4 = 256배 || 1024 ÷ 4 = 256 times :: 지금 넓이에 몇을 곱해야 하는지 먼저 알아요. // First find what the present area must be multiplied by.
> 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256 → 8번 || 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256 → 8 doublings :: 분열할 때마다 세포 하나가 둘이 되니 두 배를 거듭해요. // Each division turns one cell into two, so we keep doubling.
> 8 × 2일 = 16일 || 8 × 2 days = 16 days :: 두 배가 되는 데 2일씩 걸려요. // Each doubling takes 2 days.
> 딸세포의 DNA = 처음 세포의 DNA || daughter cell DNA = original cell DNA :: 분열하기 전 간기에 DNA를 똑같이 베끼기 때문에 새 피부도 환자 자신의 것이에요. 그래서 면역계가 남의 것으로 보고 공격하지 않아요. // DNA is copied during interphase before the cell divides, so the new skin is the patient's own. The immune system does not attack it as foreign.
^ 4, 8, 16, 32, 64, 128, 256, 512, 1024로 여덟 번 만에 닿아요. // 4, 8, 16, 32, 64, 128, 256, 512, 1024 takes eight steps.
? 14일째에는 넓이가 얼마일까요? 계산을 다시 하지 않고 말해 보세요. // What is the area on day 14? Answer without starting over.
> 14일 = 16일보다 2배 한 번 앞 || day 14 = one doubling before day 16 :: 마지막 이틀 동안 두 배가 돼요. // The area doubles in the last two days.
> 1024 ÷ 2 = 512 cm² :: 끝나기 이틀 전에도 아직 절반뿐이에요. 두 배씩 늘어나는 것은 마지막에 확 커져요. // Two days before the end, it is only half done. Doubling grows most at the end.
? 새로 기른 피부에는 땀샘과 털이 없어요. 까닭을 특수화로 설명하고, 줄기세포가 어떻게 도울 수 있을지 말해 보세요. // The grown skin has no sweat glands or hair. Explain this using specialization, and suggest how stem cells might help.
> 피부 세포 → 같은 피부 세포만 만듦 || skin cells → make only more of the same :: 이미 특수화된 세포는 자기와 같은 종류로만 나뉘어요. // Cells that are already specialized divide into their own kind.
> 줄기세포 + 알맞은 신호 → 땀샘 세포, 털 세포 || stem cells + the right signals → gland cells, hair cells :: 줄기세포는 아직 특수화되지 않아 여러 종류로 바뀔 수 있어요. 과학자들이 지금 연구하고 있는 방법이에요. // Stem cells are not yet specialized and can become different types. Scientists are now studying this approach.
! 두 배씩 256배이니 128번 나뉘어야 한다고 하기 → 두 배는 곱해 가는 것이라 여덟 번이면 돼요 // To grow 256 times, it must divide 128 times → Doubling multiplies, so eight times is enough
* 체세포 분열은 똑같은 세포를 두 배, 또 두 배로 늘려요. // Mitosis doubles identical cells, again and again.
---
: 우표만 한 피부 조각으로 어른의 등을 덮을 수 있을까요? 마술 같지만, 여러분의 몸이 상처를 아물게 할 때 늘 하는 일이에요. // Could a piece of skin the size of a stamp cover an adult's back? It sounds like magic, but your body does something like it whenever a cut heals.
$ 1024 ÷ 4 = 256배 || 1024 ÷ 4 = 256 times :: 먼저 몇 배로 늘려야 하는지 봐요. 256 배예요. 엄청나 보이죠. // First, how much must it grow? 256 times. That sounds enormous.
? 이틀마다 두 배라면, 256 배가 되는 데 한 해쯤 걸릴까요? // If it doubles every two days, will 256 times take about a year?
$ 2, 4, 8, 16, 32, 64, 128, 256 :: 함께 세어 봐요. 둘, 넷, 여덟, 열여섯. 여덟 번 만에 256 이에요. 그러니 16 일이면 돼요. // Count with me. Two, four, eight, sixteen. We reach 256 in only eight steps, so 16 days is enough.
$ 14일: 512   16일: 1024 || day 14: 512   day 16: 1024 :: 재미있는 것은 끝나기 이틀 전에도 절반밖에 안 됐다는 거예요. 두 배씩 늘어나는 것은 마지막에 확 커져요. // Here is the fun part. Two days before the end, it is only half done. Doubling explodes at the very end.
: 왜 하필 환자의 피부일까요? 세포는 나뉘기 전에 DNA를 그대로 베껴요. 그래서 새 피부도 환자의 것이고, 몸이 내 것이라고 알아봐요. // Why the patient's own skin? Before dividing, a cell copies its DNA exactly. So the new skin belongs to the patient, and the body recognizes it.
: 아쉬운 점도 있어요. 피부 세포는 피부 세포만 만들어서 땀샘과 털이 없어요. 아직 무엇이든 될 수 있는 줄기세포가 그 숙제를 풀지도 몰라요. // There is a limit. Skin cells make only skin cells, so there are no sweat glands or hair. Stem cells, which can still become many things, may one day solve that.
: 정리할게요. 체세포 분열은 똑같은 세포를 두 배, 또 두 배로 늘려요. 그 힘이 우리를 자라게 하고 낫게 해요. // To sum up, mitosis doubles identical cells over and over. That power lets us grow and heal.
# 달리기할 때 심장은 얼마나 더 일할까 // How much harder does your heart work when you run?
k 3
~tab # | [쉴 때~At rest] | [달릴 때~Running] ; [1분에 뛰는 횟수~Beats per minute] | 70 | 170 ; [한 번에 내보내는 피~Blood per beat] | 70 mL | 100 mL
S 어느 학생이 쉴 때와 달릴 때 심장이 하는 일을 쟀어요. 몸속의 피는 모두 5 L쯤이에요. // A student's heart was measured at rest and while running. The body holds about 5 L of blood in total.
? 심장이 1분에 내보내는 피의 양을 저마다 구하고, 왜 늘어나야 하는지 세 기관계를 써서 설명해 보세요. // Find how much blood the heart pumps each minute in both cases, and explain the increase using three organ systems.
- 횟수에 한 번의 양을 곱한다 // Multiply the beats by the amount per beat
- mL를 L로 바꾼다 // Change mL to L
- 근육이 무엇을 더 필요로 하는지 생각한다 // Think about what the muscles need more of
> 쉴 때: 70 × 70 = 4900 mL = 4.9 L || rest: 70 × 70 = 4900 mL = 4.9 L :: 온몸의 피가 1분에 한 바퀴쯤 도는 양이에요. // That is about all your blood going around once a minute.
> 달릴 때: 170 × 100 = 17 000 mL = 17 L || running: 170 × 100 = 17 000 mL = 17 L :: 빨리 뛰고, 한 번에 더 많이 내보내요. // The heart beats faster and pushes out more each time.
> 17 ÷ 4.9 ≈ 3.5배 || 17 ÷ 4.9 ≈ 3.5 times :: 같은 피가 1분에 세 바퀴 넘게 돌아요. 피가 새로 생긴 것이 아니에요. // The same blood goes around more than three times a minute. No new blood is made.
> 호흡계 → 순환계 → 근육 || respiratory → circulatory → muscles :: 폐가 산소를 받아들이고, 심장과 피가 나르고, 근육 세포가 세포 호흡으로 에너지를 얻어요. 이산화 탄소는 거꾸로 돌아와 나가요. // The lungs take in oxygen, the heart and blood carry it, and muscle cells use it in cellular respiration to get energy. Carbon dioxide travels back and leaves.
^ 횟수는 약 2.4배, 한 번의 양은 약 1.4배이고 2.4 × 1.4 ≈ 3.4로 3.5와 거의 같아요. // The beats rose about 2.4 times and the amount about 1.4 times, and 2.4 × 1.4 ≈ 3.4, close to 3.5.
? 훈련한 선수는 쉴 때 심장이 1분에 50번만 뛰어요. 내보내는 피가 똑같이 4.9 L라면 한 번에 몇 mL를 내보낼까요? // A trained athlete's resting heart beats only 50 times a minute. If it also pumps 4.9 L, how much blood does each beat move?
> 4900 ÷ 50 = 98 mL :: 전체 양을 횟수로 나눠요. // Divide the total by the number of beats.
> 98 > 70 → 더 크고 힘센 심장 || 98 > 70 → a larger, stronger heart :: 심장도 근육이라 훈련하면 한 번에 더 많이 밀어내요. 그래서 덜 뛰어도 충분해요. // The heart is a muscle, and training lets it push out more with each beat, so fewer beats are enough.
? 달리는 동안 근육으로 가는 피는 1분에 1 L에서 13 L로 늘고, 소화 기관으로 가는 피는 1.4 L에서 0.6 L로 줄어요. 이것이 왜 쓸모 있는지, 밥을 먹자마자 뛰면 왜 불편한지 설명해 보세요. // During running, blood flow to the muscles rises from 1 L to 13 L a minute, and flow to the digestive organs falls from 1.4 L to 0.6 L. Explain why this is useful, and why running right after a meal feels bad.
> 혈관을 넓히고 좁혀 피를 나눔 || vessels widen or narrow to share the blood :: 지금 가장 급한 기관으로 산소를 먼저 보내요. // The body sends oxygen first to the organs that need it most.
> 식사 직후: 근육과 소화 기관이 함께 필요 || right after a meal: muscles and digestion both need blood :: 소화 기관이 받는 피가 모자라 소화가 느려지고 속이 불편할 수 있어요. // The digestive organs get less blood, so digestion slows and your stomach may feel uncomfortable.
! 달리면 몸속의 피가 많아진다고 하기 → 피의 양은 그대로이고, 더 빨리 돌아요 // Running gives you more blood → The amount stays the same, but it goes around faster
* 기관계는 따로 일하지 않아요. 근육이 바빠지면 폐와 심장도 함께 바빠져요. // Organ systems do not work alone. When muscles get busy, so do the lungs and heart.
---
: 손목에 손가락을 대 보세요. 톡톡 뛰죠? 그 한 번마다 심장이 작은 컵 반도 안 되는 피를 밀어내요. 1분이면 얼마나 될까요? // Put your fingers on your wrist. Feel the beat? Each one pushes out less than half a small cup of blood. How much is that in a minute?
$ 70 × 70 = 4900 mL ≈ 4.9 L :: 쉴 때 한 번에 70 밀리리터씩 70 번. 거의 5 리터, 몸속의 피 전체예요. 온몸의 피가 1분에 한 바퀴 도는 셈이죠. // At rest, 70 millilitres, 70 times. That is almost 5 litres, all the blood you have, going around once a minute.
? 달리기를 하면 피가 더 생기는 걸까요? // When you run, does your body make more blood?
$ 170 × 100 = 17 L :: 아니에요. 피는 그대로 5 리터인데 1분에 17 리터를 보내야 하니, 같은 피가 세 바퀴 넘게 돌아요. 버스 수는 그대로인데 더 빨리 돌리는 거예요. // No. You still have 5 litres, but 17 must be pumped each minute, so the same blood goes around more than three times. Same buses, faster trips.
$ 폐 → 피 → 근육 || lungs → blood → muscles :: 버스에 탄 손님은 산소예요. 폐에서 타고 근육에서 내려요. 근육은 산소로 에너지를 만들고, 돌아가는 버스에는 이산화 탄소가 타요. // The passengers are oxygen. They get on at the lungs and off at the muscles. The muscles use oxygen to release energy, and carbon dioxide rides back.
: 훈련한 선수는 쉴 때 50 번만 뛰어도 돼요. 심장도 근육이라 힘이 세지면 한 번에 더 많이 밀어내거든요. // A trained athlete may need only 50 beats at rest. The heart is a muscle, and a stronger one pushes out more each time.
: 몸은 아주 똑똑하게 나누기도 해요. 달릴 때는 소화 기관으로 가는 피를 줄이고 근육으로 보내요. 그래서 밥 먹고 바로 뛰면 속이 불편한 거예요. // Your body also shares cleverly. When you run, it sends less blood to digestion and more to the muscles. That is why running after a meal feels bad.
: 정리할게요. 심장, 폐, 근육은 한 팀이에요. 한 곳이 바빠지면 모두 함께 바빠져요. // To sum up, your heart, lungs and muscles are a team. When one gets busy, they all do.
# 옮겨 심은 나무가 시들어요 // The transplanted tree is wilting
k 4
~tab # | [옮기기 전~Before] | [옮긴 뒤~After] ; [뿌리가 빨아들이는 물~Water taken in by roots] | 9.0 L/[일~day] | 3.0 L/[일~day] ; [잎에서 나가는 물~Water lost by leaves] | 9.0 L/[일~day] | 7.5 L/[일~day]
S 학교가 어린 단풍나무를 옮겨 심었어요. 파낼 때 가는 뿌리가 많이 끊어졌어요. 며칠 뒤 물을 주는데도 잎이 축 처졌어요. // A school moved a young maple tree. Many fine roots were cut when it was dug up. A few days later the leaves droop, even though it is watered.
? 하루에 물이 얼마나 모자라는지 구하고, 물을 주는데도 시드는 까닭을 식물의 조직으로 설명해 보세요. // Find how much water the tree is short of each day, and use plant tissues to explain why it wilts even when watered.
- 나가는 물에서 들어오는 물을 뺀다 // Subtract water taken in from water lost
- 물이 뿌리에서 잎까지 가는 길을 떠올린다 // Recall the path of water from roots to leaves
- 물이 모자랄 때 세포의 모양을 생각한다 // Think about what happens to cells without enough water
> 7.5 − 3.0 = 4.5 L/일 || 7.5 − 3.0 = 4.5 L/day :: 날마다 이만큼 나무 속의 물이 줄어요. // The tree's store of water drops by this much every day.
> 뿌리털이 끊어짐 → 흙에 물이 있어도 못 빨아들임 || root hairs lost → cannot take in water even from wet soil :: 가는 뿌리 끝의 뿌리털이 물을 빨아들이는 넓은 겉넓이를 만들어요. // Root hairs near the tips of fine roots provide the large surface that takes in water.
> 물관 → 잎 → 기공으로 증산 || xylem → leaf → transpiration through stomata :: 잎에서는 물이 계속 수증기로 나가요. 들어오는 물이 모자라면 세포가 팽팽함을 잃고 처져요. // Water keeps leaving the leaves as vapour. When too little arrives, cells lose their firmness and droop.
^ 옮기기 전에는 9.0 − 9.0 = 0으로 균형이 맞았어요. 시들지 않았던 것과 맞아요. // Before the move, 9.0 − 9.0 = 0, in balance, which fits the fact that it was not wilting.
? 그늘막을 치고 바람을 막았더니 잎에서 나가는 물이 60퍼센트 줄었어요. 이제 균형이 맞을까요? // Shade and a windbreak cut the water lost by the leaves by 60 percent. Is it in balance now?
> 7.5 × 0.40 = 3.0 L/일 || 7.5 × 0.40 = 3.0 L/day :: 60퍼센트를 줄이면 40퍼센트가 남아요. // Cutting 60 percent leaves 40 percent.
> 3.0 − 3.0 = 0 :: 들어오는 물과 같아져 더는 마르지 않아요. 햇빛과 바람이 약하면 증산이 느려져요. // Loss now equals intake, so it stops drying out. Weaker sun and wind slow transpiration.
? 정원사는 잎이 떨어진 늦가을에 옮기는 것이 가장 좋다고 해요. 왜 그럴까요? 잎이 없으면 나무가 굶지 않는 까닭도 설명해 보세요. // Gardeners say the best time to move the tree is late fall, after the leaves drop. Why? Explain why it does not starve without leaves.
> 잎이 없음 → 증산이 거의 없음 || no leaves → almost no transpiration :: 물을 잃는 곳이 없으니 끊긴 뿌리로도 버틸 수 있고, 봄까지 새 뿌리를 낼 시간이 생겨요. // With nowhere to lose water, the damaged roots are enough, and there is time to grow new ones before spring.
> 여름에 만든 당 → 체관 → 뿌리에 녹말로 저장 || sugar made in summer → phloem → stored in roots as starch :: 겨울에는 저장한 양분을 조금씩 써요. 추우면 세포 호흡도 느려져요. // In winter the tree slowly uses its stored food. Cold also slows cellular respiration.
! 시들었으니 물을 더 많이 주면 된다고 하기 → 뿌리가 못 빨아들이면 소용없고, 흙에 물이 차면 뿌리가 숨을 못 쉬어요. 나가는 물을 줄여요 // It is wilting, so give it far more water → Damaged roots cannot take it in, and soaked soil keeps roots from getting oxygen. Reduce water loss instead
* 식물의 물은 들어오는 양과 나가는 양의 균형이에요. // Water in a plant is a balance between what comes in and what goes out.
---
: 새로 심은 나무에 날마다 물을 주는데 자꾸 시들어요. 물이 모자란 걸까요, 아니면 다른 문제가 있을까요? // You water a newly planted tree every day, and still it wilts. Does it need more water, or is something else wrong?
$ 들어옴 3.0 L   나감 7.5 L || in 3.0 L   out 7.5 L :: 나무의 물 통장을 열어 봐요. 하루에 들어오는 물은 3 리터인데 나가는 물은 7.5 리터예요. 날마다 4.5 리터씩 빚이 쌓여요. // Open the tree's water account. It takes in 3 litres a day but loses 7.5. The debt grows by 4.5 litres every day.
? 흙이 젖어 있는데 왜 3 리터밖에 못 마실까요? // The soil is wet, so why can it drink only 3 litres?
: 빨대가 끊어졌기 때문이에요. 물은 굵은 뿌리가 아니라 끝에 달린 가느다란 뿌리털로 들어와요. 파낼 때 그것이 흙에 남아 버렸어요. // Because its straws were cut. Water enters through tiny root hairs near the tips, not through the thick roots, and they were left behind in the ground.
$ 뿌리털 → 물관 → 잎 → 기공 || root hairs → xylem → leaf → stomata :: 들어온 물은 물관을 타고 올라가 잎의 작은 구멍인 기공으로 나가요. 잎은 뿌리가 다친 줄도 모르고 계속 물을 내보내죠. // Water climbs through the xylem and leaves by small openings called stomata. The leaves keep losing water, unaware that the roots are hurt.
$ 7.5 × 0.40 = 3.0 L :: 그래서 그늘과 바람막이가 약이에요. 나가는 물을 60 퍼센트 줄이면 3 리터가 되어 균형이 맞아요. // So shade and a windbreak are the cure. Cut the loss by 60 percent and it drops to 3 litres. Balanced.
: 가을에 잎이 진 뒤 옮기면 더 좋아요. 나갈 문이 닫혀 있으니까요. 나무는 뿌리에 저장해 둔 녹말로 겨울을 나요. // Moving it in fall, after the leaves drop, is even better, since the exits are closed. The tree lives through winter on starch stored in its roots.
: 정리할게요. 시든 식물을 보면 물을 붓기 전에, 들어오는 길과 나가는 길을 모두 살펴보세요. // To sum up, before you pour more water on a wilting plant, check both the way in and the way out.
@snc2d-c
# 0.03초 만에 부푸는 에어백 // An airbag that fills in 0.03 seconds
k 2,3,5
~flow ⚡ [전기 신호~electric signal] > 🧪 [고체 NaN₃ 130 g~solid NaN₃, 130 g] > 💨 [나트륨 46 g + 질소 ? g~46 g sodium + ? g nitrogen]
S 많은 에어백에는 아자이드화 나트륨(NaN₃)이라는 고체가 들어 있었어요. 차가 부딪히면 전기 신호가 이것을 터뜨려 나트륨과 질소 기체로 갈라지고, 질소가 주머니를 부풀려요. // Many airbags used a solid called sodium azide (NaN₃). In a crash an electric signal sets it off, and it splits into sodium and nitrogen gas, which fills the bag.
? 반응식의 계수를 맞추고 반응의 종류를 말해 보세요. 고체 130 g이 모두 반응해 나트륨 46 g이 생겼다면 질소는 몇 g일까요? // Balance the equation and name the type of reaction. If 130 g of the solid reacts completely and forms 46 g of sodium, how much nitrogen forms?
- 양쪽의 원자 수를 센다 // Count the atoms on both sides
- 질소 원자 3개와 2개를 함께 맞출 수를 찾는다 // Find a number that works for both 3 and 2 nitrogen atoms
- 질량 보존으로 질소의 질량을 구한다 // Use conservation of mass to find the nitrogen
> N: 왼쪽 3, 오른쪽 2 → 6으로 맞춤 || N: 3 on the left, 2 on the right → make both 6 :: 3과 2의 가장 작은 공배수가 6이에요. // The least common multiple of 3 and 2 is 6.
> 2NaN₃ → 2Na + 3N₂ :: 왼쪽에 나트륨도 2개가 됐으니 오른쪽 나트륨에도 2를 붙여요. 화학식 속의 작은 수는 바꾸지 않아요. // The left now has 2 sodium atoms, so sodium on the right needs a 2 as well. Never change the small numbers in a formula.
> 하나 → 둘 : 분해 반응 || one → two : decomposition :: 한 가지 화합물이 두 가지 물질로 갈라졌어요. // One compound splits into two substances.
> 130 − 46 = 84 g :: 원자는 생기거나 없어지지 않으니 앞뒤의 질량이 같아요. // Atoms are neither made nor destroyed, so the mass before and after is the same.
^ Na 2개와 2개, N 6개와 6개로 양쪽이 같아요. // Sodium is 2 and 2, nitrogen is 6 and 6. Both sides match.
? 차 안의 에어백에 고체가 65 g만 들어 있다면 질소는 몇 g 생길까요? // If an airbag holds only 65 g of the solid, how much nitrogen forms?
> 65 ÷ 130 = 0.5 :: 처음 양의 절반이에요. // This is half of the first amount.
> 84 × 0.5 = 42 g :: 같은 반응이니 물질끼리의 질량 비율은 늘 같아요. // It is the same reaction, so the mass ratio never changes.
? 남은 나트륨은 물과 세게 반응하고, NaN₃는 독성이 있어요. 에어백을 만드는 회사와 폐차장은 무엇을 조심해야 할까요? // The leftover sodium reacts violently with water, and NaN₃ is toxic. What should airbag makers and scrapyards be careful about?
> 나트륨 + 다른 물질 → 안정한 화합물 || sodium + other substances → a stable compound :: 회사는 위험한 나트륨을 곧바로 유리 같은 안전한 물질로 바꾸는 물질을 함께 넣었어요. // Makers added substances that at once turned the sodium into a safe, glass-like material.
> 폐차장: 터뜨리거나 떼어 내고, 장갑과 보안경 || scrapyard: set off or remove it, wear gloves and goggles :: 터지지 않은 에어백은 갑자기 터지거나 독성 고체가 샐 수 있어요. 요즘은 독성이 덜한 물질로 바꾸었어요. // An unused airbag may go off suddenly or leak toxic solid. Newer airbags use less toxic substances.
! N₂를 N₃로 고쳐 원자 수를 맞추기 → 작은 수를 바꾸면 다른 물질이 돼요. 앞의 계수만 바꿔요 // Changing N₂ to N₃ to balance atoms → Changing small numbers makes a different substance. Change only the numbers in front
* 계수를 맞추는 것은 원자가 사라지지 않는다는 약속이에요. // Balancing is a promise that no atoms disappear.
---
: 차가 부딪히고 눈을 한 번 깜박이기도 전에 에어백이 부풀어요. 무엇이 그렇게 빨리 주머니를 채울까요? 펌프로는 어림없어요. // In a crash, an airbag fills before you can blink. What could fill it so fast? No pump could do it.
$ NaN₃ → Na + N₂ :: 답은 화학 반응이에요. 손바닥에 놓일 만큼의 고체가 갈라지면서 질소 기체를 쏟아 내요. 그런데 이 식은 아직 틀렸어요. // The answer is a chemical reaction. A handful of solid splits and pours out nitrogen gas. But this equation is not right yet.
? 왼쪽에는 질소가 세 개, 오른쪽에는 두 개예요. 하나는 어디로 갔을까요? // There are three nitrogens on the left and two on the right. Where did one go?
$ 2NaN₃ → 2Na + 3N₂ :: 사라질 수는 없죠. 셋과 둘이 만나는 수는 여섯이에요. 그래서 앞에 2 와 3 을 붙이고, 나트륨에도 2 를 붙이면 짝이 맞아요. // Atoms cannot vanish. Three and two meet at six. So put a 2 and a 3 in front, and a 2 on the sodium, and everything matches.
: 화학식 속의 작은 수를 고치면 안 돼요. 햄버거 수를 맞추려고 햄버거 속 고기를 빼는 것과 같아요. 물건 자체가 달라져 버려요. // Don't touch the small numbers inside a formula. That is like changing what is in the burger to fix the number of burgers. It becomes something else.
$ 130 − 46 = 84 g :: 질량도 사라지지 않아요. 130 그램에서 나트륨 46 그램을 빼면 질소 84 그램. 기체가 되면 큰 배낭 하나를 채울 만큼 부풀어요. // Mass does not vanish either. Take 46 grams of sodium from 130 and you get 84 grams of nitrogen. As a gas, that fills a big backpack.
: 남은 나트륨은 위험해서, 만드는 사람들은 바로 안전한 물질로 바뀌게 했어요. 반응이 끝난 뒤에 무엇이 남는지까지 생각하는 것이 좋은 화학이에요. // The leftover sodium is dangerous, so engineers made it turn into something safe at once. Good chemistry thinks about what is left behind.
: 정리할게요. 계수를 맞추는 것은 숫자 놀이가 아니라, 원자는 사라지지 않는다는 약속이에요. // To sum up, balancing is not a number game. It is a promise that atoms never disappear.
# 블루베리가 자라지 않는 밭 // The garden where blueberries won't grow
k 4
~tab [식물~Plant] | [좋아하는 흙의 pH~Preferred soil pH] ; [블루베리~Blueberry] | 4.5~5.5 ; [감자~Potato] | 5.0~6.0 ; [양배추~Cabbage] | 6.5~7.5
S 어느 가족이 뒷마당에 블루베리를 심었는데 잎이 노랗게 되고 자라지 않아요. 흙의 pH를 재니 6.5였어요. 블루베리는 산성 흙을 좋아해요. // A family planted blueberries in their yard, but the leaves turned yellow and the plants stopped growing. The soil pH is 6.5. Blueberries like acidic soil.
? 흙의 pH를 6.5에서 4.5로 낮추려면 산성이 몇 배가 되어야 할까요? 넣을 물질은 산성이어야 할까요, 염기성이어야 할까요? // To lower the soil from pH 6.5 to 4.5, how many times more acidic must it become? Should the added substance be acidic or basic?
- pH의 차이를 구한다 // Find the difference in pH
- pH 1마다 10배임을 쓴다 // Use the fact that each pH unit means 10 times
- pH를 낮추는 쪽을 정한다 // Decide what lowers pH
> 6.5 − 4.5 = 2 :: pH 척도에서 두 칸이에요. // That is two steps on the pH scale.
> 10 × 10 = 100배 || 10 × 10 = 100 times :: pH는 한 칸마다 수소 이온의 농도가 10배씩 바뀌어요. 두 칸이면 20배가 아니라 100배예요. // Each step changes the concentration of hydrogen ions by 10 times. Two steps means 100 times, not 20.
> 산성 물질을 넣음 → H⁺가 늘어남 → pH가 내려감 || add acid → more H⁺ → lower pH :: 정원에서는 황 가루를 써요. 흙의 세균이 황을 천천히 황산으로 바꿔 줘요. // Gardeners use powdered sulfur. Soil bacteria slowly turn it into sulfuric acid.
^ pH가 작을수록 산성이 세요. 4.5가 6.5보다 작으니 더 산성이라는 결과와 맞아요. // Lower pH means more acidic. 4.5 is lower than 6.5, which fits.
? 황 가루를 너무 많이 넣어 흙이 pH 3.5가 됐어요. 목표인 4.5보다 몇 배 산성일까요? 석회(염기)를 넣으면 무슨 일이 일어날까요? // Too much sulfur made the soil pH 3.5. How many times more acidic is that than the goal of 4.5? What does adding lime, a base, do?
> 4.5 − 3.5 = 1 → 10배 || 4.5 − 3.5 = 1 → 10 times :: 한 칸이니 10배예요. // One step means 10 times.
> 산 + 염기 → 염 + 물 || acid + base → salt + water :: 중화가 일어나 남은 산이 줄고 pH가 올라가요. 조금씩 넣고 다시 재야 해요. // Neutralization uses up some acid, so the pH rises. Add a little at a time and test again.
? 같은 밭의 한쪽에 블루베리, 다른 쪽에 양배추를 심고 싶어요. 바로 옆에 붙여 심으면 왜 어려울까요? 해결 방법을 제안해 보세요. // The family wants blueberries and cabbages in the same garden. Why is it hard to plant them side by side? Suggest a solution.
> 4.5~5.5 와 6.5~7.5 → 겹치는 pH가 없음 || 4.5~5.5 and 6.5~7.5 → no overlap :: 한쪽에 맞추면 다른 쪽이 양분을 잘 빨아들이지 못해요. pH는 흙의 양분이 물에 녹는 정도를 바꿔요. // A pH that suits one stops the other from taking in nutrients well, because pH changes how well nutrients dissolve.
> 블루베리는 산성 흙을 담은 큰 화분이나 칸막이 밭에 || blueberries in large pots or a separate raised bed of acidic soil :: 물에 섞여 산이 퍼지는 것을 막아 저마다 알맞은 pH를 지켜요. // This keeps acid from spreading in the water, so each plant has the right pH.
! pH가 2 낮아지면 산성이 2배라고 하기 → 한 칸마다 10배이니 100배예요 // pH drops by 2, so it is twice as acidic → Each step is 10 times, so it is 100 times
* pH 한 칸은 10배, 두 칸은 100배예요. // One pH step is 10 times, and two steps are 100 times.
---
: 물도 주고 햇빛도 좋은데 블루베리 잎이 노래졌어요. 범인은 눈에 안 보이는 숫자, 흙의 pH 예요. // There is plenty of water and sun, yet the blueberry leaves turn yellow. The culprit is an invisible number, the pH of the soil.
$ 지금 6.5   목표 4.5 || now 6.5   goal 4.5 :: 지금 흙은 6.5 이고 블루베리는 4.5 를 좋아해요. 숫자가 작을수록 산성이 세니까 더 산성으로 만들어야 해요. // The soil is at 6.5, and blueberries like 4.5. A smaller number is more acidic, so we must add acid.
? 겨우 2 차이인데, 산성은 두 배만 되면 될까요? // The difference is only 2. So is twice as acidic enough?
$ 10 × 10 = 100배 || 10 × 10 = 100 times :: 여기가 함정이에요. pH 는 한 칸 내려갈 때마다 10 배씩 뛰는 계단이에요. 두 칸이면 100 배죠. // Here is the trap. pH is a staircase, and each step down is ten times. Two steps make a hundred.
: 그래서 황 가루를 뿌리고 몇 달을 기다려요. 흙 속의 세균이 천천히 산으로 바꿔 주거든요. 급하게 많이 넣으면 뿌리가 상해요. // So gardeners sprinkle sulfur and wait for months while bacteria in the soil slowly make acid. Too much too fast harms the roots.
$ 산 + 염기 → 염 + 물 || acid + base → salt + water :: 너무 많이 넣었다면요? 석회 같은 염기를 조금 넣어요. 산과 염기가 만나 서로를 지우는 것이 중화예요. // What if you overdo it? Add a little base, such as lime. Acid and base cancel each other. That is neutralization.
: 양배추는 거의 중성 흙을 좋아해요. 그러니 블루베리와 한 밭에 두지 말고 화분을 따로 주세요. 식물마다 좋아하는 자리가 있어요. // Cabbages like nearly neutral soil. So give the blueberries their own pot. Every plant has its favourite place.
: 정리할게요. pH 한 칸은 10 배예요. 작은 숫자 차이를 얕보지 마세요. // To sum up, one pH step means ten times. Never underestimate a small difference in pH.
# 겨울 도로에 어떤 소금을 뿌릴까 // Which salt for the winter road?
k 1
~tab [물질~Substance] | [화학식~Formula] | [얼음을 녹이는 가장 낮은 온도~Lowest working temperature] ; [염화 나트륨~Sodium chloride] | NaCl | −9 °C ; [염화 칼슘~Calcium chloride] | ? | −29 °C
S 오타와의 도로 담당자가 소금을 고르고 있어요. 소금이 녹아 이온으로 갈라지면 물이 얼기 어려워져요. 녹아 나온 이온이 많을수록 효과가 커요. 칼슘 이온은 Ca²⁺, 염화 이온은 Cl⁻예요. // Ottawa's road crew is choosing a salt. When salt dissolves, it separates into ions, which makes it harder for water to freeze. The more ions, the stronger the effect. The calcium ion is Ca²⁺ and the chloride ion is Cl⁻.
? 염화 칼슘의 화학식을 쓰고, 두 물질의 단위 하나가 녹을 때 이온이 몇 개씩 나오는지 견주어 보세요. // Write the formula of calcium chloride, and compare how many ions come from one unit of each substance when it dissolves.
- 전하의 합이 0이 되는 비율을 찾는다 // Find the ratio that makes the total charge zero
- 단위 하나에 든 이온을 모두 센다 // Count all the ions in one unit
> +2 − 1 − 1 = 0 → CaCl₂ :: 칼슘의 +2를 없애려면 −1인 염화 이온이 둘 필요해요. // Two chloride ions of −1 are needed to cancel calcium's +2.
> NaCl → Na⁺ + Cl⁻ : 2개 || NaCl → Na⁺ + Cl⁻ : 2 ions :: 하나씩 갈라져요. // It gives one of each.
> CaCl₂ → Ca²⁺ + 2Cl⁻ : 3개 || CaCl₂ → Ca²⁺ + 2Cl⁻ : 3 ions :: 단위 수가 같다면 이온이 1.5배 나와요. 더 추운 날에도 듣는 까닭 가운데 하나예요. // With the same number of units, it gives 1.5 times as many ions. This is one reason it works on colder days.
^ 갈라진 뒤의 전하도 +2 − 1 − 1 = 0이에요. 용액 전체는 전하를 띠지 않아요. // After separating, the charges still add to +2 − 1 − 1 = 0. The solution as a whole has no charge.
? 염화 마그네슘(Mg²⁺)도 제설에 써요. 화학식과 나오는 이온의 수를 구해 보세요. // Magnesium chloride (Mg²⁺) is also used on roads. Find its formula and the number of ions it gives.
> +2 − 1 − 1 = 0 → MgCl₂ :: 마그네슘은 칼슘과 같은 2족이라 전하도 같아요. // Magnesium is in group 2 like calcium, so it has the same charge.
> Mg²⁺ + 2Cl⁻ : 3개 || Mg²⁺ + 2Cl⁻ : 3 ions :: 염화 칼슘처럼 셋이에요. // It gives three ions, as calcium chloride does.
? 염화 칼슘은 염화 나트륨보다 훨씬 비싸요. 기온이 −5 °C인 날과 −20 °C인 날에 저마다 무엇을 뿌릴지 정하고, 어느 쪽이든 뿌리는 양을 줄여야 하는 까닭을 써 보세요. // Calcium chloride costs far more than sodium chloride. Choose a salt for a day at −5 °C and a day at −20 °C, and explain why the amount of either should be limited.
> −5 °C → NaCl,   −20 °C → CaCl₂ :: −5 °C는 −9 °C보다 따뜻해 싼 소금이면 충분해요. −20 °C에서는 NaCl이 거의 듣지 않아요. // At −5 °C, warmer than −9 °C, the cheap salt is enough. At −20 °C, NaCl hardly works.
> Cl⁻가 녹은 물과 함께 강과 호수로 || Cl⁻ runs off with meltwater to rivers and lakes :: 염화 이온은 잘 없어지지 않아 민물 생물을 해치고, 다리와 자동차의 금속을 빨리 녹슬게 해요. // Chloride does not break down. It harms freshwater life and makes metal in bridges and cars rust faster.
! 염화 칼슘을 CaCl로 쓰기 → 전하가 +2 − 1 = +1로 남아요. 합이 0이 되도록 CaCl₂로 써요 // Writing calcium chloride as CaCl → That leaves a charge of +2 − 1 = +1. Write CaCl₂ so the total is 0
* 화학식의 작은 수는 전하의 합을 0으로 만드는 수예요. // The small numbers in a formula make the charges add to zero.
---
: 눈 오는 날 트럭이 뿌리는 하얀 알갱이, 모두 똑같은 소금일까요? 아주 추운 날에는 다른 소금을 써요. 비밀은 화학식에 있어요. // On snowy days trucks spread white grains. Are they all the same salt? On very cold days, crews use a different one. The secret is in the formula.
$ Ca²⁺   Cl⁻ :: 칼슘 이온은 플러스 둘, 염화 이온은 마이너스 하나예요. 화합물은 전체 전하가 영이어야 해요. // The calcium ion is plus two, and the chloride ion is minus one. A compound must have a total charge of zero.
? 그럼 칼슘 하나에 염화 이온이 몇 개 있어야 할까요? // So how many chloride ions does one calcium need?
$ +2 − 1 − 1 = 0 → CaCl₂ :: 두 개죠. 그래서 뒤에 작은 2 를 써요. 이 수는 외우는 것이 아니라 전하를 맞추면 저절로 나와요. // Two. That is why we write a small 2. You don't memorize it. It comes from balancing the charges.
$ NaCl: 2   CaCl₂: 3 :: 물에 녹으면 이온으로 갈라져요. 염화 나트륨은 둘, 염화 칼슘은 셋이에요. 이온이 많을수록 물 분자가 줄지어 얼기 어려워요. // In water they split into ions. Sodium chloride gives two, and calcium chloride gives three. More ions make it harder for water to line up and freeze.
: 그럼 늘 염화 칼슘이 좋을까요? 비싸요. 별로 안 추운 날에는 싼 소금으로 충분하죠. 날씨를 보고 고르는 것이 똑똑해요. // So is calcium chloride always better? It costs more. On milder days the cheap salt does the job. The smart choice depends on the weather.
: 그리고 어느 소금이든 봄이 되면 강으로 가요. 염화 이온은 사라지지 않고 물고기와 개구리를 괴롭혀요. 필요한 만큼만 뿌려야 해요. // And in spring, every salt ends up in the river. Chloride does not go away, and it harms fish and frogs. Use only what is needed.
: 정리할게요. 화학식의 작은 수는 전하를 영으로 맞춘 결과예요. 전하를 알면 화학식을 스스로 쓸 수 있어요. // To sum up, the small numbers in a formula balance the charges to zero. Know the charges, and you can write the formula yourself.
@snc2d-d
# 지붕을 하얗게 칠하면 // What if we paint the roof white?
k 2
~tab [지붕~Roof] | [반사율~Albedo] | [넓이~Area] ; [검은 지붕~Black roof] | 0.10 | 100 m² ; [흰 지붕~White roof] | 0.70 | 100 m²
S 여름 한낮, 햇빛이 지붕 1 m²마다 1초에 800 J의 에너지를 가져다줘요(800 W/m²). 도시는 건물 지붕을 희게 칠하는 계획을 살펴보고 있어요. 반사율은 받은 햇빛 가운데 되돌려 보내는 비율이에요. // At noon in summer, sunlight brings 800 J of energy each second to every square metre of roof (800 W/m²). A city is considering painting its roofs white. Albedo is the fraction of sunlight that a surface reflects.
? 두 지붕이 1초에 흡수하는 에너지를 저마다 구하고, 흰 지붕이 얼마나 줄이는지 말해 보세요. // Find the energy each roof absorbs per second, and say how much the white roof cuts it.
- 지붕 전체가 받는 햇빛을 구한다 // Find the sunlight reaching the whole roof
- 흡수하는 비율은 1에서 반사율을 뺀 값이다 // The fraction absorbed is 1 minus the albedo
- 두 값을 견준다 // Compare the two values
> 800 × 100 = 80 000 W :: 두 지붕이 받는 햇빛은 똑같아요. // Both roofs receive the same sunlight.
> 검은 지붕: 80 000 × 0.90 = 72 000 W || black: 80 000 × 0.90 = 72 000 W :: 10퍼센트를 되돌리고 90퍼센트를 흡수해요. // It reflects 10 percent and absorbs 90 percent.
> 흰 지붕: 80 000 × 0.30 = 24 000 W || white: 80 000 × 0.30 = 24 000 W :: 70퍼센트를 되돌려 보내요. // It reflects 70 percent.
> 72 000 ÷ 24 000 = 3 → 3분의 1로 || 72 000 ÷ 24 000 = 3 → one third :: 되돌아간 햇빛은 대부분 다시 우주로 나가 지붕과 집을 데우지 않아요. // Most of the reflected sunlight goes back toward space and does not heat the roof or the house.
^ 검은 지붕이 되돌린 8000 W와 흡수한 72 000 W를 더하면 80 000 W예요. 에너지가 사라지지 않았어요. // For the black roof, 8000 W reflected plus 72 000 W absorbed is 80 000 W. No energy is lost.
? 몇 해 지나 흰 지붕에 먼지가 앉아 반사율이 0.50이 됐어요. 이제 얼마를 흡수할까요? // After a few years, dust lowers the white roof's albedo to 0.50. How much does it absorb now?
> 80 000 × 0.50 = 40 000 W :: 절반을 되돌리고 절반을 흡수해요. // It reflects half and absorbs half.
> 40 000 ÷ 24 000 ≈ 1.7배 || 40 000 ÷ 24 000 ≈ 1.7 times :: 새것보다 많이 흡수하지만 검은 지붕의 72 000 W보다는 훨씬 적어요. 가끔 씻어 주면 좋아요. // It absorbs more than when new, but far less than the black roof's 72 000 W. Washing it helps.
? 반사율이 높은 흰 지붕이 오타와의 겨울에는 손해일까요? 겨울의 햇빛과 눈까지 생각해 판단하고, 흰 지붕이 온실 기체의 문제를 풀어 주는지도 말해 보세요. // Is a white roof a disadvantage in Ottawa's winter? Judge this using winter sunlight and snow, and say whether white roofs solve the problem of greenhouse gases.
> 겨울: 햇빛이 약하고 짧으며, 눈이 덮으면 어느 지붕이나 하얌 || winter: weak, short sunlight, and snow makes any roof white :: 그래서 난방에서 손해 보는 양은 여름에 얻는 이익보다 대개 작아요. 단열이 더 중요해요. // The heating penalty is usually smaller than the summer benefit. Insulation matters more.
> 온실 기체는 그대로 || greenhouse gases stay the same :: 에어컨을 덜 써 배출을 조금 줄이지만, 이미 쌓인 기체가 열을 붙잡는 일은 멈추지 못해요. // Using less air conditioning cuts emissions a little, but it does not stop gases already in the air from holding heat.
! 반사율이 0.70이면 70퍼센트를 흡수한다고 하기 → 70퍼센트를 되돌려 보내고 30퍼센트만 흡수해요 // An albedo of 0.70 means 70 percent is absorbed → 70 percent is reflected, and only 30 percent is absorbed
* 흡수한 에너지 = 받은 햇빛 × (1 − 반사율). // Energy absorbed = sunlight received × (1 − albedo).
---
: 더운 날 검은 티셔츠와 흰 티셔츠, 무엇을 고르나요? 건물도 옷을 갈아입을 수 있어요. 지붕을 희게 칠하는 거예요. // On a hot day, do you choose a black shirt or a white one? Buildings can change clothes too, by getting a white roof.
$ 800 × 100 = 80 000 W :: 지붕 하나가 받는 햇빛은 80000 와트예요. 전기난로 쉰 개를 켠 것과 비슷해요. 두 지붕 모두 똑같이 받아요. // One roof receives 80000 watts of sunlight, like about fifty electric heaters. Both roofs get the same.
? 그런데 왜 검은 지붕이 훨씬 뜨거울까요? // Then why does the black roof get so much hotter?
$ 0.90 → 72 000 W   0.30 → 24 000 W :: 되돌려 보내는 비율이 다르기 때문이에요. 검은 지붕은 90 퍼센트를 삼키고, 흰 지붕은 30 퍼센트만 삼켜요. 세 배 차이죠. // Because they send back different shares. The black roof swallows 90 percent and the white one only 30. That is three times less.
: 이 되돌려 보내는 비율을 반사율이라고 해요. 지구에도 반사율이 있어요. 눈과 얼음은 지구의 흰 지붕이에요. // This share is called albedo. Earth has an albedo too. Snow and ice are Earth's white roof.
: 그러면 얼음이 녹으면 어떻게 될까요. 흰 지붕이 벗겨지고 검은 바다가 드러나 햇빛을 더 삼켜요. 지붕 하나의 셈이 지구 전체의 이야기가 되죠. // So think what happens when ice melts. The white roof comes off, dark ocean appears, and more sunlight is swallowed. One roof tells the story of the whole planet.
: 흰 지붕은 여름을 시원하게 해 주지만, 공기 속에 쌓인 온실 기체를 없애지는 못해요. 도움이 되는 한 조각이지 정답 전체는 아니에요. // White roofs cool our summers, but they do not remove greenhouse gases from the air. They are one helpful piece, not the whole answer.
: 정리할게요. 얼마나 받았느냐만 보지 말고 얼마나 되돌려 보내는지도 보세요. // To sum up, don't look only at how much sunlight arrives. Look at how much is sent back.
# 스케이트장이 열리는 날 // How many days will the rink be open?
k 1,4
~gr [첫 겨울부터 햇수~winters since the first record] ; [스케이트를 탄 날~skating days] ; [첫 시기~first period]= 0,58 1,66 2,49 3,61 4,56 | [20년 뒤~20 years later]= 20,50 21,38 22,54 23,45 24,48 | [40년 뒤~40 years later]= 40,41 41,29 42,18 43,40 44,37
S 어느 도시의 언 운하에서 스케이트를 탈 수 있던 날을 해마다 적어 왔어요. 그래프에는 5년씩 묶은 세 시기의 기록이 있어요. (자료는 예로 만든 거예요.) // A city has recorded how many days people could skate on its frozen canal each winter. The graph shows three periods of 5 years. (The data are made up as an example.)
? 세 시기의 평균을 저마다 구하고 경향을 말해 보세요. 왜 한 해의 기록으로 기후를 말하면 안 될까요? // Find the average for each period and describe the trend. Why should you not use a single winter to describe climate?
- 시기마다 다섯 값을 더해 5로 나눈다 // Add the five values in each period and divide by 5
- 평균끼리 견준다 // Compare the averages
- 한 해의 값이 얼마나 들쭉날쭉한지 본다 // Look at how much single years jump around
> (58 + 66 + 49 + 61 + 56) ÷ 5 = 58일 || (58 + 66 + 49 + 61 + 56) ÷ 5 = 58 days :: 첫 시기의 평균이에요. // This is the average of the first period.
> (50 + 38 + 54 + 45 + 48) ÷ 5 = 47일 || (50 + 38 + 54 + 45 + 48) ÷ 5 = 47 days :: 20년 뒤 11일 줄었어요. // Twenty years later, it is 11 days fewer.
> (41 + 29 + 18 + 40 + 37) ÷ 5 = 33일 || (41 + 29 + 18 + 40 + 37) ÷ 5 = 33 days :: 다시 14일 줄어, 40년 동안 25일이 사라졌어요. // It falls by 14 more, for a loss of 25 days in 40 years.
> 날씨 = 한 해의 일,   기후 = 오랜 평균 || weather = one winter,   climate = the long-term average :: 21번째 겨울(38일)과 22번째 겨울(54일)만 보면 오히려 늘어난 것처럼 보여요. 평균을 내야 들쭉날쭉함에 숨은 경향이 보여요. // Winters 21 and 22 alone, 38 and 54 days, look like an increase. Averages bring out the trend hidden in the ups and downs.
^ 58, 47, 33은 저마다 그 시기의 가장 작은 값과 가장 큰 값 사이에 있어요. // 58, 47 and 33 each lie between the smallest and largest values of their period.
? 40년 동안 25일이 줄었어요. 이 빠르기가 이어지면 20년 뒤의 평균은 며칠쯤일까요? // The average fell by 25 days in 40 years. At this rate, what will the average be 20 years later?
> 25 ÷ 40 ≈ 0.6일/년 || 25 ÷ 40 ≈ 0.6 days per year :: 한 해에 줄어드는 빠르기예요. // This is the yearly rate of loss.
> 33 − 0.625 × 20 ≈ 20일 || 33 − 0.625 × 20 ≈ 20 days :: 직선으로 이어진다고 본 거친 예상이에요. // This is a rough forecast that assumes a straight line.
? 42번째 겨울의 18일을 보고 신문이 “스케이트장, 이제 끝났다”라고 썼어요. 이 제목을 평가하고, 도시가 할 수 있는 적응과 원인 줄이기를 하나씩 제안해 보세요. // After winter 42, with only 18 days, a newspaper wrote, “The rink is finished.” Evaluate this headline, and suggest one way to adapt and one way to reduce the cause.
> 한 해만의 결론 → 다음 두 해는 40일, 37일 || based on one year → the next two winters had 40 and 37 :: 끝났다는 말은 지나치지만, 줄어드는 경향은 진짜예요. // “Finished” goes too far, but the downward trend is real.
> 적응: 인공 얼음 빙판,   줄이기: 난방과 교통의 화석 연료 줄이기 || adapt: a refrigerated rink,   reduce: less fossil fuel for heat and transport :: 적응은 이미 온 변화를 견디게 하고, 줄이기는 앞으로의 변화를 작게 해요. // Adapting copes with change already here, and reducing makes future change smaller.
! 올겨울이 추웠으니 기후가 추워졌다고 하기 → 한 해는 날씨예요. 기후는 적어도 30년쯤의 평균으로 말해요 // This winter was cold, so the climate is cooling → One year is weather. Climate is usually described with about 30 years of averages
* 날씨는 하루의 기분, 기후는 오랜 성격이에요. // Weather is a mood, and climate is a personality.
---
: 할머니는 겨울이면 두 달 내내 스케이트를 탔다고 하세요. 정말일까요, 아니면 옛날이 좋아 보이는 걸까요? 기록으로 확인해 봐요. // Grandma says she used to skate for two months every winter. Is it true, or do old days just seem better? Let's check the records.
? 그래프의 점들이 위아래로 마구 뛰어요. 어떻게 하면 경향이 보일까요? // The points jump up and down. How can we find the trend?
$ 58 → 47 → 33 :: 다섯 해씩 묶어 평균을 내요. 58 일, 47 일, 33 일. 이제 또렷하죠. 40 년 동안 25 일이 사라졌어요. // Average them in groups of five. 58 days, 47 days, 33 days. Now it is clear. In 40 years, 25 days have disappeared.
$ 21번째 38 , 22번째 54 || winter 21: 38 , winter 22: 54 :: 그런데 이 두 해만 보여 주면서 스케이트 타는 날이 늘고 있다고 말하는 사람이 있을 수 있어요. 거짓 숫자는 아니지만 거짓 이야기예요. // But someone could show only these two winters and claim that skating days are increasing. The numbers are true, but the story is false.
: 한 해는 날씨이고 오랜 평균이 기후예요. 어떤 친구가 하루 화냈다고 성격이 나쁘다고 하면 안 되는 것과 같아요. // One year is weather, and the long average is climate. You would not judge a friend's personality by one bad day.
: 그래서 과학자들은 30 년쯤의 평균으로 기후를 말해요. 짧은 자료로 큰 결론을 내리는 기사를 보면 한번 의심해 보세요. // That is why scientists use averages over about 30 years. Be suspicious of any article that draws a big conclusion from a few years.
: 줄어드는 겨울 앞에서 할 일은 두 가지예요. 인공 빙판처럼 바뀐 세상에 맞추는 것, 그리고 화석 연료를 줄여 변화를 늦추는 것이에요. // Faced with shorter winters, we have two jobs. Adapt, for example with refrigerated rinks, and slow the change by burning less fossil fuel.
: 정리할게요. 점 하나가 아니라 평균과 경향을 보세요. 그것이 기후를 읽는 방법이에요. // To sum up, don't look at a single point. Look at averages and trends. That is how to read climate.
# 열펌프로 바꾸면 배출이 줄까 // Does a heat pump really cut emissions?
k 4
~tab # | [가스 난로~Gas furnace] | [열펌프~Heat pump] ; [한 해에 쓰는 것~Used per year] | [천연가스~natural gas] | [전기 6000 kWh~6000 kWh of electricity] ; [CO₂~CO₂] | 4500 kg | ?
S 한 가족이 가스 난로를 열펌프로 바꾸려고 해요. 열펌프는 바깥의 열을 집 안으로 옮기는 기계라 태우는 것이 없지만 전기를 써요. 전기를 만들 때 나오는 이산화 탄소는 곳에 따라 달라요. 온타리오는 1 kWh에 약 0.05 kg, 석탄 발전이 많은 곳은 약 0.9 kg이에요. // A family wants to replace its gas furnace with a heat pump, a machine that moves heat from outside into the house. It burns nothing but uses electricity. The carbon dioxide from making electricity depends on the place, about 0.05 kg per kWh in Ontario and about 0.9 kg where most power comes from coal.
? 온타리오에서 열펌프로 바꾸면 한 해의 배출이 얼마나 줄어들까요? // In Ontario, how much would the heat pump cut the family's yearly emissions?
- 쓰는 전기에 1 kWh의 배출량을 곱한다 // Multiply the electricity used by the emissions per kWh
- 가스 난로의 배출량에서 뺀다 // Subtract from the gas furnace's emissions
> 6000 × 0.05 = 300 kg :: 전기를 쓰는 집에서는 연기가 안 나지만, 발전소에서 나온 몫을 세야 해요. // The house makes no smoke, but we must count what the power plants released.
> 4500 − 300 = 4200 kg :: 한 해에 이만큼 덜 내보내요. // This much less is released each year.
> 4200 ÷ 4500 ≈ 93% :: 온타리오의 전기는 대부분 원자력과 수력으로 만들어 이산화 탄소가 적기 때문이에요. // Ontario's electricity comes mostly from nuclear and hydro power, which release little carbon dioxide.
^ 300 kg은 4500 kg의 약 7퍼센트이고, 93퍼센트와 더하면 100퍼센트예요. // 300 kg is about 7 percent of 4500 kg, and 7 plus 93 is 100.
? 석탄 발전이 많은 곳에서 똑같이 바꾸면 어떻게 될까요? // What happens if a family makes the same change where most electricity comes from coal?
> 6000 × 0.9 = 5400 kg :: 같은 기계인데 배출은 온타리오의 18배예요. // It is the same machine, but it causes 18 times the emissions in Ontario.
> 5400 > 4500 → 오히려 900 kg 늘어남 || 5400 > 4500 → an increase of 900 kg :: 좋은 기계라도 전기를 어떻게 만드느냐에 따라 결과가 뒤집혀요. // Even a good machine can have the opposite effect, depending on how the electricity is made.
? 그래서 어떤 나라가 “열펌프는 소용없다”고 결론 내렸어요. 15년 동안 발전소를 풍력과 태양광으로 바꿀 계획이 있다면 이 결론이 옳을지 평가해 보세요. // So one country concludes that heat pumps are useless. If it plans to switch its power plants to wind and solar over 15 years, evaluate this conclusion.
> 4500 ÷ 6000 = 0.75 kg/kWh :: 1 kWh의 배출이 이보다 작아지면 열펌프가 이겨요. // Once emissions fall below this per kWh, the heat pump wins.
> 가스 난로는 언제나 4500 kg || the gas furnace always gives 4500 kg :: 한번 단 난로는 15년쯤 써요. 가스는 깨끗해질 수 없지만 전기는 해마다 깨끗해질 수 있으니, 발전소와 난방을 함께 바꾸는 것이 옳아요. // A furnace lasts about 15 years. Gas cannot get cleaner, but electricity can every year. So the power plants and the heating should change together.
! 전기로 돌아가니 배출이 0이라고 하기 → 전기를 만들 때 나온 이산화 탄소까지 세야 해요 // It runs on electricity, so it has zero emissions → Count the carbon dioxide released when the electricity was made
* 전기 기계가 얼마나 깨끗한지는 전기가 정해요. // An electric machine is only as clean as its electricity.
---
: 연기가 나지 않는 기계는 깨끗한 기계일까요? 눈에 안 보이는 곳까지 따라가 봐야 알 수 있어요. // Is a machine with no smoke a clean machine? To know, we must follow the wire to a place we cannot see.
$ 6000 × 0.05 = 300 kg :: 열펌프는 한 해에 전기를 6000 킬로와트시 써요. 온타리오라면 그 전기를 만들 때 이산화 탄소가 300 킬로그램 나와요. // The heat pump uses 6000 kilowatt hours a year. In Ontario, making that electricity releases 300 kilograms of carbon dioxide.
$ 4500 − 300 = 4200 kg :: 가스 난로는 4500 이었으니 4200 킬로그램이 줄어요. 아흔 세 퍼센트나요. // The gas furnace gave 4500, so we save 4200 kilograms. That is ninety three percent.
? 그럼 세상 어디서나 열펌프로 바꾸면 이만큼 좋아질까요? // So would a heat pump do this well anywhere in the world?
$ 6000 × 0.9 = 5400 kg :: 석탄으로 전기를 만드는 곳에서는 5400 킬로그램이 나와요. 가스보다 더 많아졌어요. 똑같은 기계인데 말이에요. // Where electricity comes from coal, it causes 5400 kilograms. That is worse than gas, with the very same machine.
: 그래서 배출을 따질 때는 굴뚝이 어디 있는지 물어야 해요. 우리 집에 없다고 없는 것이 아니라 발전소에 있을 수 있어요. // So when you judge emissions, ask where the smokestack is. It may not be at your house, but it could be at the power plant.
: 하지만 희망도 여기 있어요. 가스 난로는 평생 똑같이 내보내지만, 전기는 해마다 깨끗해질 수 있어요. 발전소가 바뀌면 온 나라의 열펌프가 함께 깨끗해져요. // But there is hope here too. A gas furnace pollutes the same all its life, while electricity can get cleaner each year. When the power plants change, every heat pump gets cleaner at once.
: 정리할게요. 전기 기계의 깨끗함은 전기가 정해요. 기계와 발전소를 함께 바꿔야 해요. // To sum up, an electric machine is as clean as its electricity. We must change both together.
@snc2d-e
# 온몸이 보이는 가장 작은 거울 // The smallest mirror that shows your whole body
k 2
~flow 🧍 [키 160 cm~height 160 cm] > 🪞 [가장 작은 거울?~smallest mirror?] > 👁 [눈높이 150 cm~eyes at 150 cm]
S 키가 160 cm이고 눈높이가 150 cm인 학생이 방 벽에 평면거울을 걸려고 해요. 머리끝부터 발끝까지 한눈에 보고 싶지만 거울은 클수록 비싸요. // A student is 160 cm tall, with eyes 150 cm above the floor. They want to hang a flat mirror that shows them from head to toe, but larger mirrors cost more.
? 온몸을 볼 수 있는 가장 짧은 거울의 길이는 몇 cm일까요? 거울의 아래 끝은 바닥에서 몇 cm에 걸어야 할까요? // What is the shortest mirror that shows the whole body? How high above the floor should its bottom edge be?
- 발에서 나온 빛이 거울에서 반사되어 눈으로 오는 길을 그린다 // Trace light from the feet to the mirror and to the eyes
- 입사각과 반사각이 같으니 거울에 닿는 곳은 한가운데이다 // The angles are equal, so it hits the mirror halfway
- 머리끝도 똑같이 한다 // Do the same for the top of the head
> 발 → 거울 → 눈: 150 ÷ 2 = 75 cm || feet → mirror → eyes: 150 ÷ 2 = 75 cm :: 반사 법칙 때문에 빛은 발(0 cm)과 눈(150 cm)의 가운데 높이에서 반사돼요. 거울의 아래 끝이에요. // By the law of reflection, the light reflects halfway between the feet (0 cm) and the eyes (150 cm). That is the bottom edge.
> 머리끝 → 거울 → 눈: (160 + 150) ÷ 2 = 155 cm || head → mirror → eyes: (160 + 150) ÷ 2 = 155 cm :: 머리끝과 눈의 가운데가 거울의 위 끝이에요. // Halfway between the top of the head and the eyes is the top edge.
> 155 − 75 = 80 cm :: 위 끝에서 아래 끝을 빼면 거울의 길이예요. 키의 꼭 절반이에요. // Subtract the edges to get the length. It is exactly half the student's height.
^ 160 ÷ 2 = 80 cm로 같아요. 눈높이가 달라도 길이는 늘 키의 절반이에요. // 160 ÷ 2 = 80 cm, the same. Whatever the eye height, the length is always half the height.
? 키가 180 cm이고 눈높이가 168 cm인 언니도 같은 거울을 쓰려고 해요. 새로 사야 할 거울의 가장 짧은 길이와 거는 높이를 구해 보세요. // An older sibling, 180 cm tall with eyes at 168 cm, wants a mirror too. Find the shortest length and where to hang it.
> 180 ÷ 2 = 90 cm :: 키의 절반이 필요해요. // Half the height is needed.
> 아래 끝: 168 ÷ 2 = 84 cm || bottom edge: 168 ÷ 2 = 84 cm :: 발과 눈의 가운데예요. 위 끝은 84 + 90 = 174 cm예요. // It is halfway between the feet and the eyes. The top edge is at 84 + 90 = 174 cm.
? 80 cm 거울로 허리까지만 보이던 사람이 “뒤로 물러서면 발까지 보일 것”이라고 해요. 맞을까요? 볼록 거울이라면 어떨까요? // Someone sees only down to the waist in a mirror and says, “If I step back, I will see my feet.” Is that right? What if the mirror were convex?
> 평면거울: 멀어져도 거울에 닿는 가운데 높이는 그대로 || flat mirror: the halfway height does not change with distance :: 뒤로 가면 상도 똑같이 멀어져 보이는 범위가 그대로예요. 거울의 자리나 길이를 바꿔야 해요. // Stepping back moves the image back too, so you see the same part of yourself. You must move the mirror or get a longer one.
> 볼록 거울: 넓게 보이지만 작게 보임 || convex mirror: a wider view, but smaller :: 빛을 퍼지게 해서 작은 거울로도 온몸이 보여요. 대신 모습이 작아지고 비율이 조금 달라 보여요. // It spreads light out, so even a small one shows the whole body, but the image is smaller and a little distorted.
! 온몸을 보려면 거울도 키만큼 커야 한다고 하기 → 빛이 가운데 높이에서 반사되니 키의 절반이면 돼요 // A full view needs a mirror as tall as you → Light reflects at the halfway height, so half your height is enough
* 거울은 키의 절반이면 충분해요. // A mirror half your height is enough.
---
: 온몸이 보이는 거울을 사러 갔더니 값이 꽤 비싸요. 꼭 내 키만 한 거울이 필요할까요? 빛의 길을 따라가 보면 돈을 아낄 수 있어요. // You go to buy a full length mirror, and it is expensive. Must it be as tall as you are? Follow the light and you can save money.
? 내 발을 보려면 거울의 어느 높이를 봐야 할까요? // To see your feet, what height on the mirror do you look at?
$ 150 ÷ 2 = 75 cm :: 바닥이 아니에요. 발에서 나온 빛이 거울에서 튀어 눈으로 와요. 들어간 각과 나온 각이 같으니 꼭 가운데, 75 센티미터에서 튀어요. // Not the bottom. Light from your feet bounces off the mirror to your eyes. The angles are equal, so it bounces exactly halfway, at 75 centimetres.
$ (160 + 150) ÷ 2 = 155 cm :: 머리끝도 똑같아요. 머리끝과 눈의 가운데인 155 센티미터면 돼요. // The top of your head works the same way. Halfway between your head and your eyes is 155 centimetres.
$ 155 − 75 = 80 cm :: 그러면 거울은 80 센티미터예요. 키 160 의 꼭 절반이죠. 우연이 아니라 반사 법칙이 만든 결과예요. // So the mirror is 80 centimetres long, exactly half of 160. That is no accident. The law of reflection makes it so.
: 많은 사람이 뒤로 물러서면 더 보일 거라고 생각해요. 집에서 꼭 해 보세요. 발이 안 보이던 거울은 아무리 물러서도 발이 안 보여요. // Many people think stepping back will show more. Try it at home. If a mirror did not show your feet, it still won't, however far you go.
: 가게 구석의 볼록 거울은 달라요. 빛을 퍼뜨려 넓게 보여 주지만 모두 작게 보여요. 넓이와 크기를 맞바꾼 거예요. // The curved mirror in the corner of a store is different. It shows a wide view, but everything looks small. It trades size for width.
: 정리할게요. 거울은 키의 절반이면 돼요. 단, 눈높이에 맞춰 알맞은 높이에 거세요. // To sum up, half your height is enough, as long as you hang it at the right height for your eyes.
# 빛이 새지 않는 유리줄 // The glass thread that keeps light inside
k 3
~tab [물질~Material] | [굴절률~Index of refraction] ; [공기~Air] | 1.00 ; [광섬유의 유리~Fibre glass] | 1.50
S 인터넷 신호는 머리카락처럼 가는 유리줄인 광섬유 속을 빛으로 달려요. 빛은 유리의 옆면에 닿을 때마다 밖으로 새지 않고 안으로 반사되어야 해요. 어떤 빛은 옆면에 세운 법선과 60°를 이루며 닿아요. (sin 41.8° = 0.667, sin 45° = 0.707, sin 62.5° = 0.887, sin 60° = 0.866) // Internet signals travel as light through optical fibres, glass threads as thin as a hair. Each time the light hits the side, it must reflect back inside and not leak out. One ray hits the side at 60° from the normal. (sin 41.8° = 0.667, sin 45° = 0.707, sin 62.5° = 0.887, sin 60° = 0.866)
? 유리와 공기 사이의 임계각을 구하고, 이 빛이 밖으로 새는지 판단해 보세요. // Find the critical angle between the glass and air, and decide whether this ray leaks out.
- 임계각에서는 굴절각이 90°임을 쓴다 // At the critical angle, the angle of refraction is 90°
- 스넬의 법칙에 넣어 sin 값을 구한다 // Use Snell's law to find the sine
- 60°와 견준다 // Compare with 60°
> 1.50 × sin C = 1.00 × sin 90° :: 임계각 C로 닿으면 굴절한 빛이 옆면을 따라 스쳐 가요. sin 90°는 1이에요. // At the critical angle C, the refracted ray skims along the surface. The sine of 90° is 1.
> sin C = {1.00|1.50} = 0.667 → C = 41.8° :: 주어진 값에서 sin이 0.667인 각을 찾아요. // Find the angle whose sine is 0.667 from the given values.
> 60° > 41.8° → 전반사 || 60° > 41.8° → total internal reflection :: 임계각보다 크게 닿으면 굴절할 수 없어 빛이 모두 안으로 되돌아와요. // Beyond the critical angle, light cannot refract out, so all of it reflects back inside.
^ 60°를 넣으면 1.50 × 0.866 = 1.30이에요. sin은 1보다 클 수 없으니 밖으로 나가는 각이 없다는 뜻이고, 결과와 맞아요. // Putting in 60° gives 1.50 × 0.866 = 1.30. No sine can exceed 1, so there is no angle at which light gets out, which agrees.
? 광섬유를 너무 세게 꺾었더니 빛이 옆면에 35°로 닿게 됐어요. 어떻게 될까요? // The fibre is bent too sharply, and light now hits the side at 35°. What happens?
> 35° < 41.8° :: 임계각보다 작아요. // This is less than the critical angle.
> 일부가 굴절해 밖으로 샘 → 신호가 약해짐 || some refracts out → the signal weakens :: 그래서 설치하는 사람은 광섬유를 크게 둥글려서 놓아요. // That is why installers lay fibres in wide curves.
? 진짜 광섬유는 유리를 굴절률 1.33인 막으로 감쌌다고 해 봐요. 임계각은 얼마가 되고, 60°로 닿은 빛은 어떻게 될까요? 그래도 막을 씌우는 까닭은 무엇일까요? // Suppose the glass is covered with a layer of index 1.33. What is the critical angle now, and what happens to the 60° ray? Why cover the glass at all?
> sin C = {1.33|1.50} = 0.887 → C = 62.5° :: 두 굴절률이 가까울수록 임계각이 커져요. // The closer the two indexes, the larger the critical angle.
> 60° < 62.5° → 일부가 샘 || 60° < 62.5° → some leaks out :: 그러니 빛을 옆면과 더 나란하게, 62.5°보다 크게 넣어야 해요. // So light must be sent in more nearly parallel to the sides, at more than 62.5°.
> 막 → 긁힘, 먼지, 옆 섬유와 닿음에서 지킴 || the layer → protects from scratches, dust and touching fibres :: 맨 유리는 무엇이 닿기만 해도 그 자리의 굴절률이 바뀌어 빛이 새요. 막이 있으면 어디서나 조건이 같아요. // On bare glass, anything touching it changes the index there and light leaks. A layer keeps conditions the same everywhere.
! 임계각보다 작게 닿으면 전반사한다고 하기 → 임계각보다 클 때, 그리고 굴절률이 큰 쪽에서 작은 쪽으로 갈 때만 전반사해요 // Total internal reflection happens below the critical angle → It happens above the critical angle, and only going from a higher index to a lower one
* 큰 굴절률에서 작은 쪽으로, 임계각보다 크게: 이 둘이 맞아야 빛이 갇혀요. // From high index to low, and beyond the critical angle: only then is light trapped.
---
: 여러분이 보는 영상은 바다 밑의 유리줄을 지나왔을지도 몰라요. 머리카락만 한 유리 속을 빛이 수천 킬로미터 달리는데, 왜 옆으로 새지 않을까요? // The video you watch may have crossed the ocean through a thread of glass. Light runs thousands of kilometres inside it. Why doesn't it leak out the side?
$ sin C = 1.00 ÷ 1.50 = 0.667 :: 유리에서 공기로 나갈 때 빛은 바깥으로 더 꺾여요. 점점 눕히다 보면 어느 각에서 표면을 스치게 되는데, 그것이 임계각이에요. // Going from glass to air, light bends outward. Tilt it more and more, and at one angle it skims the surface. That is the critical angle.
$ C = 41.8° :: 이 유리에서는 41.8 도예요. // For this glass, it is 41.8 degrees.
? 그러면 60 도로 닿은 빛은 어디로 갈까요? // So where does light that hits at 60 degrees go?
: 나갈 길이 없어요. 스치는 것보다 더 누웠으니 밖으로 갈 각이 남아 있지 않죠. 그래서 거울보다도 완벽하게 모두 안으로 되돌아와요. 이것이 전반사예요. // It has no way out. It is tilted past skimming, so no outside angle is left. All of it comes back in, better than any mirror. That is total internal reflection.
$ 35° < 41.8° → 샘 || 35° < 41.8° → leaks :: 하지만 줄을 꽉 꺾으면 빛이 35 도로 서서 닿아요. 그러면 일부가 새죠. 광섬유를 접으면 안 되는 까닭이에요. // But if you fold the fibre sharply, light hits at 35 degrees and some leaks. That is why you must never fold one.
: 물속에서 수면을 올려다보면 어느 각부터는 수면이 거울처럼 보여요. 똑같은 일이에요. 수영장에서 한번 찾아보세요. // Look up from under water, and past a certain angle the surface looks like a mirror. It is the same thing. Look for it at the pool.
: 정리할게요. 굴절률이 큰 곳에서 작은 곳으로, 임계각보다 크게 닿을 때 빛은 갇혀요. // To sum up, light is trapped when it goes from a higher index toward a lower one, beyond the critical angle.
# 벽에 영화를 띄우자 // Let's project a movie on the wall
k 4
~tab [재는 것~Quantity] | [값~Value] ; [렌즈의 초점 거리~Focal length] | 10.0 cm ; [작은 화면에서 렌즈까지~Small screen to lens] | 10.2 cm ; [작은 화면의 높이~Height of small screen] | 3.6 cm
S 친구들과 뒷마당에서 영화를 보려고 해요. 영사기는 안에 든 작고 밝은 화면의 빛을 볼록 렌즈로 모아 멀리 있는 벽에 크게 비춰요. // You want to show a movie on a wall in the backyard. A projector uses a convex lens to send light from a small bright screen inside it to a distant wall, where a large image forms.
? 또렷한 상이 생기려면 벽을 렌즈에서 몇 m에 두어야 할까요? 그때 상의 높이는 얼마이고, 작은 화면은 어떻게 넣어야 할까요? // How far from the lens must the wall be for a sharp image? How tall is the image, and which way up must the small screen be?
- 렌즈 공식으로 상까지의 거리를 구한다 // Use the lens equation to find the image distance
- 거리의 비로 배율을 구한다 // Find the magnification from the ratio of distances
- 실상의 방향을 떠올린다 // Recall the orientation of a real image
> {1|d상} = {1|10.0} − {1|10.2} = {0.2|102} || {1|di} = {1|10.0} − {1|10.2} = {0.2|102} :: 렌즈 공식 1/f = 1/d물체 + 1/d상을 상 쪽으로 옮겼어요. 물체는 작은 화면이에요. // This is the lens equation, 1/f = 1/do + 1/di, rearranged for the image. The small screen is the object.
> d상 = 102 ÷ 0.2 = 510 cm = 5.1 m || di = 102 ÷ 0.2 = 510 cm = 5.1 m :: 물체가 초점 바로 바깥에 있으면 상이 아주 멀리 생겨요. // When the object is just beyond the focal point, the image forms far away.
> 배율 = 510 ÷ 10.2 = 50배 || size ratio = 510 ÷ 10.2 = 50 times :: 상까지의 거리를 물체까지의 거리로 나눠요. // Divide the image distance by the object distance.
> 3.6 × 50 = 180 cm, 거꾸로 선 실상 || 3.6 × 50 = 180 cm, an inverted real image :: 벽에 맺히는 상은 실상이라 뒤집혀요. 그래서 작은 화면을 거꾸로 넣어야 벽에서 바로 서요. // An image on a wall is real, so it is inverted. The small screen goes in upside down so that the image is upright.
^ 1/10.2 + 1/510 = 0.0980 + 0.0020 = 0.100 = 1/10.0으로 맞아요. // 1/10.2 + 1/510 = 0.0980 + 0.0020 = 0.100 = 1/10.0, so it checks.
? 마당이 좁아 벽이 2.6 m밖에 안 떨어져 있어요. 작은 화면을 렌즈에서 10.4 cm로 옮기면 또렷할까요? 상의 높이는요? // The yard is small, and the wall is only 2.6 m away. If the small screen is moved to 10.4 cm from the lens, is the image sharp? How tall is it?
> {1|d상} = {1|10.0} − {1|10.4} = {0.4|104} → 260 cm || {1|di} = {1|10.0} − {1|10.4} = {0.4|104} → 260 cm :: 꼭 2.6 m라 또렷해요. 0.2 cm만 움직였는데 상은 2.5 m 가까워졌어요. // It is exactly 2.6 m, so it is sharp. Moving just 0.2 cm brought the image 2.5 m closer.
> 260 ÷ 10.4 = 25배 → 90 cm || 260 ÷ 10.4 = 25 times → 90 cm :: 가까울수록 상이 작아져요. // The closer the wall, the smaller the image.
? 상이 커지면 왜 어두워질까요? 5.1 m일 때와 2.6 m일 때의 밝기를 넓이로 견주고, 낮에 영화를 보기 어려운 까닭도 말해 보세요. // Why does a larger image look dimmer? Compare the brightness at 5.1 m and 2.6 m using area, and explain why a movie is hard to see by day.
> 높이 2배 → 넓이 2 × 2 = 4배 || 2 times the height → 2 × 2 = 4 times the area :: 가로도 함께 두 배가 되니까요. // The width doubles as well.
> 같은 빛 ÷ 4배 넓이 → 밝기 4분의 1 || same light ÷ 4 times the area → one quarter as bright :: 렌즈가 빛을 새로 만들지 않으니 넓게 퍼질수록 흐려져요. // A lens makes no new light, so spreading it out makes it dimmer.
> 낮: 햇빛도 벽에서 반사 → 어두운 부분이 밝아짐 || day: sunlight reflects off the wall too → dark parts look bright :: 영사기는 검정을 비출 수 없어요. 빛이 없는 곳이 검게 보일 뿐이라, 햇빛이 섞이면 그림이 묻혀요. // A projector cannot shine black. Dark parts are just places without light, so sunlight washes them out.
! 상이 흐리면 렌즈가 나쁜 것이라고 하기 → 벽의 자리와 상이 맺히는 자리가 다른 거예요. 렌즈와 화면 사이를 조금 바꿔 맞춰요 // A blurry image means a bad lens → The wall is not where the image forms. Adjust the lens position slightly
* 물체를 초점에 가까이 둘수록 상은 멀리, 크게 맺혀요. // The closer the object is to the focal point, the farther and larger the image.
---
: 여름밤 뒷마당 벽에 영화를 띄워 봅시다. 손가락만 한 화면이 사람 키보다 커지려면, 렌즈 하나와 셈 조금이면 돼요. // Let's show a movie on the backyard wall one summer night. To turn a finger sized screen into one as tall as a person, we need one lens and a little math.
$ 1/di = 1/10.0 − 1/10.2 :: 작은 화면은 렌즈에서 10.2 센티미터, 초점 거리는 10 센티미터예요. 초점을 살짝 벗어난 자리죠. 이 살짝이 마법을 부려요. // The small screen is 10.2 centimetres from the lens, and the focal length is 10. It sits just beyond the focal point. That tiny bit works magic.
$ di = 510 cm = 5.1 m :: 풀어 보면 상은 5.1 미터 앞에 맺혀요. 물체가 초점에 가까울수록 상은 멀리 달아나고 커져요. // Solve it, and the image forms 5.1 metres away. The closer the object is to the focal point, the farther and larger the image.
$ 510 ÷ 10.2 = 50 ,   3.6 × 50 = 180 cm :: 50 배예요. 3.6 센티미터가 180 센티미터가 됐어요. // Fifty times larger. 3.6 centimetres became 180.
? 그런데 벽에 비친 주인공이 거꾸로 서 있다면 무엇이 잘못됐을까요? // But what if the hero on the wall is standing upside down?
: 잘못된 것이 없어요. 벽에 맺히는 실상은 원래 뒤집혀요. 그래서 만드는 사람이 안쪽 화면을 미리 거꾸로 넣어 둬요. // Nothing is wrong. A real image on a wall is always inverted. So the makers put the inner screen in upside down.
: 크게 키우면 어두워지는 것도 기억하세요. 키를 두 배로 하면 넓이가 네 배라, 같은 빛이 네 배로 얇게 발려요. 버터를 넓은 빵에 바르는 것과 같아요. // Remember that bigger is dimmer. Twice as tall means four times the area, so the light is spread four times thinner, like butter on a larger slice of bread.
: 정리할게요. 초점 가까이 둘수록 상은 멀고 크고 어두워져요. 다음에 영화관에 가면 뒤쪽의 렌즈를 떠올려 보세요. // To sum up, the nearer the focal point, the farther, larger and dimmer the image. Think of the lens behind you next time you go to the movies.
`);
