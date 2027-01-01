/* 마인드맵 요약: SPH4U. 쓰는 형식은 js/mind.js 첫머리 */
(globalThis.MIND = globalThis.MIND || []).push(String.raw`
@sph4u-b
#1
= 수직인 두 방향으로 나눠 따로 풀기 // Split into two perpendicular parts and solve each
- ✂️ 나누기: 수평 F cos θ ; 수직 F sin θ // ✂️ Split: horizontal F cos θ ; vertical F sin θ
- ➕ 합치기: 크기 √(x² + y²) ; 방향 tan θ = y ÷ x // ➕ Combine: size √(x² + y²) ; direction tan θ = y ÷ x
- 🚤 상대 속도: 땅에 대한 속도 = ; 물에 대한 속도 + 물의 속도 // 🚤 Relative velocity: velocity over ground = ; velocity in water + water's velocity
! 수직선에서 잰 각이면 sin과 cos이 바뀌어요. // If the angle is from the vertical, sin and cos swap.
1 80 N, 수평 위 35° => 수평 66 N, 수직 46 N // 80 N at 35° above horizontal => 66 N across, 46 N up
2 동 30 N + 북 40 N => 50 N, 동쪽에서 북으로 53° // 30 N east + 40 N north => 50 N, 53° north of east
3 폭 120 m 강, 배 4.0, 강물 3.0 m/s => 30 s 걸리고 90 m 떠내려가요 // 120 m river, boat 4.0, current 3.0 m/s => 30 s to cross, 90 m downstream
#2
= 축을 비탈에 맞추고 중력만 나누기 // Tilt the axes and split only gravity
- ⛷️ 중력의 두 몫: 비탈을 따라 mg sin θ ; 비탈을 누르는 쪽 mg cos θ // ⛷️ Gravity's parts: along the slope mg sin θ ; into the slope mg cos θ
- 📐 가속도: a = g(sin θ − μ cos θ) ; 질량은 지워짐 // 📐 Acceleration: a = g(sin θ − μ cos θ) ; mass cancels
- 📏 막 미끄러질 때: μ_s = tan θ // 📏 About to slip: μ_s = tan θ
! 비탈에서 수직 항력은 mg가 아니라 mg cos θ예요. // On a slope the normal force is mg cos θ, not mg.
1 마찰 없는 25° => 9.8 × sin 25° = 4.1 m/s² // Frictionless 25° => 9.8 × sin 25° = 4.1 m/s²
2 30°, μ = 0.20 => 9.8 × (0.500 − 0.173) = 3.2 m/s² // 30°, μ = 0.20 => 9.8 × (0.500 − 0.173) = 3.2 m/s²
3 22°에서 막 미끄러짐 => μ_s = tan 22° = 0.40 // Just slips at 22° => μ_s = tan 22° = 0.40
#3
= 속력이 같아도 방향이 바뀌니 가속 // Same speed, new direction: still accelerating
- 📐 식: a_c = {v²|r} ; F_c = {mv²|r} // 📐 Formulas: a_c = {v²|r} ; F_c = {mv²|r}
- 🎯 구심력의 정체: 중심으로 당기는 알짜힘의 이름 ; 장력, 마찰력, 중력, 수직 항력 // 🎯 What it is: the name for the net force to the centre ; tension, friction, gravity, normal force
- ✂️ 힘이 사라지면: 접선 방향으로 곧게 감 // ✂️ If the force ends: goes straight along the tangent
! 구심력을 자유 물체도에 따로 그리지 마세요. 실제 힘만 그려요. // Do not draw centripetal force as an extra. Draw real forces only.
1 1200 kg, 반지름 50 m, 15 m/s => 5400 N, 중심 쪽 // 1200 kg, radius 50 m, 15 m/s => 5400 N toward the centre
2 0.50 kg, 줄 1.0 m, 4.0 m/s => 장력 8.0 N // 0.50 kg, 1.0 m string, 4.0 m/s => Tension 8.0 N
3 반지름 10 m 고리의 꼭대기 => mg = {mv²|r} → 9.9 m/s // Top of a 10 m radius loop => mg = {mv²|r} → 9.9 m/s
#4
= 가속하는 틀에서는 없는 힘이 느껴짐 // In an accelerating frame you feel forces that are not there
- 🛤️ 관성 기준틀: 정지 또는 등속 ; 뉴턴 법칙이 그대로 맞음 // 🛤️ Inertial: at rest or steady velocity ; Newton's laws work as is
- 🎠 비관성 기준틀: 빨라짐, 느려짐, 돎 ; 겉보기 힘이 생김 // 🎠 Non-inertial: speeding, slowing, turning ; fictitious forces appear
- 🌀 겉보기 힘: 원심력 ; 코리올리: 북반구에서 오른쪽으로 // 🌀 Fictitious forces: centrifugal ; Coriolis: to the right in the north
! 돌 때 밖으로 미는 힘은 없어요. 벽이 안쪽으로 밀어요. // Nothing pushes you outward. The wall pushes you in.
1 비행기(등속), 회전목마, 멈추는 버스 => 관성, 비관성, 비관성 // Steady plane, merry-go-round, braking bus => Inertial, non-inertial, non-inertial
2 추가 뒤로 10° 기울었어요 => a = g tan 10° = 1.7 m/s² 앞으로 // A bob tilts back 10° => a = g tan 10° = 1.7 m/s² forward
3 자유 낙하하는 승강기의 저울 => 함께 떨어져 0 N // Scale in a freely falling elevator => Falls with you: 0 N
#5
= 한 바퀴의 시간만 알아도 가속도를 앎 // Time for one turn is enough to get acceleration
- 📐 세 얼굴: {v²|r} ; {4π²r|T²} ; 4π²rf² // 📐 Three forms: {v²|r} ; {4π²r|T²} ; 4π²rf²
- 🔁 바꾸기: T = {1|f} ; rpm ÷ 60 = Hz // 🔁 Convert: T = {1|f} ; rpm ÷ 60 = Hz
- 📈 비례: 회전수 2배 → 가속도 4배 // 📈 Scaling: 2× the turns → 4× the acceleration
! rpm을 그대로 넣지 말고 60으로 나누세요. // Do not plug in rpm. Divide by 60 first.
1 0.20 m, 1200 rpm => 20 Hz → 3.2 × 10^3 m/s² (약 320 g) // 0.20 m, 1200 rpm => 20 Hz → 3.2 × 10^3 m/s² (about 320 g)
2 달의 구심 가속도 => {4π²r|T²} = 2.7 × 10^-3 m/s² // The Moon's acceleration => {4π²r|T²} = 2.7 × 10^-3 m/s²
3 반지름 5.0 m에서 g만큼 => T = 2π√(r/g) = 4.5 s // g at radius 5.0 m => T = 2π√(r/g) = 4.5 s
@sph4u-c
#1
= 알짜힘이 한 일 = 운동 에너지의 변화 // Net work = change in kinetic energy
- 📐 식: W = ΔE_k ; E_k = ½mv² // 📐 Formula: W = ΔE_k ; E_k = ½mv²
- 🪀 용수철: F = −kx: 늘어난 반대쪽 ; E_e = ½kx² // 🪀 Spring: F = −kx: opposite to the stretch ; E_e = ½kx²
- 📊 힘이 바뀌면: 힘-거리 그래프의 넓이 ; 또는 평균 힘 // 📊 If force changes: area under force–distance graph ; or average force
! 에너지의 차이는 (20 − 10)²이 아니라 20² − 10²이에요. // Use 20² − 10², not (20 − 10)².
1 1000 kg, 10 → 20 m/s => 500 × 300 = 1.5 × 10^5 J // 1000 kg, 10 → 20 m/s => 500 × 300 = 1.5 × 10^5 J
2 6.0 N에 0.15 m => k = 40 N/m, 0.45 J // 6.0 N stretches 0.15 m => k = 40 N/m, 0.45 J
3 k 200, 0.10 m, 공 0.020 kg => ½kx² = ½mv² → 10 m/s // k 200, 0.10 m, 0.020 kg ball => ½kx² = ½mv² → 10 m/s
#2
= 벗어난 만큼 더 세게 되돌리면 왔다 갔다 // Farther out, stronger pull back: it swings
- ⏱️ 주기: 용수철 2π√(m/k) ; 진자 2π√(L/g) // ⏱️ Period: spring 2π√(m/k) ; pendulum 2π√(L/g)
- 🔄 에너지: 끝: 모두 ½kA² ; 가운데: 모두 ½mv² // 🔄 Energy: ends: all ½kA² ; middle: all ½mv²
- 🚫 관계없음: 용수철: 진폭 ; 진자: 질량 // 🚫 Does not matter: spring: amplitude ; pendulum: mass
! 크게 당긴다고 주기가 길어지지 않아요. // A bigger pull does not make the period longer.
1 0.50 kg, k = 50 N/m => 2π × 0.10 = 0.63 s // 0.50 kg, k = 50 N/m => 2π × 0.10 = 0.63 s
2 진폭 0.080 m의 최대 속력 => A√(k/m) = 0.80 m/s // Top speed at amplitude 0.080 m => A√(k/m) = 0.80 m/s
3 질량 4배 => 주기 √4 = 2배 // Mass × 4 => Period × √4 = 2
#3
= 멈추는 시간을 늘리면 힘이 작아짐 // Longer stopping time, smaller force
- 📐 식: p = mv ; FΔt = Δp // 📐 Formula: p = mv ; FΔt = Δp
- ➡️ 부호: 벡터라 방향을 꼭 넣음 ; 튕기면 변화가 더 큼 // ➡️ Sign: a vector, so include direction ; bouncing changes it more
- 🎈 쓰임: 에어백 ; 무릎 굽히기 // 🎈 Uses: airbags ; bending your knees
! 튕겨 나온 공의 변화는 뺄셈이 아니라 두 속력을 더해요. // For a bounce, the two speeds add up.
1 공 0.15 kg, 40 → 반대로 50 m/s => Δv 90 → 6750 N // 0.15 kg ball, 40 → back at 50 m/s => Δv 90 → 6750 N
2 핸들 0.010초 vs 에어백 0.15초 => 1.05 × 10^5 N vs 7.0 × 10^3 N // Wheel 0.010 s vs airbag 0.15 s => 1.05 × 10^5 N vs 7.0 × 10^3 N
3 무릎을 굽히는 까닭 => 시간 ↑ → 뼈가 받는 힘 ↓ // Why bend your knees => Time ↑ → force on bones ↓
#4
= 바깥 힘이 없으면 운동량의 합은 그대로 // With no outside force, total momentum stays
- 🎱 탄성: 운동량도 운동 에너지도 보존 // 🎱 Elastic: momentum and kinetic energy both conserved
- 🧲 비탄성: 운동량만 보존 ; 붙으면 가장 많이 잃음 // 🧲 Inelastic: only momentum conserved ; sticking loses the most
- 💥 폭발: 처음이 0이면 ; 나중의 합도 0 // 💥 Explosion: starts at 0 ; still adds to 0
! 모든 충돌에서 운동 에너지가 보존되는 것은 아니에요. // Kinetic energy is not conserved in every collision.
1 3 kg 4 m/s + 정지한 1 kg, 붙음 => 12 ÷ 4 = 3 m/s // 3 kg at 4 m/s + 1 kg at rest, stick => 12 ÷ 4 = 3 m/s
2 이때 잃은 운동 에너지 => 24 − 18 = 6 J // Kinetic energy lost there => 24 − 18 = 6 J
3 60 kg 사람이 2.0 kg을 9.0 m/s로 => −0.30 m/s, 공과 반대쪽 // 60 kg person throws 2.0 kg at 9.0 m/s => −0.30 m/s, opposite the ball
#5
= x 따로, y 따로 보존, 마지막에 합치기 // Conserve x and y separately, then combine
- 🧭 푸는 법: x, y로 나눔 ; 각각 식 ; 다시 합침 // 🧭 Method: split into x, y ; one equation each ; combine
- 👻 중성미자: 1930 파울리의 예측 ; 1956 발견 ; 거의 반응 안 함 // 👻 Neutrino: 1930 predicted by Pauli ; 1956 found ; hardly reacts
- 🇨🇦 SNO 실험: 서드베리에서 ; 종류가 바뀜을 보임 // 🇨🇦 SNO: in Sudbury ; showed they change type
! 두 방향의 운동량을 그냥 더하지 마세요. 벡터예요. // Do not simply add the two momenta. They are vectors.
1 동 6.0 + 북 8.0, 합쳐 3.0 kg => 2.0과 2.67 → 3.3 m/s, 북으로 53° // East 6.0 + north 8.0, 3.0 kg total => 2.0 and 2.67 → 3.3 m/s, 53° north of east
2 셋으로 터진 폭죽: 동 3.0, 북 4.0 => 셋째는 5.0 kg·m/s, 서쪽에서 남으로 53° // Three pieces: east 3.0, north 4.0 => Third: 5.0 kg·m/s, 53° south of west
3 베타 붕괴의 수수께끼 => 셋째 입자가 에너지 나머지를 가져가요 // Beta decay puzzle => A third particle carries the rest
@sph4u-d
#1
= 거리가 2배면 중력은 {1|4} // Twice the distance, {1|4} of the gravity
- 📐 식: F = {Gm₁m₂|r²} ; g = {GM|r²} // 📐 Formulas: F = {Gm₁m₂|r²} ; g = {GM|r²}
- 🛰️ 위성: 중력이 구심력 ; v = √(GM/r) ; 위성의 질량과 상관없음 // 🛰️ Satellites: gravity is the centripetal force ; v = √(GM/r) ; satellite's mass does not matter
- 🚀 멀리: E_g = −{GMm|r} ; 탈출 속력 √(2GM/r) // 🚀 Far away: E_g = −{GMm|r} ; escape speed √(2GM/r)
! r은 땅에서가 아니라 중심에서 재요: R + h. // Measure r from the centre, not the ground: R + h.
1 지구 반지름만큼 높은 곳 => 9.8 ÷ 4 = 2.5 N/kg // One Earth radius up => 9.8 ÷ 4 = 2.5 N/kg
2 r = 7.0 × 10^6 m 위성 => √(GM/r) = 7.5 × 10^3 m/s // Satellite at r = 7.0 × 10^6 m => √(GM/r) = 7.5 × 10^3 m/s
3 떠다니는 우주인 => 중력은 90%, 함께 떨어지는 중이에요 // Floating astronauts => Gravity is 90%; they fall together
#2
= 전기장은 +1 C가 받을 힘 // The field is the force on +1 C
- 📐 식: F = {kq₁q₂|r²} ; E = {F|q} = {kq|r²} // 📐 Formulas: F = {kq₁q₂|r²} ; E = {F|q} = {kq|r²}
- ➡️ 전기력선: +에서 나와 −로 ; 빽빽하면 셈 ; 안 만남 // ➡️ Field lines: out of +, into − ; close lines: strong ; never cross
- ⚖️ 중력과 견주면: 둘 다 1 ÷ r² ; 전기력은 밀기도 함 // ⚖️ Versus gravity: both 1 ÷ r² ; electric can also push
! 전자는 음전하라 전기장과 반대쪽으로 힘을 받아요. // Electrons are negative, so the force is against the field.
1 거리 3배 => 힘 {1|9} // Distance × 3 => Force {1|9}
2 +2.0 μC와 −3.0 μC, 0.30 m => 0.60 N, 서로 당겨요 // +2.0 μC and −3.0 μC, 0.30 m => 0.60 N, attract
3 500 N/C 속 전자 => 8.0 × 10^-17 N, 전기장의 반대쪽 // Electron in 500 N/C => 8.0 × 10^-17 N, against the field
#3
= 두 판 사이는 어디나 같은 전기장 // The field between plates is the same everywhere
- 📐 식: E = ΔV ÷ d ; 얻는 에너지 qΔV // 📐 Formulas: E = ΔV ÷ d ; energy gained qΔV
- 🏹 옆으로 들어온 전하: 앞으로는 일정하게 ; 판 쪽으로 가속 ; 포물선 // 🏹 Charge entering sideways: steady forward ; speeds up to a plate ; parabola
- 💧 밀리컨: qE = mg ; 전하는 늘 1.6 × 10^-19 C의 정수배 // 💧 Millikan: qE = mg ; charge is a whole multiple of 1.6 × 10^-19 C
! 평행판에서는 kq ÷ r²을 쓰지 않아요. 점전하의 식이에요. // Do not use kq ÷ r² for plates. That is for point charges.
1 400 V, 0.020 m => 2.0 × 10^4 V/m // 400 V, 0.020 m => 2.0 × 10^4 V/m
2 전자를 200 V로 => qΔV = ½mv² → 8.4 × 10^6 m/s // Electron through 200 V => qΔV = ½mv² → 8.4 × 10^6 m/s
3 떠 있는 기름방울 => 4.8 × 10^-19 C → 전자 3개 // Floating oil drop => 4.8 × 10^-19 C → 3 electrons
#4
= 늘 가는 길과 직각으로 밀어 원을 그림 // Always pushes at right angles, so it circles
- 📐 식: F = qvB, 도선 BIL(수직일 때) ; r = {mv|qB} // 📐 Formulas: F = qvB, wire BIL (at right angles) ; r = {mv|qB}
- ✋ 오른손: 엄지 = 속도 ; 손가락 = 자기장 ; 손바닥 = 힘 // ✋ Right hand: thumb = velocity ; fingers = field ; palm = force
- 🚫 일: 하지 않음 ; 속력은 그대로 // 🚫 Work: none ; speed stays
! 음전하는 오른손 법칙과 반대 방향이에요. // For negative charges, reverse the right-hand rule.
1 양성자, 2.0 × 10^6 m/s, 0.50 T => r = 0.042 m // Proton, 2.0 × 10^6 m/s, 0.50 T => r = 0.042 m
2 0.25 m, 4.0 A, 0.60 T => BIL = 0.60 N // 0.25 m, 4.0 A, 0.60 T => BIL = 0.60 N
3 극지방의 오로라 => 전하가 자기력선을 따라 극으로 → 공기와 부딪혀 빛 // Auroras near the poles => Charges follow field lines → hit air → glow
#5
= 세기: 강한 > 전자기 > 약한 > 중력 // Strength: strong > electromagnetic > weak > gravity
- ⚛️ 핵 속에서: 강한 핵력: 쿼크와 핵을 묶음 ; 약한 핵력: 베타 붕괴 // ⚛️ In the nucleus: strong: binds quarks and nuclei ; weak: beta decay
- 🌍 멀리까지: 전자기력: 전하 사이 ; 중력: 질량 사이 // 🌍 Long range: electromagnetic: between charges ; gravity: between masses
- 📨 전달하는 입자: 글루온, 광자 ; W와 Z // 📨 Carriers: gluons, photons ; W and Z
! 중력은 가장 약해도 지워지지 않고 쌓여 우주에서는 이겨요. // Gravity is weakest, but never cancels, so it wins in space.
1 안 흩어지는 핵 => 아주 가까우면 강한 핵력이 이겨요 // Why nuclei hold => Up close, the strong force wins
2 사과 / 정전기 / 중성자 → 양성자 / 쿼크 => 중력 / 전자기 / 약한 / 강한 // Apple / static / neutron → proton / quarks => Gravity / electromagnetic / weak / strong
3 못을 드는 작은 자석 => 지구 전체의 중력보다 세요: 중력은 약해요 // Small magnet lifts a nail => Beats the whole Earth: gravity is weak
@sph4u-e
#1
= 두 틈의 빛이 겹쳐 줄무늬를 만듦: 빛은 파동 // Light from two slits overlaps in bands: it is a wave
- 📐 식: Δx = {Lλ|d} ; d sin θ = mλ // 📐 Formulas: Δx = {Lλ|d} ; d sin θ = mλ
- ↔️ 간격이 넓어짐: 파장 ↑ ; 거리 ↑ ; 틈 사이 ↓ // ↔️ Wider bands: wavelength ↑ ; distance ↑ ; slit gap ↓
- 🚪 회절: 틈이 파장과 비슷할 때 뚜렷 ; 소리는 돌아가고 빛은 잘 안 됨 // 🚪 Diffraction: clear when gap ≈ wavelength ; sound bends round, light hardly
! mm와 nm를 모두 m로 바꿔 넣으세요. // Change every mm and nm to m first.
1 600 nm, 0.20 mm, 2.0 m => 6.0 mm // 600 nm, 0.20 mm, 2.0 m => 6.0 mm
2 0.10 mm, 1.5 m, 간격 7.5 mm => λ = {dΔx|L} = 500 nm // 0.10 mm, 1.5 m, spacing 7.5 mm => λ = {dΔx|L} = 500 nm
3 1 cm에 5000줄, 600 nm => sin θ = 0.30 → 17° // 5000 lines per cm, 600 nm => sin θ = 0.30 → 17°
#2
= 길이 차이가 밝기를 정함 // The difference in path sets the brightness
- 💡 밝은 곳: 차이 = mλ ; 마루 + 마루 // 💡 Bright: difference = mλ ; crest + crest
- 🌑 어두운 곳: 차이 = (m + ½)λ ; 마루 + 골 // 🌑 Dark: difference = (m + ½)λ ; crest + trough
- 🔋 에너지: 사라지지 않음 ; 밝은 곳으로 옮겨 감 // 🔋 Energy: not lost ; moved to the bright places
! 단일 슬릿에서는 a sin θ = mλ가 어두운 곳이에요. // For a single slit, a sin θ = mλ marks the dark places.
1 500 nm, 차이 1750 nm => 3.5파장 → 어두워요 // 500 nm, difference 1750 nm => 3.5 wavelengths → dark
2 m = 3, 600 nm => 3 × 600 = 1800 nm // m = 3, 600 nm => 3 × 600 = 1800 nm
3 스피커 340 Hz, 4.0 m와 4.5 m => 차이 ½λ → 아주 작게 들려요 // Speakers 340 Hz, 4.0 m and 4.5 m => Difference ½λ → very quiet
#3
= 한 방향의 떨림만 고르기: 횡파의 증거 // Pick one direction of vibration: proof of a transverse wave
- 📐 말뤼스 법칙: I = I₀ cos² θ ; 90°면 0 // 📐 Malus's law: I = I₀ cos² θ ; 0 at 90°
- 🕶️ 선글라스: 반사 눈부심은 주로 수평 ; 수직만 통과시켜 줄임 // 🕶️ Sunglasses: glare is mostly horizontal ; passing only vertical cuts it
- 🔊 소리: 종파라 편광 안 됨 // 🔊 Sound: longitudinal, so no polarization
! 말뤼스 법칙에서 cos을 제곱하는 것을 잊지 마세요. // Do not forget to square the cosine.
1 80 W/m², 60° => 80 × 0.25 = 20 W/m² // 80 W/m², 60° => 80 × 0.25 = 20 W/m²
2 90° 두 판 사이에 45° 판 => 방향을 45°씩 바꿔 매번 ½씩 통과 // 45° sheet between crossed ones => Turns it 45° each time; ½ passes each
3 소리가 편광되지 않음 => 떨림이 진행 방향뿐, 고를 것이 없어요 // Sound is not polarized => It only vibrates along its path
#4
= 앞면과 뒷면에서 반사된 빛이 겹침 // Light from the front and back surfaces overlaps
- 🔄 뒤집힘: 굴절률이 더 큰 곳에서 반사 ; 반 파장 어긋남 // 🔄 Flip: reflecting off a higher index ; shifts half a wavelength
- 📏 막 속: 파장 = λ ÷ n ; 경로 차 = 두께 × 2 // 📏 In the film: wavelength = λ ÷ n ; path difference = 2 × thickness
- 👓 쓰임: 안경, 렌즈의 반사 줄이기 // 👓 Use: less reflection on glasses and lenses
! 둘 다 뒤집히면 비겨요. 하나만 뒤집힐 때만 세요. // Two flips cancel. Count it only when one flips.
1 유리 위 코팅(1.38), 550 nm 없애기 => 550 ÷ (4 × 1.38) = 약 100 nm // Coating (1.38) on glass, cancel 550 nm => 550 ÷ (4 × 1.38) = about 100 nm
2 비눗막(1.33), 600 nm 밝게 => 600 ÷ (4 × 1.33) = 113 nm // Soap film (1.33), bright 600 nm => 600 ÷ (4 × 1.33) = 113 nm
3 기름막의 여러 색 => 각도와 두께에 따라 보강되는 파장이 달라요 // Colours on an oil film => Angle and thickness change which wavelength adds up
#5
= 전하가 떨리면 전자기파가 나옴 // Shaking charges send out EM waves
- 📡 모습: 전기장 ⊥ 자기장 ⊥ 진행 방향 ; 진공에서 모두 c // 📡 Shape: electric ⊥ magnetic ⊥ direction ; all travel at c in a vacuum
- 🌈 분산: 색마다 꺾이는 정도가 다름 ; 보라가 빨강보다 더 // 🌈 Dispersion: each colour bends differently ; violet more than red
- 🌇 산란: 파란빛이 더 잘 흩어짐 ; 하늘은 파랑, 노을은 빨강 // 🌇 Scattering: blue scatters more ; blue sky, red sunset
! 프리즘이 색을 만드는 것이 아니라 섞인 색을 나누는 거예요. // A prism does not make colours. It separates them.
1 물방울의 무지개 => 꺾임 → 뒷면 반사 → 다시 꺾임 (약 40~42°) // Rainbow in a drop => Bend → reflect at back → bend again (about 40–42°)
2 붉은 노을 => 긴 공기 길에서 파란빛이 빠져요 // Red sunset => Blue is scattered out on the long path
3 FM 100 MHz => λ = 3.0 m, 반 파장 안테나 1.5 m // FM 100 MHz => λ = 3.0 m, half-wave antenna 1.5 m
@sph4u-f
#1
= 빛의 속력이 같으니 시간과 길이가 달라짐 // Light speed is fixed, so time and length change
- ⏳ 시간 팽창: Δt = {Δt₀|√(1 − v²/c²)} ; 움직이는 시계는 느리게 보임 // ⏳ Time dilation: Δt = {Δt₀|√(1 − v²/c²)} ; moving clocks look slow
- 📏 길이 수축: L = L₀√(1 − v²/c²) ; 움직이는 방향으로만 // 📏 Length contraction: L = L₀√(1 − v²/c²) ; only along the motion
- 🕰️ Δt₀: 시계와 함께 있는 사람이 잰 시간 // 🕰️ Δt₀: time measured by someone with the clock
! 우주선 안의 사람은 자기 시계가 느리다고 느끼지 않아요. // People on the ship do not feel their own clock slow.
1 0.80c, 우주선 3.0년 => 3.0 ÷ 0.60 = 지구 5.0년 // 0.80c, 3.0 years on ship => 3.0 ÷ 0.60 = 5.0 years on Earth
2 0.60c, 100 m => 100 × 0.80 = 80 m // 0.60c, 100 m => 100 × 0.80 = 80 m
3 뮤온 2.2 μs, 0.995c => 22 μs, 6.6 km → 땅까지 와요 // Muon 2.2 μs, 0.995c => 22 μs, 6.6 km → reaches the ground
#2
= 질량도 에너지: E = mc² // Mass is energy: E = mc²
- 🧮 바꾸기: 1 u = 931.5 MeV ; c²이 아주 커서 조금만 줄어도 큰 에너지 // 🧮 Convert: 1 u = 931.5 MeV ; c² is huge, so a little mass is a lot of energy
- 📉 질량 결손: 뭉친 핵이 따로 잰 합보다 가벼움 ; 차이 = 결합 에너지 // 📉 Mass defect: a nucleus is lighter than its parts ; difference = binding energy
- ☀️ 태양: 1초에 약 400만 톤을 에너지로 // ☀️ The Sun: about 4 million tonnes a second into energy
! c를 제곱하는 것을 잊지 마세요. // Remember to square c.
1 0.0010 kg => 9.0 × 10^13 J // 0.0010 kg => 9.0 × 10^13 J
2 0.0189 u => × 931.5 = 17.6 MeV // 0.0189 u => × 931.5 = 17.6 MeV
3 전자 + 양전자 => 1.022 MeV, 감마선 2개(PET 검사) // Electron + positron => 1.022 MeV, 2 gamma rays (PET scan)
#3
= 광자 하나가 전자 하나 // One photon, one electron
- 📐 식: E = hf = {hc|λ} ; E_k = hf − W // 📐 Formulas: E = hf = {hc|λ} ; E_k = hf − W
- 🎵 진동수: 광자 하나의 에너지 ; 모자라면 전자가 안 나옴 // 🎵 Frequency: energy of one photon ; too low: no electrons
- 🔆 밝기: 광자의 수 ; 전자가 많아질 뿐 빨라지지 않음 // 🔆 Brightness: number of photons ; more electrons, not faster ones
! 빛을 밝게 해도 전자의 최대 에너지는 그대로예요. // Brighter light does not raise the electrons' maximum energy.
1 400 nm => 1240 ÷ 400 = 3.1 eV // 400 nm => 1240 ÷ 400 = 3.1 eV
2 일함수 2.3 eV에 400 nm => 3.1 − 2.3 = 0.8 eV // 400 nm on work function 2.3 eV => 3.1 − 2.3 = 0.8 eV
3 같은 금속에 밝은 620 nm => 2.0 < 2.3 eV → 안 나와요 // Bright 620 nm, same metal => 2.0 < 2.3 eV → none come out
#4
= 물질도 파동: λ = {h|mv} // Matter is a wave too: λ = {h|mv}
- 🔬 작은 것: 전자: 파장이 원자 크기쯤 ; 파동성이 보임 // 🔬 Small things: electron: wavelength about an atom ; wave effects show
- ⚾ 큰 것: 파장이 너무 짧음 ; 파동성이 안 보임 // ⚾ Big things: wavelength far too short ; no wave effects seen
- 🌫️ 불확정성: ΔxΔp ≥ {h|4π} ; 위치가 또렷하면 운동량이 흐릿 // 🌫️ Uncertainty: ΔxΔp ≥ {h|4π} ; sharp position, blurry momentum
! 불확정성은 기계 탓이 아니라 자연의 성질이에요. // Uncertainty is nature itself, not a poor instrument.
1 전자 2.0 × 10^6 m/s => 3.6 × 10^-10 m, 원자 크기 // Electron at 2.0 × 10^6 m/s => 3.6 × 10^-10 m, atom-sized
2 0.15 kg 공, 40 m/s => 1.1 × 10^-34 m → 못 봐요 // 0.15 kg ball, 40 m/s => 1.1 × 10^-34 m → cannot be seen
3 전자 현미경 => 파장이 훨씬 짧아 더 작은 것을 구별해요 // Electron microscope => Much shorter wavelength shows smaller things
#5
= 쿼크와 렙톤, 그리고 힘을 나르는 입자 // Quarks, leptons and the carriers of force
- 🧱 물질: 양성자 uud = +1 ; 중성자 udd = 0 ; 렙톤: 전자, 중성미자 // 🧱 Matter: proton uud = +1 ; neutron udd = 0 ; leptons: electron, neutrino
- 📜 두 가정: 관성 기준틀마다 물리 법칙이 같음 ; 빛의 속력도 같음 // 📜 Two postulates: same laws in every inertial frame ; same speed of light
- 🛰️ 증거: 마이컬슨-몰리 ; 뮤온 ; GPS의 시간 고치기 // 🛰️ Evidence: Michelson–Morley ; muons ; GPS time corrections
! 빛에는 속도를 더하지 않아요. 0.5c로 날며 쏘아도 c예요. // Do not add speeds to light. Fired at 0.5c, it is still c.
1 중성자의 전하 => ⅔ − ⅓ − ⅓ = 0 // Charge of a neutron => ⅔ − ⅓ − ⅓ = 0
2 베타 붕괴의 쿼크 => d → u, W⁻를 거쳐 전자 + 반중성미자 // Quarks in beta decay => d → u; via W⁻, electron + antineutrino
3 0.5c 우주선이 앞으로 쏜 빛 => 땅에서도 c // Light fired ahead from a 0.5c ship => Still c from the ground
`);
