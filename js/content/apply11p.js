/* Grade 11 물리 (SPH3U) 응용 카드. 형식은 js/apply.js 맨 위에 */
(window.APL = window.APL || []).push(String.raw`
@sph3u-b
# 비행기에는 활주로가 얼마나 필요할까 // How long must a runway be?
k 2,3
~gr [시간 (s)~time (s)] ; [속도 (m/s)~velocity (m/s)] ; 0,0 7,17.5 14,35 21,52.5 28,70
S 여객기가 멈춘 상태에서 출발해 일정하게 빨라지다가 70 m/s가 되면 떠올라요. 그래프는 활주로를 달리는 동안의 속도예요. 짧은 공항은 활주로가 1200 m예요. // An airliner starts from rest, speeds up steadily and lifts off at 70 m/s. The graph shows its velocity on the runway. A small airport has a 1200 m runway.
? 가속도와 떠오를 때까지 달린 거리를 구하고, 이 공항에서 뜰 수 있는지 판단해 보세요. // Find the acceleration and the distance to liftoff, and decide whether the plane can take off here.
- 기울기로 가속도를 구한다 // Use the slope to find acceleration
- 시간이 없는 운동 방정식으로 거리를 구한다 // Use the equation without time to find distance
> a = 70 ÷ 28 = 2.5 m/s² :: 가속도는 1초마다 속도가 얼마나 바뀌는지예요. 그래프의 기울기와 같아요. // Acceleration is the change in velocity each second, the slope of the graph.
> v² = v₀² + 2ad → 70² = 0 + 2 × 2.5 × d :: 아는 것은 두 속도와 가속도, 찾는 것은 거리라 이 식이 맞아요. // We know both velocities and the acceleration, and we want distance.
> d = 4900 ÷ 5.0 = 980 m :: 1200 m보다 짧으니 뜰 수 있어요. 남는 길은 220 m예요. // This is under 1200 m, so it can take off with 220 m to spare.
^ 그래프 아래의 넓이도 거리예요. ½ × 28 × 70 = 980 m로 같아요. // The area under the graph is also distance: ½ × 28 × 70 = 980 m.
? 짐을 많이 실어 가속도가 2.0 m/s²로 줄면 뜰 수 있을까요? // If a heavy load cuts the acceleration to 2.0 m/s², can it still take off?
> d = 4900 ÷ (2 × 2.0) = 1225 m :: 가속도가 작으면 같은 속도가 되는 데 더 긴 길이 필요해요. // A smaller acceleration needs more distance to reach the same velocity.
> 1225 > 1200 → 뜰 수 없음 || 1225 > 1200 → cannot take off :: 짐을 줄이거나 맞바람이 부는 때를 골라야 해요. // It must carry less, or wait for a headwind.
? 비행기가 60 m/s일 때 조종사가 문제를 발견했어요. 멈출 때 가속도는 −4.0 m/s²예요. 1200 m 안에서 멈출 수 있을까요? // At 60 m/s the pilot spots a problem. The braking acceleration is −4.0 m/s². Can the plane stop within the 1200 m?
> 60 m/s까지: 3600 ÷ 5.0 = 720 m || to reach 60 m/s: 3600 ÷ 5.0 = 720 m :: 먼저 그 속도까지 이미 달린 거리를 구해요. // First find the distance already used.
> 멈추기: 3600 ÷ 8.0 = 450 m → 모두 1170 m || to stop: 3600 ÷ 8.0 = 450 m → 1170 m in all :: 30 m를 남기고 멈추지만, 알아차리는 데 1초만 걸려도 60 m를 더 가서 벗어나요. // It stops with 30 m left, but a single second of reaction time would add 60 m and take it off the end.
! 거리 = 속도 × 시간에 마지막 속도를 넣기 → 빨라지는 중이니 평균 속도 35 m/s를 쓰거나 운동 방정식을 써요 // Use distance = final velocity × time → It is speeding up, so use the average, 35 m/s, or a motion equation
* 속도 그래프의 기울기는 가속도, 넓이는 거리예요. // On a velocity graph, slope is acceleration and area is displacement.
---
: 비행기는 왜 그렇게 긴 활주로를 달려야 할까요? 떠오르는 데 필요한 속도에 이르기까지 길이 필요하거든요. // Why does a plane need such a long runway? It needs room to reach its takeoff velocity.
$ a = 70 ÷ 28 = 2.5 m/s² :: 28초 동안 속도가 0에서 70까지 올랐어요. 1초마다 2.5씩 빨라진 거예요. 이것이 가속도예요. // In 28 seconds the velocity went from 0 to 70. Each second it gained 2.5. That is the acceleration.
? 그러면 28초 동안 달린 거리는 70 곱하기 28일까요? // So is the distance 70 times 28?
: 아니에요. 처음부터 70으로 달린 게 아니니까요. 천천히 시작해서 빨라졌으니 평균은 절반인 35예요. // No, because it was not going 70 the whole time. It began slowly, so the average is half, 35.
$ 35 × 28 = 980 m :: 평균 속도에 시간을 곱하면 980미터예요. 그래프 아래의 삼각형 넓이와 똑같아요. // Average velocity times time is 980 metres, exactly the area of the triangle under the graph.
$ 4900 ÷ 4.0 = 1225 m :: 짐이 무거워 가속도가 작아지면 1225미터가 필요해요. 1200미터 활주로에서는 뜰 수 없죠. // With a heavy load and less acceleration, it needs 1225 metres. A 1200 metre runway is too short.
: 정리할게요. 아는 값과 찾는 값을 먼저 적고, 그것이 모두 들어 있는 식을 고르세요. // To sum up, list what you know and what you want, then pick the equation that contains them all.
# 강을 똑바로 건너려면 // Getting straight across a river
k 1
~tab [무엇~What] | [크기~Size] | [방향~Direction] ; [배의 속도 (물에 대해)~Boat's velocity (through water)] | 4.0 m/s | [북쪽~north] ; [강물의 속도~River's velocity] | 3.0 m/s | [동쪽~east] ; [강의 너비~River's width] | 120 m | [북쪽~north]
S 작은 배가 뱃머리를 맞은편인 북쪽으로 똑바로 향하고 강을 건너요. 강물은 동쪽으로 흘러요. 속도는 크기와 방향이 함께 있는 벡터예요. // A small boat points straight across a river, to the north. The river flows east. Velocity is a vector, with both size and direction.
? 배가 실제로 움직이는 속도와 건너는 시간, 떠내려간 거리를 구해 보세요. // Find the boat's actual velocity, the crossing time, and how far downstream it lands.
- 서로 직각인 두 속도를 화살표로 이어 더한다 // Add the two perpendicular velocities tip to tail
- 북쪽 움직임과 동쪽 움직임을 따로 계산한다 // Treat north and east motion separately
> √(4.0² + 3.0²) = 5.0 m/s :: 두 화살표가 직각이니 피타고라스 정리로 빗변을 구해요. // The arrows are perpendicular, so the result is the hypotenuse.
> tan θ = 3.0/4.0 → 37° :: 북쪽에서 동쪽으로 37° 기운 방향이에요. // The direction is 37° east of north.
> t = 120 ÷ 4.0 = 30 s :: 건너는 데 쓰이는 것은 북쪽 성분뿐이에요. // Only the north part takes it across.
> 3.0 × 30 = 90 m :: 그동안 강물이 동쪽으로 옮겨 놓아요. // Meanwhile the river carries it east.
^ 실제로 간 거리는 √(120² + 90²) = 150 m이고, 5.0 × 30 = 150 m로 맞아요. // The path is √(120² + 90²) = 150 m, and 5.0 × 30 = 150 m agrees.
? 강물이 두 배로 빨라지면 건너는 시간은 어떻게 될까요? // If the river flows twice as fast, what happens to the crossing time?
> t = 120 ÷ 4.0 = 30 s 그대로 || t = 120 ÷ 4.0 = 30 s, unchanged :: 동쪽 속도는 북쪽 움직임을 바꾸지 못해요. // The eastward velocity cannot change northward motion.
> 6.0 × 30 = 180 m :: 시간은 같지만 두 배 멀리 떠내려가요. // The time is the same, but it drifts twice as far.
? 꼭 맞은편에 닿으려면 뱃머리를 어디로 향해야 하고, 시간은 얼마나 걸릴까요? // To land directly opposite, which way must the boat point, and how long does it take?
> sin θ = 3.0/4.0 → 북쪽에서 서쪽으로 49° || sin θ = 3.0/4.0 → 49° west of north :: 배의 서쪽 성분 3.0이 강물을 지워야 해요. // The boat's westward part, 3.0, must cancel the current.
> √(4.0² − 3.0²) = 2.6 m/s → 45 s :: 힘의 일부를 물살과 맞서는 데 쓰니 더 오래 걸려요. // Part of its speed fights the current, so it takes longer.
! 4.0 + 3.0 = 7.0 m/s로 더하기 → 직각인 벡터는 화살표로 이어 5.0 m/s로 구해요 // Add 4.0 + 3.0 = 7.0 m/s → Perpendicular vectors combine to 5.0 m/s
* 직각인 두 움직임은 서로 방해하지 않아요. // Motions at right angles do not affect each other.
---
: 배가 맞은편을 똑바로 보고 가는데, 닿고 보니 한참 아래쪽이에요. 배는 정말 똑바로 간 걸까요? // A boat points straight at the far shore but lands well downstream. Did it really go straight?
: 배는 물을 가로질러 갔지만, 그 물이 통째로 옆으로 움직이고 있었어요. 움직이는 길 위를 가로질러 걷는 것과 같죠. // It went straight through the water, but all the water was moving sideways. It is like walking across a moving walkway.
$ √(4.0² + 3.0²) = 5.0 m/s :: 두 속도를 화살표로 이으면 직각삼각형이 돼요. 빗변이 실제 속도, 5 미터 매 초예요. // Join the two velocities as arrows and you get a right triangle. The longest side is the real velocity, 5 metres per second.
? 강물이 빨라지면 건너는 데 더 오래 걸릴까요? // If the river speeds up, does crossing take longer?
$ 120 ÷ 4.0 = 30 s :: 아니에요. 건너는 일은 북쪽 속도만 해요. 그래서 언제나 30초예요. // No. Only the northward velocity gets you across, so it is always 30 seconds.
: 강물은 그 30초 동안 옆으로 얼마나 밀지만 정해요. 두 방향은 서로 남남이에요. // The river only decides how far you drift in those 30 seconds. The two directions mind their own business.
: 정리할게요. 직각인 움직임은 따로 계산하고, 마지막에 화살표로 합쳐요. // To sum up, handle perpendicular motions separately, then combine them as arrows at the end.
# 드론은 언제 물건을 놓아야 할까 // When should the drone let go?
k 4
~flow 📦 [높이 45 m~45 m up] > 💨 [옆으로 12 m/s~12 m/s sideways] > 🌍 [어디에 떨어질까~where does it land?]
S 길이 끊긴 마을에 드론이 약을 떨어뜨려요. 드론은 45 m 높이에서 수평으로 12 m/s로 날아요. 공기 저항은 무시하고 g = 9.8 m/s²로 해요. // A drone delivers medicine to a village cut off by a flood. It flies level at 12 m/s, 45 m up. Ignore air resistance and use g = 9.8 m/s².
? 마을 표적의 몇 m 앞에서 놓아야 할까요? // How far before the target should it let go?
- 아래로 떨어지는 시간을 먼저 구한다 // First find the time to fall
- 그 시간 동안 옆으로 간 거리를 구한다 // Then find the horizontal distance in that time
> 45 = ½ × 9.8 × t² :: 놓는 순간 아래쪽 속도는 0이에요. 옆으로 날던 것은 떨어지는 데 영향을 주지 않아요. // At release the downward velocity is 0. Sideways motion does not affect the fall.
> t = √(90 ÷ 9.8) = 3.03 s :: 가만히 놓은 돌과 똑같은 시간이에요. // A stone dropped from rest takes the same time.
> 12 × 3.03 ≈ 36 m :: 옆으로는 미는 힘이 없으니 12 m/s 그대로 가요. // Nothing pushes it sideways, so it keeps moving at 12 m/s.
^ 3초 동안 떨어지는 거리는 4.9 × 9 = 44 m로 45 m와 가까우니 시간이 맞아요. // In 3 s it falls 4.9 × 9 = 44 m, close to 45 m, so the time is right.
? 절반 높이인 22.5 m에서 놓으면 거리도 절반이 될까요? // If it drops from half the height, 22.5 m, is the distance also half?
> t = √(45 ÷ 9.8) = 2.14 s :: 시간은 높이의 제곱근을 따라가요. // Time follows the square root of the height.
> 12 × 2.14 ≈ 26 m :: 절반인 18 m가 아니라 약 0.71배예요. // Not half, 18 m, but about 0.71 times.
? 약병은 땅에 25 m/s보다 빠르게 부딪히면 깨져요. 45 m에서 놓아도 될까요? 해결 방법도 제안해 보세요. // The bottles break if they land faster than 25 m/s. Is 45 m acceptable? Suggest a solution.
> v_y = 9.8 × 3.03 = 29.7 m/s :: 아래쪽 속도만으로도 벌써 넘어요. // The downward part alone is already too fast.
> √(12² + 29.7²) ≈ 32 m/s → 깨짐 || √(12² + 29.7²) ≈ 32 m/s → breaks :: 더 낮고 느리게 날거나 작은 낙하산을 달아야 해요. // Fly lower and slower, or add a small parachute.
! 옆으로 빨리 날면 늦게 떨어진다고 하기 → 떨어지는 시간은 높이만 정해요 // Flying faster makes it fall later → Only the height sets the fall time
* 옆으로는 일정하게, 아래로는 빨라지며 따로 움직여요. // Sideways it is steady, downward it speeds up, and the two are independent.
---
: 드론이 표적 바로 위에서 약을 놓으면 어디에 떨어질까요? 표적을 훌쩍 지나가 버려요. // If a drone lets go right above the target, where does the package land? Well past it.
: 놓는 순간에도 약은 드론과 함께 옆으로 날고 있었거든요. 멈추게 할 힘이 없으니 계속 옆으로 가요. // The package was moving sideways with the drone, and with nothing to stop it, it keeps going.
? 옆으로 나는 약과 그 자리에서 떨어뜨린 돌, 어느 것이 먼저 땅에 닿을까요? // The package flying sideways, or a stone simply dropped. Which hits the ground first?
$ t = √(90 ÷ 9.8) = 3.03 s :: 똑같아요! 아래로 당기는 중력은 둘에게 같으니까요. 45미터면 3초쯤 걸려요. // They tie! Gravity pulls both the same way. From 45 metres it takes about 3 seconds.
$ 12 × 3.03 = 36 m :: 그 3초 동안 옆으로는 1초에 12미터씩 가요. 그래서 36미터 앞에서 놓아야 해요. // In those 3 seconds it goes 12 metres sideways each second. So let go 36 metres early.
: 두 움직임을 이어 주는 것은 시간 하나뿐이에요. 그래서 언제나 시간을 먼저 찾아요. // Time is the only thing the two motions share. That is why we find it first.
: 정리할게요. 아래쪽에서 시간을 구하고, 옆쪽에서 거리를 구하세요. // To sum up, get the time from the vertical motion and the distance from the horizontal.
@sph3u-c
# 엘리베이터에서 몸무게가 달라진다 // Your weight changes in an elevator
k 1,2
~tab [엘리베이터~Elevator] | [가속도~Acceleration] ; [멈춰 있음~at rest] | 0 ; [위로 출발~starting up] | [1.5 m/s² 위~1.5 m/s² up] ; [아래로 출발~starting down] | [1.5 m/s² 아래~1.5 m/s² down]
S 60 kg인 학생이 저울 위에 서서 엘리베이터를 타요. 저울은 중력이 아니라 저울이 학생을 받치는 힘(수직 항력)을 보여 줘요. g = 9.8 m/s²예요. // A 60 kg student stands on a scale in an elevator. The scale shows not gravity but the force with which it holds the student up, the normal force. Use g = 9.8 m/s².
? 세 경우에 저울이 받치는 힘을 구해 보세요. // Find the force from the scale in each case.
- 학생에게 작용하는 두 힘을 그린다 // Draw the two forces on the student
- 알짜힘 = 질량 × 가속도로 식을 세운다 // Write net force = mass × acceleration
> 중력 = 60 × 9.8 = 588 N || gravity = 60 × 9.8 = 588 N :: 어느 경우에도 지구가 당기는 힘은 그대로예요. // Earth's pull is the same in every case.
> N − 588 = 0 → 588 N :: 멈춰 있으면 두 힘이 비겨요. // At rest the forces balance.
> N − 588 = 60 × 1.5 → 678 N :: 위로 빨라지려면 위쪽 힘이 90 N 더 커야 해요. // To speed up upward, the upward force must be 90 N larger.
> N − 588 = −60 × 1.5 → 498 N :: 아래로 빨라질 때는 덜 받쳐요. // Speeding up downward, the scale pushes less.
^ 678과 498은 588에서 똑같이 90 N씩 떨어져 있어요. 가속도의 크기가 같으니 맞아요. // 678 and 498 are both 90 N from 588, as they should be for equal accelerations.
? 엘리베이터가 위로 일정한 속도 3 m/s로 올라갈 때 저울은 얼마를 가리킬까요? // What does the scale read while the elevator rises at a steady 3 m/s?
> a = 0 → N = 588 N :: 움직여도 속도가 바뀌지 않으면 알짜힘은 0이에요. // It is moving, but with no change in velocity the net force is 0.
> 뉴턴의 제1법칙 || Newton's first law :: 몸이 무겁게 느껴지는 것은 출발할 때 잠깐뿐이에요. // You feel heavy only briefly, at the start.
? 놀이공원의 자유 낙하 기구에서는 저울이 얼마일까요? 이때 중력이 사라졌다고 말해도 될까요? // What would the scale read on a free-fall ride? Is it right to say gravity has vanished?
> N − 588 = −60 × 9.8 → N = 0 :: 저울도 학생과 함께 떨어지니 받칠 일이 없어요. // The scale falls with the student and has nothing to hold up.
> 중력은 588 N 그대로 || gravity is still 588 N :: 사라진 것은 받치는 힘이에요. 우리는 받치는 힘을 몸무게로 느껴요. // What vanished is the support. We feel that support as our weight.
! 위로 움직이면 언제나 무거워진다고 하기 → 위로 가속할 때만 무거워져요 // You are heavier whenever you move up → Only when you accelerate upward
* 저울은 중력이 아니라 받치는 힘을 재요. // A scale measures support, not gravity.
---
: 엘리베이터가 출발할 때 몸이 바닥에 꾹 눌리는 느낌, 받아 본 적 있죠? 정말 무거워진 걸까요? // You know that pressed-down feeling when an elevator starts to rise? Did you really get heavier?
: 지구가 당기는 힘은 그대로예요. 달라진 것은 바닥이 나를 밀어 올리는 힘이에요. // Earth pulls just as before. What changed is how hard the floor pushes you up.
$ N − 588 = 60 × 1.5 :: 위로 빨라지려면 위로 미는 힘이 이겨야 해요. 이긴 만큼이 질량 곱하기 가속도예요. // To speed up upward, the upward push must win. The amount it wins by is mass times acceleration.
$ N = 678 N :: 그래서 저울은 588이 아니라 678뉴턴을 가리켜요. 몸무게가 늘어난 것처럼 느껴지죠. // So the scale reads 678 newtons, not 588, and you feel heavier.
? 그럼 일정한 속도로 올라가는 동안에는 어떨까요? // And while you rise at a steady speed?
: 도로 588이에요. 속도가 바뀌지 않으면 두 힘이 비기니까, 눈을 감으면 멈춘 것과 구별할 수 없어요. // Back to 588. With no change in velocity, the forces balance. With your eyes shut you could not tell you were moving.
: 정리할게요. 힘을 모두 그리고, 위쪽에서 아래쪽을 뺀 것이 질량 곱하기 가속도라고 쓰면 풀려요. // To sum up, draw every force, then set up minus down equal to mass times acceleration.
# 빙판길에서 겨울 타이어의 힘 // What winter tires do on ice
k 4
~tab [길과 타이어~Road and tires] | [마찰 계수~Coefficient of friction] ; [마른 길~dry road] | 0.70 ; [얼음, 겨울 타이어~ice, winter tires] | 0.30 ; [얼음, 여름 타이어~ice, summer tires] | 0.15
S 1500 kg인 자동차가 50 km/h(13.9 m/s)로 달리다가 바퀴가 잠긴 채 미끄러지며 멈춰요. 멈추게 하는 힘은 길과 타이어 사이의 마찰뿐이에요. // A 1500 kg car going 50 km/h (13.9 m/s) skids to a stop with its wheels locked. The only force stopping it is friction between tire and road.
? 얼음 위에서 두 타이어의 멈춤 거리를 견주어 보세요. // Compare the stopping distances on ice for the two kinds of tires.
- 마찰력에서 가속도를 구한다 // Find acceleration from the friction force
- 운동 방정식으로 거리를 구한다 // Use a motion equation for distance
> 마찰력 = μmg, a = μmg ÷ m = μg || friction = μmg, a = μmg ÷ m = μg :: 질량이 지워져요. 무거운 차는 마찰도 크지만 멈추기도 그만큼 어려워요. // Mass cancels. A heavier car has more friction but is equally harder to stop.
> 겨울: a = 0.30 × 9.8 = 2.94 m/s² || winter: a = 0.30 × 9.8 = 2.94 m/s² :: 여름 타이어는 1.47 m/s²로 절반이에요. // Summer tires give half, 1.47 m/s².
> 겨울: 13.9² ÷ (2 × 2.94) ≈ 33 m || winter: 13.9² ÷ (2 × 2.94) ≈ 33 m :: v² = 2ad에서 거리를 구해요. // This comes from v² = 2ad.
> 여름: 13.9² ÷ (2 × 1.47) ≈ 66 m || summer: 13.9² ÷ (2 × 1.47) ≈ 66 m :: 버스 세 대 길이만큼 더 미끄러져요. // It slides about three bus lengths farther.
^ 마찰 계수가 절반이면 거리는 두 배예요. 33과 66이 맞아요. // Half the coefficient means twice the distance, and 66 is twice 33.
? 마른 길에서는 몇 m일까요? // What about the dry road?
> a = 0.70 × 9.8 = 6.86 m/s² :: 같은 방법으로 구해요. // The method is the same.
> 193 ÷ 13.7 ≈ 14 m :: 여름 타이어로 얼음을 달리면 마른 길의 거의 다섯 배예요. // Summer tires on ice need almost five times this.
? 얼음 위에서 겨울 타이어로 마른 길과 같은 14 m에 멈추려면 속력을 얼마로 줄여야 할까요? // On ice with winter tires, how slow must you go to stop in the same 14 m?
> v = √(2 × 2.94 × 14) ≈ 9.1 m/s ≈ 33 km/h :: 거리를 정해 놓고 속력을 거꾸로 구해요. // Fix the distance and solve for speed.
> 반응 시간 1초 → 9 m 더 || 1 s of reaction → 9 m more :: 마찰은 브레이크를 밟은 뒤의 일이니, 앞차와의 거리도 넓혀야 해요. // Friction acts only after you brake, so leave more space too.
! 무거운 차가 더 빨리 멈춘다고 하기 → 미끄러질 때 질량은 지워지고 마찰 계수와 속력이 정해요 // Heavier cars stop sooner → In a skid, mass cancels, and friction and speed decide
* 멈춤 거리는 속력의 제곱에 비례하고 마찰 계수에 반비례해요. // Stopping distance grows with speed squared and shrinks with friction.
---
: 큰 차는 무거우니 빙판에서 더 잘 멈출 것 같죠? 계산해 보면 뜻밖의 답이 나와요. // A big car is heavy, so it should stop better on ice, right? The calculation has a surprise.
$ a = μmg ÷ m = μg :: 무거우면 길을 세게 눌러 마찰도 커져요. 그런데 멈추기 어려운 정도도 똑같이 커져서 질량이 지워져요. // A heavy car presses harder and gets more friction. But it is harder to stop by the same factor, so mass cancels.
: 남는 것은 마찰 계수, 곧 타이어와 길이 얼마나 잘 붙는지예요. // What is left is the coefficient of friction, how well the tire grips the road.
$ 33 m   66 m :: 얼음에서 겨울 타이어는 33미터, 여름 타이어는 66미터예요. 이 차이가 사고가 나느냐 마느냐를 가르죠. // On ice, winter tires need 33 metres and summer tires 66. That gap can decide whether there is a crash.
? 속력을 절반으로 줄이면 멈춤 거리도 절반이 될까요? // If you halve your speed, is the stopping distance halved too?
: 4분의 1이 돼요. 거리는 속력의 제곱을 따라가니까요. 그래서 눈 오는 날 천천히 가는 것이 가장 좋은 방법이에요. // It drops to a quarter, because distance follows the square of speed. That is why slowing down is the best thing to do in snow.
: 정리할게요. 마찰력에서 가속도를, 가속도에서 거리를 구해요. 질량은 신경 쓰지 않아도 돼요. // To sum up, friction gives acceleration, and acceleration gives distance. Mass does not matter.
# 우주 정거장에는 정말 중력이 없을까 // Is there really no gravity on the space station?
k 3,5
~gr [지구 중심에서의 거리 (지구 반지름의 배)~distance from Earth's centre (Earth radii)] ; [중력장 세기 (N/kg)~field strength (N/kg)] ; 1,9.8 1.5,4.36 2,2.45 3,1.09 4,0.61
S 국제 우주 정거장은 땅에서 400 km 위를 돌아요. 우주인이 둥둥 떠다니니 많은 사람이 그곳에 중력이 없다고 생각해요. 지구의 반지름은 6370 km예요. // The International Space Station orbits 400 km up. Because astronauts float, many people think there is no gravity there. Earth's radius is 6370 km.
? 그곳의 중력장 세기를 구하고, 땅 위의 몇 퍼센트인지 견주어 보세요. // Find the gravitational field strength there, and compare it with the value on the ground.
- 땅이 아니라 지구 중심에서의 거리를 쓴다 // Use the distance from Earth's centre, not from the ground
- 거리의 제곱에 반비례한다 // It is inversely proportional to distance squared
> r = 6370 + 400 = 6770 km :: 지구는 중심에 모든 질량이 있는 것처럼 당겨요. // Earth pulls as if all its mass were at the centre.
> 6770 ÷ 6370 = 1.063배 || 6770 ÷ 6370 = 1.063 times :: 생각보다 거의 멀어지지 않았어요. // That is hardly farther at all.
> 9.8 ÷ 1.063² ≈ 8.7 N/kg :: 거리가 1.063배면 세기는 그 제곱으로 나눠요. // Divide by the square of that ratio.
> 8.7 ÷ 9.8 ≈ 89% :: 땅 위와 거의 같은 세기로 당기고 있어요. // Gravity there is almost as strong as on the ground.
^ 그래프에서 1배와 1.5배 사이이니 9.8과 4.36 사이여야 하고, 1배에 가까우니 9.8에 가까워요. // On the graph it lies between 1 and 1.5, close to 1, so it should be a little under 9.8.
? 그런데 왜 우주인은 떠 있을까요? // Then why do astronauts float?
> 우주인도 정거장도 같은 가속도로 떨어짐 || astronaut and station fall with the same acceleration :: 자유 낙하 기구처럼 바닥이 받쳐 주지 않아요. // As on a free-fall ride, no floor pushes back.
> 옆으로 아주 빨라 땅에 닿지 않음 || moving sideways so fast they never land :: 떨어지는 만큼 둥근 지구의 겉면도 아래로 휘어 멀어져요. // As they fall, Earth's round surface curves away beneath them.
? 중력장 세기가 땅의 4분의 1이 되려면 얼마나 높이 올라가야 할까요? // How high must you go for the field to drop to a quarter?
> r = 2 × 6370 = 12 740 km :: 거리가 2배면 2²인 4로 나뉘어요. 그래프의 2.45와 맞아요. // Twice the distance divides by 2² = 4, matching 2.45 on the graph.
> 12 740 − 6370 = 6370 km :: 땅에서는 지구 반지름만큼 올라가야 해요. 정거장보다 16배쯤 높아요. // That is one Earth radius up, about 16 times higher than the station.
! 땅에서의 높이 400 km를 거리로 쓰기 → 지구 반지름을 더해 중심에서의 거리를 써요 // Use the height, 400 km, as the distance → Add Earth's radius to get the distance from the centre
* 떠 있는 것은 중력이 없어서가 아니라 함께 떨어지기 때문이에요. // They float not because gravity is gone but because everything falls together.
---
: 우주 정거장의 우주인은 둥둥 떠다녀요. 거기에는 중력이 없는 걸까요? // Astronauts on the space station float around. Is there no gravity there?
: 중력이 없다면 정거장은 지구를 돌지 못하고 멀리 날아가 버릴 거예요. 붙잡아 주는 것이 바로 중력이거든요. // Without gravity, the station could not circle Earth. It would fly off into space. Gravity is what holds it.
$ r = 6370 + 400 = 6770 km :: 지구 중심에서 재면 6770킬로미터예요. 땅 위보다 겨우 6 퍼센트 멀어요. // Measured from Earth's centre, it is 6770 kilometres away, only 6 percent farther than the ground.
$ 9.8 ÷ 1.063² = 8.7 N/kg :: 거리의 제곱으로 나누면 8.7. 땅 위의 89 퍼센트나 돼요. // Divide by the square of that and you get 8.7, still 89 percent of the value on the ground.
? 그렇게 세게 당기는데 왜 떠 있을까요? // With such a strong pull, why do they float?
: 정거장과 우주인이 똑같이 떨어지고 있어서예요. 다만 옆으로 너무 빨라서, 떨어져도 떨어져도 둥근 지구를 비껴가요. // Because the station and the astronauts are falling together. They move sideways so fast that they keep missing the round Earth.
: 정리할게요. 중력은 거리의 제곱으로 약해지고, 거리는 언제나 중심에서 재요. // To sum up, gravity weakens with the square of distance, and distance is always measured from the centre.
@sph3u-d
# 전기 자전거로 언덕 오르기 // Up the hill on an electric bike
k 1,5
~tab [무엇~What] | [값~Value] ; [사람과 자전거의 질량~Mass of rider and bike] | 90 kg ; [언덕의 높이~Height of hill] | 60 m ; [걸린 시간~Time] | 240 s ; [모터의 효율~Motor efficiency] | 80%
S 전기 자전거의 모터만으로 언덕을 일정한 속력으로 올라요. 공기와 바퀴의 마찰은 작아서 무시해요. 효율은 넣은 전기 에너지 가운데 쓸모 있는 일로 바뀐 비율이에요. // An electric bike climbs a hill at steady speed on motor power alone. Air and rolling friction are small enough to ignore. Efficiency is the share of electrical energy that becomes useful work.
? 모터가 한 일과 일률을 구하고, 배터리에서 나간 에너지를 구해 보세요. // Find the work done by the motor, its power output, and the energy taken from the battery.
- 높아진 만큼의 위치 에너지가 쓸모 있는 일이다 // The useful work is the gain in gravitational energy
- 일을 시간으로 나누면 일률이다 // Power is work divided by time
> W = 90 × 9.8 × 60 = 52 920 J ≈ 53 kJ :: 속력이 같으니 운동 에너지는 그대로이고, 일은 모두 높이로 가요. // The speed is steady, so all the work goes into height.
> P = 52 920 ÷ 240 ≈ 220 W :: 1초마다 220 J씩 일해요. // It does 220 J of work each second.
> 52.9 ÷ 0.80 ≈ 66 kJ :: 넣은 것의 80퍼센트가 53 kJ이니 거꾸로 나누어요. // Since 53 kJ is 80 percent of the input, divide.
> 66 − 53 = 13 kJ → 열 || 66 − 53 = 13 kJ → heat :: 사라진 것이 아니라 모터와 전선을 데웠어요. // It did not vanish. It warmed the motor and wires.
^ 66 kJ의 80퍼센트는 53 kJ로 처음 값과 같아요. // 80 percent of 66 kJ is 53 kJ, as before.
? 같은 언덕을 절반의 시간에 오르면 일과 일률은 어떻게 바뀔까요? // If it climbs in half the time, what happens to work and power?
> 일: 53 kJ 그대로 || work: still 53 kJ :: 일은 높이가 정하고, 시간과는 상관없어요. // Work depends on height, not time.
> 일률: 52 920 ÷ 120 ≈ 440 W || power: 52 920 ÷ 120 ≈ 440 W :: 같은 일을 빨리 하니 두 배예요. // Doing the same work faster doubles the power.
? 배터리에 1.44 MJ가 들어 있다면 이런 언덕을 몇 번 오를 수 있을까요? 실제로는 왜 더 적을까요? // If the battery stores 1.44 MJ, how many such climbs can it do? Why would the real number be smaller?
> 1440 ÷ 66 ≈ 21번 || 1440 ÷ 66 ≈ 21 climbs :: 한 번에 66 kJ씩 써요. 21.8이니 스물한 번이에요. // Each uses 66 kJ. It is 21.8, so 21 full climbs.
> 공기 저항, 바퀴의 마찰, 추위 || air drag, rolling friction, cold :: 무시했던 것들도 에너지를 쓰고, 추우면 배터리가 덜 내놓아요. // The things we ignored use energy, and a cold battery delivers less.
! 넣은 에너지를 53 × 0.80으로 구하기 → 쓸모 있는 일이 80퍼센트이니 0.80으로 나누어요 // Find the input as 53 × 0.80 → The useful work is the 80 percent, so divide by 0.80
* 일은 얼마나 했는지, 일률은 얼마나 빨리 했는지예요. // Work is how much is done, and power is how fast.
---
: 전기 자전거로 언덕을 오르면 배터리가 쑥쑥 줄죠? 어디에 얼마나 쓰였는지 따져 볼까요? // Riding an electric bike uphill drains the battery quickly. Where does the energy go?
$ 90 × 9.8 × 60 = 52 920 J :: 사람과 자전거를 60미터 들어 올렸어요. 무게에 높이를 곱하면 약 53킬로줄이에요. // It lifted the rider and bike 60 metres. Weight times height is about 53 kilojoules.
$ 52 920 ÷ 240 = 220 W :: 240초로 나누면 1초에 220줄, 곧 220와트예요. 이것이 일률이에요. // Divide by 240 seconds and you get 220 joules a second, or 220 watts. That is power.
? 천천히 오르면 일이 줄어들까요? // If you climb slowly, is less work done?
: 아니에요. 높이가 같으면 일은 같아요. 줄어드는 것은 일률이죠. // No. For the same height, the work is the same. Only the power is less.
$ 53 ÷ 0.80 = 66 kJ :: 그런데 배터리는 66을 내놓았어요. 모터가 완벽하지 않아서 13은 열이 됐거든요. // The battery gave out 66, though. The motor is not perfect, and 13 became heat.
: 정리할게요. 에너지는 사라지지 않아요. 효율은 원하는 곳으로 간 몫이에요. // To sum up, energy never disappears. Efficiency is the share that went where we wanted.
# 스키어가 잃어버린 에너지를 찾아라 // Find the skier's missing energy
k 2
~bars [언덕 아래에서의 속력 (m/s)~speed at the bottom (m/s)] ; [마찰이 없다면~with no friction]=28 ; [실제로 잰 값~measured]=22
S 70 kg인 스키어가 멈춘 상태에서 출발해 높이 40 m의 언덕을 내려와요. 아래에서 속력을 재니 22 m/s였어요. // A 70 kg skier starts from rest and comes down a hill 40 m high. At the bottom, the measured speed is 22 m/s.
? 마찰이 없을 때의 속력이 28 m/s임을 보이고, 실제로 잃은 역학적 에너지를 구해 보세요. // Show that the speed without friction would be 28 m/s, and find the mechanical energy actually lost.
- 위치 에너지가 모두 운동 에너지가 된다고 놓는다 // Set gravitational energy equal to kinetic energy
- 처음과 나중의 에너지를 뺀다 // Subtract final from initial energy
> mgh = ½mv² → v = √(2 × 9.8 × 40) = 28 m/s :: 질량이 양쪽에서 지워져요. // Mass cancels from both sides.
> 처음: 70 × 9.8 × 40 = 27 440 J || start: 70 × 9.8 × 40 = 27 440 J :: 출발할 때는 위치 에너지뿐이에요. // At the start it is all gravitational energy.
> 나중: ½ × 70 × 22² = 16 940 J || end: ½ × 70 × 22² = 16 940 J :: 아래에서는 운동 에너지뿐이에요. // At the bottom it is all kinetic.
> 27 440 − 16 940 = 10 500 J :: 마찰과 공기 저항이 한 일이에요. 눈과 스키와 공기를 데웠어요. // Friction and air drag did this work, warming the snow, skis and air.
^ 10 500 ÷ 27 440 ≈ 38%예요. (22/28)² ≈ 0.62가 남았으니 맞아요. // 10 500 ÷ 27 440 ≈ 38%, and (22/28)² ≈ 0.62 remained, which agrees.
? 미끄러진 길이가 150 m라면 평균 마찰력은 얼마일까요? // If the path is 150 m long, what is the average friction force?
> 10 500 = F × 150 :: 잃은 에너지는 마찰력이 움직인 거리만큼 한 일이에요. // The energy lost is friction times distance.
> F = 70 N :: 몸무게 686 N의 10분의 1쯤이니 그럴듯해요. // This is about a tenth of the 686 N weight, which is reasonable.
? 이 스키어가 바로 이어진 맞은편 언덕을 마찰 없이 오른다면 몇 m까지 갈까요? 처음 높이로 못 돌아가는 까닭도 써 보세요. // If the skier then coasts up a frictionless hill, how high do they go? Why not back to the starting height?
> 9.8 × h = ½ × 22² → h ≈ 25 m :: 이번에는 운동 에너지가 위치 에너지로 돌아가요. // Now kinetic energy turns back into gravitational.
> 열이 된 10 500 J은 저절로 돌아오지 않음 || the 10 500 J of heat does not return by itself :: 전체 에너지는 그대로지만 쓸 수 있는 역학적 에너지가 줄었어요. // Total energy is conserved, but useful mechanical energy is less.
! 22 m/s이니 에너지가 22/28만 남았다고 하기 → 운동 에너지는 속력의 제곱이라 62퍼센트가 남았어요 // At 22 m/s, 22/28 of the energy is left → Kinetic energy goes with speed squared, so 62 percent is left
* 줄어든 역학적 에너지는 열이 되어 어딘가에 있어요. // Lost mechanical energy is still somewhere, as heat.
---
: 스키어가 40미터 언덕을 내려왔어요. 계산으로는 28이어야 하는데 재 보니 22예요. 에너지가 사라졌을까요? // A skier comes down a 40 metre hill. The calculation says 28, but the measured speed is 22. Did energy vanish?
$ mgh = ½mv² :: 마찰이 없다면 높이가 준 에너지가 모두 속력이 돼요. 그래서 1초에 28미터예요. // With no friction, all the energy from height becomes speed. That gives 28 metres per second.
$ 27 440 J → 16 940 J :: 진짜 에너지를 세어 봐요. 위에서는 2만 7천줄쯤, 아래에서는 1만 7천줄쯤이에요. // Now count the real energy. It is about 27 thousand joules at the top and 17 thousand at the bottom.
? 모자란 1만 줄은 어디로 갔을까요? // Where did the missing 10 thousand joules go?
: 눈과 스키, 공기를 데웠어요. 손바닥을 비비면 따뜻해지는 것과 같아요. 사라진 게 아니라 열이 된 거예요. // It warmed the snow, skis and air, just as rubbing your palms makes them warm. It is not gone. It is heat.
: 한 번 열로 흩어지면 저절로 모여 스키어를 다시 밀어 주지는 않아요. 그래서 맞은편 언덕은 25미터까지만 올라가요. // Once spread out as heat, it will not gather itself to push the skier again. So the next hill is climbed only to 25 metres.
: 정리할게요. 처음과 나중의 에너지를 세고, 차이가 있으면 마찰이 한 일이라고 생각하세요. // To sum up, count the energy before and after. If they differ, look for the work done by friction.
# 물병을 가장 빨리 식히는 것은 // The fastest way to chill a drink
k 3
~tab [값~Quantity] | [물~Water] ; [비열~Specific heat] | 4180 J/(kg·°C) ; [얼음이 녹는 열~Heat to melt ice] | 3.34 × 10⁵ J/kg
S 25 °C의 물 300 g을 5 °C로 식히려고 해요. 0 °C의 얼음을 넣을까요, 0 °C의 찬물을 섞을까요? 바깥과 주고받는 열은 무시해요. // You want to cool 300 g of water from 25 °C to 5 °C. Should you add ice at 0 °C or mix in cold water at 0 °C? Ignore heat from the surroundings.
? 물이 내놓아야 할 열을 구하고, 얼음이 몇 g 필요한지 구해 보세요. // Find the heat the water must lose, and the mass of ice needed.
- 식는 물이 잃는 열 = 얼음이 얻는 열 // Heat lost by water = heat gained by ice
- 얼음은 녹은 뒤 5 °C까지 데워진다 // The ice melts, then warms to 5 °C
> 0.300 × 4180 × 20 = 25 080 J :: 20 °C 내려가며 내놓는 열이에요. // This is released as it cools by 20 °C.
> 1 kg마다: 334 000 + 4180 × 5 = 354 900 J || per kg: 334 000 + 4180 × 5 = 354 900 J :: 녹는 데 드는 열이 거의 전부예요. // Nearly all of it goes into melting.
> 25 080 ÷ 354 900 ≈ 0.071 kg = 71 g :: 얼음 서너 조각이면 돼요. // Three or four ice cubes will do.
^ 71 g이 얻는 열은 0.071 × 354 900 ≈ 25 200 J로 잃은 열과 거의 같아요. // 71 g gains 0.071 × 354 900 ≈ 25 200 J, close to the heat lost.
? 얼음 대신 0 °C의 물을 쓰면 몇 g이 필요할까요? // How much 0 °C water would be needed instead?
> 1 kg마다: 4180 × 5 = 20 900 J || per kg: 4180 × 5 = 20 900 J :: 이미 녹아 있으니 녹는 데 쓸 열이 없어요. // It is already melted, so it takes in no melting heat.
> 25 080 ÷ 20 900 = 1.2 kg :: 얼음의 17배나 필요하고 음료는 맹물이 돼요. // That is 17 times more, and the drink would be watery.
? 땀 0.50 kg이 모두 증발하며 몸에서 열을 가져가요. 증발하는 데 1 kg마다 2.4 × 10⁶ J이 들어요. 땀을 흘리지 않았다면 60 kg인 사람(비열 3500 J/(kg·°C))은 몇 °C 더 뜨거워졌을까요? // 0.50 kg of sweat evaporates, taking 2.4 × 10⁶ J per kg from the body. Without sweating, how much hotter would a 60 kg person (specific heat 3500 J/(kg·°C)) get?
> 0.50 × 2.4 × 10⁶ = 1.2 × 10⁶ J :: 녹을 때처럼 상태가 바뀔 때도 열이 많이 들어요. // As with melting, changing state takes a lot of heat.
> 1.2 × 10⁶ ÷ (60 × 3500) ≈ 5.7 °C :: 체온이 42 °C를 넘을 뻔했어요. 습한 날에는 땀이 마르지 못해 위험해요. // Body temperature could pass 42 °C. On humid days sweat cannot evaporate, which is dangerous.
! 얼음이 데워지는 열만 세기 → 녹는 열을 꼭 더해야 해요 // Count only the heat to warm the ice → Always add the heat of melting
* 상태가 바뀔 때는 온도가 그대로여도 열이 많이 들어요. // Changing state takes a lot of heat with no change in temperature.
---
: 미지근한 물을 빨리 차갑게 하고 싶어요. 얼음과 찬물은 똑같이 0 도인데 왜 얼음이 훨씬 잘 식힐까요? // You want to chill warm water fast. Ice and cold water can both be at 0 degrees, so why does ice cool so much better?
$ 0.300 × 4180 × 20 = 25 080 J :: 물이 20 도 내려가려면 약 2만 5천줄을 내보내야 해요. 누군가 이 열을 받아 줘야 하죠. // To drop 20 degrees, the water must give away about 25 thousand joules. Something has to take that heat.
? 0 도의 얼음 1그램과 물 1그램, 어느 쪽이 더 많이 받을 수 있을까요? // One gram of ice or one gram of water, both at 0 degrees. Which can take more?
$ 334 000 + 20 900 J/kg :: 얼음이에요. 데워지기 전에 먼저 녹아야 하는데, 녹는 데 드는 열이 데워지는 열의 열여섯 배나 돼요. // Ice. Before it can warm up it has to melt, and melting takes sixteen times more heat than the warming.
$ 71 g   1200 g :: 그래서 얼음은 71그램이면 되지만, 찬물은 1200그램이나 부어야 해요. // So 71 grams of ice will do, but you would need 1200 grams of cold water.
: 땀도 같은 원리예요. 땀이 기체로 바뀌면서 몸의 열을 잔뜩 가져가요. // Sweat works the same way. As it turns to gas, it carries away a great deal of body heat.
: 정리할게요. 잃은 열과 얻은 열을 같게 놓되, 상태가 바뀌는 열을 잊지 마세요. // To sum up, set heat lost equal to heat gained, and never forget the heat of changing state.
@sph3u-e
# 어군 탐지기는 물고기를 어떻게 볼까 // How does a fish finder see fish?
k 1,4
~flow 📡 [소리를 쏨~sends a pulse] > 🐟 [물고기에서 반사~reflects off fish] > ⏱ [0.24초 뒤 돌아옴~returns after 0.24 s]
S 고깃배가 바닷속으로 50 kHz의 초음파를 쏘고 메아리를 기다려요. 바닷물에서 소리는 1500 m/s로 가요. 공기에서는 약 340 m/s예요. // A fishing boat sends 50 kHz ultrasound into the sea and waits for the echo. Sound travels at 1500 m/s in seawater and about 340 m/s in air.
? 물고기 떼의 깊이와 이 초음파의 파장을 구해 보세요. // Find the depth of the fish and the wavelength of the sound.
- 소리는 갔다가 돌아온다는 것을 기억한다 // Remember that the sound goes down and back
- 속력 = 진동수 × 파장을 쓴다 // Use speed = frequency × wavelength
> 1500 × 0.24 = 360 m :: 0.24초 동안 소리가 간 전체 길이에요. // This is the total path in 0.24 s.
> 360 ÷ 2 = 180 m :: 내려가고 올라왔으니 깊이는 절반이에요. // It went down and up, so the depth is half.
> λ = 1500 ÷ 50 000 = 0.030 m = 3.0 cm :: 한 번 떨 동안 나아간 거리가 파장이에요. // Wavelength is the distance moved during one vibration.
^ 180 m를 1500 m/s로 가면 0.12초, 왕복 0.24초로 맞아요. // 180 m at 1500 m/s takes 0.12 s one way and 0.24 s both ways.
? 이 소리가 공기로 나오면 진동수와 파장은 어떻게 될까요? // What happens to the frequency and wavelength if this sound passes into air?
> 진동수 50 kHz 그대로 || frequency stays 50 kHz :: 진동수는 소리를 낸 것이 정해요. // The source sets the frequency.
> λ = 340 ÷ 50 000 = 0.0068 m :: 느려지니 한 번 떨 동안 덜 나아가요. // It is slower, so it moves less in each vibration.
? 파장보다 훨씬 작은 물체는 소리를 잘 반사하지 못해요. 0.5 cm짜리 새우를 찾으려면 진동수를 어떻게 바꾸고, 그때 잃는 것은 무엇일까요? // Objects much smaller than the wavelength reflect sound poorly. To detect 0.5 cm shrimp, how should the frequency change, and what is lost?
> f = 1500 ÷ 0.005 = 300 000 Hz = 300 kHz :: 파장을 새우의 크기만큼 줄이려면 진동수를 여섯 배로 높여요. // To shrink the wavelength to shrimp size, raise the frequency six times.
> 높은 진동수 → 물에 빨리 흡수됨 → 깊이 못 봄 || higher frequency → absorbed sooner → cannot see deep :: 자세히 보는 것과 멀리 보는 것은 서로 맞바꾸는 일이에요. // Fine detail and long range must be traded off.
! 0.24초에 바로 1500을 곱해 깊이라고 하기 → 왕복이니 2로 나누어요 // Depth is 1500 × 0.24 → It is a round trip, so divide by 2
* 메아리는 두 배의 길을 다녀온 소리예요. // An echo has travelled the distance twice.
---
: 깊은 바다는 캄캄해서 빛으로 볼 수 없어요. 그래서 어부는 소리로 봐요. 소리로 어떻게 깊이를 알까요? // The deep sea is too dark for light, so fishers see with sound. How can sound tell depth?
: 배가 짧은 소리를 쏘고 귀를 기울여요. 메아리가 늦게 올수록 멀리 있는 거예요. // The boat sends out a short pulse and listens. The later the echo, the farther away it is.
$ 1500 × 0.24 = 360 m :: 0.24초 동안 소리는 360미터를 갔어요. // In 0.24 seconds the sound went 360 metres.
? 그럼 물고기는 360미터 아래에 있을까요? // So are the fish 360 metres down?
$ 360 ÷ 2 = 180 m :: 아니죠. 갔다가 돌아온 길이니까 절반인 180미터예요. // No. That is there and back, so the depth is half, 180 metres.
$ λ = 1500 ÷ 50 000 = 3 cm :: 파장은 3센티미터예요. 파장이 짧을수록 작은 것까지 또렷이 보여요. 대신 멀리 가지 못해요. // The wavelength is 3 centimetres. Shorter waves show smaller things, but they do not reach as far.
: 정리할게요. 속력에 시간을 곱하고, 메아리라면 꼭 반으로 나누세요. // To sum up, multiply speed by time, and for an echo always divide by two.
# 기타 줄을 누르면 왜 음이 높아질까 // Why does pressing a guitar string raise the note?
k 3,5
~tab [줄의 길이~String length] | [진동수~Frequency] ; 0.650 m | 110 Hz ; 0.488 m | 147 Hz ; 0.325 m | 220 Hz
S 기타의 A줄은 길이가 0.650 m이고 퉁기면 110 Hz로 떨려요. 양 끝이 묶인 줄은 파동이 갔다 되돌아오며 겹쳐, 가운데만 크게 떨리는 정상파가 돼요. 이때 줄의 길이는 파장의 절반이에요. // A guitar's A string is 0.650 m long and vibrates at 110 Hz. In a string fixed at both ends, waves reflect and overlap to form a standing wave that swings most in the middle. The string is then half a wavelength long.
? 줄에서 파동의 속력을 구하고, 165 Hz(미)를 내려면 어디를 눌러야 하는지 구해 보세요. // Find the speed of the wave on the string, and where to press to play 165 Hz (E).
- 길이의 두 배가 파장이다 // The wavelength is twice the length
- 눌러도 속력은 같다 // Pressing does not change the speed
> λ = 2 × 0.650 = 1.30 m :: 양 끝의 마디 사이가 반 파장이에요. // From node to node is half a wavelength.
> v = 110 × 1.30 = 143 m/s :: 속력은 줄의 굵기와 당긴 세기가 정해요. // Thickness and tension set the speed.
> λ = 143 ÷ 165 = 0.867 m → L = 0.433 m :: 속력이 같으니 진동수가 1.5배면 파장은 1.5로 나눠요. // At the same speed, 1.5 times the frequency needs the wavelength divided by 1.5.
> 0.650 − 0.433 = 0.217 m :: 머리 쪽 끝에서 3분의 1 자리를 눌러요. // Press one third of the way from the top end.
^ 표에서 147 Hz는 0.488 m, 220 Hz는 0.325 m이니 165 Hz는 그 사이여야 해요. 0.433 m가 맞아요. // In the table, 147 Hz needs 0.488 m and 220 Hz needs 0.325 m, so 0.433 m fits between them.
? 누르지 않고 줄을 더 팽팽하게 감으면 왜 음이 높아질까요? // Why does tightening the string raise the note, with no pressing?
> 팽팽함 → 파동의 속력 커짐 || tighter → faster waves :: 당기는 힘이 크면 줄이 더 빨리 제자리로 돌아와요. // A stronger pull snaps the string back sooner.
> f = v ÷ λ, λ 그대로 → f 커짐 || f = v ÷ λ, same λ → f rises :: 길이가 그대로이니 파장도 그대로예요. // The length has not changed, so neither has the wavelength.
? 줄은 가늘어 공기를 거의 못 미는데 기타 소리는 왜 클까요? 줄 가운데에 손가락을 살짝 대고 퉁기면 220 Hz가 나는 까닭도 써 보세요. // A thin string barely pushes air, so why is a guitar loud? And why does lightly touching the middle give 220 Hz?
> 통의 나무와 공기가 함께 떨림 → 공명 || the wood and air in the body vibrate too → resonance :: 넓은 판이 공기를 많이 밀어 소리가 커져요. // The wide top moves far more air.
> 가운데가 마디 → 파장 0.650 m → 143 ÷ 0.650 = 220 Hz || node in the middle → λ = 0.650 m → 143 ÷ 0.650 = 220 Hz :: 가운데가 떨리지 못하니 줄이 두 토막으로 나뉘어 떨려요. // The middle cannot move, so the string vibrates in two halves.
! 줄의 길이를 파장으로 쓰기 → 가장 낮은 음에서 길이는 반 파장이니 두 배를 해요 // Use the string length as the wavelength → For the lowest note it is half a wavelength, so double it
* 줄이 짧을수록 파장이 짧고 음이 높아요. // A shorter string has a shorter wavelength and a higher note.
---
: 기타 줄은 여섯 개뿐인데 음은 수십 가지예요. 비밀은 손가락이 바꾸는 길이에 있어요. // A guitar has only six strings but dozens of notes. The secret is the length, which your fingers change.
: 줄을 퉁기면 파동이 양 끝에서 튕겨 되돌아와요. 오가는 파동이 겹치면 제자리에서 떨리는 모양이 돼요. // Pluck a string and waves bounce back from both ends. Overlapping, they form a pattern that swings in place.
$ L = λ ÷ 2 :: 가장 낮은 음에서는 줄 전체가 반 파장이에요. 그러니 파장은 길이의 두 배죠. // For the lowest note, the whole string is half a wave. So the wavelength is twice the length.
$ v = 110 × 1.30 = 143 m/s :: 진동수와 파장을 곱하면 파동의 속력이 나와요. 이 값은 눌러도 그대로예요. // Frequency times wavelength gives the speed. Pressing does not change it.
? 속력은 그대로인데 줄이 짧아지면 진동수는 어떻게 될까요? // If the speed stays the same and the string gets shorter, what happens to the frequency?
$ 143 ÷ 0.867 = 165 Hz :: 커져요! 짧은 길을 오가니 더 자주 떨려요. 길이를 3분의 2로 줄이면 165헤르츠가 돼요. // It goes up! With a shorter path, it vibrates more often. At two thirds of the length, you get 165 hertz.
: 정리할게요. 길이에서 파장을, 파장에서 진동수를 구하세요. 짧을수록 높은 소리예요. // To sum up, length gives wavelength, and wavelength gives frequency. The shorter it is, the higher the note.
# 소리로 소리를 지우는 헤드폰 // Headphones that erase sound with sound
k 2,5
~gr [시간 (ms)~time (ms)] ; [공기 압력의 변화~change in air pressure] ; [소음~noise]= 0,0 1.25,1 2.5,0 3.75,-1 5,0 6.25,1 7.5,0 8.75,-1 10,0
S 비행기의 엔진은 200 Hz쯤의 낮은 소리를 계속 내요. 소음 제거 헤드폰은 작은 마이크로 소음을 듣고, 스피커로 또 다른 소리를 더해요. 소리는 공기가 빽빽해졌다 성겨지는 종파예요. 공기에서의 속력은 343 m/s예요. // A plane's engine hums at about 200 Hz. Noise-cancelling headphones listen with a small microphone and add another sound from the speaker. Sound is a longitudinal wave in which air is squeezed and spread out. Its speed in air is 343 m/s.
? 소음의 주기와 파장을 구하고, 어떤 소리를 더해야 지워지는지 설명해 보세요. // Find the period and wavelength of the noise, and describe the sound that must be added to cancel it.
- 주기 = 1 ÷ 진동수를 쓴다 // Use period = 1 ÷ frequency
- 겹칠 때 변화를 더하면 0이 되는 파동을 찾는다 // Find a wave that adds to give 0
> T = 1 ÷ 200 = 0.0050 s = 5.0 ms :: 그래프에서도 5 ms마다 되풀이돼요. // The graph also repeats every 5 ms.
> λ = 343 ÷ 200 ≈ 1.7 m :: 낮은 소리라 파장이 길어요. // Low sounds have long wavelengths.
> 소음 +1일 때 −1, −1일 때 +1 || −1 when the noise is +1, and +1 when it is −1 :: 빽빽해질 때 성기게 하는 소리를 더하면 공기가 그대로예요. // Add thin air exactly when the noise adds dense air, and nothing changes.
> 반 주기 2.5 ms만큼 어긋난 같은 크기의 파동 || same size, shifted by half a period, 2.5 ms :: 중첩의 원리로 어느 때나 합이 0이에요. 상쇄 간섭이에요. // By superposition the sum is always 0. This is destructive interference.
^ 1.25 ms에서 소음은 +1, 2.5 ms 어긋난 파동은 −1이라 합이 0이에요. // At 1.25 ms the noise is +1 and the shifted wave is −1, so they add to 0.
? 기계가 늦어 2.5 ms가 아니라 5.0 ms 어긋나면 어떤 일이 생길까요? // What happens if the device is slow and shifts the wave by 5.0 ms?
> 꼭 한 주기 → 산과 산이 겹침 || one full period → crests meet crests :: 다시 같은 모양이 되어 버려요. // The two waves line up again.
> 1 + 1 = 2 → 두 배로 커짐 || 1 + 1 = 2 → twice as large :: 보강 간섭이 되어 소음이 더 커져요. // Constructive interference makes the noise louder.
? 옆 사람의 말소리(약 1000 Hz에서 3000 Hz)는 엔진 소리보다 지우기 어려워요. 까닭을 주기로 설명해 보세요. // A neighbour's speech (about 1000 to 3000 Hz) is harder to cancel than engine noise. Explain using the period.
> 2000 Hz → T = 0.5 ms, 반 주기 0.25 ms || 2000 Hz → T = 0.5 ms, half is 0.25 ms :: 0.1 ms만 늦어도 크게 어긋나요. // A delay of only 0.1 ms spoils the match.
> 엔진은 일정, 말은 계속 바뀜 || engines are steady, speech keeps changing :: 다음을 예상할 수 없어서 맞는 파동을 미리 만들기 어려워요. // The device cannot predict what comes next.
! 소리가 겹치면 언제나 커진다고 하기 → 산과 골이 만나면 서로 지워 작아져요 // Two sounds always add up to louder → When crest meets trough, they cancel
* 겹친 파동은 그 순간의 변화를 더하면 돼요. // Overlapping waves simply add at each moment.
---
: 시끄러운 비행기에서 헤드폰을 켜면 엔진 소리가 스르르 사라져요. 귀를 막은 게 아니라 소리를 더한 거예요. 더했는데 왜 조용해질까요? // Turn on your headphones on a noisy plane, and the engine fades. They did not block it. They added sound. How can adding make it quiet?
: 소리는 공기가 빽빽해졌다 성겨지는 일의 되풀이예요. 그러니 빽빽해질 때 딱 그만큼 성기게 만들면 돼요. // Sound is air being squeezed and spread, over and over. So when it is squeezed, spread it by the same amount.
$ T = 1 ÷ 200 = 5 ms :: 엔진 소리는 5밀리초마다 되풀이돼요. 절반인 2.5밀리초만 어긋나게 하면 산과 골이 만나요. // The hum repeats every 5 milliseconds. Shift by half, 2.5 milliseconds, and crest meets trough.
$ (+1) + (−1) = 0 :: 더하면 0. 공기가 가만히 있으니 귀에는 아무 소리도 안 들려요. // They add to zero. The air stays still, and you hear nothing.
? 만약 5밀리초, 꼭 한 바퀴를 어긋나게 하면 어떻게 될까요? // What if the shift were 5 milliseconds, one full cycle?
: 산과 산이 만나 오히려 두 배로 커져요. 그래서 타이밍이 전부예요. 말소리는 너무 빨리 바뀌어 맞추기 어렵죠. // Crest meets crest, and it doubles. Timing is everything. Speech changes too fast to match.
: 정리할게요. 파동이 겹치면 순간순간의 값을 더해요. 같은 쪽이면 커지고 반대쪽이면 지워져요. // To sum up, overlapping waves add moment by moment. The same way, they grow. Opposite ways, they cancel.
@sph3u-f
# 전구 하나가 나가면 왜 다 꺼질까 // Why does one dead bulb darken the whole string?
k 1
~flow 🔌 120 V > 💡 [8.0 Ω 전구 50개를 직렬로~50 bulbs of 8.0 Ω in series]
S 옛날 크리스마스 전구 줄은 작은 전구 50개를 한 줄로(직렬로) 이었어요. 전구 하나의 저항은 켜졌을 때 8.0 Ω이에요. 콘센트의 전압은 120 V예요. // Old holiday lights joined 50 small bulbs in one line, in series. Each bulb has a resistance of 8.0 Ω when lit. The outlet supplies 120 V.
? 흐르는 전류, 전구 하나에 걸리는 전압, 전체 전력을 구해 보세요. // Find the current, the voltage across one bulb, and the total power.
- 직렬이면 저항을 모두 더한다 // In series, add the resistances
- 전류는 어디서나 같고 전압은 나누어 갖는다 // Current is the same everywhere and voltage is shared
> R = 50 × 8.0 = 400 Ω :: 전류가 전구를 하나씩 모두 지나야 하니 방해가 쌓여요. // The current must pass through every bulb, so the resistance builds up.
> I = 120 ÷ 400 = 0.30 A :: 길이 하나뿐이라 모든 전구에 같은 전류가 흘러요. // There is one path, so every bulb has the same current.
> V = 0.30 × 8.0 = 2.4 V :: 전구마다 작은 전압만 받아요. 그래서 작은 전구를 쓸 수 있어요. // Each gets a small voltage, which is why tiny bulbs can be used.
> P = 120 × 0.30 = 36 W :: 전구 하나는 0.72 W예요. // Each bulb uses 0.72 W.
^ 2.4 × 50 = 120 V로 콘센트의 전압과 같아요. // 2.4 × 50 = 120 V, the outlet voltage.
? 전구 하나의 필라멘트가 끊어지면 나머지는 어떻게 될까요? 그 자리에 120 V가 모두 걸리는 까닭도 써 보세요. // If one filament breaks, what happens to the others? Why does the full 120 V then appear across the gap?
> 길이 끊김 → I = 0 → 모두 꺼짐 || path broken → I = 0 → all go out :: 돌아올 길이 하나뿐이었으니까요. // There was only one way around.
> I = 0 → 다른 전구의 V = 0 → 끊긴 곳에 120 V || I = 0 → 0 V on the others → 120 V at the gap :: 전류가 없으면 전구가 전압을 나누어 갖지 못해요. 갈아 끼우기 전에 꼭 플러그를 뽑아요. // With no current the bulbs take no voltage. Always unplug before changing one.
? 요즘 전구에는 끊어지면 옆으로 이어 주는 작은 선이 있어 나머지가 켜져 있어요. 그런데 끊긴 전구를 여럿 두면 나머지도 빨리 나가요. 10개가 끊겼을 때를 계산해 설명해 보세요. // Modern bulbs have a small wire that bypasses a broken filament, so the rest stay lit. But if many are left broken, the others fail sooner. Explain by calculating for 10 broken bulbs.
> R = 40 × 8.0 = 320 Ω → I = 120 ÷ 320 = 0.375 A :: 저항이 줄어 전류가 25퍼센트 커져요. // Less resistance means 25 percent more current.
> P = 0.375² × 8.0 = 1.13 W :: 0.72 W에서 1.6배가 되어 뜨거워지고 더 빨리 끊어져요. // Up from 0.72 W, 1.6 times, so they run hotter and burn out sooner.
! 전류가 전구를 지날 때마다 줄어든다고 하기 → 직렬에서 전류는 같고 전압이 나뉘어요 // Current is used up at each bulb → In series the current is the same and the voltage is shared
* 직렬은 전류가 같고, 병렬은 전압이 같아요. // Series shares the same current, and parallel the same voltage.
---
: 크리스마스 전구 줄에서 하나가 나갔을 뿐인데 쉰 개가 다 꺼졌어요. 왜 하나 때문에 모두 멈췄을까요? // One bulb died on a string of lights, and all fifty went dark. Why did one stop them all?
: 길이 하나뿐이라 그래요. 전구를 구슬처럼 한 줄로 꿰었으니, 한 곳이 끊기면 전류가 돌아올 수 없어요. // Because there is only one path. The bulbs are strung like beads, so a break anywhere stops the current.
$ 50 × 8.0 = 400 Ω :: 전류는 전구 쉰 개를 차례로 다 지나야 해요. 그래서 저항을 모두 더해요. // The current must pass through all fifty in turn, so we add up the resistance.
$ 120 ÷ 400 = 0.30 A :: 전압을 저항으로 나누면 전류예요. 첫 전구도 마지막 전구도 똑같이 0.3암페어예요. // Voltage divided by resistance is the current. The first bulb and the last both get 0.3 amperes.
? 전류가 똑같다면 전구들은 무엇을 나누어 가질까요? // If the current is the same, what do the bulbs share?
$ 120 ÷ 50 = 2.4 V :: 전압이에요. 120볼트를 쉰 개가 나누니 하나에 2.4볼트씩이에요. // The voltage. Split among fifty, 120 volts is 2.4 volts each.
: 정리할게요. 직렬은 길이 하나라 전류가 같고 전압을 나눠요. 집 안의 콘센트는 병렬이라 하나를 꺼도 나머지가 켜져 있죠. // To sum up, series has one path, the same current and shared voltage. Outlets at home are in parallel, so turning one thing off leaves the rest on.
# 송전탑의 전압은 왜 그렇게 높을까 // Why is the voltage on power lines so high?
k 4
~tab [송전 전압~Line voltage] | [보내는 전력~Power sent] | [전선의 저항~Line resistance] ; 2400 V | 100 kW | 2.0 Ω ; 24 000 V | 100 kW | 2.0 Ω
S 발전소가 멀리 있는 마을에 100 kW를 보내요. 전선도 저항이 있어 전류가 흐르면 뜨거워지며 에너지를 잃어요. 전압을 높이면 어떻게 되는지 견주어 봐요. // A power station sends 100 kW to a distant village. The wires have resistance, so current heats them and wastes energy. Compare what happens at a higher voltage.
? 두 경우에 전선에서 잃는 전력을 구해 보세요. // Find the power lost in the wires in each case.
- 보내는 전력과 전압으로 전류를 구한다 // Find the current from power and voltage
- 전류의 제곱에 저항을 곱한다 // Multiply current squared by resistance
> 2400 V: I = 100 000 ÷ 2400 = 41.7 A :: P = IV에서 전류를 구해요. // This comes from P = IV.
> 41.7² × 2.0 ≈ 3500 W :: 보낸 전력의 3.5퍼센트가 전선을 데우는 데 쓰여요. // 3.5 percent of the power just heats the wires.
> 24 000 V: I = 4.17 A → 4.17² × 2.0 ≈ 35 W :: 전압이 10배면 전류는 10분의 1이에요. // Ten times the voltage means a tenth of the current.
> 3500 ÷ 35 = 100배 차이 || 3500 ÷ 35 = 100 times less :: 잃는 전력은 전류의 제곱이라 100분의 1이 돼요. // The loss depends on current squared, so it falls to a hundredth.
^ 10² = 100이니 전압을 10배로 하면 손실이 100분의 1인 것과 맞아요. // 10² = 100, which matches the hundredfold drop.
? 마을에서 24 000 V를 집에서 쓰는 240 V로 바꾸려면 변압기의 1차 코일과 2차 코일의 감은 수 비는 얼마여야 할까요? // To change 24 000 V to 240 V for homes, what ratio of primary to secondary turns does the transformer need?
> 24 000 ÷ 240 = 100 → 100 : 1 :: 전압의 비는 감은 수의 비와 같아요. // The voltage ratio equals the turns ratio.
> 2차 전류 = 1차 전류의 100배 || secondary current = 100 times the primary :: 전력이 거의 그대로이니 전압이 줄면 전류가 늘어요. // Power is nearly unchanged, so less voltage means more current.
? 변압기는 왜 직류에서는 작동하지 않을까요? 높은 전압을 마을 한가운데까지 그대로 가져오지 않는 까닭도 써 보세요. // Why does a transformer not work with direct current? And why not bring the high voltage right into the village?
> 직류 → 자기장이 안 바뀜 → 유도되는 전압 없음 || DC → steady magnetic field → no voltage induced :: 2차 코일은 바뀌는 자기장에서만 전압을 얻어요. // The secondary coil responds only to a changing field.
> 높은 전압 → 공기를 건너 튀고 감전됨 || high voltage → can jump through air and electrocute :: 그래서 높은 탑과 울타리 안에서만 쓰고, 집 가까이에서 낮춰요. // So it stays on tall towers and is lowered near homes.
! 손실을 V²/R에 송전 전압을 넣어 구하기 → 그 전압은 전선에 걸린 것이 아니니 I²R을 써요 // Use the line voltage in V²/R for the loss → That is not the voltage across the wire, so use I²R
* 전류를 줄이면 손실은 제곱으로 줄어요. // Cut the current, and losses fall by its square.
---
: 송전탑에는 수만 볼트에서 수십만 볼트가 흘러요. 위험한데 왜 그렇게 높게 할까요? // Transmission towers carry tens to hundreds of thousands of volts. It is dangerous, so why so high?
: 전선도 저항이 있어서 전류가 흐르면 뜨거워져요. 그 열은 아무도 쓰지 못하는 낭비예요. // Wires have resistance, so current heats them, and nobody gets to use that heat.
$ 100 000 ÷ 2400 = 41.7 A :: 같은 전력을 보내도 전압이 낮으면 전류가 커야 해요. 짐을 나르는 트럭이 많이 다니는 셈이죠. // For the same power, low voltage needs a large current. It is like sending many trucks.
$ 41.7² × 2.0 = 3500 W :: 잃는 전력은 전류를 두 번 곱해요. 그래서 전류가 크면 손실이 확 커져요. // The loss multiplies the current twice, so a large current means a big loss.
? 전압을 열 배로 올리면 손실은 얼마나 줄까요? // If we raise the voltage ten times, how much does the loss fall?
$ 4.17² × 2.0 = 35 W :: 전류가 10분의 1이 되니 손실은 100분의 1이에요. 놀랍죠? // The current drops to a tenth, so the loss drops to a hundredth. Impressive, isn't it?
: 마을 가까이에서는 변압기로 다시 낮춰요. 코일을 감은 수의 비가 전압의 비가 돼요. // Near the village a transformer lowers it again. The ratio of turns sets the ratio of voltages.
: 정리할게요. 높은 전압으로 멀리 보내고, 변압기로 낮춰서 안전하게 써요. // To sum up, send power far at high voltage, then step it down to use it safely.
# 흔들면 켜지는 손전등 // The flashlight you shake
k 2,3,5
~tab [코일의 감은 수~Turns in coil] | [자석의 빠르기~Magnet speed] | [가장 큰 전압~Peak voltage] ; 200 | 1.0 m/s | 0.40 V ; 400 | 1.0 m/s | 0.80 V ; 200 | 2.0 m/s | 0.80 V
S 건전지가 없는 손전등이 있어요. 흔들면 안에 든 자석이 코일을 드나들며 전기를 만들어요. 안에 든 LED가 켜지려면 2.0 V가 필요해요. // Some flashlights have no replaceable battery. Shaking moves a magnet through a coil and makes electricity. The LED inside needs 2.0 V to light.
? 표에서 규칙을 찾아, 600번 감은 코일에 자석을 2.0 m/s로 넣을 때 LED가 켜지는지 판단해 보세요. // Find the pattern in the table, and decide whether the LED lights with 600 turns and a magnet at 2.0 m/s.
- 한 번에 하나만 바뀐 줄끼리 견준다 // Compare rows in which only one thing changed
- 두 규칙을 함께 쓴다 // Use both patterns together
> 200 → 400번: 0.40 → 0.80 V || 200 → 400 turns: 0.40 → 0.80 V :: 감은 바퀴마다 전압이 생겨 더해지니 두 배예요. // Each turn adds its own voltage, so it doubles.
> 1.0 → 2.0 m/s: 0.40 → 0.80 V :: 자기장이 빨리 바뀔수록 전압이 커요. // The faster the field changes, the larger the voltage.
> 0.40 × 3 × 2 = 2.4 V :: 첫 줄보다 감은 수는 3배, 빠르기는 2배예요. // Compared with row 1, it has 3 times the turns and 2 times the speed.
> 2.4 > 2.0 → 켜짐 || 2.4 > 2.0 → it lights :: 자석이 가장 빠를 때 잠깐 켜져요. // It lights briefly, when the magnet is fastest.
^ 표의 둘째, 셋째 줄도 같은 식으로 0.80 V가 나와요. // The same method gives 0.80 V for rows 2 and 3.
? 자석이 코일 안에 멈춰 있으면 전압은 얼마일까요? // What is the voltage when the magnet sits still inside the coil?
> 자기장이 안 바뀜 → 0 V || field not changing → 0 V :: 자석이 있는 것이 아니라 바뀌는 것이 전기를 만들어요. // It is the change, not the magnet's presence, that makes electricity.
> 흔듦 → 운동 에너지가 전기 에너지로 || shaking → kinetic energy becomes electrical :: 공짜가 아니라 팔이 한 일이에요. // It is not free. Your arm does the work.
? N극이 코일에 들어갈 때와 나올 때 전류의 방향이 반대예요. 까닭을 설명하고, 이 전기를 저장하려면 무엇이 더 필요한지 써 보세요. // The current flows one way as the N pole enters and the other way as it leaves. Explain why, and say what else is needed to store this electricity.
> 들어갈 때 밀어냄, 나올 때 끌어당김 || repels on entering, attracts on leaving :: 유도 전류는 언제나 변화를 막는 쪽으로 자기장을 만들어요. 렌츠의 법칙이에요. // The induced current always makes a field that opposes the change. This is Lenz's law.
> 한쪽으로만 흐르게 하는 다이오드 + 축전기 || a diode to allow one direction + a capacitor :: 방향이 바뀌는 전류를 한쪽으로 모아야 담을 수 있어요. // The alternating current must be turned one way before it can be stored.
! 센 자석을 코일에 넣어 두면 전기가 계속 난다고 하기 → 자기장이 바뀌는 동안에만 전압이 생겨요 // A strong magnet left in a coil keeps making electricity → Voltage appears only while the field changes
* 빨리, 많이 감아 바뀔수록 큰 전압이 생겨요. // Faster change and more turns give more voltage.
---
: 건전지가 없는데 흔들기만 하면 켜지는 손전등이 있어요. 안에서 무슨 일이 일어날까요? // There is a flashlight that lights up when you shake it. What is going on inside?
: 통 안에 자석이 들어 있고, 그 둘레에 전선이 코일로 감겨 있어요. 흔들면 자석이 코일을 드나들죠. // A magnet slides in a tube wrapped with a coil of wire. Shaking sends it back and forth through the coil.
? 자석을 코일 안에 가만히 두어도 불이 켜질까요? // Would it light if the magnet just sat in the coil?
: 안 켜져요. 전압은 자기장이 바뀔 때만 생겨요. 그래서 움직여야 해요. // No. Voltage appears only when the magnetic field changes. It has to move.
$ 0.40 V → 0.80 V :: 감은 수를 두 배로 하면 전압도 두 배, 두 배로 빨리 움직여도 두 배예요. // Double the turns and the voltage doubles. Double the speed and it doubles too.
$ 0.40 × 3 × 2 = 2.4 V :: 그러니 세 배 감고 두 배로 빠르면 여섯 배, 2.4볼트예요. LED가 켜지기에 넉넉하죠. // So three times the turns and twice the speed give six times, 2.4 volts. That is enough for the LED.
: 이 에너지는 팔에서 온 거예요. 코일이 자석을 밀어내며 버티기 때문에, 흔드는 데 힘이 들어요. // That energy came from your arm. The coil pushes back on the magnet, so shaking takes effort.
: 정리할게요. 자기장을 빨리, 많이 바꿀수록 큰 전기가 생겨요. 발전소의 발전기도 똑같은 원리예요. // To sum up, the faster and the more the field changes, the more electricity you get. Power station generators use the same idea.
`);
