/* Grade 11 물리 (SPH3U) 심화 카드(DEP)와 중간·기말 심화 문제(DXQ). 형식은 js/apply.js 맨 위에. 실험 숫자는 문제를 위해 만든 값 */
(window.DEP = window.DEP || []).push(String.raw`
@sph3u-b
# 스쿨존의 멈추는 거리 // Stopping distance in a school zone
k 2,3,5
~gr [시간 (s)~Time (s)] ; [속력 (m/s)~speed (m/s)] ; 0,14 0.8,14 1.5,9.8 2.2,5.6 3.13,0
S 운전자가 아이를 보고 0.80초 뒤에 브레이크를 밟았어요. 그 뒤 6.0 m/s²로 느려져요. // A driver sees a child, and 0.80 s later hits the brakes. The car then slows at 6.0 m/s².
? 50 km/h(14 m/s)로 달리던 차가 멈출 때까지 간 거리를 구하고, 그래프의 넓이로 확인해 보세요. // Find the total stopping distance from 50 km/h (14 m/s), and check it with the area under the graph.
- 반응하는 동안과 브레이크를 밟는 동안으로 나눈다 // Split the motion into reaction and braking
- 저마다 알맞은 식을 고른다 // Choose the right equation for each part
> 14 × 0.80 = 11.2 m :: 반응하는 동안에는 속력이 그대로예요. // The speed is constant during the reaction time.
> 0 = 14² − 2 × 6.0 × d → d = 16.3 m :: 시간을 모르니 v² = v₀² + 2ad를 써요. // Time is unknown, so use v² = v₀² + 2ad.
> 11.2 + 16.3 = 27.5 m :: 차 여섯 대쯤 되는 길이예요. // That is about six car lengths.
^ 그래프의 넓이: 네모 14 × 0.80 = 11.2, 세모 14 × 2.33 ÷ 2 = 16.3으로 합이 같아요. // The area is a rectangle, 14 × 0.80 = 11.2, plus a triangle, 14 × 2.33 ÷ 2 = 16.3, giving the same total.
? 30 km/h(8.3 m/s)였다면 얼마나 줄어들까요? // How much shorter is it from 30 km/h (8.3 m/s)?
> 8.3 × 0.80 + 8.3² ÷ 12 = 6.6 + 5.7 = 12.4 m :: 속력은 0.6배인데 거리는 0.45배예요. 브레이크 거리가 속력의 제곱을 따르기 때문이에요. // The speed is 0.6 times as much but the distance only 0.45 times, because braking distance follows the square of the speed.
> 13 m 앞의 아이: 30은 멈춤, 50은 거의 그대로 부딪힘 || child 13 m ahead: 30 stops, 50 hits at nearly full speed :: 50 km/h 차는 11.2 m를 갈 때까지 브레이크도 밟지 못했어요. // At 50 km/h, the car has gone 11.2 m before the brakes even start.
? 휴대 전화를 보다가 반응이 2.0초가 되면 50 km/h에서 얼마나 더 갈까요? // If a phone delays the reaction to 2.0 s, how much farther does the car go from 50 km/h?
> 14 × 1.2 = 16.8 m :: 늘어난 1.2초 동안 전속력으로 달려요. // It travels at full speed for the extra 1.2 s.
> 27.5 + 16.8 = 44.3 m :: 브레이크 성능은 그대로인데 거리가 60% 늘었어요. // The brakes are the same, yet the distance grows by 60%.
! 전체 시간에 평균 속력을 한 번만 곱하기 → 가속도가 바뀌는 곳에서 나누어 따로 구해요 // Using one average speed for the whole trip → Split where the acceleration changes
* 가속도가 바뀌면 구간을 나누고, 그래프의 넓이로 확인해요. // Split the motion where acceleration changes, and check with the area under the graph.
---
: 차가 바로 멈출 수 있을까요? 아이를 본 순간부터 멈출 때까지 두 가지 일이 일어나요. // Can a car stop at once? Two things happen between seeing a child and coming to rest.
: 첫째는 놀라서 발을 옮기는 시간이에요. 이때 차는 전속력으로 달리고 있어요. // First, the driver reacts and moves a foot. During that time, the car is still at full speed.
$ 14 × 0.80 = 11.2 m :: 겨우 영 점 팔 초인데 벌써 십일 미터를 갔어요. // It is only 0.8 seconds, but the car has already gone 11 metres.
$ 14² ÷ 12 = 16.3 m :: 둘째는 브레이크로 느려지는 거리예요. 속력을 제곱하는 것을 눈여겨보세요. // Second, the braking distance. Notice that the speed is squared.
? 속력을 오십에서 삼십으로 줄이면 거리가 얼마나 줄까요? // How much shorter is it if we go from 50 down to 30?
: 이십칠 점 오 미터가 십이 점 사 미터가 돼요. 절반도 안 되죠. 그래서 스쿨존은 삼십이에요. // It drops from 27.5 metres to 12.4 metres, less than half. That is why school zones use 30.
: 정리할게요. 가속도가 바뀌는 곳에서 나누고, 저마다 알맞은 식을 쓰세요. // To sum up, split the motion where acceleration changes, and use the right equation for each part.
# 담장을 넘는 공 // A ball that must clear a fence
k 1,3,4
~tab [값~Quantity] | [자료~Data] ; [처음 속력~Initial speed] | 32 m/s ; [각도~Angle] | 40° ; [때린 높이~Height of hit] | 1.0 m ; [담장까지~Distance to fence] | 95 m ; [담장 높이~Fence height] | 3.0 m
S 공기의 저항을 무시하고 야구공이 담장을 넘는지 알아봐요. g = 9.8 m/s²이에요. // Ignoring air resistance, does the baseball clear the fence? Use g = 9.8 m/s².
? 공이 담장 위치에 왔을 때의 높이를 구해 보세요. // Find the height of the ball when it reaches the fence.
- 처음 속도를 가로와 세로로 나눈다 // Split the initial velocity into horizontal and vertical parts
- 가로 운동에서 시간을 구해 세로 운동에 넣는다 // Get the time from the horizontal motion and use it in the vertical motion
> 32 cos 40° = 24.5 m/s, 32 sin 40° = 20.6 m/s :: 두 방향의 운동은 서로 영향을 주지 않아요. // The two directions do not affect each other.
> t = 95 ÷ 24.5 = 3.88 s :: 가로로는 힘이 없어 속력이 그대로예요. // There is no horizontal force, so that speed is constant.
> h = 1.0 + 20.6 × 3.88 − 4.9 × 3.88² = 1.0 + 79.9 − 73.8 = 7.1 m :: 3.0 m보다 4 m 높이 지나가니 홈런이에요. // It passes about 4 m above the 3.0 m fence, so it is a home run.
^ 세로 속도는 20.6 − 9.8 × 3.88 = −17.4 m/s로 내려오는 중이에요. 땅에서 멀지 않은 높이와 맞아요. // The vertical velocity is 20.6 − 9.8 × 3.88 = −17.4 m/s, so it is falling, which fits a low height near the end.
? 실제로는 공기 저항 때문에 같은 공이 95 m에 못 미쳐요. 계산의 어느 부분이 틀리게 될까요? // In reality, air resistance keeps this ball from reaching 95 m. Which part of the calculation fails?
> 가로 속력이 줄어듦 → 시간이 더 걸림 || horizontal speed falls → more time :: 늘어난 시간만큼 더 떨어져요. // In the extra time the ball falls farther.
> 모형은 처음 어림으로 좋고, 빠르고 가벼운 공에서 크게 어긋남 || a good first estimate, but poor for fast, light balls :: 쇠공이라면 계산이 꽤 잘 맞아요. // For a steel ball, it would be quite accurate.
? 뒤에서 가로로 5.0 m/s의 바람이 공을 함께 밀어 가로 속력이 29.5 m/s로 유지된다면 높이는 어떻게 될까요? // If a tailwind kept the horizontal speed at 29.5 m/s, what would the height at the fence be?
> t = 95 ÷ 29.5 = 3.22 s :: 더 빨리 담장에 닿아요. // It reaches the fence sooner.
> h = 1.0 + 20.6 × 3.22 − 4.9 × 3.22² = 1.0 + 66.3 − 50.8 = 16.5 m :: 떨어질 시간이 줄어 훨씬 높아요. // It has less time to fall, so it is much higher.
! 32 m/s를 가로와 세로에 그대로 쓰기 → cos과 sin으로 먼저 나누어요 // Using 32 m/s in both directions → First split it with cos and sin
* 시간은 두 방향이 함께 쓰는 하나뿐인 값이에요. // Time is the one quantity that both directions share.
---
: 딱 하고 공이 날아올랐어요. 담장을 넘을까요? 공 하나를 두 개의 운동으로 나누면 알 수 있어요. // Crack! The ball is in the air. Will it clear the fence? We can tell by splitting one motion into two.
$ 24.5 | 20.6 :: 가로로는 이십사 점 오, 세로로는 이십 점 육으로 출발해요. // It starts at 24.5 metres per second sideways and 20.6 upward.
$ t = 95 ÷ 24.5 = 3.88 s :: 가로로는 똑같은 속력이니, 담장까지 걸리는 시간이 바로 나와요. // The sideways speed is steady, so we quickly get the time to the fence.
? 그 시간에 공은 얼마나 높이 있을까요? // How high is the ball at that time?
$ h = 1.0 + 79.9 - 73.8 = 7.1 m :: 올라간 만큼에서 중력이 끌어내린 만큼을 빼면 칠 점 일 미터예요. 삼 미터 담장을 넘었어요. // Take the rise and subtract what gravity pulls back. It is 7.1 metres up and clears the 3 metre fence.
: 진짜 야구장에서는 공기가 공을 늦춰요. 그래서 이만큼 때려도 담장 앞에 떨어져요. // In a real ballpark, air slows the ball, so this hit would land short of the fence.
: 정리할게요. 가로와 세로로 나누고, 시간으로 다시 이으세요. // To sum up, split into horizontal and vertical, and join them again through time.
@sph3u-c
# 도르래로 묶인 두 상자 // Two boxes joined over a pulley
k 1,2,4
~flow 📦 [책상 위 4.0 kg~4.0 kg on the table] > 🪢 [줄과 도르래~string and pulley] > 🧱 [매달린 2.0 kg~2.0 kg hanging]
S 책상과 상자 사이의 운동 마찰 계수는 0.20이에요. 줄과 도르래는 가볍고 매끄러워요. g = 9.8 m/s²이에요. // The coefficient of kinetic friction on the table is 0.20. The string and pulley are light and frictionless. Use g = 9.8 m/s².
? 상자들의 가속도와 줄의 장력을 구해 보세요. // Find the acceleration of the boxes and the tension in the string.
- 상자마다 자유 물체도를 그린다 // Draw a free-body diagram for each box
- 가속도의 크기가 같다는 것을 이용한다 // Use the fact that both have the same size of acceleration
> 마찰: 0.20 × 4.0 × 9.8 = 7.84 N || friction: 0.20 × 4.0 × 9.8 = 7.84 N :: 책상 위 상자의 수직 항력은 무게와 같아요. // The normal force on the table box equals its weight.
> 끄는 힘: 2.0 × 9.8 = 19.6 N || pull: 2.0 × 9.8 = 19.6 N :: 움직이게 하는 것은 매달린 상자의 무게예요. // The weight of the hanging box drives the motion.
> a = (19.6 − 7.84) ÷ 6.0 = 1.96 m/s² :: 끄는 힘은 두 상자를 모두 움직여야 하니 전체 질량으로 나누어요. // The net force must accelerate both boxes, so divide by the total mass.
> T = 4.0 × 1.96 + 7.84 = 15.7 N :: 책상 위 상자만 보면 장력이 마찰을 이기고 가속도를 만들어요. // For the table box, the tension beats friction and causes the acceleration.
^ 매달린 상자로 확인하면 2.0 × 9.8 − 15.7 = 3.9 N이고, 2.0 × 1.96 = 3.9 N이라 맞아요. // Check with the hanging box: 2.0 × 9.8 − 15.7 = 3.9 N, and 2.0 × 1.96 = 3.9 N.
? 줄의 장력은 왜 매달린 상자의 무게 19.6 N보다 작을까요? // Why is the tension less than the 19.6 N weight of the hanging box?
> 같다면 알짜힘이 0 → 가속하지 않음 || if equal, net force is 0 → no acceleration :: 아래로 빨라지려면 무게가 장력보다 커야 해요. // To speed up downward, the weight must exceed the tension.
> 손으로 붙잡고 있으면 19.6 N || held still, it is 19.6 N :: 놓는 순간 장력이 줄어들어요. // The tension drops the moment you let go.
? 정지 마찰 계수가 0.45라면 가만히 놓았을 때 움직이기 시작할까요? 얼마를 더 얹으면 멈춰 있을까요? // If the coefficient of static friction is 0.45, will the boxes start to move? How much mass must be added on top to keep them still?
> 최대 정지 마찰 0.45 × 39.2 = 17.6 N < 19.6 N → 움직임 || maximum static friction 0.45 × 39.2 = 17.6 N < 19.6 N → moves :: 끄는 힘이 더 커서 미끄러져요. // The pull is larger, so it slips.
> m ≥ 19.6 ÷ (0.45 × 9.8) = 4.44 kg → 0.44 kg 더 || m ≥ 19.6 ÷ (0.45 × 9.8) = 4.44 kg → add 0.44 kg :: 위에 얹으면 수직 항력이 커져 마찰의 한계도 커져요. // Extra mass raises the normal force, so the friction limit rises too.
! 알짜힘을 매달린 상자의 질량으로만 나누기 → 함께 움직이는 6.0 kg 전체로 나누어요 // Dividing by only the hanging mass → Divide by the whole 6.0 kg that moves together
* 전체로 가속도를, 하나로 장력을 구해요. // Use the whole system for acceleration and one box for tension.
---
: 책상 위의 상자와 매달린 상자가 줄 하나로 묶여 있어요. 놓으면 어떻게 될까요? // One box sits on a table and another hangs over the edge, joined by a string. What happens when we let go?
$ 19.6 N | 7.84 N :: 매달린 무게가 십구 점 육 뉴턴으로 끌고, 마찰이 칠 점 팔 뉴턴쯤으로 버텨요. // The hanging weight pulls with 19.6 newtons, and friction holds back with about 7.8.
$ a = 11.76 ÷ 6.0 = 1.96 m/s² :: 남은 힘이 두 상자를 함께 움직여야 하니 육 킬로그램으로 나누어요. // What is left must move both boxes, so divide by 6 kilograms.
? 그러면 줄은 얼마나 세게 당겨지고 있을까요? // So how hard is the string being pulled?
$ T = 4.0 × 1.96 + 7.84 = 15.7 N :: 책상 위 상자 하나만 보세요. 줄은 마찰도 이기고 속력도 붙여야 해요. // Look only at the box on the table. The string must beat friction and also speed it up.
: 매달린 무게보다 작죠? 그래야 매달린 상자가 아래로 빨라질 수 있어요. // It is less than the hanging weight. It must be, or the hanging box could not speed up.
: 정리할게요. 전체를 보면 가속도가, 하나만 보면 장력이 나와요. // To sum up, look at the whole system to get the acceleration, and at one box to get the tension.
# 두 행성에서 같은 로켓 // The same lander on two worlds
k 1,3,5
~tab # | [지구~Earth] | [화성~Mars] | [달~Moon] ; [질량~Mass (kg)] | 5.97 × 10²⁴ | 6.42 × 10²³ | 7.35 × 10²² ; [반지름~Radius (m)] | 6.37 × 10⁶ | 3.39 × 10⁶ | 1.74 × 10⁶
S 연료까지 2000 kg인 착륙선의 엔진은 9000 N을 내요. G = 6.67 × 10⁻¹¹ N·m²/kg²이에요. // A lander has a mass of 2000 kg with fuel, and its engine gives 9000 N. G = 6.67 × 10⁻¹¹ N·m²/kg².
? 화성과 달의 중력장 세기를 구하고, 착륙선이 어디에서 떠오를 수 있는지 판단해 보세요. // Find the gravitational field strength on Mars and on the Moon, and decide where the lander can lift off.
- g = GM ÷ R²로 중력장을 구한다 // Use g = GM ÷ R²
- 위로 미는 힘과 무게를 견준다 // Compare the thrust with the weight
> 화성: 6.67 × 10⁻¹¹ × 6.42 × 10²³ ÷ (3.39 × 10⁶)² = 3.73 N/kg || Mars: 6.67 × 10⁻¹¹ × 6.42 × 10²³ ÷ (3.39 × 10⁶)² = 3.73 N/kg :: 질량은 지구의 9분의 1인데 반지름도 작아서 중력장은 0.38배예요. // Mars has 1/9 of Earth's mass, but its smaller radius makes its field 0.38 times Earth's.
> 달: 6.67 × 10⁻¹¹ × 7.35 × 10²² ÷ (1.74 × 10⁶)² = 1.62 N/kg || Moon: 6.67 × 10⁻¹¹ × 7.35 × 10²² ÷ (1.74 × 10⁶)² = 1.62 N/kg :: 지구의 약 6분의 1이에요. // This is about 1/6 of Earth's.
> 무게: 지구 19 600 N, 화성 7460 N, 달 3240 N || weight: Earth 19 600 N, Mars 7460 N, Moon 3240 N :: 9000 N으로는 화성과 달에서만 떠올라요. // With 9000 N it can lift off only from Mars and the Moon.
> 화성에서 a = (9000 − 7460) ÷ 2000 = 0.77 m/s² || on Mars, a = (9000 − 7460) ÷ 2000 = 0.77 m/s² :: 질량은 어디서나 2000 kg이지만 무게가 달라요. // The mass is 2000 kg everywhere, but the weight differs.
^ 달에서 a = (9000 − 3240) ÷ 2000 = 2.88 m/s²로 화성보다 커요. 무게가 작을수록 남는 힘이 크니 맞아요. // On the Moon, a = (9000 − 3240) ÷ 2000 = 2.88 m/s², larger than on Mars, as expected for a smaller weight.
? 엔진이 기체를 아래로 밀어내면 왜 위로 올라갈까요? 달에는 밀 공기도 없는데요. // Why does pushing gas down lift the rocket? The Moon has no air to push against.
> 로켓이 기체를 밂 ↔ 기체가 로켓을 밂 || rocket pushes gas ↔ gas pushes rocket :: 뉴턴의 제3법칙이에요. 짝이 되는 힘은 로켓과 기체 사이에 있어요. // This is Newton's third law. The pair acts between the rocket and its own gas.
> 공기는 필요 없음 || no air is needed :: 오히려 공기가 없으면 방해하는 힘이 없어 더 좋아요. // Without air there is no drag, which helps.
? 갈릴레이는 무거운 것과 가벼운 것이 같이 떨어진다고 했어요. 중력장의 식으로 설명해 보세요. // Galileo said that heavy and light objects fall together. Explain it using the field equation.
> a = F ÷ m = (GMm ÷ R²) ÷ m = GM ÷ R² :: 물체의 질량 m이 지워져요. // The object's own mass m cancels.
> 무거우면 세게 끌리지만 그만큼 움직이기도 힘듦 || heavier means pulled harder but also harder to move :: 달에서 망치와 깃털이 함께 떨어진 까닭이에요. // That is why a hammer and a feather fell together on the Moon.
! 화성의 질량이 9분의 1이니 중력도 9분의 1이라고 하기 → 반지름의 제곱으로도 나누어야 해요 // Mars has 1/9 the mass, so 1/9 the gravity → You must also divide by the square of the radius
* 질량은 그대로, 무게는 중력장을 따라 바뀌어요. // Mass stays the same, while weight depends on the field.
---
: 지구에서는 꿈쩍도 못 하는 착륙선이 화성에서는 떠오를 수 있을까요? // This lander cannot leave the ground on Earth. Could it lift off from Mars?
: 화성의 질량은 지구의 구분의 일이에요. 그런데 반지름도 작아서, 겉에서의 중력은 구분의 일보다 커요. // Mars has one ninth of Earth's mass. But its radius is also smaller, so its surface gravity is more than one ninth.
$ g = 3.73 | 1.62 :: 화성은 삼 점 칠, 달은 일 점 육이에요. 지구의 구 점 팔과 견주어 보세요. // It is 3.7 on Mars and 1.6 on the Moon. Compare that with 9.8 on Earth.
? 엔진의 힘 구천 뉴턴은 어디에서 무게를 이길까요? // Where does the engine, with 9000 newtons, beat the weight?
$ 7460 N < 9000 N < 19600 N :: 화성에서는 이기고, 지구에서는 져요. 달에서는 가볍게 이겨요. // It wins on Mars and loses on Earth. On the Moon, it wins easily.
: 착륙선의 질량은 어디서나 똑같아요. 바뀌는 것은 끌어당기는 중력장이에요. // The mass of the lander is the same everywhere. What changes is the field that pulls on it.
: 정리할게요. 중력장을 먼저 구하고, 무게를 구하고, 힘을 견주세요. // To sum up, find the field, then the weight, and then compare the forces.
@sph3u-d
# 물을 올려 두는 배터리 // A battery made of water
k 1,2,5
~flow ☀️ [남는 전기~spare electricity] > 💧 [물을 위로~pump water up] > 🏔️ [높이 300 m~height 300 m] > ⚡ [저녁에 발전~generate in the evening]
S 낮에 남는 전기로 위쪽 호수에 물 2.0 × 10⁹ kg을 올려 두었다가 저녁에 내려보내요. 펌프의 효율은 88%, 발전의 효율은 90%예요. // Spare daytime electricity pumps 2.0 × 10⁹ kg of water to an upper lake, and it flows down in the evening. The pumps are 88% efficient and the generators 90%.
? 저녁에 얻는 전기 에너지와, 400 MW로 몇 시간 쓸 수 있는지 구해 보세요. // Find the electrical energy recovered, and how many hours it can supply 400 MW.
- 물에 저장된 위치 에너지를 구한다 // Find the gravitational energy stored
- 발전 효율을 곱하고 일률로 나눈다 // Multiply by the generator efficiency and divide by the power
> E = mgh = 2.0 × 10⁹ × 9.8 × 300 = 5.88 × 10¹² J :: 위쪽 호수에 저장된 에너지예요. // This is the energy stored in the upper lake.
> 5.88 × 10¹² × 0.90 = 5.29 × 10¹² J :: 나머지 10%는 마찰과 열로 흩어져요. // The other 10% is lost to friction and heat.
> t = 5.29 × 10¹² ÷ 4.0 × 10⁸ = 1.32 × 10⁴ s = 3.7 h :: 일률은 1초에 쓰는 에너지예요. // Power is energy used per second.
^ 5.29 × 10¹² J ÷ 3.6 × 10⁹ J/MWh = 1470 MWh이고, 400 MW × 3.7 h = 1480 MWh로 맞아요. // 5.29 × 10¹² J ÷ 3.6 × 10⁹ J/MWh = 1470 MWh, and 400 MW × 3.7 h = 1480 MWh, which agrees.
? 낮에 쓴 전기는 얼마이고, 전체 효율은 얼마일까요? // How much electricity was used by day, and what is the overall efficiency?
> 5.88 × 10¹² ÷ 0.88 = 6.68 × 10¹² J :: 올릴 때도 잃으니 저장한 것보다 더 써야 해요. // Energy is also lost in pumping, so more must go in than is stored.
> 0.88 × 0.90 = 0.79 → 79% :: 단계의 효율은 더하지 않고 곱해요. // Efficiencies of steps are multiplied, not added.
? 21%를 잃는데도 왜 만들까요? 그리고 같은 물로 두 배를 저장하려면 무엇을 바꿔야 할까요? // Why build it if 21% is lost? And what would double the storage with the same water?
> 낮의 남는 전기는 버려질 전기 || spare daytime power would be wasted :: 버릴 100 가운데 79를 살리는 셈이에요. // It rescues 79 of every 100 units that would be lost.
> 높이를 두 배로 || double the height :: E = mgh에서 에너지는 높이에 비례해요. // In E = mgh, energy is proportional to height.
! 효율 88%와 90%를 평균 내어 89%라고 하기 → 이어지는 단계는 곱해서 79%예요 // Averaging 88% and 90% to get 89% → Multiply steps in a row to get 79%
* 에너지는 형태를 바꾸며 지나가고, 단계마다 조금씩 열로 흩어져요. // Energy passes from form to form, losing a little as heat at each step.
---
: 해가 쨍쨍한 낮에는 전기가 남고, 저녁에는 모자라요. 전기를 산 위에 올려 둘 수 있을까요? // On sunny days there is spare electricity, and in the evening there is not enough. Could we store it on top of a mountain?
: 할 수 있어요. 남는 전기로 물을 산 위 호수로 퍼 올리는 거예요. // Yes. Use the spare power to pump water up to a lake on the mountain.
$ E = mgh = 5.88 × 10¹² J :: 물이 이백만 톤, 높이가 삼백 미터면 이만큼의 에너지가 저장돼요. // Two million tonnes of water, 300 metres up, stores this much energy.
? 저녁에 이것을 모두 되찾을 수 있을까요? // Can we get all of it back in the evening?
$ 0.88 × 0.90 = 0.79 :: 아니에요. 올릴 때 조금, 내려올 때 조금 잃어서 칠십구 퍼센트만 돌아와요. // No. A little is lost going up and a little coming down. Only 79 percent comes back.
: 그래도 버려질 전기를 살린 것이니 큰 이득이에요. 도시 하나를 저녁 내내 밝힐 수 있어요. // Still, that power would have been wasted, so it is a big gain. It can light a city through the evening.
: 정리할게요. 저장된 에너지를 구하고, 이어지는 효율은 곱하고, 일률로 나누면 시간이 나와요. // To sum up, find the stored energy, multiply the efficiencies in a row, and divide by the power to get the time.
# 핵 전지로 달리는 탐사 로봇 // A rover powered by a nuclear battery
k 1,3,4,5
~gr [시간 (년)~Time (years)] ; [열 (W)~heat (W)] ; 0,2000 22,1681 44,1413 66,1188 88,1000
S 화성 탐사 로봇의 전지에는 반감기가 88년인 플루토늄-238이 들어 있어요. 처음에 열 2000 W를 내고, 그 가운데 5.5%가 전기가 돼요. // A Mars rover carries plutonium-238, which has a half-life of 88 years. At first it gives 2000 W of heat, and 5.5% of that becomes electricity.
? 처음의 전기 일률과, 로봇이 30분 동안 200 W로 달린 뒤 배터리를 다시 채우는 데 걸리는 시간을 구해 보세요. 기다리는 동안 다른 장치가 50 W를 써요. // Find the electrical power at the start. The rover drives for 30 minutes at 200 W. How long does it take to recharge, if other devices use 50 W the whole time?
- 효율로 전기 일률을 구한다 // Use the efficiency to find the electrical power
- 모자란 에너지와 채우는 일률을 견준다 // Compare the energy shortfall with the charging power
> 2000 × 0.055 = 110 W :: 전구 몇 개를 켤 정도밖에 안 돼요. // It is only enough to run a few bulbs.
> 달릴 때 모자라는 일률: 200 + 50 − 110 = 140 W || shortfall while driving: 200 + 50 − 110 = 140 W :: 전지도 계속 만들고 있으니 모자란 만큼만 배터리가 내놓아요. // The source keeps working, so the battery supplies only the difference.
> 140 × 1800 = 2.52 × 10⁵ J, 2.52 × 10⁵ ÷ 60 = 4200 s = 70 min :: 멈춰 있을 때 남는 일률은 110 − 50 = 60 W예요. // While parked, the spare power is 110 − 50 = 60 W.
^ 30분 동안 140 W가 모자라고 60 W로 채우니, 30 × 140 ÷ 60 = 70분으로 맞아요. // It is short by 140 W for 30 min and charges at 60 W, so 30 × 140 ÷ 60 = 70 min.
? 44년 뒤의 열과 전기는 얼마일까요? 붕괴만 따져 보세요. // What are the heat and electrical power after 44 years, counting only decay?
> 반감기의 절반: 2000 × (1/2)^0.5 = 1414 W || half of a half-life: 2000 × (1/2)^0.5 = 1414 W :: 반감기의 절반에 4분의 1이 줄어드는 것이 아니라 29%가 줄어요. // In half of a half-life it falls by 29%, not by a quarter.
> 1414 × 0.055 = 78 W :: 그래프의 1413 W와 맞아요. // This agrees with 1413 W on the graph.
? 버려지는 열 94.5%를 화성의 밤에 어떻게 쓸 수 있을까요? 방사선은 어떻게 막을까요? // How can the 94.5% wasted as heat help on a Martian night? How is the radiation stopped?
> 1890 W로 −90 °C의 밤에 장치를 데움 || 1890 W warms the equipment at −90 °C :: 버려지는 열도 쓸 곳이 있으면 쓸모 있는 에너지예요. // Waste heat is useful when there is something that needs warming.
> 알파선은 얇은 금속으로 막힘 || alpha particles stop in thin metal :: Pu-238은 주로 알파선을 내서 껍데기에서 열로 바뀌어요. 다만 가루를 들이마시면 위험하니 단단히 싸요. // Pu-238 emits mainly alpha particles, which turn into heat inside the casing. It is sealed strongly because inhaling the dust would be dangerous.
! 44년 뒤에 1500 W라고 하기 → 붕괴는 직선이 아니라 같은 시간마다 같은 비율로 줄어요 // Saying 1500 W after 44 years → Decay is not linear: it falls by the same fraction in equal times
* 효율, 일률, 반감기를 차례로 이으면 로봇의 하루를 계획할 수 있어요. // Link efficiency, power and half-life, and you can plan the rover's day.
---
: 화성에는 콘센트가 없어요. 모래 폭풍이 오면 햇빛도 없죠. 그래서 로봇은 핵 전지를 지고 다녀요. // There are no outlets on Mars, and in a dust storm there is no sunlight. So the rover carries a nuclear battery.
$ 2000 × 0.055 = 110 W :: 열은 이천 와트나 나오지만, 전기는 백십 와트뿐이에요. // It makes 2000 watts of heat but only 110 watts of electricity.
? 그런데 달리려면 훨씬 더 많이 필요해요. 어떻게 할까요? // But driving takes much more than that. What can the rover do?
: 쉬면서 배터리에 모아 두었다가, 달릴 때 한꺼번에 써요. // It rests and saves energy in a battery, and then spends it while driving.
$ 140 × 1800 ÷ 60 = 4200 s :: 삼십 분을 달리면 칠십 분을 쉬어야 해요. // After driving for 30 minutes, it must rest for 70.
: 플루토늄은 팔십팔 년마다 절반이 돼요. 그래서 십 년이 지나도 전지는 거의 그대로예요. // Plutonium is halved every 88 years, so even after ten years the source is almost as strong.
: 정리할게요. 효율로 전기를 구하고, 일률로 시간을 구하고, 반감기로 수명을 어림하세요. // To sum up, use efficiency to find the electricity, power to find the time, and half-life to judge the lifetime.
@sph3u-e
# 관에서 나는 소리로 온도 재기 // Measuring temperature with a singing tube
k 1,3,4
~tab [시도~Trial] | [공명이 들린 관의 길이~Tube lengths at resonance] ; [방 안~Indoors] | 0.158 m, 0.493 m, 0.828 m ; [추운 창고~Cold storage] | 0.150 m, 0.469 m, 0.788 m
S 한쪽이 막힌 관의 길이를 바꾸며 512 Hz 소리굽쇠를 울렸어요. 소리의 속력은 v = 331 + 0.61T예요. // A 512 Hz tuning fork was held over a tube closed at one end while the length was changed. The speed of sound is v = 331 + 0.61T.
? 방 안에서 잰 값으로 소리의 속력과 온도를 구해 보세요. // Use the indoor results to find the speed of sound and the temperature.
- 이웃한 공명 길이의 차가 파장의 절반이다 // Neighbouring resonance lengths differ by half a wavelength
- 속력을 구한 뒤 온도의 식을 푼다 // Find the speed, then solve for temperature
> 0.493 − 0.158 = 0.335, 0.828 − 0.493 = 0.335 m :: 정상파의 마디와 마디 사이는 반 파장이에요. // The nodes of a standing wave are half a wavelength apart.
> λ = 0.670 m, v = 512 × 0.670 = 343 m/s :: 파동의 식 v = fλ예요. // This uses the wave equation, v = fλ.
> T = (343 − 331) ÷ 0.61 = 20 °C :: 방 안 온도로 알맞아요. // That is a sensible room temperature.
^ 첫 공명은 λ/4 = 0.168 m여야 하는데 0.158 m예요. 마디의 반대쪽 배가 관 끝보다 1 cm쯤 밖에 생기기 때문이라, 차를 쓰는 방법이 더 정확해요. // The first resonance should be λ/4 = 0.168 m, but it is 0.158 m. The antinode sits about 1 cm outside the tube, so using the difference is more accurate.
? 추운 창고의 온도는 얼마일까요? // What is the temperature of the cold storage room?
> 0.469 − 0.150 = 0.319 m → λ = 0.638 m, v = 327 m/s :: 같은 소리굽쇠라 진동수는 512 Hz 그대로예요. // The fork is the same, so the frequency is still 512 Hz.
> T = (327 − 331) ÷ 0.61 ≈ −7 °C :: 차가운 공기에서는 분자가 느려 소리도 느려요. // In cold air the molecules are slower, and so is sound.
? 길이를 1 mm까지 잴 수 있다면 온도의 오차는 얼마쯤일까요? // If lengths are read to 1 mm, about how large is the error in temperature?
> λ의 오차 약 2 mm → v의 오차 약 1 m/s || about 2 mm in λ → about 1 m/s in v :: 512 × 0.002 ≈ 1 m/s예요. // 512 × 0.002 ≈ 1 m/s.
> 1 ÷ 0.61 ≈ 1.6 °C → 셋째 공명까지 재서 나눔 || 1 ÷ 0.61 ≈ 1.6 °C → use the third resonance too :: 0.828 − 0.158을 재서 파장 하나를 한 번에 구하면 오차가 반이 돼요. // Taking 0.828 − 0.158 as one whole wavelength halves the error.
! 첫 공명 길이 × 4를 그대로 파장으로 쓰기 → 관 끝의 어긋남이 들어 있으니 두 공명의 차를 써요 // Using 4 × the first length as the wavelength → The end effect adds error, so use the difference
* 공명은 길이로 파장을, 파장으로 속력을, 속력으로 온도를 알려 줘요. // Resonance turns length into wavelength, wavelength into speed, and speed into temperature.
---
: 소리굽쇠와 관만 있으면 온도계 없이도 온도를 잴 수 있어요. 어떻게 할까요? // With only a tuning fork and a tube, you can measure temperature without a thermometer. How?
: 관의 길이를 바꾸다 보면 갑자기 소리가 커지는 곳이 있어요. 공명이에요. // As you change the length of the tube, the sound suddenly gets loud at certain points. That is resonance.
$ 0.493 - 0.158 = 0.335 m :: 큰 소리와 다음 큰 소리 사이의 거리는 언제나 파장의 절반이에요. // The distance from one loud point to the next is always half a wavelength.
$ v = 512 × 0.670 = 343 m/s :: 파장에 진동수를 곱하면 소리의 속력이에요. // Multiply the wavelength by the frequency to get the speed of sound.
? 이 속력이 왜 온도를 알려 줄까요? // Why does this speed tell us the temperature?
: 공기가 따뜻할수록 분자가 빨리 움직여 소리를 빨리 전하거든요. 여기서는 이십 도예요. // In warmer air, the molecules move faster and pass the sound along faster. Here, it is 20 degrees.
: 정리할게요. 한 번 재지 말고 두 번 재서 빼세요. 관 끝에서 생기는 오차가 사라져요. // To sum up, do not measure once. Measure twice and subtract, and the error at the end of the tube disappears.
# 지진파 두 개로 거리 재기 // Using two seismic waves to find distance
k 1,2,5
~gr [거리 (km)~Distance (km)] ; [도착 시간 (s)~arrival time (s)] ; P= 0,0 120,20 240,40 360,60 480,80 | S= 0,0 120,34.3 240,68.6 360,102.9 480,137.1
S P파는 6.0 km/s로 가는 종파, S파는 3.5 km/s로 가는 횡파예요. // P waves are longitudinal and travel at 6.0 km/s. S waves are transverse and travel at 3.5 km/s.
? 어느 관측소에서 S파가 P파보다 30초 늦게 왔어요. 진원까지의 거리를 구해 보세요. // At one station, the S wave arrived 30 s after the P wave. Find the distance to the source.
- 두 파동이 같은 거리를 갔다고 놓는다 // Both waves travelled the same distance
- 시간의 차로 식을 세운다 // Write an equation for the time difference
> d/3.5 − d/6.0 = 30 :: 늦게 온 시간에서 일찍 온 시간을 빼요. // Subtract the earlier time from the later one.
> d × (0.2857 − 0.1667) = 30 → d = 252 km :: 1 km마다 0.119초씩 벌어져요. // The gap grows by 0.119 s for each kilometre.
^ P파 252 ÷ 6.0 = 42 s, S파 252 ÷ 3.5 = 72 s로 차가 30 s예요. 그래프에서도 240 km의 차가 약 29 s예요. // P takes 252 ÷ 6.0 = 42 s and S takes 252 ÷ 3.5 = 72 s, a gap of 30 s. On the graph, the gap at 240 km is about 29 s.
? 지구 반대편의 관측소에는 P파만 오고 S파는 오지 않아요. 무엇을 뜻할까요? // On the far side of Earth, stations record P waves but no S waves. What does this mean?
> 횡파는 액체를 지나지 못함 || transverse waves cannot pass through a liquid :: 액체는 옆으로 밀려도 되돌아오려는 힘이 없어요. // A liquid has no force that restores it after being pushed sideways.
> 지구 속에 액체 층이 있음 → 바깥 핵 || there is a liquid layer inside → the outer core :: 가 보지 않은 곳을 파동이 알려 준 거예요. // Waves revealed a place that no one has visited.
? 진동수 2.0 Hz인 S파가 단단한 바위(3.5 km/s)에서 무른 흙(0.50 km/s)으로 들어가면 무엇이 바뀔까요? 도시가 더 위험해지는 까닭은요? // A 2.0 Hz S wave passes from hard rock (3.5 km/s) into soft soil (0.50 km/s). What changes, and why is a city there in more danger?
> f 그대로 2.0 Hz, λ: 1750 m → 250 m || f stays 2.0 Hz, λ: 1750 m → 250 m :: 진동수는 파원이 정하고, 속력이 줄면 파장이 짧아져요. // The source sets the frequency, and a lower speed means a shorter wavelength.
> 느려진 파동은 진폭이 커지고, 흙에서 되비친 파동과 겹침 || slower waves grow in amplitude and overlap with reflections :: 중첩과 공명이 일어나면 건물이 더 크게 흔들려요. // Superposition and resonance can make buildings shake much more.
! 거리 = 속력 × 30초로 구하기 → 30초는 걸린 시간이 아니라 두 시간의 차예요 // Distance = speed × 30 s → The 30 s is the gap between arrivals, not the travel time
* 빠르기가 다른 두 파동의 간격이 거리를 말해 줘요. // The gap between a fast wave and a slow wave tells you the distance.
---
: 땅이 두 번 흔들려요. 처음에는 톡, 조금 있다가 크게 좌우로 흔들리죠. // The ground shakes twice. First a small jolt, and a little later a big sideways sway.
: 첫째는 앞뒤로 미는 빠른 파동, 둘째는 옆으로 흔드는 느린 파동이에요. // The first is a fast wave that pushes back and forth. The second is a slower wave that shakes from side to side.
? 둘 사이가 삼십 초라면, 지진은 얼마나 먼 곳에서 났을까요? // If they arrive 30 seconds apart, how far away was the earthquake?
$ d/3.5 - d/6.0 = 30 :: 같은 거리를 두 파동이 달린 시간의 차를 적어요. // Write the difference between the times the two waves took to cover the same distance.
$ d = 252 km :: 멀리서 올수록 둘 사이가 더 벌어져요. 이번에는 이백오십이 킬로미터예요. // The farther they come, the wider the gap. This time it is 252 kilometres.
: 이런 관측소가 세 곳 있으면 지진이 난 자리를 지도에 콕 찍을 수 있어요. // With three such stations, you can mark the exact spot on a map.
: 정리할게요. 삼십 초는 달린 시간이 아니라 시간의 차예요. 그 차로 식을 세우세요. // To sum up, the 30 seconds is a difference and not a travel time. Build your equation from that difference.
@sph3u-f
# 멀티탭은 왜 뜨거워질까 // Why does a power strip get hot?
k 1,5
~tab [기기~Device] | [전압 (V)~Voltage (V)] | [일률 (W)~Power (W)] ; [전기 히터~Space heater] | 120 | 1500 ; [헤어드라이어~Hair dryer] | 120 | 1200 ; [노트북~Laptop] | 120 | 90
S 모두 하나의 멀티탭에 꽂혀 있고, 이 멀티탭의 한계는 15 A예요. 멀티탭의 코드 저항은 왕복 0.12 Ω이에요. // All three are plugged into one power strip rated at 15 A. The total resistance of its cord is 0.12 Ω.
? 코드에 흐르는 전체 전류와 코드에서 나는 열을 구하고, 위험한지 판단해 보세요. 전압은 120 V로 보고 어림해요. // Find the total current in the cord and the heat produced there, and judge the danger. Assume 120 V throughout.
- 기기마다 I = P ÷ V를 구한다 // Find I = P ÷ V for each device
- 병렬이니 전류를 더하고, 코드에는 I²R을 쓴다 // Add the currents, since it is parallel, and use I²R for the cord
> 12.5 + 10.0 + 0.75 = 23.3 A :: 병렬에서는 전압이 같고 전류가 더해져요. // In parallel, the voltage is the same and the currents add.
> 23.3 A > 15 A :: 한계의 1.5배가 넘어요. // It is over 1.5 times the limit.
> I²R = 23.3² × 0.12 = 65 W :: 얇은 코드 안에서 백열전구 하나만큼의 열이 나요. 피복이 녹을 수 있어요. // A thin cord produces as much heat as an old light bulb. The insulation could melt.
^ 15 A라면 15² × 0.12 = 27 W예요. 전류가 1.55배인데 열은 2.4배, 곧 1.55의 제곱이에요. // At 15 A it is 15² × 0.12 = 27 W. The current is 1.55 times as large but the heat is 2.4 times, or 1.55 squared.
? 15 A 회로 차단기는 회로의 어디에, 어떻게 이어야 할까요? // Where must a 15 A circuit breaker be placed, and how is it connected?
> 전체 전류가 지나는 곳에 직렬로 || in series, where all the current passes :: 병렬로 이으면 전류의 일부만 보게 되고, 끊어도 나머지는 흘러요. // In parallel it would see only part of the current, and opening it would not stop the rest.
> 끊기면 모든 기기가 꺼짐 || when it opens, everything goes off :: 불편하지만 불이 나는 것보다 나아요. // It is inconvenient, but better than a fire.
? 한국처럼 220 V인 곳에서 같은 일률의 기기를 쓰면 코드의 열은 어떻게 될까요? // How would the heat in the cord change for devices of the same power at 220 V, as in Korea?
> 전류 2790 ÷ 220 = 12.7 A || current 2790 ÷ 220 = 12.7 A :: 같은 일률이면 전압이 클수록 전류가 작아요. // For the same power, a higher voltage means a smaller current.
> 12.7² × 0.12 = 19 W :: 열이 65 W의 약 30%로 줄어요. 대신 감전되면 더 위험해요. // The heat falls to about 30% of 65 W. But a shock at this voltage is more dangerous.
! 콘센트 구멍이 남았으니 더 꽂아도 된다고 하기 → 구멍의 수가 아니라 전류의 합을 따져요 // There are free sockets, so I can plug in more → Count the total current, not the sockets
* 병렬로 더할수록 전류가 커지고, 열은 그 제곱으로 커져요. // Each device added in parallel raises the current, and the heat grows with its square.
---
: 멀티탭에 구멍이 하나 남았어요. 헤어드라이어를 꽂아도 될까요? // There is one free socket on the power strip. Is it safe to plug in the hair dryer?
$ 12.5 + 10.0 + 0.75 = 23.3 A :: 히터와 드라이어와 노트북의 전류를 더하면 이십삼 암페어가 넘어요. 한계는 십오예요. // Add the currents of the heater, the dryer and the laptop. It is over 23 amperes, and the limit is 15.
? 조금 넘었을 뿐인데 왜 그렇게 위험할까요? // It is only somewhat over. Why is that so dangerous?
$ P = I²R = 65 W :: 열은 전류의 제곱을 따라가요. 전류가 일 점 오 배면 열은 두 배가 넘어요. // Heat follows the square of the current. With 1.5 times the current, you get more than twice the heat.
: 그 열이 얇은 코드 안에 갇혀요. 이불에 덮여 있다면 불이 날 수도 있어요. // That heat is trapped in a thin cord. Under a blanket, it could start a fire.
: 그래서 차단기를 직렬로 이어 두어요. 전류가 넘치면 모두 끊어 버리죠. // So a circuit breaker is connected in series. If the current is too high, it cuts everything off.
: 정리할게요. 구멍의 수를 세지 말고 전류를 더하세요. 히터는 벽에 따로 꽂아요. // To sum up, do not count sockets. Add the currents. And plug a heater straight into the wall.
# 자석을 떨어뜨린 구리관 // A magnet falling through a copper pipe
k 2,3,5
~tab [떨어뜨린 것~Object dropped] | [관~Pipe (1.0 m)] | [걸린 시간 (s)~Time (s)] ; [쇳조각~Steel slug] | [구리~copper] | 0.45 ; [자석~Magnet] | [플라스틱~plastic] | 0.45 ; [자석~Magnet] | [구리~copper] | 5.0 ; [자석~Magnet] | [길게 틈을 낸 구리~copper with a long slit] | 2.1
S 구리는 자석에 붙지 않아요. 그런데 자석은 구리관 안에서 둥둥 뜨듯이 천천히 떨어져요. // A magnet does not stick to copper. Yet it drifts slowly down inside a copper pipe.
? 표의 네 결과를 이용해 자석이 느려진 까닭을 단계별로 설명해 보세요. // Use the four results to explain, step by step, why the magnet slows down.
- 무엇이 없으면 느려지지 않는지 견준다 // Compare to see what is needed for the slowing
- 유도 전류의 방향을 렌츠의 법칙으로 정한다 // Use Lenz's law for the direction of the induced current
> 쇳조각, 플라스틱관 0.45 s → 자유 낙하 || steel slug, plastic pipe 0.45 s → free fall :: √(2 × 1.0 ÷ 9.8) = 0.45 s예요. 마찰 때문이 아니라는 뜻이에요. // √(2 × 1.0 ÷ 9.8) = 0.45 s, so friction is not the cause.
> 자석 + 도체일 때만 느려짐 → 전자기 유도 || slow only for magnet + conductor → induction :: 자석이 지나가면 관의 둘레마다 자기장이 바뀌어 전류가 돌아요. // The moving magnet changes the field through each ring of the pipe, so a current flows around it.
> 아래쪽 고리는 자석을 밀어 올리고 위쪽 고리는 끌어 올림 || rings below push up, rings above pull up :: 유도 전류는 변화를 방해하는 방향으로 흘러요. // Induced currents flow so as to oppose the change.
> 곧 일정한 속력: 1.0 ÷ 5.0 = 0.20 m/s || soon a steady speed: 1.0 ÷ 5.0 = 0.20 m/s :: 빠를수록 전류가 커져, 위로 미는 힘이 무게와 같아지는 곳에서 멈추지 않고 고르게 떨어져요. // Faster motion means more current, until the upward force equals the weight and the speed stays constant.
^ 틈을 낸 관에서는 고리가 끊겨 큰 전류가 돌지 못하니 2.1 s로 빨라졌어요. 전류가 원인이라는 증거예요. // The slit breaks the rings, so large currents cannot circulate and the time drops to 2.1 s. This is evidence that current is the cause.
? 자석이 완전히 멈춰서 떠 있을 수는 없는 까닭은 무엇일까요? // Why can the magnet never stop and float?
> 멈추면 자기장의 변화가 0 → 전류 0 → 힘 0 || stopped → no change in field → no current → no force :: 움직여야만 방해하는 힘이 생겨요. // The opposing force exists only while there is motion.
> 그래서 다시 떨어짐 || so it falls again :: 결국 일정한 속력에 이르러요. // It settles at a constant speed.
? 자석이 잃은 위치 에너지는 어디로 갔을까요? 이것을 놀이기구에 어떻게 쓸까요? // Where does the magnet's lost gravitational energy go? How is this used in rides?
> 위치 에너지 → 전류 → 구리의 열 || gravitational energy → current → heat in the copper :: 속력이 일정하니 운동 에너지로는 가지 않아요. // The speed is constant, so it does not become kinetic energy.
> 자유 낙하 기구의 브레이크 || brakes on drop-tower rides :: 닿는 부품이 없고 전기가 나가도 스스로 작동해요. // Nothing touches, and the brake works even in a power failure.
! 구리가 자석에 끌려서 느려진다고 하기 → 구리는 붙지 않고, 유도된 전류의 자기장이 방해해요 // The copper attracts the magnet → Copper is not attracted: the field of the induced current opposes the motion
* 변화가 전류를 만들고, 전류는 그 변화를 방해해요. // Change makes a current, and the current opposes the change.
---
: 구리는 자석에 붙지 않아요. 그런데 자석을 구리관에 떨어뜨리면 마술처럼 천천히 내려와요. // Copper does not stick to a magnet. But drop a magnet down a copper pipe, and it floats down like magic.
$ 0.45 s → 5.0 s :: 그냥 떨어지면 영 점 사오 초인데, 구리관에서는 오 초나 걸려요. // Falling freely takes 0.45 seconds. In the copper pipe, it takes 5 seconds.
? 붙지도 않는데 무엇이 자석을 붙들고 있을까요? // It does not stick, so what is holding the magnet back?
: 자석이 움직이면 관을 지나는 자기장이 바뀌고, 관의 둘레를 따라 전류가 빙글 돌아요. // As the magnet moves, the field through the pipe changes, and a current swirls around it.
: 그 전류는 스스로 자석이 되어 떨어지는 자석을 밀어 올려요. 변화를 싫어하는 거예요. // That current becomes a magnet itself and pushes the falling magnet up. It resists the change.
: 관에 길게 틈을 내면 전류가 돌 길이 끊겨 자석이 빨라져요. 범인이 전류라는 증거죠. // Cut a long slit in the pipe and the path is broken, so the magnet speeds up. That proves the current is responsible.
: 정리할게요. 움직임이 전류를 만들고, 그 전류가 움직임을 막아요. 놀이기구의 브레이크도 이렇게 멈춰요. // To sum up, motion makes a current, and the current resists the motion. Drop-tower rides brake in just this way.
`);
(window.DXQ = window.DXQ || []).push(String.raw`
@sph3u-b
T2,5 두 전기차가 같은 곳에서 동시에 출발했어요. 속력-시간 그래프로 저마다의 가속도와 8초 동안 간 거리를 구하고, 8초일 때 누가 얼마나 앞서는지 구하세요. 8초 뒤 두 차가 그 속력을 유지한다면 B가 A를 언제 따라잡는지도 구하세요. // Two electric cars start together from the same line. Use the speed–time graph to find each car's acceleration and the distance each travels in 8 s. Who leads at 8 s, and by how much? If both keep their speed after 8 s, when does B catch A?
~gr [시간 (s)~Time (s)] ; [속력 (m/s)~speed (m/s)] ; A= 0,0 4,20 8,20 | B= 0,0 2,6 4,12 6,18 8,24
+ A는 5.0 m/s² 뒤 0, B는 3.0 m/s²을 구한다 // Finds 5.0 m/s² then 0 for A, and 3.0 m/s² for B
+ 넓이로 A 120 m, B 96 m를 구한다 // Uses area to find 120 m for A and 96 m for B
+ A가 24 m 앞선다고 구한다 // Finds that A leads by 24 m
+ 속력 차 4 m/s로 6초 뒤, 출발 뒤 14초를 구한다 // Uses the 4 m/s difference to find 6 s later, at 14 s
= 가속도는 기울기이다. A는 처음 4초 동안 20 ÷ 4 = 5.0 m/s²이고 그 뒤 0이며, B는 계속 24 ÷ 8 = 3.0 m/s²이다. 거리는 그래프 아래 넓이이다. A는 4 × 20 ÷ 2 + 4 × 20 = 120 m, B는 8 × 24 ÷ 2 = 96 m이므로 8초일 때 A가 24 m 앞선다. 이때 B의 속력이 더 크다고 해서 앞선 것은 아니다. 속력은 그 순간의 빠르기이고, 거리는 지금까지 쌓인 값이기 때문이다. 8초 뒤 B는 A보다 1초에 24 − 20 = 4 m씩 더 가므로 24 ÷ 4 = 6초 뒤, 출발한 지 14초에 따라잡는다. 확인하면 A는 120 + 120 = 240 m, B는 96 + 144 = 240 m이다. // Acceleration is the slope. A has 20 ÷ 4 = 5.0 m/s² for the first 4 s and then 0, while B has 24 ÷ 8 = 3.0 m/s² throughout. Distance is the area under the graph. A travels 4 × 20 ÷ 2 + 4 × 20 = 120 m, and B travels 8 × 24 ÷ 2 = 96 m, so A leads by 24 m at 8 s. B is moving faster at that moment but is not ahead, because speed describes an instant while distance is built up over time. After 8 s, B gains 24 − 20 = 4 m every second, so it catches A after 24 ÷ 4 = 6 s, or 14 s after the start. To check, A is at 120 + 120 = 240 m and B is at 96 + 144 = 240 m.
T1,4 구조 헬리콥터가 높이 45 m에서 가로로 30 m/s로 날며 구명 상자를 떨어뜨려요. 상자가 물에 닿는 시간, 떨어뜨려야 하는 앞쪽 거리, 물에 닿는 속도의 크기와 방향을 구하세요. (공기 저항 무시, g = 9.8 m/s²) // A rescue helicopter flying horizontally at 30 m/s at a height of 45 m drops a life-raft box. Find the time to reach the water, how far ahead of the target it must be released, and the size and direction of the velocity at the water. (Ignore air resistance, g = 9.8 m/s².)
+ 약 3.0 s를 구한다 // Finds about 3.0 s
+ 약 91 m를 구한다 // Finds about 91 m
+ 세로 속력 약 29.7 m/s를 구한다 // Finds a vertical speed of about 29.7 m/s
+ 약 42 m/s, 수평 아래 약 45°를 구한다 // Finds about 42 m/s at about 45° below the horizontal
= 세로로는 처음 속력이 0이므로 45 = 4.9t²에서 t = √9.18 = 3.03 s이다. 가로로는 힘이 없어 30 m/s가 그대로이므로 30 × 3.03 = 91 m 앞에서 떨어뜨려야 한다. 물에 닿을 때 세로 속력은 9.8 × 3.03 = 29.7 m/s, 가로 속력은 30 m/s이다. 두 벡터를 합치면 √(30² + 29.7²) = 42 m/s이고, 방향은 tan θ = 29.7 ÷ 30에서 수평 아래 약 45°이다. 속력을 30 + 29.7로 더하면 틀린다. 직각인 벡터이기 때문이다. 실제로는 공기가 가로 속력을 줄이므로 조금 더 가까이에서 떨어뜨려야 한다. // Vertically the box starts from rest, so 45 = 4.9t² gives t = √9.18 = 3.03 s. There is no horizontal force, so 30 m/s stays constant and it must be released 30 × 3.03 = 91 m ahead. At the water, the vertical speed is 9.8 × 3.03 = 29.7 m/s and the horizontal speed is 30 m/s. Combining the vectors gives √(30² + 29.7²) = 42 m/s, and tan θ = 29.7 ÷ 30 gives about 45° below the horizontal. Adding 30 + 29.7 would be wrong, because the vectors are at right angles. In reality, air reduces the horizontal speed, so the drop should be a little closer to the target.
C1,5 달리기 앱이 "한 바퀴 400 m를 80초에 뛰었습니다. 평균 속도 5.0 m/s"라고 알려 주었어요. 출발점으로 돌아왔는데 이 말이 왜 틀렸는지 친구에게 설명하고, 앱이 보여 주어야 할 바른 문장을 쓰세요. 결승선에서의 순간 속력이 7 m/s일 수 있는 까닭도 담으세요. // A running app reports, "You ran one 400 m lap in 80 s. Average velocity: 5.0 m/s." You finished where you started. Explain to a friend why this is wrong, and write what the app should say. Include why your instantaneous speed at the finish could be 7 m/s.
+ 거리 400 m, 변위 0을 구별한다 // Distinguishes a distance of 400 m from a displacement of 0
+ 평균 속력 5.0 m/s, 평균 속도 0을 말한다 // States an average speed of 5.0 m/s and an average velocity of 0
+ 순간 속력은 그 순간의 기울기라 평균과 다르다고 설명한다 // Explains that instantaneous speed is the slope at one moment and can differ from the average
+ 앱의 바른 문장을 쓴다 // Writes a corrected message
= 앱이 말한 5.0 m/s는 속도가 아니라 속력이야. 속력은 간 거리를 시간으로 나눈 스칼라라서 400 ÷ 80 = 5.0 m/s가 맞아. 하지만 속도는 변위, 곧 출발점에서 도착점까지의 화살표를 시간으로 나눈 벡터야. 한 바퀴를 돌아 제자리로 왔으니 변위가 0이고 평균 속도도 0이지. 가만히 있었다는 뜻은 아니고, 위치가 결국 바뀌지 않았다는 뜻이야. 결승선에서 7 m/s로 뛴 것도 이상하지 않아. 평균은 80초 전체를 고르게 편 값이고, 순간 속력은 위치-시간 그래프에서 그 순간의 기울기니까. 앱은 "평균 속력 5.0 m/s, 마지막 순간 속력 7.0 m/s"라고 써야 해. // The app's 5.0 m/s is a speed, not a velocity. Speed is a scalar, distance divided by time, so 400 ÷ 80 = 5.0 m/s is right. Velocity is a vector: displacement, the arrow from start to finish, divided by time. You came back to where you started, so your displacement is 0 and your average velocity is 0. That does not mean you stood still, only that your position did not change in the end. Running at 7 m/s at the finish is also fine. An average spreads the whole 80 s evenly, while instantaneous speed is the slope of the distance–time graph at one moment. The app should say, "Average speed 5.0 m/s, final speed 7.0 m/s."
A2,3 고속도로 진입로를 설계해요. 차들은 12 m/s로 들어와 28 m/s로 본선에 끼어들어야 해요. 작은 차는 3.2 m/s², 짐을 실은 트럭은 0.80 m/s²로 빨라져요. 저마다 필요한 길이를 구하고, 진입로를 200 m로 할지 판단하세요. 트럭을 위한 다른 방법도 하나 제안하세요. // You are designing a highway on-ramp. Vehicles enter at 12 m/s and must merge at 28 m/s. A small car accelerates at 3.2 m/s² and a loaded truck at 0.80 m/s². Find the length each one needs, and judge whether a 200 m ramp is enough. Suggest one other solution for trucks.
+ v² = v₀² + 2ad를 고른다 // Chooses v² = v₀² + 2ad
+ 작은 차 100 m, 트럭 400 m를 구한다 // Finds 100 m for the car and 400 m for the truck
+ 200 m에서 트럭은 약 21.5 m/s뿐이라고 구한다 // Finds that the truck reaches only about 21.5 m/s in 200 m
+ 내리막, 트럭 차로, 본선 감속 같은 방법을 까닭과 제안한다 // Suggests a downhill ramp, truck lane or lower speed limit with a reason
= 시간을 모르므로 d = (v² − v₀²) ÷ 2a를 쓴다. 속력 제곱의 차는 28² − 12² = 640이다. 작은 차는 640 ÷ 6.4 = 100 m, 트럭은 640 ÷ 1.6 = 400 m가 필요하다. 진입로가 200 m라면 작은 차는 넉넉하지만, 트럭의 속력은 √(144 + 2 × 0.80 × 200) = √464 = 21.5 m/s뿐이다. 본선의 차보다 6.5 m/s나 느리게 끼어들어 뒤차가 급히 브레이크를 밟아야 하므로 위험하다. 그래서 200 m로는 모자란다. 400 m를 만들 땅이 없다면 진입로를 내리막으로 만들어 중력이 가속을 돕게 하거나, 끼어든 뒤에도 이어지는 느린 차로를 두겠다. // Time is unknown, so use d = (v² − v₀²) ÷ 2a. The difference of squares is 28² − 12² = 640. The car needs 640 ÷ 6.4 = 100 m and the truck needs 640 ÷ 1.6 = 400 m. On a 200 m ramp the car has room to spare, but the truck reaches only √(144 + 2 × 0.80 × 200) = √464 = 21.5 m/s. It would merge 6.5 m/s slower than the traffic, forcing cars behind to brake hard. So 200 m is not enough. If there is no land for 400 m, I would build the ramp downhill so gravity helps, or continue a slow lane beyond the merge point.
A3,4 소방관이 불난 건물의 6층 창문(높이 18 m)에 물을 넣으려고 해요. 물줄기는 땅 높이에서 25 m/s, 60°로 나가고 건물까지는 20 m예요. 창문이 있는 곳에서 물의 높이를 구해 맞는지 판단하고, 맞지 않으면 무엇을 바꿀지 제안하세요. (창문의 위아래 폭 1.5 m, g = 9.8 m/s²) // A firefighter aims water at a sixth-floor window centred 18 m up. The water leaves at ground level at 25 m/s and 60°, and the building is 20 m away. Find the height of the water at the building and judge whether it enters the window. If not, suggest what to change. (Window height 1.5 m, g = 9.8 m/s².)
+ 가로 12.5, 세로 21.7 m/s로 나눈다 // Splits the velocity into 12.5 and 21.7 m/s
+ 걸리는 시간 1.6 s를 구한다 // Finds a time of 1.6 s
+ 높이 약 22.1 m를 구해 창문보다 높다고 판단한다 // Finds about 22.1 m and judges that it is too high
+ 각도나 속력, 거리를 바꾸는 방법을 까닭과 제안한다 // Suggests changing the angle, speed or distance with a reason
= 처음 속도를 나누면 가로는 25 cos 60° = 12.5 m/s, 세로는 25 sin 60° = 21.7 m/s이다. 건물까지 20 ÷ 12.5 = 1.6 s가 걸린다. 그때의 높이는 21.7 × 1.6 − 4.9 × 1.6² = 34.6 − 12.5 = 22.1 m이다. 창문은 17.25 m에서 18.75 m 사이이므로 물은 3 m 넘게 위의 벽에 맞는다. 각도를 55°로 낮추면 가로 14.3 m/s, 시간 1.39 s, 높이 20.5 × 1.39 − 4.9 × 1.39² = 19.0 m로 창문 바로 위까지 내려온다. 54°쯤이면 들어간다. 실제로는 공기 저항으로 물이 더 낮게 가므로, 위에서 아래로 조금씩 낮추며 맞추는 것이 좋다. // The components are 25 cos 60° = 12.5 m/s horizontally and 25 sin 60° = 21.7 m/s vertically. The water takes 20 ÷ 12.5 = 1.6 s to reach the building. Its height then is 21.7 × 1.6 − 4.9 × 1.6² = 34.6 − 12.5 = 22.1 m. The window runs from 17.25 to 18.75 m, so the water hits the wall over 3 m above it. Lowering the angle to 55° gives 14.3 m/s horizontally, 1.39 s, and a height of 20.5 × 1.39 − 4.9 × 1.39² = 19.0 m, just above the window. About 54° would go in. In reality air resistance makes the water land lower, so it is best to start high and lower the angle gradually.
@sph3u-c
T1,4 나무 상자를 당기는 힘을 조금씩 키우며 마찰력을 쟀어요. 상자의 질량은 5.0 kg이에요. 그래프로 정지 마찰 계수와 운동 마찰 계수를 구하고, 40 N으로 당길 때의 가속도를 구하세요. 20 N일 때 상자가 움직이지 않는 까닭도 설명하세요. (g = 9.8 m/s²) // The pull on a 5.0 kg wooden box was slowly increased while friction was measured. Use the graph to find the coefficients of static and kinetic friction, and find the acceleration when the pull is 40 N. Explain why the box does not move at 20 N. (g = 9.8 m/s²)
~gr [당기는 힘 (N)~Pull (N)] ; [마찰력 (N)~friction (N)] ; 0,0 10,10 20,20 29.4,29.4 30,19.6 40,19.6 50,19.6
+ 수직 항력 49 N을 구한다 // Finds a normal force of 49 N
+ 정지 0.60, 운동 0.40을 구한다 // Finds 0.60 static and 0.40 kinetic
+ (40 − 19.6) ÷ 5.0 = 4.1 m/s²을 구한다 // Finds (40 − 19.6) ÷ 5.0 = 4.1 m/s²
+ 정지 마찰이 당기는 힘만큼 커져 알짜힘이 0이라고 설명한다 // Explains that static friction matches the pull, so the net force is 0
= 바닥이 평평하므로 수직 항력은 무게와 같은 5.0 × 9.8 = 49 N이다. 마찰은 29.4 N까지 커졌다가 상자가 움직이면 19.6 N으로 떨어진다. 그래서 정지 마찰 계수는 29.4 ÷ 49 = 0.60, 운동 마찰 계수는 19.6 ÷ 49 = 0.40이다. 40 N으로 당기면 알짜힘은 40 − 19.6 = 20.4 N이고 가속도는 20.4 ÷ 5.0 = 4.1 m/s²이다. 20 N일 때는 정지 마찰도 꼭 20 N이 되어 알짜힘이 0이다. 정지 마찰은 정해진 값이 아니라 필요한 만큼 커지는 힘이고, 29.4 N은 그 한계이다. 그래서 무거운 것은 움직이기 시작할 때가 가장 힘들다. // On a level floor, the normal force equals the weight, 5.0 × 9.8 = 49 N. Friction rises to 29.4 N and drops to 19.6 N once the box moves. So the coefficient of static friction is 29.4 ÷ 49 = 0.60, and the kinetic one is 19.6 ÷ 49 = 0.40. With a 40 N pull, the net force is 40 − 19.6 = 20.4 N, and the acceleration is 20.4 ÷ 5.0 = 4.1 m/s². At 20 N, static friction is also exactly 20 N, so the net force is zero. Static friction is not a fixed value. It grows as needed, up to a limit of 29.4 N. That is why starting a heavy object moving is the hardest part.
T2,3 60 kg인 사람이 낙하산을 타요. 뛰어내린 뒤 잰 공기 저항이 표와 같아요. 시각마다 가속도를 구하고, 40초일 때 낙하산을 편 직후 가속도의 방향이 왜 위쪽인지, 그런데도 사람이 위로 올라가지 않는 까닭을 설명하세요. (g = 9.8 m/s²) // A 60 kg person jumps with a parachute. The table shows the air resistance. Find the acceleration at each time. Explain why the acceleration is upward just after the parachute opens at 40 s, and why the person still does not move upward. (g = 9.8 m/s²)
~tab [시각~Time] | [공기 저항 (N)~Air resistance (N)] ; 2 s | 88 ; 8 s | 420 ; 30 s | 588 ; [40 s, 편 직후~40 s, just opened] | 1500 ; 60 s | 588
+ 무게 588 N을 구한다 // Finds a weight of 588 N
+ 아래로 8.3, 2.8, 0 m/s²을 구한다 // Finds 8.3, 2.8 and 0 m/s² downward
+ 편 직후 위로 15.2 m/s²을 구한다 // Finds 15.2 m/s² upward just after opening
+ 아래로 가는 속도가 줄어드는 것이라고 설명한다 // Explains that the downward velocity is decreasing
= 무게는 60 × 9.8 = 588 N이다. 2초에는 (588 − 88) ÷ 60 = 8.3 m/s², 8초에는 (588 − 420) ÷ 60 = 2.8 m/s²이고, 30초에는 두 힘이 같아 가속도가 0이다. 이때는 멈춘 것이 아니라 일정한 종단 속력으로 떨어진다. 낙하산을 편 직후에는 알짜힘이 위로 1500 − 588 = 912 N이라 가속도가 위로 15.2 m/s²이다. 가속도는 속도가 바뀌는 방향이지 움직이는 방향이 아니다. 사람은 여전히 아래로 가면서 빠르게 느려진다. 느려지면 공기 저항이 줄어 60초에 다시 588 N이 되고, 훨씬 느린 새로운 종단 속력으로 내려온다. // The weight is 60 × 9.8 = 588 N. At 2 s, the acceleration is (588 − 88) ÷ 60 = 8.3 m/s² downward, and at 8 s it is (588 − 420) ÷ 60 = 2.8 m/s². At 30 s the forces are equal, so it is zero. The person has not stopped but falls at a constant terminal speed. Just after the parachute opens, the net force is 1500 − 588 = 912 N upward, giving 15.2 m/s² upward. Acceleration is the direction in which velocity changes, not the direction of motion. The person still moves down but slows quickly. As the speed falls, so does the air resistance, until it is 588 N again at 60 s and the person lands at a new, much lower terminal speed.
C1,2 안전띠를 매지 않는 친구에게, "부딪히면 내 팔로 버티면 돼"라는 말이 왜 틀렸는지 뉴턴의 법칙으로 편지를 쓰세요. 60 kg인 사람이 14 m/s에서 안전띠로 0.10초에 멈출 때와 딱딱한 판에 0.010초에 멈출 때의 힘을 계산해 넣으세요. // Write a letter to a friend who refuses to wear a seat belt and says, "In a crash I can hold myself back with my arms." Use Newton's laws, and include the force on a 60 kg person stopping from 14 m/s in 0.10 s with a belt and in 0.010 s against a hard dashboard.
+ 관성 때문에 몸이 계속 나아간다고 설명한다 // Explains that inertia keeps the body moving forward
+ 안전띠 8400 N을 구한다 // Finds 8400 N with a belt
+ 딱딱한 판 84 000 N을 구한다 // Finds 84 000 N against the dashboard
+ 몸무게의 배수와 견주어 팔로 버틸 수 없다고 설득한다 // Compares with body weight to show that arms cannot hold it
= 친구야, 차가 멈춰도 네 몸은 멈추지 않아. 제1법칙에 따라 힘을 받기 전까지 14 m/s로 계속 나아가거든. 누군가 너를 멈춰 주어야 해. 안전띠가 0.10초에 멈추면 가속도는 14 ÷ 0.10 = 140 m/s²이고 힘은 60 × 140 = 8400 N이야. 네 몸무게 588 N의 14배쯤이지. 팔로 자기 몸무게의 14배를 밀 수 있는 사람은 없어. 안전띠가 없으면 앞의 판이 0.010초에 멈추게 하니 힘이 84 000 N, 열 배가 돼. 안전띠는 멈추는 시간을 늘리고, 그 힘을 단단한 골반과 가슴뼈에 넓게 나눠 줘. 제3법칙대로 네가 판을 미는 만큼 판도 너를 밀어. 그러니 꼭 매 줘. // Dear friend, when the car stops, your body does not. By the first law, you keep moving at 14 m/s until a force acts on you. Something has to stop you. If a seat belt does it in 0.10 s, your acceleration is 14 ÷ 0.10 = 140 m/s², and the force is 60 × 140 = 8400 N. That is about 14 times your weight of 588 N, and no one can push 14 times their own weight with their arms. Without a belt, the dashboard stops you in 0.010 s, and the force is 84 000 N, ten times as much. The belt gives you more time to stop and spreads the force over your strong hip and chest bones. By the third law, the dashboard hits you as hard as you hit it. So please buckle up.
A2,4 병원에서 침대(환자를 포함해 160 kg)를 미끄러운 비상 통로로 옮겨요. 바퀴가 고장 나 끌어야 하고, 운동 마찰 계수는 0.25예요. 두 사람이 수평으로 당길 때 일정한 속력에 필요한 힘을 구하고, 수평에서 30° 위로 당기는 것이 나은지 계산으로 판단하세요. (g = 9.8 m/s²) // Hospital staff must drag a bed with a patient, 160 kg in total, because its wheels are broken. The coefficient of kinetic friction is 0.25. Find the horizontal pull needed for constant speed. Then use a calculation to judge whether pulling at 30° above the horizontal is better. (g = 9.8 m/s²)
+ 수평으로 392 N을 구한다 // Finds 392 N for a horizontal pull
+ 위로 당기면 수직 항력이 줄어든다고 설명한다 // Explains that an upward pull reduces the normal force
+ F cos 30° = 0.25(mg − F sin 30°)를 세운다 // Sets up F cos 30° = 0.25(mg − F sin 30°)
+ 약 396 N으로 거의 같다고 판단한다 // Finds about 396 N and judges that there is little difference
= 일정한 속력이면 알짜힘이 0이므로 당기는 힘은 마찰과 같다. 수평이면 0.25 × 160 × 9.8 = 392 N이다. 30° 위로 당기면 세로 성분이 침대를 조금 들어 수직 항력이 mg − F sin 30°로 줄지만, 앞으로 가는 성분은 F cos 30°뿐이다. F cos 30° = 0.25(1568 − F sin 30°)를 풀면 0.866F + 0.125F = 392이므로 F = 396 N이다. 얻은 것과 잃은 것이 거의 같아 이득이 없다. 약 14°로 조금만 올리면 380 N쯤으로 가장 작지만 차이는 3%뿐이다. 각도보다 침대 밑에 매끄러운 판을 깔아 마찰 계수를 줄이는 것이 훨씬 낫다. // At constant speed the net force is zero, so the pull equals friction: 0.25 × 160 × 9.8 = 392 N horizontally. At 30°, the vertical part lifts the bed a little and reduces the normal force to mg − F sin 30°, but only F cos 30° acts forward. Solving F cos 30° = 0.25(1568 − F sin 30°) gives 0.866F + 0.125F = 392, so F = 396 N. The gain and the loss almost cancel, so there is no benefit. A smaller angle of about 14° needs the least force, about 380 N, but that is only 3% better. Sliding a smooth sheet under the bed to lower the coefficient of friction would help far more than changing the angle.
A3,5 어느 회사가 "지구 위 400 km 정거장은 중력이 없는 곳이니, 그곳에서 근육 약을 시험하자"고 해요. 정거장에서의 중력장 세기를 구해 이 말의 틀린 점을 짚고, 그런데도 그 실험이 의미가 있는지 판단하세요. (지구 표면 9.8 N/kg, 지구 반지름 6370 km) // A company says, "There is no gravity on a station 400 km up, so let us test our muscle medicine there." Calculate the gravitational field strength at the station to correct this claim. Then judge whether the experiment still makes sense. (9.8 N/kg at the surface, Earth's radius 6370 km)
+ 거리의 제곱에 반비례함을 쓴다 // Uses the inverse square of distance
+ 약 8.7 N/kg, 지표면의 89%를 구한다 // Finds about 8.7 N/kg, 89% of the surface value
+ 정거장과 사람이 함께 떨어져 수직 항력이 없다고 설명한다 // Explains that station and crew fall together, so there is no normal force
+ 근육에 힘이 걸리지 않으니 실험은 의미가 있다고 판단한다 // Judges that muscles carry no load, so the test makes sense
= 중력장은 지구 중심에서의 거리의 제곱에 반비례한다. 정거장까지의 거리는 6370 + 400 = 6770 km이므로 9.8 × (6370 ÷ 6770)² = 8.7 N/kg이다. 지표면의 89%나 되니 중력이 없다는 말은 틀렸다. 중력이 없다면 정거장은 직선으로 날아가 버렸을 것이다. 몸이 떠 있는 것은 정거장과 사람이 같은 가속도로 지구를 돌며 함께 떨어지기 때문이다. 발밑의 바닥이 몸을 밀지 않으니 수직 항력이 0이다. 근육과 뼈는 이 수직 항력을 버틸 때 튼튼해지므로, 정거장에서는 실제로 약해진다. 그래서 까닭은 틀렸지만 실험은 의미가 있다. 땅에 있는 비교 집단이 꼭 필요하다. // Gravitational field strength follows the inverse square of the distance from Earth's centre. The station is 6370 + 400 = 6770 km away, so the field is 9.8 × (6370 ÷ 6770)² = 8.7 N/kg. That is 89% of the surface value, so the claim of no gravity is wrong. Without gravity, the station would fly off in a straight line. People float because they and the station fall around Earth together with the same acceleration. The floor does not push on their feet, so the normal force is zero. Muscles and bones stay strong by working against that force, so they really do weaken on the station. The company's reason is wrong, but the experiment makes sense, as long as there is a control group on the ground.
@sph3u-d
T2,5 롤러코스터 대신 800 kg인 썰매 차가 높이 30 m에서 가만히 출발해 표의 지점을 지났어요. 지점마다 역학적 에너지를 구하고, 어느 구간에서 가장 많이 잃었는지와 전체 효율을 구하세요. (g = 9.8 m/s²) // An 800 kg bobsled car starts from rest at a height of 30 m and passes the points in the table. Find its mechanical energy at each point, identify where most was lost, and find the overall efficiency. (g = 9.8 m/s²)
~tab [지점~Point] | [높이 (m)~Height (m)] | [속력 (m/s)~Speed (m/s)] ; A | 30 | 0 ; B | 10 | 19 ; C | 15 | 13 ; D | 0 | 20
+ A에서 약 235 kJ를 구한다 // Finds about 235 kJ at A
+ B 223, C 185, D 160 kJ를 구한다 // Finds 223, 185 and 160 kJ at B, C and D
+ B에서 C까지 가장 많이 잃었다고 밝힌다 // Identifies the greatest loss from B to C
+ 약 68%를 구하고 열로 갔다고 설명한다 // Finds about 68% and explains that the rest became heat
= A에서는 mgh = 800 × 9.8 × 30 = 235 200 J이다. B는 78 400 + 0.5 × 800 × 19² = 78 400 + 144 400 = 222 800 J, C는 117 600 + 67 600 = 185 200 J, D는 0.5 × 800 × 20² = 160 000 J이다. 잃은 양은 A-B가 12.4 kJ, B-C가 37.6 kJ, C-D가 25.2 kJ이므로 B에서 C까지가 가장 크다. 이 구간에 굽은 길이 있거나 얼음이 거칠었을 것이다. 효율은 160 ÷ 235 = 68%이다. 잃은 75 kJ는 사라진 것이 아니라 마찰과 공기 저항으로 얼음과 공기의 열에너지가 되었다. 마찰이 없었다면 D에서 속력은 √(2 × 9.8 × 30) = 24 m/s였을 것이다. // At A, mgh = 800 × 9.8 × 30 = 235 200 J. At B it is 78 400 + 0.5 × 800 × 19² = 78 400 + 144 400 = 222 800 J. At C it is 117 600 + 67 600 = 185 200 J, and at D it is 0.5 × 800 × 20² = 160 000 J. The losses are 12.4 kJ from A to B, 37.6 kJ from B to C and 25.2 kJ from C to D, so B to C is the greatest. That part may have sharp curves or rough ice. The efficiency is 160 ÷ 235 = 68%. The missing 75 kJ did not vanish but became thermal energy in the ice and air through friction and drag. With no friction, the speed at D would be √(2 × 9.8 × 30) = 24 m/s.
C3,5 어머니가 "라면 물은 전기 주전자가 가스레인지보다 비싸다"고 해요. 20 °C 물 0.50 kg을 100 °C로 데울 때 전기 주전자(효율 90%, 1 kWh에 15센트)와 가스레인지(효율 40%, 1 kWh의 열에 5센트)의 에너지와 값을 견주어 설명하세요. 주전자를 켠 채 10분 더 끓일 때 버려지는 것도 상태 변화로 설명하세요. (물 4180 J/(kg·°C), 기화열 2.26 × 10^6 J/kg, 주전자 1500 W) // Your mother says boiling water in an electric kettle costs more than on a gas stove. Compare the energy and cost of heating 0.50 kg of water from 20 °C to 100 °C with a kettle (90% efficient, 15¢ per kWh) and gas (40% efficient, 5¢ per kWh of heat). Also explain, using change of state, what is wasted if the kettle boils for 10 more minutes. (Water 4180 J/(kg·°C), latent heat 2.26 × 10^6 J/kg, kettle 1500 W)
+ 물에 필요한 약 167 kJ를 구한다 // Finds about 167 kJ needed by the water
+ 주전자 약 186 kJ, 가스 약 418 kJ를 구한다 // Finds about 186 kJ for the kettle and 418 kJ for gas
+ 값이 주전자 약 0.77센트, 가스 약 0.58센트라고 견준다 // Compares about 0.77¢ for the kettle with 0.58¢ for gas
+ 더 끓이면 온도는 그대로이고 물 약 0.36 kg이 증발한다고 설명한다 // Explains that extra boiling keeps 100 °C and evaporates about 0.36 kg
= 물을 데우는 데 0.50 × 4180 × 80 = 167 200 J가 듭니다. 주전자는 167 ÷ 0.90 = 186 kJ, 곧 0.0516 kWh로 0.77센트이고, 가스는 167 ÷ 0.40 = 418 kJ, 0.116 kWh로 0.58센트입니다. 그러니 어머니 말씀대로 주전자가 조금 비쌉니다. 하지만 에너지는 가스가 두 배 넘게 쓰고, 나머지는 부엌의 공기를 데웁니다. 차이는 한 번에 0.2센트뿐입니다. 정작 아까운 것은 끓은 뒤입니다. 10분 더 켜 두면 1500 × 600 × 0.90 = 810 000 J가 들어가지만 물은 100 °C에서 더 뜨거워지지 않습니다. 이 열은 모두 분자를 떼어 놓는 데 쓰여 물 0.36 kg이 수증기로 날아갑니다. // Heating the water takes 0.50 × 4180 × 80 = 167 200 J. The kettle uses 167 ÷ 0.90 = 186 kJ, or 0.0516 kWh, costing 0.77¢. Gas uses 167 ÷ 0.40 = 418 kJ, or 0.116 kWh, costing 0.58¢. So you are right that the kettle costs slightly more. But gas uses more than twice the energy, and the rest heats the kitchen air. The difference is only 0.2¢ each time. The real waste comes after boiling. In 10 more minutes, 1500 × 600 × 0.90 = 810 000 J goes in, yet the water stays at 100 °C. All that heat separates the molecules, and about 0.36 kg of water leaves as steam.
A4,5 병원이 뼈 사진에 쓸 방사성 물질을 골라요. X는 반감기 6.0시간에 감마선, Y는 반감기 8.0일에 베타선과 감마선, Z는 반감기 6.0시간에 알파선을 내요. 하나를 골라 까닭을 쓰고, 800 MBq를 주사한 지 24시간 뒤의 방사능을 구하세요. 직원을 지키는 방법 두 가지도 제안하세요. // A hospital must choose a radioactive tracer for bone imaging. X has a half-life of 6.0 h and emits gamma rays. Y has a half-life of 8.0 days and emits beta and gamma. Z has a half-life of 6.0 h and emits alpha particles. Choose one with reasons. Find the activity 24 h after 800 MBq is injected, and suggest two ways to protect staff.
+ 감마선이 몸 밖으로 나와야 사진을 찍는다고 말한다 // States that gamma rays must leave the body to form an image
+ 반감기가 짧은 X를 고르고 Y, Z의 문제를 쓴다 // Chooses X for its short half-life and gives problems with Y and Z
+ 50 MBq를 구한다 // Finds 50 MBq
+ 시간, 거리, 가림막 가운데 두 가지를 제안한다 // Suggests two of time, distance and shielding
= X를 고르겠다. 사진을 찍으려면 방사선이 몸을 뚫고 나와 검출기에 닿아야 하는데, 감마선만 그렇게 할 수 있다. Z의 알파선은 몸속에서 몇십 마이크로미터 만에 멈춰 사진에 보이지 않고, 그 자리의 세포에 에너지를 모두 쏟아 크게 해친다. Y는 감마선이 나오지만 베타선이 조직을 불필요하게 다치게 하고, 반감기가 8일이라 오래 남는다. X는 24시간이면 반감기가 네 번 지나 800 → 400 → 200 → 100 → 50 MBq가 된다. 소변으로도 빠지니 실제로는 더 적다. 직원은 납 유리 뒤에서 촬영하고, 환자 곁에 있는 시간을 줄이고, 거리를 두어야 한다. 거리가 두 배면 받는 양은 4분의 1이다. // I would choose X. To make an image, the radiation must pass out of the body and reach a detector, and only gamma rays can do that. The alpha particles from Z stop within tens of micrometres, so they cannot be seen, and they give all their energy to nearby cells and do great harm. Y emits gamma rays, but its beta particles damage tissue for no benefit, and with a half-life of 8 days it stays too long. In 24 h, X passes through four half-lives: 800 → 400 → 200 → 100 → 50 MBq. The real value is lower because some leaves in urine. Staff should take images from behind lead glass, spend less time beside the patient and keep their distance. At twice the distance, the dose is one quarter.
@sph3u-e
T3,4 길이 0.65 m인 줄이 두 끝에 묶여 진동해요. 그래프는 줄의 장력을 바꾸며 잰 기본 진동수예요. 장력 64 N일 때 줄에서 파동의 속력을 구하고, 진동수를 330 Hz로 올리려면 장력이 얼마여야 하는지 그래프의 규칙으로 구하세요. 이때 관객이 듣는 소리의 파장은 왜 줄의 파장과 다른지도 설명하세요. (소리 343 m/s) // A 0.65 m string fixed at both ends vibrates. The graph shows its fundamental frequency at different tensions. Find the wave speed on the string at 64 N. Use the pattern to find the tension needed for 330 Hz. Explain why the wavelength of the sound heard by the audience differs from that on the string. (Sound: 343 m/s)
~gr [장력 (N)~Tension (N)] ; [기본 진동수 (Hz)~fundamental frequency (Hz)] ; 16,110 36,165 64,220 100,275
+ 줄의 파장 1.30 m를 구한다 // Finds a wavelength of 1.30 m on the string
+ 286 m/s를 구한다 // Finds 286 m/s
+ 진동수가 장력의 제곱근에 비례함을 찾아 144 N을 구한다 // Finds that frequency follows the square root of tension, giving 144 N
+ 진동수는 같고 속력이 달라 공기에서 약 1.56 m라고 설명한다 // Explains that frequency is the same but speed differs, giving about 1.56 m in air
= 기본 진동에서는 줄의 길이가 반 파장이므로 λ = 2 × 0.65 = 1.30 m이다. 장력 64 N에서 v = 220 × 1.30 = 286 m/s이다. 표에서 장력이 16에서 64 N으로 4배가 될 때 진동수는 110에서 220 Hz로 2배, 곧 진동수가 장력의 제곱근에 비례한다. 330 Hz는 110 Hz의 3배이므로 장력은 9배인 144 N이어야 한다. 줄이 견딜 수 있는지 살펴야 한다. 공기로 나온 소리는 줄과 똑같이 220 Hz로 떨지만 속력이 343 m/s이므로 파장이 343 ÷ 220 = 1.56 m가 된다. 진동수는 파원이 정하고 속력은 매질이 정하므로, 매질이 바뀌면 파장이 바뀐다. // For the fundamental, the string is half a wavelength long, so λ = 2 × 0.65 = 1.30 m. At 64 N, v = 220 × 1.30 = 286 m/s. When the tension goes from 16 to 64 N, 4 times as much, the frequency doubles from 110 to 220 Hz, so frequency is proportional to the square root of tension. Since 330 Hz is 3 times 110 Hz, the tension must be 9 times as large, or 144 N. We must check that the string can take it. The sound in air also vibrates at 220 Hz, but its speed is 343 m/s, so its wavelength is 343 ÷ 220 = 1.56 m. The source sets the frequency and the medium sets the speed, so a new medium means a new wavelength.
C1,4 구급차가 다가올 때와 멀어질 때 사이렌의 높이가 다르게 들리는 까닭을 어린이 과학 잡지에 쓰세요. 700 Hz인 사이렌이 25 m/s로 다가올 때와 멀어질 때의 진동수를 구해 넣고, "구급차가 사이렌의 소리를 바꾼다"는 오해도 바로잡으세요. (소리 343 m/s) // Write for a children's science magazine explaining why an ambulance siren sounds different as it approaches and leaves. Include the frequencies heard from a 700 Hz siren approaching and leaving at 25 m/s, and correct the idea that the ambulance changes its siren. (Sound: 343 m/s)
+ 앞쪽의 파동이 촘촘해지고 뒤쪽은 벌어진다고 설명한다 // Explains that waves bunch up in front and spread out behind
+ 다가올 때 약 755 Hz를 구한다 // Finds about 755 Hz approaching
+ 멀어질 때 약 652 Hz를 구한다 // Finds about 652 Hz leaving
+ 운전자에게는 늘 700 Hz라고 말해 오해를 바로잡는다 // Corrects the idea by saying the driver always hears 700 Hz
= 삐뽀삐뽀! 구급차가 지나가는 순간 소리가 갑자기 낮아지죠? 연못에서 헤엄치는 오리를 떠올려 보세요. 앞쪽 물결은 촘촘하고 뒤쪽 물결은 넓어요. 구급차도 소리의 물결을 따라가며 다음 물결을 내보내서 앞쪽이 촘촘해져요. 그러면 1초에 귀에 닿는 물결이 많아져 높게 들려요. 700 Hz 사이렌이 25 m/s로 다가오면 700 × 343 ÷ (343 − 25) = 755 Hz, 멀어지면 700 × 343 ÷ (343 + 25) = 652 Hz로 들려요. 그렇다고 구급차가 소리를 바꾼 것은 아니에요. 차에 탄 구급대원에게는 처음부터 끝까지 700 Hz거든요. 소리의 속력도 그대로예요. 바뀐 것은 물결 사이의 간격이에요. // Nee-naw, nee-naw! Have you noticed the sound suddenly drop as an ambulance passes? Picture a duck swimming on a pond. The ripples in front are squeezed together, and those behind are spread out. The ambulance chases its own sound waves as it sends out new ones, so they bunch up in front. More waves reach your ear each second, and you hear a higher note. A 700 Hz siren coming at 25 m/s sounds like 700 × 343 ÷ (343 − 25) = 755 Hz, and going away it sounds like 700 × 343 ÷ (343 + 25) = 652 Hz. The ambulance did not change its siren. The crew inside hears 700 Hz the whole time. The speed of sound is the same too. Only the spacing of the waves has changed.
A2,3,5 바람에 0.80 Hz로 흔들리는 보행자 다리가 있어요. 사람들이 걸으면 발걸음이 옆으로 미는 힘이 1초에 0.75~0.95번쯤이에요. 왜 위험한지 공명과 중첩으로 설명하고, 다리의 자연 진동수를 2.5 Hz로 바꾸기, 흔들림을 흡수하는 장치 달기, 사람 수 제한하기 가운데 하나를 골라 판단하세요. // A footbridge sways sideways at 0.80 Hz. Walking people push sideways about 0.75 to 0.95 times a second. Explain the danger using resonance and superposition. Then judge these options and choose one: stiffen the bridge to 2.5 Hz, add devices that absorb the sway, or limit the number of people.
+ 미는 진동수가 자연 진동수와 겹쳐 공명한다고 설명한다 // Explains that the pushing frequency matches the natural frequency and causes resonance
+ 같은 박자로 민 것이 중첩되어 진폭이 커진다고 설명한다 // Explains that pushes in step add by superposition and increase the amplitude
+ 다리의 흔들림이 횡파의 정상파임을 말한다 // Identifies the sway as a transverse standing wave
+ 방법들을 견주어 하나를 까닭과 고른다 // Compares the options and chooses one with reasons
= 다리의 자연 진동수 0.80 Hz가 발걸음의 0.75~0.95 Hz 안에 들어 있어 공명이 일어난다. 다리는 두 끝이 묶인 줄처럼 옆으로 흔들리는 횡파의 정상파를 만든다. 발걸음이 흔들림과 같은 박자로 밀면 밀 때마다 변위가 중첩되어 진폭이 커진다. 흔들리면 사람들은 넘어지지 않으려고 저절로 다리에 박자를 맞추므로 더 심해진다. 다리를 2.5 Hz로 바꾸면 확실하지만, 진동수를 세 배로 하려면 약 열 배 단단하게 고쳐야 해서 매우 비싸다. 사람 수를 제한하는 것은 급할 때만 쓸 수 있다. 나는 흡수 장치를 고르겠다. 흔들림의 에너지를 열로 바꾸어 공명이 와도 진폭이 커지지 않고, 이미 있는 다리에 달 수 있다. // The natural frequency of 0.80 Hz lies within the 0.75 to 0.95 Hz range of footsteps, so resonance occurs. The bridge behaves like a string fixed at both ends, forming a transverse standing wave from side to side. When steps push in time with the sway, each push adds by superposition and the amplitude grows. People then match their steps to the bridge to keep their balance, which makes it worse. Stiffening it to 2.5 Hz would work, but tripling the frequency takes about ten times the stiffness and is very expensive. Limiting the number of people is only an emergency step. I would choose the absorbers. They turn the energy of the sway into heat, so the amplitude stays small even at resonance, and they can be added to an existing bridge.
@sph3u-f
T1,4 마을의 작은 발전기가 20 kW를 전선(저항 2.0 Ω)으로 보내요. 표의 빈칸에 들어갈 전류와 전선에서 잃는 일률을 구하고, 잃는 비율이 전압에 따라 어떻게 바뀌는지 규칙을 쓰세요. 2000 V로 올리는 변압기의 1차 코일이 200번(200 V)이면 2차 코일은 몇 번인지도 구하세요. // A village generator sends 20 kW through lines with a resistance of 2.0 Ω. Find the current and the power lost for each voltage in the table, and state how the fraction lost depends on voltage. If the primary coil of the transformer has 200 turns at 200 V, how many turns does the secondary need for 2000 V?
~tab [보내는 전압~Transmission voltage] | [전류~Current] | [잃는 일률~Power lost] ; 400 V | ? | ? ; 1000 V | ? | ? ; 2000 V | ? | ?
+ 50, 20, 10 A를 구한다 // Finds 50, 20 and 10 A
+ 5000, 800, 200 W를 구한다 // Finds 5000, 800 and 200 W
+ 손실이 전압의 제곱에 반비례한다고 쓴다 // States that the loss is inversely proportional to the square of the voltage
+ 2000번을 구한다 // Finds 2000 turns
= 전류는 I = P ÷ V이므로 20 000 ÷ 400 = 50 A, 20 000 ÷ 1000 = 20 A, 20 000 ÷ 2000 = 10 A이다. 전선에서 잃는 일률은 I²R로 50² × 2.0 = 5000 W, 20² × 2.0 = 800 W, 10² × 2.0 = 200 W이다. 비율로는 25%, 4%, 1%이다. 전압이 400에서 2000 V로 5배가 되면 전류는 5분의 1, 손실은 25분의 1이 되므로 손실은 전압의 제곱에 반비례한다. 변압기에서 감은 수의 비는 전압의 비와 같으므로 200 × 2000 ÷ 200 = 2000번이다. 변압기는 자기장이 계속 바뀌어야 작동하므로 교류여야 하고, 마을에서는 다시 전압을 낮춰야 안전하다. // Since I = P ÷ V, the currents are 20 000 ÷ 400 = 50 A, 20 000 ÷ 1000 = 20 A and 20 000 ÷ 2000 = 10 A. The power lost in the lines is I²R: 50² × 2.0 = 5000 W, 20² × 2.0 = 800 W and 10² × 2.0 = 200 W. These are 25%, 4% and 1%. When the voltage goes from 400 to 2000 V, 5 times as much, the current is 1/5 and the loss is 1/25, so the loss is inversely proportional to the square of the voltage. In a transformer the ratio of turns equals the ratio of voltages, so 200 × 2000 ÷ 200 = 2000 turns. A transformer needs a changing magnetic field, so the current must be alternating, and the voltage must be lowered again in the village for safety.
C2,3 스마트폰 무선 충전을 어르신께 설명하는 글을 쓰세요. "전기가 공기로 튀어 오른다"는 오해를 바로잡고, 충전판의 코일과 전화의 코일에서 일어나는 일을 차례로 쓰세요. 사이에 두꺼운 동전이 끼면 뜨거워지는 까닭도 넣으세요. // Write an explanation of wireless phone charging for an older person. Correct the idea that electricity jumps through the air, and describe in order what happens in the coil of the pad and in the coil of the phone. Include why a coin left between them gets hot.
+ 충전판의 교류가 바뀌는 자기장을 만든다고 쓴다 // States that alternating current in the pad makes a changing magnetic field
+ 그 변화가 전화의 코일에 전류를 유도한다고 쓴다 // States that the change induces a current in the phone's coil
+ 건너가는 것은 전자가 아니라 자기장이라고 바로잡는다 // Corrects that the field crosses the gap, not electrons
+ 동전에도 전류가 유도되어 I²R로 뜨거워진다고 설명한다 // Explains that current induced in the coin heats it by I²R
= 할머니, 충전판에서 전기가 튀어 오르는 게 아니에요. 충전판 안에는 동그랗게 감은 전선이 있어요. 여기에 방향이 아주 빠르게 바뀌는 전류가 흐르면 둘레에 자석 같은 힘, 곧 자기장이 생겼다 뒤집혔다 해요. 전화기 뒤에도 똑같은 동그란 전선이 있어서, 이 자기장이 바뀔 때마다 그 안에 전류가 새로 생겨요. 이것을 전자기 유도라고 해요. 공기를 건너간 것은 자기장이지 전기가 아니라서 손을 대도 찌릿하지 않아요. 그래도 동전은 꼭 치우세요. 동전도 금속이라 그 안에서 전류가 빙글빙글 돌고, 저항 때문에 뜨거워져 델 수 있어요. // Grandma, electricity is not jumping out of the pad. Inside it is a wire wound in a circle. When a current that keeps switching direction very quickly flows through it, a magnetic field appears around it and flips back and forth. Your phone has a similar coil in its back, and each time the field changes, a new current starts in that coil. This is called electromagnetic induction. What crosses the gap is a magnetic field and not electricity, so you will not get a shock if you touch it. But always take coins away. A coin is metal, so currents swirl inside it too, and its resistance makes it hot enough to burn you.
A1,4,5 오래된 집의 부엌 회로는 120 V, 15 A예요. 냉장고(180 W), 전자레인지(1100 W), 토스터(900 W)를 함께 켜면 차단기가 내려가요. 할아버지는 차단기를 30 A로 바꾸자고 해요. 전류를 계산해 이 생각을 평가하고, 더 안전한 방법을 제안하세요. 물 가까이의 콘센트에 필요한 것도 쓰세요. // The kitchen circuit in an old house is 120 V, 15 A. When the fridge (180 W), microwave (1100 W) and toaster (900 W) run together, the breaker trips. Your grandfather wants to install a 30 A breaker. Use the currents to evaluate this idea and suggest something safer. Also state what outlets near water need.
+ 전체 약 18.2 A를 구한다 // Finds a total of about 18.2 A
+ 벽 속 전선은 15 A까지라 30 A 차단기는 불을 막지 못한다고 설명한다 // Explains that the wires are rated for 15 A, so a 30 A breaker would not prevent a fire
+ 따로 켜기나 새 회로 놓기를 제안한다 // Suggests using appliances separately or adding a new circuit
+ 물 가까이에는 누전 차단 콘센트가 필요하다고 쓴다 // States that outlets near water need ground-fault protection
= 전류는 냉장고 1.5 A, 전자레인지 9.2 A, 토스터 7.5 A로, 병렬이라 더하면 18.2 A이다. 15 A를 넘으니 차단기는 고장 난 것이 아니라 제 일을 한 것이다. 차단기가 지키는 것은 기기가 아니라 벽 속의 전선이다. 15 A용 전선에 30 A를 허락하면 열은 전류의 제곱을 따르므로 4배가 되어, 벽 속에서 보이지 않게 불이 날 수 있다. 그래서 할아버지의 생각은 매우 위험하다. 오늘은 토스터와 전자레인지를 따로 켜면 된다. 그러면 10.7 A 이하이다. 오래 쓰려면 전기 기술자가 굵은 전선으로 부엌에 새 회로를 놓아야 한다. 싱크대 옆에는 전류가 몸으로 새면 바로 끊는 누전 차단 콘센트를 달아야 한다. // The currents are 1.5 A for the fridge, 9.2 A for the microwave and 7.5 A for the toaster. In parallel they add to 18.2 A. That is above 15 A, so the breaker is not faulty but doing its job. It protects the wires in the wall, not the appliances. If wires made for 15 A carried 30 A, the heat would be 4 times as great, because it follows the square of the current, and a fire could start unseen inside the wall. So this idea is very dangerous. For today, run the toaster and microwave at different times, which keeps the current at 10.7 A or less. In the long run, an electrician should add a new kitchen circuit with thicker wire. Beside the sink there should be a ground-fault outlet, which cuts off at once if current leaks through a person.
`);
