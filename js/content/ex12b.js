/* 12학년 물리·지구과학: 핵심 개념별 자세한 설명과 예제 */
(globalThis.SCI = globalThis.SCI || []).push(String.raw`
@sph4u-b 3
#1
+ 각을 어디서 쟀는지 꼭 그림으로 확인해요. 수직선에서 잰 각이면 sin과 cos이 바뀌어요. // Check with a sketch where the angle is measured. From the vertical, sine and cosine swap.
+ 상대 속도: 땅에 대한 속도 = 물에 대한 속도 + 물의 속도(벡터로 더함). // Relative velocity: velocity over ground = velocity through water + water's velocity, added as vectors.
E 80 N이 수평 위 35°로 작용해요. 두 성분은? // A force of 80 N acts 35° above horizontal. Find its components.
> 수평: 80 cos 35° = 66 N ;; 수직: 80 sin 35° = 46 N // horizontal: 80 cos 35° = 66 N ;; vertical: 80 sin 35° = 46 N
E 동쪽 30 N과 북쪽 40 N을 합치면? // Add 30 N east and 40 N north.
> 크기: √(30² + 40²) = 50 N ;; 방향: tan θ = 40 ÷ 30 → 동쪽에서 북으로 53° // size: √(30² + 40²) = 50 N ;; direction: tan θ = 40 ÷ 30, so 53° north of east
E 배가 물에 대해 4.0 m/s로 북쪽을 향하고 강은 동쪽으로 3.0 m/s예요. 폭 120 m를 건너는 시간과 떠내려간 거리는? // A boat heads north at 4.0 m/s through water flowing east at 3.0 m/s. Find the time to cross 120 m and the drift.
> 강물은 동쪽으로만 밀므로 건너는 데는 영향이 없어요. 북쪽 속도만 써요: 120 ÷ 4.0 = 30 s ;; 떠내려감: 3.0 × 30 = 90 m // The current pushes only east, so it does not affect the crossing. Use only the northward speed: 120 ÷ 4.0 = 30 s ;; drift: 3.0 × 30 = 90 m
#2
+ 각이 커질수록 sin θ는 커지고 cos θ는 작아져서 미끄러지는 힘은 커지고 수직 항력은 작아져요. // As the angle grows, sin θ rises and cos θ falls: more pull along the slope, less normal force.
+ 막 미끄러지기 시작하는 각에서는 μ_s = tan θ예요. // At the angle where sliding just begins, μ_s = tan θ.
E 마찰 없는 25° 비탈에서 스키어의 가속도는? // Find a skier's acceleration on a frictionless 25° slope.
> a = g sin θ ;; 9.8 × sin 25° = 4.1 m/s² // a = g sin θ ;; 9.8 × sin 25° = 4.1 m/s²
E 30° 비탈에서 μ = 0.20이면 가속도는? // Find the acceleration on a 30° slope with μ = 0.20.
> a = 9.8 × (sin 30° − 0.20 cos 30°) ;; 9.8 × (0.500 − 0.173) = 3.2 m/s² // a = 9.8 × (sin 30° − 0.20 cos 30°) ;; 9.8 × (0.500 − 0.173) = 3.2 m/s²
E 판자를 천천히 기울이니 22°에서 상자가 미끄러졌어요. 정지 마찰 계수는? // A board is slowly tilted and a box slips at 22°. Find the static friction coefficient.
> 막 미끄러질 때: mg sin θ = μ_s mg cos θ ;; μ_s = tan 22° = 0.40 // At slipping: mg sin θ = μ_s mg cos θ ;; μ_s = tan 22° = 0.40
#3
+ 구심력 역할을 하는 힘을 먼저 찾아요: 줄의 장력, 마찰력, 중력, 수직 항력 등. // First find what acts as the centripetal force: tension, friction, gravity or a normal force.
+ 힘이 사라지면 물체는 밖으로가 아니라 접선 방향으로 곧게 날아가요. // If the force vanishes, the object flies straight along the tangent, not outward.
E 0.50 kg 공을 1.0 m 줄에 매어 수평으로 4.0 m/s로 돌려요. 장력은? (중력 무시) // A 0.50 kg ball on a 1.0 m string circles horizontally at 4.0 m/s. Find the tension (ignore gravity).
> F_c = {mv²|r} ;; 0.50 × 16 ÷ 1.0 = 8.0 N // F_c = {mv²|r} ;; 0.50 × 16 ÷ 1.0 = 8.0 N
E 반지름 10 m인 롤러코스터 고리의 꼭대기에서 떨어지지 않으려면 최소 속력은? // Find the minimum speed at the top of a 10 m radius loop.
> 꼭대기에서는 중력도 중심(아래)을 향해요. 가장 느릴 때는 레일이 밀지 않고 중력만으로 돌아요: mg = {mv²|r} ;; v = √(9.8 × 10) = 9.9 m/s // At the top gravity also points to the centre (down). At the slowest speed the track does not push and gravity alone does the turning: mg = {mv²|r} ;; v = √(9.8 × 10) = 9.9 m/s
#4
+ 가속하는 차 안에서는 물체가 저절로 뒤로 밀리는 것처럼 보여요. 바깥에서 보면 차가 앞으로 간 거예요. // Inside an accelerating car, objects seem pushed back; from outside, the car simply moves forward under them.
+ 코리올리 효과도 겉보기 힘이에요. 북반구에서는 움직이는 공기가 오른쪽으로 휘어요. // The Coriolis effect is also apparent: in the Northern Hemisphere moving air curves right.
E 관성 기준틀인지 아닌지: 등속으로 나는 비행기, 도는 회전목마, 멈추는 버스. // Inertial or not: a plane at steady velocity, a turning carousel, a braking bus?
> 속도가 바뀌는지 봐요. ;; 비행기: 관성 ;; 회전목마(방향이 바뀜)와 버스(느려짐): 비관성 // Ask if velocity changes. ;; Plane: inertial ;; Carousel (direction changes) and bus (slows): non-inertial
E 차 천장에 매단 추가 뒤로 10° 기울었어요. 차의 가속도는? // A pendulum hung in a car leans back 10°. Find the car's acceleration.
> 장력의 수직 성분 = mg, 수평 성분 = ma ;; a = g tan θ = 9.8 × tan 10° = 1.7 m/s² [앞] // Vertical part of tension = mg, horizontal part = ma ;; a = g tan θ = 9.8 × tan 10° = 1.7 m/s² [forward]
E 승강기 줄이 끊어져 자유 낙하하면 저울의 눈금은? // What does a scale read in a freely falling elevator?
> 사람과 저울이 똑같이 g로 떨어져요. ;; 서로 누르지 않아 F_N = 0이에요. ;; 중력은 그대로 있지만 무게가 없는 것처럼 느껴요. // Person and scale fall together at g. ;; They do not press on each other: F_N = 0 ;; Gravity still acts, but you feel weightless.
#5
+ T = {1|f}이므로 세 식은 같은 뜻이에요. 주어진 값에 맞는 식을 골라요. // Since T = {1|f}, all three forms agree. Choose the one that fits the data.
+ 회전수가 2배면 구심 가속도는 4배예요. // Doubling the rotation rate gives 4 times the acceleration.
+ 분당 회전수(rpm)는 60으로 나누어 Hz로 바꿔요. // Divide rpm by 60 to get Hz.
E 반지름 0.20 m 세탁기 통이 1200 rpm으로 돌아요. 가장자리의 가속도는? // A washer drum of radius 0.20 m spins at 1200 rpm. Find the acceleration at its edge.
> f = 1200 ÷ 60 = 20 Hz ;; 4π² × 0.20 × 20² = 3.2 × 10^3 m/s², g의 약 320배예요. // f = 1200 ÷ 60 = 20 Hz ;; 4π² × 0.20 × 20² = 3.2 × 10^3 m/s², about 320 g
E 달은 반지름 3.84 × 10^8 m 궤도를 27.3일(2.36 × 10^6 s)에 돌아요. 구심 가속도는? // The Moon orbits at 3.84 × 10^8 m in 27.3 days (2.36 × 10^6 s). Find its centripetal acceleration.
> a = {4π²r|T²} ;; 39.5 × 3.84 × 10^8 ÷ (2.36 × 10^6)² = 2.7 × 10^-3 m/s² // a = {4π²r|T²} ;; 39.5 × 3.84 × 10^8 ÷ (2.36 × 10^6)² = 2.7 × 10^-3 m/s²
E 반지름 5.0 m 놀이기구에서 g만큼의 구심 가속도를 느끼려면 주기는? // What period gives a centripetal acceleration of g on a ride of radius 5.0 m?
> a_c = {4π²r|T²} = g를 T에 대해 풀면 T = 2π√(r/g) ;; 2π × √(5.0 ÷ 9.8) = 4.5 s // Solve a_c = {4π²r|T²} = g for T: T = 2π√(r/g) ;; 2π × √(5.0 ÷ 9.8) = 4.5 s
@sph4u-c 4
#1
+ 힘이 바뀌면 W = FΔd를 바로 쓸 수 없어요. 평균 힘이나 그래프 넓이를 써요. // If force varies you cannot use W = FΔd directly; use average force or graph area.
+ F = −kx의 음수는 용수철의 힘이 늘어난 방향과 반대라는 뜻이에요. // The minus in F = −kx means the spring force opposes the stretch.
E 1000 kg 차가 10 m/s에서 20 m/s로 빨라졌어요. 알짜힘이 한 일은? // A 1000 kg car speeds from 10 to 20 m/s. How much net work is done?
> ½ × 1000 × (20² − 10²) ;; 500 × 300 = 1.5 × 10^5 J // ½ × 1000 × (20² − 10²) ;; 500 × 300 = 1.5 × 10^5 J
E 용수철에 6.0 N을 걸면 0.15 m 늘어나요. k와 저장된 에너지는? // A spring stretches 0.15 m under 6.0 N. Find k and the stored energy.
> k = 6.0 ÷ 0.15 = 40 N/m ;; ½ × 40 × 0.15² = 0.45 J // k = 6.0 ÷ 0.15 = 40 N/m ;; ½ × 40 × 0.15² = 0.45 J
E k = 200 N/m 용수철을 0.10 m 눌러 0.020 kg 공을 쏘면 속력은? // A spring (k = 200 N/m) compressed 0.10 m fires a 0.020 kg ball. Find its speed.
> 용수철의 에너지가 모두 공의 운동 에너지가 돼요: ½kx² = ½mv² ;; v에 대해 풀어요: v = x√(k/m) = 0.10 × √(200 ÷ 0.020) = 10 m/s // All the spring's energy becomes the ball's kinetic energy: ½kx² = ½mv² ;; Solve for v: v = x√(k/m) = 0.10 × √(200 ÷ 0.020) = 10 m/s
#2
+ 진폭 A에서의 에너지 ½kA²이 가운데에서 모두 ½mv²이 돼요. // Energy ½kA² at the ends becomes all ½mv² in the middle.
+ 작은 흔들림의 진자는 T = 2π√(L/g)로, 질량과 관계없어요. // For small swings a pendulum has T = 2π√(L/g), independent of mass.
E 0.50 kg 추가 k = 50 N/m 용수철에 달려 있어요. 주기는? // A 0.50 kg mass hangs on a spring with k = 50 N/m. Find the period.
> T = 2π√(0.50/50) ;; 2π × 0.10 = 0.63 s // T = 2π√(0.50/50) ;; 2π × 0.10 = 0.63 s
E 위 추를 진폭 0.080 m로 흔들면 최대 속력은? // With amplitude 0.080 m, what is that mass's top speed?
> v = A√(k/m) ;; 0.080 × √(100) = 0.80 m/s, 가운데에서예요. // v = A√(k/m) ;; 0.080 × √(100) = 0.80 m/s, at the middle
E 같은 용수철에 질량을 4배로 하면 주기는? // The mass on a spring becomes 4 times as large. What happens to the period?
> T는 √m에 비례해요. ;; √4 = 2배 // T is proportional to √m. ;; √4 = 2 times
#3
+ 힘-시간 그래프의 넓이가 충격량이에요. 운동량은 벡터라 방향(부호)을 꼭 넣어요. // Area under a force–time graph is impulse. Momentum is a vector, so include signs.
+ 튕겨 나오면 멈출 때보다 운동량의 변화가 커요. // Bouncing back changes momentum more than just stopping.
E 0.15 kg 야구공이 40 m/s로 와서 반대로 50 m/s로 나갔어요. 접촉 시간이 0.0020초면 평균 힘은? // A 0.15 kg baseball arrives at 40 m/s and leaves at 50 m/s the other way in 0.0020 s. Find the average force.
> Δv = 50 − (−40) = 90 m/s ;; Δp = 0.15 × 90 = 13.5 kg·m/s ;; 13.5 ÷ 0.0020 = 6750 N (약 6.8 × 10^3 N) // Δv = 50 − (−40) = 90 m/s ;; Δp = 0.15 × 90 = 13.5 kg·m/s ;; 13.5 ÷ 0.0020 = 6750 N (about 6.8 × 10^3 N)
E 70 kg 사람이 15 m/s에서 멈춰요. 핸들에 부딪히면 0.010초, 에어백이면 0.15초예요. 힘은 각각? // A 70 kg person stops from 15 m/s in 0.010 s against a wheel or 0.15 s with an airbag. Find each force.
> Δp = 70 × 15 = 1050 kg·m/s ;; 핸들: 1050 ÷ 0.010 = 1.05 × 10^5 N ;; 에어백: 1050 ÷ 0.15 = 7.0 × 10^3 N, 15분의 1 // Δp = 70 × 15 = 1050 kg·m/s ;; wheel: 1050 ÷ 0.010 = 1.05 × 10^5 N ;; airbag: 1050 ÷ 0.15 = 7.0 × 10^3 N, one fifteenth
E 높은 곳에서 뛰어내릴 때 무릎을 굽히라는 까닭은? // Why bend your knees when landing from a jump?
> 운동량의 변화는 정해져 있어요. ;; 무릎을 굽히면 멈추는 시간이 길어져요. ;; 뼈가 받는 평균 힘이 작아져요. // The change in momentum is fixed. ;; Bending lengthens the stopping time. ;; The average force on your bones is smaller.
#4
+ 폭발도 거꾸로 된 충돌이에요. 처음 운동량이 0이면 나중의 합도 0이에요. // An explosion is a collision in reverse: if momentum starts at 0, the final total is 0.
+ 질량이 같은 두 물체의 정면 탄성 충돌에서는 속도를 서로 바꿔요. // In a head-on elastic collision of equal masses, they swap velocities.
E 3 kg이 4 m/s로 와서 정지한 1 kg과 붙어 3 m/s가 됐어요. 잃은 운동 에너지는? // A 3 kg cart at 4 m/s sticks to a 1 kg cart at rest, moving at 3 m/s. How much kinetic energy is lost?
> 처음: ½ × 3 × 16 = 24 J ;; 나중: ½ × 4 × 9 = 18 J ;; 6 J이 열과 소리, 찌그러짐이 됐어요. // before: ½ × 3 × 16 = 24 J ;; after: ½ × 4 × 9 = 18 J ;; 6 J became heat, sound and bending.
E 빙판에 서 있던 60 kg 사람이 2.0 kg 공을 9.0 m/s로 던지면 사람의 속도는? // A 60 kg skater at rest throws a 2.0 kg ball at 9.0 m/s. Find the skater's velocity.
> 처음에는 둘 다 멈춰 있어 합이 0이고, 던진 뒤에도 0이어야 해요: 0 = 2.0 × 9.0 + 60v ;; v = −0.30 m/s, 공과 반대쪽 // At first both are at rest, so the total is 0 and must stay 0: 0 = 2.0 × 9.0 + 60v ;; v = −0.30 m/s, opposite to the ball
#5
+ 운동량을 x, y로 나눈 뒤 각각 식을 세우고 마지막에 다시 합쳐요. // Split momentum into x and y, write an equation for each, then recombine.
+ 중성미자는 질량이 아주 작고 거의 반응하지 않아 찾기 어려워요. 캐나다 서드베리의 SNO 실험이 종류가 바뀐다는 것을 보였어요. // Neutrinos have tiny mass and rarely interact. Canada's SNO in Sudbury showed they change type.
E 2.0 kg이 동쪽 3.0 m/s, 1.0 kg이 북쪽 8.0 m/s로 와서 붙었어요. 나중 속도는? // A 2.0 kg object moving east at 3.0 m/s sticks to a 1.0 kg object moving north at 8.0 m/s. Find the final velocity.
> x: 6.0 ÷ 3.0 = 2.0 m/s, y: 8.0 ÷ 3.0 = 2.67 m/s ;; 크기: √(2.0² + 2.67²) = 3.3 m/s ;; 방향: 동쪽에서 북으로 53° // x: 6.0 ÷ 3.0 = 2.0 m/s, y: 8.0 ÷ 3.0 = 2.67 m/s ;; size: √(2.0² + 2.67²) = 3.3 m/s ;; direction: 53° north of east
E 정지한 폭죽이 세 조각이 됐어요. 하나는 동쪽 운동량 3.0, 하나는 북쪽 4.0 kg·m/s예요. 셋째 조각은? // A firework at rest splits in three. One has momentum 3.0 east and one 4.0 north (kg·m/s). Find the third.
> 합이 0이어야 해요: 서쪽 3.0, 남쪽 4.0 ;; 크기: √(3.0² + 4.0²) = 5.0 kg·m/s ;; 서쪽에서 남으로 53° // The total must be 0: 3.0 west and 4.0 south ;; size: √(3.0² + 4.0²) = 5.0 kg·m/s ;; 53° south of west
E 베타 붕괴에서 전자의 에너지가 매번 다른 것이 왜 문제였을까요? // Why was the varying electron energy in beta decay a puzzle?
> 입자 둘로만 나뉘면 에너지가 늘 같아야 해요. ;; 실제로는 여러 값이 나와 보존 법칙이 깨진 듯 보였어요. ;; 셋째 입자(중성미자)가 나머지를 가져간다고 하면 풀려요. // With only two products the energy should always be the same. ;; The range of values seemed to break conservation. ;; A third particle, the neutrino, carries the rest.
@sph4u-d 2
#1
+ r은 겉면이 아니라 중심에서 잰 거리예요. 높이 h라면 r = R + h예요. // r is measured from the centre: at height h, r = R + h.
+ 먼 거리에서 중력 위치 에너지는 E_g = −{GMm|r}이고, 탈출 속력은 √(2GM/r)이에요. // Far away, gravitational energy is E_g = −{GMm|r}, and escape speed is √(2GM/r).
E 지구 반지름만큼 높은 곳(r = 2R)에서 g는? // Find g at a height equal to Earth's radius (r = 2R).
> 거리 2배 → {1|4} ;; 9.8 ÷ 4 = 2.5 N/kg // Twice the distance gives {1|4} ;; 9.8 ÷ 4 = 2.5 N/kg
E 지구 중심에서 7.0 × 10^6 m인 위성의 속력은? (GM = 3.99 × 10^14 m³/s²) // Find the speed of a satellite 7.0 × 10^6 m from Earth's centre. (GM = 3.99 × 10^14 m³/s²)
> 중력이 구심력이에요: {GMm|r²} = {mv²|r}. m과 r 하나를 지우면 v = √(GM/r) ;; √(5.7 × 10^7) = 7.5 × 10^3 m/s // Gravity is the centripetal force: {GMm|r²} = {mv²|r}. Cancel m and one r: v = √(GM/r) ;; √(5.7 × 10^7) = 7.5 × 10^3 m/s
E 우주정거장에도 중력이 있는데 왜 우주인은 떠다닐까요? // Gravity acts at the space station, so why do astronauts float?
> 그 높이의 g는 땅의 약 90%예요. ;; 정거장과 사람이 함께 지구 둘레로 계속 떨어져요. ;; 서로 누르지 않아 떠 있는 것처럼 보여요. // g there is about 90% of ground value. ;; The station and crew fall around Earth together. ;; They do not press on each other, so they seem to float.
#2
+ 전기장은 벡터라 여러 전하가 있으면 방향까지 더해요. // Electric field is a vector; with several charges, add with direction.
+ 전기력선은 +에서 나와 −로 들어가고, 빽빽할수록 세요. 서로 만나지 않아요. // Field lines leave + and enter −; closer lines mean stronger, and they never cross.
E +2.0 μC와 −3.0 μC가 0.30 m 떨어져 있어요. 힘은? (k = 9.0 × 10^9) // +2.0 μC and −3.0 μC are 0.30 m apart. Find the force. (k = 9.0 × 10^9)
> 9.0 × 10^9 × 2.0 × 10^-6 × 3.0 × 10^-6 ÷ 0.30² ;; 0.054 ÷ 0.090 = 0.60 N, 서로 당겨요. // 9.0 × 10^9 × 2.0 × 10^-6 × 3.0 × 10^-6 ÷ 0.30² ;; 0.054 ÷ 0.090 = 0.60 N, attractive
E 전기장 500 N/C 속 전자가 받는 힘의 크기와 방향은? // Find the force on an electron in a 500 N/C field.
> F = qE = 1.6 × 10^-19 × 500 = 8.0 × 10^-17 N ;; 전자는 음전하라 전기장과 반대 방향이에요. // F = qE = 1.6 × 10^-19 × 500 = 8.0 × 10^-17 N ;; It is negative, so opposite to the field.
#3
+ 전하가 얻는 에너지는 qΔV예요. 전자 하나가 100 V를 지나면 100 eV를 얻어요. // Energy gained is qΔV: an electron crossing 100 V gains 100 eV.
+ 밀리컨은 기름방울의 전하가 늘 1.6 × 10⁻¹⁹ C의 정수배임을 찾았어요. // Millikan found oil drop charges are whole-number multiples of 1.6 × 10⁻¹⁹ C.
E 간격 0.020 m, 전압 400 V인 두 판 사이의 전기장은? // Find the field between plates 0.020 m apart at 400 V.
> 400 ÷ 0.020 ;; 2.0 × 10^4 V/m (= N/C) // 400 ÷ 0.020 ;; 2.0 × 10^4 V/m (= N/C)
E 정지한 전자가 200 V로 가속됐어요. 속력은? (m = 9.11 × 10^-31 kg) // An electron at rest is accelerated by 200 V. Find its speed. (m = 9.11 × 10^-31 kg)
> qΔV = 1.6 × 10^-19 × 200 = 3.2 × 10^-17 J ;; 이 에너지가 모두 ½mv²가 되므로 v = √(2E/m)이에요: v = √(2 × 3.2 × 10^-17 ÷ (9.11 × 10^-31)) ;; 8.4 × 10^6 m/s // qΔV = 1.6 × 10^-19 × 200 = 3.2 × 10^-17 J ;; All this energy becomes ½mv², so v = √(2E/m): v = √(2 × 3.2 × 10^-17 ÷ (9.11 × 10^-31)) ;; 8.4 × 10^6 m/s
E 무게 4.8 × 10^-15 N인 기름방울이 1.0 × 10^4 N/C에서 떠 있어요. 남는 전자는 몇 개? // An oil drop of weight 4.8 × 10^-15 N floats in 1.0 × 10^4 N/C. How many extra electrons does it have?
> qE = mg → q = 4.8 × 10^-15 ÷ (1.0 × 10^4) = 4.8 × 10^-19 C ;; 4.8 ÷ 1.6 = 3개 // qE = mg, so q = 4.8 × 10^-15 ÷ (1.0 × 10^4) = 4.8 × 10^-19 C ;; 4.8 ÷ 1.6 = 3 electrons
#4
+ 오른손 법칙(양전하): 엄지 = 속도, 손가락 = 자기장, 손바닥 = 힘. 음전하는 반대예요. // Right-hand rule for positive charge: thumb = velocity, fingers = field, palm = force. Reverse for negative.
+ 자기력은 일을 하지 않아요. 속도와 늘 수직이기 때문이에요. // Magnetic force does no work because it is always perpendicular to velocity.
E 양성자(1.67 × 10^-27 kg)가 2.0 × 10^6 m/s로 0.50 T에 수직으로 들어가요. 반지름은? // A proton (1.67 × 10^-27 kg) enters 0.50 T at right angles at 2.0 × 10^6 m/s. Find the radius.
> r = {mv|qB} ;; 1.67 × 10^-27 × 2.0 × 10^6 ÷ (1.6 × 10^-19 × 0.50) = 0.042 m // r = {mv|qB} ;; 1.67 × 10^-27 × 2.0 × 10^6 ÷ (1.6 × 10^-19 × 0.50) = 0.042 m
E 길이 0.25 m 도선에 4.0 A가 0.60 T와 수직으로 흘러요. 힘은? // A 0.25 m wire carries 4.0 A at right angles to 0.60 T. Find the force.
> F = BIL = 0.60 × 4.0 × 0.25 ;; 0.60 N // F = BIL = 0.60 × 4.0 × 0.25 ;; 0.60 N
E 오로라가 극지방에서 보이는 까닭은? // Why are auroras seen near the poles?
> 태양에서 온 전하가 지구 자기장에 휘어요. ;; 자기력선을 따라 나선을 그리며 극 쪽으로 내려와요. ;; 산소와 질소에 부딪혀 빛을 내요. // Charged particles from the Sun are bent by Earth's field. ;; They spiral along field lines toward the poles. ;; They hit oxygen and nitrogen, which glow.
#5
+ 입자를 주고받으며 힘이 전달된다고 봐요: 광자(전자기), 글루온(강한), W와 Z(약한). // Forces act by exchanging particles: photons (electromagnetic), gluons (strong), W and Z (weak).
+ 전기력이 중력보다 훨씬 세지만, 별이나 행성에는 +와 −가 거의 같은 수라 서로 지워져요. 중력은 당기기만 해서 지워지지 않고 쌓이므로 큰 규모에서는 중력이 이겨요. // Electric force is far stronger than gravity, but stars and planets have nearly equal + and −, which cancel. Gravity only attracts, so it never cancels and keeps adding up. On large scales gravity wins.
E 핵 속 양성자는 서로 미는데 왜 흩어지지 않을까요? // Protons in a nucleus repel. Why does it hold together?
> 강한 핵력이 전기력보다 훨씬 세요. ;; 아주 가까울 때만(약 10⁻¹⁵ m) 작용해요. ;; 핵이 너무 크면 먼 양성자까지 못 붙잡아 불안정해요. // The strong force is much stronger than the electric force. ;; It works only very close, about 10⁻¹⁵ m. ;; In very large nuclei it cannot reach across, so they are unstable.
E 어떤 힘일까요: 사과가 떨어짐, 정전기, 중성자가 양성자로 바뀜, 쿼크를 묶음. // Name the force: a falling apple, static cling, a neutron becoming a proton, quarks held together.
> 사과: 중력 ;; 정전기: 전자기력 ;; 중성자 → 양성자: 약한 핵력 ;; 쿼크: 강한 핵력 // Apple: gravity ;; Static: electromagnetic ;; Neutron to proton: weak ;; Quarks: strong
E 작은 자석이 지구 전체의 중력을 이기고 못을 들어요. 무엇을 보여 줄까요? // A small magnet lifts a nail against the whole Earth's gravity. What does this show?
> 못에는 지구 전체가 아래로 당기는 중력이 작용해요. ;; 자석의 전자기력이 그보다 커요. ;; 중력이 기본 힘 중 가장 약하다는 뜻이에요. // The whole Earth pulls the nail down. ;; The magnet's electromagnetic force beats it. ;; Gravity is the weakest fundamental force.
@sph4u-e 1
#1
+ 회절은 틈이 파장과 비슷할 때 뚜렷해요. 그래서 소리는 문 뒤로 돌아가도 빛은 잘 안 돌아가요. // Diffraction is strong when the gap is close to the wavelength, so sound bends around doors but light barely does.
+ 회절격자는 슬릿이 아주 많아 밝은 무늬가 좁고 또렷해요. // A diffraction grating has many slits, making narrow, sharp bright lines.
E 이중 슬릿 간격 0.10 mm, 거리 1.5 m, 무늬 간격 7.5 mm예요. 파장은? // Double slits 0.10 mm apart give fringes 7.5 mm apart at 1.5 m. Find the wavelength.
> λ = {dΔx|L} ;; 1.0 × 10^-4 × 7.5 × 10^-3 ÷ 1.5 = 5.0 × 10^-7 m = 500 nm (초록) // λ = {dΔx|L} ;; 1.0 × 10^-4 × 7.5 × 10^-3 ÷ 1.5 = 5.0 × 10^-7 m = 500 nm (green)
E 1 cm에 5000줄인 격자에 600 nm 빛을 비추면 1차 밝은 무늬의 각은? // 600 nm light hits a grating with 5000 lines per cm. Find the first-order angle.
> d = 0.01 ÷ 5000 = 2.0 × 10^-6 m ;; sin θ = 6.0 × 10^-7 ÷ (2.0 × 10^-6) = 0.30 ;; θ = 17° // d = 0.01 ÷ 5000 = 2.0 × 10^-6 m ;; sin θ = 6.0 × 10^-7 ÷ (2.0 × 10^-6) = 0.30 ;; θ = 17°
#2
+ 밝은 무늬는 경로 차 = mλ, 어두운 무늬는 (m + ½)λ예요(m = 0, 1, 2, …). // Bright: path difference = mλ. Dark: (m + ½)λ, with m = 0, 1, 2, …
+ 어두운 곳의 에너지는 사라진 것이 아니라 밝은 곳으로 옮겨 간 것이에요. // Energy missing from dark bands is not lost; it appears in the bright ones.
E 파장 500 nm, 경로 차 1750 nm인 곳은 밝을까요, 어두울까요? // The path difference is 1750 nm for 500 nm light. Is it bright or dark?
> 1750 ÷ 500 = 3.5 ;; 반 파장이 남아 상쇄: 어두워요. // 1750 ÷ 500 = 3.5 ;; A leftover half wavelength cancels: dark.
E 3차 밝은 무늬(m = 3)에서 600 nm 빛의 경로 차는? // Find the path difference at the third-order bright band (m = 3) for 600 nm light.
> mλ = 3 × 600 ;; 1800 nm = 1.8 × 10^-6 m // mλ = 3 × 600 ;; 1800 nm = 1.8 × 10^-6 m
E 스피커 두 개가 340 Hz(속력 340 m/s)를 같은 위상으로 내요. 거리가 4.0 m와 4.5 m인 곳의 소리는? // Two speakers in phase play 340 Hz (speed 340 m/s). How loud is it at 4.0 m from one and 4.5 m from the other?
> λ = 340 ÷ 340 = 1.0 m ;; 경로 차: 0.5 m = ½λ ;; 상쇄 간섭이라 아주 작게 들려요. // λ = 340 ÷ 340 = 1.0 m ;; path difference: 0.5 m = ½λ ;; Destructive interference: very quiet
#3
+ 말뤼스 법칙: I = I₀ cos² θ. 편광판 사이의 각이 커질수록 어두워져요. // Malus's law: I = I₀ cos² θ. The bigger the angle between polarizers, the dimmer.
+ 물이나 눈에서 반사된 빛은 주로 수평으로 편광돼요. 그래서 선글라스는 수직 방향만 통과시켜요. // Light reflected off water or snow is mostly polarized horizontally, so sunglasses pass only vertical.
E 편광된 빛 80 W/m²가 60° 돌린 편광판을 지나면? // Polarized light of 80 W/m² passes a polarizer turned 60°. What intensity remains?
> 80 × cos² 60° = 80 × 0.25 ;; 20 W/m² // 80 × cos² 60° = 80 × 0.25 ;; 20 W/m²
E 90°로 놓인 두 편광판 사이에 45° 편광판을 넣으면 왜 빛이 나올까요? // Why does light appear when a 45° polarizer goes between two crossed ones?
> 45° 판이 빛의 편광 방향을 45°로 바꿔요. ;; 그 빛은 마지막 판과 90°가 아니라 45°예요. ;; 매번 cos² 45° = ½씩 통과해요. // The middle one turns the light's direction to 45°. ;; It then meets the last at 45°, not 90°. ;; Each step passes cos² 45° = ½.
E 소리는 왜 편광되지 않을까요? // Why can't sound be polarized?
> 편광은 진행 방향에 수직인 떨림 가운데 하나를 고르는 거예요. ;; 소리는 종파라 진행 방향으로만 떨려요. ;; 고를 방향이 없어요. // Polarizing selects one of the vibrations across the travel direction. ;; Sound is longitudinal, vibrating only along it. ;; There is nothing to select.
#4
+ 막 속에서는 파장이 λ ÷ n으로 짧아져요. 경로 차는 막 두께의 2배예요. // Inside a film the wavelength is λ ÷ n, and the path difference is twice the thickness.
+ 비눗막이 아주 얇아지면 앞면만 뒤집혀 두 빛이 상쇄돼 검게 보여요. // A very thin soap film looks black because only the front reflection flips, so the two cancel.
E 유리(n = 1.5) 위 코팅(n = 1.38)으로 550 nm 반사를 없애려면 최소 두께는? // Find the minimum coating thickness (n = 1.38) on glass (n = 1.5) to cancel 550 nm reflection.
> 공기 → 코팅, 코팅 → 유리 모두 굴절률이 커지는 곳이라 둘 다 뒤집혀 비겨요. 그러니 왕복 거리만으로 반 파장 어긋나면 돼요: 2t = ½ × 막 속 파장 ;; t = 550 ÷ (4 × 1.38) = 약 100 nm // Air → coating and coating → glass both go to a larger index, so both flips cancel out. The round trip alone must give half a wavelength: 2t = ½ × wavelength in the film ;; t = 550 ÷ (4 × 1.38) = about 100 nm
E 공기 중 비눗막(n = 1.33)이 600 nm를 밝게 반사하는 최소 두께는? // Find the thinnest soap film (n = 1.33) in air that reflects 600 nm brightly.
> 앞면만 뒤집히므로 밝으려면 2t = ½ × 막 속 파장 ;; t = 600 ÷ (4 × 1.33) = 113 nm // Only the front flips, so bright means 2t = ½ × wavelength in film ;; t = 600 ÷ (4 × 1.33) = 113 nm
E 물 위 기름막의 색이 보는 각도에 따라 달라지는 까닭은? // Why do colours of oil on water change with viewing angle?
> 각도에 따라 막 속 경로의 길이가 달라져요. ;; 보강되는 파장이 바뀌어요. ;; 막의 두께도 곳마다 달라 여러 색 띠가 보여요. // The path in the film depends on angle. ;; A different wavelength is reinforced. ;; The film's thickness also varies, giving bands.
#5
+ 전자기파에서 전기장과 자기장은 서로 수직이고, 진행 방향과도 수직이에요. // In an electromagnetic wave the electric and magnetic fields are at right angles to each other and to the travel direction.
+ 맥스웰은 계산한 파동의 속력이 빛의 속력과 같음을 보고 빛이 전자기파라고 했어요. // Maxwell found his predicted waves moved at light speed, so light is electromagnetic.
E 물방울이 무지개를 만드는 순서는? // How do raindrops make a rainbow?
> 들어갈 때 색마다 다르게 꺾여요(분산). ;; 뒷면에서 반사돼요. ;; 나올 때 다시 꺾여 약 40~42°로 색이 갈라져요. // Colours bend differently on entering (dispersion). ;; They reflect off the back. ;; They bend again on leaving, spreading at about 40–42°.
E 노을이 붉은 까닭은? // Why are sunsets red?
> 해가 낮으면 빛이 공기를 오래 지나요. ;; 파란빛은 옆으로 산란되어 빠져요. ;; 남은 붉은빛이 눈에 와요. // At sunset light crosses much more air. ;; Blue is scattered away. ;; The remaining red reaches you.
E FM 라디오 100 MHz의 파장과 반 파장 안테나의 길이는? // Find the wavelength of 100 MHz FM radio and the length of a half-wave antenna.
> λ = 3.0 × 10^8 ÷ (1.0 × 10^8) = 3.0 m ;; 절반: 1.5 m // λ = 3.0 × 10^8 ÷ (1.0 × 10^8) = 3.0 m ;; half: 1.5 m
@sph4u-f 1
#1
+ Δt₀(고유 시간)는 두 사건이 같은 곳에서 일어나는 기준틀, 즉 시계와 함께 있는 사람이 잰 시간이에요. // Proper time Δt₀ is measured where both events happen at the same place, by someone with the clock.
+ 길이는 움직이는 방향으로만 줄어들어요. // Length contracts only along the direction of motion.
E 0.60c로 나는 길이 100 m 우주선을 땅에서 재면? // A 100 m ship passes at 0.60c. What length is measured from the ground?
> √(1 − 0.36) = 0.80 ;; 100 × 0.80 = 80 m // √(1 − 0.36) = 0.80 ;; 100 × 0.80 = 80 m
E 수명 2.2 μs인 뮤온이 0.995c로 날아요. 땅에서 본 수명과 날아가는 거리는? // Muons live 2.2 μs and travel at 0.995c. Find their lifetime and distance as seen from Earth.
> √(1 − 0.995²) = 0.0999 ;; 2.2 ÷ 0.0999 = 22 μs ;; 0.995 × 3.0 × 10^8 × 22 × 10^-6 = 6.6 km, 그래서 땅까지 와요. // √(1 − 0.995²) = 0.0999 ;; 2.2 ÷ 0.0999 = 22 μs ;; 0.995 × 3.0 × 10^8 × 22 × 10^-6 = 6.6 km, so many reach the ground
#2
+ 양성자와 중성자를 따로 잰 질량의 합보다, 뭉친 핵의 질량이 조금 작아요. 이 차이가 질량 결손이에요. 뭉칠 때 그만큼 에너지가 나온 것이고, 다시 떼려면 같은 에너지(결합 에너지)를 넣어야 해요. // A nucleus has slightly less mass than its protons and neutrons weighed separately. The difference is the mass defect: that much energy left when they joined, and the same energy (binding energy) must go back in to pull them apart.
+ 1 u가 모두 에너지가 되면 931.5 MeV예요. // 1 u is equivalent to 931.5 MeV.
E 질량 0.0010 kg이 모두 에너지가 되면? // How much energy is 0.0010 kg of mass?
> E = 0.0010 × (3.0 × 10^8)² ;; 9.0 × 10^13 J // E = 0.0010 × (3.0 × 10^8)² ;; 9.0 × 10^13 J
E 핵반응에서 질량이 0.0189 u 줄었어요. 나온 에너지는 몇 MeV? // A nuclear reaction loses 0.0189 u. How many MeV are released?
> 0.0189 × 931.5 ;; 17.6 MeV (중수소와 삼중수소의 핵융합) // 0.0189 × 931.5 ;; 17.6 MeV (deuterium–tritium fusion)
E 전자와 양전자가 만나 사라지면 에너지는? (전자의 정지 에너지 0.511 MeV) // An electron and positron annihilate. How much energy appears? (rest energy 0.511 MeV each)
> 2 × 0.511 = 1.022 MeV ;; 반대쪽으로 가는 감마선 2개가 나와요. PET 검사가 이것을 이용해요. // 2 × 0.511 = 1.022 MeV ;; Two gamma rays leave in opposite directions; PET scans use them.
#3
+ 빛의 세기는 광자의 수, 진동수는 광자 하나의 에너지를 정해요. 세기를 키우면 전자가 많이 나올 뿐 빨라지지 않아요. // Intensity sets the number of photons; frequency sets each one's energy. Brighter light frees more electrons, not faster ones.
+ hc = 1240 eV·nm를 쓰면 계산이 쉬워요. // Using hc = 1240 eV·nm makes calculation easy.
E 400 nm 광자의 에너지는 몇 eV? // Find the energy of a 400 nm photon in eV.
> E = 1240 ÷ 400 ;; 3.1 eV // E = 1240 ÷ 400 ;; 3.1 eV
E 일함수 2.3 eV인 금속에 400 nm(3.1 eV)를 비추면 전자의 최대 에너지는? // Light of 400 nm (3.1 eV) hits a metal with work function 2.3 eV. Find the maximum electron energy.
> 광자가 준 에너지에서 금속을 빠져나오는 데 쓴 일함수를 빼요: 3.1 − 2.3 ;; 0.8 eV // Take the photon's energy and subtract what it costs to leave the metal (the work function): 3.1 − 2.3 ;; 0.8 eV
E 같은 금속(2.3 eV)에 아주 밝은 620 nm 빛을 비추면? // What if very bright 620 nm light hits the same metal (2.3 eV)?
> E = 1240 ÷ 620 = 2.0 eV ;; 2.3 eV보다 작아요. ;; 아무리 밝아도 전자가 안 나와요. // E = 1240 ÷ 620 = 2.0 eV ;; Less than 2.3 eV ;; No electrons, however bright.
#4
+ 큰 물체는 운동량이 커서 파장이 너무 짧아 파동성이 보이지 않아요. // Large objects have so much momentum that their wavelength is too short to notice.
+ 불확정성은 기계가 나빠서가 아니라 자연의 성질이에요: ΔxΔp ≥ {h|4π}. // Uncertainty is a property of nature, not poor tools: ΔxΔp ≥ {h|4π}.
E 전자(9.11 × 10^-31 kg)가 2.0 × 10^6 m/s로 날아요. 물질파의 파장은? (h = 6.63 × 10^-34) // An electron (9.11 × 10^-31 kg) moves at 2.0 × 10^6 m/s. Find its wavelength. (h = 6.63 × 10^-34)
> mv = 1.82 × 10^-24 kg·m/s ;; 6.63 × 10^-34 ÷ (1.82 × 10^-24) = 3.6 × 10^-10 m, 원자 크기와 비슷해요. // mv = 1.82 × 10^-24 kg·m/s ;; 6.63 × 10^-34 ÷ (1.82 × 10^-24) = 3.6 × 10^-10 m, about atom size
E 0.15 kg 공이 40 m/s로 날 때 파장은? 왜 못 볼까요? // Find the wavelength of a 0.15 kg ball at 40 m/s. Why can't we see it?
> 6.63 × 10^-34 ÷ 6.0 = 1.1 × 10^-34 m ;; 핵보다도 훨씬 작아 회절시킬 틈이 없어요. // 6.63 × 10^-34 ÷ 6.0 = 1.1 × 10^-34 m ;; Far smaller than a nucleus, so no gap can diffract it.
E 전자 현미경이 광학 현미경보다 작은 것을 보는 까닭은? // Why can electron microscopes see smaller things than light microscopes?
> 파장보다 훨씬 작은 것은 구별하기 어려워요. ;; 빛은 400~700 nm, 빠른 전자는 0.01 nm보다 짧기도 해요. ;; 그래서 바이러스와 원자까지 볼 수 있어요. // Details much smaller than the wavelength blur. ;; Light is 400–700 nm; fast electrons can be below 0.01 nm. ;; So viruses and even atoms can be seen.
#5
+ 양성자는 쿼크 uud(+⅔ +⅔ −⅓ = +1), 중성자는 udd(0)예요. // A proton is quarks uud (+⅔ +⅔ −⅓ = +1); a neutron is udd (0).
+ GPS는 특수·일반 상대성 이론의 시간 차이를 고치지 않으면 하루에 약 10 km씩 틀려요. // Without relativity corrections GPS would drift about 10 km a day.
E 쿼크 전하로 중성자가 중성임을 보이세요. (u +⅔, d −⅓) // Use quark charges to show a neutron is neutral. (u +⅔, d −⅓)
> 중성자는 udd ;; ⅔ − ⅓ − ⅓ = 0 // A neutron is udd. ;; ⅔ − ⅓ − ⅓ = 0
E 베타 붕괴에서 쿼크는 어떻게 바뀔까요? // What happens to the quarks in beta decay?
> 중성자 udd가 양성자 uud가 돼요. ;; d 쿼크 하나가 u로 바뀌어요. ;; W⁻ 입자를 거쳐 전자와 반중성미자가 나와요. // Neutron udd becomes proton uud. ;; One d quark turns into u. ;; Through a W⁻, an electron and antineutrino appear.
E 0.5c로 나는 우주선이 앞으로 빛을 쏘아요. 땅에서 보면 그 빛은 1.5c일까요? // A ship at 0.5c shines light forward. Does the ground see 1.5c?
> 빛의 속력은 모든 관성 기준틀에서 c예요. ;; 땅에서도 c예요. ;; 그 대신 시간과 길이가 다르게 측정돼요. // Light travels at c in every inertial frame. ;; The ground also measures c. ;; Time and length measurements differ instead.
@ses4u-b 4
#1
+ 우주 배경 복사는 우주가 약 38만 살 때, 식어서 빛이 자유롭게 갈 수 있게 된 때의 빛이에요. // The cosmic background is light from about 380 000 years after the Big Bang, when the cooling universe became clear.
+ 은하가 공간 속을 날아가는 것이 아니라 공간 자체가 늘어나요. 부푸는 빵 속 건포도와 같아요. // Space itself stretches, like rising dough carrying raisins apart.
E H₀ = 70 (km/s)/Mpc일 때 100 Mpc 떨어진 은하의 멀어지는 속력은? // With H₀ = 70 (km/s)/Mpc, how fast does a galaxy 100 Mpc away recede?
> v = H₀d = 70 × 100 ;; 7000 km/s // v = H₀d = 70 × 100 ;; 7000 km/s
E 원래 656 nm인 수소 선이 은하에서 689 nm로 보여요. 속력은? // A hydrogen line at 656 nm appears at 689 nm from a galaxy. Estimate its speed.
> 늘어난 비: (689 − 656) ÷ 656 = 0.050 ;; 0.050 × 3.0 × 10^5 = 1.5 × 10^4 km/s (어림값) // shift: (689 − 656) ÷ 656 = 0.050 ;; 0.050 × 3.0 × 10^5 = 1.5 × 10^4 km/s (approximate)
E 모든 은하가 우리에게서 멀어지니 우리가 우주의 중심일까요? // All distant galaxies recede from us. Are we at the centre?
> 부푸는 빵의 어느 건포도에서 봐도 다른 건포도가 멀어져요. ;; 어느 은하에서 봐도 똑같이 보여요. ;; 특별한 중심은 없어요. // From any raisin in rising dough, all others move away. ;; Every galaxy sees the same. ;; There is no special centre.
#2
+ H-R도의 왼쪽은 뜨겁고 위는 밝아요. 대각선 띠가 주계열이고, 오른쪽 위가 거성, 왼쪽 아래가 백색 왜성이에요. // On an H-R diagram left is hot and up is bright. The diagonal band is the main sequence, giants are upper right and white dwarfs lower left.
+ 겉보기 밝기는 거리에 따라 달라져요. 그래서 모든 별을 10 pc에 놓았다고 보고 견준 것이 절대 등급이에요. 숫자가 작을수록 밝고, 5등급 차이는 100배예요. // How bright a star looks depends on distance. Absolute magnitude compares all stars as if they were 10 pc away. Smaller numbers are brighter, and 5 magnitudes is 100 times.
E 표면 온도가 낮은데 아주 밝은 별은 어떤 별일까요? // A star is cool but very luminous. What is it?
> 차가운 별은 같은 넓이에서 빛을 적게 내요. ;; 그런데 밝다면 겉넓이가 아주 커야 해요. ;; 적색 거성이나 초거성이에요. // A cool surface gives little light per area. ;; To be bright it must have a huge surface. ;; It is a red giant or supergiant.
E 겉보기 등급 1인 별과 6인 별은 밝기가 몇 배 차이일까요? // How much brighter is a magnitude 1 star than a magnitude 6 star?
> 차이는 5등급 ;; 1등급 별이 100배 밝아요. // The difference is 5 magnitudes. ;; The magnitude 1 star is 100 times brighter.
E 가장 강한 빛의 파장이 290 nm인 별의 온도는? (λT = 2.9 × 10^6 nm·K) // A star's light peaks at 290 nm. Find its temperature. (λT = 2.9 × 10^6 nm·K)
> T = 2.9 × 10^6 ÷ 290 ;; 1.0 × 10^4 K, 청백색 별이에요(태양은 약 5800 K). // T = 2.9 × 10^6 ÷ 290 ;; 1.0 × 10^4 K, a blue-white star (the Sun is about 5800 K)
#3
+ 가벼운 핵이 합쳐지면 에너지가 나오지만, 철에 이르면 더 합쳐도 에너지가 나오지 않아요. 그래서 중심이 철이 되면 버틸 힘을 잃고 무너져요. 금 같은 무거운 원소는 초신성이나 중성자별 충돌에서 생겨요. // Joining light nuclei releases energy, but from iron on, joining gives none. When the core becomes iron the star loses its support and collapses. Heavy elements such as gold form in supernovas or neutron star collisions.
+ 백색 왜성은 태양 질량의 약 1.4배까지만 버텨요(찬드라세카르 한계). // A white dwarf can be at most about 1.4 solar masses (the Chandrasekhar limit).
E 태양은 블랙홀이 될까요? // Will the Sun become a black hole?
> 블랙홀이 되려면 처음 질량이 대략 태양의 20배를 넘어야 해요. ;; 태양은 적색 거성을 거쳐 백색 왜성이 돼요. // That takes a birth mass of roughly 20 Suns or more. ;; The Sun will become a red giant, then a white dwarf.
E 빛도 못 나오는 블랙홀을 어떻게 찾을까요? // How do we find black holes if light cannot escape?
> 보이지 않는 것 둘레를 빨리 도는 별을 찾아요. ;; 빨려 드는 기체가 뜨거워져 내는 X선을 봐요. ;; 합쳐질 때의 중력파를 재요. // Look for stars circling something unseen. ;; Detect X-rays from hot gas falling in. ;; Measure gravitational waves from mergers.
E 무거운 별은 연료가 더 많은데 왜 더 짧게 살까요? // Massive stars have more fuel, so why do they die sooner?
> 중력이 커서 중심이 훨씬 뜨겁고 빽빽해요. ;; 핵융합이 아주 빨라요. ;; 연료는 10배라도 1000배 넘게 빨리 써요. // Strong gravity makes the core hotter and denser. ;; Fusion runs far faster. ;; With 10 times the fuel they burn it over 1000 times faster.
#4
+ 세페이드 변광성은 밝아졌다 어두워지기를 되풀이하는 별이고, 주기가 길수록 실제로 밝아요. 주기를 재면 실제 밝기를 알 수 있어요. 그런데 얼마나 어둡게 보이는지를 견주면 거리가 나와요. // Cepheid variables brighten and fade over and over, and the longer the period, the brighter they really are. Measure the period to get the true brightness, then compare it with how dim the star looks to find the distance.
+ 거리가 2배면 보이는 밝기는 {1|4}이에요. // Twice the distance means {1|4} the apparent brightness.
E 똑같은 별 둘 중 하나가 9배 어둡게 보여요. 거리는 몇 배일까요? // Of two identical stars, one looks 9 times dimmer. How much farther is it?
> 밝기는 거리의 제곱에 반비례해요. ;; √9 = 3배 멀어요. // Brightness follows the inverse square of distance. ;; √9 = 3 times farther
E 25 pc 떨어진 별의 연주 시차는? // What is the parallax of a star 25 pc away?
> p = 1 ÷ d = 1 ÷ 25 ;; 0.040″ // p = 1 ÷ d = 1 ÷ 25 ;; 0.040″
#5
+ 연속 스펙트럼은 뜨겁고 빽빽한 물체, 방출선은 뜨거운 옅은 기체, 흡수선은 앞에 있는 차가운 기체 때문에 생겨요. // Hot dense objects give continuous spectra, hot thin gas gives emission lines, and cooler gas in front gives absorption lines.
+ 대기가 X선과 대부분의 적외선을 막아서 그런 망원경은 우주에 띄워요. // Air blocks X-rays and most infrared, so those telescopes go to space.
E 제임스 웹 망원경은 왜 적외선을 볼까요? // Why does the James Webb telescope observe infrared?
> 아주 먼 은하의 빛은 늘어나 적외선이 됐어요. ;; 적외선은 먼지를 뚫어요. ;; 망원경 자체의 열을 줄이려고 차갑게 해요. // Light from very distant galaxies is stretched into infrared. ;; Infrared passes through dust. ;; It is kept cold so its own heat does not interfere.
E 별빛의 흡수선 위치가 실험실의 수소, 헬륨 선과 같아요. 무엇을 알 수 있을까요? // A star's absorption lines match hydrogen and helium in the lab. What does this tell us?
> 원소마다 흡수하는 파장이 정해져 있어요. ;; 별의 바깥층에 수소와 헬륨이 있다는 뜻이에요. // Each element absorbs its own wavelengths. ;; The star's outer layer contains hydrogen and helium.
E 전파 망원경은 왜 그렇게 클까요? // Why are radio telescopes so large?
> 전파는 파장이 길어 회절로 흐려지기 쉬워요. ;; 지름이 클수록 또렷해요. ;; 신호도 약해 넓게 모아야 해요. // Long radio waves blur by diffraction. ;; A larger dish gives sharper images. ;; Signals are weak, so more area helps.
@ses4u-c 2
#1
+ 돌던 구름이 줄어들며 빨라져 납작한 원반이 됐어요. 행성은 그 원반 안에서 생겨서 거의 같은 면에서 같은 방향으로 돌아요. // A turning cloud shrank, sped up and flattened into a disk. The planets formed inside it, so they go around in nearly the same plane and direction.
+ 얼음이 얼 수 있는 경계를 동결선이라고 해요. 화성과 목성 사이쯤이에요. // The frost line, where ice could form, lies between Mars and Jupiter.
E 태양계가 원반에서 생겼다는 증거 두 가지는? // Give two pieces of evidence that the solar system formed from a disc.
> 행성이 거의 같은 면에서 같은 방향으로 공전해요. ;; 다른 젊은 별 둘레에서 원반이 실제로 보여요. // Planets orbit in nearly one plane, the same way. ;; Discs are seen around other young stars.
E 수축하는 구름이 왜 점점 빨리 돌까요? // Why does a shrinking cloud spin faster?
> 각운동량이 보존돼요. ;; 반지름이 줄면 회전이 빨라져야 해요. ;; 피겨 선수가 팔을 오므릴 때와 같아요. // Angular momentum is conserved. ;; A smaller radius means faster spin. ;; It is like a skater pulling in their arms.
E 다른 별에서는 목성만 한 행성이 별 바로 옆에 있기도 해요. 어떻게 설명할까요? // Some stars have Jupiter-size planets very close in. How can that be?
> 그곳은 뜨거워 얼음과 기체가 모이기 어려워요. ;; 먼 곳에서 생긴 뒤 원반과의 상호작용으로 안쪽으로 옮겨 왔을 거예요. // It is too hot there to gather ice and gas easily. ;; They likely formed far out and moved in by interacting with the disc.
#2
+ 케플러 2법칙은 행성과 태양을 이은 선이 같은 시간에 같은 넓이를 쓸고 간다는 것이에요. 가까울 때는 선이 짧으니 더 빨리 움직여야 넓이가 같아져요. // Kepler's second law says the line from planet to Sun sweeps equal areas in equal times. When the planet is close the line is short, so it must move faster to sweep the same area.
+ 이심률 0은 원, 1에 가까울수록 길쭉한 타원이에요. // Eccentricity 0 is a circle; nearer 1 is more stretched.
E 주기가 27년인 천체의 평균 거리는? // Find the average distance of an object with a 27-year period.
> a³ = 27² = 729 ;; a = 9 AU // a³ = 27² = 729 ;; a = 9 AU
E 지구에서 태양까지 가장 가까울 때 147, 가장 멀 때 152(백만 km)예요. 궤도의 이심률은? // Earth's distance from the Sun ranges from 147 to 152 million km. Find the eccentricity.
> e = (152 − 147) ÷ (152 + 147) ;; 5 ÷ 299 = 0.017, 거의 원이에요. // e = (152 − 147) ÷ (152 + 147) ;; 5 ÷ 299 = 0.017, nearly a circle
#3
+ 소행성이 충돌하면 충격 석영, 이리듐이 많은 층, 둥근 구덩이가 증거로 남아요. // Impacts leave shocked quartz, iridium-rich layers and round craters as evidence.
+ 지구에는 풍화와 판의 움직임 때문에 달보다 구덩이가 적게 남아 있어요. // Weathering and plate motion have erased most of Earth's craters, unlike the Moon's.
E 혜성의 꼬리는 늘 태양 반대쪽을 향해요. 까닭은? // Why does a comet's tail always point away from the Sun?
> 태양열로 얼음이 기체가 돼요. ;; 태양풍과 햇빛의 압력이 기체와 먼지를 밀어요. ;; 멀어질 때는 꼬리가 앞서 가요. // The Sun's heat turns ice to gas. ;; Solar wind and light pressure push gas and dust away. ;; When leaving the Sun, the tail goes first.
E 공룡이 사라진 6600만 년 전에 큰 충돌이 있었다는 증거는? // What is the evidence for a giant impact 66 million years ago?
> 세계 곳곳의 그 지층에 이리듐이 많아요. ;; 충격 석영과 녹은 유리알이 나와요. ;; 멕시코 칙술루브에 약 180 km 구덩이가 있어요. // That layer is rich in iridium worldwide. ;; It holds shocked quartz and glass beads. ;; Mexico has the Chicxulub crater, about 180 km wide.
E 운석 A는 금속(철, 니켈), B는 암석이에요. 어디에서 왔을까요? // Meteorite A is iron–nickel metal and B is rock. Where did they come from?
> 큰 소행성은 녹으며 무거운 금속이 중심으로 가라앉았어요. ;; 부서진 뒤 A는 핵, B는 겉쪽 조각이에요. ;; 지구 핵의 성분도 짐작하게 해 줘요. // Large asteroids melted and heavy metal sank to the centre. ;; After breaking up, A is core and B is outer rock. ;; They hint at what Earth's core is made of.
#4
+ 생명 가능 지대는 물이 액체일 수 있는 거리의 띠예요. 별이 어두울수록 별에 더 가까워요. // The habitable zone is where water can be liquid; it is closer in for dimmer stars.
+ 행성이 별 앞을 지나면 별빛을 조금 가려요. 별빛이 일정한 간격으로 살짝 어두워지면 행성이 돌고 있다는 신호예요. 이 통과법으로 외계 행성을 많이 찾아요. // A planet passing in front of its star blocks a little light. Small dips at regular intervals mean a planet is orbiting. This transit method has found many exoplanets.
E 별빛이 0.01(1%) 어두워졌어요. 행성의 반지름은 별의 몇 배일까요? // A star dims by 0.01 (1%). What is the planet's radius compared with the star's?
> 가린 비율 = (행성 반지름 ÷ 별 반지름)² ;; √0.01 = 0.1배, 태양 앞의 목성쯤이에요. // fraction blocked = (planet radius ÷ star radius)² ;; √0.01 = 0.1, like Jupiter in front of the Sun
E 유로파는 태양에서 먼데도 생명을 찾는 후보예요. 까닭은? // Europa is far from the Sun. Why is it a candidate for life?
> 얼음 껍질 아래에 바다가 있는 듯해요. ;; 목성의 조석력이 속을 주물러 열을 내요. ;; 물과 에너지원이 있어요. // It likely has an ocean under its ice. ;; Jupiter's tides flex and heat the inside. ;; It has water and an energy source.
E 화성은 왜 대기를 거의 잃었을까요? // Why did Mars lose most of its atmosphere?
> 작아서 속이 빨리 식고 자기장이 사라졌어요. ;; 태양풍이 대기를 직접 벗겨 냈어요. ;; 중력도 약해 붙잡지 못했어요. // Being small, it cooled and lost its magnetic field. ;; The solar wind stripped the air. ;; Weak gravity could not hold it.
#5
+ 원 궤도의 식 {GMm|r²} = {mv²|r}에 v = {2πr|T}를 넣어 정리하면 T² = {4π²|GM}r³, 곧 케플러의 3법칙이 돼요. 그래서 도는 천체의 T와 거리만 재면 중심의 질량 M을 구할 수 있어요. // Put v = {2πr|T} into the circular orbit formula {GMm|r²} = {mv²|r} and you get T² = {4π²|GM}r³, Kepler's third law. So measuring T and the distance of an orbiting body gives the central mass M.
+ 명왕성은 궤도 둘레에 비슷한 천체가 많아 2006년에 왜행성으로 분류됐어요. // Pluto shares its zone with similar bodies, so it was classed as a dwarf planet in 2006.
E 지구의 궤도 속력은? (GM태양 = 1.33 × 10^20, r = 1.5 × 10^11 m) // Find Earth's orbital speed. (GM of the Sun = 1.33 × 10^20, r = 1.5 × 10^11 m)
> v = √(GM/r) ;; √(8.87 × 10^8) = 3.0 × 10^4 m/s (30 km/s) // v = √(GM/r) ;; √(8.87 × 10^8) = 3.0 × 10^4 m/s (30 km/s)
E 태양에서 4배 먼 행성의 속력은 몇 배일까요? // A planet is 4 times as far from the Sun. How does its speed compare?
> v는 {1|√r}에 비례해요. ;; {1|√4} = {1|2}배 // v is proportional to {1|√r}. ;; {1|√4} = {1|2} as fast
E 둥글고 태양을 돌지만 궤도에 비슷한 얼음 천체가 많아요. 무엇일까요? // A body is round and orbits the Sun but shares its zone with many icy bodies. What is it?
> 둥글고 태양을 도는 두 조건은 맞아요. ;; 궤도를 치우지 못했어요. ;; 왜행성이에요(예: 명왕성, 에리스). // It is round and orbits the Sun. ;; It has not cleared its zone. ;; A dwarf planet, like Pluto or Eris.
@ses4u-d 2
#1
+ 부정합은 지층이 깎이거나 안 쌓여 시간이 빠진 곳이에요. // An unconformity is a gap in time where layers eroded or never formed.
+ 표준 화석은 짧은 기간에 넓은 곳에 살던 생물이에요. 떨어진 곳의 지층을 맞출 때 써요. // Index fossils lived briefly but widely; they match layers from distant places.
E 아래부터 A, B, C층이 쌓였고 화강암 D가 A와 B만 뚫었어요. C의 바닥에는 D의 조각이 있어요. 순서는? // Layers A, B, C lie from bottom up. Granite D cuts A and B only, and C contains pieces of D. Give the order.
> A 다음 B가 쌓였어요(누중). ;; D가 둘을 뚫었으니 더 젊어요(관입). ;; C에 D의 조각이 있으니 C가 더 젊어요(포함). ;; A → B → D → C // A then B (superposition). ;; D cuts both, so it is younger (cross-cutting). ;; C holds pieces of D, so C is younger (inclusions). ;; A, B, D, C
E 두 절벽에서 같은 삼엽충 종이 나왔어요. 무엇을 알 수 있을까요? // The same trilobite species appears in two cliffs. What does it show?
> 그 종이 짧은 기간만 살았다면 표준 화석이에요. ;; 두 지층은 비슷한 때 쌓였어요(대비). // If it lived only briefly it is an index fossil. ;; Both layers formed at about the same time (correlation).
E 기울어진 지층 위에 수평 지층이 놓여 있어요. 어떤 일이 있었을까요? // Flat layers lie on top of tilted ones. What happened?
> 처음에는 수평으로 쌓였어요. ;; 힘을 받아 기울고 솟아 깎였어요. ;; 다시 가라앉아 새 층이 쌓였어요: 경사 부정합 // The first layers formed flat. ;; They were tilted, lifted and eroded. ;; New layers then formed on top: an angular unconformity.
#2
+ 광물이 굳을 때 시계가 0에서 시작해요. 그래서 화성암을 재기 좋고, 퇴적암은 위아래 화산재로 범위를 정해요. // The clock starts when a mineral solidifies, so igneous rock dates best; sediment is bracketed by ash layers.
+ 남은 비율 = (½)^(지난 시간 ÷ 반감기). // Fraction left = (½)^(time ÷ half-life).
E 암석의 모원소와 자원소의 비가 1 : 7이고 반감기가 7억 년이에요. 나이는? // A rock has a parent-to-daughter ratio of 1 : 7 and a half-life of 700 million years. Find its age.
> 1 : 7이면 처음 8 가운데 1만 남은 거예요: {1|8} = (½)³ → 반감기 3번 ;; 3 × 7억 = 21억 년 // 1 : 7 means 1 of the original 8 is left: {1|8} = (½)³ → 3 half-lives ;; 3 × 700 million = 2.1 billion years
E 공룡 뼈를 탄소-14로 잴 수 없는 까닭은? // Why can't carbon-14 date dinosaur bones?
> 반감기가 5730년이라 5만 년이 지나면 거의 안 남아요. ;; 공룡은 6600만 년보다 오래됐어요. ;; 둘레 화산재의 우라늄이나 칼륨으로 재요. // With a 5730-year half-life, almost none is left after 50 000 years. ;; Dinosaurs are over 66 million years old. ;; Date nearby ash with uranium or potassium instead.
#3
+ 시대의 경계는 대개 대멸종이에요. 고생대 끝(2억 5200만 년 전)이 가장 컸어요. // Era boundaries are usually mass extinctions; the largest ended the Paleozoic 252 million years ago.
+ 광합성 세균이 약 24억 년 전부터 대기에 산소를 쌓았어요. // Photosynthetic bacteria began building up oxygen about 2.4 billion years ago.
E 지구 역사 46억 년을 1년으로 줄이면 공룡이 사라진 6600만 년 전은 며칠일까요? // If Earth's 4.6 billion years were one year, when did the dinosaurs vanish (66 million years ago)?
> 전체에서 차지하는 비율을 365일에 곱해요(4600 = 46억 년을 백만 년으로): 66 ÷ 4600 × 365 = 5.2일 전 ;; 12월 26일쯤이에요. // Take its share of the whole and multiply by 365 days (4600 is 4.6 billion in millions): 66 ÷ 4600 × 365 = 5.2 days before the end ;; About December 26
E 어느 시대의 화석일까요: 삼엽충, 티라노사우루스, 매머드. // Which era: trilobite, Tyrannosaurus, mammoth?
> 삼엽충: 고생대 ;; 티라노사우루스: 중생대(백악기) ;; 매머드: 신생대 // Trilobite: Paleozoic ;; Tyrannosaurus: Mesozoic (Cretaceous) ;; Mammoth: Cenozoic
E 선캄브리아 시대의 화석이 드문 까닭은? // Why are Precambrian fossils rare?
> 생물 대부분이 작고 껍데기나 뼈가 없었어요. ;; 아주 오래된 암석은 변성되거나 깎여 없어졌어요. ;; 스트로마톨라이트 같은 흔적은 남아 있어요. // Most life was small with no shells or bones. ;; Very old rocks were altered or eroded. ;; Traces such as stromatolites remain.
#4
+ 물결 자국, 말라 갈라진 틈, 빗방울 자국은 그때의 환경을 그대로 보여 줘요. // Ripple marks, mud cracks and raindrop prints record the setting directly.
+ 산소-18의 비율로 옛 바닷물의 온도와 얼음의 양을 알아내요. // The share of oxygen-18 reveals past ocean temperature and ice volume.
E 아래부터 사암, 셰일, 석회암 순으로 쌓였어요. 바다의 깊이는 어떻게 바뀌었을까요? // Sandstone, then shale, then limestone lie from bottom up. How did sea depth change?
> 모래는 얕은 해안, 진흙은 조금 더 먼 곳, 석회질은 흙이 거의 안 오는 곳에 쌓여요. ;; 바다가 점점 깊어지고 넓어졌어요(해침). // Sand settles near shore, mud farther out, lime where little sediment arrives. ;; The sea deepened and advanced (transgression).
E 캐나다 북극의 섬에서 나무 화석이 나와요. 두 가지로 설명하세요. // Fossil trees are found on Canada's Arctic islands. Give two explanations.
> 그때는 지구 전체가 지금보다 훨씬 따뜻했어요. ;; 판이 움직여 땅의 위치도 달랐어요. // The whole Earth was much warmer then. ;; Plates have moved, so the land's position differed.
E 오타와의 석회암에서 바다나리 화석이 나왔어요. 당시 환경은? // Sea lily fossils are found in Ottawa's limestone. What was the setting?
> 바다나리는 바다에만 살아요. ;; 석회암은 따뜻하고 얕은 바다에서 생겨요. ;; 약 4억 5천만 년 전 오타와는 얕은 열대 바다였어요. // Sea lilies live only in the sea. ;; Limestone forms in warm shallow water. ;; About 450 million years ago Ottawa was under a shallow tropical sea.
@ses4u-e 2
#1
+ 광물의 조건 다섯: 자연에서 생김, 무기물, 고체, 정해진 화학 성분, 규칙적인 결정 구조. // A mineral is natural, inorganic, solid, of definite composition and with an ordered crystal structure.
+ 손톱은 약 2.5, 구리 동전은 약 3.5, 유리는 약 5.5로 굳기를 어림해요. // Estimate hardness with a fingernail (about 2.5), copper (about 3.5) and glass (about 5.5).
E 손톱에는 안 긁히고 유리를 못 긁으며 산에 거품이 나는 투명한 광물은? // A clear mineral resists a fingernail, does not scratch glass and fizzes in acid. What is it?
> 굳기는 2.5와 5.5 사이예요. ;; 산에 거품: 탄산염 ;; 방해석(굳기 3)이에요. // Hardness is between 2.5 and 5.5. ;; Fizzing in acid means a carbonate. ;; Calcite (hardness 3)
E 금처럼 노란 광물의 조흔색이 검푸른 색이에요. 금일까요? // A golden mineral leaves a greenish-black streak. Is it gold?
> 금의 조흔색은 노란색이에요. ;; 황철석('바보의 금')이에요. ;; 황철석은 금보다 단단하고 두드리면 부서져요. // Gold's streak is yellow. ;; It is pyrite, "fool's gold". ;; Pyrite is harder than gold and shatters.
E 얼음과 석탄은 광물일까요? // Are ice and coal minerals?
> 자연의 얼음은 고체이고 결정 구조가 있어 광물이에요. ;; 석탄은 식물에서 온 유기물이고 결정이 없어 광물이 아니에요. // Natural ice is a crystalline solid, so yes. ;; Coal is organic, from plants, with no crystals, so no.
#2
+ 규산염이 많은 마그마는 밝고 끈적하며(화강암, 유문암), 적으면 어둡고 잘 흘러요(현무암, 반려암). // Silica-rich magma is light and sticky (granite, rhyolite); silica-poor is dark and runny (basalt, gabbro).
+ 변성암은 열과 압력으로 녹지 않은 채 바뀐 암석이에요. 세게 눌리면 납작한 광물이 누르는 방향과 수직으로 늘어서 줄무늬(엽리)가 생겨요. // Metamorphic rock is changed by heat and pressure without melting. Under strong squeezing, flat minerals line up at right angles to the push, making bands (foliation).
E 변성 전의 암석은 무엇일까요: 대리암, 규암, 점판암. // What was the parent rock of marble, quartzite and slate?
> 대리암 ← 석회암 ;; 규암 ← 사암 ;; 점판암 ← 셰일 // Marble from limestone ;; Quartzite from sandstone ;; Slate from shale
E 큰 결정과 아주 작은 결정이 함께 있는 화성암은 어떻게 생겼을까요? // An igneous rock has large crystals in a fine background. How did it form?
> 먼저 땅속에서 천천히 식으며 큰 결정이 자랐어요. ;; 그 뒤 분출해 나머지가 빨리 식었어요. ;; 반상 조직이라고 해요. // Slow cooling underground grew large crystals first. ;; Then it erupted and the rest cooled fast. ;; This is porphyritic texture.
#3
+ 순환의 에너지는 두 가지예요: 속의 열(녹임, 변성, 융기)과 태양(풍화, 침식). // The cycle has two energy sources: Earth's heat (melting, metamorphism, uplift) and the Sun (weathering, erosion).
+ 풍화는 제자리에서 부서지는 것, 침식은 옮겨지는 것이에요. // Weathering breaks rock in place; erosion carries it away.
E 산꼭대기의 화강암이 사암이 되기까지의 과정은? // How does mountain granite become sandstone?
> 풍화로 석영 알갱이가 떨어져요. ;; 강이 옮기며 둥글어지고 쌓여요. ;; 눌리고 교결되어 사암이 돼요. // Weathering frees quartz grains. ;; Rivers carry, round and deposit them. ;; Burial compacts and cements them into sandstone.
E 물이 얼면 부피가 약 9% 늘어요. 오타와의 도로 구멍과 무슨 관계일까요? // Water expands about 9% on freezing. How does this explain Ottawa's potholes?
> 틈에 들어간 물이 얼며 틈을 벌려요. ;; 얼고 녹기를 되풀이하면 부서져요. ;; 바위의 동결 쐐기 풍화와 같아요. // Water in cracks freezes and widens them. ;; Repeated freezing and thawing breaks the road. ;; Frost wedging does the same to rock.
E 화학적 풍화가 빠른 곳은 북극과 열대 우림 중 어디일까요? // Where is chemical weathering faster: the Arctic or a rainforest?
> 화학 반응은 따뜻하고 물이 많을수록 빨라요. ;; 식물이 내는 산도 도와요. ;; 열대 우림이에요. // Reactions are faster with warmth and water. ;; Acids from plants help. ;; The rainforest.
#4
+ 광석은 이익을 내며 캘 수 있을 만큼 광물이 모인 암석이에요. 가격이 바뀌면 광석인지도 바뀌어요. // Ore is rock with enough mineral to mine at a profit, so prices can change what counts as ore.
+ 광산 찌꺼기의 황화물은 물과 공기를 만나 산성 폐수를 만들 수 있어요. // Sulfides in mine waste can react with air and water to make acid drainage.
E 1톤에 금 5 g이 든 광석 2000톤에서 90%를 회수하면 금은 몇 kg? // Ore has 5 g of gold per tonne. How many kg come from 2000 tonnes at 90% recovery?
> 1톤에 5 g씩 2000톤이에요: 5 × 2000 = 10 000 g ;; 그중 90%만 회수해요: 10 000 × 0.90 = 9000 g = 9 kg // 5 g in each of 2000 tonnes: 5 × 2000 = 10 000 g ;; Only 90% is recovered: 10 000 × 0.90 = 9000 g = 9 kg
E 킴벌라이트에서 다이아몬드가 나오는 까닭은? // Why are diamonds found in kimberlite?
> 다이아몬드는 150 km보다 깊은 맨틀의 높은 압력에서 생겨요. ;; 킴벌라이트 마그마가 빠르게 올라오며 실어 왔어요. ;; 천천히 올라왔다면 흑연으로 바뀌었을 거예요. // Diamonds form under high pressure deeper than 150 km in the mantle. ;; Kimberlite magma carried them up quickly. ;; A slow trip would have turned them to graphite.
E 새 광산을 열기 전에 살펴볼 것 세 가지는? // Name three things to check before opening a new mine.
> 원주민 공동체와 협의하고 동의를 구해요. ;; 물, 야생 동물에 주는 영향을 평가해요. ;; 끝난 뒤 땅을 되돌릴 계획과 돈을 마련해요. // Consult Indigenous communities and seek their consent. ;; Assess effects on water and wildlife. ;; Plan and fund the restoration afterward.
#5
+ 알갱이가 작은 순서: 점토(셰일) < 실트 < 모래(사암) < 자갈(역암). 작을수록 잔잔한 물에서 쌓여요. // Grain size: clay (shale) < silt < sand (sandstone) < gravel (conglomerate). Finer grains need calmer water.
+ 물이 지나가려면 틈이 있을 뿐 아니라 서로 이어져 있어야 해요. 점토는 틈이 많지만 아주 작고 잘 통하지 않아 물이 거의 못 지나가요(투과성이 낮음). // For water to pass, gaps must be connected, not just present. Clay has many gaps, but they are tiny and poorly linked, so hardly any water gets through (low permeability).
E 둥근 자갈이 굳은 역암과 모난 자갈이 굳은 각력암은 무엇이 다를까요? // How do conglomerate (rounded) and breccia (angular) differ in origin?
> 둥근 자갈은 물에 멀리 굴러왔어요: 강이나 해변 ;; 모난 자갈은 거의 안 옮겨졌어요: 산사태나 절벽 아래 // Rounded pebbles rolled far in water: river or beach ;; Angular ones hardly moved: landslide or cliff base
E 매립지를 모래 위에 바로 지으면 왜 안 될까요? // Why shouldn't a landfill sit directly on sand?
> 모래는 투과성이 커요. ;; 쓰레기에서 나온 침출수가 지하수로 내려가요. ;; 점토층과 비닐막을 깔고 침출수를 모아야 해요. // Sand is very permeable. ;; Leachate from waste would reach groundwater. ;; Use clay and plastic liners and collect the leachate.
E 핵연료 폐기물을 캐나다 순상지의 암반에 묻으려는 까닭은? // Why bury nuclear fuel waste in Canadian Shield rock?
> 수억 년 동안 거의 움직이지 않은 안정된 암석이에요. ;; 틈이 적어 지하수가 아주 느려요. ;; 용기, 점토, 암반이 여러 겹으로 막아 줘요. // It has been stable for hundreds of millions of years. ;; It has few cracks, so groundwater is very slow. ;; Containers, clay and rock form several barriers.
@ses4u-f 3
#1
+ 단단한 겉층(지각 + 맨틀 맨 위)을 암석권, 그 아래 무르고 천천히 흐르는 층을 연약권이라고 해요. // The rigid outer layer (crust plus top mantle) is the lithosphere; the softer layer below is the asthenosphere.
+ 해양 지각은 얇고(약 7 km) 밀도가 커요. 대륙 지각은 두껍고(약 35 km) 가벼워요. // Oceanic crust is thin (about 7 km) and dense; continental crust is thick (about 35 km) and light.
E 지진 반대편 넓은 곳에서 S파가 안 잡혀요. 무엇을 알 수 있을까요? // S waves are missing over a wide area opposite an earthquake. What does this show?
> S파는 액체를 지나지 못해요. ;; 가운데에 액체층이 있다는 뜻이에요. ;; 외핵이 액체예요. // S waves cannot cross liquid. ;; There must be a liquid layer inside. ;; The outer core is liquid.
E 내핵은 가장 뜨거운데 왜 고체일까요? // Why is the inner core solid though it is hottest?
> 압력이 대기압의 300만 배가 넘어요. ;; 압력이 크면 철의 녹는점이 올라가요. ;; 녹는점이 실제 온도보다 높아 고체예요. // Pressure is over 3 million atmospheres. ;; High pressure raises iron's melting point. ;; It is above the actual temperature, so iron stays solid.
E 지구 평균 밀도는 5.5, 겉의 암석은 약 2.7 g/cm³예요. 무엇을 뜻할까요? // Earth's average density is 5.5 g/cm³ but surface rock is about 2.7. What does this imply?
> 겉이 평균보다 가벼우니 속은 훨씬 무거워야 해요. ;; 무거운 철과 니켈이 중심에 있다는 증거예요. // If the surface is lighter than average, the inside must be much denser. ;; This supports a core of iron and nickel.
#2
+ 해양판끼리 만나면 섬들이(일본), 해양판과 대륙판이면 화산 산맥이(안데스), 대륙판끼리면 높은 산맥이(히말라야) 생겨요. // Ocean–ocean makes island arcs (Japan), ocean–continent volcanic ranges (Andes), continent–continent high mountains (Himalayas).
+ 지구 자기장은 가끔 남북이 뒤바뀌고, 해령에서 굳는 암석은 그때의 방향을 기록해요. 해령 양쪽의 줄무늬가 똑같은 것은, 가운데에서 새 바닥이 생겨 양쪽으로 밀려났다는 증거예요. // Earth's magnetic field sometimes flips, and rock hardening at a ridge records the direction of its time. Matching stripes on both sides show that new sea floor formed in the middle and moved outward.
E 해령에서 60 km 떨어진 바닥의 나이가 300만 년이에요. 한쪽 판의 속력은 몇 cm/년? // Sea floor 60 km from a ridge is 3 million years old. Find the plate's speed in cm per year.
> 60 km = 6 000 000 cm ;; 6 000 000 ÷ 3 000 000 = 2 cm/년, 손톱이 자라는 속도와 비슷해요. // 60 km = 6 000 000 cm ;; 6 000 000 ÷ 3 000 000 = 2 cm per year, about as fast as fingernails grow
E 하와이는 판의 한가운데인데 왜 화산이 있을까요? // Hawaii is in the middle of a plate. Why are there volcanoes?
> 맨틀 깊은 곳에서 뜨거운 물질이 올라오는 열점이에요. ;; 판이 그 위를 지나가며 섬이 줄지어 생겨요. ;; 멀어질수록 섬이 오래됐어요. // It is a hot spot, where hot mantle rises. ;; The plate moves over it, making a chain of islands. ;; Islands are older farther away.
E 밴쿠버섬 앞바다에서 큰 지진을 걱정하는 까닭은? // Why is a great earthquake feared off Vancouver Island?
> 후안데푸카판이 북아메리카판 아래로 들어가요(섭입). ;; 지금은 맞물려 힘이 쌓여요. ;; 한꺼번에 풀리면 규모 9 지진과 쓰나미가 올 수 있어요. 마지막은 1700년이었어요. // The Juan de Fuca plate slides under North America (subduction). ;; They are locked, storing stress. ;; Sudden release could bring magnitude 9 and a tsunami; the last was in 1700.
#3
+ 규모는 나온 에너지로 지진마다 하나이고, 진도는 흔들린 정도로 곳마다 달라요. // Magnitude measures energy, one per quake; intensity measures shaking and varies by place.
+ 무른 땅은 흔들림을 키워요. 오타와의 레다 점토 위가 그래요. // Soft ground amplifies shaking, as on Ottawa's Leda clay.
E 규모 7은 규모 5보다 에너지가 약 몇 배일까요? // About how many times the energy of magnitude 5 does magnitude 7 release?
> 1이 커질 때마다 약 32배 ;; 32 × 32 = 약 1000배 // About 32 times per step ;; 32 × 32 = about 1000
E 지진계 두 곳만으로는 왜 진앙을 하나로 못 정할까요? // Why can't two stations fix the epicentre?
> 한 관측소는 거리만 알려 줘서 원이 돼요. ;; 두 원은 대개 두 점에서 만나요. ;; 셋째 원이 둘 중 하나를 골라 줘요. // Each station gives only distance, which draws a circle. ;; Two circles usually cross at two points. ;; A third circle picks one.
#4
+ 끈적한 마그마에서는 기체가 빠져나가지 못해, 흔든 탄산음료처럼 압력이 쌓였다가 폭발해요. 규산염이 많을수록 끈적하고, 기체가 많을수록 압력이 커요. // In sticky magma gas cannot escape, so pressure builds like in a shaken pop bottle and then bursts. More silica makes it stickier, and more gas raises the pressure.
+ 빙하가 남긴 것: U자 골짜기, 긁힌 자국, 드럼린, 에스커, 빙퇴석. // Glaciers leave U-shaped valleys, scratches, drumlins, eskers and moraines.
E 강이 판 골짜기와 빙하가 판 골짜기를 어떻게 구별할까요? // How do you tell a river valley from a glacial one?
> 강은 바닥을 깊게 파 V자 모양이에요. ;; 빙하는 바닥과 옆을 함께 깎아 U자 모양이에요. ;; 바위의 긁힌 자국도 빙하의 증거예요. // Rivers cut down, making a V. ;; Glaciers scrape floor and sides, making a U. ;; Scratches on rock also show ice.
E 두꺼운 얼음이 사라진 뒤 허드슨만 둘레의 땅이 1년에 약 1 cm씩 올라가요. 까닭은? // Land around Hudson Bay rises about 1 cm a year. Why?
> 빙하의 무게가 지각을 눌러 맨틀이 옆으로 밀렸어요. ;; 얼음이 녹아 무게가 사라졌어요. ;; 맨틀이 천천히 돌아와 땅이 솟아요(지각 평형). // The ice pushed the crust down and mantle flowed aside. ;; The ice melted and the weight was gone. ;; Mantle slowly returns and lifts the land (isostatic rebound).
E 레다 점토에서 비가 많이 온 뒤 산사태가 나는 까닭은? // Why does Leda clay slide after heavy rain?
> 바다에서 쌓일 때 소금이 알갱이를 엉성하게 붙였어요. ;; 민물이 오랜 세월 소금을 씻어 냈어요. ;; 물이 차고 흔들리면 틀이 무너져 액체처럼 흘러요. // Salt from the ancient sea held its grains in a loose frame. ;; Fresh water washed the salt out over time. ;; When wet and disturbed, the frame collapses and it flows like liquid.
#5
+ 물이 빠를수록 큰 알갱이를 옮겨요. 느려지면 큰 것부터 가라앉아요. // Faster water moves larger grains; as it slows, the largest settle first.
+ 강의 굽이에서 바깥쪽은 빨라 깎이고 안쪽은 느려 쌓여요. // On a river bend the fast outer bank erodes and the slow inner bank builds up.
E 강이 호수로 들어가면 자갈, 모래, 진흙은 어디에 쌓일까요? // Where do gravel, sand and mud settle when a river enters a lake?
> 들어가면 물이 느려져요. ;; 자갈은 어귀, 모래는 조금 앞, 진흙은 가장 먼 깊은 곳 ;; 이렇게 삼각주가 생겨요. // The water slows on entering. ;; Gravel at the mouth, sand a little farther, mud farthest in deep water ;; This builds a delta.
E 한 층 안에서 아래는 굵고 위로 갈수록 고와요. 어떻게 생겼을까요? // Within one bed, grains go from coarse at the bottom to fine at the top. How did it form?
> 빠르던 흐름이 점점 느려졌어요. ;; 무거운 것부터 가라앉았어요. ;; 점이 층리예요. 뒤집힌 지층인지도 알 수 있어요. // A fast flow gradually slowed. ;; The heaviest settled first. ;; It is graded bedding, which also shows if layers are overturned.
E 크기가 뒤섞이고 긁힌 돌이 든 퇴적물은 무엇이 옮겼을까요? // What moved a sediment with mixed sizes and scratched stones?
> 물이나 바람은 크기별로 나눠요. ;; 얼음은 모두 함께 실어 와 그대로 내려놓아요. ;; 긁힌 자국까지 있으니 빙하예요(빙력토). // Water and wind sort by size. ;; Ice carries everything and drops it together. ;; With scratches too, it was a glacier (till).
`);
