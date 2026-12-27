/* 11학년 물리: 핵심 개념별 자세한 설명과 예제 */
(globalThis.SCI = globalThis.SCI || []).push(String.raw`
@sph3u-b 3
#1
+ 방향은 [동], [북 30° 동]처럼 대괄호로 써요. 반대 방향은 음수로 둬요. // Write directions in brackets, such as [E] or [N30°E]. Treat the opposite direction as negative.
+ 서로 직각인 변위는 피타고라스 정리로 합쳐요. // Combine displacements at right angles with the Pythagorean theorem.
E 동쪽 40 m, 북쪽 30 m를 걸었어요. 거리와 변위는? // You walk 40 m east then 30 m north. Find the distance and displacement.
> 거리: 40 + 30 = 70 m ;; 동쪽과 북쪽은 직각이라 변위는 직각삼각형의 빗변이에요: √(40² + 30²) = 50 m ;; 방향: tan θ = 30 ÷ 40 → 동쪽에서 북으로 37° // distance: 40 + 30 = 70 m ;; East and north are at right angles, so the displacement is the hypotenuse: √(40² + 30²) = 50 m ;; direction: tan θ = 30 ÷ 40, so 37° north of east
E 트랙 400 m를 80초에 한 바퀴 돌았어요. 평균 속력과 평균 속도는? // You run one 400 m lap in 80 s. Find average speed and velocity.
> 평균 속력: 400 ÷ 80 = 5.0 m/s ;; 제자리로 왔으니 변위 0 → 평균 속도 0 // average speed: 400 ÷ 80 = 5.0 m/s ;; You end where you began: displacement 0, velocity 0
E 스칼라와 벡터로 나누세요: 시간, 힘, 질량, 변위, 속력. // Sort as scalar or vector: time, force, mass, displacement, speed.
> 방향이 필요한지 물어요. ;; 벡터: 힘, 변위 ;; 스칼라: 시간, 질량, 속력 // Ask if a direction is needed. ;; Vector: force, displacement ;; Scalar: time, mass, speed
#2
+ 기울기는 세로 변화 ÷ 가로 변화예요. 위치-시간 그래프에서는 m ÷ s라서 속도, 속도-시간 그래프에서는 m/s ÷ s라서 가속도가 돼요. // Slope is rise ÷ run. On a position-time graph that is m ÷ s, a velocity. On a velocity-time graph it is m/s ÷ s, an acceleration.
+ 속도와 가속도의 부호가 같으면 빨라지고, 다르면 느려져요. // Same signs for velocity and acceleration means speeding up; opposite signs means slowing.
E 자전거가 4.0초 동안 2.0 m/s에서 10 m/s로 빨라졌어요. 가속도는? // A bike goes from 2.0 m/s to 10 m/s in 4.0 s. Find its acceleration.
> a = {10 − 2.0|4.0} ;; 2.0 m/s² [앞] // a = {10 − 2.0|4.0} ;; 2.0 m/s² [forward]
E 속도-시간 그래프가 0초 0 m/s에서 5초 20 m/s까지 곧게 오르고, 10초까지 20 m/s예요. 변위는? // A v–t graph rises straight from 0 to 20 m/s in 5 s, then stays at 20 m/s until 10 s. Find the displacement.
> 속도-시간 그래프 아래의 넓이가 변위예요(속도 × 시간). 삼각형: ½ × 5 × 20 = 50 m ;; 직사각형: 5 × 20 = 100 m ;; 더하면 150 m // The area under a velocity-time graph is the displacement (velocity × time). Triangle: ½ × 5 × 20 = 50 m ;; rectangle: 5 × 20 = 100 m ;; total 150 m
E 위로 던진 공이 가장 높은 곳에 있을 때 속도와 가속도는? // What are a ball's velocity and acceleration at the top of its flight?
> 잠깐 멈추므로 속도는 0이에요. ;; 중력은 계속 당겨요. ;; 가속도는 9.8 m/s² [아래] // It stops for an instant: velocity 0. ;; Gravity never stops pulling. ;; Acceleration is 9.8 m/s² [down].
#3
+ 이 식들은 가속도가 일정할 때만 쓸 수 있어요. // These equations work only when acceleration is constant.
+ 단위부터 맞춰요. km/h를 3.6으로 나누면 m/s예요. // Fix units first: divide km/h by 3.6 to get m/s.
E 90 km/h로 가던 차가 5.0 m/s²로 멈춰요. 정지 거리는? // A car at 90 km/h brakes at 5.0 m/s². Find the stopping distance.
> 90 ÷ 3.6 = 25 m/s ;; 시간을 모르니 시간이 없는 식 v₂² = v₁² + 2aΔd를 골라요. 느려지므로 a는 음수예요: 0 = 25² + 2(−5.0)Δd ;; Δd = 625 ÷ 10 = 62.5 m // 90 ÷ 3.6 = 25 m/s ;; Time is unknown, so choose the formula without it, v₂² = v₁² + 2aΔd. The car slows, so a is negative: 0 = 25² + 2(−5.0)Δd ;; Δd = 625 ÷ 10 = 62.5 m
E 절벽에서 돌을 가만히 놓으니 2.5초 뒤 물에 닿았어요. 높이는? // A stone dropped from a cliff hits water after 2.5 s. How high is the cliff?
> v₁ = 0, a = 9.8 m/s² ;; Δd = ½ × 9.8 × 2.5² = 31 m // v₁ = 0, a = 9.8 m/s² ;; Δd = ½ × 9.8 × 2.5² = 31 m
#4
+ 공기 저항이 없으면 수평으로 던진 공과 그냥 떨어뜨린 공은 동시에 땅에 닿아요. // Without air resistance, a ball thrown horizontally and one dropped land together.
+ 비스듬히 던지면 속도를 v cos θ(수평)와 v sin θ(수직)로 나눠요. 45°에서 가장 멀리 가요. // For angled launches split velocity into v cos θ (horizontal) and v sin θ (vertical). 45° goes farthest.
E 1.25 m 높이 탁자에서 공이 3.0 m/s로 굴러 떨어져요. 얼마나 멀리 갈까요? // A ball rolls off a 1.25 m table at 3.0 m/s. How far away does it land?
> 떨어지는 시간부터 구해요. 처음에 아래로는 속도가 0이에요: 1.25 = ½ × 9.8 × t² → t = 0.505 s ;; 그동안 옆으로는 같은 속도로 가요: 3.0 × 0.505 = 1.5 m // First find the falling time. The starting downward velocity is 0: 1.25 = ½ × 9.8 × t² → t = 0.505 s ;; Meanwhile it moves sideways at a steady speed: 3.0 × 0.505 = 1.5 m
E 공을 20 m/s, 30°로 찼어요. 공중에 있는 시간은? (같은 높이에 떨어짐) // A ball is kicked at 20 m/s at 30°. How long is it in the air (same landing height)?
> 수직 성분: 20 × sin 30° = 10 m/s ;; 1초마다 9.8 m/s씩 줄어 0이 되면 꼭대기예요: 10 ÷ 9.8 = 1.02 s ;; 올라간 만큼 내려오므로 두 배 해요: 2 × 1.02 = 2.0 s // vertical part: 20 × sin 30° = 10 m/s ;; It loses 9.8 m/s each second and reaches 0 at the top: 10 ÷ 9.8 = 1.02 s ;; Coming down takes just as long, so double it: 2 × 1.02 = 2.0 s
E 위 문제에서 공은 얼마나 멀리 갈까요? (20 m/s, 30°, 2.04초) // How far does that ball travel (20 m/s, 30°, 2.04 s)?
> 수평 성분: 20 × cos 30° = 17.3 m/s ;; 17.3 × 2.04 = 35 m // horizontal part: 20 × cos 30° = 17.3 m/s ;; 17.3 × 2.04 = 35 m
#5
+ 평균 속도는 그래프 위의 두 점을 이은 선(할선)의 기울기예요. 두 점을 점점 가까이 하면 한 점에 닿는 선(접선)이 되고, 그 기울기가 그 순간의 속도예요. // Average velocity is the slope of a line through two points on the graph (a secant). Bring the points closer and it becomes a line touching at one point (a tangent), whose slope is the velocity at that instant.
+ 가속도가 일정하면 평균 속도는 구간 한가운데 시각의 순간 속도와 같아요. // With constant acceleration, average velocity equals the instantaneous velocity at the middle time.
E 위치가 d = 3t² (m)예요. 1초에서 3초까지의 평균 속도는? // Position is d = 3t² (m). Find average velocity from 1 s to 3 s.
> d(1) = 3, d(3) = 27 ;; {27 − 3|3 − 1} = 12 m/s // d(1) = 3, d(3) = 27 ;; {27 − 3|3 − 1} = 12 m/s
E 위치-시간 그래프의 5초에서 그은 접선이 (3초, 4 m)와 (7초, 20 m)를 지나요. 5초의 속도는? // A tangent at 5 s on a position–time graph passes (3 s, 4 m) and (7 s, 20 m). Find the velocity at 5 s.
> 접선의 기울기: {20 − 4|7 − 3} ;; 4.0 m/s // slope of tangent: {20 − 4|7 − 3} ;; 4.0 m/s
E 오타와에서 토론토까지 450 km를 5시간에 갔는데 가장 빠를 때는 110 km/h였어요. 평균 속력은? // You drive 450 km from Ottawa to Toronto in 5 h, reaching 110 km/h at most. Find the average speed.
> 450 ÷ 5 = 90 km/h ;; 쉬거나 막힌 때가 있어 순간 속력과 달라요. // 450 ÷ 5 = 90 km/h ;; Stops and traffic make it differ from instantaneous speeds.
@sph3u-c 1
#1
+ F = ma의 F는 한 힘이 아니라 모두 더한 알짜힘이에요. // The F in F = ma is the net force, not just one force.
+ 작용과 반작용은 크기가 같고 방향이 반대예요. 그런데 내가 벽을 미는 힘은 벽에, 벽이 나를 미는 힘은 나에게 작용해요. 받는 물체가 달라 서로 지워지지 않아요. // Action and reaction are equal and opposite. But my push acts on the wall and the wall's push acts on me. They act on different objects, so they do not cancel.
E 버스가 갑자기 멈추면 몸이 앞으로 쏠리는 까닭은? // Why do you lurch forward when a bus stops suddenly?
> 몸은 원래 속도로 계속 가려고 해요(관성). ;; 버스만 힘을 받아 느려져요. ;; 안전띠가 몸에 힘을 주어 함께 멈추게 해요. // Your body keeps its velocity (inertia). ;; Only the bus is slowed. ;; A seat belt supplies the force to stop you too.
E 60 kg인 사람과 40 kg인 사람이 빙판에서 서로 밀었어요. 힘이 120 N이면 각각의 가속도는? // On ice a 60 kg and a 40 kg skater push each other with 120 N. Find each acceleration.
> 받는 힘은 둘 다 120 N이고 방향이 반대예요. ;; 120 ÷ 60 = 2.0 m/s² ;; 120 ÷ 40 = 3.0 m/s², 반대 방향 // Both feel 120 N in opposite directions. ;; 120 ÷ 60 = 2.0 m/s² ;; 120 ÷ 40 = 3.0 m/s² the other way
#2
+ 물체가 '하는' 힘은 그리지 않고 '받는' 힘만 그려요. ma도 힘이 아니니 그리지 않아요. // Draw only forces acting on the object, not forces it exerts. Do not draw ma; it is not a force.
+ 가속하지 않는 방향의 힘은 서로 비겨요. // Forces balance in any direction with no acceleration.
E 70 kg인 사람이 2.0 m/s²로 올라가는 승강기의 저울 위에 있어요. 저울이 미는 힘은? // A 70 kg person stands on a scale in a lift accelerating up at 2.0 m/s². Find the scale's force.
> 저울은 위로 밀고(F_N), 중력은 아래로 mg = 70 × 9.8 = 686 N만큼 당겨요. ;; 위로 가속하므로 위쪽 힘이 더 커요. 알짜힘 = ma: F_N − 686 = 70 × 2.0 ;; F_N = 826 N, 평소보다 무겁게 느껴요. // The scale pushes up with F_N and gravity pulls down with mg = 70 × 9.8 = 686 N. ;; It accelerates upward, so the upward force is larger. Net force = ma: F_N − 686 = 70 × 2.0 ;; F_N = 826 N, so you feel heavier.
E 2 kg과 3 kg 상자가 줄로 이어져 있고 마찰 없는 바닥에서 3 kg 쪽을 20 N으로 끌어요. 줄의 장력은? // A 2 kg and a 3 kg box joined by a string are pulled by 20 N on the 3 kg box, without friction. Find the string tension.
> 둘이 함께 움직이니 한 덩어리(5 kg)로 봐요: a = 20 ÷ 5 = 4.0 m/s² ;; 2 kg 상자만 보면 장력만 끌어요: T = 2 × 4.0 = 8.0 N // They move together, so treat them as one 5 kg object: a = 20 ÷ 5 = 4.0 m/s² ;; Only tension pulls the 2 kg box: T = 2 × 4.0 = 8.0 N
E 책이 책상 위에 가만히 있어요. 자유 물체도에 그릴 힘은? // A book rests on a desk. Which forces go on its diagram?
> 아래로 중력 mg ;; 위로 책상이 미는 수직 항력 ;; 크기가 같아 알짜힘은 0이에요. // Gravity mg down ;; Normal force up from the desk ;; They are equal, so the net force is 0.
#3
+ g는 곳에 따라 달라요. 달은 1.6, 화성은 3.7 N/kg이에요. // g depends on the place: 1.6 N/kg on the Moon, 3.7 on Mars.
+ 무거운 물체는 더 세게 당겨지지만, 질량이 커서 그만큼 움직이기도 어려워요. a = mg ÷ m에서 m이 지워져 누구나 g로 떨어져요(공기 저항이 없을 때). // A heavier object is pulled harder, but its mass also makes it harder to move. In a = mg ÷ m the m cancels, so everything falls at g (without air resistance).
E 질량 50 kg인 학생의 무게는 지구와 화성(3.7 N/kg)에서 각각? // Find a 50 kg student's weight on Earth and on Mars (3.7 N/kg).
> 지구: 50 × 9.8 = 490 N ;; 화성: 50 × 3.7 = 185 N ;; 질량은 어디서나 50 kg이에요. // Earth: 50 × 9.8 = 490 N ;; Mars: 50 × 3.7 = 185 N ;; Mass stays 50 kg.
E 낙하산을 펴기 전 사람의 속력이 결국 일정해지는 까닭은? // Why does a skydiver reach a constant speed?
> 빨라질수록 공기 저항이 커져요. ;; 저항이 무게와 같아지면 알짜힘이 0이에요. ;; 그때의 속력이 종단 속도예요. // Air resistance grows with speed. ;; When it equals weight, net force is 0. ;; That speed is terminal velocity.
E 무게가 147 N인 상자의 질량은? // Find the mass of a box that weighs 147 N.
> m = F_g ÷ g ;; 147 ÷ 9.8 = 15 kg // m = F_g ÷ g ;; 147 ÷ 9.8 = 15 kg
#4
+ μ는 두 겉면의 종류로 정해지는 수이고 단위가 없어요. 얼음은 작고 고무와 마른 길은 커요. // μ depends on the two surfaces and has no unit: small for ice, large for rubber on dry road.
+ 평평한 바닥에서 옆으로만 밀면 F_N = mg예요. 비스듬히 밀면 달라져요. // On level ground with a horizontal push F_N = mg; an angled push changes it.
E 20 kg 상자, 운동 마찰 계수 0.30. 마찰력은? // A 20 kg box slides with μ = 0.30. Find the friction.
> F_N = 20 × 9.8 = 196 N ;; 0.30 × 196 = 59 N // F_N = 20 × 9.8 = 196 N ;; 0.30 × 196 = 59 N
E 위 상자를 100 N으로 밀면 가속도는? (20 kg, 마찰 59 N) // That box is pushed with 100 N. Find its acceleration (20 kg, friction 59 N).
> 알짜힘: 100 − 59 = 41 N ;; 41 ÷ 20 = 2.1 m/s² // net force: 100 − 59 = 41 N ;; 41 ÷ 20 = 2.1 m/s²
E 정지 마찰 계수 0.50인 10 kg 상자를 30 N으로 밀었어요. 움직일까요? // A 10 kg box with static μ = 0.50 is pushed with 30 N. Does it move?
> 최대 정지 마찰: 0.50 × 98 = 49 N ;; 30 < 49이므로 안 움직여요. ;; 정지 마찰은 미는 힘만큼만 버텨요. 그래서 지금 마찰력은 최댓값 49 N이 아니라 30 N이에요. // Maximum static friction: 0.50 × 98 = 49 N ;; 30 < 49, so it stays. ;; Static friction only matches the push. So right now it is 30 N, not the 49 N maximum.
#5
+ 중력장의 세기 g는 1 kg이 받는 힘(N/kg)이에요. 떨어지는 가속도(m/s²)와 값이 같아요. // Field strength g is the force on each kilogram (N/kg), equal in value to the acceleration of free fall (m/s²).
+ 갈릴레이는 비탈에서 공을 굴려 천천히 떨어지는 운동을 재었고, 거리는 시간의 제곱에 비례했어요. // Galileo slowed falling with ramps and found distance grows with the square of time.
+ 과학 생각은 실험으로 시험하며 바뀌어요. 아리스토텔레스의 생각은 마찰을 몰라서 생겼어요. // Ideas change when tested. Aristotle's view came from not recognizing friction.
E 우주에서 엔진을 끈 탐사선이 계속 가는 까닭은? // Why does a space probe keep going with its engine off?
> 마찰과 공기 저항이 거의 없어요. ;; 알짜힘이 거의 0이에요. ;; 갈릴레이와 뉴턴의 생각대로 속도가 그대로예요. // There is almost no friction or air. ;; Net force is nearly 0. ;; As Galileo and Newton said, velocity stays the same.
E 달에서 망치와 깃털을 떨어뜨리면? // What happens when a hammer and a feather are dropped on the Moon?
> 달에는 공기가 거의 없어요. ;; 둘 다 1.6 m/s²로 떨어져요. ;; 동시에 닿아요. 아폴로 15호에서 보여 줬어요. // The Moon has almost no air. ;; Both fall at 1.6 m/s². ;; They land together, as Apollo 15 showed.
E 어떤 행성에서 4.0 kg 물체가 100 N으로 당겨져요. 중력장의 세기는? // On a planet a 4.0 kg object is pulled with 100 N. Find the field strength.
> g = F_g ÷ m ;; 100 ÷ 4.0 = 25 N/kg (목성과 비슷해요) // g = F_g ÷ m ;; 100 ÷ 4.0 = 25 N/kg (similar to Jupiter)
@sph3u-d 2
#1
+ θ는 힘과 이동 방향 사이의 각이에요. 90°면 일은 0, 180°(마찰)면 음수예요. // θ is the angle between force and motion: work is 0 at 90° and negative at 180° (friction).
+ 1 W는 1초에 1 J을 하는 것이에요. 1마력은 약 746 W예요. // 1 W is 1 J each second. One horsepower is about 746 W.
E 썰매를 50 N, 수평과 30°로 끌어 20 m 갔어요. 한 일은? // A sled is pulled 20 m with 50 N at 30° to the horizontal. Find the work.
> 앞으로 끄는 몫은 50 × cos 30°이고 여기에 거리를 곱해요: W = 50 × 20 × cos 30° ;; 866 J (약 870 J) // The forward part is 50 × cos 30°; multiply by the distance: W = 50 × 20 × cos 30° ;; 866 J (about 870 J)
E 60 kg 학생이 높이 4.0 m 계단을 6.0초에 올랐어요. 일률은? // A 60 kg student climbs 4.0 m of stairs in 6.0 s. Find the power.
> 몸무게(mg)만큼의 힘으로 4.0 m를 올라요: W = 60 × 9.8 × 4.0 = 2352 J ;; P = 2352 ÷ 6.0 = 392 W // The force equals the weight (mg), lifted 4.0 m: W = 60 × 9.8 × 4.0 = 2352 J ;; P = 2352 ÷ 6.0 = 392 W
E 상자가 5 m 미끄러지는 동안 마찰력 12 N이 한 일은? // Friction of 12 N acts while a box slides 5 m. How much work does it do?
> 마찰은 움직임과 반대: θ = 180° ;; 12 × 5 × (−1) = −60 J ;; 상자가 에너지를 잃고 열이 생겨요. // Friction opposes motion: θ = 180° ;; 12 × 5 × (−1) = −60 J ;; The box loses energy as heat.
#2
+ 높이 h는 어디를 0으로 잡든 괜찮아요. 처음과 나중에 같은 기준을 쓰면 돼요. // You may choose any zero for height h, as long as you keep it throughout.
+ 마찰이 있으면 잃은 역학적 에너지 = 마찰이 만든 열이에요. // With friction, lost mechanical energy equals the heat produced.
E 진자를 0.45 m 높이에서 놓았어요. 가장 낮은 곳의 속력은? // A pendulum is released 0.45 m above its lowest point. Find its speed at the bottom.
> mgh = ½mv² → v = √(2gh) ;; √(2 × 9.8 × 0.45) = 3.0 m/s // mgh = ½mv², so v = √(2gh) ;; √(2 × 9.8 × 0.45) = 3.0 m/s
E 50 kg 아이가 3.0 m 미끄럼틀에서 5.0 m/s로 내려왔어요. 마찰로 잃은 에너지는? // A 50 kg child slides down 3.0 m and reaches 5.0 m/s. How much energy went to friction?
> 처음: 50 × 9.8 × 3.0 = 1470 J ;; 나중: ½ × 50 × 5.0² = 625 J ;; 1470 − 625 = 845 J // start: 50 × 9.8 × 3.0 = 1470 J ;; end: ½ × 50 × 5.0² = 625 J ;; 1470 − 625 = 845 J
#3
+ 비열 c는 1 kg을 1 °C 올리는 데 드는 열이에요. 물은 4180 J이나 들어서 천천히 데워지고 천천히 식어요. // Specific heat c is the heat needed to warm 1 kg by 1 °C. Water needs as much as 4180 J, so it warms and cools slowly.
+ 온도가 다른 것을 섞으면 뜨거운 쪽이 잃은 열 = 차가운 쪽이 얻은 열이에요. // When mixing, heat lost by the hot part equals heat gained by the cold part.
E 물 0.50 kg을 20 °C에서 100 °C까지 데우는 열은? // How much heat warms 0.50 kg of water from 20 °C to 100 °C?
> ΔT = 80 °C ;; 0.50 × 4180 × 80 = 1.7 × 10^5 J // ΔT = 80 °C ;; 0.50 × 4180 × 80 = 1.7 × 10^5 J
E 0 °C 얼음 0.20 kg을 녹이는 열은? (L = 3.3 × 10^5 J/kg) // How much heat melts 0.20 kg of ice at 0 °C? (L = 3.3 × 10^5 J/kg)
> 온도는 그대로이므로 Q = mL ;; 0.20 × 3.3 × 10^5 = 6.6 × 10^4 J // Temperature is constant, so Q = mL ;; 0.20 × 3.3 × 10^5 = 6.6 × 10^4 J
E 80 °C 물 1.0 kg과 20 °C 물 2.0 kg을 섞으면? // 1.0 kg of water at 80 °C mixes with 2.0 kg at 20 °C. Find the final temperature.
> 뜨거운 물이 잃은 열 = 찬물이 얻은 열. 양쪽의 c가 같아 지워져요: 1.0 × (80 − T) = 2.0 × (T − 20) ;; 괄호를 풀어 정리해요: 80 − T = 2T − 40 → 120 = 3.0T ;; T = 40 °C // Heat lost by hot = heat gained by cold. The same c cancels on both sides: 1.0 × (80 − T) = 2.0 × (T − 20) ;; Expand and collect: 80 − T = 2T − 40 → 120 = 3.0T ;; T = 40 °C
#4
+ 반감기는 남은 핵의 절반이 바뀌는 데 걸리는 시간이에요. 핵 하나하나는 언제 바뀔지 모르지만 수가 아주 많으면 절반이 되는 시간이 일정해요. 온도나 양에도 관계없어요. // Half-life is the time for half the remaining nuclei to change. No one can say when one nucleus will change, but with huge numbers the halving time is steady, whatever the temperature or amount.
+ 알파 붕괴는 양성자 2개와 중성자 2개를 내보내므로 질량수 −4, 원자번호 −2예요. 베타 붕괴는 중성자가 양성자로 바뀌며 전자를 내보내므로 질량수는 그대로, 원자번호는 +1이에요. // Alpha decay throws out 2 protons and 2 neutrons, so mass number −4 and atomic number −2. In beta decay a neutron becomes a proton and sends out an electron, so the mass number stays and the atomic number goes up by 1.
E 반감기 8일인 아이오딘-131 80 mg은 24일 뒤 얼마나 남을까요? // 80 mg of iodine-131 (half-life 8 days): how much remains after 24 days?
> 24 ÷ 8 = 3번 ;; 80 → 40 → 20 → 10 mg // 24 ÷ 8 = 3 half-lives ;; 80, 40, 20, 10 mg
E 우라늄-238(원자번호 92)이 알파 붕괴하면? // What does uranium-238 (atomic number 92) become after alpha decay?
> 질량수 238 − 4 = 234 ;; 원자번호 92 − 2 = 90 → 토륨 ;; 토륨-234 // mass number 238 − 4 = 234 ;; atomic number 92 − 2 = 90, thorium ;; thorium-234
E CANDU 원자로에 중수를 쓰는 까닭은? // Why do CANDU reactors use heavy water?
> 분열에서 나온 중성자는 너무 빨라요. ;; 중수는 중성자를 거의 흡수하지 않고 느리게 해요. ;; 그래서 농축하지 않은 천연 우라늄을 쓸 수 있어요. // Fission neutrons are too fast. ;; Heavy water slows them without absorbing many. ;; So natural, unenriched uranium works.
#5
+ 첫 단계에서 40%가 남고, 다음 단계는 그 40%의 90%만 남겨요. 그래서 여러 단계의 전체 효율은 각 효율을 곱해요. // If 40% is left after the first step, the next step keeps only 90% of that 40%. So the overall efficiency is the product of each step's efficiency.
+ 방사선을 막는 세 가지: 시간은 짧게, 거리는 멀게, 막는 물질은 두껍게. // Three protections from radiation: less time, more distance, more shielding.
E 발전소 40%, 송전 90%, 전등 50%면 전체 효율은? // A plant is 40% efficient, transmission 90% and a lamp 50%. Find the overall efficiency.
> 0.40 × 0.90 × 0.50 = 0.18 ;; 18% // 0.40 × 0.90 × 0.50 = 0.18 ;; 18%
E 효율 70%인 전동기로 10 kg을 5.0 m 올리려면 전기 에너지가 얼마나 들까요? // A 70% efficient motor lifts 10 kg by 5.0 m. How much electrical energy is needed?
> 쓸모 있는 일: 10 × 9.8 × 5.0 = 490 J ;; 490 ÷ 0.70 = 700 J // useful work: 10 × 9.8 × 5.0 = 490 J ;; 490 ÷ 0.70 = 700 J
E 연기 감지기에는 알파 선원이 들어 있는데 왜 집에서 안전할까요? // Smoke detectors contain an alpha source. Why are they safe at home?
> 알파 입자는 종이나 몇 cm의 공기도 못 뚫어요. ;; 플라스틱 상자 밖으로 나오지 못해요. ;; 뜯거나 삼키지만 않으면 돼요. // Alpha particles cannot pass paper or a few cm of air. ;; They cannot leave the plastic case. ;; Just never open or swallow the source.
@sph3u-e 1
#1
+ 1초에 몇 번 떨지는 파원(소리를 내는 것)이 정하고, 얼마나 빨리 가는지는 매질(지나가는 물질)이 정해요. 그래서 다른 매질로 들어가면 진동수는 그대로이고 파장만 바뀌어요. // The source decides how many vibrations per second, and the medium (what the wave travels through) decides the speed. So in a new medium the frequency stays the same and the wavelength changes.
+ 진폭이 클수록 에너지가 커요. 진폭은 속력을 바꾸지 않아요. // Larger amplitude means more energy but does not change speed.
E 줄을 5초에 20번 흔들고 파장이 0.60 m예요. 진동수와 속력은? // A rope is shaken 20 times in 5 s with wavelength 0.60 m. Find frequency and speed.
> f = 20 ÷ 5 = 4.0 Hz ;; v = 4.0 × 0.60 = 2.4 m/s // f = 20 ÷ 5 = 4.0 Hz ;; v = 4.0 × 0.60 = 2.4 m/s
E 500 Hz 소리가 공기(340 m/s)에서 물(1500 m/s)로 들어가면 파장은? // A 500 Hz sound passes from air (340 m/s) into water (1500 m/s). How does its wavelength change?
> 진동수는 그대로예요. ;; 공기: 340 ÷ 500 = 0.68 m ;; 물: 1500 ÷ 500 = 3.0 m로 길어져요. // Frequency stays the same. ;; air: 340 ÷ 500 = 0.68 m ;; water: 1500 ÷ 500 = 3.0 m, longer
#2
+ 종파에서 빽빽한 곳은 밀, 성긴 곳은 소예요. 밀에서 다음 밀까지가 한 파장이에요. // In a longitudinal wave the crowded parts are compressions and the spread parts rarefactions; one to the next is a wavelength.
+ 지진의 P파는 종파, S파는 횡파예요. // Earthquake P waves are longitudinal and S waves are transverse.
E 나누세요: 빛, 소리, 기타 줄의 파동, 용수철을 밀고 당긴 파동. // Sort as transverse or longitudinal: light, sound, guitar string wave, a pushed-pulled spring.
> 떨리는 방향과 가는 방향을 비교해요. ;; 횡파: 빛, 기타 줄 ;; 종파: 소리, 용수철 // Compare vibration with travel direction. ;; Transverse: light, guitar string ;; Longitudinal: sound, spring
E 우주에서 폭발이 나면 소리가 들릴까요? // Can you hear an explosion in space?
> 소리는 매질의 입자가 부딪혀 전달돼요. ;; 우주에는 입자가 거의 없어요. ;; 안 들려요. 빛은 매질이 없어도 와서 보여요. // Sound needs particles that push each other. ;; Space has almost none. ;; No sound; but light needs no medium, so you can see it.
E 물 위의 나뭇잎은 물결이 지나갈 때 어떻게 움직일까요? // How does a leaf on water move as a wave passes?
> 주로 위아래로(작은 원을 그리며) 움직여요. ;; 물결과 함께 멀리 가지 않아요. ;; 파동은 에너지만 옮겨요. // It bobs mostly up and down in small circles. ;; It does not travel with the wave. ;; Waves carry energy, not matter.
#3
+ 맥놀이는 진동수가 조금 다른 두 소리가 커졌다 작아졌다 하는 것이에요. 악기를 조율할 때 써요. // Beats are the loud–soft pulsing of two close frequencies, used to tune instruments.
+ 묶인 양 끝은 움직이지 못해 마디가 돼요. 가장 단순한 진동은 가운데만 볼록한 모양인데, 이것이 반 파장이에요. 그래서 L = {λ|2}, 곧 λ = 2L이에요. // The tied ends cannot move, so they are nodes. The simplest vibration is one bulge in the middle, which is half a wavelength. So L = {λ|2}, that is λ = 2L.
E 440 Hz 소리굽쇠와 피아노 줄에서 1초에 3번 맥놀이가 들려요. 줄의 진동수는? // A 440 Hz fork and a piano string give 3 beats per second. What is the string's frequency?
> |f − 440| = 3 ;; 443 Hz 또는 437 Hz ;; 줄을 조여 맥놀이가 느려지면 437 Hz였던 거예요. // |f − 440| = 3 ;; 443 Hz or 437 Hz ;; If tightening slows the beats, it was 437 Hz.
E 길이 0.65 m 기타 줄의 파동 속력이 286 m/s예요. 기본 진동수는? // Waves travel at 286 m/s on a 0.65 m guitar string. Find the fundamental frequency.
> λ = 2 × 0.65 = 1.30 m ;; f = 286 ÷ 1.30 = 220 Hz // λ = 2 × 0.65 = 1.30 m ;; f = 286 ÷ 1.30 = 220 Hz
E 그네를 높이 올리려면 언제 밀어야 할까요? // When should you push a swing to make it go high?
> 그네에는 정해진 고유 진동수가 있어요. ;; 돌아올 때마다 그 박자에 맞춰 밀어요. ;; 작은 힘도 쌓여 커지는 공명이에요. // A swing has a natural frequency. ;; Push in time, once per return. ;; Small pushes add up: resonance.
#4
+ 소리는 고체 > 액체 > 기체 순으로 대개 빨라요. // Sound usually travels fastest in solids, then liquids, then gases.
+ 귀가 듣는 세기의 범위가 아주 넓어서 10배마다 10씩 더하는 데시벨을 써요. 10 dB 크면 10배, 20 dB 크면 100배예요. // The ear handles a huge range of intensity, so decibels add 10 for every 10 times. 10 dB more is 10 times, 20 dB more is 100 times.
E 20 °C 공기에서 소리의 속력은? // Find the speed of sound in air at 20 °C.
> 331.4 + 0.606 × 20 ;; 343.5 m/s // 331.4 + 0.606 × 20 ;; 343.5 m/s
E 배가 바다 밑으로 보낸 소리가 0.80초 뒤 돌아왔어요. 깊이는? (1500 m/s) // A ship's sonar echo returns in 0.80 s. How deep is the sea? (1500 m/s)
> 왕복 거리: 1500 × 0.80 = 1200 m ;; 깊이는 절반: 600 m // round trip: 1500 × 0.80 = 1200 m ;; half is the depth: 600 m
E 90 dB인 공연장은 60 dB인 대화보다 세기가 몇 배일까요? // A 90 dB concert is how many times as intense as 60 dB talk?
> 차이 30 dB = 10 dB가 세 번 ;; 10 × 10 × 10 = 1000배 ;; 귀마개를 하는 것이 좋아요. // 30 dB is three steps of 10 dB ;; 10 × 10 × 10 = 1000 times ;; Wear earplugs.
#5
+ 줄의 끝에서 되돌아온 파동이 뒤에 오는 파동과 겹치면, 늘 지워지는 곳(마디)과 크게 떨리는 곳(배)이 제자리에 생겨요. 이것이 정상파이고 이웃 마디 사이는 반 파장이에요. // When a wave reflected from the end overlaps the one still coming, some spots always cancel (nodes) and others swing widely (antinodes), staying in place. This is a standing wave, and neighbouring nodes are half a wavelength apart.
+ 고정된 끝에서 반사하면 파동이 뒤집히고, 자유로운 끝에서는 안 뒤집혀요. // A pulse flips when it reflects from a fixed end but not from a free end.
E 진폭 5 cm인 마루와 3 cm인 골이 만나면 순간의 높이는? // A 5 cm crest meets a 3 cm trough. What is the displacement at that moment?
> 변위를 더해요: 5 + (−3) ;; +2 cm, 지나간 뒤에는 다시 5 cm와 3 cm예요. // Add them: 5 + (−3) ;; +2 cm; after passing, they are 5 cm and 3 cm again.
E 정상파의 이웃한 마디 사이가 0.40 m, 진동수가 50 Hz예요. 파동의 속력은? // Neighbouring nodes are 0.40 m apart at 50 Hz. Find the wave speed.
> λ = 2 × 0.40 = 0.80 m ;; v = 50 × 0.80 = 40 m/s // λ = 2 × 0.40 = 0.80 m ;; v = 50 × 0.80 = 40 m/s
E 소음 제거 헤드폰은 어떻게 비행기 소리를 줄일까요? // How do noise-cancelling headphones reduce airplane noise?
> 마이크가 바깥 소리를 들어요. ;; 마루와 골이 반대인 소리를 만들어 내보내요. ;; 두 소리가 상쇄 간섭해 작아져요. // A microphone picks up the noise. ;; The headphones play sound with crests and troughs reversed. ;; The two interfere destructively.
@sph3u-f 4
#1
+ 복잡한 회로는 병렬 부분을 저항 하나로 바꾼 뒤 직렬로 더해요. // For mixed circuits, replace the parallel part with one resistance, then add in series.
+ 전력 P는 1초에 바뀌는 에너지예요. 1 W = 1 V × 1 A. // Power P is energy changed each second: 1 W = 1 V × 1 A.
E 2 Ω이 직렬로, 6 Ω과 3 Ω이 병렬로 이어지고 전지는 12 V예요. 전체 전류는? // A 2 Ω resistor is in series with 6 Ω and 3 Ω in parallel, on 12 V. Find the total current.
> 병렬인 두 저항을 하나로 바꿔요(둘일 때는 곱 ÷ 합): {6 × 3|6 + 3} = 2 Ω ;; 전체: 2 + 2 = 4 Ω ;; 12 ÷ 4 = 3 A // Replace the two parallel resistors with one (for two: product ÷ sum): {6 × 3|6 + 3} = 2 Ω ;; total: 2 + 2 = 4 Ω ;; 12 ÷ 4 = 3 A
E 위 회로에서 6 Ω과 3 Ω에 흐르는 전류는? (전체 3 A) // In that circuit (3 A total), what currents flow in the 6 Ω and 3 Ω?
> 2 Ω의 전압: 3 × 2 = 6 V → 병렬 부분은 12 − 6 = 6 V ;; 6 ÷ 6 = 1 A, 6 ÷ 3 = 2 A ;; 합은 3 A로 맞아요. // The 2 Ω uses 3 × 2 = 6 V, leaving 12 − 6 = 6 V ;; 6 ÷ 6 = 1 A, 6 ÷ 3 = 2 A ;; They add to 3 A.
E 1500 W 헤어드라이어를 120 V에 꽂으면 전류는? 15 A 차단기는 괜찮을까요? // A 1500 W hair dryer runs on 120 V. What current flows, and is a 15 A breaker enough?
> I = P ÷ V = 1500 ÷ 120 = 12.5 A ;; 15 A보다 작아 괜찮아요. ;; 다른 큰 기구를 함께 켜면 차단기가 내려가요. // I = P ÷ V = 1500 ÷ 120 = 12.5 A ;; Below 15 A, so it is fine. ;; Adding another large device trips it.
#2
+ 전자석은 전류를 키우거나, 더 많이 감거나, 철심을 넣으면 세져요. // An electromagnet gets stronger with more current, more turns or an iron core.
+ 전동기의 정류자는 반 바퀴마다 전류의 방향을 바꿔 계속 같은 쪽으로 돌게 해요. // A motor's commutator reverses the current every half turn so it keeps spinning one way.
E 전류가 위로 흐르는 세로 도선을 위에서 보면 자기장은 어느 쪽으로 돌까요? // Current flows up a vertical wire. Seen from above, which way does the field circle?
> 오른손 엄지를 위로 세워요. ;; 손가락이 감기는 방향이 자기장이에요. ;; 위에서 보면 시계 반대 방향이에요. // Point your right thumb up. ;; Your fingers curl along the field. ;; From above it is counterclockwise.
E 고철 처리장에서 영구 자석 대신 전자석을 쓰는 까닭은? // Why do scrapyards use electromagnets, not permanent magnets?
> 전류를 켜면 고철이 붙어요. ;; 끄면 떨어져 원하는 곳에 놓을 수 있어요. ;; 세기도 전류로 조절해요. // Switching on picks up scrap. ;; Switching off drops it where wanted. ;; Current also adjusts the strength.
E 철심 전자석의 감은 수를 2배, 전류를 3배로 하면 세기는 약 몇 배? // An electromagnet's turns double and its current triples. About how much stronger is it?
> 세기는 (감은 수 × 전류)에 비례해요. ;; 2 × 3 = 6배 (철심이 포화되지 않는다면) // Strength is proportional to turns × current. ;; 2 × 3 = 6 times, if the core is not saturated
#3
+ 유도 전압은 자석이 빠를수록, 셀수록, 코일을 많이 감을수록 커요. // Induced voltage grows with faster motion, a stronger magnet and more turns.
+ 발전기는 운동 에너지를 전기로, 전동기는 전기를 운동으로 바꿔요. 구조는 거의 같아요. // Generators turn motion into electricity and motors do the reverse, with nearly the same parts.
E N극을 코일 쪽으로 밀어 넣어요. 코일의 그쪽 끝은 무슨 극이 될까요? // A north pole is pushed into a coil. Which pole does that end of the coil become?
> 렌츠 법칙: 변화를 막아야 해요. ;; 다가오는 N극을 밀어내려면 N극이 돼요. // Lenz's law: oppose the change. ;; To repel the approaching north, it becomes north.
E 자석을 구리관 속에 떨어뜨리면 천천히 내려가는 까닭은? // Why does a magnet fall slowly through a copper pipe?
> 움직이는 자석이 관에 전류를 유도해요. ;; 그 전류의 자기장이 자석의 움직임을 막아요. ;; 구리는 자석에 안 붙는데도 느려져요. // The moving magnet induces currents in the pipe. ;; Their field opposes its motion. ;; It slows even though copper is not magnetic.
E 무선 충전기는 어떻게 전선 없이 충전할까요? // How does a wireless charger work without a wire?
> 충전판 코일의 교류가 변하는 자기장을 만들어요. ;; 휴대폰 코일에 전압이 유도돼요. ;; 직류로 바꿔 배터리를 채워요. // Alternating current in the pad's coil makes a changing field. ;; It induces a voltage in the phone's coil. ;; This is converted to DC to charge the battery.
#4
+ 변압기는 1차 코일의 변하는 자기장이 2차 코일에 전압을 유도하는 장치예요. 교류는 계속 방향이 바뀌어 자기장이 변하지만, 직류는 일정해서 작동하지 않아요. // In a transformer the changing field of the primary coil induces a voltage in the secondary. Alternating current keeps reversing, so its field changes; direct current is steady, so it does not work.
+ 전류가 10분의 1이 되면 송전선의 열 손실은 100분의 1이 돼요. // One tenth the current means one hundredth the heat loss in the lines.
E 120 V를 6.0 V로 낮추는 충전기의 1차 코일이 800회예요. 2차 코일은? // A charger lowers 120 V to 6.0 V and has 800 primary turns. How many secondary turns?
> N_s = 800 × {6.0|120} ;; 40회 // N_s = 800 × {6.0|120} ;; 40 turns
E 같은 1.0 × 10^6 W를 10 000 V와 100 000 V로 보낼 때, 저항 5 Ω 전선의 손실은 각각? // 1.0 × 10^6 W is sent at 10 000 V or 100 000 V through 5 Ω lines. Find each loss.
> 전류: 100 A와 10 A ;; I²R: 100² × 5 = 50 000 W, 10² × 5 = 500 W ;; 전압 10배 → 손실 {1|100} // currents: 100 A and 10 A ;; I²R: 100² × 5 = 50 000 W, 10² × 5 = 500 W ;; 10 times the voltage, {1|100} the loss
#5
+ 전자의 실제 움직임은 1초에 1 mm쯤으로 느리지만, 전기장은 거의 빛의 속력으로 퍼져 불이 바로 켜져요. // Electrons drift about 1 mm per second, but the field spreads near light speed, so lamps light at once.
+ 심장에 약 0.1 A만 흘러도 위험해요. 젖은 손은 저항이 낮아 전류가 커져요. // About 0.1 A through the heart can kill. Wet skin has low resistance, so more current flows.
E 마른 피부 100 000 Ω, 젖은 피부 1000 Ω일 때 120 V에서 흐르는 전류는? // Dry skin is 100 000 Ω and wet skin 1000 Ω. Find the current at 120 V for each.
> 마른 손: 120 ÷ 100 000 = 0.0012 A ;; 젖은 손: 120 ÷ 1000 = 0.12 A ;; 100배, 생명이 위험한 크기예요. // dry: 120 ÷ 100 000 = 0.0012 A ;; wet: 120 ÷ 1000 = 0.12 A ;; 100 times more, and deadly
E 욕실 콘센트에 있는 GFCI는 무엇을 할까요? // What does a GFCI bathroom outlet do?
> 나가는 전류와 돌아오는 전류를 비교해요. ;; 다르면 사람이나 물로 새는 거예요. ;; 아주 짧은 시간에 전기를 끊어요. // It compares current going out and coming back. ;; A difference means a leak through water or a person. ;; It cuts the power in a fraction of a second.
E 1.6 A가 10초 흐르면 전자는 몇 개 지나갈까요? (e = 1.6 × 10^-19 C) // 1.6 A flows for 10 s. How many electrons pass? (e = 1.6 × 10^-19 C)
> Q = It = 1.6 × 10 = 16 C ;; 16 ÷ (1.6 × 10^-19) = 1.0 × 10^20개 // Q = It = 1.6 × 10 = 16 C ;; 16 ÷ (1.6 × 10^-19) = 1.0 × 10^20
`);
