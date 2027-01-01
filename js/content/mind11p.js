/* 마인드맵 요약: SPH3U. 쓰는 형식은 js/mind.js 첫머리 */
(globalThis.MIND = globalThis.MIND || []).push(String.raw`
@sph3u-b
#1
= 스칼라는 크기만, 벡터는 크기와 방향 // Scalars have size; vectors have size and direction
- 📏 스칼라: 거리, 속력 ; 시간, 질량 // 📏 Scalars: distance, speed ; time, mass
- 🧭 벡터: 변위, 속도 ; 가속도, 힘 ; 방향은 [동]처럼 // 🧭 Vectors: displacement, velocity ; acceleration, force ; write direction like [E]
- ➕ 더하기: 같은 줄이면 +와 − ; 직각이면 피타고라스 // ➕ Adding: on one line use + and − ; at right angles use Pythagoras
! 한 바퀴 돌아오면 거리는 있어도 변위는 0이에요. // After a full lap you have distance but zero displacement.
1 동 40 m, 북 30 m => 거리 70 m, 변위 √(40² + 30²) = 50 m, 동에서 북으로 37° // 40 m E, 30 m N => Distance 70 m, displacement √(40² + 30²) = 50 m, 37° north of east
2 400 m 한 바퀴, 80초 => 속력 5.0 m/s, 평균 속도 0 // One 400 m lap in 80 s => Speed 5.0 m/s, average velocity 0
3 시간, 힘, 질량, 변위, 속력 => 벡터: 힘, 변위 // Time, force, mass, displacement, speed => Vectors: force, displacement
#2
= 가속도는 1초마다 바뀐 속도 // Acceleration is the velocity change each second
- 📐 식: a = {v₂ − v₁|Δt} ; m/s² // 📐 Formula: a = {v₂ − v₁|Δt} ; m/s²
- 📈 그래프: 위치-시간의 기울기 = 속도 ; 속도-시간의 기울기 = 가속도 ; 속도-시간의 넓이 = 변위 // 📈 Graphs: slope of d-t = velocity ; slope of v-t = acceleration ; area under v-t = displacement
- ➕➖ 부호: v와 a가 같으면 빨라짐 ; 다르면 느려짐 // ➕➖ Signs: v and a the same: speeding up ; opposite: slowing down
! 던진 공의 꼭대기에서 속도는 0이어도 가속도는 9.8 m/s² 아래예요. // At the top, velocity is 0 but acceleration is still 9.8 m/s² down.
1 2.0 → 10 m/s, 4.0초 => 8.0 ÷ 4.0 = 2.0 m/s² [앞] // 2.0 → 10 m/s in 4.0 s => 8.0 ÷ 4.0 = 2.0 m/s² [forward]
2 0 → 20 m/s(5초), 그대로 5초 => 넓이 50 + 100 = 150 m // 0 → 20 m/s (5 s), then steady 5 s => Area 50 + 100 = 150 m
3 가장 높은 곳의 공 => 속도 0, 가속도 9.8 m/s² [아래] // Ball at the top => Velocity 0, acceleration 9.8 m/s² [down]
#3
= 아는 값 셋을 적고, 없는 값이 빠진 식을 고름 // List three knowns; pick the equation without the missing one
- 📐 식: v₂ = v₁ + aΔt ; Δd = v₁Δt + ½aΔt² ; v₂² = v₁² + 2aΔd // 📐 Equations: v₂ = v₁ + aΔt ; Δd = v₁Δt + ½aΔt² ; v₂² = v₁² + 2aΔd
- 🔑 조건: 가속도가 일정할 때만 // 🔑 Condition: only when acceleration is constant
- 📏 단위: km/h ÷ 3.6 = m/s // 📏 Units: km/h ÷ 3.6 = m/s
! 느려질 때는 a에 음수를 넣어요. // When slowing down, a is negative.
1 정지, 3.0 m/s², 6.0초 => ½ × 3.0 × 6.0² = 54 m // From rest, 3.0 m/s², 6.0 s => ½ × 3.0 × 6.0² = 54 m
2 90 km/h → 정지, 5.0 m/s² => 25² ÷ 10 = 62.5 m // 90 km/h → stop at 5.0 m/s² => 25² ÷ 10 = 62.5 m
3 2.5초 떨어진 돌 => ½ × 9.8 × 2.5² = 31 m // A stone falls 2.5 s => ½ × 9.8 × 2.5² = 31 m
#4
= 수평과 수직을 따로, 시간으로 이음 // Treat horizontal and vertical apart; time links them
- ➡️ 수평: 속도 그대로 ; Δd = v_x × t // ➡️ Horizontal: constant velocity ; Δd = v_x × t
- ⬇️ 수직: 9.8 m/s²로 가속 ; 꼭대기에서 v = 0 // ⬇️ Vertical: accelerates at 9.8 m/s² ; v = 0 at the top
- 📐 비스듬히 던지면: v cos θ: 수평 ; v sin θ: 수직 ; 45°가 가장 멀리 // 📐 Launched at an angle: v cos θ: horizontal ; v sin θ: vertical ; 45° goes farthest
! 옆으로 던진 공과 떨어뜨린 공은 같은 높이면 동시에 닿아요. // From one height, a thrown ball and a dropped ball land together.
1 높이 1.25 m, 3.0 m/s => t = 0.505 s → 1.5 m // 1.25 m high, 3.0 m/s => t = 0.505 s → 1.5 m
2 20 m/s, 30°의 시간 => 수직 10 m/s → 2 × 1.02 = 2.0 s // Air time for 20 m/s, 30° => Vertical 10 m/s → 2 × 1.02 = 2.0 s
3 그 공의 거리 => 17.3 × 2.04 = 35 m // Its range => 17.3 × 2.04 = 35 m
#5
= 평균은 두 점의 기울기, 순간은 접선의 기울기 // Average is the slope between two points; instantaneous is the tangent's
- ✂️ 평균 속도: 할선의 기울기 ; 전체 변위 ÷ 전체 시간 // ✂️ Average velocity: slope of the secant ; total displacement ÷ total time
- 📍 순간 속도: 접선의 기울기 ; 그 시각의 속도 // 📍 Instantaneous: slope of the tangent ; velocity at that moment
- 🟰 같을 때: 속도가 일정할 때 ; a가 일정하면 한가운데 시각에서 // 🟰 When equal: constant velocity ; if a is constant, at the middle time
! 계기판의 속력은 평균이 아니라 순간 속력이에요. // A speedometer shows instantaneous, not average, speed.
1 d = 3t², 1~3초 => {27 − 3|2} = 12 m/s // d = 3t², 1 to 3 s => {27 − 3|2} = 12 m/s
2 접선 (3, 4) → (7, 20) => 16 ÷ 4 = 4.0 m/s // Tangent (3, 4) → (7, 20) => 16 ÷ 4 = 4.0 m/s
3 450 km, 5시간 => 90 km/h (가장 빠를 때는 110) // 450 km in 5 h => 90 km/h (top was 110)
@sph3u-c
#1
= 힘은 속도를 바꿀 때 필요함 // Force is needed to change velocity
- 1️⃣ 관성: 알짜힘 0이면 속도 그대로 // 1️⃣ Inertia: zero net force, same velocity
- 2️⃣ F = ma: F는 모두 더한 알짜힘 ; N = kg·m/s² // 2️⃣ F = ma: F is the net force ; N = kg·m/s²
- 3️⃣ 작용과 반작용: 크기 같고 방향 반대 ; 서로 다른 물체에 // 3️⃣ Action-reaction: equal and opposite ; on different objects
! 작용과 반작용은 서로 지워지지 않아요. 받는 물체가 달라요. // Action and reaction do not cancel. They act on different objects.
1 10 kg, 50 N, 마찰 20 N => 30 ÷ 10 = 3.0 m/s² // 10 kg, 50 N push, 20 N friction => 30 ÷ 10 = 3.0 m/s²
2 버스가 멈출 때 쏠림 => 몸은 관성으로 계속 가려고 해요 // Lurching when a bus stops => Your body keeps going: inertia
3 60 kg과 40 kg이 120 N으로 밀기 => 2.0과 3.0 m/s², 반대 방향 // 60 kg and 40 kg push with 120 N => 2.0 and 3.0 m/s², opposite ways
#2
= 물체 하나만 떼어 받는 힘을 모두 그림 // Isolate one object and draw every force on it
- ✏️ 그리기: 중력 mg ; 수직 항력 F_N ; 장력, 마찰, 미는 힘 // ✏️ Draw: gravity mg ; normal force F_N ; tension, friction, push
- 🧮 풀기: 가속하는 방향: F = ma ; 아닌 방향: 합 = 0 // 🧮 Solve: direction of acceleration: F = ma ; other direction: sum = 0
- 🔗 이어진 물체: 한 덩어리로 a를 구함 ; 하나만 떼어 장력을 구함 // 🔗 Connected objects: treat as one to get a ; isolate one to get tension
! '하는' 힘과 ma는 그리지 않아요. 받는 힘만 그려요. // Do not draw forces it exerts, or ma. Only forces acting on it.
1 70 kg, 위로 2.0 m/s² => F_N = 686 + 140 = 826 N // 70 kg, 2.0 m/s² up => F_N = 686 + 140 = 826 N
2 2 kg + 3 kg, 20 N => a = 4.0 m/s² → 장력 2 × 4.0 = 8.0 N // 2 kg + 3 kg, 20 N => a = 4.0 m/s² → tension 2 × 4.0 = 8.0 N
3 책상 위의 책 => 중력 mg 아래, 수직 항력 위, 합은 0 // A book on a desk => Gravity down, normal up, net 0
#3
= 무게는 당기는 힘, 질량은 물질의 양 // Weight is a pull; mass is the amount of matter
- 📐 식: F_g = mg ; 지구 9.8, 달 1.6, 화성 3.7 N/kg // 📐 Formula: F_g = mg ; Earth 9.8, Moon 1.6, Mars 3.7 N/kg
- 🪂 떨어지기: a = mg ÷ m = g ; 질량과 상관없이 같음 // 🪂 Falling: a = mg ÷ m = g ; same for any mass
- 🌬️ 종단 속도: 공기 저항 = 무게 ; 알짜힘 0 → 속력 일정 // 🌬️ Terminal speed: air resistance = weight ; net force 0 → steady speed
! 달에 가도 질량은 그대로예요. 무게만 줄어요. // On the Moon your mass is the same. Only weight drops.
1 50 kg, 지구와 화성 => 490 N과 185 N // 50 kg on Earth and Mars => 490 N and 185 N
2 낙하산을 펴기 전 속력이 일정 => 저항이 무게와 같아져 알짜힘 0 // Skydiver reaches steady speed => Drag equals weight, net force 0
3 무게 147 N => 147 ÷ 9.8 = 15 kg // Weight 147 N => 147 ÷ 9.8 = 15 kg
#4
= F_f = μF_N, 처음 밀 때가 가장 힘듦 // F_f = μF_N; the first push is hardest
- 🧱 정지 마찰: 미는 만큼만 버팀 ; 최댓값 μ_s F_N // 🧱 Static: matches your push ; up to μ_s F_N
- 🛷 운동 마찰: μ_k F_N ; 정지 최댓값보다 작음 // 🛷 Kinetic: μ_k F_N ; less than the static maximum
- 🔢 μ와 F_N: μ는 단위 없음, 겉면이 정함 ; 평평한 바닥: F_N = mg // 🔢 μ and F_N: μ has no unit, set by surfaces ; level floor: F_N = mg
! 안 움직이는 상자의 마찰력은 최댓값이 아니라 미는 힘과 같아요. // Friction on a still box equals the push, not the maximum.
1 20 kg, μ 0.30 => 0.30 × 196 = 59 N // 20 kg, μ 0.30 => 0.30 × 196 = 59 N
2 그 상자를 100 N으로 => 41 ÷ 20 = 2.1 m/s² // Push it with 100 N => 41 ÷ 20 = 2.1 m/s²
3 10 kg, μ_s 0.50, 30 N => 최대 49 N > 30 → 안 움직이고 마찰은 30 N // 10 kg, μ_s 0.50, 30 N => Max 49 N > 30 → stays; friction is 30 N
#5
= 중력장의 세기 g = 1 kg이 받는 힘 // Field strength g = force on each kilogram
- 🧠 생각의 변화: 아리스토텔레스: 힘이 있어야 움직임 ; 갈릴레이: 마찰이 없으면 계속 감 ; 뉴턴: 세 법칙으로 정리 // 🧠 Ideas changed: Aristotle: motion needs force ; Galileo: without friction it keeps going ; Newton: the three laws
- 📐 식: g = F_g ÷ m ; N/kg = m/s² // 📐 Formula: g = F_g ÷ m ; N/kg = m/s²
- 🎱 비탈 실험: 천천히 떨어지게 함 ; 거리는 시간의 제곱에 비례 // 🎱 Ramp test: slows the fall ; distance goes as time squared
! 우주선이 계속 가는 데에는 엔진이 필요 없어요. // A spacecraft needs no engine to keep moving.
1 엔진을 끈 탐사선 => 알짜힘이 거의 0이라 속도 그대로 // Probe with engine off => Almost zero net force, so same velocity
2 달의 망치와 깃털 => 공기가 거의 없어 둘 다 1.6 m/s², 동시에 // Hammer and feather on the Moon => Almost no air: both 1.6 m/s², land together
3 4.0 kg이 100 N => 100 ÷ 4.0 = 25 N/kg // 4.0 kg pulled by 100 N => 100 ÷ 4.0 = 25 N/kg
@sph3u-d
#1
= 일은 나란한 힘 × 거리, 일률은 1초의 일 // Work is parallel force × distance; power is work per second
- 📐 식: W = FΔd cos θ ; P = {W|Δt} // 📐 Formulas: W = FΔd cos θ ; P = {W|Δt}
- 📐 각도: 0°: 가장 큼 ; 90°: 0 ; 180°(마찰): 음수 // 📐 Angle: 0°: most ; 90°: 0 ; 180° (friction): negative
- ⚡ 단위: J = N·m ; W = J/s ; 1마력 = 약 746 W // ⚡ Units: J = N·m ; W = J/s ; 1 hp = about 746 W
! 물건을 들고 수평으로 걸으면 드는 힘이 한 일은 0이에요. // Carrying something level, the lifting force does zero work.
1 50 N, 30°, 20 m => 50 × 20 × cos 30° = 약 870 J // 50 N, 30°, 20 m => 50 × 20 × cos 30° = about 870 J
2 60 kg, 4.0 m, 6.0초 => 2352 ÷ 6.0 = 392 W // 60 kg, 4.0 m, 6.0 s => 2352 ÷ 6.0 = 392 W
3 마찰 12 N, 5 m => 12 × 5 × (−1) = −60 J // 12 N friction, 5 m => 12 × 5 × (−1) = −60 J
#2
= 모양은 바뀌어도 합은 그대로(마찰이 없을 때) // Energy changes form; the total stays (no friction)
- 📐 식: E_k = ½mv² ; E_g = mgh ; v = √(2gh) // 📐 Formulas: E_k = ½mv² ; E_g = mgh ; v = √(2gh)
- 🔢 비례: 속력 2배 → 운동 에너지 4배 ; 높이 2배 → 위치 에너지 2배 // 🔢 Scaling: 2× speed → 4× kinetic ; 2× height → 2× potential
- 🔥 마찰이 있으면: 잃은 역학적 에너지 = 열 // 🔥 With friction: lost mechanical energy = heat
! v = √(2gh)에는 질량이 없어요. 무거워도 속력은 같아요. // v = √(2gh) has no mass. Heavy or light, same speed.
1 20 m에서 떨어진 공 => √(392) = 약 19.8 m/s // Ball dropped 20 m => √(392) = about 19.8 m/s
2 0.45 m 진자 => √(2 × 9.8 × 0.45) = 3.0 m/s // 0.45 m pendulum => √(2 × 9.8 × 0.45) = 3.0 m/s
3 50 kg, 3.0 m, 5.0 m/s 미끄럼틀 => 1470 − 625 = 845 J // 50 kg, 3.0 m slide, 5.0 m/s => 1470 − 625 = 845 J
#3
= 온도가 바뀌면 mcΔT, 상태가 바뀌면 mL // Temperature change: mcΔT. State change: mL
- 🌡️ Q = mcΔT: c: 1 kg을 1 °C 올리는 열 ; 물은 4180으로 큼 // 🌡️ Q = mcΔT: c: heat to warm 1 kg by 1 °C ; water's is large, 4180
- 🧊 Q = mL: 온도는 그대로 ; 입자를 떼어 놓는 데 씀 // 🧊 Q = mL: temperature stays ; energy pulls particles apart
- 🥣 섞기: 잃은 열 = 얻은 열 // 🥣 Mixing: heat lost = heat gained
! 녹거나 끓는 동안에는 열을 줘도 온도가 안 올라요. // While melting or boiling, added heat does not raise temperature.
1 물 0.50 kg, 20 → 100 °C => 0.50 × 4180 × 80 = 1.7 × 10^5 J // 0.50 kg water, 20 → 100 °C => 0.50 × 4180 × 80 = 1.7 × 10^5 J
2 얼음 0.20 kg 녹이기 => 0.20 × 3.3 × 10^5 = 6.6 × 10^4 J // Melt 0.20 kg of ice => 0.20 × 3.3 × 10^5 = 6.6 × 10^4 J
3 80 °C 1.0 kg + 20 °C 2.0 kg => 80 − T = 2(T − 20) → 40 °C // 1.0 kg at 80 °C + 2.0 kg at 20 °C => 80 − T = 2(T − 20) → 40 °C
#4
= 반감기마다 절반씩 남음 // Half remains after each half-life
- ⏳ 식: N = N₀ (½)^(t/T) ; 먼저 t ÷ T: 몇 번 // ⏳ Formula: N = N₀ (½)^(t/T) ; first t ÷ T: how many times
- ☢️ 붕괴: 알파: 질량수 −4, 원자번호 −2 ; 베타: 질량수 그대로, 원자번호 +1 // ☢️ Decay: alpha: mass −4, atomic number −2 ; beta: same mass, atomic number +1
- ⚛️ 핵반응: 분열: 무거운 핵이 쪼개짐(CANDU) ; 융합: 가벼운 핵이 합쳐짐 // ⚛️ Reactions: fission: heavy nucleus splits (CANDU) ; fusion: light nuclei join
! 두 번 지나면 0이 아니라 {1|4}이 남아요. // After two half-lives, {1|4} is left, not zero.
1 80 mg, 반감기 8일, 24일 뒤 => 3번 → 10 mg // 80 mg, 8-day half-life, 24 days => 3 times → 10 mg
2 우라늄-238의 알파 붕괴 => 234, 90 → 토륨-234 // Alpha decay of uranium-238 => 234, 90 → thorium-234
3 CANDU의 중수 => 중성자를 느리게, 거의 흡수 안 함 → 천연 우라늄 사용 // Heavy water in CANDU => Slows neutrons, hardly absorbs → natural uranium works
#5
= 여러 단계의 효율은 곱함 // Multiply efficiencies of each stage
- 📐 식: 효율 = {쓸모 있는 에너지|넣은 에너지} × 100% ; 넣은 것 = 쓸모 있는 것 ÷ 효율 // 📐 Formula: efficiency = {useful|input} × 100% ; input = useful ÷ efficiency
- ☢️ 방사선: 알파: 종이 ; 베타: 알루미늄 ; 감마: 두꺼운 납이나 콘크리트 // ☢️ Radiation stopped by: alpha: paper ; beta: aluminum ; gamma: thick lead or concrete
- 🛡️ 막는 법: 시간은 짧게 ; 거리는 멀게 ; 막는 물질은 두껍게 // 🛡️ Protection: short time ; long distance ; thick shielding
! 효율은 더하거나 평균 내지 않아요. 곱해요. // Do not add or average efficiencies. Multiply.
1 40%, 90%, 50% => 0.40 × 0.90 × 0.50 = 18% // 40%, 90%, 50% => 0.40 × 0.90 × 0.50 = 18%
2 70%로 10 kg을 5.0 m => 490 ÷ 0.70 = 700 J // Lift 10 kg by 5.0 m at 70% => 490 ÷ 0.70 = 700 J
3 연기 감지기의 알파 선원 => 플라스틱 상자도 못 뚫어요 // Alpha source in a smoke detector => Cannot even pass the plastic case
@sph3u-e
#1
= 에너지는 가고, 물질은 제자리 // Energy travels; matter stays
- 📐 식: v = fλ ; f = {1|T} // 📐 Formulas: v = fλ ; f = {1|T}
- 🎛️ 누가 정하나: 진동수: 파원 ; 속력: 매질 ; 파장: 둘의 결과 // 🎛️ Who sets it: frequency: the source ; speed: the medium ; wavelength: the result
- 📶 진폭: 에너지의 크기 ; 속력은 안 바꿈 // 📶 Amplitude: how much energy ; does not change speed
! 진동수를 높여도 빨라지지 않아요. 파장이 짧아져요. // Higher frequency is not faster. The wavelength shrinks.
1 440 Hz, 343 m/s => 343 ÷ 440 = 약 0.78 m // 440 Hz at 343 m/s => 343 ÷ 440 = about 0.78 m
2 5초에 20번, 0.60 m => 4.0 Hz × 0.60 = 2.4 m/s // 20 waves in 5 s, 0.60 m => 4.0 Hz × 0.60 = 2.4 m/s
3 500 Hz, 공기 → 물 => 0.68 m → 3.0 m, 진동수는 그대로 // 500 Hz, air → water => 0.68 m → 3.0 m, same frequency
#2
= 횡파는 수직으로, 종파는 나란히 떨림 // Transverse: across. Longitudinal: along
- 〰️ 횡파: 마루와 골 ; 빛, 줄, S파 // 〰️ Transverse: crests and troughs ; light, strings, S waves
- ➡️ 종파: 밀과 소 ; 소리, P파 // ➡️ Longitudinal: compressions and rarefactions ; sound, P waves
- 🌌 매질: 소리는 꼭 필요 ; 빛은 없어도 됨 // 🌌 Medium: sound needs one ; light does not
! 파장은 밀에서 다음 밀까지예요. 밀에서 소까지는 절반이에요. // One wavelength is compression to compression. To a rarefaction is half.
1 빛, 소리, 기타 줄, 밀고 당긴 용수철 => 횡, 종, 횡, 종 // Light, sound, guitar string, pushed spring => T, L, T, L
2 우주의 폭발 => 매질이 없어 안 들리고 보이기만 해요 // Explosion in space => No medium: seen, not heard
3 물 위의 나뭇잎 => 위아래로 작은 원을 그릴 뿐 함께 안 가요 // A leaf on water => Bobs in small circles, does not travel
#3
= 박자가 맞으면 커짐: 공명 // Matching the rhythm makes it grow: resonance
- 🎵 공명: 고유 진동수에 맞춰 밀면 ; 에너지가 쌓임 // 🎵 Resonance: push at the natural frequency ; energy builds up
- 🔊 맥놀이: |f₁ − f₂| ; 커졌다 작아졌다 ; 조율에 씀 // 🔊 Beats: |f₁ − f₂| ; loud-soft-loud ; used for tuning
- 🎸 줄: 양 끝은 마디 ; 기본 진동: λ = 2L // 🎸 Strings: ends are nodes ; fundamental: λ = 2L
! 맥놀이만으로는 더 높은지 낮은지 몰라요. 답이 둘이에요. // Beats alone do not say higher or lower. There are two answers.
1 440 Hz와 3번 맥놀이 => 443 또는 437 Hz // 3 beats with 440 Hz => 443 or 437 Hz
2 0.65 m 줄, 286 m/s => λ = 1.30 m → 220 Hz // 0.65 m string, 286 m/s => λ = 1.30 m → 220 Hz
3 그네 밀기 => 돌아올 때마다 박자에 맞춰: 공명 // Pushing a swing => Push in time with each return: resonance
#4
= 소리는 매질이 단단할수록 대개 빠름 // Sound is usually faster in stiffer media
- 🏃 속력: 공기: 331.4 + 0.606t ; 고체 > 액체 > 기체 // 🏃 Speed: air: 331.4 + 0.606t ; solid > liquid > gas
- 📣 dB: 10 dB마다 10배 ; 85 dB 넘게 오래 들으면 위험 // 📣 dB: 10× every 10 dB ; long exposure over 85 dB is harmful
- 👂 듣는 범위: 20~20 000 Hz ; 높으면 초음파 // 👂 Hearing range: 20–20 000 Hz ; above is ultrasound
! 메아리로 잰 거리는 왕복이에요. 반으로 나눠요. // An echo covers the trip twice. Divide by 2.
1 20 °C 공기 => 331.4 + 12.1 = 343.5 m/s // Air at 20 °C => 331.4 + 12.1 = 343.5 m/s
2 0.80초 뒤 메아리, 1500 m/s => 1200 ÷ 2 = 600 m // Echo after 0.80 s, 1500 m/s => 1200 ÷ 2 = 600 m
3 90 dB vs 60 dB => 10 × 10 × 10 = 1000배 // 90 dB vs 60 dB => 10 × 10 × 10 = 1000×
#5
= 겹치면 변위를 더하고, 지나가면 원래대로 // Overlap adds displacements; then each goes on unchanged
- ➕ 간섭: 마루 + 마루: 커짐 ; 마루 + 골: 작아짐 // ➕ Interference: crest + crest: bigger ; crest + trough: smaller
- 🎻 정상파: 마디: 늘 0 ; 배: 가장 큼 ; 이웃 마디 사이 = {λ|2} // 🎻 Standing waves: nodes: always 0 ; antinodes: largest ; node to node = {λ|2}
- 🔄 반사: 고정된 끝: 뒤집힘 ; 자유로운 끝: 그대로 // 🔄 Reflection: fixed end: flips ; free end: does not
! 만난 뒤 파동이 사라지거나 튕기지 않아요. 그대로 지나가요. // Waves do not vanish or bounce off each other. They pass through.
1 +5 cm와 −3 cm => +2 cm, 지나면 다시 5와 3 // +5 cm and −3 cm => +2 cm, then back to 5 and 3
2 마디 사이 0.40 m, 50 Hz => 0.80 × 50 = 40 m/s // Nodes 0.40 m apart, 50 Hz => 0.80 × 50 = 40 m/s
3 소음 제거 헤드폰 => 반대 모양의 소리로 상쇄 간섭 // Noise-cancelling headphones => Opposite sound cancels the noise
@sph3u-f
#1
= 들어온 전류 = 나간 전류, 한 바퀴의 전압 합 = 0 // Current in = current out; voltages around a loop add to 0
- 📐 식: V = IR ; P = IV = I²R // 📐 Formulas: V = IR ; P = IV = I²R
- ➖ 직렬: I 같음 ; R을 더함 // ➖ Series: same I ; add R
- 🟰 병렬: V 같음 ; 두 저항: 곱 ÷ 합 // 🟰 Parallel: same V ; two resistors: product ÷ sum
! 병렬 부분을 먼저 하나로 바꾼 뒤 직렬로 더해요. // Combine the parallel part first, then add in series.
1 2 Ω + (6 ∥ 3 Ω), 12 V => 2 + 2 = 4 Ω → 3 A // 2 Ω + (6 ∥ 3 Ω), 12 V => 2 + 2 = 4 Ω → 3 A
2 6 Ω과 3 Ω의 전류 => 둘 다 6 V → 1 A와 2 A // Current in 6 Ω and 3 Ω => Both 6 V → 1 A and 2 A
3 1500 W를 120 V에 => 12.5 A < 15 A → 괜찮아요 // 1500 W on 120 V => 12.5 A < 15 A → fine
#2
= 전류 둘레에 자기장이 빙 둘러 생김 // A current makes a magnetic field around it
- 👍 오른손: 엄지: 관습 전류 ; 손가락: 자기장 // 👍 Right hand: thumb: conventional current ; fingers: field
- 🧲 전자석: 전류 ↑ ; 감은 수 ↑ ; 철심 // 🧲 Stronger electromagnet: more current ; more turns ; iron core
- ⚙️ 전동기: 정류자가 반 바퀴마다 전류를 뒤집음 ; 계속 같은 쪽으로 돎 // ⚙️ Motor: commutator flips current each half turn ; keeps it spinning one way
! 전자석은 끌 수 있어요. 영구 자석과 가장 큰 차이예요. // An electromagnet can be switched off. That is its big advantage.
1 위로 흐르는 전류, 위에서 보면 => 시계 반대 방향 // Current going up, seen from above => Counterclockwise
2 고철 처리장의 전자석 => 켜면 붙고 끄면 떨어져요 // Scrapyard electromagnet => On to grab, off to drop
3 감은 수 2배, 전류 3배 => 2 × 3 = 6배 // 2× turns, 3× current => 2 × 3 = 6×
#3
= 자기장이 '변해야' 전류가 생김 // Only a changing field makes current
- 📈 더 크게: 빠르게 ; 센 자석 ; 많이 감기 // 📈 Get more: faster ; stronger magnet ; more turns
- 🛑 렌츠 법칙: 변화를 막는 쪽으로 // 🛑 Lenz's law: current opposes the change
- 🔁 발전기와 전동기: 운동 → 전기 ; 전기 → 운동 // 🔁 Generator and motor: motion → electricity ; electricity → motion
! 센 자석도 가만히 두면 전류가 안 생겨요. // Even a strong magnet makes no current if it stays still.
1 N극을 밀어 넣으면 => 그쪽 끝이 N극이 되어 밀어내요 // Push an N pole in => That end becomes N and repels
2 구리관 속 자석 => 유도 전류가 움직임을 막아 천천히 // Magnet in a copper pipe => Induced currents oppose it, so it falls slowly
3 무선 충전기 => 교류 → 변하는 자기장 → 휴대폰 코일에 전압 // Wireless charger => AC → changing field → voltage in phone coil
#4
= 전압을 높이면 전류가 줄어 손실은 제곱으로 줄어듦 // Raise voltage, cut current, and losses fall as the square
- 📐 식: {V_s|V_p} = {N_s|N_p} = {I_p|I_s} // 📐 Formula: {V_s|V_p} = {N_s|N_p} = {I_p|I_s}
- 🔌 송전: 전압 10배 → 전류 {1|10} ; 손실 I²R → {1|100} // 🔌 Power lines: 10× voltage → {1|10} current ; I²R loss → {1|100}
- 〰️ 교류만: 직류는 자기장이 변하지 않음 // 〰️ AC only: DC gives no changing field
! 변압기는 전력을 늘리지 않아요. 전압이 오르면 전류가 줄어요. // A transformer does not add power. Voltage up means current down.
1 100회 : 500회, 120 V => 120 × 5 = 600 V // 100 : 500 turns, 120 V => 120 × 5 = 600 V
2 120 → 6.0 V, 1차 800회 => 800 × {6.0|120} = 40회 // 120 → 6.0 V, primary 800 => 800 × {6.0|120} = 40 turns
3 10 000 V vs 100 000 V, 5 Ω => 50 000 W vs 500 W // 10 000 V vs 100 000 V, 5 Ω => 50 000 W vs 500 W
#5
= 관습 전류는 오른손, 전자의 흐름은 왼손 // Right hand for conventional current; left hand for electrons
- 🔁 방향: 관습 전류: + → − ; 전자: − → + ; 답은 같음 // 🔁 Direction: conventional: + → − ; electrons: − → + ; same answer
- 🧮 전하 세기: Q = It ; 전자 수 = Q ÷ e // 🧮 Counting charge: Q = It ; electrons = Q ÷ e
- ⚠️ 안전: 약 0.1 A도 위험 ; 젖은 손은 저항 ↓ ; GFCI가 새는 전류를 끊음 // ⚠️ Safety: about 0.1 A can kill ; wet skin lowers resistance ; GFCI cuts leaks
! 전자는 느리게 가지만 전기장은 거의 빛의 속력으로 퍼져요. // Electrons drift slowly, but the field spreads at nearly light speed.
1 마른 손 vs 젖은 손, 120 V => 0.0012 A vs 0.12 A, 100배 // Dry vs wet skin, 120 V => 0.0012 A vs 0.12 A, 100×
2 GFCI => 나간 전류와 돌아온 전류가 다르면 바로 끊어요 // GFCI => Cuts power if outgoing and returning currents differ
3 1.6 A, 10초 => 16 C ÷ e = 1.0 × 10^20개 // 1.6 A for 10 s => 16 C ÷ e = 1.0 × 10^20 electrons
`);
