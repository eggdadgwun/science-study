/* Grade 12 물리 (SPH4U) 응용 카드. 형식은 js/apply.js 맨 위에 */
(window.APL = window.APL || []).push(String.raw`
@sph4u-b
# 혼자서 진흙에 빠진 차 빼내기 // Freeing a stuck car on your own
k 1
~tab [무엇~What] | [값~Value] ; [가운데를 옆으로 미는 힘~Sideways push at the middle] | 300 N ; [줄이 꺾인 각 (양쪽)~Angle of rope (each side)] | 5.0° ; [차를 빼내는 데 드는 힘~Force needed to free the car] | 1600 N
S 차가 진흙에 빠졌어요. 튼튼한 줄을 차와 앞쪽 나무에 팽팽히 묶고, 줄의 가운데를 옆으로 밀어요. 줄은 양쪽 모두 처음 방향에서 5.0° 꺾였어요. // A car is stuck in mud. A strong rope is tied tight between the car and a tree ahead, and you push the middle of the rope sideways. Each half bends 5.0° from its original line.
? 줄이 차를 당기는 힘을 구해, 혼자서 빼낼 수 있는지 판단해 보세요. // Find the pull of the rope on the car and judge whether one person can free it.
- 줄 가운데에 작용하는 세 힘을 그린다 // Draw the three forces on the middle of the rope
- 미는 방향의 성분끼리 균형을 맞춘다 // Balance components along the push
> 2T sin 5.0° = 300 :: 줄의 양쪽이 저마다 T로 당기고, 그 가운데 미는 방향의 반대쪽 성분이 T sin θ예요. // Each half pulls with T, and the part opposing the push is T sin θ.
> T = 300 ÷ (2 × 0.0872) = 1720 N :: 사인 값이 아주 작으니 T가 아주 커야 균형이 맞아요. // The sine is tiny, so T must be huge to balance.
> 1720 > 1600 → 빠져나옴 || 1720 > 1600 → it moves :: 미는 힘의 5.7배로 당겼어요. // The pull is 5.7 times the push.
^ T의 성분으로 되짚으면 1720 × 0.0872 × 2 = 300 N이에요. // Checking, 1720 × 0.0872 × 2 = 300 N.
? 차가 조금 움직여 각이 15°가 되었어요. 같은 300 N으로 밀면 줄이 당기는 힘은 얼마일까요? // The car moves a little and the angle becomes 15°. What is the pull now for the same 300 N?
> T = 300 ÷ (2 × 0.259) = 580 N :: 각이 커지면 힘을 키우는 효과가 빨리 사라져요. // The gain in force fades quickly as the angle grows.
> 다시 팽팽히 묶어야 함 || tighten the rope again :: 차를 조금 움직이고 줄을 다시 매는 일을 되풀이해요. // Move a little, retie, and repeat.
? 힘을 다섯 배로 늘렸으니 에너지도 공짜로 얻은 것일까요? // The force grew more than five times. Did we get energy for free?
> 많이 밀고 조금 움직임 || push far, move little :: 가운데를 30 cm 밀 때 차는 몇 cm만 움직여요. // Pushing the middle 30 cm moves the car only a few centimetres.
> 한 일은 그대로 || the work is no greater :: 지레처럼 힘과 거리를 바꾼 것이에요. // Like a lever, it trades distance for force.
! 줄의 힘도 300 N이거나 반씩 150 N이라고 하기 → 미는 방향의 성분만 300 N과 균형을 이루니 T는 훨씬 커요 // The rope pulls with 300 N, or 150 N each → Only the components along the push balance 300 N, so T is far larger
* 줄이 거의 곧을수록 작은 옆힘이 큰 당김을 만들어요. // The straighter the rope, the larger the pull from a small sideways push.
---
: 한밤중 시골길에서 차가 진흙에 빠졌어요. 도와줄 사람은 없고 줄 하나와 나무 한 그루가 있어요. // It is midnight on a country road, and your car is stuck in the mud. There is no one to help, just a rope and a tree.
: 줄을 차와 나무에 팽팽히 묶고, 차가 아니라 줄의 가운데를 옆으로 밀어 보세요. // Tie the rope tight between car and tree. Then push not the car, but the middle of the rope, sideways.
$ 2T sin 5.0° = 300 N :: 줄 가운데에는 세 힘이 있어요. 내가 미는 힘과, 양쪽 줄이 당기는 힘이에요. 옆 방향끼리 균형을 맞춰요. // Three forces act on the middle, my push and the pull of each half of the rope. Balance them in the sideways direction.
? 줄이 거의 곧은데, 옆으로 버티려면 줄은 얼마나 세게 당겨야 할까요? // The rope is almost straight. How hard must it pull to resist a sideways push?
$ T = 1720 N :: 1720뉴턴이에요! 당기는 힘 가운데 아주 작은 몫만 옆을 향하니, 전체가 엄청나게 커야 하거든요. // It takes 1720 newtons! Only a tiny share of the pull points sideways, so the whole must be enormous.
: 이 커다란 힘이 줄을 타고 차를 당겨요. 혼자서 다섯 사람 몫을 한 셈이죠. // That huge force travels along the rope to the car. You have done the work of five people pulling.
: 하지만 차가 조금만 움직여도 각이 커져 힘이 줄어요. 그러면 줄을 다시 팽팽하게 매야 해요. 끊어지면 위험하니 튼튼한 줄을 쓰고요. // But as the car moves, the angle grows and the pull drops, so you must tighten the rope again. Use a strong rope, because a snapping one is dangerous.
: 정리할게요. 벡터를 나누어 방향마다 균형을 맞추면, 작은 힘이 큰 힘을 만드는 까닭이 보여요. // To sum up, split vectors into parts and balance each direction, and you can see how a small force makes a large one.
# 얼어붙은 언덕에 차를 세워도 될까 // Can you park on an icy hill?
k 2
~tab [무엇~What] | [값~Value] ; [기울기~Grade] | 12% ; [마찰 계수 (얼음)~Friction on ice] | 0.10 ; [미끄러질 거리~Distance downhill] | 50 m
S 기울기 12%(100 m 가면 12 m 오름)인 언덕에 차를 세웠어요. 비가 얼어 타이어와 길 사이의 마찰 계수가 0.10으로 떨어졌어요. 정지 마찰과 운동 마찰이 같다고 단순하게 봐요. // A car is parked on a hill with a 12% grade, rising 12 m for every 100 m. Freezing rain drops the coefficient of friction to 0.10. For simplicity, take static and kinetic friction as equal.
? 차가 미끄러질지 판단하고, 미끄러진다면 50 m 아래에서의 속력을 구해 보세요. // Decide whether the car slides. If it does, find its speed 50 m down the hill.
- 비탈과 나란한 방향과 수직인 방향으로 중력을 나눈다 // Split gravity along and perpendicular to the slope
- tan θ와 μ를 견준다 // Compare tan θ with μ
> tan θ = 0.12 → θ = 6.8° :: 기울기 퍼센트가 곧 탄젠트예요. // The percent grade is the tangent.
> 0.12 > 0.10 → 미끄러짐 || 0.12 > 0.10 → it slides :: mg sin θ가 μmg cos θ보다 크다는 것과 같은 말이에요. // This is the same as saying mg sin θ exceeds μmg cos θ.
> a = 9.8 × (0.119 − 0.10 × 0.993) = 0.19 m/s² :: 질량은 두 항에 모두 있어 지워져요. // Mass is in both terms and cancels.
> v = √(2 × 0.19 × 50) ≈ 4.4 m/s :: 시속 16 km쯤이에요. 천천히 움직이기 시작해도 1500 kg이면 막을 수 없어요. // That is about 16 km/h. It starts slowly, but no one can stop 1500 kg.
^ 마찰이 없다면 a = 9.8 × 0.119 = 1.17 m/s²예요. 마찰이 거의 다 막고 조금만 남았으니 0.19는 알맞아요. // Without friction a would be 9.8 × 0.119 = 1.17 m/s². Friction cancels most of it, so 0.19 makes sense.
? 트렁크에 모래 200 kg을 실으면 안 미끄러질까요? // Would 200 kg of sand in the trunk stop it from sliding?
> tan θ와 μ만 견줌 → 그대로 미끄러짐 || only tan θ and μ matter → still slides :: 마찰도 커지지만 끌어내리는 힘도 똑같이 커져요. // Friction grows, but so does the pull downhill, by the same factor.
> 모래를 길에 뿌리면 μ가 커짐 || spread the sand on the road → μ rises :: μ가 0.12를 넘으면 멈춰 있어요. 같은 모래라도 쓰는 곳이 중요해요. // Above 0.12 the car stays. The same sand works if you put it in the right place.
? 시에서 얼음이 자주 어는 길의 기울기를 정하려고 해요. μ = 0.10에서 안전한 기울기는 얼마이고, 왜 그것만으로 부족할까요? // A city is setting the steepest grade for roads that often ice over. What grade is safe at μ = 0.10, and why is that not enough?
> tan θ < 0.10 → 10% 미만 || tan θ < 0.10 → under 10% :: 이때는 멈춰 있는 차가 미끄러지지 않아요. // A parked car will not slide.
> 젖은 얼음 μ = 0.05 → 여유 필요 || wet ice, μ = 0.05 → leave a margin :: 달리던 차가 멈추려면 남는 마찰도 있어야 해요. 그래서 5퍼센트 아래로 하고 모래도 뿌려야 해요. // Moving cars also need spare friction to brake. So keep it under 5 percent and use sand as well.
! 무거운 차는 안 미끄러진다고 하기 → 질량은 지워지고 기울기와 μ만 남아요 // Heavy cars do not slide → Mass cancels, leaving only the slope and μ
* tan θ가 μ보다 크면 미끄러져요. // If tan θ is greater than μ, it slides.
---
: 얼음비가 내린 아침, 언덕에 세워 둔 차들이 스르르 미끄러지는 영상을 본 적 있나요? // Have you seen those videos of parked cars gliding down a hill after freezing rain?
: 비탈 위의 차에는 줄다리기가 벌어져요. 중력의 일부는 아래로 끌고, 마찰은 붙들어요. // On a slope there is a tug of war. Part of gravity pulls the car downhill, and friction holds it.
$ tan θ = 0.12 :: 기울기 12 퍼센트는 탄젠트가 0.12라는 뜻이에요. // A 12 percent grade means the tangent is 0.12.
$ 0.12 > 0.10 :: 얼음의 마찰 계수는 0.1뿐이에요. 탄젠트가 더 크니 중력이 이겨요. // The friction coefficient on ice is only 0.1. The tangent is larger, so gravity wins.
? 그럼 차에 무거운 모래주머니를 실으면 버틸까요? // Would loading the car with heavy sandbags help?
: 아니에요. 무거우면 마찰도 커지지만 끌어내리는 힘도 똑같이 커져요. 질량은 지워져 버려요. // No. A heavier car has more friction, but it is pulled down harder by the same factor. Mass cancels out.
$ a = 0.19 m/s²,  v = 4.4 m/s :: 가속도는 작지만 50미터를 내려가면 시속 16킬로미터가 돼요. // The acceleration is small, but after 50 metres it is moving at 16 kilometres per hour.
: 모래는 차에 싣지 말고 길에 뿌리세요. 마찰 계수가 0.12만 넘으면 차는 그대로 있어요. // Do not load the sand. Spread it on the road. Once the friction coefficient passes 0.12, the car stays put.
: 정리할게요. 비탈에서는 중력을 나누고, 탄젠트와 마찰 계수를 견주면 답이 나와요. // To sum up, on a slope, split gravity into parts, then compare the tangent with the friction coefficient.
# 바닥이 사라져도 떨어지지 않는 방 // The room with no floor
k 3,4,5
~tab [무엇~What] | [값~Value] ; [통의 반지름~Radius of drum] | 3.0 m ; [등과 벽의 마찰 계수~Friction, back and wall] | 0.40 ; [중력 가속도~Gravity, g] | 9.8 m/s²
S 놀이공원의 둥근 통이 빠르게 돌면 사람들이 벽에 붙어요. 그때 바닥이 내려가는데도 아무도 떨어지지 않아요. // At a fair, a round drum spins fast and riders stick to the wall. Then the floor drops away, and no one falls.
? 바닥을 내려도 안전한 가장 느린 속력과, 그때 1분에 몇 바퀴 도는지 구해 보세요. // Find the slowest safe speed for dropping the floor, and the number of turns per minute.
- 가로로는 벽이 미는 힘이 구심력이다 // Horizontally, the wall's push is the centripetal force
- 세로로는 마찰력이 중력을 받쳐야 한다 // Vertically, friction must hold up gravity
> N = mv²/r :: 벽이 안쪽으로 밀어 몸의 방향을 바꿔요. // The wall pushes inward and turns the body.
> μN = mg → μv²/r = g :: 마찰은 벽이 미는 힘에 비례해요. 질량은 지워져요. // Friction is proportional to the wall's push, and mass cancels.
> v = √(3.0 × 9.8 ÷ 0.40) = 8.6 m/s :: 이보다 느리면 마찰이 모자라 미끄러져요. // Any slower and friction is too weak.
> T = 2π × 3.0 ÷ 8.57 = 2.2 s → 27번/분 || T = 2π × 3.0 ÷ 8.57 = 2.2 s → 27 turns/min :: 한 바퀴의 거리를 속력으로 나눠요. // Divide the distance around by the speed.
^ 구심 가속도는 8.57² ÷ 3.0 = 24.5 m/s², 곧 2.5g이고 1/μ = 2.5와 같아요. // The centripetal acceleration is 8.57² ÷ 3.0 = 24.5 m/s², or 2.5g, which equals 1/μ.
? 덩치가 큰 사람은 더 빨리 돌아야 안 떨어질까요? 미끄러운 비옷을 입은 사람은요? // Must the drum spin faster for a large person? What about someone in a slippery raincoat?
> 질량은 지워짐 → 같은 속력 || mass cancels → same speed :: 무거우면 벽이 미는 힘도 그만큼 커요. // A heavier rider is pushed harder by the wall in proportion.
> μ = 0.20 → v = 12 m/s :: 마찰 계수가 절반이면 속력은 √2배여야 해요. 그래서 옷을 살펴요. // Half the friction needs √2 times the speed, so staff check clothing.
? 탄 사람은 “바깥으로 세게 눌렸다”고 해요. 땅에 선 사람은 다르게 설명해요. 두 설명을 견주어 보세요. // A rider says, “I was pressed outward.” Someone on the ground explains it differently. Compare the two.
> 땅에서: 벽이 안쪽으로 밂 || ground: the wall pushes inward :: 몸은 곧게 가려는데 벽이 자꾸 방향을 꺾어요. // The body tends to go straight, and the wall keeps turning it.
> 통 안: 원심력을 더해야 식이 맞음 || in the drum: a fictitious outward force is needed :: 도는 통은 가속하는 기준틀이라, 뉴턴의 법칙을 쓰려면 겉보기 힘을 넣어야 해요. // A spinning drum is an accelerating frame, so a fictitious force must be added to use Newton's laws.
! 원심력이 사람을 벽에 붙인다고 하기 → 땅에서 보면 바깥 힘은 없고, 벽이 안쪽으로 미는 힘이 있어요 // Centrifugal force sticks riders to the wall → Seen from the ground, there is no outward force, only the wall's inward push
* 가로 힘은 방향을 바꾸고, 세로 마찰은 무게를 받쳐요. // The horizontal force turns you, and the vertical friction holds you up.
---
: 통이 빙글빙글 돌다가 바닥이 쑥 내려가요. 그런데 사람들은 벽에 그림처럼 붙어 있어요. 무엇이 붙잡고 있을까요? // The drum spins, and the floor drops away. Yet the riders hang on the wall like pictures. What is holding them?
: 몸은 곧게 날아가려고 해요. 벽이 안쪽으로 밀며 계속 방향을 꺾어 주죠. 이 힘이 구심력이에요. // Your body wants to fly off in a straight line. The wall pushes inward and keeps bending your path. That push is the centripetal force.
$ N = mv²/r :: 빨리 돌수록 벽이 세게 밀어요. 속력의 제곱에 비례하죠. // The faster the spin, the harder the wall pushes, in proportion to the square of the speed.
? 그런데 벽은 옆으로 미는데, 아래로 떨어지지 않게 하는 것은 무엇일까요? // But the wall pushes sideways. What stops you from falling down?
$ μN = mg :: 마찰이에요. 벽이 세게 밀수록 마찰도 커져서, 등을 위로 붙들어 줘요. // Friction. The harder the wall pushes, the stronger the friction that holds your back up.
$ v = 8.6 m/s :: 계산하면 초속 8.6미터, 1분에 27바퀴예요. 이보다 빨라야 바닥을 내릴 수 있어요. // The answer is 8.6 metres per second, or 27 turns a minute. The floor may drop only above that.
: 무거운 사람도 가벼운 사람도 같은 속력이면 돼요. 질량이 지워지니까요. // Heavy or light, the same speed works for everyone, because mass cancels.
: 정리할게요. 원운동 문제는 안쪽 방향과 세로 방향을 따로 세우세요. 안쪽 힘은 방향을 바꾸고, 세로 힘은 비겨요. // To sum up, treat the inward and vertical directions separately. The inward force turns you, and the vertical forces balance.
@sph4u-c
# 번지 점프 줄은 얼마나 뻣뻣해야 할까 // How stiff should a bungee cord be?
k 1,2
~tab [무엇~What] | [값~Value] ; [사람의 질량~Jumper's mass] | 60 kg ; [늘어나지 않은 줄~Unstretched cord] | 20 m ; [다리에서 물까지~Bridge to water] | 50 m ; [남겨 둘 여유~Safety gap] | 5.0 m
S 높이 50 m인 다리에서 번지 점프를 해요. 물에서 5.0 m 위에서 멈추도록 줄을 골라야 해요. 줄은 용수철처럼 늘어나고, 공기 저항은 무시해요. g = 9.8 m/s²예요. // People bungee jump from a 50 m bridge. The cord must stop them 5.0 m above the water. Treat the cord as a spring, ignore air resistance and use g = 9.8 m/s².
? 줄의 용수철 상수를 구하고, 가장 낮은 곳에서 몸이 받는 힘을 구해 보세요. // Find the spring constant, and the force from the cord at the lowest point.
- 맨 위와 맨 아래에서는 속력이 0이다 // The speed is 0 at both the top and the bottom
- 줄어든 중력 위치 에너지가 모두 탄성 에너지가 된다 // All the lost gravitational energy becomes elastic energy
> 떨어진 거리 45 m, 늘어난 길이 45 − 20 = 25 m || fall 45 m, stretch 45 − 20 = 25 m :: 처음 20 m는 줄이 느슨해 자유 낙하예요. // For the first 20 m the cord is slack and the jumper is in free fall.
> 60 × 9.8 × 45 = 26 500 J :: 움직인 거리 전체에서 중력이 일을 해요. // Gravity does work over the whole fall.
> 26 500 = ½ × k × 25² → k = 85 N/m :: 가장 아래에서 운동 에너지는 0이니 두 에너지만 같다고 놓아요. // Kinetic energy is 0 at the bottom, so set the two energies equal.
> F = 85 × 25 ≈ 2100 N :: 몸무게 588 N의 3.6배로 위로 당겨요. 그래서 다시 튀어 올라요. // It pulls up with 3.6 times the 588 N weight, which is why the jumper bounces back.
^ 가속도는 (2120 − 588) ÷ 60 ≈ 26 m/s²로 약 2.6g예요. 훈련하지 않은 사람도 잠깐은 견딜 수 있어요. // The acceleration is (2120 − 588) ÷ 60 ≈ 26 m/s², about 2.6g, bearable for a moment.
? 같은 줄로 90 kg인 사람이 뛰면 물에 닿을까요? // Would a 90 kg person hit the water with the same cord?
> 90 × 9.8 × (20 + x) = ½ × 85 × x² → x ≈ 34 m :: 이차방정식을 풀어요. 늘어난 길이는 양수인 해예요. // Solve the quadratic and keep the positive root.
> 20 + 34 = 54 m > 50 m → 물에 닿음 || 20 + 34 = 54 m > 50 m → hits the water :: 그래서 뛰기 전에 몸무게를 재고 줄을 바꿔요. // That is why jumpers are weighed and matched to a cord.
? 가장 빠른 곳은 줄이 팽팽해지기 시작하는 20 m 지점일까요? // Is the jumper fastest at 20 m, where the cord starts to stretch?
> 588 = 85x → x = 6.9 m, 곧 26.9 m 지점 || 588 = 85x → x = 6.9 m, at 26.9 m :: 줄의 힘이 몸무게보다 작은 동안은 계속 빨라져요. // The jumper keeps speeding up as long as the cord pulls less than the weight.
> 알짜힘 = 0일 때 가장 빠름 || fastest when net force = 0 :: 그 뒤로는 줄이 더 세게 당겨 느려져요. // After that the cord pulls harder and slows the fall.
! 떨어진 거리로 늘어난 길이까지 45 m를 쓰기 → 줄은 20 m까지 느슨하니 늘어난 길이는 25 m예요 // Use 45 m as the stretch too → The cord is slack for 20 m, so the stretch is 25 m
* 처음과 끝의 에너지만 견주면 가운데의 복잡한 힘을 몰라도 돼요. // Compare energy at start and end, and you can skip the complicated forces between.
---
: 다리 위에서 뛰어내리기 전, 직원이 꼭 몸무게를 재요. 부끄러운 질문이 아니라 목숨이 걸린 물리예요. // Before you jump off the bridge, the staff always weigh you. It is not rude. It is physics that saves your life.
: 떨어지는 동안 힘은 계속 바뀌어요. 하지만 에너지로 보면 맨 위와 맨 아래만 견주면 돼요. 두 곳 모두 멈춰 있으니까요. // The forces keep changing during the fall. But with energy, we need only the top and the bottom, since you are at rest in both.
$ 60 × 9.8 × 45 = 26 500 J :: 45미터를 떨어지며 줄어든 위치 에너지예요. // This is the gravitational energy lost in falling 45 metres.
? 이 에너지는 모두 어디로 갔을까요? // Where did all that energy go?
$ ½ × k × 25² = 26 500 J :: 늘어난 줄에 담겼어요. 줄이 20미터까지는 느슨했으니 늘어난 것은 25미터예요. // Into the stretched cord. It was slack for the first 20 metres, so the stretch is 25 metres.
$ k = 85 N/m :: 풀면 케이는 85예요. 1미터 늘어날 때마다 85뉴턴씩 더 세게 당기는 줄이 필요해요. // Solve it and k is 85. We need a cord that pulls 85 newtons harder for every metre of stretch.
: 90킬로그램인 사람이 같은 줄로 뛰면 54미터까지 내려가 물에 닿아요. 그래서 몸무게마다 줄을 바꿔요. // A 90 kilogram jumper on the same cord would go down 54 metres, into the water. So each weight gets its own cord.
: 정리할게요. 멈춘 곳 두 군데를 골라 에너지를 견주세요. 늘어난 길이와 떨어진 거리는 다르다는 것도 잊지 마세요. // To sum up, pick two places where the motion stops and compare the energy. And remember that the stretch is not the same as the fall.
# 스키드 마크로 속력을 알아내기 // Reading speed from skid marks
k 1,4,5
~tab [차~Car] | [질량~Mass] | [처음 방향~Direction before] ; A | 1500 kg | [동쪽~east] ; B | 1200 kg | [북쪽~north] ; [붙은 뒤~after sticking] | 2700 kg | [동쪽에서 북쪽으로 37°, 12.0 m 미끄러짐~37° north of east, slid 12.0 m]
S 교차로에서 두 차가 부딪혀 한 덩어리로 미끄러지다 멈췄어요. 마찰 계수는 0.70, 제한 속력은 50 km/h예요. 두 운전자는 모두 지켰다고 말해요. // Two cars collided at an intersection, locked together and slid to a stop. The coefficient of friction is 0.70 and the limit 50 km/h. Both drivers claim they obeyed it.
? 부딪히기 전 두 차의 속력을 구해 보세요. // Find the speed of each car before the collision.
- 미끄러진 거리에서 충돌 직후의 속력을 구한다 // Get the speed just after the crash from the skid
- 동쪽과 북쪽으로 나누어 운동량 보존을 쓴다 // Use momentum conservation separately for east and north
> ½v² = μgd → v = √(2 × 0.70 × 9.8 × 12.0) = 12.8 m/s :: 마찰이 한 일이 운동 에너지를 모두 없앴어요. 질량은 지워져요. // Friction's work removed all the kinetic energy, and mass cancels.
> 동쪽: 2700 × 12.8 × cos 37° = 27 700 → ÷ 1500 = 18 m/s || east: 2700 × 12.8 × cos 37° = 27 700 → ÷ 1500 = 18 m/s :: 처음에 동쪽 운동량을 가진 것은 A뿐이에요. // Only A had momentum to the east.
> 북쪽: 2700 × 12.8 × sin 37° = 20 800 → ÷ 1200 = 17 m/s || north: 2700 × 12.8 × sin 37° = 20 800 → ÷ 1200 = 17 m/s :: 북쪽은 B뿐이에요. // Only B had momentum to the north.
> 66 km/h, 62 km/h → 둘 다 과속 || 66 km/h, 62 km/h → both speeding :: 3.6을 곱해 km/h로 바꿔요. // Multiply by 3.6 for km/h.
^ tan 37° = 0.75이고 20 800 ÷ 27 700 = 0.75로 방향이 맞아요. // tan 37° = 0.75, and 20 800 ÷ 27 700 = 0.75, so the direction agrees.
? 충돌에서 잃은 운동 에너지는 몇 퍼센트이고 어디로 갔을까요? // What percent of the kinetic energy was lost in the collision, and where did it go?
> 전: ½ × 1500 × 18.4² + ½ × 1200 × 17.4² = 436 kJ || before: ½ × 1500 × 18.4² + ½ × 1200 × 17.4² = 436 kJ :: 에너지는 방향이 없으니 그냥 더해요. // Energy has no direction, so simply add.
> 후: ½ × 2700 × 12.8² = 222 kJ → 49% 잃음 || after: ½ × 2700 × 12.8² = 222 kJ → 49% lost :: 차체를 찌그러뜨리고 열과 소리가 되었어요. 완전 비탄성 충돌이에요. // It crushed metal and became heat and sound. This is a perfectly inelastic collision.
? 비가 와서 실제 마찰 계수가 0.50이었다면 결론이 달라질까요? // If it was raining and the friction was really 0.50, would the conclusion change?
> v = √(2 × 0.50 × 9.8 × 12.0) = 10.8 m/s :: 마찰이 작으면 느린 차도 12 m를 미끄러져요. // With less friction, a slower car also slides 12 m.
> 56 km/h, 53 km/h :: 그래도 조금 넘지만 오차를 생각하면 확실하지 않아요. 그래서 현장에서 마찰 계수를 꼭 재요. // Both are still slightly over, but with uncertainty it is no longer clear. That is why investigators measure friction at the scene.
! 처음 운동 에너지가 미끄러진 에너지와 같다고 놓기 → 충돌에서 에너지를 잃으니, 충돌에는 운동량 보존을 써요 // Set the initial kinetic energy equal to the skid energy → Energy is lost in the crash, so use momentum for the collision
* 충돌은 운동량으로, 미끄러짐은 에너지로 풀어요. // Use momentum for the collision and energy for the slide.
---
: 사고가 난 뒤에는 모두 천천히 달렸다고 말해요. 하지만 길에 남은 타이어 자국은 거짓말을 하지 않아요. // After a crash, everyone says they were driving slowly. But the marks on the road do not lie.
: 조사관은 시간을 거꾸로 돌려요. 멈춘 곳에서 충돌 직후로, 다시 충돌 직전으로요. // Investigators run time backward, from where the cars stopped to just after the crash, and then to just before it.
$ v = √(2 × 0.70 × 9.8 × 12.0) = 12.8 m/s :: 먼저 미끄러진 12미터예요. 마찰이 한 일로 충돌 직후의 속력을 구하면 초속 12.8미터예요. // First, the 12 metre slide. From the work done by friction, the speed just after the crash was 12.8 metres per second.
? 그럼 처음 속력도 에너지로 구할 수 있을까요? // Can we use energy for the original speeds too?
: 안 돼요. 충돌하면서 차가 찌그러져 에너지를 많이 잃었거든요. 하지만 운동량은 그대로 남아요. // No. Crushing the cars used up a lot of energy. But momentum survives the crash.
$ 동: 27 700 ÷ 1500 = 18 m/s || east: 27 700 ÷ 1500 = 18 m/s :: 운동량을 동쪽과 북쪽으로 나눠요. 동쪽 몫은 모두 에이 차가 가져온 것이니 질량으로 나누면 속력이 나와요. // Split the momentum into east and north. All of the east part came from car A, so divide by its mass to get its speed.
$ 66 km/h,  62 km/h :: 비 차도 같은 방법으로 구하면, 두 차 모두 50을 넘었어요. // Do the same for car B, and both were over 50.
: 정리할게요. 충돌은 운동량으로, 미끄러짐은 에너지로 푸세요. 두 도구를 알맞은 곳에 쓰는 것이 열쇠예요. // To sum up, use momentum for the crash and energy for the slide. The key is choosing the right tool for each part.
# 무게가 없는 곳에서 몸무게 재기 // Weighing yourself where nothing has weight
k 2
~gr [시간 (s)~time (s)] ; [위치 (cm)~position (cm)] ; [빈 의자~empty chair]= ~0,10 0.35,0 0.7,-10 1.05,0 1.4,10 1.75,0 2.1,-10 2.45,0 2.8,10 | [사람이 앉음~with astronaut]= ~0,10 0.625,0 1.25,-10 1.875,0 2.5,10 3.125,0 3.75,-10
S 우주 정거장에서는 저울에 올라가도 0이에요. 그래서 우주인은 용수철에 달린 의자에 앉아 흔들리는 시간을 재요. 용수철 상수는 600 N/m예요. // On a space station, a scale reads 0. So astronauts sit in a chair attached to a spring and time the swings. The spring constant is 600 N/m.
? 그래프에서 두 주기를 읽고 우주인의 질량을 구해 보세요. // Read the two periods from the graph and find the astronaut's mass.
- T = 2π√(m/k)를 m에 대해 바꾼다 // Rearrange T = 2π√(m/k) for m
- 의자만의 질량을 빼 준다 // Subtract the mass of the chair alone
> m = kT²/(4π²) :: 양쪽을 제곱하고 k를 곱했어요. // Square both sides and multiply by k.
> 의자: 600 × 1.40² ÷ 39.5 = 29.8 kg || chair: 600 × 1.40² ÷ 39.5 = 29.8 kg :: 한 번 갔다가 처음 자리로 돌아오는 시간이 1.40 s예요. // One full swing and back takes 1.40 s.
> 함께: 600 × 2.50² ÷ 39.5 = 95.0 kg || together: 600 × 2.50² ÷ 39.5 = 95.0 kg :: 질량이 크면 관성이 커서 천천히 흔들려요. // More mass has more inertia and swings more slowly.
> 95.0 − 29.8 = 65 kg :: 의자를 빼면 우주인의 질량이에요. // Taking away the chair leaves the astronaut.
^ 주기의 비 2.50 ÷ 1.40 = 1.79의 제곱은 3.19이고, 95.0 ÷ 29.8 = 3.19로 같아요. // The ratio of periods, 2.50 ÷ 1.40 = 1.79, squared is 3.19, which equals 95.0 ÷ 29.8.
? 더 세게 당겨 진폭을 두 배로 하면 결과가 달라질까요? // Would a stronger pull, doubling the amplitude, change the result?
> 주기에는 진폭이 없음 → 그대로 || period has no amplitude in it → no change :: 멀리 가지만 그만큼 더 빨리 움직여요. // It travels farther but moves faster to match.
> 최대 속력은 두 배 || top speed doubles :: 10 cm일 때 2π × 0.10 ÷ 2.50 = 0.25 m/s이고 20 cm면 0.50 m/s예요. // At 10 cm it is 2π × 0.10 ÷ 2.50 = 0.25 m/s, and at 20 cm it is 0.50 m/s.
? 팔다리를 흔들면 왜 값이 틀릴까요? 정확하게 재는 방법을 제안해 보세요. // Why does waving arms and legs spoil the reading? Suggest how to measure accurately.
> 몸이 한 덩어리로 움직이지 않음 || the body no longer moves as one :: 식은 모든 질량이 함께 움직인다고 가정했어요. 물컹한 배도 문제예요. // The formula assumes all the mass moves together. Even a soft belly matters.
> 몸을 묶고 10번 흔들린 시간 ÷ 10 || strap in, time 10 swings ÷ 10 :: 시계를 누르는 오차가 10분의 1로 줄어요. // The error from pressing the timer is cut to a tenth.
! 우주에서는 질량이 0이라고 하기 → 저울을 누르지 않을 뿐, 질량과 관성은 그대로예요 // Mass is zero in space → You do not press on a scale, but mass and inertia are unchanged
* 흔들리는 주기는 질량과 용수철이 정하고, 진폭과 중력은 상관없어요. // Mass and spring set the period. Amplitude and gravity do not matter.
---
: 우주에서 살이 빠졌는지 알고 싶은데 저울은 0만 가리켜요. 어떻게 하면 좋을까요? // You are in space and want to know if you have lost weight, but the scale says zero. What can you do?
: 무게는 느껴지지 않아도 질량은 사라지지 않아요. 무거운 것은 여전히 흔들기 어렵죠. 그 성질을 이용해요. // You may not feel weight, but your mass has not gone. Heavy things are still hard to shake, and we can use that.
$ T = 2π√(m/k) :: 용수철에 매단 물체가 한 번 왔다 갔다 하는 시간이에요. 질량이 클수록 느려요. // This is the time for one full swing on a spring. The larger the mass, the slower it is.
$ 1.40 s → 29.8 kg :: 빈 의자는 1.4초. 식을 뒤집으면 의자의 질량이 나와요. // The empty chair takes 1.4 seconds. Turn the formula around and you get its mass.
$ 2.50 s → 95.0 kg :: 사람이 앉으면 2.5초로 느려져요. 둘을 합친 질량이 95예요. // With an astronaut, it slows to 2.5 seconds. Together they are 95 kilograms.
? 더 세게 당겨서 크게 흔들면 시간이 길어질까요? // If you pull harder and swing wider, does it take longer?
: 아니에요. 더 멀리 가지만 더 빨리 움직여서 시간은 똑같아요. 단진동의 멋진 성질이에요. // No. It goes farther but also faster, so the time is the same. That is the beauty of simple harmonic motion.
: 그래서 우주인은 65킬로그램이에요. 의자의 질량을 빼는 것을 잊지 마세요. // So the astronaut is 65 kilograms. Do not forget to subtract the chair.
: 정리할게요. 저울은 무게를, 흔들림은 질량을 재요. 그래서 우주에서도 통해요. // To sum up, a scale measures weight, but a swing measures mass. That is why it works even in space.
`);
window.APL.push(String.raw`
@sph4u-d
# 소행성에서 힘껏 뛰면 날아가 버릴까 // Could you jump off an asteroid?
k 1
~tab [무엇~What] | [값~Value] ; [소행성의 반지름~Radius of asteroid] | 10 km ; [소행성의 질량~Mass of asteroid] | 1.1×10¹⁶ kg ; [발을 떼는 속력~Speed at takeoff] | 3.0 m/s
S 탐사대가 지름 20 km인 소행성에 내렸어요. 한 대원이 “힘껏 뛰면 우주로 날아가 못 돌아올 것 같다”며 걱정해요. 땅에서처럼 3.0 m/s로 뛸 수 있다고 봐요. // A crew lands on an asteroid 20 km across. One member worries, “If I jump hard, I will fly into space and never return.” Assume a person can leave the ground at 3.0 m/s, as on Earth.
? 뛰어올라 소행성을 벗어날 수 있는지, 아니라면 얼마나 높이 오르는지 구해 보세요. // Find whether the jump can escape the asteroid, and if not, how high it goes.
- 표면의 중력장 세기를 구한다 // Find the field strength at the surface
- 탈출 속력과 뛰는 속력을 견준다 // Compare the escape speed with the jumping speed
> g = GM/r² = 6.67×10⁻¹¹ × 1.1×10¹⁶ ÷ (1.0×10⁴)² = 0.0073 m/s² :: 지구의 1300분의 1쯤이에요. // About 1/1300 of Earth's.
> v = √(2GM/r) = √147 = 12 m/s :: 운동 에너지가 우물의 깊이 GMm/r과 같을 때 겨우 벗어나요. // You just escape when kinetic energy equals the depth of the well, GMm/r.
> 3.0 < 12 → 못 벗어남 || 3.0 < 12 → no escape :: 걱정과 달리 돌아와요. // Despite the worry, you come back.
> 1/r − 1/R = 4.5 ÷ 7.34×10⁵ → R = 10.65 km → 약 650 m || 1/r − 1/R = 4.5 ÷ 7.34×10⁵ → R = 10.65 km → about 650 m :: 높이 오르니 mgh 대신 우물 식을 써요. // The jump is so high that we use the well formula, not mgh.
^ g가 그대로라고 보면 9.0 ÷ (2 × 0.0073) = 613 m예요. 위로 갈수록 중력이 약하니 650 m가 조금 더 큰 것이 맞아요. // With constant g, the height is 9.0 ÷ (2 × 0.0073) = 613 m. Gravity weakens with height, so slightly more, 650 m, makes sense.
? 땅에 다시 닿기까지 대략 얼마나 걸릴까요? // Roughly how long until landing?
> t ≈ 2v/g = 6.0 ÷ 0.0073 = 820 s :: 위로 3.0, 아래로 3.0이니 속도가 6.0 m/s만큼 바뀌는 시간이에요. // Velocity changes by 6.0 m/s, from 3.0 up to 3.0 down.
> 약 14분 || about 14 min :: 실제로는 위에서 중력이 조금 약해 더 걸려요. 그동안 일을 못 하니 줄로 몸을 묶어요. // It takes a little longer, as gravity is weaker higher up. The crew cannot work meanwhile, so they use tethers.
? 이 대원이 공을 옆으로 던져 소행성을 돌게 하려면 얼마나 빨라야 할까요? // How fast must a ball be thrown sideways to orbit just above the surface?
> v = √(GM/r) = √73.4 = 8.6 m/s :: 중력이 바로 구심력이 되는 속력이에요. // At this speed, gravity is exactly the centripetal force.
> 8.6과 12 m/s 사이면 길쭉한 궤도 || between 8.6 and 12 m/s → stretched orbit :: 세게 던지면 12 m/s를 넘어 영영 떠나요. 던진 공이 뒤통수로 돌아올 수도 있어요. // Throw faster than 12 m/s and it is gone for good. A ball in orbit could hit you from behind.
! 중력이 약하면 조금만 뛰어도 벗어난다고 하기 → 벗어나려면 속력이 √(2GM/r)을 넘어야 해요 // In weak gravity any jump escapes → To escape, speed must exceed √(2GM/r)
* 탈출 속력은 질량과 반지름으로 정해져요. 뛰는 사람의 질량은 상관없어요. // Escape speed depends on the mass and radius of the body, not on the jumper.
---
: 지름 20킬로미터짜리 작은 소행성에 섰어요. 힘껏 뛰면 우주로 날아가 버릴까요? // You are standing on a tiny asteroid, 20 kilometres across. If you jump hard, will you drift off into space?
: 먼저 이곳의 중력을 재 봐요. 질량을 거리의 제곱으로 나눠요. // First, let us find the gravity here. Divide the mass by the distance squared.
$ g = GM/r² = 0.0073 m/s² :: 지구의 1300분의 1이에요. 깃털처럼 가볍게 느껴지겠죠. // It is one part in 1300 of what we have on Earth. You would feel light as a feather.
? 이렇게 약한데도 돌아올 수 있을까요? // With gravity this weak, will you come back?
$ v = √(2GM/r) = 12 m/s :: 벗어나는 데 필요한 속력은 초속 12미터예요. 사람이 뛰는 속력은 3미터쯤이니 어림없어요. // To escape you need 12 metres per second. You jump at only about 3, so there is no chance.
: 하지만 650미터 높이까지 올라가요! 높은 건물보다 더 높죠. 내려오는 데는 14분쯤 걸려요. // But you would rise 650 metres! That is higher than most skyscrapers, and the round trip takes about 14 minutes.
$ v = √(GM/r) = 8.6 m/s :: 공을 옆으로 초속 8.6미터로 던지면 소행성을 한 바퀴 돌아요. 내 뒤통수를 조심하세요! // Throw a ball sideways at 8.6 metres per second and it circles the asteroid. Watch the back of your head!
: 정리할게요. 벗어날 수 있는지는 운동 에너지와 중력 우물의 깊이를 견주면 알아요. // To sum up, compare kinetic energy with the depth of the gravity well, and you know whether something can escape.
# 잉크 방울은 어떻게 글자를 그릴까 // How do ink drops draw letters?
k 2,3
~tab [무엇~What] | [값~Value] ; [방울의 질량~Mass of drop] | 1.2×10⁻¹⁰ kg ; [방울의 전하~Charge on drop] | −1.5×10⁻¹³ C ; [방울의 속력~Speed of drop] | 16 m/s ; [판의 길이, 간격~Plate length, gap] | 16 mm, 4.0 mm ; [전압~Voltage] | 3200 V ; [판 끝에서 병까지~Plates to bottle] | 20 mm
S 음료수 병에 찍힌 유통 기한은 대전된 잉크 방울로 그려요. 방울이 두 판 사이를 지나는 동안 전기장이 휘어 원하는 자리에 떨어뜨려요. // The best-before date on a bottle is drawn with charged ink drops. An electric field between two plates bends each drop to the right spot.
? 방울이 병에 닿을 때 곧은 길에서 얼마나 벗어나는지 구해 보세요. // Find how far from the straight path each drop lands on the bottle.
- 판 사이에서는 포물선, 지난 뒤에는 직선이다 // The path is a parabola between the plates and straight afterward
- 두 구간의 벗어난 거리를 더한다 // Add the deflection of both parts
> E = V/d = 3200 ÷ 0.0040 = 8.0×10⁵ V/m :: 나란한 판 사이의 전기장은 고르게 퍼져 있어요. // The field between parallel plates is uniform.
> a = qE/m = 1.2×10⁻⁷ ÷ 1.2×10⁻¹⁰ = 1.0×10³ m/s² :: g의 100배라서 중력은 1%쯤이고 무시해도 돼요. // This is 100 times g, so gravity adds only about 1% and can be ignored.
> t = 0.016 ÷ 16 = 1.0 ms → y₁ = ½at² = 0.50 mm :: 앞으로 가는 속력은 그대로라 시간은 거리 ÷ 속력이에요. // Forward speed is unchanged, so time is distance over speed.
> v = at = 1.0 m/s, t = 1.25 ms → y₂ = 1.25 mm → 합 1.75 mm || v = at = 1.0 m/s, t = 1.25 ms → y₂ = 1.25 mm → total 1.75 mm :: 판을 지나면 힘이 없어 곧게 가요. // After the plates there is no force, so it goes straight.
^ 0.50 mm는 판 간격의 절반인 2.0 mm보다 작아 판에 부딪히지 않아요. // 0.50 mm is less than half the gap, 2.0 mm, so the drop does not hit a plate.
? 글자의 높이를 두 배로 하려면 무엇을 바꾸면 될까요? 두 가지를 말해 보세요. // Name two ways to double the height of the letters.
> V → 6400 V :: 벗어난 거리는 V에 비례해요. 방울은 1.0 mm까지 휘니 판에 닿지 않아요. // Deflection is proportional to V. The drop bends 1.0 mm between the plates, so it does not touch them.
> q → 두 배 || q → double :: 실제 기계는 전압을 그대로 두고 방울마다 전하를 다르게 줘요. 1초에 수만 방울을 저마다 다른 곳으로 보내요. // Real machines keep V fixed and charge each drop differently, sending tens of thousands of drops a second to different spots.
? 병이 빨리 지나가게 하려고 방울의 속력을 두 배로 올렸어요. 글자는 어떻게 될까요? // To speed up the line, the drops are fired twice as fast. What happens to the letters?
> y₁ → ¼, y₂ → ½ × ½ = ¼ :: 판 사이의 시간이 반이면 옆 속도도 반이고, 날아가는 시간도 반이에요. // Half the time in the field gives half the sideways speed, and the flight time is halved too.
> 높이가 ¼로 줄어듦 || letters shrink to ¼ :: 같은 높이를 지키려면 전하나 전압을 네 배로 해야 해요. // To keep the height, use four times the charge or voltage.
! 병에 닿을 때까지 포물선으로 휜다고 하기 → 판을 벗어나면 힘이 없어 직선으로 가요 // It keeps curving until it hits the bottle → Outside the plates there is no force, so it goes straight
* 고른 전기장 속의 전하는 던진 공처럼 움직여요. // A charge in a uniform field moves like a thrown ball.
---
: 음료수 병에 찍힌 날짜를 자세히 보면 작은 점으로 되어 있어요. 이 점을 전기로 그려요. // Look closely at the date on a drink bottle. It is made of tiny dots, and those dots are placed using electricity.
: 기계가 잉크 방울에 전하를 주고, 두 금속판 사이로 쏘아요. 그러면 전기장이 방울을 옆으로 밀죠. // The machine charges each ink drop and fires it between two metal plates. The electric field pushes it sideways.
$ E = V/d = 8.0×10⁵ V/m :: 전압을 판 사이의 간격으로 나누면 전기장이에요. // Divide the voltage by the gap to get the field.
$ a = qE/m = 1000 m/s² :: 가속도는 중력의 100배나 돼요. 그래서 중력은 잊어도 좋아요. // The acceleration is 100 times that of gravity, so we can forget about gravity.
? 판 사이에서 방울의 길은 어떤 모양일까요? // What shape is the path between the plates?
: 옆으로 던진 공과 똑같은 포물선이에요. 앞으로는 일정하게, 옆으로는 점점 빠르게 가니까요. // A parabola, just like a thrown ball. It moves steadily forward and faster and faster sideways.
$ 0.50 + 1.25 = 1.75 mm :: 판 안에서 0.5, 판을 나와 곧게 가며 1.25. 합하면 1.75밀리미터 벗어나요. // It shifts 0.5 inside the plates, then 1.25 more in a straight line. In total, 1.75 millimetres.
: 방울마다 전하를 다르게 주면 떨어지는 높이도 달라져요. 그렇게 숫자가 그려져요. // Give each drop a different charge and it lands at a different height. That is how the numbers are drawn.
: 정리할게요. 전기장 속은 포물선, 밖은 직선. 두 구간을 나누어 푸세요. // To sum up, inside the field it is a parabola, and outside it is a line. Solve the two parts separately.
# 원자의 무게로 도핑을 잡아내기 // Catching cheaters by weighing atoms
k 4,2
~tab [무엇~What] | ¹²C⁺ | ¹³C⁺ ; [질량 (kg)~Mass (kg)] | 1.99×10⁻²⁶ | 2.16×10⁻²⁶ ; [전하 (C)~Charge (C)] | 1.60×10⁻¹⁹ | 1.60×10⁻¹⁹ ; [자기장 (T)~Field (T)] | 0.100 | 0.100
S 몸이 만든 호르몬과 약으로 만든 호르몬은 ¹³C의 비율이 조금 달라요. 그래서 반도핑 실험실은 탄소를 이온으로 만들어 자기장에서 나눠요. 먼저 속도 선택기로 1.00×10⁵ m/s인 이온만 골라요. // Natural and drug-made hormones contain slightly different amounts of ¹³C. Anti-doping labs turn the carbon into ions and separate them in a magnetic field. First, a velocity selector lets through only ions at 1.00×10⁵ m/s.
? 두 이온이 반원을 돌아 검출기에 닿을 때, 닿는 자리가 얼마나 떨어져 있을까요? // After a half circle, how far apart do the two ions hit the detector?
- 자기력이 구심력이다 // The magnetic force is the centripetal force
- 반원을 돌면 출발점에서 지름만큼 떨어진다 // After half a circle, the ion is one diameter away
> qvB = mv²/r → r = mv/(qB) :: 자기력은 늘 속도에 수직이라 방향만 바꿔요. // The magnetic force is always perpendicular to the velocity, so it only turns the ion.
> ¹²C: 1.99×10⁻²¹ ÷ 1.60×10⁻²⁰ = 0.124 m :: 전하와 속력이 같으니 질량만 반지름을 바꿔요. // Charge and speed are the same, so only mass changes the radius.
> ¹³C: 2.16×10⁻²¹ ÷ 1.60×10⁻²⁰ = 0.135 m :: 무거우면 덜 휘어 큰 원을 그려요. // Heavier ions bend less and make a larger circle.
> 2 × (0.1350 − 0.1244) = 0.021 m :: 약 2.1 cm예요. 원자 하나의 질량 차이가 손가락 너비로 바뀌었어요. // About 2.1 cm. The mass difference of single atoms becomes a finger's width.
^ 반지름의 비 0.1350 ÷ 0.1244 = 1.085는 질량의 비 2.16 ÷ 1.99 = 1.085와 같아요. // The ratio of radii, 0.1350 ÷ 0.1244 = 1.085, equals the ratio of masses, 2.16 ÷ 1.99 = 1.085.
? 속도 선택기에도 0.100 T를 써요. 1.00×10⁵ m/s인 이온만 곧게 가게 하려면 전기장은 얼마여야 할까요? // The selector also uses 0.100 T. What electric field lets only ions at 1.00×10⁵ m/s go straight?
> qE = qvB → E = vB = 1.00×10⁴ N/C :: 전기력과 자기력이 반대로 비겨요. // The electric and magnetic forces are opposite and balance.
> 빠르면 자기력 쪽으로, 느리면 전기력 쪽으로 || faster → magnetic side, slower → electric side :: 자기력만 속력에 따라 바뀌니 다른 이온은 벽에 부딪혀요. 전하와 질량은 상관없어요. // Only the magnetic force depends on speed, so other ions hit the wall. Charge and mass do not matter.
? 전자를 두 개 잃은 ¹²C²⁺가 섞여 들어왔어요. 어디에 닿고, 문제가 될까요? // Some ¹²C²⁺, which lost two electrons, gets in. Where does it land, and is that a problem?
> r = 0.124 ÷ 2 = 0.062 m :: 전하가 두 배면 힘도 두 배라 반지름은 반이에요. // Twice the charge means twice the force and half the radius.
> 자리가 뚜렷이 달라 괜찮음 || far from the others → fine :: 하지만 ¹²C¹H⁺처럼 질량이 13에 가까운 것은 겹쳐요. 그래서 수소를 미리 없애요. // But ¹²C¹H⁺ has a mass near 13 and overlaps. So the lab removes hydrogen first.
! 자기장이 이온을 더 빠르게 한다고 하기 → 자기력은 속도에 수직이라 일을 하지 않아요. 방향만 바꿔요 // The magnetic field speeds up the ions → The force is perpendicular to velocity, so it does no work and only turns them
* 같은 속력과 전하라면 반지름이 곧 질량을 알려 줘요. // At equal speed and charge, the radius tells you the mass.
---
: 운동선수의 몸에서 나온 호르몬이 진짜인지 약인지, 분자 모양은 똑같아요. 그런데 원자의 무게가 말해 줘요. // Is the hormone in an athlete natural or from a drug? The molecules look identical, but the weight of the atoms gives it away.
: 탄소에는 12와 조금 무거운 13이 있어요. 약은 식물로 만들어 13의 비율이 달라요. // Carbon comes as 12 and a slightly heavier 13. Drugs are made from plants with a different share of 13.
$ r = mv/(qB) :: 이온을 자기장에 넣으면 원을 그려요. 무거울수록 원이 커요. // Send ions into a magnetic field and they move in circles. The heavier the ion, the larger the circle.
$ 0.124 m,  0.135 m :: 탄소 12는 12.4센티미터, 탄소 13은 13.5센티미터예요. // Carbon 12 makes a radius of 12.4 centimetres, and carbon 13 makes 13.5.
? 반원을 돌고 나면 두 자리는 얼마나 떨어질까요? // After half a circle, how far apart do they land?
$ 2.1 cm :: 지름의 차이니까 2.1센티미터예요. 원자의 무게 차이를 자로 잴 수 있게 된 거예요! // It is the difference in diameters, 2.1 centimetres. We can now measure the difference between atoms with a ruler!
: 그런데 속력이 다르면 원도 달라져요. 그래서 전기장과 자기장이 비기는 문을 먼저 지나게 해서 속력을 맞춰요. // But speed changes the circle too. So the ions first pass a gate where electric and magnetic forces balance, which picks one speed.
: 정리할게요. 자기력은 빠르게 하지 않고 방향만 바꿔요. 그래서 원의 크기가 질량을 알려 줘요. // To sum up, the magnetic force does not speed ions up. It only turns them, so the size of the circle reveals the mass.
@sph4u-e
# 레이저로 머리카락 굵기 재기 // Measuring a hair with a laser
k 1,2
~tab [무엇~What] | [값~Value] ; [레이저의 파장~Laser wavelength] | 650 nm ; [머리카락에서 벽까지~Hair to wall] | 3.00 m ; [가운데 밝은 띠의 너비~Width of central band] | 5.2 cm
S 머리카락은 자로 재기에는 너무 가늘어요. 레이저 앞에 한 올을 세우면 벽에 밝고 어두운 띠가 옆으로 퍼져 나타나요. 가는 줄은 같은 너비의 틈처럼 빛을 회절시켜요. // A hair is too thin for a ruler. But hold one in front of a laser, and bright and dark bands spread across the wall. A thin line diffracts light just like a slit of the same width.
? 머리카락의 굵기를 구해 보세요. // Find the thickness of the hair.
- 가운데 띠는 양쪽 첫 어두운 줄 사이이다 // The central band runs between the first dark lines on each side
- 첫 어두운 줄은 w sin θ = λ인 곳이다 // The first dark line is where w sin θ = λ
> y = 5.2 ÷ 2 = 2.6 cm :: 한쪽 어두운 줄까지의 거리는 띠의 반이에요. // The distance to one dark line is half the band.
> sin θ ≈ 0.026 ÷ 3.00 = 0.00867 :: 각이 아주 작아 sin θ와 tan θ가 거의 같아요. // The angle is tiny, so sin θ and tan θ are nearly equal.
> w = 6.50×10⁻⁷ ÷ 0.00867 = 7.5×10⁻⁵ m :: 0.075 mm, 곧 75 μm예요. // That is 0.075 mm, or 75 μm.
^ 사람의 머리카락은 보통 50~100 μm이니 알맞은 값이에요. // Human hair is usually 50 to 100 μm, so this makes sense.
? 친구의 머리카락에서는 띠가 더 넓게 퍼졌어요. 더 굵을까요, 가늘까요? // A friend's hair spreads the bands wider. Is it thicker or thinner?
> w = λL/y → y가 크면 w가 작음 || w = λL/y → larger y, smaller w :: 띠의 너비와 굵기는 반비례해요. // Band width and thickness are inversely related.
> 7.8 cm → 50 μm :: 더 가늘어요. 좁은 것을 지날수록 빛은 더 넓게 퍼져요. // It is thinner. The narrower the object, the more light spreads.
? 띠의 가장자리가 흐려 5.2 cm를 ±0.2 cm로만 읽을 수 있어요. 더 정확하게 재려면 어떻게 할까요? // The edges are fuzzy, so 5.2 cm is known only to ±0.2 cm. How can you do better?
> 0.2 ÷ 5.2 = 4% → 75 ± 3 μm :: 굵기의 오차도 같은 비율이에요. // The thickness has the same percent uncertainty.
> 벽을 6 m로, 또는 먼 어두운 줄까지 재기 || wall at 6 m, or measure out to a farther dark line :: 무늬가 커지면 ±0.2 cm의 몫이 작아져요. 눈에 레이저가 들어가지 않게 조심하고요. // A larger pattern makes ±0.2 cm a smaller share. Never let the beam reach anyone's eyes.
! 가운데 띠의 너비 5.2 cm를 그대로 y로 쓰기 → 가운데에서 첫 어두운 줄까지니 반인 2.6 cm예요 // Use the full 5.2 cm as y → y runs from the centre to the first dark line, so it is 2.6 cm
* 가늘수록 무늬는 넓게 퍼져요. // The thinner the object, the wider the pattern.
---
: 머리카락 한 올은 얼마나 굵을까요? 자는 소용없지만, 레이저 하나면 잴 수 있어요. // How thick is a single hair? A ruler is no use, but a laser pointer will do.
: 머리카락에 레이저를 비추면 벽에 그림자가 아니라, 옆으로 길게 늘어선 띠가 나타나요. // Shine a laser at a hair, and instead of a shadow you see a row of bands stretched across the wall.
? 왜 그림자 대신 띠가 생길까요? // Why do we see bands and not a shadow?
: 빛이 파동이라서 가장자리에서 퍼지고, 서로 만나 세지거나 지워지기 때문이에요. // Light is a wave. It spreads at the edges, and the parts meet to strengthen or cancel each other.
$ w sin θ = λ :: 첫 어두운 줄이 생기는 자리예요. 여기에 굵기가 숨어 있어요. // This is where the first dark line falls, and the thickness hides in it.
$ y = 5.2 ÷ 2 = 2.6 cm :: 가운데 띠의 너비는 5.2센티미터. 반으로 나누어 써야 해요. // The central band is 5.2 centimetres wide. Remember to use half of it.
$ w = 7.5×10⁻⁵ m = 75 μm :: 풀면 75마이크로미터, 0.075밀리미터예요. // The answer is 75 micrometres, or 0.075 millimetres.
: 재미있는 것은, 머리카락이 가늘수록 무늬가 더 넓어진다는 거예요. 작은 것을 크게 보여 주는 셈이죠. // The fun part is that a thinner hair makes a wider pattern. Nature magnifies small things for us.
: 정리할게요. 회절은 빛의 방해꾼이 아니라 아주 작은 것을 재는 자예요. // To sum up, diffraction is not just a nuisance. It is a ruler for very small things.
# 안경에 반사가 안 보이게 하는 막 // The coating that hides reflections
k 4,2
~tab [층~Layer] | [굴절률~Index n] ; [공기~air] | 1.00 ; [코팅 (MgF₂)~coating (MgF₂)] | 1.38 ; [유리~glass] | 1.60
S 안경알에 얇은 막을 입히면 반사가 거의 사라져요. 눈이 가장 잘 보는 550 nm 빛이 지워지도록 두께를 정하려고 해요. // A thin coating on glasses almost removes reflections. We want to choose the thickness that cancels 550 nm light, which our eyes see best.
? 가장 얇은 코팅의 두께를 구해 보세요. // Find the thinnest coating that works.
- 두 면에서 반사할 때 위상이 뒤집히는지 본다 // Check for phase flips at both surfaces
- 두 빛이 반 파장 어긋나도록 경로 차를 정한다 // Choose a path difference of half a wavelength
> 1.00 < 1.38 < 1.60 → 두 번 다 뒤집힘 || 1.00 < 1.38 < 1.60 → both flip :: 느린 물질을 만나 반사하면 뒤집혀요. 둘 다 뒤집히니 서로 비겨 없는 것과 같아요. // Light flips when it reflects from a slower material. Both flip, so the flips cancel out.
> λ₂ = 550 ÷ 1.38 = 399 nm :: 막 안에서는 빛이 느려져 파장이 짧아져요. // Inside the film light is slower, so its wavelength is shorter.
> 2t = λ₂/2 → t = λ₂/4 = 99.6 nm :: 막을 갔다 오는 길 2t가 반 파장이면 마루와 골이 만나 지워져요. // If the round trip 2t is half a wavelength, crests meet troughs and cancel.
^ 머리카락 굵기 75 μm의 750분의 1쯤이에요. 막은 이렇게 얇아야 간섭이 뚜렷해요. // It is about 1/750 of a 75 μm hair. Interference is clear only in films this thin.
? 코팅한 안경은 비스듬히 보면 보랏빛으로 보여요. 왜 그럴까요? // Coated glasses look purplish from an angle. Why?
> 550 nm(초록)만 완전히 지워짐 || only 550 nm (green) fully cancels :: 두께는 한 파장에만 꼭 맞아요. // The thickness is exactly right for one wavelength only.
> 빨강 + 파랑이 조금 남음 → 보라 || some red + blue remain → purple :: 스펙트럼의 양 끝은 덜 지워져 섞여 보여요. // The two ends of the spectrum cancel less and mix.
? 지워진 빛의 에너지는 어디로 갔을까요? 태양 전지에 이 막을 입히면 좋은 까닭과 이어 보세요. // Where does the energy of the cancelled light go? Link this to why solar cells are coated.
> 반사가 줄면 통과가 늘어남 || less reflected → more transmitted :: 에너지는 사라지지 않고 유리 안으로 더 들어가요. // Energy is not destroyed. More of it goes into the glass.
> 규소 표면의 반사 30% → 몇 % || reflection from silicon 30% → a few % :: 같은 햇빛으로 전기를 더 만들어요. // The cell makes more electricity from the same sunlight.
! 두께를 공기 속 파장의 4분의 1인 138 nm로 하기 → 막 안의 파장 399 nm의 4분의 1이에요 // Use a quarter of the wavelength in air, 138 nm → Use a quarter of the 399 nm wavelength inside the film
* 반사 방지 막은 빛을 막지 않고, 반사한 두 빛을 서로 지우게 해요. // An anti-reflection film does not block light. It makes two reflections cancel.
---
: 사진을 찍으면 안경에 창문이 하얗게 비치죠? 그런데 어떤 안경은 알이 없는 것처럼 보여요. // In photos, glasses often show a white reflection of the window. But some glasses look as if they have no lenses.
: 비밀은 100나노미터짜리 얇은 막이에요. 막의 윗면과 아랫면에서 빛이 저마다 반사돼요. // The secret is a film 100 nanometres thick. Light reflects from both its top and its bottom.
? 빛에 빛을 더했는데 어두워질 수 있을까요? // Can adding light to light make darkness?
: 네! 한쪽의 마루와 다른 쪽의 골이 만나면 서로 지워요. 그러려면 반 파장만큼 어긋나야 해요. // Yes! When the crest of one meets the trough of the other, they cancel. They must be half a wavelength apart.
$ λ₂ = 550 ÷ 1.38 = 399 nm :: 막 안에서는 빛이 느려져서 파장이 짧아져요. 이 값을 써야 해요. // Inside the film light slows down and its wavelength shrinks. This is the value to use.
$ t = 399 ÷ 4 = 99.6 nm :: 빛은 막을 갔다가 돌아오니, 두께는 파장의 4분의 1이면 돼요. // Light goes in and comes back, so the thickness is only a quarter of the wavelength.
: 초록은 지워지지만 빨강과 파랑은 조금 남아요. 그래서 코팅한 안경은 보랏빛이 살짝 돌아요. // Green cancels, but a little red and blue remain. That is why coated glasses have a slight purple tint.
: 정리할게요. 뒤집히는지를 먼저 보고, 막 안의 파장을 쓰고, 왕복 거리를 생각하세요. // To sum up, check the flips first, use the wavelength inside the film, and remember the round trip.
# 막을수록 밝아지는 이상한 필터 // The odd filter that lets more light through
k 3
~tab [필터~Filters] | [첫째~1st] | [가운데~middle] | [마지막~last] ; [실험 1~test 1] | 0° | [없음~none] | 90° ; [실험 2~test 2] | 0° | 45° | 90°
S 편광 필터 두 장을 직각으로 겹치면 빛이 지나가지 못해요. 그런데 그 사이에 한 장을 더 끼웠더니 빛이 다시 보였어요! 처음 빛은 편광되지 않은 빛이고 세기는 I₀예요. // Two polarizing filters at right angles block all light. But slide a third filter between them, and light appears again! The light starts unpolarized, with intensity I₀.
? 두 실험에서 마지막에 나오는 빛의 세기를 구하고, 까닭을 설명해 보세요. // Find the final intensity in each test, and explain what happens.
- 첫째 필터는 편광되지 않은 빛을 반으로 줄인다 // The first filter halves unpolarized light
- 그다음부터는 필터 사이의 각으로 말뤼스 법칙을 쓴다 // After that, use Malus's law with the angle between neighbours
> 첫째 뒤: ½I₀ || after 1st: ½I₀ :: 온갖 방향의 빛 가운데 평균 절반이 통과해요. // On average, half of the mixed directions gets through.
> 실험 1: ½I₀ × cos² 90° = 0 || test 1: ½I₀ × cos² 90° = 0 :: 직각이면 통과할 성분이 없어요. // At right angles there is no component to pass.
> 실험 2, 가운데: ½I₀ × cos² 45° = ¼I₀ || test 2, middle: ½I₀ × cos² 45° = ¼I₀ :: 45° 성분만 남고, 이제 빛은 45°로 편광돼요. // Only the 45° component remains, and the light is now polarized at 45°.
> 마지막: ¼I₀ × cos² 45° = ⅛I₀ || last: ¼I₀ × cos² 45° = ⅛I₀ :: 마지막 필터와는 90°가 아니라 45° 차이예요. // It now differs from the last filter by 45°, not 90°.
^ 필터를 지날 때마다 세기는 줄기만 했어요: ½, ¼, ⅛. 빛이 새로 생긴 것은 아니에요. // The intensity only fell at each filter: ½, ¼, ⅛. No light was created.
? 가운데 필터를 맨 앞이나 맨 뒤에 놓아도 빛이 나올까요? // Would light appear if the extra filter went first or last instead?
> 0°와 90°가 바로 이웃 → 0 || 0° and 90° are neighbours → 0 :: 둘이 이웃하면 거기서 모두 막혀요. // Wherever those two are neighbours, everything is blocked.
> 순서가 중요함 || order matters :: 필터는 거르기만 하는 체가 아니라, 빛의 방향을 새로 정해요. // A filter is not just a sieve. It sets a new direction for the light.
? 액정 화면은 직각인 두 필터 사이에 액정을 넣어요. 이 실험으로 화면이 밝고 어두워지는 원리를 설명해 보세요. // An LCD has liquid crystal between two crossed filters. Use this test to explain how it turns bright and dark.
> 액정이 편광을 90° 돌림 → 통과, 밝음 || crystal turns polarization 90° → passes, bright :: 가운데 필터처럼 방향을 바꾸지만, 거르지 않고 돌려 빛을 덜 잃어요. // Like the middle filter it changes the direction, but by turning rather than filtering, so less light is lost.
> 전압을 걺 → 안 돌림 → 어두움 || voltage on → no turning → dark :: 점마다 전압을 달리해 그림을 만들어요. // A different voltage at each pixel makes the picture.
! 필터를 더하면 언제나 더 어두워진다고 하기 → 가운데 필터가 편광 방향을 바꾸어 마지막 필터를 지날 성분을 만들어요 // More filters always mean less light → The middle filter changes the polarization, giving a component the last filter can pass
* 편광 필터는 통과한 빛의 방향을 자기 방향으로 새로 정해요. // A polarizer gives the light that passes its own direction.
---
: 마술 하나 보여 줄게요. 필터 두 장을 직각으로 겹치면 깜깜해요. 그 사이에 필터를 한 장 더 넣으면 밝아져요! // Here is a magic trick. Cross two filters and it goes dark. Slip one more filter between them, and light comes back!
? 더 막았는데 왜 더 밝아질까요? // We blocked it more, so why is it brighter?
: 비밀은 필터가 빛을 거르기만 하지 않는다는 거예요. 통과한 빛은 필터의 방향으로 새로 줄을 서요. // The secret is that a filter does more than block. The light that passes is lined up in the direction of the filter.
$ ½I₀ :: 첫째 필터를 지나면 반이 남아요. // After the first filter, half is left.
$ ½I₀ × cos² 45° = ¼I₀ :: 가운데 필터는 45도 기울었으니 다시 반이 남고, 빛은 이제 45도로 떨려요. // The middle filter is tilted 45 degrees. Half of that passes, and now the light vibrates at 45 degrees.
$ ¼I₀ × cos² 45° = ⅛I₀ :: 그래서 마지막 필터와도 45도 차이예요. 또 반이 남아, 처음의 8분의 1이 나와요. // So it is also 45 degrees from the last filter. Half passes again, and one eighth comes out.
: 가운데 필터를 맨 앞이나 맨 뒤로 옮기면 다시 깜깜해져요. 순서가 중요하죠. // Move the extra filter to the front or back and it goes dark again. The order matters.
: 휴대폰 화면도 직각인 두 필터 사이에서 빛을 돌려 밝기를 바꿔요. // Many phone screens work this way, turning light between two crossed filters to control the brightness.
: 정리할게요. 필터를 하나씩 차례로 따라가며, 이웃한 두 필터 사이의 각을 쓰세요. // To sum up, follow the light one filter at a time, using the angle between neighbours.
@sph4u-f
# 위성 시계를 일부러 늦추는 까닭 // Why satellite clocks are set slow on purpose
k 1,5
~tab [무엇~What] | [값~Value] ; [위성의 속력~Satellite speed] | 3.87×10³ m/s ; [하루~One day] | 86 400 s ; [약한 중력 때문에 빨라짐~Gain from weaker gravity] | [하루 45.7 μs~45.7 μs a day] ; [빛의 속력~Speed of light] | 3.00×10⁸ m/s
S 휴대폰의 지도는 GPS 위성이 보낸 시각으로 거리를 재요. 그런데 위성의 시계는 땅의 시계와 다르게 가요. 빠른 움직임은 시계를 늦추고, 약한 중력은 빠르게 해요. // Phone maps find distance from the time signals of GPS satellites. But satellite clocks do not agree with clocks on the ground. Fast motion slows them, and weaker gravity speeds them up.
? 위성 시계가 하루에 얼마나 어긋나는지 구하고, 고치지 않으면 거리의 오차가 얼마일지 구해 보세요. // Find how far the satellite clock drifts in a day, and the distance error if no one corrects it.
- 속력이 느리니 γ − 1 ≈ v²/(2c²)로 어림한다 // At this low speed use γ − 1 ≈ v²/(2c²)
- 두 효과를 부호를 살려 더한다 // Add the two effects with their signs
> v²/(2c²) = 1.50×10⁷ ÷ 1.80×10¹⁷ = 8.3×10⁻¹¹ :: 계산기에 γ를 바로 넣으면 1로 나와서 어림식을 써요. // A calculator would just show γ as 1, so we use the approximation.
> 8.3×10⁻¹¹ × 86 400 = 7.2×10⁻⁶ s → −7.2 μs :: 움직이는 시계는 느리게 가요. // A moving clock runs slow.
> 45.7 − 7.2 = +38.5 μs :: 중력의 효과가 더 커서 위성 시계가 앞서가요. // The gravity effect wins, so the satellite clock runs ahead.
> 3.00×10⁸ × 38.5×10⁻⁶ = 1.16×10⁴ m :: 하루에 약 12 km예요! 빛은 1 μs에 300 m를 가니까요. // About 12 km a day! Light covers 300 m in each microsecond.
^ 1 μs가 300 m니까 38.5 × 300 = 11 550 m로 맞아요. // At 300 m per μs, 38.5 × 300 = 11 550 m, which agrees.
? 기술자들은 쏘아 올리기 전에 위성의 시계를 어떻게 맞췄을까요? // How did engineers set the clocks before launch?
> 하루 38.5 μs 느리게 가게 만듦 || built to run 38.5 μs a day slow :: 궤도에 오르면 그만큼 빨라져 땅의 시계와 맞아요. // Once in orbit they speed up by that much and match the ground.
> 10.23 MHz × (1 − 4.46×10⁻¹⁰) :: 38.5 μs를 하루로 나눈 비율만큼 진동수를 낮췄어요. // The frequency was lowered by the fraction 38.5 μs is of a day.
? “상대성 이론은 빛에 가까운 속력에서만 쓸모 있다”는 말에 답해 보세요. // Respond to the claim, “Relativity matters only near the speed of light.”
> 효과는 100억분의 1만큼 작음 || the effect is about 1 in 10¹⁰ :: 사람은 느낄 수 없어요. // No person could notice it.
> 그러나 시계와 c가 있으면 km가 됨 || but with clocks and c, it becomes km :: 얼마나 정밀해야 하는지가 상대성 이론이 필요한지를 정해요. // Whether you need relativity depends on how precise you must be.
! 두 효과가 모두 시계를 늦춘다고 하기 → 움직임은 늦추고, 약한 중력은 빠르게 해요. 부호가 달라요 // Both effects slow the clock → Motion slows it, weaker gravity speeds it up, so the signs differ
* 작은 시간 차이도 빛의 속력을 곱하면 커져요. // Tiny time differences grow large when multiplied by the speed of light.
---
: 지금 휴대폰 지도가 여러분의 위치를 몇 미터까지 맞히는 것은 아인슈타인 덕분이에요. // Your phone can place you on a map to within a few metres, and that is partly thanks to Einstein.
: GPS 위성은 초속 4킬로미터 가까이로 날며 시각을 보내요. 휴대폰은 신호가 늦게 온 만큼 거리를 계산해요. // GPS satellites fly at almost 4 kilometres per second and send out the time. Your phone turns the delay into distance.
$ −7.2 μs :: 빠르게 움직이는 시계는 느리게 가요. 하루에 7.2마이크로초만큼요. // Moving clocks run slow. The loss is 7.2 microseconds a day.
? 그럼 위성의 시계는 땅보다 느릴까요? // So is the satellite clock slower than one on the ground?
$ 45.7 − 7.2 = +38.5 μs :: 뜻밖에도 빨라요! 높은 곳은 중력이 약해 시계가 더 빨리 가고, 그 효과가 더 크거든요. // Surprisingly, it is faster! Gravity is weaker up there, which speeds clocks up, and that effect is larger.
$ 300 m/μs × 38.5 = 12 km :: 겨우 38.5마이크로초지만, 빛의 속력을 곱하면 하루에 12킬로미터씩 틀려요. // It is only 38.5 microseconds, but multiply by the speed of light and the map is off by 12 kilometres a day.
: 그래서 기술자들은 시계를 일부러 조금 느리게 만들어 쏘아 올렸어요. // So engineers built the clocks to run slightly slow before launch.
: 정리할게요. 두 가지 효과의 방향을 따로 살피고, 부호를 붙여 더하세요. // To sum up, work out the direction of each effect, then add them with their signs.
# 몸속에서 만난 물질과 반물질 // Matter meets antimatter inside the body
k 2,5
~flow ☢️ [양전자가 나옴~positron emitted] > 💥 [전자와 만나 사라짐~meets an electron] > 💡 [감마선 두 줄기~two gamma rays] > 📍 [시간 차이로 자리 찾기~time gap gives the place]
S PET 검사에서는 양전자를 내는 약을 넣어 암세포를 찾아요. 양전자가 전자를 만나면 둘 다 사라지고 감마선 두 개가 반대로 날아가요. 전자와 양전자의 질량은 저마다 9.11×10^-31 kg예요. // A PET scan uses a tracer that gives off positrons to find cancer. When a positron meets an electron, both vanish and two gamma rays fly off in opposite directions. Each particle has a mass of 9.11×10^-31 kg.
? 감마선 하나의 에너지와 파장을 구해 보세요. 입자는 거의 멈춰 있었다고 봐요. // Find the energy and wavelength of each gamma ray. Assume the particles were almost at rest.
- 사라진 질량을 에너지로 바꾼다 // Convert the lost mass to energy
- 두 광자가 똑같이 나눈다 // Split it equally between two photons
> E = 2mc² = 2 × 9.11×10⁻³¹ × 9.00×10¹⁶ = 1.64×10⁻¹³ J :: 두 입자가 모두 사라져 에너지가 돼요. // Both particles vanish and become energy.
> 하나에 8.20×10⁻¹⁴ J = 0.512 MeV || each 8.20×10⁻¹⁴ J = 0.512 MeV :: 운동량이 0이었으니 둘은 같은 크기로 반대로 가야 해요. // Momentum was zero, so the two must be equal and opposite.
> λ = hc/E = 1.99×10⁻²⁵ ÷ 8.20×10⁻¹⁴ = 2.4×10⁻¹² m :: 원자보다 훨씬 짧은 감마선이라 몸을 뚫고 나와요. // It is a gamma ray far shorter than an atom, so it passes out of the body.
^ 전자의 정지 에너지는 0.511 MeV로 알려져 있어요. 반올림을 생각하면 맞아요. // The electron's rest energy is known to be 0.511 MeV, which agrees within rounding.
? 두 검출기의 가운데에서 벗어난 곳에서 사라지면 감마선이 닿는 시각이 달라요. 0.40 ns 차이라면 가운데에서 얼마나 떨어진 곳일까요? // If they vanish off-centre between two detectors, the rays arrive at different times. For a gap of 0.40 ns, how far from the centre was it?
> 한쪽은 x만큼 길고 다른 쪽은 x만큼 짧음 → 차이 2x || one path +x, the other −x → difference 2x :: 두 길의 차이는 벗어난 거리의 두 배예요. // The paths differ by twice the offset.
> x = 3.00×10⁸ × 0.40×10⁻⁹ ÷ 2 = 0.060 m :: 6 cm쯤이에요. 시간을 재는 것이 곧 자리를 찾는 거예요. // About 6 cm. Timing the rays means finding the place.
? 환자가 물었어요. “반물질을 몸에 넣으면 폭발하지 않나요?” 숫자로 안심시켜 보세요. 1초에 4.0×10^8개가 사라진다고 봐요. // A patient asks, “Won't antimatter make me explode?” Reassure them with numbers. Assume 4.0×10^8 positrons vanish each second.
> 4.0×10⁸ × 1.64×10⁻¹³ = 6.6×10⁻⁵ W :: 작은 전구의 1만분의 1도 안 돼요. // Less than one ten-thousandth of a small light bulb.
> 반감기 110분 → 하루면 거의 없어짐 || half-life 110 min → almost gone in a day :: 다만 방사선은 조금 받으니, 얻는 정보가 더 클 때만 검사해요. // There is still a small radiation dose, so the scan is done only when the benefit is larger.
! 광자 하나에 1.64×10^-13 J을 모두 주기 → 운동량이 보존되려면 광자가 둘이어야 하고, 에너지도 반씩이에요 // Give all 1.64×10^-13 J to one photon → Conserving momentum needs two photons, each with half
* 질량이 사라지면 mc²만큼의 에너지가 나와요. // When mass disappears, energy mc² comes out.
---
: 병원에서 매일 반물질을 쓴다는 것을 아나요? 공상 과학이 아니라 PET 검사예요. // Did you know hospitals use antimatter every day? It is not science fiction. It is the PET scan.
: 약에서 나온 양전자는 전자의 쌍둥이예요. 질량은 같고 전하만 반대죠. // The tracer gives off positrons. A positron is the twin of an electron, with the same mass but the opposite charge.
? 둘이 만나면 어떻게 될까요? // What happens when the two meet?
$ E = 2mc² = 1.64×10⁻¹³ J :: 둘 다 감쪽같이 사라지고, 질량이 모두 에너지가 돼요. // Both vanish completely, and all of their mass becomes energy.
$ 0.51 MeV + 0.51 MeV :: 에너지는 감마선 두 줄기로 나뉘어 정반대로 날아가요. 그래야 운동량이 0으로 남거든요. // The energy splits into two gamma rays flying in exactly opposite directions. That keeps the momentum at zero.
$ x = 6 cm :: 두 감마선이 닿은 시간의 차이를 재면, 어디에서 사라졌는지 알 수 있어요. // Measure the difference in arrival times, and you know where they vanished.
: 무섭게 들리지만 나오는 힘은 꼬마전구보다도 훨씬 작아요. // It may sound scary, but the power released is far less than that of a tiny light bulb.
: 정리할게요. 질량은 에너지가 될 수 있어요. 그리고 그때도 운동량과 에너지는 지켜져요. // To sum up, mass can turn into energy, and even then, momentum and energy are conserved.
# 바이러스 사진은 왜 흑백일까 // Why are virus photos black and white?
k 4,3
~tab [무엇~What] | [크기~Size] ; [세포~cell] | 20 μm ; [초록빛의 파장~green light, wavelength] | 550 nm ; [바이러스~virus] | 100 nm ; [바이러스의 돌기~spike on a virus] | 10 nm
S 가장 좋은 광학 현미경도 바이러스의 돌기를 볼 수 없어요. 파장보다 훨씬 작은 것은 회절로 흐려지거든요. 그래서 전자를 써요. 전자를 5.0 kV로 가속한다고 해 봐요. // Even the best light microscope cannot show the spikes on a virus, because diffraction blurs things much smaller than the wavelength. So we use electrons. Suppose they are accelerated through 5.0 kV.
? 이 전자의 물질파 파장을 구하고, 돌기를 볼 수 있을지 판단해 보세요. // Find the matter wavelength of these electrons, and judge whether the spikes can be seen.
- 전압에서 운동 에너지와 운동량을 구한다 // Get kinetic energy and momentum from the voltage
- 드브로이의 식 λ = h/p를 쓴다 // Use de Broglie's λ = h/p
> E = qV = 1.60×10⁻¹⁹ × 5000 = 8.0×10⁻¹⁶ J :: 전기장이 한 일이 운동 에너지가 돼요. // The work done by the field becomes kinetic energy.
> p = √(2mE) = √(2 × 9.11×10⁻³¹ × 8.0×10⁻¹⁶) = 3.8×10⁻²³ kg·m/s :: E = p²/(2m)을 바꾼 것이에요. // This rearranges E = p²/(2m).
> λ = 6.63×10⁻³⁴ ÷ 3.8×10⁻²³ = 1.74×10⁻¹¹ m :: 0.017 nm예요. // That is 0.017 nm.
> 0.017 nm ≪ 10 nm → 보임 || 0.017 nm ≪ 10 nm → visible :: 초록빛 파장의 3만분의 1이라 회절이 거의 문제되지 않아요. // It is about 1/30 000 of green light, so diffraction hardly matters.
^ 전자의 속력은 p/m = 4.2×10⁷ m/s로 c의 14%예요. γ가 1.01이라 고전 식을 써도 1%쯤만 틀려요. // The electron speed is p/m = 4.2×10⁷ m/s, 14% of c. With γ = 1.01, classical formulas are off by only about 1%.
? 그런데 왜 색이 없을까요? 알록달록한 바이러스 그림은 무엇일까요? // So why is there no colour? What are the colourful virus pictures?
> 색 = 가시광선의 파장 || colour = wavelength of visible light :: 전자로 그린 사진에는 전자가 많고 적음만 있어요. // An electron image records only how many electrons arrive.
> 색은 나중에 칠함 || colour is added later :: 알아보기 쉽게 하려는 것이니 설명에 밝혀야 해요. // It helps us see parts, and captions should say so.
? 같은 파장의 광자(X선)를 쓰면 안 될까요? 광자의 에너지를 구해 견주어 보세요. // Why not use photons of the same wavelength? Find their energy and compare.
> E = hc/λ = 1.99×10⁻²⁵ ÷ 1.74×10⁻¹¹ = 1.1×10⁻¹⁴ J ≈ 72 keV :: 전자의 5 keV보다 14배쯤 커요. // About 14 times the 5 keV of the electrons.
> X선은 모으는 렌즈를 만들기 어려움 || X-rays are hard to focus :: 전자는 전하가 있어 자기장으로 모을 수 있어요. // Electrons carry charge, so magnetic fields can act as lenses.
! 전자에 λ = hc/E를 쓰기 → 그 식은 광자에만 써요. 전자는 λ = h/p이고 p = √(2mE)예요 // Use λ = hc/E for electrons → That is only for photons. For electrons use λ = h/p with p = √(2mE)
* 빠른 전자일수록 파장이 짧아 더 작은 것을 볼 수 있어요. // Faster electrons have shorter wavelengths and show smaller things.
---
: 뉴스에 나오는 빨갛고 파란 바이러스 사진, 사실은 색을 칠한 거예요. 진짜 사진은 흑백이죠. 왜 그럴까요? // Those red and blue virus pictures in the news were coloured in. The real images are black and white. Why?
: 빛으로는 바이러스를 볼 수 없어요. 빛의 파장이 바이러스보다 다섯 배나 크거든요. // We cannot see a virus clearly with light, because the wavelength of light is five times larger than the virus.
? 더 짧은 파장이 필요한데, 어디에서 구할까요? // We need a shorter wavelength. Where can we get it?
$ λ = h/p :: 드브로이는 모든 물질이 파동이기도 하다고 했어요. 전자도 파장을 가지죠. // De Broglie said that all matter also behaves as a wave. Electrons have a wavelength too.
$ λ = 1.7×10⁻¹¹ m :: 5000볼트로 가속한 전자의 파장은 빛의 3만분의 1이에요. 바이러스의 돌기까지 보여요. // Accelerated through 5000 volts, an electron has a wavelength 30 thousand times shorter than light. Even the spikes show up.
: 하지만 색은 눈에 보이는 빛의 파장이에요. 전자로 찍으면 색이 없으니 흑백이 돼요. // But colour is the wavelength of visible light. An image made with electrons has none, so it is black and white.
: 조심하세요. 빛의 파장을 구하는 식을 전자에 쓰면 틀려요. 전자는 운동량부터 구해야 해요. // Be careful. The photon formula does not work for electrons. Find the momentum first.
: 정리할게요. 더 작은 것을 보려면 더 짧은 파장이 필요하고, 빠른 전자가 그 파장을 줘요. // To sum up, to see smaller things we need shorter wavelengths, and fast electrons provide them.
`);
