/* SPH4U · SES4U (온타리오 2008) */
(typeof window !== 'undefined' ? window : globalThis).SCI = (globalThis.SCI || []).concat(String.raw`
@sph4u-b | 🎯 | 동역학 // Dynamics
# 벡터 나누기 // Vector components
~rows 수평 성분: v cos θ (각이 수평에서 잰 것일 때) ; 수직 성분: v sin θ ; 합친 크기: √(vx² + vy²) ; 방향: tan θ = vy ÷ vx // Horizontal: v cos θ (angle from horizontal) ; Vertical: v sin θ ; Size: √(vx² + vy²) ; Direction: tan θ = vy ÷ vx
비스듬한 힘은 옆으로 미는 몫과 위로 미는 몫을 함께 가졌어요. 서로 수직인 두 방향은 영향을 주지 않으므로 나눠서 따로 풀면 쉬운 1차원 문제 두 개가 돼요. // A slanted force has a sideways part and an upward part. Perpendicular directions do not affect each other, so split it and solve two easy one-dimensional problems.
* 성분: 벡터를 축 방향으로 나눈 부분 // component: the part of a vector along an axis
* 상대 속도: 움직이는 관찰자가 본 물체의 속도 // relative velocity: velocity as seen by a moving observer
# 비탈면 // Inclined planes
~vs ⛷️ 비탈과 나란한 힘: mg sin θ, 미끄러지게 함 ; ⬆️ 비탈에 수직인 힘: mg cos θ, 수직 항력과 같음 // ⛷️ Along the slope: mg sin θ, pulls it down ; ⬆️ Into the slope: mg cos θ, balanced by the normal force
비탈 위의 물체는 비탈을 따라서만 움직여요. 그래서 축을 비탈에 맞춰 돌리고, 나눌 것은 중력 하나뿐이에요: 비탈을 따라 mg sin θ, 비탈을 누르는 쪽 mg cos θ. ma = mg sin θ에서 m이 지워져 질량과 상관없어요(마찰이 없을 때). // An object on a ramp moves only along it. Tilt the axes to match and only gravity needs splitting: mg sin θ along the ramp and mg cos θ into it. In ma = mg sin θ the m cancels, so mass does not matter (without friction).
= a = g(sin θ − μ cos θ)
* 장력: 줄이나 케이블이 당기는 힘 // tension: the pulling force in a rope or cable
# 등속 원운동 // Uniform circular motion
~draw circle
가속도는 속도가 바뀌는 정도이고, 속도에는 방향도 들어 있어요. 돌 때는 속력이 같아도 방향이 계속 바뀌므로 가속하고 있어요. 구심력은 새로운 힘이 아니라 중심으로 당기는 알짜힘의 이름이에요. // Acceleration is change in velocity, and velocity includes direction. Going round at a steady speed, the direction keeps changing, so you are accelerating. Centripetal force is not a new force but the name for the net force toward the centre.
= a_c = {v²|r} = {4π²r|T²},   F_c = {mv²|r}
* 구심 가속도: 원의 중심을 향하는 가속도 // centripetal acceleration: acceleration toward the centre of a circle
* 구심력: 원운동을 하게 하는 중심 방향의 알짜힘 // centripetal force: the net force toward the centre
# 기준틀 // Frames of reference
~vs 🚉 관성 기준틀: 정지 또는 등속, 뉴턴 법칙이 그대로 ; 🎠 비관성 기준틀: 가속 중, 원심력 같은 겉보기 힘이 필요 // 🚉 Inertial frame: at rest or constant velocity, Newton's laws hold ; 🎠 Non-inertial frame: accelerating, needs apparent forces such as centrifugal
놀이기구가 돌 때 밖으로 미는 힘은 없어요. 몸은 곧게 가려고 하는데(관성) 벽이 안쪽으로 밀어 돌리는 것을, 함께 도는 사람은 밖으로 밀린다고 느껴요. // No force pushes you outward on a spinning ride. Your body tends to go straight (inertia) while the wall pushes you inward, and from inside, that feels like being pushed out.
* 겉보기 힘: 가속하는 관찰자에게만 나타나는 힘 // fictitious force: one that appears only to an accelerating observer
E 1200 kg 차가 반지름 50 m 커브를 15 m/s로 돌아요. 필요한 마찰력은? // A 1200 kg car rounds a 50 m curve at 15 m/s. What friction is needed?
> F = {mv²|r} = {1200 × 15²|50}
> 5400 N, 커브의 중심 쪽 // 5400 N toward the centre
! 구심력을 자유 물체도에 따로 그리기 → 마찰, 장력, 중력 같은 실제 힘만 그려요 // Drawing centripetal force separately → draw only real forces such as friction, tension, gravity
! 줄이 끊기면 바깥으로 날아간다고 하기 → 접선 방향으로 곧게 가요 // Thinking it flies outward when the string breaks → it goes along the tangent
o3 등속 원운동에서 속도의 방향은 계속 바뀌어요. // In uniform circular motion the velocity direction keeps changing.
o2 비탈이 가파를수록 수직 항력이 작아져요. // A steeper slope has a smaller normal force.
o1 동쪽으로 가는 배와 북쪽 물살의 속도는 벡터로 더해요. // A boat's velocity and a current add as vectors.
x3 속력이 일정하면 가속도는 0이에요. → 방향이 바뀌면 가속도가 있어요. // Constant speed means zero acceleration. → A changing direction means acceleration.
x3 속력을 2배로 하면 구심력도 2배예요. → v²에 비례해 4배예요. // Doubling speed doubles centripetal force. → It goes as v², so four times.
x4 원심력은 관성 기준틀에서 보이는 실제 힘이에요. → 회전하는 기준틀에서만 나타나는 겉보기 힘이에요. // Centrifugal force is real in an inertial frame. → It appears only in a rotating frame.
?3 롤러코스터 고리 꼭대기에서 떨어지지 않을 최소 속력은? // The minimum speed at the top of a roller-coaster loop of radius r is
> √(gr) | gr | √(2gr) | {g|r}
- 가장 느릴 때는 레일이 미는 힘이 0이고 중력만으로 원을 돌아요. mg = mv² ÷ r에서 m을 지우면 v² = gr이므로 v = √(gr)이에요. 이보다 느리면 떨어져요. // At the slowest speed the track pushes with zero force and gravity alone keeps you in the circle. In mg = mv² ÷ r the m cancels, so v² = gr and v = √(gr). Any slower and you fall.
?3 고속도로 커브를 안쪽으로 기울이는 까닭은? // Why are highway curves banked?
> 수직 항력의 일부가 구심력이 돼서 | 차를 가볍게 하려고 | 마찰을 없애려고 | 속력을 자동으로 올리려고 // Part of the normal force supplies centripetal force | To make cars lighter | To remove friction | To speed cars up
- 커브를 돌려면 안쪽으로 향하는 구심력이 있어야 해요. 길을 기울이면 길이 차를 떠받치는 힘(수직 항력)도 안쪽으로 기울어, 마찰이 적은 빙판에서도 덜 미끄러져요. // Turning needs a force toward the inside of the curve. On a banked road the supporting push on the car (normal force) also leans inward, so the car depends less on friction, even on ice.

@sph4u-c | 🎱 | 에너지와 운동량 // Energy and Momentum
# 일-에너지 정리 // Work–energy theorem
~draw plot up ; 늘어난 길이 x//extension x ; 힘 F//force F ; 아래 넓이 = 저장된 에너지 ½kx²//area = stored energy ½kx²
물체에 알짜힘이 일을 하면 그만큼 운동 에너지가 바뀌어요. 뒤에서 밀면 늘고, 마찰처럼 반대로 밀면 줄어요. 힘-거리 그래프에서는 아래의 넓이(힘 × 거리)가 일이에요. // When a net force does work on an object, its kinetic energy changes by that amount: pushing from behind adds, and pushing back, like friction, subtracts. On a force-distance graph the area underneath (force × distance) is the work.
= W = ΔE_k,   F = −kx,   E_e = ½kx²
* 훅 법칙: 용수철의 힘이 늘어난 길이에 비례한다는 법칙 // Hooke's law: spring force is proportional to stretch
* 탄성 위치 에너지: 늘어나거나 눌린 물체에 저장된 에너지 // elastic potential energy: energy stored in a stretched or squeezed object
# 단순 조화 운동 // Simple harmonic motion
~draw plot wave ; 시간//time ; 위치//position ; 가운데에서 가장 빠르고 끝에서 잠깐 멈춤//fastest in the middle, momentarily still at the ends
많이 벗어날수록 그만큼 더 세게 되돌리는 힘을 받으면 왔다 갔다 하는 운동이 돼요. 크게 당기면 갈 길이 길지만 힘도 세져 더 빨리 움직이므로, 용수철의 주기는 진폭과 관계없어요. // If the pull back grows in proportion to how far you are displaced, you get to-and-fro motion. Pull further and the trip is longer, but the force is stronger and the motion faster, so a spring's period does not depend on amplitude.
= T = 2π√(m/k)
* 단순 조화 운동: 되돌리는 힘이 변위에 비례하는 왕복 운동 // simple harmonic motion: oscillation with a restoring force proportional to displacement
# 운동량과 충격량 // Momentum and impulse
~vs 🧱 벽에 부딪힘: 짧은 시간, 큰 힘 ; 🎈 에어백: 긴 시간, 작은 힘, 충격량은 같음 // 🧱 Hitting a wall: short time, large force ; 🎈 Air bag: longer time, small force, same impulse
멈추는 데 필요한 운동량의 변화는 정해져 있고 그것이 힘 × 시간이에요. 시간을 길게 늘리면 힘이 작아져요. 에어백과 무릎 굽히기가 이 원리예요. // The change in momentum needed to stop is fixed, and it equals force × time. Stretch out the time and the force gets smaller. Air bags and bending your knees use this.
= p = mv,   FΔt = Δp
* 운동량: 질량과 속도의 곱 // momentum: mass times velocity
* 충격량: 힘과 시간의 곱, 운동량의 변화와 같음 // impulse: force times time, equal to the change in momentum
# 충돌 // Collisions
~vs 🎱 탄성 충돌: 운동량 보존, 운동 에너지도 보존 ; 🚗 비탄성 충돌: 운동량만 보존, 일부가 열과 소리로 ; 🧲 완전 비탄성: 붙어서 함께 감, 에너지 손실 최대 // 🎱 Elastic: momentum conserved, kinetic energy conserved ; 🚗 Inelastic: only momentum conserved, some goes to heat and sound ; 🧲 Perfectly inelastic: stick together, greatest loss
부딪히는 두 물체는 서로 같은 크기로 반대로, 같은 시간 동안 밀어요. 한쪽이 얻은 운동량만큼 다른 쪽이 잃으므로 전체는 그대로예요(바깥 힘이 없을 때). 2차원이면 방향마다 따로 따져요. // Two colliding objects push each other equally and oppositely for the same time. What one gains the other loses, so the total stays the same (with no outside force). In two dimensions, check each direction separately.
= m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′
* 탄성 충돌: 운동 에너지까지 보존되는 충돌 // elastic collision: one that also conserves kinetic energy
* 비탄성 충돌: 운동 에너지 일부가 다른 꼴로 바뀌는 충돌 // inelastic collision: one where some kinetic energy is converted
E 3 kg 수레가 4 m/s로 가서 정지한 1 kg 수레와 붙었어요. 나중 속도는? // A 3 kg cart at 4 m/s sticks to a 1 kg cart at rest. Find the final speed.
> 처음 운동량 3 × 4 = 12 kg·m/s // initial momentum: 3 × 4 = 12 kg·m/s
> 붙은 뒤 질량 4 kg // combined mass: 4 kg
> v = 12 ÷ 4 = 3 m/s
! 모든 충돌에서 운동 에너지가 보존된다고 하기 → 탄성 충돌만 그래요 // Assuming kinetic energy is always conserved → only in elastic collisions
! 튕긴 공의 Δp를 mv − mv = 0으로 계산하기 → 방향이 반대라 2mv예요 // Getting Δp = 0 for a ball that bounces back → direction reverses, so it is 2mv
o3 에어백은 힘이 작용하는 시간을 늘려요. // Air bags lengthen the collision time.
o4 완전 비탄성 충돌에서도 운동량은 보존돼요. // Momentum is conserved even when objects stick together.
o1 용수철을 2배로 늘리면 저장된 에너지는 4배예요. // Stretching a spring twice as far stores four times the energy.
x3 멈춰 있는 물체도 질량이 크면 운동량이 커요. → 속도가 0이면 운동량은 0이에요. // A heavy object at rest has large momentum. → With zero velocity it is zero.
x2 진폭을 크게 하면 용수철의 주기가 길어져요. → 주기는 진폭과 관계없어요. // Larger amplitude lengthens a spring's period. → It does not depend on amplitude.
x4 폭발하면 전체 운동량이 늘어나요. → 벡터 합은 그대로예요. // An explosion increases total momentum. → The vector total is unchanged.
?3 얼음 위에 선 사람이 공을 앞으로 던지면? // A skater at rest throws a ball forward. The skater
> 뒤로 밀려나요 | 가만히 있어요 | 앞으로 가요 | 위로 떠요 // moves backward | stays still | moves forward | rises
- 처음에는 사람도 공도 멈춰 있어 운동량의 합이 0이에요. 얼음은 마찰이 거의 없어 이 합이 지켜져요. 공이 앞으로 운동량을 얻으면 사람은 뒤로 같은 크기를 얻어야 해요. // At first both the person and the ball are still, so total momentum is 0. With almost no friction on ice, that total is kept. If the ball gains momentum forward, the person gains the same amount backward.
?3 같은 속도로 벽에 부딪힌 공이 붙는 경우와 튕기는 경우, 충격량은? // Two identical balls hit a wall; one sticks, one bounces back. Which has the larger impulse?
> 튕기는 쪽이 커요 | 붙는 쪽이 커요 | 같아요 | 둘 다 0이에요 // the one that bounces | the one that sticks | equal | both zero
- 충격량은 운동량의 변화예요. 들어온 운동량이 p일 때, 붙으면 p에서 0으로 p만큼 변해요. 튕기면 p에서 거의 −p가 되니 변화가 거의 2p예요. // Impulse is the change in momentum. If the ball arrives with momentum p, sticking takes it from p to 0, a change of p. Bouncing takes it from p to nearly −p, a change of almost 2p.

@sph4u-d | 🧲 | 중력장, 전기장, 자기장 // Gravitational, Electric, and Magnetic Fields
# 중력장 // Gravitational fields
~draw plot inv ; 거리 r//distance r ; 장의 세기//field strength ; 거리 2배 → 세기 ¼//twice as far → ¼ the strength
모든 질량은 서로 당겨요. 거리가 2배가 되면 끌어당김이 4배(2²) 넓이로 퍼지는 셈이라 힘은 {1|4}이 돼요. 이 중력이 위성을 안쪽으로 당겨 돌게 하는 구심력이에요. // All masses attract each other. At twice the distance the pull is in effect spread over 4 times (2²) the area, so the force is {1|4}. This gravity is the centripetal force that keeps satellites turning.
= F = {Gm₁m₂|r²},   g = {GM|r²},   v = √(GM/r)
* 만유인력 법칙: 질량의 곱에 비례하고 거리의 제곱에 반비례하는 끌림의 법칙 // law of universal gravitation: attraction proportional to the masses and inversely to distance squared
* 정지 궤도: 지구 자전과 똑같이 24시간에 한 바퀴 도는 궤도 // geostationary orbit: one that matches Earth's 24-hour rotation
# 전기장 // Electric fields
~draw field
전기장은 그곳에 +1 C를 놓았을 때 받을 힘이에요. 그래서 방향은 양전하가 받는 힘의 방향이고, 음전하는 반대로 받아요. 중력과 달리 전기력은 밀 수도, 당길 수도 있어요. // An electric field is the force that +1 C would feel at that spot. So it points the way a positive charge is pushed, and a negative charge is pushed the other way. Unlike gravity, electric force can push or pull.
= F = {kq₁q₂|r²},   E = {F|q} = {kq|r²}
* 전기장: 단위 양전하가 받는 힘으로 나타낸 공간의 성질 // electric field: force per unit positive charge at a point
* 쿨롱 법칙: 두 전하 사이의 힘을 나타내는 역제곱 법칙 // Coulomb's law: the inverse-square law for force between charges
# 평행판과 전위차 // Parallel plates
~rows 전기장: E = ΔV ÷ d, 어디나 같음 ; 전위차: 전하 1 C당 에너지 ; 밀리컨 실험: 기름방울로 전자의 전하를 잼 ; 전자볼트: 1 eV = 1.60 × 10⁻¹⁹ J // Field: E = ΔV ÷ d, uniform ; Potential difference: energy per coulomb ; Millikan's experiment: oil drops gave the electron's charge ; Electron volt: 1 eV = 1.60 × 10⁻¹⁹ J
두 판 사이의 전기장은 어디나 세기와 방향이 같아요. 그래서 옆으로 들어온 전하는 던진 공처럼, 앞으로는 일정하게 가면서 판 쪽으로만 가속되어 포물선을 그려요. // Between two plates the field has the same strength and direction everywhere. So a charge entering sideways acts like a thrown ball: steady forward, accelerating only toward a plate, tracing a parabola.
* 기본 전하: 전하의 가장 작은 단위 1.60 × 10⁻¹⁹ C // elementary charge: the smallest unit, 1.60 × 10⁻¹⁹ C
* 전위: 한 점에서 전하 1 C당 가진 위치 에너지 // electric potential: potential energy per coulomb at a point
# 자기력 // Magnetic force
~vs 🔄 움직이는 전하: F = qvB sin θ, 속도에 수직, 원운동 ; 🔌 전류가 흐르는 도선: F = BIL sin θ, 전동기의 원리 // 🔄 Moving charge: F = qvB sin θ, perpendicular to velocity, moves in a circle ; 🔌 Wire with current: F = BIL sin θ, how motors work
자기력은 늘 가는 방향과 직각으로 밀어요. 앞이나 뒤로는 밀지 않으므로 속력은 그대로이고 방향만 바뀌어, 전하가 원을 그려요. // A magnetic force always pushes at right angles to the motion. It never pushes forward or back, so speed stays the same and only direction changes: the charge moves in a circle.
= qvB = {mv²|r} → r = {mv|qB}
* 자기력: 자기장 속에서 움직이는 전하가 받는 힘 // magnetic force: the force on a moving charge in a magnetic field
* 테슬라: 자기장 세기의 단위 // tesla: the unit of magnetic field strength
E 전하 두 개의 거리를 3배로 늘리면 힘은? // Two charges are moved three times farther apart. What happens to the force?
> 힘은 1 ÷ r² 에 비례해요. // Force goes as 1 ÷ r².
> 3² = 9이므로 {1|9} 이 돼요. // 3² = 9, so it becomes {1|9}.
! r을 지표면에서 잰 높이로 쓰기 → 행성의 중심에서 재요 // Using height above the surface for r → measure from the planet's centre
! 전자가 전기장 방향으로 간다고 하기 → 음전하라 반대로 가요 // Sending electrons along the field → negative charges go the opposite way
o1 궤도의 우주비행사는 중력이 없는 게 아니라 계속 떨어지고 있어요. // Orbiting astronauts are in free fall, not without gravity.
o4 정지한 전하는 자기력을 받지 않아요. // A charge at rest feels no magnetic force.
o3 평행판 사이의 전기장은 거의 일정해요. // The field between parallel plates is nearly uniform.
x4 자기력은 전하의 속력을 높여요. → 방향만 바꿔요. // Magnetic force speeds up a charge. → It changes only direction.
x1 위성은 높이 있을수록 빨리 돌아요. → 높을수록 느려요. // Higher satellites move faster. → They move slower.
x2 중력은 밀기도 해요. → 중력은 당기기만 해요. // Gravity can also repel. → It only attracts.
?1 위성의 궤도 속력은 무엇과 관계없나요? // A satellite's orbital speed does not depend on
> 위성의 질량 | 행성의 질량 | 궤도 반지름 | 중력 상수 // the satellite's mass | the planet's mass | the orbital radius | the gravitational constant
- 중력이 구심력이 되어요: GMm ÷ r² = mv² ÷ r. 양쪽에 위성의 질량 m이 있어 지워지고 v = √(GM ÷ r)만 남아요. 무거우면 더 세게 당겨지지만 그만큼 휘게 하기도 어려워요. // Gravity supplies the centripetal force: GMm ÷ r² = mv² ÷ r. The satellite's mass m is on both sides and cancels, leaving v = √(GM ÷ r). A heavier one is pulled harder but is just as much harder to turn.
?4 지구 자기장이 우리를 지켜 주는 방법은? // How does Earth's magnetic field protect us?
> 태양풍의 전하를 띤 입자를 휘게 해서 | 태양에서 오는 자외선을 모두 흡수해서 | 떨어지는 운석을 끌어당겨 멈추어서 | 대기의 산소를 새로 만들어 내서 // It deflects charged particles in the solar wind | It absorbs all UV light from the Sun | It attracts and stops falling meteorites | It makes new oxygen for the atmosphere
- 자기장은 움직이는 전하를 옆으로 미는 힘을 줘요. 태양풍 입자는 전하를 띠어 지구를 비켜 가요. 일부는 자기장을 따라 극지방으로 들어와 오로라를 만들어요. // A magnetic field pushes moving charges sideways. Solar wind particles are charged, so most are steered around Earth. Some follow the field to the polar regions and make auroras.

@sph4u-e | 🌈 | 빛의 파동성 // The Wave Nature of Light
# 회절과 간섭 // Diffraction and interference
~draw slits
빛이 알갱이라면 두 틈 뒤에 밝은 줄이 두 개만 생겨야 해요. 그런데 밝고 어두운 줄이 여러 개 나왔어요. 두 틈에서 나온 파동이 겹쳐 커지거나 지워진 것이라, 빛이 파동임을 보여 줘요. 파장이 길거나 틈 사이가 좁을수록 무늬 간격이 넓어요. // If light were just particles, two slits would give only two bright lines. Instead many bright and dark lines appear, because waves from the slits overlap and add or cancel. That shows light is a wave. Longer wavelengths or closer slits spread the pattern.
= Δx = {Lλ|d},   d sin θ = mλ
* 회절: 파동이 틈이나 모서리를 지나 퍼지는 것 // diffraction: waves spreading as they pass an opening or edge
* 간섭 무늬: 파동이 겹쳐 생긴 밝고 어두운 줄 // interference pattern: bright and dark bands from overlapping waves
# 경로 차 // Path difference
~vs 🔆 밝은 무늬: 경로 차 0 λ 2λ, 마루끼리 만남 ; 🌑 어두운 무늬: 경로 차 ½λ 1½λ, 마루와 골이 만남 // 🔆 Bright fringe: path difference 0 λ 2λ, crests meet ; 🌑 Dark fringe: path difference ½λ 1½λ, crest meets trough
두 틈에서 스크린의 한 점까지 가는 길이가 조금 달라요. 그 차이가 파장의 정수배면 마루와 마루가 만나 밝고, 반 파장이 남으면 마루와 골이 만나 어두워요. // The two slits are at slightly different distances from a point on the screen. If the difference is a whole number of wavelengths, crest meets crest: bright. If half a wavelength is left over, crest meets trough: dark.
* 경로 차: 두 파동이 온 거리의 차이 // path difference: the difference in distance two waves travel
* 결맞음: 두 파원의 위상 관계가 일정한 것 // coherence: a constant phase relationship between sources
# 편광 // Polarization
~flow 💡 보통 빛: 모든 방향 > 🪟 첫 편광판 > ↕️ 한 방향으로만 떨림 > 🪟 90° 돌린 편광판 > ⚫ 빛이 막힘 // 💡 Ordinary light: all directions > 🪟 First polarizer > ↕️ One direction only > 🪟 Polarizer turned 90° > ⚫ Blocked
빛은 가는 방향과 수직으로 여러 방향으로 떨려요. 편광판은 그중 한 방향만 통과시켜요. 이렇게 고를 수 있다는 것이 빛이 횡파라는 증거예요. 선글라스는 이것으로 눈이나 물에서 반사된 눈부심을 줄여요. // Light vibrates in many directions, all at right angles to its path. A polarizer lets only one through. That this selection works proves light is a transverse wave. Sunglasses use it to cut glare from snow and water.
* 편광: 빛이 한 방향으로만 떨리게 되는 것 // polarization: restricting light to one direction of vibration
# 얇은 막과 응용 // Thin films and uses
~icons 🫧 비눗방울의 무지개색 ; 👓 렌즈의 반사 방지막 ; 💿 CD의 색 ; 🔬 X선으로 결정 보기 // 🫧 Colours in soap bubbles ; 👓 Anti-reflective coatings ; 💿 Colours on a CD ; 🔬 X-ray crystallography
비눗막에 온 빛은 일부가 앞면에서, 일부가 뒷면에서 반사돼요. 이 둘이 겹쳐 어떤 색은 밝아지고 어떤 색은 지워져요. 굴절률이 더 큰 물질에서 반사될 때는 파동이 뒤집혀 반 파장 어긋나는 것도 함께 세요. // Some light reflects from the front of a soap film and some from the back. They overlap, so some colours brighten and others cancel. Also count that a wave flips, shifting by half a wavelength, when it reflects off a material with a larger index.
* 박막 간섭: 얇은 층의 두 면에서 반사된 빛이 겹치는 현상 // thin-film interference: overlap of light reflected from the two surfaces of a thin layer
* 회절격자: 아주 많은 틈으로 빛을 색깔별로 나누는 판 // diffraction grating: a plate with many slits that separates light by colour
E 파장 600 nm, 슬릿 간격 0.20 mm, 스크린 거리 2.0 m일 때 무늬 간격은? // λ = 600 nm, slit spacing 0.20 mm, screen 2.0 m away. Find the fringe spacing.
> Δx = {Lλ|d} = {2.0 × 6.00 × 10^(-7)|2.0 × 10^(-4)}
> 6.0 × 10⁻³ m = 6.0 mm
! mm와 nm를 그대로 넣기 → 모두 m로 바꿔요 // Mixing mm and nm → convert everything to metres
! 단일 슬릿의 어두운 곳에 이중 슬릿의 밝은 식을 쓰기 → 단일 슬릿에서 a sin θ = mλ 는 어두운 곳이에요 // Using the bright rule for single slits → for one slit a sin θ = mλ marks dark fringes
o1 빨간빛의 무늬 간격은 파란빛보다 넓어요. // Red light gives wider fringes than blue.
o3 편광은 횡파에서만 일어나요. // Only transverse waves can be polarized.
o4 비눗방울의 색은 간섭으로 생겨요. // Soap bubble colours come from interference.
x1 슬릿 사이를 넓히면 무늬 간격도 넓어져요. → 더 좁아져요. // Wider slit spacing gives wider fringes. → It gives narrower ones.
x2 경로 차가 반 파장이면 밝아요. → 상쇄되어 어두워요. // Half a wavelength of path difference is bright. → It cancels and is dark.
x3 소리도 편광될 수 있어요. → 공기 중 소리는 종파라 편광되지 않아요. // Sound in air can be polarized. → It is longitudinal, so it cannot.
?1 문 뒤의 소리는 들리는데 모습은 안 보이는 까닭은? // You can hear someone around a corner but not see them. Why?
> 소리의 파장이 문 크기와 비슷해 잘 회절해서 | 소리의 파장이 문보다 훨씬 짧아 곧게 가서 | 빛은 파동이 아니라서 회절하지 못해서 | 소리는 횡파이고 빛은 종파라서 // Sound's wavelength is close to the doorway size, so it diffracts well | Sound's wavelength is far shorter than the door | Light is not a wave, so it cannot diffract | Sound is transverse and light is longitudinal
- 회절은 파동이 틈이나 모서리를 지나며 퍼지는 일로, 파장이 틈의 크기와 비슷할수록 잘 일어나요. 말소리의 파장은 1 m 안팎이라 문과 비슷하고, 가시광선은 1 mm의 천분의 일도 안 돼요. // Diffraction is a wave spreading out as it passes a gap or edge, and it is strongest when the wavelength is close to the gap size. Speech has wavelengths of about 1 m, like a doorway. Visible light is under a thousandth of a millimetre.
?3 편광 선글라스를 90° 돌리면 휴대폰 화면이 어두워지는 까닭은? // Why does a phone screen go dark when you rotate polarized sunglasses?
> 화면의 빛이 이미 편광되어 있어서 | 화면이 햇빛만 반사하고 있어서 | 안경이 빛의 색을 모두 바꾸어서 | 안경이 빛의 진동수를 낮추어서 // Screen light is already polarized | The screen only reflects sunlight | The glasses change every colour | The glasses lower the light's frequency
- 편광은 빛이 한 방향으로만 떨리는 것이에요. LCD 화면의 빛은 이미 편광되어 있어, 선글라스가 통과시키는 방향과 수직이 되면 거의 막혀 어두워져요. 이를 막는 층을 넣어 덜 어두워지는 휴대폰도 있어요. // Polarized light vibrates in only one direction. Light from an LCD screen is already polarized, so when it is at right angles to the direction your sunglasses let through, almost none passes. Some phones add a layer that keeps this from happening.

@sph4u-f | 🌀 | 현대 물리의 혁명 // Revolutions in Modern Physics
# 특수 상대성 이론 // Special relativity
~icons 🚄 어디서나 물리 법칙은 같음 ; 💡 빛의 속력은 누구에게나 c ; ⏱️ 움직이는 시계는 느리게 감 ; 📏 움직이는 자는 짧아짐 // 🚄 Physics is the same in all inertial frames ; 💡 Everyone measures light at c ; ⏱️ Moving clocks run slow ; 📏 Moving rulers shrink
누가 재어도 빛의 속력은 같아요. 속력은 거리 ÷ 시간이므로, 서로 움직이는 두 사람이 같은 값을 얻으려면 거리와 시간을 서로 다르게 재야 해요. 일상 속도에서는 차이가 너무 작아 느끼지 못해요. // Everyone measures the same speed of light. Speed is distance ÷ time, so for two people moving past each other to get the same value, they must measure different distances and times. At everyday speeds the difference is too small to notice.
= Δt = {Δt₀|√(1 − v²/c²)},   L = L₀√(1 − v²/c²)
* 시간 팽창: 빠르게 움직이는 시계가 느리게 가는 것으로 측정되는 현상 // time dilation: moving clocks being measured to run slow
* 길이 수축: 움직이는 물체가 운동 방향으로 짧게 측정되는 현상 // length contraction: moving objects measured shorter along their motion
# 질량-에너지 동등성 // Mass and energy
~flow ⚛️ 핵반응 > ⚖️ 질량이 조금 줄어듦 > ✖️ c² 을 곱함 > 💥 엄청난 에너지 // ⚛️ Nuclear reaction > ⚖️ A little mass is lost > ✖️ Multiply by c² > 💥 Huge energy
질량 1 g은 약 9 × 10¹³ J이에요. 태양은 1초에 약 400만 톤의 질량을 에너지로 바꿔요. // One gram equals about 9 × 10¹³ J. The Sun converts about 4 million tonnes each second.
= E = mc²
* 정지 에너지: 멈춘 물체가 질량 때문에 가진 에너지 // rest energy: energy an object has because of its mass
# 광전 효과 // The photoelectric effect
~draw plot thresh ; 빛의 진동수 f//frequency f ; 전자의 최대 E//max electron energy ; 문턱 진동수보다 낮으면 전자가 안 나와요//below the threshold no electrons leave
빛은 광자라는 덩어리로 와요. 전자 하나는 광자 하나를 받아요. 광자 하나의 에너지가 모자라면 아무리 많이 와도(밝아도) 전자가 나오지 못해요. 광자의 에너지는 진동수가 정해요. // Light arrives in packets called photons, and one electron takes one photon. If a single photon has too little energy, no number of them (no brightness) frees an electron. Frequency decides each photon's energy.
= E = hf = {hc|λ},   E_k = hf − W
* 광자: 빛 에너지의 가장 작은 덩어리 // photon: the smallest packet of light energy
* 일함수: 금속에서 전자를 떼는 데 필요한 최소 에너지 // work function: the minimum energy to free an electron from a metal
# 물질파와 불확정성 // Matter waves
~vs 🌊 파동처럼: 전자도 회절함, λ = h ÷ p ; 🎯 입자처럼: 빛도 광자로 충돌함, 콤프턴 효과 // 🌊 Like waves: electrons diffract, λ = h ÷ p ; 🎯 Like particles: photons collide, Compton effect
파동은 퍼져 있어요. 위치를 좁게 정하려면 여러 파장을 섞어야 하는데, 파장이 운동량을 정하므로 그만큼 운동량이 흐릿해져요. 그래서 둘을 함께 정확히 알 수 없어요(하이젠베르크). // Waves are spread out. To pin a position down you must mix many wavelengths, and since wavelength sets momentum, the momentum becomes blurred. So both cannot be known exactly at once (Heisenberg).
= λ = {h|mv}
* 드브로이 파장: 움직이는 입자가 갖는 파장 // de Broglie wavelength: the wavelength of a moving particle
* 불확정성 원리: 위치와 운동량을 동시에 정확히 알 수 없다는 원리 // uncertainty principle: position and momentum cannot both be known exactly
* 파동-입자 이중성: 빛과 물질이 두 성질을 모두 보이는 것 // wave–particle duality: light and matter showing both behaviours
E 우주선이 0.80c로 날 때 우주선 시계로 3.0년이면 지구에서는? // A ship travels at 0.80c. Its clock shows 3.0 years. How much time passes on Earth?
> v = 0.80c이면 {v²|c²} = 0.80² = 0.64예요: √(1 − 0.64) = √(0.36) = 0.60 // With v = 0.80c, {v²|c²} = 0.80² = 0.64: √(1 − 0.64) = √(0.36) = 0.60
> Δt = 3.0 ÷ 0.60 = 5.0년 // Δt = 3.0 ÷ 0.60 = 5.0 years
! 밝은 빛이면 전자의 에너지가 커진다고 하기 → 밝기는 전자의 수를, 진동수가 에너지를 정해요 // Thinking brighter light gives faster electrons → brightness sets the number, frequency the energy
! 우주선 안에서 시간이 느리게 느껴진다고 하기 → 자기 시계는 언제나 정상이에요 // Thinking the crew feels slow time → your own clock always seems normal
o3 자외선 광자는 적외선 광자보다 에너지가 커요. // A UV photon has more energy than an infrared one.
o1 빛의 속력은 광원이 움직여도 c예요. // Light travels at c even if its source moves.
o4 전자 현미경은 전자의 파동성을 이용해요. // Electron microscopes use the wave nature of electrons.
x1 질량이 있는 물체도 빛보다 빨리 갈 수 있어요. → 빛의 속력에 도달하려면 무한한 에너지가 필요해요. // Massive objects can exceed light speed. → Reaching c would need infinite energy.
x3 빛을 더 밝게 하면 언제나 전자가 나와요. → 문턱 진동수보다 높아야 해요. // Bright enough light always ejects electrons. → Frequency must exceed the threshold.
x4 야구공은 파장이 없어요. → 너무 짧아 관찰할 수 없을 뿐이에요. // A baseball has no wavelength. → It is just too small to detect.
?1 대기 위에서 생긴 뮤온이 수명이 짧은데도 땅에 닿는 까닭은? // Why do short-lived muons made high in the atmosphere reach the ground?
> 매우 빨라 시간 팽창이 일어나서 | 뮤온은 안 없어져서 | 중력이 밀어서 | 빛보다 빨라서 // They move so fast that time dilation occurs | Muons never decay | Gravity pushes them | They exceed light speed
- 움직이는 것의 시간은 우리가 보기에 느리게 흘러요. 뮤온은 빛에 가까운 빠르기라 우리가 볼 때 훨씬 오래 살아 땅까지 와요. 뮤온 쪽에서는 수명은 그대로이고 대기가 얇아 보여요. // We see time run slow for moving things. Muons travel at nearly the speed of light, so by our clocks they live much longer and reach the ground. From the muon's view its lifetime is normal, but the atmosphere is thinner.
?3 일함수 2.3 eV인 금속에 3.0 eV 광자를 비추면 전자의 최대 운동 에너지는? // 3.0 eV photons hit a metal with work function 2.3 eV. Maximum electron kinetic energy is
> 0.7 eV | 5.3 eV | 2.3 eV | 3.0 eV
- 일함수는 전자를 금속에서 떼어 내는 데 드는 최소 에너지예요. 광자가 준 3.0 eV에서 2.3 eV를 쓰고 남은 3.0 − 2.3 = 0.7 eV가 전자의 운동 에너지예요. // The work function is the least energy needed to free an electron from the metal. The photon gives 3.0 eV, 2.3 eV is spent getting out, and 3.0 − 2.3 = 0.7 eV is left as kinetic energy.

@ses4u-b | 🔭 | 천문학: 우주의 과학 // Astronomy: Science of the Universe
# 우주의 시작 // The Big Bang
~rows 적색 이동: 먼 은하일수록 빨리 멀어짐 ; 우주 배경 복사: 온 하늘에서 오는 2.7 K 마이크로파 ; 원소 비율: 수소 약 75%, 헬륨 약 25% ; 은하의 변화: 멀리 볼수록 옛 모습 // Redshift: farther galaxies recede faster ; Cosmic background: 2.7 K microwaves from the whole sky ; Element ratio: about 75% hydrogen, 25% helium ; Galaxy evolution: looking far is looking back
은하들이 지금 멀어지고 있으니, 시간을 거꾸로 돌리면 점점 가까워져요. 약 138억 년 전에는 모두 뜨겁고 빽빽했고, 그때부터 공간이 팽창했어요. // Galaxies are moving apart now, so run time backwards and they get closer. About 13.8 billion years ago everything was hot and dense, and space has been expanding since.
= v = H₀d
* 적색 이동: 멀어지는 천체의 빛이 긴 파장 쪽으로 늘어나는 것 // redshift: light from receding objects stretched to longer wavelengths
* 우주 배경 복사: 초기 우주가 남긴 마이크로파 // cosmic microwave background: microwaves left from the early universe
# 별의 분류 // Classifying stars
~flow 🔵 O > 🔷 B > ⚪ A > 🤍 F > 🟡 G 태양 > 🟠 K > 🔴 M // 🔵 O > 🔷 B > ⚪ A > 🤍 F > 🟡 G Sun > 🟠 K > 🔴 M
쇠를 달구면 붉은색, 노란색, 흰색 순으로 빛나요. 뜨거울수록 색이 바뀌는 거예요. 별은 쇠가 녹는 온도보다 훨씬 뜨거울 수 있어 푸른빛까지 나요. 그래서 파란 별이 빨간 별보다 뜨거워요. O형이 가장 뜨겁고 M형이 가장 차요. H-R도는 별을 표면 온도(가로)와 광도(세로)로 늘어놓은 그림이에요. // Heated iron glows red, then yellow, then white: colour changes with temperature. Stars can be far hotter than melting iron, so some even shine blue. That is why blue stars are hotter than red ones. Type O is hottest and M coolest. An H-R diagram plots stars by surface temperature (across) and luminosity (up).
* H-R도: 별의 광도와 표면 온도를 나타낸 그림 // H–R diagram: a plot of stars' luminosity against surface temperature
* 광도: 별이 1초 동안 내는 전체 에너지 // luminosity: total energy a star gives off each second
* 주계열성: 중심에서 수소를 태우며 안정된 별 // main-sequence star: a stable star fusing hydrogen in its core
# 별의 죽음 // Fates of stars
~rows 태양 같은 별: 적색 거성 → 백색 왜성 ; 무거운 별: 초신성 → 중성자별 ; 아주 무거운 별: 초신성 → 블랙홀 ; 우주 먼지: 새 별과 행성의 재료 // Sun-like: red giant → white dwarf ; Massive: supernova → neutron star ; Very massive: supernova → black hole ; Leftover dust: material for new stars and planets
우리 몸의 탄소와 철은 옛날 별 속에서 만들어졌어요. // The carbon and iron in your body were made in ancient stars.
* 초신성: 무거운 별이 마지막에 일으키는 거대한 폭발 // supernova: the huge explosion ending a massive star
* 블랙홀: 중력이 너무 강해 빛도 나오지 못하는 천체 // black hole: an object whose gravity traps even light
# 거리 재기 // Measuring distance
~rows 레이더: 태양계 안 ; 연주 시차: 가까운 별 ; 세페이드 변광성: 가까운 은하 ; Ia형 초신성: 아주 먼 은하 // Radar: within the solar system ; Parallax: nearby stars ; Cepheid variables: nearby galaxies ; Type Ia supernovae: very distant galaxies
가까운 방법으로 먼 방법의 눈금을 맞춰 가요. 이것을 우주 거리 사다리라고 해요. // Each method calibrates the next: the cosmic distance ladder.
= d(pc) = {1|p(″)}
* 연주 시차: 지구가 공전하며 가까운 별이 움직여 보이는 각 // parallax: apparent shift of a nearby star as Earth orbits
* 파섹: 연주 시차가 1초각인 거리, 약 3.26광년 // parsec: distance with a parallax of one arcsecond, about 3.26 light-years
E 연주 시차가 0.10″인 별의 거리는? // A star's parallax is 0.10″. How far is it?
> 시차가 작을수록 멀어요. 식에 그대로 넣어요: d = 1 ÷ 0.10 = 10 pc // A smaller parallax means further away. Put it in the formula: d = 1 ÷ 0.10 = 10 pc
> 10 × 3.26 = 32.6광년 // 10 × 3.26 = 32.6 light-years
! 대폭발을 빈 공간 속 폭발로 상상하기 → 공간 자체가 팽창한 거예요 // Picturing an explosion into empty space → space itself expanded
! 빨간 별이 가장 뜨겁다고 하기 → 파란 별이 더 뜨거워요 // Thinking red stars are hottest → blue stars are hotter
o1 우주 배경 복사는 대폭발의 증거예요. // The cosmic background supports the Big Bang.
o4 시차가 클수록 가까운 별이에요. // A larger parallax means a closer star.
o2 태양은 주계열성이에요. // The Sun is a main-sequence star.
x3 태양은 나중에 블랙홀이 돼요. → 질량이 작아 백색 왜성이 돼요. // The Sun will become a black hole. → It will become a white dwarf.
x2 겉보기에 밝은 별은 언제나 광도가 커요. → 가까워서 밝아 보일 수도 있어요. // Bright-looking stars always have high luminosity. → They may just be close.
x1 우주의 팽창은 느려지다 멈췄어요. → 관측에 따르면 팽창이 빨라지고 있어요. // Expansion has stopped. → Observations show it is accelerating.
?2 H-R도 오른쪽 위에 있는 별은? // A star at the upper right of the H–R diagram is
> 차지만 아주 큰 적색 거성 | 뜨겁고 작은 백색 왜성 | 태양 | 블랙홀 // a cool but huge red giant | a hot small white dwarf | the Sun | a black hole
- H-R도는 오른쪽일수록 차고 위쪽일수록 밝아요. 차면 1 m²에서 나오는 빛이 적은데도 전체가 밝으니, 겉넓이가 아주 큰 별이에요. 차서 붉고 크니 적색 거성이에요. // On an H-R diagram, right means cooler and up means brighter. A cool star gives little light per square metre, so to be bright overall it must have a huge surface. Cool and red, and very large: a red giant.
?1 은하의 회전이 너무 빠른 것을 설명하려고 제안된 것은? // What was proposed to explain galaxies rotating too fast?
> 암흑 물질 | 오존 | 태양풍 | 소행성 // dark matter | ozone | solar wind | asteroids
- 은하의 바깥쪽 별이 아주 빨리 도는데, 보이는 별과 가스의 중력만으로는 붙잡아 둘 수 없어요. 빛을 내지 않으면서 중력을 주는 물질이 더 있다고 본 것이 암흑 물질이에요. // Stars at the edge of a galaxy orbit so fast that the gravity of its visible stars and gas could not hold them. Dark matter is the idea that extra matter is there, giving gravity but no light.
?3 철이 별의 중심에서 핵융합의 끝인 까닭은? // Why does fusion in a star's core stop at iron?
> 철을 융합하면 에너지를 흡수해서 | 철이 너무 차가워서 | 철이 기체라서 | 철이 없어서 // Fusing iron absorbs energy | Iron is too cold | Iron is a gas | There is no iron
- 가벼운 원소는 융합하며 에너지를 내놓아 별이 무너지지 않게 버텨 줘요. 철은 핵이 가장 안정한 편이라 융합하면 오히려 에너지를 써요. 버팀이 사라진 중심이 무너지고 초신성이 돼요. // Fusing light elements releases energy that holds the star up. Iron nuclei are among the most stable, so fusing them uses energy instead. The support is gone, the core collapses, and a supernova follows.

@ses4u-c | 🪐 | 행성 과학 // Planetary Science
# 태양계의 탄생 // Birth of the solar system
~flow ☁️ 가스와 먼지구름 > 🌀 중력으로 수축하며 회전 > 💿 납작한 원반 > 🪨 미행성이 뭉침 > 🪐 행성 // ☁️ Gas and dust cloud > 🌀 Gravity contracts and spins it > 💿 Flat disk > 🪨 Planetesimals clump > 🪐 Planets
약 46억 년 전 일이에요. 태양 가까이는 뜨거워 암석과 금속만, 먼 곳은 얼음과 가스가 모였어요. // About 4.6 billion years ago. Near the Sun only rock and metal could condense; farther out ice and gas gathered.
* 성운설: 회전하는 가스와 먼지구름에서 태양계가 생겼다는 이론 // nebular theory: the solar system formed from a rotating cloud
* 미행성: 뭉쳐서 행성이 된 작은 덩어리 // planetesimal: a small body that built up into planets
# 케플러 법칙 // Kepler's laws
~rows 1법칙: 궤도는 타원, 태양은 한 초점 ; 2법칙: 태양에 가까울 때 더 빠름 ; 3법칙: T² = a³ (년, AU) // First: orbits are ellipses with the Sun at one focus ; Second: planets move faster when nearer the Sun ; Third: T² = a³ (years, AU)
태양에서 멀수록 중력이 약해요. 천천히 돌아야 궤도에 머물 수 있고 갈 길도 더 길어서, 먼 행성은 주기가 훨씬 길어요. // Gravity is weaker further from the Sun. A distant planet orbits more slowly and has a longer path, so its period is much longer.
= T² = a³
* 궤도 이심률: 궤도가 원에서 얼마나 찌그러졌는지 나타내는 수 // eccentricity: how far an orbit is from a circle
* 근일점: 궤도에서 태양에 가장 가까운 곳 // perihelion: the orbital point closest to the Sun
# 천체와 충돌 // Small bodies and impacts
~rows ☄️ 혜성: 얼음과 먼지, 태양 가까이서 꼬리 ; 🪨 소행성: 암석, 주로 화성과 목성 사이 ; 🌠 유성: 대기에서 타며 빛나는 것 ; 🕳️ 운석: 땅까지 떨어진 것 // ☄️ Comet: ice and dust, grows a tail near the Sun ; 🪨 Asteroid: rock, mostly between Mars and Jupiter ; 🌠 Meteor: glowing as it burns in air ; 🕳️ Meteorite: a piece that lands
온타리오 서드베리 분지는 약 18억 5천만 년 전 거대한 충돌로 생겼고 니켈 광산이 되었어요. // The Sudbury Basin formed in a giant impact about 1.85 billion years ago and is now a nickel mining area.
* 운석: 땅에 떨어진 우주 암석 // meteorite: space rock that reaches the ground
# 생명이 살 수 있는 곳 // Habitability
~icons 💧 액체 상태의 물 ; 🌡️ 알맞은 온도 ; 🛡️ 대기와 자기장 ; ⚡ 에너지원 // 💧 Liquid water ; 🌡️ Suitable temperature ; 🛡️ Atmosphere and magnetic field ; ⚡ Energy source
금성은 온실 효과가 폭주했고 화성은 대기를 거의 잃었어요. // Venus had a runaway greenhouse effect; Mars lost most of its air.
* 생명 가능 지대: 액체 상태의 물이 있을 수 있는 별 둘레의 구역 // habitable zone: the region around a star where liquid water can exist
* 외계 행성: 태양이 아닌 다른 별을 도는 행성 // exoplanet: a planet orbiting another star
E 태양에서 4 AU 떨어진 소행성의 공전 주기는? // An asteroid orbits at 4 AU. What is its period?
> T² = a³ = 4³ = 64
> T = √(64) = 8년 // T = √(64) = 8 years
! 행성이 늘 같은 속력으로 돈다고 하기 → 가까울 때 빠르고 멀 때 느려요 // Assuming constant orbital speed → faster when near, slower when far
! 수성이 가장 뜨겁다고 하기 → 두꺼운 CO₂ 대기 때문에 금성이 가장 뜨거워요 // Thinking Mercury is hottest → Venus is, because of its thick CO₂
o1 행성들은 거의 같은 평면에서 같은 방향으로 돌아요. // The planets orbit in nearly one plane and one direction.
o3 혜성의 이온 꼬리는 태양 반대쪽을 향해요. // A comet's ion tail points away from the Sun.
o4 화성에는 물이 흐른 흔적이 있어요. // Mars shows signs of past flowing water.
x2 멀리 있는 행성일수록 공전 주기가 짧아요. → 길어요. // Farther planets have shorter periods. → Longer.
x4 생명 가능 지대에 있으면 반드시 생명이 있어요. → 물이 액체일 수 있다는 뜻일 뿐이에요. // A planet in the habitable zone must have life. → It only means liquid water is possible.
x1 목성형 행성은 태양 가까이에서 생겼어요. → 얼음이 얼 수 있는 먼 곳에서 생겼어요. // The giant planets formed close to the Sun. → They formed farther out, where ice could freeze.
?4 별빛이 주기적으로 조금씩 어두워지면 무엇을 짐작할 수 있나요? // A star dims slightly at regular intervals. What does this suggest?
> 행성이 별 앞을 지나가요 | 별이 폭발해요 | 달이 가려요 | 망원경이 고장 났어요 // A planet passes in front of it | The star is exploding | Our Moon blocks it | A broken telescope
- 행성이 별 앞을 지나는 동안 별빛을 조금 가려요. 행성은 같은 시간마다 한 바퀴를 도니 어두워지는 일도 주기적이에요. 그 간격이 공전 주기예요. // While a planet passes in front of its star it blocks a little light. It orbits in a fixed time, so the dimming repeats regularly, and the interval is the planet's year.
?3 달에는 충돌구가 많은데 지구에는 적은 까닭은? // Why does the Moon have many craters but Earth few?
> 지구에서는 침식과 판 운동이 흔적을 지워서 | 지구의 중력이 약해 운석이 피해 가서 | 지구에는 운석이 한 번도 떨어지지 않아서 | 달의 두꺼운 공기가 운석을 끌어당겨서 // Erosion and plate tectonics erase them on Earth | Earth's weak gravity lets meteorites miss | No meteorite has ever hit Earth | The Moon's thick air attracts meteorites
- 지구도 달만큼 부딪혔지만, 비와 바람이 깎고 판이 움직이며 옛 땅을 바꿔 흔적이 사라졌어요. 달에는 공기도 물도 판 운동도 없어 수십억 년 전 충돌구가 그대로 남아요. // Earth was hit too, but rain and wind wear craters away and moving plates recycle old ground. The Moon has no air, flowing water or plate motion, so craters billions of years old remain.
?1 태양 가까운 행성이 암석으로 된 까닭은? // Why are the inner planets rocky?
> 뜨거워서 얼음과 가스가 뭉치지 못해서 | 추워서 | 태양이 밀어내지 않아서 | 나중에 생겨서 // It was too hot for ice and gas to condense | It was cold | The Sun did not push | They formed last
- 태양 가까이는 뜨거워서 물 같은 물질이 얼지 못하고 기체로 남았어요. 높은 온도에서도 고체인 암석과 금속만 뭉쳐 작고 단단한 행성이 되었어요. // Close to the Sun it was too hot for substances like water to freeze, so they stayed gases. Only rock and metal, solid even at high temperatures, clumped together into small, dense planets.

@ses4u-d | 🦕 | 지구 역사의 기록 // Recording Earth's Geological History
# 상대 연대 // Relative dating
~layers 위층: 가장 젊음 ; 가운데층 ; 아래층: 가장 오래됨 // Top layer: youngest ; Middle layer ; Bottom layer: oldest
책을 차곡차곡 쌓으면 아래 책을 먼저 놓은 거예요. 지층도 뒤집히지 않았다면 아래가 더 오래됐어요. 케이크를 자르려면 케이크가 먼저 있어야 하듯, 뚫고 들어간 암석은 뚫린 것보다 젊어요. // In a stack of books the bottom one went down first. Rock layers that have not been overturned are also oldest at the bottom. A cake must exist before it can be cut, so rock that cuts through is younger than what it cuts.
* 누중의 법칙: 아래 지층이 위보다 오래되었다는 원리 // law of superposition: lower layers are older than those above
* 관입의 법칙: 뚫고 들어간 암석이 뚫린 암석보다 젊다는 원리 // cross-cutting relationships: an intrusion is younger than what it cuts
* 부정합: 침식 등으로 시간의 기록이 빠진 경계면 // unconformity: a surface where part of the rock record is missing
# 절대 연대 // Absolute dating
~draw plot decay ; 반감기 수//half-lives ; 모원소//parent atoms ; 100% → 50% → 25% → 12.5%
방사성 원소는 정해진 반감기마다 절반씩 다른 원소로 바뀌어요. 남은 비율을 재면 몇 번 절반이 됐는지, 곧 나이를 알 수 있어요. 탄소-14는 약 5만 년까지, 우라늄-238은 수십억 년까지 재요. // A radioactive element turns half of itself into another element every half-life. Measuring what is left tells how many halvings have passed, and so the age. Carbon-14 works to about 50 000 years, uranium-238 for billions.
* 모원소: 붕괴하기 전의 방사성 원소 // parent isotope: the radioactive form before decay
* 자원소: 붕괴한 뒤 생긴 원소 // daughter isotope: the form produced by decay
# 지질 시대 // Geological time
~flow 🌋 선캄브리아 시대 > 🐚 고생대 > 🦖 중생대 > 🐘 신생대 // 🌋 Precambrian > 🐚 Paleozoic > 🦖 Mesozoic > 🐘 Cenozoic
지구의 나이 46억 년을 하루로 줄이면 사람은 마지막 몇 초에 나타나요. 캐나다 순상지는 40억 년 된 암석도 있어요. // Squeeze 4.6 billion years into one day and humans appear in the last seconds. The Canadian Shield has rocks 4 billion years old.
* 표준 화석: 짧은 기간 넓게 살아 지층의 시대를 알려 주는 화석 // index fossil: one that lived briefly but widely, so it dates rock
* 대멸종: 짧은 기간에 많은 종이 한꺼번에 사라진 사건 // mass extinction: many species disappearing in a short time
# 과거의 환경 // Reading past environments
~rows 석회암: 따뜻하고 얕은 바다 ; 석탄: 습지 숲 ; 사암의 사층리: 사막이나 강 ; 암염: 마른 바다 ; 빙퇴석: 빙하 // Limestone: warm shallow sea ; Coal: swampy forest ; Cross-bedded sandstone: desert or river ; Rock salt: evaporated sea ; Till: glacier
지금 해변의 모래에 물결 자국이 생기는 것을 보면, 암석 속의 같은 자국도 옛날 얕은 물에서 생겼다고 알 수 있어요. 이렇게 현재로 과거를 읽어요. 오타와의 석회암에는 바다 화석이 있어요. // We see ripples form in beach sand today, so the same marks in rock tell of shallow water long ago. The present is how we read the past. Ottawa's limestone holds sea fossils.
* 동일 과정설: 지금 일어나는 과정이 과거에도 일어났다는 생각 // uniformitarianism: the processes at work today also worked in the past
E 모원소가 25% 남았고 반감기가 5730년이면 나이는? // 25% of the parent remains and the half-life is 5730 years. How old is it?
> 100 → 50 → 25: 반감기 2번 // 100 → 50 → 25: two half-lives
> 2 × 5730 = 11 460년 // 2 × 5730 = 11 460 years
! 공룡 뼈를 탄소-14로 재기 → 너무 오래돼 남아 있지 않아요. 둘레의 화산재를 우라늄 등으로 재요 // Dating dinosaurs with carbon-14 → none is left; date nearby ash with uranium
! 부정합을 단층과 같게 보기 → 부정합은 시간이 빠진 면, 단층은 어긋난 면이에요 // Treating unconformities as faults → one is missing time, the other is movement
o1 화성암이 지층을 뚫었다면 그 화성암이 더 젊어요. // An igneous intrusion is younger than the layers it cuts.
o3 공룡은 중생대 말에 멸종했어요. // Non-bird dinosaurs died out at the end of the Mesozoic.
o4 오타와 지역은 한때 바다였어요. // The Ottawa area was once under a sea.
x2 시간이 지나면 반감기가 짧아져요. → 반감기는 늘 일정해요. // Half-life gets shorter over time. → It is constant.
x3 좋은 표준 화석은 오랜 시간 좁은 곳에 살았어요. → 짧은 시간 넓은 곳에 살았어요. // Good index fossils lived long in a small area. → They lived briefly over a wide area.
x1 지층은 처음부터 기울어져 쌓여요. → 수평으로 쌓인 뒤 힘을 받아 기울어요. // Layers are laid down tilted. → They form flat and tilt later.
?3 백악기 말 지층에서 이리듐이 많이 나오는 것은 무엇의 증거인가요? // What does the iridium layer at the end of the Cretaceous suggest?
> 거대한 소행성 충돌 | 긴 빙하기 | 바다의 증발 | 사람의 활동 // a giant asteroid impact | a long ice age | an evaporated ocean | human activity
- 이리듐은 지구가 녹아 있을 때 대부분 가운데로 가라앉아 지표에는 드물고, 소행성에는 많아요. 세계 곳곳의 같은 층에서 많이 나오니, 소행성이 부딪쳐 먼지가 온 지구에 퍼졌다고 봐요. // Most of Earth's iridium sank to the core when the planet was molten, so it is rare at the surface but common in asteroids. Finding a lot in the same layer worldwide suggests an impact spread dust over the globe.
?1 단층이 A, B층은 자르고 C층은 자르지 않았어요. 가장 젊은 것은? (C가 맨 위) // A fault cuts layers A and B but not C on top. Which is youngest?
> C층 | 단층 | A층 | B층 // layer C | the fault | layer A | layer B
- 잘린 것은 자른 것보다 먼저 있어야 해요. 단층이 A, B를 잘랐으니 둘은 단층보다 오래되었고, C는 잘리지 않았으니 단층이 생긴 뒤에 쌓였어요. // Something must exist before it can be cut. The fault cuts A and B, so both are older than the fault. C is not cut, so it was laid down afterwards.
?4 산꼭대기 석회암에서 조개 화석이 나왔어요. 가장 알맞은 설명은? // Seashell fossils are found in mountaintop limestone. The best explanation is that
> 바다 밑에서 쌓인 암석이 솟아올랐어요 | 새가 조개를 옮겼어요 | 바다가 산을 덮고 있어요 | 조개가 산에 살았어요 // sea-floor rock was uplifted | birds carried shells | the sea covers the peak now | clams lived on land
- 조개는 바다에 살고 석회암도 주로 바다 밑에서 쌓여요. 그 암석이 산꼭대기에 있으니, 판끼리 부딪치며 해저를 밀어 올린 거예요. 바닷물이 산꼭대기까지 찼던 것이 아니에요. // Clams live in the sea, and limestone forms mostly on the sea floor. For that rock to be on a peak, colliding plates must have pushed the sea floor up. The sea was never as high as the mountain.

@ses4u-e | 🪨 | 지구의 물질 // Earth Materials
# 광물 // Minerals
~rows 굳기: 모스 굳기계 1~10으로 비교 ; 조흔색: 가루로 만들었을 때의 색 ; 쪼개짐: 평평하게 갈라지는 성질 ; 광택: 금속광택, 유리광택 등 ; 산 반응: 방해석은 거품이 남 // Hardness: compare on Mohs scale 1–10 ; Streak: colour of the powder ; Cleavage: breaks along flat planes ; Lustre: metallic, glassy and so on ; Acid test: calcite fizzes
아주 적은 불순물만 섞여도 색이 바뀌어요. 석영은 투명한 것, 보라색, 분홍색이 모두 있어요. 그래서 색은 가장 믿기 어렵고, 굳기나 조흔색(가루의 색)을 함께 봐요. // A trace of impurity can change the colour. Quartz comes clear, purple and pink. So colour is the least reliable property; check hardness and streak (the colour of its powder) as well.
* 광물: 자연에서 생긴 일정한 성분과 결정 구조의 무기물 고체 // mineral: a natural inorganic solid with definite composition and crystal structure
* 쪼개짐: 광물이 평평한 면을 따라 갈라지는 성질 // cleavage: breaking along flat planes of weakness
# 세 가지 암석 // Three rock types
~vs 🌋 화성암: 마그마가 식음, 화강암, 현무암 ; 🏖️ 퇴적암: 쌓이고 굳음, 사암, 석회암 ; 🔥 변성암: 열과 압력, 대리암, 편마암 // 🌋 Igneous: cooled magma, granite, basalt ; 🏖️ Sedimentary: deposited and cemented, sandstone, limestone ; 🔥 Metamorphic: heat and pressure, marble, gneiss
마그마가 식을 때 원자들이 줄을 맞춰 결정을 만들어요. 땅속에서 천천히 식으면 시간이 넉넉해 결정이 크고(화강암), 밖에서 빨리 식으면 자랄 틈이 없어 작아요(현무암). // As magma cools, atoms line up into crystals. Deep underground it cools slowly, so there is time for big crystals (granite). At the surface it cools fast and crystals stay tiny (basalt).
* 화성암: 녹은 암석이 식어 굳은 암석 // igneous rock: formed when molten rock cools
* 퇴적암: 조각이나 생물 유해가 쌓여 굳은 암석 // sedimentary rock: formed from compacted and cemented fragments or remains
* 변성암: 녹지 않은 채 열과 압력으로 변한 암석 // metamorphic rock: changed by heat and pressure without melting
# 암석의 순환 // The rock cycle
~cycle 🌋 마그마가 식음 > 🪨 화성암 > 🌧️ 풍화와 퇴적 > 🏖️ 퇴적암 > 🔥 변성암 // 🌋 Magma cools > 🪨 Igneous > 🌧️ Weathering, deposition > 🏖️ Sedimentary > 🔥 Metamorphic
순서는 하나로 정해져 있지 않아요. 어떤 암석이든 녹거나 풍화되거나 변성될 수 있어요. // There is no single order: any rock can melt, weather or metamorphose.
* 풍화: 암석이 제자리에서 부서지거나 녹는 것 // weathering: rock breaking down in place
# 자원 // Resources
~rows 니켈: 서드베리, 스테인리스강 ; 금: 티민스, 전자 부품 ; 다이아몬드: 노스웨스트 준주 ; 오일샌드: 앨버타 ; 자갈과 모래: 온타리오 남부, 건설 // Nickel: Sudbury, stainless steel ; Gold: Timmins, electronics ; Diamonds: Northwest Territories ; Oil sands: Alberta ; Gravel and sand: southern Ontario, construction
채굴할 때는 원주민의 권리, 물과 땅의 복원까지 함께 계획해야 해요. // Mining plans must include Indigenous rights and restoring land and water.
* 광석: 이익이 날 만큼 유용한 광물이 든 암석 // ore: rock with enough useful mineral to mine at a profit
* 다공성: 암석 속 빈틈이 차지하는 비율 // porosity: the fraction of a rock that is open space
E 결정이 크고 밝은색인 화성암이에요. 어떻게 생겼을까요? // An igneous rock is light-coloured with large crystals. How did it form?
> 결정이 크니 천천히 식었어요. // Large crystals mean slow cooling.
> 그러니 땅속 깊은 곳에서 굳은 심성암이에요. // So it cooled deep underground (intrusive).
> 밝은색은 규산이 많다는 뜻, 화강암이에요. // Light colour means silica-rich: granite.
! 광물과 암석을 같게 쓰기 → 암석은 광물이 모인 것이에요 // Using mineral and rock as synonyms → rocks are mixtures of minerals
! 변성암이 녹았다가 굳은 것이라고 하기 → 녹으면 화성암이 돼요 // Saying metamorphic rock melted → melting would make it igneous
o2 대리암은 석회암이 변성된 것이에요. // Marble is metamorphosed limestone.
o1 다이아몬드의 모스 굳기는 10이에요. // Diamond is 10 on the Mohs scale.
o2 화석은 주로 퇴적암에서 나와요. // Fossils are found mostly in sedimentary rock.
x2 현무암은 땅속에서 천천히 식어 결정이 커요. → 지표에서 빨리 식어 결정이 작아요. // Basalt cools slowly and has large crystals. → It cools fast at the surface with tiny crystals.
x1 색은 광물을 구별하는 가장 믿을 만한 성질이에요. → 불순물로 바뀌어 믿기 어려워요. // Colour is the most reliable property. → Impurities change it.
x3 암석의 순환은 늘 같은 순서로 일어나요. → 여러 길이 있어요. // The rock cycle always follows one order. → There are many paths.
?1 손톱(2.5)에는 안 긁히고 구리 동전(3.5)에는 긁히는 광물의 굳기는? // A mineral is not scratched by a fingernail (2.5) but is by copper (3.5). Its hardness is about
> 3 | 1 | 5 | 7
- 긁히는 쪽이 더 무른 거예요. 손톱에 안 긁히니 2.5보다 굳고, 구리 동전에 긁히니 3.5보다 물러요. 그 사이의 값은 3이고, 방해석이 3이에요. // The one that gets scratched is softer. A fingernail does not scratch it, so it is harder than 2.5. A copper coin does, so it is softer than 3.5. That leaves 3, the hardness of calcite.
?4 좋은 대수층이 될 암석은? // Which rock makes a good aquifer?
> 구멍이 많고 서로 이어진 사암 | 틈 없는 화강암 | 셰일 | 흑요석 // porous, permeable sandstone | solid granite | shale | obsidian
- 대수층은 지하수를 담고 흘려보내는 암석층이에요. 물이 들어갈 틈이 많아야 하고(공극률), 틈이 서로 이어져 물이 지나갈 수 있어야 해요(투수성). 사암은 둘 다 갖췄어요. // An aquifer is a rock layer that stores and passes groundwater. It needs many spaces to hold water (porosity) and links between them so water can move (permeability). Sandstone has both.
?2 줄무늬가 있고 결정이 다시 배열된 암석은? // A rock with bands of aligned crystals is
> 편마암 | 사암 | 현무암 | 석회암 // gneiss | sandstone | basalt | limestone
- 암석이 높은 열과 큰 압력을 받으면 녹지 않은 채 광물이 한 방향으로 다시 늘어서요. 밝고 어두운 광물이 띠로 나뉜 것이 편마암이에요. 캐나다 순상지에 많아요. // Under great heat and pressure, minerals line up in one direction without the rock melting. When light and dark minerals separate into bands, the rock is gneiss, common in the Canadian Shield.

@ses4u-f | 🌋 | 지질 과정 // Geological Processes
# 지구 내부 // Inside Earth
~layers 지각: 5~70 km, 단단한 암석 ; 맨틀: 약 2900 km까지, 천천히 흐르는 고체 ; 외핵: 액체 철과 니켈, 자기장을 만듦 ; 내핵: 고체 철과 니켈, 가장 뜨거움 // Crust: 5–70 km, solid rock ; Mantle: to about 2900 km, slowly flowing solid ; Outer core: liquid iron and nickel, makes the magnetic field ; Inner core: solid iron and nickel, hottest
지구 속은 직접 볼 수 없어서 지진파로 알아내요. 물질이 바뀌는 곳에서 파동이 꺾이거나 되돌아와요. 액체는 옆으로 흔들어도 되돌아오는 힘이 없어 S파가 지나지 못해요. // We cannot look inside Earth, so we use seismic waves, which bend or bounce where the material changes. A liquid has no springiness against sideways shaking, so S waves cannot pass.
* 암석권: 지각과 맨틀 맨 위의 단단한 층 // lithosphere: the rigid crust and uppermost mantle
* 연약권: 판이 그 위를 움직이는 무른 맨틀 층 // asthenosphere: the soft mantle layer that plates move on
# 판의 경계 // Plate boundaries
~vs ↔️ 발산형: 갈라짐, 새 해양 지각, 대서양 중앙 해령 ; ➡️⬅️ 수렴형: 부딪힘, 해구와 화산, 높은 산맥 ; ↕️ 변환형: 스쳐 지나감, 지진, 샌앤드레이어스 // ↔️ Divergent: move apart, new ocean crust, Mid-Atlantic Ridge ; ➡️⬅️ Convergent: collide, trenches and volcanoes, high mountains ; ↕️ Transform: slide past, earthquakes, San Andreas
맨틀은 고체이지만 아주 천천히 흘러요. 여기에, 식어서 무거워진 해양판이 맨틀로 가라앉으며 뒤의 판을 끌어당겨 판이 움직여요. // The mantle is solid but flows very slowly. On top of that, ocean plates that have cooled and grown heavy sink into it and pull the rest of the plate along.
* 섭입: 밀도가 큰 판이 다른 판 아래로 내려가는 것 // subduction: a denser plate sinking under another
* 해저 확장: 해령에서 새 지각이 생겨 양쪽으로 멀어지는 것 // sea-floor spreading: new crust forming at ridges and moving outward
# 지진 // Earthquakes
~rows P파: 가장 빠름, 종파, 고체와 액체 통과 ; S파: 두 번째, 횡파, 고체만 통과 ; 표면파: 가장 느림, 피해가 가장 큼 ; 규모: 1이 커지면 에너지 약 32배 // P wave: fastest, longitudinal, through solid and liquid ; S wave: second, transverse, solids only ; Surface wave: slowest, most damage ; Magnitude: one step up is about 32 times the energy
P파가 S파보다 빨라요. 번개와 천둥처럼 멀수록 두 파동이 오는 시간 차가 커져서 거리를 알 수 있어요. 방향은 모르므로 거리만큼 원을 그리고, 관측소 세 곳의 원이 만나는 점이 진앙이에요. // P waves are faster than S waves. As with lightning and thunder, the gap grows with distance, so it tells how far away the quake was. It gives no direction, so draw a circle at that distance; where three stations' circles meet is the epicentre.
* 진원: 지하에서 지진이 시작된 곳 // focus (hypocentre): the underground point where an earthquake starts
* 진앙: 지진이 시작된 곳 바로 위의 지표면 // epicentre: the surface point directly above where a quake starts
# 화산과 빙하 // Volcanoes and glaciers
~vs 🛡️ 순상 화산: 점성이 작은 용암, 완만한 경사, 하와이 ; 🗻 성층 화산: 점성이 큰 용암, 폭발적, 캐스케이드 산맥 // 🛡️ Shield volcano: runny lava, gentle slopes, Hawaii ; 🗻 Composite volcano: sticky lava, explosive, Cascade Range
빙하는 온타리오의 호수와 언덕을 만들었어요. 오타와 근처의 레다 점토는 옛 샘플레인해에 쌓인 것으로 산사태가 잘 나요. // Glaciers carved Ontario's lakes and hills. Leda clay near Ottawa, laid down in the ancient Champlain Sea, is prone to landslides.
* 열점: 맨틀 깊은 곳에서 뜨거운 물질이 올라오는 자리 // hot spot: a place where hot mantle material rises
* 빙퇴석: 빙하가 옮겨 쌓아 놓은 흙과 돌 // moraine: a ridge of debris left by a glacier
E P파와 S파의 도착 시간 차가 25초예요. 거리는? (1초 차이마다 약 8 km) // P and S waves arrive 25 s apart. How far is the quake (about 8 km per second of gap)?
> 25 × 8 = 200 km
> 진앙의 방향은 다른 관측소 두 곳이 더 있어야 알아요. // Two more stations are needed to find the location.
! 맨틀이 액체라고 하기 → 대부분 고체이지만 아주 천천히 흘러요 // Calling the mantle liquid → it is mostly solid but flows slowly
! 규모와 진도를 같게 보기 → 규모는 에너지, 진도는 그곳의 흔들림이에요 // Confusing magnitude with intensity → one is energy, the other local shaking
o1 S파가 외핵을 못 지나서 외핵이 액체임을 알아요. // S waves cannot cross the outer core, showing it is liquid.
o2 해령에서 멀수록 해양 지각이 오래됐어요. // Ocean crust is older farther from a ridge.
o4 하와이는 판 가운데의 열점 위에 있어요. // Hawaii sits over a hot spot in mid-plate.
x2 대륙판끼리 부딪히면 한쪽이 깊이 섭입해요. → 둘 다 가벼워 솟아올라 산맥이 돼요. // When continents collide one subducts deeply. → Both are buoyant and crumple into mountains.
x3 S파가 P파보다 먼저 도착해요. → P파가 먼저예요. // S waves arrive before P waves. → P waves arrive first.
x4 점성이 큰 마그마는 조용히 흘러나와요. → 기체를 가둬 폭발하기 쉬워요. // Sticky magma flows quietly. → It traps gas and tends to explode.
?2 남아메리카와 아프리카에서 같은 육상 동물 화석이 나오는 까닭은? // Why are fossils of the same land animal found in South America and Africa?
> 두 대륙이 한때 붙어 있어서 | 동물이 바다를 헤엄쳐서 | 우연히 같아서 | 사람이 옮겨서 // The continents were once joined | They swam the ocean | Coincidence | People moved them
- 육상 동물은 넓은 대서양을 헤엄쳐 건널 수 없어요. 두 대륙이 판게아라는 한 땅이었다면 걸어서 퍼질 수 있었겠지요. 해안선과 암석층이 서로 맞는 것도 같은 증거예요. // Land animals could not swim across the wide Atlantic. If the continents were once joined in Pangaea, the animals could simply have walked. Matching coastlines and rock layers point the same way.
?2 밴쿠버섬 앞바다에서 큰 지진이 날 수 있는 까닭은? // Why could a great earthquake strike off Vancouver Island?
> 후안데푸카판이 북아메리카판 아래로 섭입해서 | 북아메리카판과 태평양판이 서로 멀어져서 | 하와이와 같은 열점이 바로 아래에 있어서 | 두 대륙판이 부딪쳐 히말라야처럼 솟아서 // The Juan de Fuca Plate subducts under North America | The North American and Pacific plates pull apart | A hotspot like Hawaii's lies below | Two continents collide, as in the Himalayas
- 섭입은 한 판이 다른 판 아래로 들어가는 일이에요. 두 판이 맞물려 걸린 채 수백 년 동안 힘이 쌓이다가 한꺼번에 미끄러지면 큰 지진이 나요. 이곳이 캐스케이디아 섭입대예요. // Subduction is one plate sliding beneath another. The plates lock together while strain builds for centuries, then slip all at once in a great earthquake. This is the Cascadia subduction zone.
?4 오타와 근처 레다 점토가 위험한 까닭은? // Why is Leda clay near Ottawa hazardous?
> 흔들리거나 젖으면 갑자기 액체처럼 흘러서 | 마르면 돌처럼 굳어 땅을 솟게 해서 | 방사성 물질이 많아 스스로 뜨거워져서 | 화산재로 되어 있어 쉽게 폭발해서 // It can suddenly flow like liquid when disturbed or wet | It dries as hard as rock and lifts the ground | It is radioactive and heats itself | It is volcanic ash and explodes easily
- 레다 점토는 옛 바다에서 엉성하게 쌓인 흙이에요. 알갱이를 붙잡던 소금기가 민물에 씻겨 나가 약해졌고 틈에는 물이 가득해요. 흔들리면 짜임이 무너져 물처럼 흘러요. 1993년 레뮤에서 큰 산사태가 났어요. // Leda clay settled loosely in an ancient sea. Fresh water has since washed out the salt that helped hold its grains, and water fills the gaps. When disturbed, the framework collapses and it flows like a liquid. A large landslide struck Lemieux in 1993.
`);
