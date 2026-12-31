/* Grade 12 물리 (SPH4U) 심화 카드(DEP)와 중간·기말 심화 문제(DXQ). 형식은 js/apply.js 맨 위에. 실험 숫자는 문제를 위해 만든 값 */
(window.DEP = window.DEP || []).push(String.raw`
@sph4u-b
# 미끄러지지도 끌려가지도 않게 // Neither slipping nor being pulled up
k 1,2
~flow 📦 [비탈 위 10 kg (30°)~10 kg on a 30° ramp] > 🪢 [줄과 도르래~rope over a pulley] > 🧱 [매달린 추 m~hanging mass m]
S 이삿짐센터가 비탈 위의 상자를 줄로 추에 매달아 두려고 해요. 정지 마찰 계수는 0.25예요. g = 9.8 m/s²이에요. // Movers want to hold a box on a ramp by tying it to a hanging mass. The coefficient of static friction is 0.25. Use g = 9.8 m/s².
? 상자가 움직이지 않는 추의 질량은 몇 kg에서 몇 kg 사이일까요? // Between what values must the hanging mass be for the box to stay at rest?
- 무게를 비탈에 나란한 쪽과 수직인 쪽으로 나눈다 // Split the weight along and perpendicular to the ramp
- 마찰의 방향이 바뀌는 두 경우를 따로 본다 // Treat two cases, since friction can point either way
> 나란한 쪽: 98 sin 30° = 49.0 N, 수직인 쪽: 98 cos 30° = 84.9 N || along: 98 sin 30° = 49.0 N, perpendicular: 98 cos 30° = 84.9 N :: 비탈을 축으로 잡으면 나눌 힘이 무게 하나뿐이에요. // With axes along the ramp, only the weight needs splitting.
> 최대 마찰: 0.25 × 84.9 = 21.2 N || maximum friction: 0.25 × 84.9 = 21.2 N :: 이 값까지는 필요한 만큼만 커져요. // Friction grows only as needed, up to this limit.
> 가벼운 끝: 49.0 − 21.2 = 27.8 N → 2.8 kg || lightest: 49.0 − 21.2 = 27.8 N → 2.8 kg :: 상자가 내려가려 하니 마찰이 위로 도와줘요. // The box tends to slide down, so friction helps by pointing up the ramp.
> 무거운 끝: 49.0 + 21.2 = 70.2 N → 7.2 kg || heaviest: 49.0 + 21.2 = 70.2 N → 7.2 kg :: 끌려 올라가려 하니 마찰이 아래로 버텨요. // The box tends to be pulled up, so friction points down the ramp.
^ 한가운데인 5.0 kg에서는 49 N으로 마찰 없이도 균형이에요. 2.8과 7.2의 평균이 5.0이라 맞아요. // At the midpoint, 5.0 kg gives 49 N and needs no friction. The average of 2.8 and 7.2 is 5.0, which agrees.
? 추가 4.0 kg이면 마찰은 어느 쪽으로 몇 N일까요? // With a 4.0 kg mass, what are the size and direction of friction?
> 49.0 − 39.2 = 9.8 N, 비탈 위쪽 || 49.0 − 39.2 = 9.8 N, up the ramp :: 최대값 21.2 N을 그대로 쓰면 안 돼요. // Do not use the maximum, 21.2 N.
> 필요한 9.8 N < 최대 21.2 N → 멈춰 있음 || needed 9.8 N < maximum 21.2 N → at rest :: 필요한 마찰이 한계보다 작은지 꼭 확인해요. // Always check that the friction needed is below the limit.
? 추 없이 상자가 스스로 멈춰 있을 수 있는 가장 큰 각도는 얼마일까요? // Without the mass, what is the steepest angle at which the box stays at rest?
> mg sin θ = μ mg cos θ → tan θ = 0.25 → 14° :: 질량이 지워지니 상자의 무게와 관계없어요. // The mass cancels, so the weight of the box does not matter.
> 30°는 14°보다 가파름 → 추가 꼭 필요 || 30° is steeper than 14° → the mass is needed :: 그래서 2.8 kg보다 가벼우면 미끄러져요. // That is why anything lighter than 2.8 kg lets it slip.
! 정지 마찰을 늘 μN으로 쓰기 → 움직이기 직전에만 μN이고, 평소에는 균형에 필요한 만큼이에요 // Static friction always equals μN → Only when just about to move. Otherwise it is whatever balance requires
* 정지 마찰은 방향도 크기도 상황에 맞춰 바뀌어요. // Static friction adjusts both its direction and its size.
---
: 비탈 위의 상자를 추에 묶어 둬요. 추가 너무 가벼우면 미끄러지고, 너무 무거우면 끌려 올라가요. // A box on a ramp is tied to a hanging mass. If the mass is too light, the box slides down. If it is too heavy, the box is pulled up.
? 그 사이는 어디부터 어디까지일까요? // So what is the safe range?
$ 98 sin 30° = 49.0 N :: 무게 가운데 비탈을 따라 내려가려는 몫은 사십구 뉴턴이에요. // The part of the weight along the ramp is 49 newtons.
$ 0.25 × 84.9 = 21.2 N :: 마찰은 이십일 뉴턴까지 어느 쪽으로든 도와줄 수 있어요. // Friction can help in either direction, by up to 21 newtons.
: 가벼운 추일 때는 마찰이 위로, 무거운 추일 때는 아래로 향해요. 마찰은 늘 움직이려는 쪽의 반대예요. // With a light mass, friction points up. With a heavy one, it points down. It always opposes the motion that is about to happen.
$ 2.8 kg ~ 7.2 kg :: 그래서 이 점 팔에서 칠 점 이 킬로그램 사이면 언제나 안전해요. // So any mass from 2.8 to 7.2 kilograms is safe.
: 정리할게요. 정지 마찰은 정해진 값이 아니에요. 움직이기 직전의 두 끝을 따로 풀어 보세요. // To sum up, static friction is not a fixed value. Solve for the two ends, just before the box moves each way.
# 회전 그네는 왜 똑같이 벌어질까 // Why do all the swings tilt the same?
k 3,5,4
~tab [값~Quantity] | [자료~Data] ; [지붕 가운데에서 매단 곳까지~Centre of roof to chain] | 4.0 m ; [사슬의 길이~Chain length] | 6.0 m ; [사슬이 벌어진 각도~Chain angle from vertical] | 35° ; [탄 사람과 의자~Rider and seat] | 50 kg
S 놀이공원의 회전 그네가 일정한 빠르기로 돌 때 사슬이 35° 벌어졌어요. g = 9.8 m/s²이에요. // A swing ride at a park turns at a steady rate, and its chains tilt at 35°. Use g = 9.8 m/s².
? 사람의 속력, 주기, 사슬의 장력을 구해 보세요. // Find the rider's speed, the period and the tension in the chain.
- 원의 반지름부터 구한다 // Find the radius of the circle first
- 세로는 균형, 가로는 구심력으로 식을 세운다 // Balance vertically, and use centripetal force horizontally
> r = 4.0 + 6.0 sin 35° = 7.44 m :: 사슬이 벌어진 만큼 원이 커져요. // The tilt of the chain makes the circle larger.
> T cos 35° = 490 N → T = 598 N :: 위아래로는 가속하지 않으니 장력의 세로 성분이 무게와 같아요. // There is no vertical acceleration, so the vertical part of the tension equals the weight.
> T sin 35° = 343 N = mv² ÷ r → v = 7.1 m/s :: 가로 성분이 바로 구심력이에요. 따로 있는 힘이 아니에요. // The horizontal part is the centripetal force. It is not an extra force.
> 주기 = 2π × 7.44 ÷ 7.1 = 6.6 s || period = 2π × 7.44 ÷ 7.1 = 6.6 s :: 1분에 약 9바퀴예요. // That is about 9 turns a minute.
^ 구심 가속도는 7.1² ÷ 7.44 = 6.8 m/s²이고, g tan 35° = 6.9 m/s²이라 맞아요. // The centripetal acceleration is 7.1² ÷ 7.44 = 6.8 m/s², and g tan 35° = 6.9 m/s².
? 100 kg인 어른의 그네도 똑같이 35° 벌어질까요? // Will a 100 kg adult also tilt at 35°?
> tan θ = v² ÷ (rg) → 질량이 없음 || tan θ = v² ÷ (rg) → no mass :: 무게도 필요한 구심력도 함께 두 배가 돼요.  // The weight and the needed centripetal force both double. The tension doubles too.
> T = 2 × 598 = 1196 N :: 같은 각도를 지키려면 사슬이 두 배로 당겨야 해요. // To keep the same angle, the chain must pull twice as hard.
? 탄 사람은 "바깥으로 당겨진다"고 느껴요. 땅에 선 사람의 설명과 어떻게 다를까요? // The rider feels pulled outward. How does an observer on the ground explain it?
> 땅(관성 기준틀): 장력이 안쪽으로 당겨 방향을 바꿈 || ground (inertial frame): tension pulls inward and turns the rider :: 바깥으로 미는 힘은 없어요. // There is no outward force.
> 그네(비관성 기준틀): 원심력을 넣어야 균형 || swing (non-inertial frame): needs a centrifugal force to balance :: 기준틀이 가속하기 때문에 덧붙인 가상의 힘이에요. // It is a fictitious force, added because the frame accelerates.
! r = 6.0 m로 계산하기 → 매단 곳까지의 4.0 m에 사슬의 가로 길이를 더해야 해요 // Using r = 6.0 m → Add the horizontal part of the chain to the 4.0 m arm
* 힘 하나를 둘로 나누면, 하나는 무게를 들고 하나는 방향을 바꿔요. // Split one force into two: one part holds the weight, and the other turns the motion.
---
: 회전 그네가 돌면 아이의 그네도 어른의 그네도 똑같은 각도로 벌어져요. 신기하지 않나요? // When a swing ride turns, a child's swing and an adult's swing tilt at the same angle. Isn't that strange?
: 사람에게 닿는 힘은 사슬이 당기는 힘과 무게, 둘뿐이에요. // Only two forces act on the rider, the pull of the chain and the weight.
$ T cos 35° = 490 N :: 사슬의 세로 몫은 무게를 떠받쳐요. // The vertical part of the pull holds up the weight.
$ T sin 35° = mv² ÷ r :: 가로 몫은 안쪽으로 당겨 방향을 계속 바꿔 줘요. 이것이 구심력이에요. // The horizontal part pulls inward and keeps changing the direction. This is the centripetal force.
? 그런데 우리는 왜 바깥으로 당겨진다고 느낄까요? // Then why do we feel pulled outward?
: 몸은 똑바로 가려 하는데 사슬이 안으로 꺾기 때문이에요. 바깥으로 미는 힘은 어디에도 없어요. // Our body wants to go straight, but the chain keeps bending our path inward. No force pushes us out.
: 정리할게요. 식에서 질량이 지워지니 각도는 빠르기와 반지름만으로 정해져요. // To sum up, mass cancels in the equation, so only the speed and radius decide the angle.
@sph4u-c
# 두 활의 그래프 // Two bows, two graphs
k 1,2
~gr [당긴 거리 (m)~draw distance (m)] ; [힘 (N)~force (N)] ; [전통 활~longbow]= 0,0 0.1,30 0.2,60 0.3,90 0.4,120 0.5,150 0.6,180 | [기계 활~compound bow]= 0,0 0.1,150 0.2,180 0.4,180 0.5,100 0.6,45
S 두 활의 가장 큰 힘은 180 N으로 같아요. 화살은 0.030 kg이고, 활에 저장된 에너지의 75%가 화살로 가요. // Both bows have the same peak force of 180 N. The arrow is 0.030 kg, and 75% of the stored energy goes to the arrow.
? 두 활이 쏜 화살의 속력을 견주어 보세요. // Compare the speeds of the arrows from the two bows.
- 힘이 바뀌므로 그래프의 넓이로 일을 구한다 // The force changes, so find work as the area under the graph
- 일-에너지 정리로 속력을 구한다 // Use the work–energy theorem to find the speed
> 전통 활: ½ × 0.60 × 180 = 54 J || longbow: ½ × 0.60 × 180 = 54 J :: 용수철처럼 곧은 선이라 세모의 넓이예요. // It acts like a spring, so the area is a triangle.
> 기계 활: 7.5 + 16.5 + 36 + 14 + 7.25 = 81 J || compound: 7.5 + 16.5 + 36 + 14 + 7.25 = 81 J :: 구간마다 사다리꼴로 나누어 더해요. // Add trapezoids for each section.
> v = √(2 × 0.75 × 54 ÷ 0.030) = 52 m/s :: 저장된 에너지의 75%가 운동 에너지가 돼요. // 75% of the stored energy becomes kinetic energy.
> v = √(2 × 0.75 × 81 ÷ 0.030) = 64 m/s :: 에너지는 1.5배인데 속력은 √1.5 = 1.22배예요. // The energy is 1.5 times as much but the speed only √1.5 = 1.22 times.
^ 전통 활은 k = 180 ÷ 0.60 = 300 N/m이고 ½ × 300 × 0.60² = 54 J로 넓이와 같아요. // For the longbow, k = 180 ÷ 0.60 = 300 N/m, and ½ × 300 × 0.60² = 54 J, equal to the area.
? 기계 활은 끝까지 당겼을 때 45 N뿐이에요. 왜 좋을까요? // At full draw, the compound bow needs only 45 N. Why is that an advantage?
> 떨리지 않고 오래 겨눌 수 있음 || steady aiming for longer :: 저장된 에너지는 마지막 힘이 아니라 지나온 넓이가 정해요. // The stored energy depends on the area covered, not on the final force.
> 45 ÷ 180 = 25% :: 전통 활은 끝에서 180 N을 버텨야 하지만, 기계 활은 그 4분의 1이면 돼요. // The longbow must be held at 180 N, but the compound bow needs only a quarter of that.
? 화살 없이 빈 활을 놓으면 활이 부러질 수 있어요. 왜 그럴까요? // Releasing a bow without an arrow can break it. Why?
> 54 J이 갈 곳이 없음 → 활과 시위가 떨림 || 54 J has nowhere to go → bow and string vibrate :: 활이 단순 조화 운동처럼 크게 떨리며 에너지를 스스로 받아요. // The bow itself takes the energy and vibrates violently, like a mass in simple harmonic motion.
> 무거운 화살일수록 활은 안전하고 효율이 높음 || a heavier arrow is safer and more efficient :: 대신 화살의 속력은 느려져요. // But the arrow is slower.
! 힘의 최댓값에 거리를 곱해 108 J이라고 하기 → 힘이 바뀌면 넓이로 구해요 // Peak force × distance = 108 J → When force changes, use the area
* 힘의 크기보다 그래프 아래의 넓이가 화살을 빠르게 해요. // It is the area under the graph, not the peak force, that speeds the arrow.
---
: 두 활은 똑같이 백팔십 뉴턴까지 당겨요. 그런데 한쪽의 화살이 훨씬 빨라요. 왜 그럴까요? // Both bows pull up to 180 newtons. Yet one shoots much faster arrows. Why?
: 그래프를 보세요. 전통 활은 천천히 올라가고, 기계 활은 금방 올라가서 오래 머물러요. // Look at the graph. The longbow climbs slowly. The compound bow climbs at once and stays high.
$ 54 J | 81 J :: 그래프 아래의 넓이가 저장된 에너지예요. 기계 활이 일 점 오 배예요. // The area under the graph is the stored energy. The compound bow stores 1.5 times as much.
? 그럼 화살도 일 점 오 배 빠를까요? // So is the arrow 1.5 times faster?
$ 52 m/s | 64 m/s :: 아니에요. 운동 에너지는 속력의 제곱이라, 속력은 제곱근만큼만 늘어요. // No. Kinetic energy goes with the square of the speed, so the speed grows only by the square root.
: 기계 활은 끝에서 힘이 뚝 떨어져요. 그래서 편하게 겨누면서도 에너지는 그대로예요. // The compound bow gets easy at the end, so you can aim comfortably with all that energy still stored.
: 정리할게요. 힘이 바뀌면 곱하지 말고 넓이를 재세요. 그 넓이가 운동 에너지가 돼요. // To sum up, when force changes, do not multiply. Measure the area. That area becomes kinetic energy.
# 우주 쓰레기를 붙잡는 위성 // A satellite that catches space debris
k 3,4,5
~flow 🛰️ [청소 위성 400 kg, 동쪽 3.0 m/s~cleaner 400 kg, 3.0 m/s east] + 🔩 [조각 100 kg, 북쪽 8.0 m/s~debris 100 kg, 8.0 m/s north] > 🤝 [붙잡음~caught] > ❓ [함께 움직임~move together]
S 속도는 모두 청소를 지휘하는 우주선에서 잰 값이에요. 붙잡는 데 0.40초가 걸렸어요. // All velocities are measured from the ship directing the clean-up. The catch takes 0.40 s.
? 붙잡은 뒤 둘의 속력과 방향을 구하고, 운동 에너지가 얼마나 줄었는지 알아보세요. // Find the speed and direction after the catch, and how much kinetic energy was lost.
- 두 방향의 운동량을 따로 보존한다 // Conserve momentum separately in each direction
- 벡터로 합쳐 속도를 구한다 // Combine as vectors to get the velocity
> 동쪽: 400 × 3.0 = 1200, 북쪽: 100 × 8.0 = 800 kg·m/s || east: 400 × 3.0 = 1200, north: 100 × 8.0 = 800 kg·m/s :: 우주에서는 바깥에서 미는 힘이 거의 없으니 두 방향 모두 보존돼요. // Almost no external force acts in space, so both are conserved.
> p = √(1200² + 800²) = 1442 → v = 1442 ÷ 500 = 2.9 m/s :: 함께 움직이는 질량은 500 kg이에요. // The combined mass is 500 kg.
> tan θ = 800 ÷ 1200 → 동에서 북으로 34° || tan θ = 800 ÷ 1200 → 34° north of east :: 운동량의 방향이 곧 속도의 방향이에요. // The direction of momentum is the direction of velocity.
> 에너지: 1800 + 3200 = 5000 → ½ × 500 × 2.88² = 2080 J || energy: 1800 + 3200 = 5000 → ½ × 500 × 2.88² = 2080 J :: 58%가 팔을 휘고 데우는 데 쓰였어요. 완전 비탄성 충돌이에요. // 58% went into bending and heating the arm. It is a completely inelastic collision.
^ 성분으로 확인하면 동쪽 2.4, 북쪽 1.6 m/s이고 √(2.4² + 1.6²) = 2.88로 맞아요. // By components, 2.4 m/s east and 1.6 m/s north give √(2.4² + 1.6²) = 2.88.
? 팔이 조각에 준 평균 힘은 얼마일까요? // What average force did the arm exert on the debris?
> Δp = 100 × (2.4, 1.6 − 8.0) = (240, −640) → 684 N·s :: 조각의 운동량의 변화도 벡터로 구해요. // The change in momentum of the debris is also a vector.
> 684 ÷ 0.40 = 1700 N :: 충격량을 시간으로 나누어요. 위성도 똑같은 크기의 힘을 반대로 받아요. // Divide the impulse by the time. The satellite feels an equal and opposite force.
? 팔이 부러지지 않게 힘을 400 N으로 줄이려면 어떻게 해야 할까요? 그러면 잃는 에너지도 줄까요? // How could the force be reduced to 400 N so that the arm survives? Would less energy be lost?
> 684 ÷ 400 = 1.7 s 동안 붙잡기 || catch over 684 ÷ 400 = 1.7 s :: 그물이나 늘어나는 줄로 시간을 늘려요. // Use a net or stretching cord to lengthen the time.
> 잃는 에너지는 그대로 2920 J || energy lost is still 2920 J :: 마지막 속도는 운동량이 정하니, 처음과 끝이 같으면 잃는 양도 같아요. // Momentum sets the final velocity, so with the same start and end, the loss is the same.
! 속력을 그냥 평균 내거나 더하기 → 직각인 운동량을 저마다 보존한 뒤 벡터로 합쳐요 // Averaging or adding the speeds → Conserve each component, then combine as vectors
* 에너지는 새도 운동량은 두 방향 모두 지켜져요. // Energy may leak away, but momentum is kept in both directions.
---
: 우주에는 고장 난 위성 조각이 떠다녀요. 청소 위성이 하나를 덥석 붙잡으면 둘은 어디로 갈까요? // Pieces of broken satellites drift in space. When a cleaner satellite grabs one, where do they go?
: 하나는 동쪽으로, 하나는 북쪽으로 가고 있었어요. 이럴 때는 두 방향을 따로 셈해요. // One was moving east and the other north. In this case, we treat the two directions separately.
$ 1200 | 800 :: 동쪽 운동량 천이백, 북쪽 운동량 팔백이 붙잡은 뒤에도 그대로예요. // There were 1200 units of momentum east and 800 north, and both stay the same after the catch.
$ v = 2.9 m/s, 34° :: 둘을 합치면 비스듬히 일 초에 이 점 구 미터로 가요. // Combine them, and the pair moves at an angle at 2.9 metres per second.
? 운동 에너지도 그대로일까요? // Is the kinetic energy the same too?
$ 5000 J → 2080 J :: 절반 넘게 사라졌어요. 팔이 휘고 데워진 거예요. 붙는 충돌에서는 늘 그래요. // More than half is gone. It bent and warmed the arm. That always happens when objects stick together.
: 정리할게요. 두 방향의 운동량은 지키고, 에너지는 따로 검사하세요. 천천히 붙잡으면 힘이 작아져요. // To sum up, conserve momentum in both directions, and check energy separately. A slower catch means a smaller force.
@sph4u-d
# 하늘에 멈춰 있는 위성 // The satellite that seems to stand still
k 1,2
~tab [값~Quantity] | [자료~Data] ; [지구의 질량~Earth's mass] | 5.97 × 10²⁴ kg ; [지구의 반지름~Earth's radius] | 6.37 × 10⁶ m ; [하루~One day] | 8.62 × 10⁴ s ; G | 6.67 × 10⁻¹¹ N·m²/kg²
S 위성 방송의 접시 안테나는 늘 한곳을 보고 있어요. 위성이 지구의 자전과 똑같이 하루에 한 바퀴 돌기 때문이에요. // A satellite TV dish always points to one spot. The satellite circles once a day, exactly as Earth turns.
? 이 위성의 높이와 속력을 구해 보세요. // Find the altitude and speed of this satellite.
- 중력이 구심력이라는 식을 세운다 // Set gravity equal to the centripetal force
- 주기를 넣어 반지름을 푼다 // Put in the period and solve for the radius
> GMm ÷ r² = 4π²mr ÷ T² → r³ = GMT² ÷ 4π² :: 위성의 질량이 지워지니 무거워도 가벼워도 같은 높이예요. // The satellite's mass cancels, so heavy or light, the orbit is the same.
> r = 4.22 × 10⁷ m :: 지구 반지름의 6.6배예요. // This is 6.6 times Earth's radius.
> 높이 = 4.22 × 10⁷ − 6.37 × 10⁶ = 3.58 × 10⁷ m || altitude = 4.22 × 10⁷ − 6.37 × 10⁶ = 3.58 × 10⁷ m :: 약 35 800 km예요. // This is about 35 800 km.
> v = 2πr ÷ T = 3.08 × 10³ m/s :: 1초에 3 km를 가지만 땅도 함께 도니 멈춘 듯 보여요. // It moves 3 km every second, but the ground turns with it, so it seems still.
^ v = √(GM ÷ r) = √(3.98 × 10¹⁴ ÷ 4.22 × 10⁷) = 3.07 × 10³ m/s로 거의 같아요. // v = √(GM ÷ r) = √(3.98 × 10¹⁴ ÷ 4.22 × 10⁷) = 3.07 × 10³ m/s, almost the same.
? 이 위성은 왜 적도 위에만 있을 수 있을까요? 북극의 연구소는 이 위성을 쓸 수 있을까요? // Why must it be above the equator? Can a station at the North Pole use it?
> 궤도의 중심은 늘 지구의 중심 || the centre of an orbit is Earth's centre :: 중력이 지구의 중심으로 당기니, 기울어진 궤도는 하루 동안 남북으로 오르내려요. // Gravity points to Earth's centre, so a tilted orbit would swing north and south each day.
> 북극에서는 지평선 아래 → 못 씀 || below the horizon at the pole → no :: 다른 궤도를 도는 위성 여러 대가 필요해요. // Several satellites in other orbits are needed.
? 전자도 원자핵 둘레에서 비슷한 식을 따를까요? 중력과 전기력을 견주어 보세요. // Does an electron around a nucleus follow a similar equation? Compare gravity and the electric force.
> kq₁q₂ ÷ r² = mv² ÷ r :: 둘 다 거리의 제곱에 반비례해 식의 모양이 같아요. // Both follow an inverse square law, so the equations look alike.
> 다른 점: 전기력은 밀기도 하고, m이 지워지지 않음 || differences: electric force can repel, and m does not cancel :: 전기력은 전하를, 관성은 질량을 따르기 때문이에요. // The electric force depends on charge, while inertia depends on mass.
! 높이를 r로 쓰기 → r은 지구의 중심에서 재는 거리라 반지름을 빼야 높이예요 // Using r as the altitude → r is measured from Earth's centre, so subtract the radius
* 주기를 정하면 높이가 정해져요. 멈춘 듯한 자리는 하늘에 하나뿐이에요. // Choose the period, and the altitude is fixed. There is only one height at which a satellite seems to stand still.
---
: 지붕 위의 접시 안테나는 움직이지 않아요. 그런데 위성은 엄청나게 빨리 날고 있어요. 어떻게 된 걸까요? // The dish on a roof never moves. Yet the satellite it points to is flying very fast. How can that be?
: 위성이 하루에 꼭 한 바퀴 돌면, 땅도 함께 도니 늘 머리 위의 같은 자리에 있어요. // If a satellite circles exactly once a day, the ground turns with it, so it stays over the same spot.
? 그러려면 얼마나 높이 있어야 할까요? // How high must it be?
$ r³ = GMT² ÷ 4π² :: 중력이 구심력이라고 놓으면 주기가 거리를 정해 줘요. // Set gravity equal to the centripetal force, and the period decides the distance.
$ r = 4.22 × 10⁷ m :: 지구 반지름의 여섯 배가 넘어요. 땅에서 삼만 오천팔백 킬로미터나 떨어진 곳이에요. // It is more than 6 times Earth's radius. That puts it about 35 thousand 800 kilometres above the ground.
: 이 자리는 적도 위에 하나뿐인 고리예요. 그래서 나라들이 자리를 나누어 써요. // There is only one such ring, above the equator. So countries have to share the places on it.
: 정리할게요. 주기를 알면 반지름을 알 수 있어요. 마지막에 지구의 반지름을 빼는 것을 잊지 마세요. // To sum up, the period gives you the radius. And do not forget to subtract Earth's radius at the end.
# 병원 지하의 작은 가속기 // The small accelerator under a hospital
k 3,4,2
~tab [값~Quantity] | [자료~Data] ; [자기장~Magnetic field] | 1.5 T ; [가장 큰 반지름~Largest radius] | 0.40 m ; [틈의 전압~Voltage at the gap] | 50 kV ; [양성자~Proton] | 1.67 × 10⁻²⁷ kg, 1.60 × 10⁻¹⁹ C
S 사이클로트론은 양성자를 자기장 속에서 돌리며, 반 바퀴마다 틈의 전기장으로 밀어 줘요. 이 양성자로 PET 촬영에 쓸 물질을 만들어요. // A cyclotron turns protons in a magnetic field and pushes them with an electric field at a gap twice in each turn. The protons are used to make tracers for PET scans.
? 양성자가 나올 때의 속력과 에너지, 몇 바퀴 도는지를 구해 보세요. // Find the speed and energy of the protons as they leave, and how many turns they make.
- 자기력이 구심력이라고 놓아 속력을 구한다 // Set the magnetic force equal to the centripetal force to get the speed
- 틈을 지날 때마다 얻는 에너지로 나눈다 // Divide by the energy gained at each gap crossing
> qvB = mv² ÷ r → v = qBr ÷ m = 5.7 × 10⁷ m/s :: 반지름이 가장 클 때가 가장 빨라요. 빛의 19%예요. // It is fastest at the largest radius, 19% of the speed of light.
> ½mv² = 2.76 × 10⁻¹² J = 17 MeV :: 1 eV는 1.60 × 10⁻¹⁹ J예요. // 1 eV is 1.60 × 10⁻¹⁹ J.
> 한 번에 50 keV, 한 바퀴에 100 keV || 50 keV each time, 100 keV per turn :: 전위차 50 kV를 지나면 qV만큼 에너지를 얻어요. // Crossing 50 kV gives an energy of qV.
> 17 000 ÷ 100 ≈ 170바퀴 || 17 000 ÷ 100 ≈ 170 turns :: 1700만 V를 한 번에 거는 대신 5만 V를 340번 쓰는 거예요. // It uses 50 kV 340 times and never needs 17 million volts at once.
^ 처음에는 느리고 작은 원, 나중에는 빠르고 큰 원이라 한 바퀴의 시간은 늘 2πm ÷ (qB) = 4.4 × 10⁻⁸ s예요. // Slow protons make small circles and fast ones large circles, so each turn always takes 2πm ÷ (qB) = 4.4 × 10⁻⁸ s.
? 자기장은 양성자를 더 빠르게 할 수 있을까요? // Can the magnetic field speed up the protons?
> 자기력은 늘 속도에 수직 → 일 = 0 || magnetic force is always perpendicular to velocity → work = 0 :: 방향만 바꾸고 속력은 전기장이 올려요. // It changes only the direction. The electric field raises the speed.
> 한 바퀴 돌아도 ½mv² 그대로 || after a full circle, ½mv² is unchanged :: 자기장만 있다면 같은 크기의 원을 끝없이 돌아요. // With only a magnetic field, it would keep circling at the same radius.
? 틈의 전압을 두 배로 하면 나오는 에너지도 두 배가 될까요? 에너지를 높이려면요? // If the gap voltage is doubled, does the final energy double? How can the energy be raised?
> 그대로 17 MeV, 바퀴 수만 절반 || still 17 MeV, with half the turns :: 마지막 속력은 B와 r이 정해요. // The final speed is set by B and r.
> B나 r을 크게: 에너지는 (Br)²에 비례 || raise B or r: energy ∝ (Br)² :: 하지만 빛의 속력에 가까워지면 한 바퀴의 시간이 길어져 박자가 어긋나요. // But near the speed of light, each turn takes longer and falls out of step.
! 자기장이 입자를 가속시켜 에너지를 준다고 하기 → 에너지는 틈의 전기장이 줘요 // The magnetic field gives the particles energy → The electric field at the gap does
* 자기장은 길을 구부리고, 전기장은 등을 밀어 줘요. // The magnetic field bends the path, and the electric field gives the push.
---
: 큰 병원의 지하에는 입자 가속기가 있어요. 양성자를 빛의 오분의 일 가까운 속력으로 만들어요. // Under some large hospitals is a particle accelerator. It brings protons to nearly a fifth of the speed of light.
: 곧게 가속하려면 아주 긴 방이 필요해요. 그래서 자석으로 빙글빙글 돌리며 조금씩 밀어요. // A straight accelerator would need a very long room. So a magnet turns the protons round and round, with a small push each time.
? 자석이 양성자를 빠르게 해 줄까요? // Does the magnet speed them up?
: 아니에요. 자기력은 언제나 옆으로만 당겨요. 방향은 바꾸지만 속력은 못 바꿔요. 속력은 틈의 전기장이 올려 줘요. // No. The magnetic force always pulls sideways. It changes direction but not speed. The electric field at the gap raises the speed.
$ v = qBr ÷ m = 5.7 × 10⁷ m/s :: 자기력을 구심력과 같다고 놓으면, 가장 바깥 원에서의 속력이 나와요. // Set the magnetic force equal to the centripetal force, and you get the speed at the outer edge.
$ 17000 ÷ 100 ≈ 170 :: 한 바퀴에 백 킬로전자볼트씩 얻으니 백칠십 바퀴를 돌아야 해요. 그래도 백만분의 팔 초쯤이에요. // It gains 100 kiloelectronvolts per turn, so it makes 170 turns. Even so, that takes only about 8 millionths of a second.
: 정리할게요. 자기장은 핸들이고 전기장은 가속 페달이에요. // To sum up, the magnetic field is the steering wheel, and the electric field is the gas pedal.
@sph4u-e
# 레이저로 CD의 홈 재기 // Measuring the tracks of a CD with a laser
k 1,2
~tab [원판~Disc] | [650 nm 빛의 1차 밝은 점의 각도~Angle of first bright spot (650 nm)] | [홈 사이의 간격~Track spacing] ; CD | 24° | ? ; DVD | 61° | ? ; [블루레이~Blu-ray] | [보이지 않음~none seen] | [0.32 μm (자료)~0.32 μm (from data sheet)]
S 원판의 겉에 레이저를 수직으로 비추면 홈마다 되비친 빛이 간섭해 밝은 점들이 생겨요. 회절 격자와 같아요. // When a laser shines straight onto a disc, light reflected from the tracks interferes and makes bright spots, as with a diffraction grating.
? CD와 DVD의 홈 간격을 구하고, 어느 쪽에 정보가 몇 배 많이 들어갈지 어림해 보세요. // Find the track spacing of the CD and the DVD, and estimate how many times more data the DVD can hold.
- 이웃한 홈의 경로 차가 파장 하나일 때를 쓴다 // Use a path difference of one wavelength between neighbouring tracks
- 촘촘함은 두 방향 모두에 영향을 준다 // Closer spacing helps in both directions
> d sin θ = 1 × λ :: 이웃한 홈의 빛이 꼭 한 파장 어긋나야 마루끼리 만나요. // Light from neighbouring tracks must differ by exactly one wavelength for crests to meet.
> CD: 650 ÷ sin 24° = 1600 nm = 1.6 μm :: 머리카락 굵기의 50분의 1쯤이에요. // This is about 1/50 the width of a hair.
> DVD: 650 ÷ sin 61° = 743 nm = 0.74 μm :: 간격이 좁을수록 더 넓게 퍼져요. // Closer tracks spread the light more.
> (1.6 ÷ 0.74)² = 4.7배 || (1.6 ÷ 0.74)² = 4.7 times :: 홈도 촘촘하고 홈을 따라 찍힌 점도 작아지니 제곱으로 늘어요. // Both the tracks and the marks along them shrink, so the gain is squared.
^ 실제로 CD는 0.7 GB, DVD는 4.7 GB로 6.7배예요. 나머지는 더 나은 저장 방식 덕분이에요. // In fact, a CD holds 0.7 GB and a DVD 4.7 GB, or 6.7 times as much. The rest comes from better coding.
? 블루레이에서는 왜 밝은 점이 보이지 않을까요? // Why is no bright spot seen with the Blu-ray disc?
> sin θ = 650 ÷ 320 = 2.03 > 1 :: 홈 사이의 경로 차가 아무리 비스듬해도 320 nm를 넘지 못해, 한 파장을 채울 수 없어요. // The path difference can never exceed 320 nm at any angle, so it cannot reach one wavelength.
> 파장이 320 nm보다 짧아야 함 → 자외선 || needs a wavelength below 320 nm → ultraviolet :: 보라색 405 nm로도 안 돼요. // Even violet light at 405 nm would not work.
? 블루레이를 읽을 때 빨간 레이저가 아니라 405 nm 레이저를 쓰는 까닭은 무엇일까요? // Why does a Blu-ray player read with a 405 nm laser and not a red one?
> 회절 때문에 빛점은 파장보다 훨씬 작게 모을 수 없음 || diffraction keeps the spot from being much smaller than λ :: 빨간 빛의 점은 커서 이웃 홈까지 비춰요. // A red spot would be so large that it covers neighbouring tracks.
> 짧은 파장 → 작은 점 → 촘촘한 정보 || shorter λ → smaller spot → denser data :: 전자 현미경이 빛 현미경보다 자세히 보는 까닭과 같아요. // For the same reason, electron microscopes see finer detail than light microscopes.
! 각도가 크면 간격도 넓다고 하기 → sin θ = λ ÷ d라 간격이 좁을수록 크게 퍼져요 // A larger angle means wider spacing → sin θ = λ ÷ d, so narrower spacing spreads light more
* 너무 작아 보이지 않는 것도 빛이 퍼진 각도로 잴 수 있어요. // Things too small to see can be measured by how far they spread light.
---
: 시디를 비스듬히 보면 무지개가 보이죠? 색소가 있는 것이 아니에요. 아주 촘촘한 홈이 빛을 나누는 거예요. // Tilt a CD and you see a rainbow. There is no dye. Very fine tracks are splitting the light.
? 그 홈이 얼마나 촘촘한지 자로 잴 수 있을까요? // Could you measure the spacing of those tracks with a ruler?
: 자로는 안 되지만 레이저로는 돼요. 빛이 퍼진 각도를 재면 거꾸로 간격을 알 수 있어요. // Not with a ruler, but you can with a laser. Measure the angle at which the light spreads, and work back to the spacing.
$ d sin θ = λ :: 이웃한 홈에서 온 빛이 꼭 한 파장 어긋나면 밝은 점이 생겨요. // A bright spot appears where light from neighbouring tracks differs by exactly one wavelength.
$ 1.6 μm | 0.74 μm :: 시디는 일 점 육, 디브이디는 영 점 칠사 마이크로미터예요. 반도 안 되죠. // The CD spacing is 1.6 micrometres and the DVD spacing is 0.74, less than half.
: 블루레이는 더 촘촘해서 빨간 빛으로는 밝은 점이 아예 생기지 않아요. 홈의 간격이 파장보다 훨씬 좁거든요. // A Blu-ray is so fine that red light makes no bright spot at all. Its spacing is much smaller than the wavelength.
: 정리할게요. 촘촘할수록 빛은 넓게 퍼지고, 파장보다 촘촘하면 더 짧은 빛이 필요해요. // To sum up, finer spacing spreads light more. And if it is finer than the wavelength, you need shorter light.
# 광섬유 속에서 번지는 신호 // Signals that smear out in a fibre
k 5,3
~tab [빛~Light] | [유리의 굴절률 n~Index of the glass, n] ; [빨강 (650 nm)~Red (650 nm)] | 1.4565 ; [파랑 (450 nm)~Blue (450 nm)] | 1.4656 ; [적외선 레이저 (1550 nm)~Infrared laser (1550 nm)] | [폭이 매우 좁음~very narrow range]
S 길이 10 km인 광섬유로 아주 짧은 흰빛 신호를 보내면, 끝에서는 길게 번져서 나와요. c = 3.00 × 10⁸ m/s예요. // When a very short flash of white light is sent through 10 km of optical fibre, it comes out stretched. c = 3.00 × 10⁸ m/s.
? 빨간빛과 파란빛이 닿는 시간의 차를 구하고, 1초에 신호를 몇 개까지 보낼 수 있을지 어림해 보세요. // Find the difference in arrival time between red and blue light, and estimate how many signals can be sent per second.
- 유리 속 속력은 c ÷ n이다 // The speed in glass is c ÷ n
- 번진 신호가 다음 신호와 겹치지 않아야 한다 // A stretched signal must not overlap the next one
> t = nL ÷ c → Δt = 0.0091 × 10 000 ÷ (3.00 × 10⁸) = 3.0 × 10⁻⁷ s :: 파란빛은 n이 커서 느려요. 이것이 분산이에요. // Blue light has a larger n and is slower. This is dispersion.
> 1 ÷ (3.0 × 10⁻⁷) ≈ 3.3 × 10⁶개 || 1 ÷ (3.0 × 10⁻⁷) ≈ 3.3 × 10⁶ per second :: 겹치지 않으려면 신호 사이가 번진 시간보다 길어야 해요. // To avoid overlap, the signals must be farther apart than the smear.
^ 전체 시간은 1.46 × 10 000 ÷ (3.00 × 10⁸) = 4.9 × 10⁻⁵ s예요. 번진 시간은 그 0.6%로, n의 차이 0.0091 ÷ 1.46의 비율과 같아요. // The total time is 1.46 × 10 000 ÷ (3.00 × 10⁸) = 4.9 × 10⁻⁵ s. The smear is 0.6% of that, the same fraction as 0.0091 ÷ 1.46.
? 통신에는 왜 색의 폭이 매우 좁은 레이저를 쓸까요? 파장이 1000가지로 다른 레이저를 함께 쓰면요? // Why is a laser with a very narrow range of colours used? What if 1000 lasers of different wavelengths are used together?
> 폭이 좁으면 n의 차이가 거의 0 || narrow range → almost no difference in n :: 번짐이 줄어 1초에 수백억 개도 보낼 수 있어요. // With little smearing, tens of billions of signals per second are possible.
> 파장마다 다른 신호 → 끝에서 프리즘처럼 나눔 || a different signal on each → split at the end like a prism :: 방해가 되던 분산이 이번에는 도움이 돼요. // Dispersion, once a problem, now becomes useful.
? 편광을 이용하면 같은 파장으로 정보를 두 배 보낼 수 있어요. 어떻게 할까요? // Polarization can double the data at the same wavelength. How?
> 가로로 떠는 빛과 세로로 떠는 빛에 따로 담음 || use horizontal and vertical vibrations separately :: 빛은 횡파라 수직인 두 방향의 떨림이 서로 섞이지 않아요. // Light is transverse, so vibrations at right angles do not mix.
> 끝에서 편광 필터로 가름 || separate them with polarizers at the end :: 소리 같은 종파로는 할 수 없는 일이에요. // This would be impossible with longitudinal waves such as sound.
! 빛은 언제나 3.00 × 10⁸ m/s라고 하기 → 물질 속에서는 느려지고, 색마다 느려지는 정도가 달라요 // Light always travels at 3.00 × 10⁸ m/s → In matter it slows down, by an amount that depends on colour
* 분산은 무지개를 만들고, 신호를 번지게도 해요. // Dispersion makes rainbows, and it also smears signals.
---
: 유리로 된 가는 줄로 신호를 보내요. 짧게 번쩍 보냈는데, 끝에서는 길게 번져서 나와요. // We send a signal down a thin glass fibre. It starts as a short flash but comes out stretched at the far end.
: 빛의 색마다 유리 속에서 빠르기가 다르기 때문이에요. 프리즘이 무지개를 만드는 것과 같은 까닭이죠. // That is because each colour travels at a different speed in glass. It is the same reason a prism makes a rainbow.
$ Δt = 3.0 × 10⁻⁷ s :: 십 킬로미터를 가면 파란빛이 빨간빛보다 천만분의 삼 초 늦어요. // Over 10 kilometres, blue light falls behind red by 3 ten-millionths of a second.
? 그렇게 짧은데 무슨 문제가 될까요? // That is so short. Why does it matter?
: 일 초에 신호를 삼백만 개 넘게 보내면 서로 겹쳐 버려요. 인터넷에는 턱없이 모자라죠. // If you send more than about 3 million signals a second, they overlap. That is far too few for the internet.
: 그래서 색의 폭이 아주 좁은 레이저를 써요. 거기에 떨리는 방향까지 나누면 두 배를 더 보내요. // So we use lasers with a very narrow range of colour. And by separating the direction of vibration, we can double the data.
: 정리할게요. 색마다 빠르기가 다른 것이 분산이에요. 한 가지 색만 쓰면 신호가 또렷해요. // To sum up, dispersion means each colour has its own speed. Use a single colour, and the signal stays sharp.
@sph4u-f
# 땅까지 오면 안 되는 입자 // The particle that should not reach the ground
k 1,2
~tab [값~Quantity] | [자료~Data] ; [생기는 높이~Height where it forms] | 10 km ; [뮤온의 속력~Muon speed] | 0.995c ; [멈춘 뮤온의 반감기~Half-life at rest] | 1.56 μs ; [정지 에너지~Rest energy] | 106 MeV
S 우주선이 공기에 부딪혀 뮤온을 만들어요. 뮤온은 금방 붕괴하는데도 땅에서 많이 잡혀요. // Cosmic rays hitting the air create muons. They decay quickly, yet many are detected on the ground.
? 상대성을 모르는 사람의 예측과 실제로 땅에 닿는 비율을 견주어 보세요. // Compare the fraction reaching the ground as predicted without relativity and with it.
- 땅에서 본 시간을 구한다 // Find the travel time as seen from the ground
- 뮤온의 시계가 얼마나 느린지 구한다 // Find how slowly the muon's clock runs
> t = 10 000 ÷ (0.995 × 3.00 × 10⁸) = 33.5 μs :: 땅에서 잰 시간이에요. // This is the time measured on the ground.
> 상대성 없이: 33.5 ÷ 1.56 = 21.5번 → (1/2)^21.5 ≈ 3 × 10⁻⁷ || no relativity: 33.5 ÷ 1.56 = 21.5 half-lives → (1/2)^21.5 ≈ 3 × 10⁻⁷ :: 300만 개 가운데 하나만 살아남아야 해요. // Only 1 in 3 million should survive.
> γ = 1 ÷ √(1 − 0.995²) = 10.0 → 뮤온의 시간 3.35 μs || γ = 1 ÷ √(1 − 0.995²) = 10.0 → muon's time 3.35 μs :: 움직이는 시계는 느리게 가요. 뮤온에게는 10분의 1만 지나요. // Moving clocks run slow. For the muon, only a tenth of the time passes.
> 3.35 ÷ 1.56 = 2.15번 → (1/2)^2.15 = 23% || 3.35 ÷ 1.56 = 2.15 half-lives → (1/2)^2.15 = 23% :: 넷 가운데 하나쯤이 땅에 닿아요. 실제 관측과 맞아요. // About one in four reaches the ground, as observed.
^ 두 예측은 70만 배나 달라요. 이만큼 다르면 관측으로 확실히 가를 수 있어요. // The two predictions differ by a factor of about 700 000, so observation can easily decide.
? 뮤온을 타고 있는 사람에게는 자기 시계가 정상이에요. 그 사람은 어떻게 땅에 닿았다고 설명할까요? // To someone riding with the muon, the clock is normal. How would that person explain reaching the ground?
> 길이 수축: 10 km ÷ 10.0 = 1.0 km || length contraction: 10 km ÷ 10.0 = 1.0 km :: 대기가 1 km로 얇아 보여 3.35 μs면 지나가요. // The atmosphere looks only 1 km thick and passes in 3.35 μs.
> 두 설명의 결과는 같음 || both explanations give the same result :: 땅에 닿은 뮤온의 수는 누가 세어도 같아야 해요. // Everyone must agree on how many muons reach the ground.
? 이 뮤온의 운동 에너지는 몇 MeV일까요? 뮤온이 전자로 붕괴할 때 정지 에너지는 어디로 갈까요? // What is the muon's kinetic energy in MeV? When it decays into an electron, where does the rest energy go?
> (γ − 1)mc² = 9.0 × 106 = 950 MeV :: ½mv²로는 52 MeV밖에 안 나와요. 빠른 입자에는 쓸 수 없어요. // ½mv² would give only 52 MeV, so it cannot be used for fast particles.
> 전자 0.511 MeV만 남고 나머지는 운동 에너지로 || electron keeps 0.511 MeV, the rest becomes kinetic energy :: 전자와 중성미자 둘이 나누어 가져요. 질량이 에너지로 바뀐 거예요. // The electron and two neutrinos share it. Mass has turned into energy.
! 느린 시계와 짧은 거리를 둘 다 곱하기 → 한 기준틀에서는 하나만 써요 // Applying both time dilation and length contraction → In one frame, use only one of them
* 땅에서 보면 시계가 느리고, 뮤온이 보면 길이 짧아요. // From the ground the clock runs slow, and from the muon the path is short.
---
: 지금 이 순간에도 뮤온이 여러분의 손바닥을 지나가고 있어요. 그런데 이 입자는 땅에 닿을 수 없어야 해요. // Right now, muons are passing through your hand. But by ordinary reasoning, they should never have reached the ground.
$ 33.5 ÷ 1.56 = 21.5 :: 십 킬로미터를 내려오는 동안 반감기가 스물한 번이나 지나요. 거의 다 사라져야 하죠. // Coming down 10 kilometres takes over 21 half-lives. Nearly all of them should be gone.
? 그런데 왜 이렇게 많이 잡힐까요? // Then why do we detect so many?
$ γ = 10.0 :: 뮤온은 거의 빛처럼 빨라서, 우리가 보면 뮤온의 시계가 열 배 느리게 가요. // Muons move almost as fast as light. Seen from the ground, their clocks run 10 times slower.
$ 3.35 ÷ 1.56 = 2.15 → 23% :: 뮤온에게는 반감기가 두 번쯤만 지났어요. 그래서 넷 가운데 하나가 닿아요. // For the muon, only about 2 half-lives have passed. So about one in four arrives.
: 뮤온이 보면 자기 시계는 멀쩡해요. 대신 하늘이 일 킬로미터로 납작하게 보여요. 결과는 똑같아요. // From the muon's view, its clock is fine, but the sky is squashed to 1 kilometre. The result is the same.
: 정리할게요. 시간이 느려지거나 길이가 줄거나, 한 기준틀에서는 하나만 쓰세요. // To sum up, either time slows or length shrinks. In any one frame, use only one of them.
# 빛의 알갱이를 재는 그래프 // The graph that measures a photon
k 3,4,5
~gr [빛의 진동수 (10¹⁴ Hz)~frequency of light (10¹⁴ Hz)] ; [정지 전압 (V)~stopping voltage (V)] ; 5.07,0 6,0.38 7,0.80 8,1.21 10,2.04 12,2.87
S 금속에 여러 진동수의 빛을 비추고, 튀어나온 전자를 모두 멈추게 하는 전압을 쟀어요. 전자의 질량은 9.11 × 10⁻³¹ kg이에요. // Light of different frequencies was shone on a metal, and the voltage needed to stop every ejected electron was measured. The electron's mass is 9.11 × 10⁻³¹ kg.
? 그래프로 플랑크 상수와 이 금속의 일함수를 구해 보세요. // Use the graph to find Planck's constant and the work function of the metal.
- eV = hf − W를 V에 대한 직선으로 읽는다 // Read eV = hf − W as a straight line for V
- 기울기는 h/e, 가로축과 만나는 곳은 문턱 진동수다 // The slope is h/e, and the x-intercept is the threshold frequency
> 기울기 = (2.87 − 0.38) ÷ (6.0 × 10¹⁴) = 4.15 × 10⁻¹⁵ V·s || slope = (2.87 − 0.38) ÷ (6.0 × 10¹⁴) = 4.15 × 10⁻¹⁵ V·s :: 어떤 금속을 써도 기울기는 같아요. // The slope is the same for every metal.
> h = 4.15 × 10⁻¹⁵ × 1.60 × 10⁻¹⁹ = 6.6 × 10⁻³⁴ J·s :: 1916년 밀리컨이 이 방법으로 아인슈타인의 식을 확인했어요. // In 1916 Millikan confirmed Einstein's equation in this way.
> W = 4.15 × 10⁻¹⁵ × 5.07 × 10¹⁴ = 2.1 eV :: 전자를 금속에서 떼어 내는 데 드는 가장 적은 에너지예요. // This is the least energy needed to free an electron.
^ f = 10 × 10¹⁴에서 4.15 − 2.1 = 2.05 V로 그래프의 2.04 V와 맞아요. // At f = 10 × 10¹⁴, 4.15 − 2.1 = 2.05 V, matching 2.04 V on the graph.
? 빛의 세기를 두 배로 하면 이 그래프는 어떻게 바뀔까요? 파동 이론의 예측과 견주어 보세요. // How does the graph change if the light is twice as bright? Compare this with the wave theory's prediction.
> 그래프는 그대로, 전자의 수만 두 배 || same graph, twice as many electrons :: 밝기는 광자의 수이지 광자 하나의 에너지가 아니에요. // Brightness is the number of photons, not the energy of each.
> 파동이라면 밝을수록 전자가 빨라야 함 → 틀림 || wave theory: brighter → faster electrons → wrong :: 이 어긋남이 빛이 알갱이라는 증거예요. // This failure is evidence that light comes in particles.
? 정지 전압이 2.04 V인 전자의 물질파 파장을 구해 보세요. 이 전자로 원자를 볼 수 있을까요? // Find the matter wavelength of an electron with a stopping voltage of 2.04 V. Could it be used to see atoms?
> p = √(2 × 9.11 × 10⁻³¹ × 3.26 × 10⁻¹⁹) = 7.7 × 10⁻²⁵ kg·m/s :: 2.04 eV는 3.26 × 10⁻¹⁹ J이에요. // 2.04 eV is 3.26 × 10⁻¹⁹ J.
> λ = 6.63 × 10⁻³⁴ ÷ (7.7 × 10⁻²⁵) = 0.86 nm :: 원자(약 0.2 nm)보다 커서 못 봐요. 전압을 높여 파장을 줄여야 해요. // This is larger than an atom, about 0.2 nm, so no. A higher voltage would shorten the wavelength.
! 밝은 빨간빛이면 언젠가 전자가 나온다고 하기 → 광자 하나의 에너지가 일함수보다 작으면 아무리 많아도 안 나와요 // Bright red light will free electrons eventually → If one photon has less than the work function, no number of them will do it
* 직선 하나의 기울기에 우주의 상수가 숨어 있어요. // A constant of the universe is hidden in the slope of one straight line.
---
: 빛이 파동일까요, 알갱이일까요? 그래프 하나가 답을 주었어요. // Is light a wave or a stream of particles? One graph gave the answer.
: 금속에 빛을 비추면 전자가 튀어나와요. 거꾸로 전압을 걸어 딱 멈추게 하면, 전자의 에너지를 알 수 있어요. // Shine light on a metal and electrons fly out. Apply a voltage that just stops them, and you know their energy.
? 빛의 진동수를 올리면 무슨 일이 생길까요? // What happens as we raise the frequency of the light?
: 점들이 곧은 직선 위에 늘어서요. 그리고 어떤 진동수 아래에서는 아무리 밝아도 전자가 하나도 안 나와요. // The points fall on a straight line. And below a certain frequency, no electrons come out, no matter how bright the light.
$ 4.15 × 10⁻¹⁵ × 1.60 × 10⁻¹⁹ = 6.6 × 10⁻³⁴ :: 직선의 기울기에 전자의 전하를 곱하면 플랑크 상수가 나와요. 우주 어디서나 똑같은 수예요. // Multiply the slope by the electron's charge, and you get Planck's constant, a number that is the same everywhere in the universe.
: 밝기는 알갱이의 수이고, 진동수는 알갱이 하나의 힘이에요. 그래서 약한 알갱이는 많아도 소용이 없어요. // Brightness is the number of particles, and frequency is the energy of each one. So weak ones are no use, however many there are.
: 정리할게요. 기울기는 플랑크 상수, 가로축과 만나는 곳은 문턱이에요. 직선을 읽는 것이 물리예요. // To sum up, the slope gives Planck's constant, and the intercept gives the threshold. Reading a straight line is doing physics.
`);
(window.DXQ = window.DXQ || []).push(String.raw`
@sph4u-b
T1,2 거친 비탈에서 나무토막을 위로 밀어 올렸더니 올라갔다가 다시 내려왔어요. 속도-시간 그래프로 올라갈 때와 내려올 때의 가속도를 구하고, 두 값이 다른 까닭을 자유 물체도로 설명한 뒤 비탈의 각도와 운동 마찰 계수를 구하세요. (g = 9.8 m/s²) // A wooden block is pushed up a rough ramp, slows down, stops and slides back. Use the velocity–time graph to find the acceleration going up and coming down. Explain why they differ using free-body diagrams, and find the angle of the ramp and the coefficient of kinetic friction. (g = 9.8 m/s²)
~gr [시간 (s)~time (s)] ; [속도 (m/s, 위쪽이 +)~velocity (m/s, up is +)] ; 0,6.0 0.4,3.0 0.8,0 1.3,-1.35 1.8,-2.7
+ 7.5와 2.7 m/s²을 구한다 // Finds 7.5 and 2.7 m/s²
+ 마찰의 방향이 바뀌기 때문이라고 설명한다 // Explains that the direction of friction reverses
+ 두 식을 더해 약 31°를 구한다 // Adds the equations to find about 31°
+ 두 식을 빼어 약 0.29를 구한다 // Subtracts the equations to find about 0.29
= 가속도는 기울기이다. 올라갈 때 6.0 ÷ 0.8 = 7.5 m/s², 내려올 때 2.7 ÷ 1.0 = 2.7 m/s²이고 모두 아래쪽이다. 올라갈 때는 마찰이 아래로 향해 무게의 나란한 성분과 함께 당기므로 g(sin θ + μ cos θ) = 7.5이다. 내려올 때는 마찰이 위로 바뀌어 g(sin θ − μ cos θ) = 2.7이다. 두 식을 더하면 2g sin θ = 10.2이므로 sin θ = 0.520, θ = 31°이다. 빼면 2gμ cos θ = 4.8이므로 μ = 4.8 ÷ (19.6 × 0.854) = 0.29이다. 질량은 두 식에서 지워지므로 몰라도 된다. 마찰이 없다면 두 가속도는 5.1 m/s²으로 같았을 것이다. // Acceleration is the slope: 6.0 ÷ 0.8 = 7.5 m/s² going up and 2.7 ÷ 1.0 = 2.7 m/s² coming down, both directed down the ramp. Going up, friction points down the ramp and pulls together with the weight component, so g(sin θ + μ cos θ) = 7.5. Coming down, friction reverses and points up, so g(sin θ − μ cos θ) = 2.7. Adding gives 2g sin θ = 10.2, so sin θ = 0.520 and θ = 31°. Subtracting gives 2gμ cos θ = 4.8, so μ = 4.8 ÷ (19.6 × 0.854) = 0.29. The mass cancels, so we do not need it. Without friction, both accelerations would be 5.1 m/s².
T3,5 고무마개를 0.50 m 줄에 매달아 매끄러운 책상 위에서 돌리며 줄의 장력을 쟀어요. 장력과 진동수의 관계를 찾고, 마개의 질량을 구하세요. 줄이 30 N에서 끊어진다면 1초에 몇 바퀴까지 돌릴 수 있는지, 그때 줄이 끊어지면 마개가 어느 쪽으로 가는지도 답하세요. // A rubber stopper on a 0.50 m string was whirled on a smooth table, and the tension was measured. Find how tension depends on frequency, and find the mass of the stopper. If the string breaks at 30 N, how many turns per second are possible, and which way does the stopper go when it breaks?
~tab [진동수 (Hz)~Frequency (Hz)] | [장력 (N)~Tension (N)] ; 1.0 | 3.95 ; 1.5 | 8.88 ; 2.0 | 15.8 ; 2.5 | 24.7
+ 장력이 진동수의 제곱에 비례함을 보인다 // Shows that tension is proportional to frequency squared
+ 0.20 kg을 구한다 // Finds 0.20 kg
+ 약 2.8 Hz를 구한다 // Finds about 2.8 Hz
+ 원의 접선 방향으로 곧게 간다고 답한다 // States that it moves straight along the tangent
= 진동수가 1.0에서 2.0 Hz로 두 배가 될 때 장력은 3.95에서 15.8 N으로 네 배가 된다. 장력을 진동수의 제곱으로 나누면 모두 3.95로 같으므로 장력은 진동수의 제곱에 비례한다. 줄의 장력이 구심력이므로 T = 4π²mrf²이고, 3.95 = 4π² × m × 0.50에서 m = 0.20 kg이다. 30 N일 때 f² = 30 ÷ 3.95 = 7.6이므로 f = 2.8 Hz, 1초에 2.8바퀴까지이다. 줄이 끊어지면 안쪽으로 당기던 힘이 없어진다. 마개는 그 순간의 속도 방향, 곧 원의 접선 방향으로 곧게 미끄러진다. 바깥으로 튀어 나가는 것이 아니다. 바깥으로 미는 힘은 처음부터 없었기 때문이다. // When the frequency doubles from 1.0 to 2.0 Hz, the tension goes from 3.95 to 15.8 N, four times as much. Tension divided by frequency squared is always 3.95, so tension is proportional to frequency squared. The tension provides the centripetal force, so T = 4π²mrf². From 3.95 = 4π² × m × 0.50, m = 0.20 kg. At 30 N, f² = 30 ÷ 3.95 = 7.6, so f = 2.8 Hz, or 2.8 turns per second. When the string breaks, the inward pull disappears. The stopper slides straight in the direction of its velocity at that moment, along the tangent to the circle. It does not fly directly outward, because there was never any outward force.
C4,1 고속 열차가 앞으로 1.5 m/s²로 빨라질 때, 천장에 매단 장식이 뒤로 기울고 컵 속의 물도 기울었어요. 옆자리의 초등학생이 "귀신이 당겼어요?"라고 물어요. 열차 안과 역에 선 사람의 설명을 견주고, 기운 각도를 구해 넣어 답하세요. (g = 9.8 m/s²) // A high-speed train speeds up at 1.5 m/s². An ornament hanging from the ceiling tilts backward, and so does the water in a cup. A child beside you asks, "Did a ghost pull it?" Compare the explanation of someone in the train with that of someone on the platform, and include the angle of tilt. (g = 9.8 m/s²)
+ 역에서는 줄의 장력이 장식을 앞으로 가속시킨다고 설명한다 // Explains from the platform that the string's tension accelerates the ornament forward
+ 열차 안은 가속하는 비관성 기준틀이라고 말한다 // States that the train is an accelerating, non-inertial frame
+ tan θ = 1.5 ÷ 9.8, 약 8.7°를 구한다 // Finds about 8.7° from tan θ = 1.5 ÷ 9.8
+ 일정한 속력이 되면 똑바로 돌아온다고 예측한다 // Predicts that it hangs straight again at constant speed
= 귀신이 아니라 열차가 빨라졌기 때문이야. 역에 선 사람의 눈으로 보자. 장식은 게을러서 그대로 있고 싶은데 천장이 먼저 앞으로 가 버려. 줄이 비스듬해지면서 장식을 앞으로 끌어 주지. 줄이 당기는 힘의 세로 몫은 무게를 들고, 가로 몫은 장식을 1.5 m/s²로 빨라지게 해. 그래서 tan θ = 1.5 ÷ 9.8, 약 8.7°만큼 기울어. 열차 안의 우리는 열차가 움직이는 줄 모르니까 뒤로 당기는 힘이 있다고 느껴. 빨라지는 곳에서 보기 때문에 생기는 가짜 힘이야. 잘 봐, 속력이 일정해지면 시속 300 km라도 장식은 똑바로 매달릴 거야. // It was not a ghost. It happened because the train is speeding up. Imagine someone watching from the platform. The ornament is lazy and wants to stay as it was, but the ceiling moves forward first. The string tilts and pulls the ornament along. The vertical part of the pull holds its weight, and the horizontal part speeds it up at 1.5 m/s². So tan θ = 1.5 ÷ 9.8, a tilt of about 8.7°. Inside the train, we do not notice our own motion, so we feel as if something pulls backward. It is a pretend force that appears only because we are watching from something that is speeding up. Now watch: when the speed becomes steady, even at 300 km/h, the ornament will hang straight down.
A2,3 눈이 많은 고장의 반지름 120 m인 굽은 길을 안쪽으로 기울이려고 해요. 마찰이 없어도 25 m/s로 돌 수 있는 각도를 구하세요. 얼음 위의 정지 마찰 계수가 0.10이라면 이 각도가 왜 위험한지 설명하고, 8°로 기울였을 때 안전한 가장 큰 속력을 구해 제한 속력을 추천하세요. (g = 9.8 m/s²) // A curve of radius 120 m in a snowy region is to be banked. Find the angle that lets cars turn at 25 m/s with no friction. If the coefficient of static friction on ice is 0.10, explain why this angle is dangerous. Then find the greatest safe speed for a bank of 8° and recommend a speed limit. (g = 9.8 m/s²)
+ tan θ = v² ÷ (rg)로 약 28°를 구한다 // Finds about 28° from tan θ = v² ÷ (rg)
+ 멈추거나 느린 차가 안쪽으로 미끄러진다고 설명한다 // Explains that stopped or slow cars slide down inward
+ 8°에서 약 17 m/s를 구한다 // Finds about 17 m/s at 8°
+ 여유를 둔 제한 속력을 추천한다 // Recommends a limit with a safety margin
= 마찰이 없으면 수직 항력의 가로 성분만 구심력이 되므로 tan θ = 25² ÷ (120 × 9.8) = 0.531, θ = 28°이다. 그러나 얼음에서 차가 멈춰 있을 수 있는 각도는 tan θ = 0.10, 약 5.7°까지이다. 28°라면 눈길에서 천천히 가거나 멈춘 차가 안쪽으로 미끄러진다. 8°로 하면 가장 빠를 때 마찰이 안쪽으로 도와 v² = rg(tan θ + μ) ÷ (1 − μ tan θ) = 1176 × 0.241 ÷ 0.986 = 287, v = 17 m/s, 약 61 km/h이다. 얼음마다 마찰이 다르고 운전자가 속력을 넘기도 하므로 겨울의 제한 속력은 50 km/h로 추천한다. 8°에서도 멈춘 차는 조금 미끄러질 수 있으니 모래를 뿌리고, 멈추지 말라는 표지를 세운다. // With no friction, only the horizontal part of the normal force is centripetal, so tan θ = 25² ÷ (120 × 9.8) = 0.531 and θ = 28°. But on ice, a car can stay at rest only up to tan θ = 0.10, about 5.7°. At 28°, slow or stopped cars would slide down toward the inside. At 8°, friction helps inward at the greatest speed: v² = rg(tan θ + μ) ÷ (1 − μ tan θ) = 1176 × 0.241 ÷ 0.986 = 287, so v = 17 m/s, about 61 km/h. Ice varies and drivers sometimes speed, so I recommend a winter limit of 50 km/h. Even at 8°, a stopped car could slip a little, so the curve should be sanded and have a sign warning drivers not to stop.
A5,4 우주 정거장을 돌려 인공 중력을 만들려고 해요. 반지름 100 m인 정거장의 가장자리에서 9.8 m/s²이 되려면 주기가 얼마여야 하나요? 사람이 어지럽지 않으려면 1분에 2바퀴를 넘지 않아야 해요. 이 조건에 맞는 반지름을 구하고, 반지름을 키우는 것과 중력을 절반으로 하는 것 가운데 하나를 추천하세요. // A space station will spin to create artificial gravity. What period gives 9.8 m/s² at the rim of a station of radius 100 m? To avoid dizziness, it should not exceed 2 turns per minute. Find the radius that meets this limit. Then recommend either a larger radius or half gravity.
+ 약 20초를 구한다 // Finds about 20 s
+ 1분에 약 3바퀴라 너무 빠르다고 판단한다 // Judges that about 3 turns per minute is too fast
+ 약 223 m를 구한다 // Finds about 223 m
+ 바닥이 안쪽으로 미는 힘을 무게로 느낀다고 설명하고 하나를 추천한다 // Explains that the inward push of the floor feels like weight, and recommends one option
= 가장자리의 구심 가속도가 a = 4π²r ÷ T²이므로 T = 2π√(100 ÷ 9.8) = 20 s, 1분에 3.0바퀴이다. 한계인 2바퀴를 넘는다. 2바퀴면 T = 30 s이므로 r = 9.8 × 30² ÷ 4π² = 223 m가 필요하다. 사람은 곧게 가려 하지만 바닥이 계속 안쪽으로 밀어 방향을 바꾼다. 도는 정거장 안에서 보면 이 수직 항력이 무게처럼 느껴진다. 중력을 절반으로 하면 r = 112 m면 된다. 나는 절반 중력을 추천한다. 반지름 223 m인 고리는 재료를 두 배쯤 더 실어 올려야 한다. 절반 중력도 근육과 뼈에 힘을 주고, 물과 음식이 아래로 가게 한다. 다만 절반으로 충분한지는 아직 모르므로 작은 정거장에서 먼저 시험해야 한다. // The centripetal acceleration at the rim is a = 4π²r ÷ T², so T = 2π√(100 ÷ 9.8) = 20 s, or 3.0 turns per minute. That is above the limit of 2. At 2 turns per minute, T = 30 s, so r = 9.8 × 30² ÷ 4π² = 223 m. People tend to move straight, but the floor keeps pushing them inward and turning them. Inside the spinning station, that normal force feels like weight. For half gravity, r = 112 m is enough. I recommend half gravity. A ring of radius 223 m would need about twice as much material launched. Half gravity still loads muscles and bones and makes water and food go down. We do not yet know whether half is enough for health, so it should first be tested on a small station.
@sph4u-c
T3,1 단거리 선수(70 kg)가 출발판을 미는 수평 힘을 쟀어요. 그래프로 충격량과 출발판을 떠날 때의 속력을 구하고, 얻은 운동 에너지와 평균 일률을 구하세요. 이 선수가 출발을 더 빠르게 하려고 0.05초 일찍 발을 떼는 것이 좋을지도 판단하세요. // The horizontal force of a 70 kg sprinter on the starting blocks was measured. Use the graph to find the impulse and the speed when leaving the blocks, and the kinetic energy and average power gained. Judge whether leaving the blocks 0.05 s sooner would help.
~gr [시간 (s)~time (s)] ; [수평 힘 (N)~horizontal force (N)] ; 0,0 0.1,600 0.3,900 0.4,500 0.45,0
+ 넓이로 약 263 N·s를 구한다 // Uses area to find about 263 N·s
+ 약 3.8 m/s를 구한다 // Finds about 3.8 m/s
+ 약 490 J과 1100 W를 구한다 // Finds about 490 J and 1100 W
+ 마지막 0.05초의 충격량이 작음을 근거로 판단한다 // Judges using the small impulse in the last 0.05 s
= 충격량은 그래프 아래 넓이로 30 + 150 + 70 + 12.5 = 262.5 N·s이다. 충격량은 운동량의 변화이므로 v = 262.5 ÷ 70 = 3.75 m/s이다. 운동 에너지는 0.5 × 70 × 3.75² = 492 J이고, 일-에너지 정리에 따라 이만큼의 일을 0.45 s에 했으니 평균 일률은 1090 W이다. 마지막 0.05 s의 충격량은 12.5 N·s로 전체의 5%뿐이다. 일찍 떼면 속력이 0.18 m/s 줄어드는 대신 0.05 s를 번다. 잃은 속력은 다음 걸음에서 땅을 밀어 되찾을 수 있으므로 일찍 떼는 쪽이 조금 유리할 수 있다. 그러나 가운데의 큰 힘까지 줄어들 만큼 서두르면 손해이다. 힘이 가장 큰 구간을 지키는 것이 먼저이다. // Impulse is the area under the graph, 30 + 150 + 70 + 12.5 = 262.5 N·s. It equals the change in momentum, so v = 262.5 ÷ 70 = 3.75 m/s. The kinetic energy is 0.5 × 70 × 3.75² = 492 J. By the work–energy theorem, this much work was done in 0.45 s, so the average power is 1090 W. The last 0.05 s gives only 12.5 N·s, or 5% of the total. Leaving early would cost 0.18 m/s of speed but save 0.05 s. The lost speed can be regained by pushing on the ground in the next step, so leaving early could help a little. But rushing so much that the large force in the middle drops would be a loss. Keeping the strongest part of the push comes first.
T2,1 용수철에 매단 0.50 kg인 수레가 매끄러운 바닥에서 떨려요. 위치에 따른 탄성 위치 에너지 그래프로 용수철 상수, 가장 빠른 속력, 주기를 구하세요. 운동 에너지와 위치 에너지가 같아지는 곳을 구하고, 진폭을 두 배로 하면 에너지, 최고 속력, 주기가 저마다 어떻게 되는지도 예측하세요. // A 0.50 kg cart on a spring oscillates on a smooth floor. Use the graph of elastic potential energy against position to find the spring constant, the greatest speed and the period. Find where kinetic and potential energy are equal. Predict how the energy, greatest speed and period change if the amplitude is doubled.
~gr [위치 (m)~position (m)] ; [탄성 위치 에너지 (J)~elastic potential energy (J)] ; -0.10,1.0 -0.075,0.56 -0.05,0.25 -0.025,0.06 0,0 0.025,0.06 0.05,0.25 0.075,0.56 0.10,1.0
+ k = 200 N/m를 구한다 // Finds k = 200 N/m
+ 2.0 m/s와 약 0.31 s를 구한다 // Finds 2.0 m/s and about 0.31 s
+ 약 ±0.071 m를 구한다 // Finds about ±0.071 m
+ 에너지 4배, 최고 속력 2배, 주기 그대로라고 예측한다 // Predicts 4 times the energy, twice the greatest speed and the same period
= 끝(0.10 m)에서 1.0 J = 0.5 × k × 0.10²이므로 k = 200 N/m이다. 끝에서는 멈추므로 1.0 J이 전체 에너지이고, 가운데에서 모두 운동 에너지가 된다. 0.5 × 0.50 × v² = 1.0에서 v = 2.0 m/s이다. 주기는 2π√(0.50 ÷ 200) = 0.31 s이다. 두 에너지가 같으려면 저마다 0.50 J이어야 하므로 100x² = 0.50, x = ±0.071 m이다. 거리의 절반인 0.05 m가 아니다. 진폭을 두 배로 하면 에너지는 제곱에 비례해 4.0 J, 최고 속력은 두 배인 4.0 m/s가 된다. 갈 길은 두 배이지만 속력도 두 배라 주기는 그대로이다. 이것이 단순 조화 운동을 시계로 쓸 수 있는 까닭이다. // At the end, 0.10 m, 1.0 J = 0.5 × k × 0.10², so k = 200 N/m. The cart stops there, so 1.0 J is the total energy, and at the centre it is all kinetic: 0.5 × 0.50 × v² = 1.0 gives v = 2.0 m/s. The period is 2π√(0.50 ÷ 200) = 0.31 s. For the energies to be equal, each must be 0.50 J, so 100x² = 0.50 and x = ±0.071 m, not half the distance, 0.05 m. If the amplitude doubles, the energy follows its square and becomes 4.0 J, and the greatest speed doubles to 4.0 m/s. The path is twice as long but the speed is twice as great, so the period stays the same. That is why simple harmonic motion can be used in clocks.
C3,4 멈춰 선 두 스케이트 선수(50 kg과 75 kg)가 서로 밀어 50 kg인 선수가 3.0 m/s로 밀려났어요. 관중이 "아무것도 없던 데서 운동이 생겼으니 보존 법칙이 틀렸다"고 해요. 해설자가 되어 운동량과 에너지를 저마다 계산하며 답하세요. // Two skaters at rest, 50 kg and 75 kg, push off each other, and the 50 kg skater moves away at 3.0 m/s. A spectator says, "Motion came from nothing, so conservation laws are wrong." As the commentator, reply with calculations of both momentum and energy.
+ 75 kg인 선수가 반대로 2.0 m/s임을 구한다 // Finds that the 75 kg skater moves at 2.0 m/s the other way
+ 운동량의 합이 0으로 보존됨을 보인다 // Shows that total momentum is still zero
+ 운동 에너지 225 J과 150 J을 구한다 // Finds kinetic energies of 225 J and 150 J
+ 에너지가 근육의 화학 에너지에서 왔다고 설명한다 // Explains that the energy came from chemical energy in the muscles
= 좋은 질문입니다! 먼저 운동량을 보시죠. 처음에는 둘 다 멈춰 있어 0입니다. 민 뒤 50 kg인 선수는 오른쪽으로 150 kg·m/s입니다. 그러면 75 kg인 선수는 왼쪽으로 150, 곧 2.0 m/s로 가야 합니다. 방향이 반대인 두 화살표를 더하면 여전히 0입니다. 운동량은 벡터라 없던 데서 생긴 것이 아니라 비긴 것입니다. 에너지는 다릅니다. 0.5 × 50 × 3.0² = 225 J, 0.5 × 75 × 2.0² = 150 J, 합쳐 375 J이 새로 나타났습니다. 이것은 아침에 먹은 밥, 곧 근육의 화학 에너지가 일을 한 것입니다. 충돌을 거꾸로 돌린 영화와 같지요. 두 법칙 모두 멀쩡합니다. 가벼운 선수가 에너지를 더 많이 가져간 것도 눈여겨보세요. // A great question! Look at momentum first. Both were at rest, so it was zero. After the push, the 50 kg skater has 150 kg·m/s to the right. So the 75 kg skater must have 150 to the left, a speed of 2.0 m/s. Add two arrows in opposite directions, and the total is still zero. Momentum is a vector, so nothing was created. The two cancel. Energy is different. We have 0.5 × 50 × 3.0² = 225 J and 0.5 × 75 × 2.0² = 150 J, so 375 J has appeared. It came from breakfast: chemical energy in their muscles did the work. It is like a film of a collision played backward. Both laws are fine. Notice also that the lighter skater took the larger share of the energy.
A5,1 교차로에서 동쪽으로 가던 차 A(1200 kg)와 북쪽으로 가던 차 B(1800 kg)가 부딪혀 붙은 채, 동에서 북으로 53° 방향으로 12.0 m 미끄러져 멈췄어요. 타이어와 길의 운동 마찰 계수는 0.70이고 제한 속력은 50 km/h예요. 부딪히기 전 두 차의 속력을 구해 누가 과속했는지 판단하고, 판단을 확실히 하려면 무엇을 더 재야 하는지 쓰세요. (g = 9.8 m/s²) // Car A (1200 kg) going east and car B (1800 kg) going north collided at an intersection, locked together and slid 12.0 m at 53° north of east. The coefficient of kinetic friction is 0.70 and the speed limit is 50 km/h. Find both speeds before the crash and judge who was speeding. State what else you would measure to be sure. (g = 9.8 m/s²)
+ 일-에너지 정리로 약 12.8 m/s를 구한다 // Uses the work–energy theorem to find about 12.8 m/s
+ A 약 19 m/s, B 약 17 m/s를 구한다 // Finds about 19 m/s for A and 17 m/s for B
+ 둘 다 약 13.9 m/s를 넘었다고 판단한다 // Judges that both exceeded about 13.9 m/s
+ 마찰 계수의 오차나 충돌 전 브레이크 자국을 말한다 // Mentions uncertainty in friction or skid marks before impact
= 붙은 뒤에는 마찰이 한 일이 운동 에너지를 없앤다. μmgd = 0.5mv²에서 v = √(2 × 0.70 × 9.8 × 12.0) = 12.8 m/s이다. 부딪히는 짧은 순간에는 마찰의 충격량이 작으므로 두 방향의 운동량이 보존된다. 전체 운동량은 3000 × 12.8 = 38 500 kg·m/s이다. 동쪽은 38 500 cos 53° = 23 200 = 1200 × v이므로 A는 19 m/s(약 70 km/h), 북쪽은 38 500 sin 53° = 30 700 = 1800 × v이므로 B는 17 m/s(약 61 km/h)이다. 50 km/h는 13.9 m/s이니 둘 다 과속했고 A가 더 심했다. 충돌에서 에너지는 보존되지 않으므로 에너지로 처음 속력을 구하면 안 된다. 마찰 계수를 그날의 길에서 다시 재고, 부딪히기 전 브레이크 자국도 살펴야 한다. // After they lock together, friction does work that removes the kinetic energy. From μmgd = 0.5mv², v = √(2 × 0.70 × 9.8 × 12.0) = 12.8 m/s. During the brief crash, the impulse of friction is small, so momentum is conserved in both directions. The total is 3000 × 12.8 = 38 500 kg·m/s. East: 38 500 cos 53° = 23 200 = 1200 × v, so A was going 19 m/s, about 70 km/h. North: 38 500 sin 53° = 30 700 = 1800 × v, so B was going 17 m/s, about 61 km/h. The limit is 13.9 m/s, so both were speeding, and A more so. Energy is not conserved in the crash, so it must not be used to find the first speeds. The friction coefficient should be measured on the same road surface, and any skid marks before impact should be checked.
A1,3 고속도로가 갈라지는 곳에 놓을 충격 흡수 장치를 골라요. 1500 kg인 차가 25 m/s로 부딪혀요. 콘크리트 벽(0.50 m에서 멈춤), 물통 줄(5.0 m), 되돌려 튕기는 고무벽(1.0 m에서 멈춘 뒤 10 m/s로 튕김)을 견주세요. 저마다 평균 힘을 구하고 하나를 추천하세요. 사람은 약 20 g까지 짧게 견딜 수 있어요. // You must choose a crash barrier for a highway fork. A 1500 kg car hits at 25 m/s. Compare a concrete wall (stops in 0.50 m), a row of water barrels (5.0 m) and a bouncy rubber wall (stops in 1.0 m, then throws the car back at 10 m/s). Find the average stopping force for each and recommend one. People can briefly survive about 20 g.
+ 운동 에너지 약 469 kJ를 구한다 // Finds about 469 kJ of kinetic energy
+ 약 938, 94, 469 kN을 구한다 // Finds about 938, 94 and 469 kN
+ 가속도 약 64, 6.4, 32 g를 견준다 // Compares about 64, 6.4 and 32 g
+ 튕기면 운동량의 변화가 커지고 뒤차가 위험하다고 설명한다 // Explains that rebound adds momentum change and endangers following cars
= 운동 에너지는 0.5 × 1500 × 25² = 469 kJ이고, 멈추려면 장치가 이만큼 일을 해야 한다. 평균 힘은 에너지를 거리로 나누어 콘크리트 938 kN, 물통 94 kN, 고무 469 kN이다. 가속도는 힘을 질량으로 나누면 625, 62.5, 313 m/s², 곧 64 g, 6.4 g, 32 g이다. 20 g보다 작은 것은 물통뿐이다. 고무벽은 부드러워 보여도 튕겨 낼 때 운동량을 더 바꾼다. 충격량이 1500 × 25 = 37 500이 아니라 1500 × 35 = 52 500 N·s가 되어 힘을 더 오래 받고, 차가 길로 되돌아가 뒤차와 또 부딪힌다. 물통 줄을 추천한다. 물이 튀며 에너지를 가져가 되튕기지 않는다. 캐나다의 겨울에는 얼어 돌처럼 되므로 소금물이나 모래를 채워야 한다. // The kinetic energy is 0.5 × 1500 × 25² = 469 kJ, and the barrier must do this much work. Dividing by distance gives average forces of 938 kN for concrete, 94 kN for barrels and 469 kN for rubber. Dividing by mass gives 625, 62.5 and 313 m/s², or 64 g, 6.4 g and 32 g. Only the barrels are below 20 g. The rubber wall looks soft, but throwing the car back changes its momentum more. The impulse is 1500 × 35 = 52 500 N·s and not 1500 × 25 = 37 500, so the force acts for longer, and the car returns to the road and may be hit again. I recommend the barrels. The splashing water carries energy away, so there is no rebound. In a Canadian winter plain water would freeze as hard as rock, so they should be filled with salt water or sand.
@sph4u-d
T3,2 간격 5.0 mm인 두 평행판 사이에 기름방울을 띄워 멈추게 했어요. 저마다 전하를 구하고, 세 값에서 어떤 규칙을 찾을 수 있는지 쓰세요. 2번 방울이 X선을 맞아 갑자기 위로 올라가기 시작했다면 무슨 일이 생긴 것인지도 추리하세요. (g = 9.8 N/kg) // Oil drops were held still between two parallel plates 5.0 mm apart. Find the charge on each drop and describe the pattern in the three values. If drop 2 suddenly starts to rise after an X-ray hits it, infer what happened. (g = 9.8 N/kg)
~tab [방울~Drop] | [질량 (kg)~Mass (kg)] | [멈추게 한 전압 (V)~Voltage to hold it still (V)] ; 1 | 3.27 × 10⁻¹⁵ | 500 ; 2 | 4.90 × 10⁻¹⁵ | 500 ; 3 | 6.53 × 10⁻¹⁵ | 400
+ qV/d = mg를 세운다 // Sets up qV/d = mg
+ 3.2, 4.8, 8.0 × 10^-19 C을 구한다 // Finds 3.2, 4.8 and 8.0 × 10^-19 C
+ 모두 1.6 × 10^-19 C의 정수배라고 찾는다 // Finds that all are whole multiples of 1.6 × 10^-19 C
+ 전하가 늘어 전기력이 무게보다 커졌다고 추리한다 // Infers that the charge increased, so the electric force exceeds the weight
= 멈춰 있으면 전기력과 무게가 같으므로 qV/d = mg, q = mgd/V이다. 1번은 3.27 × 10^-15 × 9.8 × 0.0050 ÷ 500 = 3.2 × 10^-19 C, 2번은 4.8 × 10^-19 C, 3번은 8.0 × 10^-19 C이다. 셋은 1.6 × 10^-19 C의 2배, 3배, 5배이다. 그 사이의 값은 없으므로 전하는 물처럼 이어진 것이 아니라 똑같은 작은 덩어리로 되어 있다. 그 덩어리가 전자 하나의 전하이다. 2번 방울이 올라가기 시작한 것은 위로 당기는 전기력이 무게보다 커졌다는 뜻이다. X선이 방울이나 둘레의 공기를 이온으로 만들어 방울이 전자 하나를 더 얻었을 것이다. 전하가 3배에서 4배가 되면 힘은 3분의 4가 된다. // At rest, the electric force equals the weight, so qV/d = mg and q = mgd/V. For drop 1, 3.27 × 10^-15 × 9.8 × 0.0050 ÷ 500 = 3.2 × 10^-19 C. Drop 2 has 4.8 × 10^-19 C and drop 3 has 8.0 × 10^-19 C. These are 2, 3 and 5 times 1.6 × 10^-19 C, with nothing in between. So charge is not continuous like water but comes in equal small packets, each the charge of one electron. When drop 2 starts to rise, the upward electric force has become greater than its weight. The X-ray probably ionized the drop or the air around it, and the drop gained one more electron. If its charge went from 3 units to 4, the force became 4/3 as large.
C3,4 가속기 연구소를 찾은 중학생에게 "전기장과 자기장은 입자에게 저마다 무슨 일을 하나요?"를 설명하는 원고를 쓰세요. 자기장이 입자의 속력을 바꾸지 못하는 까닭, 입자가 원을 그리는 까닭, 더 빠른 입자를 돌리려면 왜 더 센 자석이나 더 큰 고리가 필요한지를 담으세요. // Write a script for middle school students visiting an accelerator, explaining what electric and magnetic fields each do to a particle. Include why a magnetic field cannot change the speed, why the particle moves in a circle, and why faster particles need stronger magnets or a larger ring.
+ 전기장은 전하를 밀어 에너지를 준다고 설명한다 // Explains that an electric field pushes a charge and gives it energy
+ 자기력은 움직임에 수직이라 일을 하지 않는다고 설명한다 // Explains that magnetic force is perpendicular to motion and does no work
+ 늘 옆으로 당겨 원을 그린다고 말한다 // States that a constant sideways pull makes a circle
+ r = mv/(qB)로 더 센 자석이나 큰 고리를 설명한다 // Uses r = mv/(qB) to explain stronger magnets or larger rings
= 여러분, 그네를 떠올려 보세요. 뒤에서 밀면 빨라지죠? 전기장이 하는 일이 그것입니다. 전하를 띤 입자를 앞으로 밀어 에너지를 줍니다. 자기장은 다릅니다. 언제나 입자가 가는 방향의 바로 옆에서 당깁니다. 끈에 매단 공을 돌릴 때 끈이 공을 옆으로 당기는 것과 같아요. 공은 방향이 바뀌지만 빨라지지는 않지요. 가는 쪽으로 미는 힘이 조금도 없으니까요. 계속 옆으로 당기면 길이 휘고 휘어 원이 됩니다. 입자가 빠를수록 곧게 가려는 고집이 세서 덜 휩니다. 원의 반지름은 r = mv/(qB)입니다. 그래서 더 빠른 입자를 가두려면 자석 B를 세게 하거나 고리 r을 크게 해야 합니다. 어떤 고리는 도시만큼 크답니다. // Think of a swing. If someone pushes from behind, it goes faster. That is what an electric field does. It pushes a charged particle forward and gives it energy. A magnetic field is different. It always pulls from the side, at right angles to the way the particle is going. It is like whirling a ball on a string. The string pulls the ball sideways, so its direction changes, but it does not speed up, because nothing pushes it along its path. Keep pulling sideways, and the path bends round into a circle. The faster a particle is, the more it insists on going straight, so it bends less. The radius of the circle is r = mv/(qB). To hold faster particles, we need a stronger magnet, B, or a larger ring, r. Some rings are as big as a city.
A1,4 달 기지에서 캔 재료를 로켓 없이 전자기 발사대로 쏘려고 해요. 달의 겉을 스치듯 도는 궤도의 속력을 구하고, 길이 1000 m인 발사대에서 10 kg인 짐을 이 속력으로 쏘는 데 필요한 힘을 구하세요. 짐이 붙은 0.50 m 도체에 2.0 T의 자기장이 걸린다면 전류는 얼마여야 하나요? 이 발사대로 사람도 쏠 수 있을지 판단하세요. (달 7.35 × 10^22 kg, 1.74 × 10^6 m, G = 6.67 × 10^-11) // A Moon base wants to launch mined material with an electromagnetic track and no rockets. Find the speed of an orbit just above the Moon's surface, and the force needed to launch a 10 kg load at this speed from a 1000 m track. If the load sits on a 0.50 m conductor in a 2.0 T field, what current is needed? Judge whether people could be launched this way. (Moon 7.35 × 10^22 kg, 1.74 × 10^6 m, G = 6.67 × 10^-11)
+ 약 1680 m/s를 구한다 // Finds about 1680 m/s
+ 약 14 000 N을 구한다 // Finds about 14 000 N
+ 약 14 000 A를 구한다 // Finds about 14 000 A
+ 약 144 g라 사람은 안 되고, 공기가 없는 달이라 짐은 된다고 판단한다 // Judges that about 144 g rules out people, while the airless Moon suits cargo
= 중력이 구심력이므로 v = √(GM/r) = √(6.67 × 10^-11 × 7.35 × 10^22 ÷ (1.74 × 10^6)) = 1680 m/s이다. 1000 m에서 이 속력에 이르려면 a = v² ÷ 2d = 1410 m/s²이고, 힘은 10 × 1410 = 14 100 N이다. 도체가 받는 힘은 F = BIL이므로 I = 14 100 ÷ (2.0 × 0.50) = 14 100 A이다. 매우 큰 전류이지만 1.2초쯤이면 되므로 전기를 모아 두었다가 한꺼번에 흘리면 가능하다. 가속도는 144 g라서 사람은 살아남을 수 없다. 4 g로 줄이려면 발사대가 36 km나 되어야 한다. 돌이나 금속 같은 짐이라면 좋은 방법이다. 달에는 공기가 없어 땅 가까이에서 이만큼 빨라도 타거나 느려지지 않는다. 지구에서는 할 수 없는 일이다. // Gravity is the centripetal force, so v = √(GM/r) = √(6.67 × 10^-11 × 7.35 × 10^22 ÷ (1.74 × 10^6)) = 1680 m/s. To reach this in 1000 m, a = v² ÷ 2d = 1410 m/s², and the force is 10 × 1410 = 14 100 N. The force on a conductor is F = BIL, so I = 14 100 ÷ (2.0 × 0.50) = 14 100 A. That is a huge current, but it lasts only about 1.2 s, so energy could be stored and released all at once. The acceleration is 144 g, which no person could survive. To reduce it to 4 g, the track would have to be 36 km long. For cargo such as rock or metal, it is a good method. The Moon has no air, so nothing burns or slows down even at this speed near the ground. That would be impossible on Earth.
@sph4u-e
T1,2 간격이 다른 이중 슬릿에 같은 레이저를 비추고 2.0 m 떨어진 벽에서 밝은 무늬 사이의 거리를 쟀어요. 두 양의 관계를 찾고 레이저의 파장을 구하세요. 전체를 물(n = 1.33)에 담그면 첫 번째 간격은 얼마가 되는지, 까닭과 함께 예측하세요. // The same laser was shone on double slits with different spacings, and the distance between bright fringes was measured on a wall 2.0 m away. Find how the two quantities are related, and find the wavelength. Predict, with a reason, the first fringe spacing if the whole setup were placed in water (n = 1.33).
~tab [슬릿의 간격 d (mm)~Slit separation d (mm)] | [무늬 사이 Δx (mm)~Fringe spacing Δx (mm)] ; 0.10 | 12.7 ; 0.20 | 6.3 ; 0.40 | 3.2 ; 0.50 | 2.5
+ d × Δx가 일정해 반비례함을 보인다 // Shows that d × Δx is constant, so they are inversely proportional
+ 약 630 nm를 구한다 // Finds about 630 nm
+ 물속에서 파장이 약 475 nm로 준다고 설명한다 // Explains that the wavelength in water falls to about 475 nm
+ 약 9.5 mm라고 예측한다 // Predicts about 9.5 mm
= d × Δx는 1.27, 1.26, 1.28, 1.25 mm²로 거의 같으므로 둘은 반비례한다. 슬릿이 좁을수록 같은 경로 차를 만들려면 더 크게 벌어져야 하기 때문이다. Δx = λL/d에서 λ = d × Δx ÷ L = 1.265 × 10^-6 ÷ 2.0 = 6.3 × 10^-7 m, 약 630 nm로 붉은빛이다. 밝은 무늬는 두 길의 경로 차가 파장의 정수배인 곳에 생긴다. 물속에서는 빛의 속력이 1.33분의 1이 되지만 진동수는 레이저가 정하므로 그대로이고, 파장이 630 ÷ 1.33 = 475 nm로 짧아진다. 무늬 사이도 파장에 비례하므로 12.7 ÷ 1.33 = 9.5 mm로 좁아진다. // The product d × Δx is 1.27, 1.26, 1.28 and 1.25 mm², almost constant, so the two are inversely proportional. The closer the slits, the wider the angle needed for the same path difference. From Δx = λL/d, λ = d × Δx ÷ L = 1.265 × 10^-6 ÷ 2.0 = 6.3 × 10^-7 m, about 630 nm, which is red light. Bright fringes form where the path difference is a whole number of wavelengths. In water, light travels 1.33 times more slowly, but the laser sets the frequency, which does not change, so the wavelength shortens to 630 ÷ 1.33 = 475 nm. The fringe spacing is proportional to wavelength, so it narrows to 12.7 ÷ 1.33 = 9.5 mm.
C3,5 할아버지의 라디오 안테나를 눕히면 소리가 작아지고 세우면 커져요. 전자기파가 어떻게 만들어지는지, 안테나를 세우면 왜 잘 들리는지를 편광 선글라스와 울타리 사이의 밧줄에 빗대어 설명하는 글을 쓰세요. 방송국의 안테나도 세로로 서 있어요. // Your grandfather's radio gets quieter when its antenna is laid flat and louder when it stands up. Write an explanation of how electromagnetic waves are made and why an upright antenna works better, using polarized sunglasses and a rope through a fence as comparisons. The station's antenna is also vertical.
+ 안테나에서 전자가 떨려 전자기파를 만든다고 설명한다 // Explains that oscillating electrons in the antenna make the wave
+ 전기장이 세로로 떠는 편광된 횡파라고 말한다 // States that it is a transverse wave polarized with a vertical electric field
+ 세운 안테나의 전자가 긴 방향으로 밀려 전류가 크다고 설명한다 // Explains that electrons in an upright antenna are driven along its length
+ 울타리나 선글라스와의 비유를 바르게 쓴다 // Uses the fence or sunglasses comparison correctly
= 할아버지, 방송국의 세로 안테나 속에서는 전자가 1초에 수백만 번 위아래로 떨어요. 떨리는 전하는 둘레의 전기장을 흔들고, 그 흔들림이 자기장을 만들고, 둘이 서로를 만들며 빛의 속력으로 퍼져요. 이것이 전파예요. 전파의 전기장은 전자가 떤 대로 위아래로 떨어요. 밧줄을 세로 울타리 사이로 위아래로 흔들면 잘 지나가지만, 옆으로 흔들면 막히죠? 편광 선글라스가 한 방향의 떨림만 받아들이는 것도 같은 까닭이에요. 안테나를 세우면 그 속의 전자가 전기장에 밀려 긴 막대를 따라 오르내리니 전류가 커요. 눕히면 막대의 굵기만큼밖에 움직이지 못해 소리가 작아요. 안테나를 방송국과 나란히 세워 주세요. // Grandpa, inside the station's vertical antenna, electrons shake up and down millions of times a second. Shaking charges disturb the electric field around them, that disturbance makes a magnetic field, and the two keep creating each other as they spread out at the speed of light. That is a radio wave. Its electric field shakes up and down, just as the electrons did. If you shake a rope up and down through a fence with vertical gaps, the wave gets through, but if you shake it sideways, it is blocked. Polarized sunglasses also accept only one direction of vibration. When your antenna is upright, the field pushes its electrons up and down along the whole rod, giving a large current. When it is flat, they can move only across the thin rod, and the sound is weak. So stand it up to match the station.
A1,2 "망원경으로 달에 남은 착륙선(폭 4 m)을 찍어 보여 달라"는 요청이 왔어요. 회절 때문에 구별할 수 있는 가장 작은 각도는 약 1.22λ/D예요. 달까지 3.84 × 10^8 m, 빛의 파장 500 nm일 때 지름 2.4 m 우주 망원경이 구별할 수 있는 크기를 구하고, 착륙선을 보려면 지름이 얼마여야 하는지 구하세요. 큰 망원경 하나, 떨어진 망원경 여러 대를 잇기, 달 궤도의 작은 카메라 가운데 하나를 추천하세요. // You are asked to photograph a lander, 4 m wide, left on the Moon. Diffraction limits the smallest angle that can be resolved to about 1.22λ/D. The Moon is 3.84 × 10^8 m away and the light is 500 nm. Find the smallest size a 2.4 m space telescope can resolve and the diameter needed to see the lander. Recommend one: a single large telescope, several linked telescopes or a small camera orbiting the Moon.
+ 약 2.5 × 10^-7 rad과 98 m를 구한다 // Finds about 2.5 × 10^-7 rad and 98 m
+ 약 59 m를 구한다 // Finds about 59 m
+ 떨어진 망원경은 빛의 경로 차를 맞추어 간섭시켜야 한다고 설명한다 // Explains that linked telescopes must match path differences so the light interferes
+ 가까이 가면 큰 각도가 됨을 근거로 추천한다 // Recommends based on the larger angle seen from close up
= 가장 작은 각도는 1.22 × 5.00 × 10^-7 ÷ 2.4 = 2.5 × 10^-7 rad이고, 달에서는 2.5 × 10^-7 × 3.84 × 10^8 = 98 m이다. 4 m인 착륙선은 점으로도 가를 수 없다. 렌즈가 나쁜 것이 아니라 빛이 구멍을 지나며 퍼지기 때문이다. 4 m를 보려면 각도가 1.04 × 10^-8 rad이므로 D = 59 m가 필요한데, 그런 거울은 아직 없다. 여러 대를 이으면 떨어진 거리만큼 큰 망원경처럼 보이지만, 저마다의 빛을 파장보다 훨씬 작은 경로 차로 맞추어 간섭시켜야 해 매우 어렵다. 달에서 50 km 위를 도는 카메라라면 4 m의 각도가 8 × 10^-5 rad이라 지름 1 cm 렌즈로도 보인다. 값도 훨씬 싸므로 궤도 카메라를 추천한다. // The smallest angle is 1.22 × 5.00 × 10^-7 ÷ 2.4 = 2.5 × 10^-7 rad, which on the Moon is 2.5 × 10^-7 × 3.84 × 10^8 = 98 m. A 4 m lander cannot be made out at all. The lens is not poor. Light simply spreads as it passes through any opening. To see 4 m, the angle is 1.04 × 10^-8 rad, so D = 59 m, and no such mirror exists yet. Linked telescopes act like one as wide as the distance between them, but their light must be combined with path differences matched to far less than a wavelength, which is very hard. From a camera 50 km above the Moon, 4 m covers an angle of 8 × 10^-5 rad, so even a 1 cm lens would do. It is also far cheaper, so I recommend the orbiting camera.
@sph4u-f
T4,5 전자를 전압 V로 가속해 얇은 흑연에 쏘니 형광판에 동그란 고리 무늬가 생겼어요. 전압마다 전자의 물질파 파장을 구하고 고리의 반지름과 견주세요. 이 실험이 무엇의 증거인지, 전자를 하나씩 천천히 쏘아도 오래 모으면 같은 고리가 생기는 것이 무엇을 뜻하는지 설명하세요. (h = 6.63 × 10^-34 J·s, 전자 9.11 × 10^-31 kg) // Electrons accelerated through a voltage V were fired at thin graphite, and a ring appeared on a fluorescent screen. Find the matter wavelength at each voltage and compare it with the ring radius. Explain what this is evidence for, and what it means that the same rings build up even when electrons are sent one at a time. (h = 6.63 × 10^-34 J·s, electron 9.11 × 10^-31 kg)
~tab [전압 (V)~Voltage (V)] | [고리의 반지름 (cm)~Ring radius (cm)] ; 1000 | 3.64 ; 2000 | 2.58 ; 4000 | 1.82
+ λ = h/√(2meV)로 0.0388 nm를 구한다 // Uses λ = h/√(2meV) to find 0.0388 nm
+ 0.0274와 0.0194 nm를 구하고 반지름과 비례함을 보인다 // Finds 0.0274 and 0.0194 nm and shows proportion to radius
+ 회절은 파동의 성질이라 물질파의 증거라고 설명한다 // Explains that diffraction is a wave property, so this is evidence for matter waves
+ 전자 하나하나가 확률의 파동을 따른다고 해석한다 // Interprets that each electron follows a wave of probability
= 1000 V에서 운동량은 √(2 × 9.11 × 10^-31 × 1.60 × 10^-16) = 1.71 × 10^-23 kg·m/s이고 λ = 6.63 × 10^-34 ÷ (1.71 × 10^-23) = 0.0388 nm이다. 전압이 두 배, 네 배가 되면 √2, 2로 나누어 0.0274, 0.0194 nm이다. 반지름을 파장으로 나누면 셋 모두 약 94로 같으므로 반지름은 파장에 비례한다. 이것은 회절에서 나타나는 규칙이다. 전자가 알갱이이기만 하다면 전압을 높여도 고리가 생길 까닭이 없다. 흑연의 원자 간격이 격자가 되어 전자의 파동이 간섭한 것이니 드브로이의 물질파가 옳다는 증거이다. 하나씩 쏘면 점은 하나씩 찍히지만 쌓이면 고리가 된다. 전자끼리 부딪혀 생긴 무늬가 아니라, 전자 하나하나가 어디에 닿을지의 확률이 파동으로 정해진다는 뜻이다. // At 1000 V, the momentum is √(2 × 9.11 × 10^-31 × 1.60 × 10^-16) = 1.71 × 10^-23 kg·m/s, so λ = 6.63 × 10^-34 ÷ (1.71 × 10^-23) = 0.0388 nm. At two and four times the voltage, divide by √2 and 2 to get 0.0274 and 0.0194 nm. Radius divided by wavelength is about 94 for all three, so the radius is proportional to the wavelength, as in diffraction. If electrons were only particles, there would be no reason for rings. The rows of atoms in graphite act as a grating and the electron waves interfere, so this is evidence for de Broglie's matter waves. Sent one at a time, each electron makes a single dot, but together the dots build rings. The pattern does not come from electrons bumping into one another. The chance of where each single electron lands is set by a wave.
C1,2 "엔진을 더 오래 켜면 언젠가 빛보다 빨라지지 않나요?"라는 초등학생의 편지에 답장을 쓰세요. 질량 1 kg인 물체의 운동 에너지를 0.90c, 0.99c, 0.999c에서 mc²의 배수로 구해 넣고, 에너지가 어디로 가는지 설명하세요. // Reply to a child's letter that asks, "If you leave the engine on long enough, won't you go faster than light?" Include the kinetic energy of a 1 kg object at 0.90c, 0.99c and 0.999c as a multiple of mc², and explain where the energy goes.
+ γ = 2.29, 7.09, 22.4를 구한다 // Finds γ = 2.29, 7.09 and 22.4
+ 운동 에너지 1.29, 6.09, 21.4 mc²을 구한다 // Finds kinetic energies of 1.29, 6.09 and 21.4 mc²
+ c에 가까울수록 에너지가 끝없이 커진다고 설명한다 // Explains that the energy grows without limit near c
+ 넣은 에너지가 속력이 아닌 운동량과 에너지로 쌓인다고 쉽게 설명한다 // Explains simply that added energy raises momentum and energy, not much speed
= 멋진 질문이에요! 자전거는 두 배로 밀면 더 빨라지죠. 그런데 우주선이 빛만큼 빨라지면 이야기가 달라져요. 1 kg짜리 물건을 빛의 90%로 만드는 데 드는 에너지를 재 보면 mc²의 1.29배예요. 99%로 만들려면 6.09배, 99.9%로 만들려면 21.4배가 필요해요. 속력은 고작 0.9%만 늘었는데 에너지는 세 배 넘게 들었지요? 100%에 가까워질수록 필요한 에너지는 끝없이 커져요. 온 우주의 연료를 다 태워도 모자라요. 그럼 넣은 에너지는 어디로 갈까요? 사라지지 않고 물건의 운동량과 에너지로 쌓여요. 그래서 부딪히면 훨씬 세지만 거의 더 빨라지지는 않아요. 빛은 질량이 없어서 처음부터 그 속력으로만 달린답니다. // What a great question! If you push a bicycle twice as hard, it goes faster. But when a spaceship gets close to the speed of light, the story changes. The energy to bring a 1 kg object to 90% of light speed is 1.29 times mc². For 99% it is 6.09 times, and for 99.9% it is 21.4 times. The speed went up by only 0.9%, but the energy more than tripled! As you get closer to 100%, the energy needed grows without end. Burning all the fuel in the universe would not be enough. So where does the energy go? It does not vanish. It is stored as momentum and energy of the object, so it would hit much harder, but it hardly goes any faster. Light has no mass, so it always travels at exactly that speed.
A1,2 질량 1.0 × 10^5 kg인 우주선을 0.80c로 보내 4.24광년 떨어진 별까지 가자는 계획이 있어요. 지구와 우주선의 시계로 저마다 걸리는 시간을 구하고, 우주선에 필요한 운동 에너지를 사람들이 한 해 동안 쓰는 에너지(약 6 × 10^20 J)와 견주세요. 물질-반물질 연료를 쓴다면 가장 적게 몇 kg이 필요한지 구하고, 계획을 평가하세요. // A plan would send a 1.0 × 10^5 kg spacecraft at 0.80c to a star 4.24 light-years away. Find the travel time by clocks on Earth and on the ship. Compare the kinetic energy needed with the energy humans use in a year, about 6 × 10^20 J. If matter–antimatter fuel is used, find the least mass needed, and evaluate the plan.
+ 5.3년과 3.2년을 구한다 // Finds 5.3 years and 3.2 years
+ 약 6.0 × 10^21 J, 약 10년치를 구한다 // Finds about 6.0 × 10^21 J, about 10 years of use
+ E = mc²로 약 6.7 × 10^4 kg을 구한다 // Uses E = mc² to find about 6.7 × 10^4 kg
+ 멈출 연료, 반물질의 양, 더 작은 탐사선 같은 근거로 평가한다 // Evaluates using fuel to stop, antimatter supply or a smaller probe
= 지구에서 보면 4.24 ÷ 0.80 = 5.3년이다. γ = 1 ÷ √(1 − 0.64) = 1.67이므로 우주선의 시계로는 5.3 ÷ 1.67 = 3.2년이다. 탄 사람에게는 거리가 2.5광년으로 줄어 보인다. 운동 에너지는 (γ − 1)mc² = 0.667 × 1.0 × 10^5 × 9.0 × 10^16 = 6.0 × 10^21 J로 온 인류가 10년 쓰는 양이다. 물질과 반물질이 모두 에너지가 된다고 해도 6.0 × 10^21 ÷ (9.0 × 10^16) = 6.7 × 10^4 kg이 필요하고 그 절반이 반물질이다. 지금까지 만든 반물질은 1 g에도 훨씬 못 미친다. 도착해서 멈추려면 또 그만큼이 들고, 연료를 싣고 가속하는 몫까지 치면 훨씬 많다. 지금은 할 수 없는 계획이다. 대신 몇 g짜리 탐사선을 땅의 레이저로 밀어 보내는 것이 현실적이다. // From Earth, the trip takes 4.24 ÷ 0.80 = 5.3 years. Since γ = 1 ÷ √(1 − 0.64) = 1.67, the ship's clock shows 5.3 ÷ 1.67 = 3.2 years. To the crew, the distance shrinks to 2.5 light-years. The kinetic energy is (γ − 1)mc² = 0.667 × 1.0 × 10^5 × 9.0 × 10^16 = 6.0 × 10^21 J, about ten years of energy use for all humanity. Even if matter and antimatter turned completely into energy, it would take 6.0 × 10^21 ÷ (9.0 × 10^16) = 6.7 × 10^4 kg, half of it antimatter. All the antimatter ever made is far less than 1 g. Stopping at the star would take as much again, and far more once the fuel's own mass is included. The plan is not possible today. Pushing a probe of a few grams with lasers from the ground is more realistic.
`);
