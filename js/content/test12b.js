/* 그림 시험 문제 Grade 12 물리·지구우주 */
(window.TST = window.TST || []).push(String.raw`
@sph4u-b
#1
~vec 4 0 40 N [동쪽~east] ; 0 3 30 N [북쪽~north] ; = [합력~net force]
? 두 힘의 합력의 크기와 방향은? // What are the size and direction of the net force?
> 50 N [E37°N] | 70 N [E37°N] | 50 N [E53°N] | 10 N [E37°N]
- √(40² + 30²) = 50 N, tan⁻¹(30/40) = 37°. // √(40² + 30²) = 50 N and tan⁻¹(30/40) = 37°.
wA 셋째 힘을 더해 물체가 평형을 이루려면 그 힘의 크기와 방향은 어떠해야 하는지, 성분을 써서 구하세요. // A third force puts the object in equilibrium. Find its size and direction using components.
+ 서쪽 40 N, 남쪽 30 N의 성분이 필요하다 // It needs components of 40 N west and 30 N south
+ 크기 50 N // Size 50 N
+ 방향 [W37°S] // Direction [W37°S]
#2
~ramp 30 ; mg sin 30° ; F_N ; m = 5.0 kg, [마찰 없음~no friction]
? 상자의 가속도의 크기는? (g = 9.8 m/s²) // What is the size of the box's acceleration? (g = 9.8 m/s²)
> 4.9 m/s² | 9.8 m/s² | 8.5 m/s² | 24.5 m/s²
- a = g sin 30° = 4.9 m/s². 질량은 지워져요. // a = g sin 30° = 4.9 m/s². The mass cancels.
wA 마찰 계수가 0.20일 때의 가속도를 구하세요. (cos 30° = 0.866) // Find the acceleration if μ = 0.20. (cos 30° = 0.866)
+ F_N = mg cos 30° = 42 N // F_N = mg cos 30° = 42 N
+ a = g(sin 30° − 0.20 cos 30°) // a = g(sin 30° − 0.20 cos 30°)
+ 3.2 m/s² // 3.2 m/s²
#3
~gr v² (m²/s²) ; [구심력 (N)~centripetal force (N)] ; 0,0 4,8 8,16 12,24 16,32
? 반지름이 0.50 m일 때 물체의 질량은? // The radius is 0.50 m. What is the mass of the object?
> 1.0 kg | 2.0 kg | 4.0 kg | 0.50 kg
- 기울기 = m/r = 2.0 이므로 m = 2.0 × 0.50 = 1.0 kg. // The slope is m/r = 2.0, so m = 2.0 × 0.50 = 1.0 kg.
wC0 원운동을 하는 물체가 속력이 일정해도 가속하는 까닭과, 줄이 끊어지면 가는 방향을 쓰세요. // Explain why an object in uniform circular motion accelerates at constant speed, and which way it goes if the string breaks.
+ 속도의 방향이 계속 바뀐다 // The direction of its velocity keeps changing
+ 가속도는 중심을 향한다 // The acceleration points to the centre
+ 끊어지면 원의 접선 방향으로 곧게 간다 // It moves in a straight line along the tangent
#4
~tab [엘리베이터~Elevator] | [체중계 (N)~Scale reading (N)] ; [멈춤~At rest] | 600 ; P | 720 ; Q | 480
? P일 때 엘리베이터의 운동은? // What is the elevator doing at P?
> [위쪽으로 가속한다~accelerating upward] | [아래쪽으로 가속한다~accelerating downward] | [일정한 속도로 올라간다~rising at constant speed] | [자유 낙하한다~in free fall]
- 체중계의 힘이 무게보다 크면 알짜힘이 위쪽이에요. // A reading above the weight means the net force is upward.
wT P에서의 가속도를 구하고, 엘리베이터 안의 사람이 느끼는 겉보기 힘을 비관성계로 설명하세요. (g = 9.8 m/s²) // Find the acceleration at P, and explain the apparent force felt inside as a non-inertial frame. (g = 9.8 m/s²)
+ m = 600 ÷ 9.8 = 61 kg // m = 600 ÷ 9.8 = 61 kg
+ a = 120 ÷ 61 = 2.0 m/s² 위쪽 // a = 120 ÷ 61 = 2.0 m/s² up
+ 가속하는 틀에서는 가속 반대 방향으로 겉보기 힘이 나타난다 // In an accelerating frame an apparent force appears opposite to the acceleration
#5
~tab [회전 놀이기구~Ride] | [반지름~Radius] | [주기~Period] ; A | 4.0 m | 4.0 s ; B | 8.0 m | 4.0 s ; C | 4.0 m | 2.0 s
? 구심 가속도가 가장 큰 것은? // Which ride has the greatest centripetal acceleration?
> C | A | B | [모두 같다~all the same]
- a = 4π²r/T². 주기가 절반이면 4배, 반지름이 2배이면 2배예요. // a = 4π²r/T². Half the period gives 4 times, double the radius gives 2 times.
wA A의 구심 가속도와 진동수를 구하세요. // Find the centripetal acceleration and the frequency of ride A.
+ a = 4π²(4.0) ÷ 4.0² // a = 4π²(4.0) ÷ 4.0²
+ 9.9 m/s² // 9.9 m/s²
+ f = 1 ÷ 4.0 = 0.25 Hz // f = 1 ÷ 4.0 = 0.25 Hz
@sph4u-c
#1
~gr [늘어난 길이 (m)~stretch (m)] ; [힘 (N)~force (N)] ; 0,0 0.1,20 0.2,40 0.3,60 0.4,80
? 0.30 m 늘어난 용수철에 저장된 에너지는? // How much energy is stored when the spring is stretched 0.30 m?
> 9.0 J | 18 J | 60 J | 200 J
- 그래프 아래의 넓이: ½ × 0.30 × 60 = 9.0 J. // The area under the graph is ½ × 0.30 × 60 = 9.0 J.
wA 이 용수철을 0.40 m 눌렀다가 놓아 0.50 kg의 공을 쏘았습니다. 공의 속력을 구하세요. (마찰 없음) // The spring is compressed 0.40 m and launches a 0.50 kg ball. Find its speed. (No friction)
+ k = 200 N/m // k = 200 N/m
+ ½(200)(0.40)² = 16 J // ½(200)(0.40)² = 16 J
+ v = √(2 × 16 ÷ 0.50) = 8.0 m/s // v = √(2 × 16 ÷ 0.50) = 8.0 m/s
#2
~gr [시간 (s)~time (s)] ; [위치 (cm)~position (cm)] ; ~0,6 0.5,0 1,-6 1.5,0 2,6 2.5,0 3,-6 3.5,0 4,6
? 물체의 속력이 가장 큰 때는? // At which time is the object's speed greatest?
> 0.5 s | 0 s | 1.0 s | 2.0 s
- 용수철이 달린 물체는 끝에서 순간 멈추고 에너지가 모두 용수철에 있어요. 가운데(위치 0)에서는 용수철이 늘어나지 않아 에너지가 모두 운동 에너지이므로 가장 빨라요. // At the ends the object stops for an instant and all the energy is in the spring. In the middle (position 0) the spring is not stretched, so all of it is kinetic energy and the object is fastest.
wA 주기와 진폭을 읽고, 질량이 0.50 kg일 때 용수철 상수를 구하세요. // Read the period and amplitude, and find the spring constant for a mass of 0.50 kg.
+ T = 2.0 s, 진폭 6 cm // T = 2.0 s, amplitude 6 cm
+ k = 4π²m ÷ T² // k = 4π²m ÷ T²
+ 4.9 N/m // 4.9 N/m
#3
~gr [시간 (ms)~time (ms)] ; [힘 (N)~force (N)] ; 0,0 2,3000 4,0
? 야구공이 받은 충격량은? // What impulse does the baseball receive?
> 6.0 N·s | 12 N·s | 6000 N·s | 3.0 N·s
- 삼각형의 넓이: ½ × 0.004 s × 3000 N = 6.0 N·s. // The area of the triangle is ½ × 0.004 s × 3000 N = 6.0 N·s.
wC 에어백이 다치는 정도를 줄이는 까닭을 충격량으로 설명하세요. // Use impulse to explain how an airbag reduces injury.
+ 운동량의 변화(충격량)는 에어백이 있어도 같다 // The change in momentum (impulse) is the same with or without it
+ 멈추는 시간이 길어진다 // The stopping time is longer
+ FΔt = Δp 이므로 힘이 작아진다 // Since FΔt = Δp, the force is smaller
#4
~carts 2.0 kg | 6.0 m/s ; 4.0 kg | 0 m/s
? 두 수레가 부딪쳐 붙었습니다. 함께 움직이는 속력은? // The carts collide and stick together. What is their speed?
> 2.0 m/s | 3.0 m/s | 6.0 m/s | 1.0 m/s
- 2.0 × 6.0 = (2.0 + 4.0)v 이므로 v = 2.0 m/s. // 2.0 × 6.0 = (2.0 + 4.0)v, so v = 2.0 m/s.
wT 충돌 전후의 운동 에너지를 비교해 탄성 충돌인지 판단하세요. // Compare the kinetic energy before and after, and decide whether the collision was elastic.
+ 전: ½(2.0)(6.0)² = 36 J // Before: ½(2.0)(6.0)² = 36 J
+ 뒤: ½(6.0)(2.0)² = 12 J // After: ½(6.0)(2.0)² = 12 J
+ 24 J을 잃었으므로 비탄성 충돌이다 // 24 J is lost, so it is inelastic
#5
~vec 3 1.5 A ; 3 -1.5 B ; = [충돌 전 운동량~momentum before]
? 정지한 공에 부딪친 뒤 두 공이 A와 B로 움직였습니다. 옳은 설명은? // A ball hits a ball at rest and they leave with momenta A and B. Which is correct?
> [A와 B의 수직 성분은 크기가 같고 반대이다~The perpendicular components of A and B are equal and opposite] | [A와 B의 크기를 더하면 처음의 크기이다~The sizes of A and B add to the original size] | [운동량은 보존되지 않는다~Momentum is not conserved] | [B의 운동량은 0이다~B has zero momentum]
- 처음에 수직 성분이 0이었으므로 뒤에도 합이 0이에요. // The perpendicular momentum was zero before, so it adds to zero after.
wC0 베타 붕괴에서 전자의 에너지가 예상보다 작았던 자료가 중성미자의 발견으로 이어진 과정을 쓰세요. // Explain how missing energy in beta decay led to the discovery of the neutrino.
+ 전자의 에너지와 운동량만으로는 보존 법칙이 맞지 않았다 // Energy and momentum did not balance with the electron alone
+ 파울리가 보이지 않는 중성 입자를 제안했다 // Pauli proposed an unseen neutral particle
+ 나중에 실험으로 찾아냈다 // It was later detected by experiment
@sph4u-d
#1
~gr [지구 중심에서 거리 (지구 반지름)~distance from Earth's centre (Earth radii)] ; g (N/kg) ; ~1,9.8 1.5,4.36 2,2.45 3,1.09 4,0.61 5,0.39
? 거리가 2배가 되면 g는? // What happens to g when the distance doubles?
> [{1|4}이 된다~becomes {1|4}] | [{1|2}이 된다~becomes {1|2}] | [2배가 된다~doubles] | [변하지 않는다~stays the same]
- 9.8에서 2.45로 줄어 역제곱 법칙을 따라요. // It drops from 9.8 to 2.45, following the inverse square law.
wC 국제우주정거장(중심에서 약 1.06배 거리)에서 사람이 떠 있는 까닭을 g의 값을 써서 설명하세요. // Astronauts on the space station (about 1.06 Earth radii out) float. Explain why, using the value of g there.
+ g는 약 8.7 N/kg으로 0이 아니다 // g is about 8.7 N/kg, not zero
+ 정거장과 사람이 함께 자유 낙하하며 돈다 // The station and astronauts are in free fall together
+ 그래서 바닥이 사람을 밀지 않는다 // So the floor does not push on them
#2
~draw field
? 두 전하의 한가운데에서 전기장의 방향은? // What is the direction of the electric field midway between the charges?
> [오른쪽, − 전하 쪽~right, toward the − charge] | [왼쪽, + 전하 쪽~left, toward the + charge] | [위쪽~up] | [0이라 방향이 없다~zero, no direction]
- + 전하는 밀고 − 전하는 끌어, 두 장이 같은 방향으로 더해져요. // The + pushes and the − pulls, so both fields point the same way.
wA 전하가 각각 +2.0 μC, −2.0 μC이고 거리가 0.30 m일 때 힘의 크기와 종류를 구하세요. (k = 8.99 × 10^9) // The charges are +2.0 μC and −2.0 μC, 0.30 m apart. Find the size and type of the force. (k = 8.99 × 10^9)
+ F = kq₁q₂ ÷ r² 에 바르게 넣었다 // Correct substitution in F = kq₁q₂ ÷ r²
+ 0.40 N // 0.40 N
+ 끌어당기는 힘 // Attractive
#3
~gr [판 사이의 위치 (cm)~position between plates (cm)] ; [전위 (V)~potential (V)] ; 0,0 1,100 2,200 3,300 4,400
? 두 판 사이의 전기장의 세기는? // What is the electric field strength between the plates?
> 1.0 × 10^4 V/m | 100 V/m | 400 V/m | 16 V/m
- 400 V ÷ 0.040 m = 1.0 × 10^4 V/m. // 400 V ÷ 0.040 m = 1.0 × 10^4 V/m.
wA 이 판 사이에 질량 3.2 × 10^(−15) kg인 기름방울이 떠 있습니다. 전하와 남는 전자의 수를 구하세요. (g = 9.8, e = 1.6 × 10^(−19) C) // An oil drop of mass 3.2 × 10^(−15) kg hangs still between these plates. Find its charge and the number of extra electrons. (g = 9.8, e = 1.6 × 10^(−19) C)
+ qE = mg 로 놓았다 // Sets qE = mg
+ q = 3.1 × 10^(−18) C // q = 3.1 × 10^(−18) C
+ 약 20개 // About 20 electrons
#4
~tab [입자~Particle] | [전하~Charge] | [질량~Mass] | [속력~Speed] ; P | +e | m | v ; Q | +e | 2m | v ; R | +2e | m | v
? 같은 자기장에 수직으로 들어갈 때 가장 큰 원을 그리는 것은? // The particles enter the same magnetic field at right angles. Which moves in the largest circle?
> Q | P | R | [모두 같다~all the same]
- r = mv ÷ (qB) 이므로 질량이 큰 Q가 가장 커요. // r = mv ÷ (qB), so Q, with the larger mass, has the largest radius.
wC0 자기력이 입자의 속력을 바꾸지 않는 까닭과, 질량 분석기가 이 자료를 쓰는 방법을 쓰세요. // Explain why the magnetic force does not change the speed, and how a mass spectrometer uses this idea.
+ 힘이 늘 속도에 수직이다 // The force is always perpendicular to the velocity
+ 그래서 일을 하지 않는다 // So it does no work
+ 반지름을 재면 전하와 속력을 알 때 질량을 구할 수 있다 // Measuring the radius gives the mass if charge and speed are known
#5
~tab [힘~Force] | [상대적인 세기~Relative strength] | [미치는 거리~Range] ; A | 1 | 10^(−15) m ; B | 10^(−2) | [무한~infinite] ; C | 10^(−6) | 10^(−18) m ; D | 10^(−38) | [무한~infinite]
? 양성자들이 서로 밀어내는데도 핵이 흩어지지 않게 하는 힘은? // Which force holds the nucleus together even though protons repel?
> [A (강한 핵력)~A (strong nuclear)] | [B (전자기력)~B (electromagnetic)] | [C (약한 핵력)~C (weak nuclear)] | [D (중력)~D (gravitational)]
- 아주 짧은 거리에서 전자기력보다 약 100배 세요. // At very short range it is about 100 times stronger than the electromagnetic force.
wC D가 가장 약한데도 행성의 운동을 지배하는 까닭과, C가 일으키는 현상을 쓰세요. // Explain why D controls the motion of planets although it is the weakest, and name a process caused by C.
+ A와 C는 미치는 거리가 아주 짧다 // A and C have extremely short ranges
+ 큰 물체는 전기적으로 중성이고 중력은 늘 더해진다 // Large objects are neutral, while gravity always adds up
+ C: 베타 붕괴 // C: beta decay
@sph4u-e
#1
~draw slits
? 슬릿 사이의 간격을 좁히면 밝은 무늬 사이의 간격은? // What happens to the fringe spacing if the slits are moved closer together?
> [넓어진다~increases] | [좁아진다~decreases] | [변하지 않는다~stays the same] | [무늬가 사라진다~the fringes vanish]
- Δx = Lλ ÷ d 이므로 d가 작을수록 넓어져요. // Δx = Lλ ÷ d, so a smaller d gives wider spacing.
wA λ = 600 nm, d = 0.20 mm, L = 1.5 m일 때 무늬 간격을 구하고, 파란 빛으로 바꾸면 어떻게 되는지 쓰세요. // For λ = 600 nm, d = 0.20 mm and L = 1.5 m, find the fringe spacing, and state the effect of using blue light.
+ Δx = 1.5 × 600 × 10^(−9) ÷ (0.20 × 10^(−3)) // Δx = 1.5 × 600 × 10^(−9) ÷ (0.20 × 10^(−3))
+ 4.5 mm // 4.5 mm
+ 파장이 짧아 간격이 좁아진다 // Shorter wavelength, so the spacing is smaller
#2
~tab [점~Point] | [경로 차~Path difference] ; P | 0 ; Q | 0.5λ ; R | 1.0λ ; S | 1.5λ
? 어두운 무늬가 생기는 점은? // Which points are dark?
> [Q와 S~Q and S] | [P와 R~P and R] | [P와 Q~P and Q] | [R과 S~R and S]
- 경로 차가 반 파장의 홀수 배이면 마루와 골이 만나 상쇄돼요. // A path difference of an odd number of half-wavelengths makes crests meet troughs.
wC R이 밝은 까닭을 쓰고, 영의 실험이 빛의 성질에 대해 보여 준 것을 쓰세요. // Explain why R is bright, and what Young's experiment showed about light.
+ 정확히 한 파장 차이라 마루끼리 만난다 // The waves differ by one whole wavelength, so crests meet crests
+ 보강 간섭이 일어난다 // Constructive interference occurs
+ 간섭은 파동의 성질이므로 빛이 파동임을 보였다 // Interference is a wave property, so light behaves as a wave
#3
~gr [두 편광판 사이의 각 (°)~angle between polarizers (°)] ; [지나간 빛 (%)~light transmitted (%)] ; ~0,100 15,93 30,75 45,50 60,25 75,7 90,0
? 둘째 편광판을 지난 빛이 25%가 되는 각은? // At what angle does the second polarizer transmit 25% of the light?
> 60° | 30° | 45° | 90°
- 25%에서 곡선을 찾아 내려오면 60°예요. cos² 60° = 0.25와 맞아요. // Read from 25% down to 60°. It matches cos² 60° = 0.25.
wC 편광이 빛이 횡파임을 보여 주는 까닭과, 편광 선글라스가 물의 눈부심을 줄이는 까닭을 쓰세요. // Explain why polarization shows light is transverse, and how polarized sunglasses reduce glare from water.
+ 종파는 떨리는 방향이 하나뿐이라 편광되지 않는다 // Longitudinal waves cannot be polarized
+ 물에서 반사된 빛은 대부분 수평으로 편광된다 // Light reflected from water is mostly horizontally polarized
+ 선글라스는 세로 방향의 빛만 지나가게 한다 // The sunglasses pass only vertical vibration
#4
~tab [비눗막의 위치~Place on soap film] | [두께~Thickness] | [보이는 색~Colour seen] ; [맨 위~top] | [거의 0~almost 0] | [검정~black] ; [가운데~middle] | [얇음~thin] | [파랑~blue] ; [아래~bottom] | [조금 두꺼움~slightly thicker] | [빨강~red]
? 맨 위가 검게 보이는 까닭은? // Why does the very top look black?
> [앞면에서 반사된 빛만 반 파장 뒤집혀 상쇄된다~Only the front reflection is inverted, so the two reflections cancel] | [빛이 없다~There is no light] | [막이 빛을 모두 흡수한다~The film absorbs all light] | [막에 구멍이 있다~There is a hole]
- 두께가 거의 0이면 경로 차는 없지만 위상이 반대라 상쇄돼요. // With almost no thickness there is no path difference, but the phases are opposite.
wA0 안경의 반사 방지 코팅 원리를 설명하고, 얇은 막 간섭의 다른 예를 하나 쓰세요. // Explain how an anti-reflective coating works, and give another example of thin-film interference.
+ 막의 앞면과 뒷면에서 반사된 빛이 상쇄된다 // Light reflected from the two surfaces cancels
+ 두께를 막 속 파장의 {1|4}로 만든다 // The thickness is {1|4} of the wavelength in the film
+ 예: 기름막의 무지개색 // e.g. rainbow colours on an oil slick
#5
~tab [빛~Light] | [파장~Wavelength] | [유리의 굴절률~Index in glass] ; [빨강~Red] | 700 nm | 1.51 ; [초록~Green] | 530 nm | 1.52 ; [보라~Violet] | 400 nm | 1.53
? 프리즘을 지날 때 가장 많이 꺾이는 색은? // Which colour bends the most in a prism?
> [보라~violet] | [빨강~red] | [초록~green] | [모두 같다~all the same]
- 굴절률이 가장 커서 유리에서 가장 느리고 많이 꺾여요. // It has the largest index, so it slows and bends the most.
wA 하늘이 파랗고 저녁노을이 붉은 까닭을 산란으로 설명하세요. // Use scattering to explain why the sky is blue and sunsets are red.
+ 짧은 파장의 빛이 공기 분자에 더 많이 산란된다 // Short wavelengths scatter more from air molecules
+ 사방에서 파란 빛이 눈에 들어온다 // Blue light reaches us from all directions
+ 저녁에는 긴 길을 지나 파란 빛이 빠지고 붉은 빛이 남는다 // At sunset the long path removes blue and leaves red
@sph4u-f
#1
~gr [속력 (c의 배수)~speed (fraction of c)] ; γ ; ~0,1 0.2,1.02 0.4,1.09 0.6,1.25 0.8,1.67 0.9,2.29
? 0.80c로 나는 우주선에서 3.0년이 흐르면 지구에서는 약 몇 년인가? // 3.0 years pass on a ship moving at 0.80c. About how many years pass on Earth?
> 5.0 | 1.8 | 3.0 | 8.0
- γ = 1.67 이므로 3.0 × 1.67 = 5.0년이에요. // γ = 1.67, so 3.0 × 1.67 = 5.0 years.
wC 특수 상대성 이론의 두 가설을 쓰고, 일상에서 시간 지연을 느끼지 못하는 까닭을 그래프로 설명하세요. // State the two postulates of special relativity, and use the graph to explain why we do not notice time dilation in daily life.
+ 물리 법칙은 모든 관성계에서 같다 // The laws of physics are the same in all inertial frames
+ 진공에서 빛의 속력은 누구에게나 같다 // The speed of light in a vacuum is the same for everyone
+ 느린 속력에서는 γ가 거의 1이다 // At low speeds γ is almost 1
#2
~tab [입자~Particle] | [질량 (u)~Mass (u)] ; 2 [양성자~protons] | 2.0146 ; 2 [중성자~neutrons] | 2.0173 ; [헬륨 핵~helium nucleus] | 4.0015
? 핵이 만들어질 때 줄어든 질량은? // What is the mass defect when the nucleus forms?
> 0.0304 u | 4.0319 u | 0.0027 u | 8.0334 u
- 2.0146 + 2.0173 − 4.0015 = 0.0304 u. // 2.0146 + 2.0173 − 4.0015 = 0.0304 u.
wA 1 u가 931.5 MeV일 때 결합 에너지와 핵자 하나마다의 결합 에너지를 구하세요. // With 1 u = 931.5 MeV, find the binding energy and the binding energy per nucleon.
+ 0.0304 × 931.5 // 0.0304 × 931.5
+ 28.3 MeV // 28.3 MeV
+ 핵자 4개로 나누면 7.1 MeV // Divided by 4 nucleons: 7.1 MeV
#3
~gr [진동수 (×10¹⁴ Hz)~frequency (×10¹⁴ Hz)] ; [광전자의 최대 운동 에너지 (eV)~maximum kinetic energy (eV)] ; 0,0 4.4,0 6,0.66 8,1.49 10,2.32 12,3.14
? 이 금속의 문턱 진동수는? // What is the threshold frequency of this metal?
> 4.4 × 10^14 Hz | 6.0 × 10^14 Hz | 12 × 10^14 Hz | 0 Hz
- 문턱 진동수보다 낮은 빛은 광자 하나의 에너지가 모자라 전자를 떼지 못해요. 그래프에서 운동 에너지가 0에서 커지기 시작하는 곳이 그 진동수예요. // Below the threshold frequency, a single photon has too little energy to free an electron. On the graph it is the point where kinetic energy starts to rise from 0.
wC 문턱보다 낮은 진동수의 빛을 아주 밝게 비춰도 전자가 나오지 않습니다. 까닭과, 그래프의 기울기가 뜻하는 것을 쓰세요. // Very bright light below the threshold frees no electrons. Explain why, and state what the slope of the graph represents.
+ 광자 하나의 에너지는 hf이다 // Each photon has energy hf
+ 밝기는 광자의 수만 늘리고, 광자 하나로는 일함수보다 작다 // Brightness only adds photons, and each has less than the work function
+ 기울기는 플랑크 상수 h이다 // The slope is Planck's constant h
#4
~tab [물체~Object] | [질량~Mass] | [속력~Speed] | [드브로이 파장~de Broglie wavelength] ; [전자~Electron] | 9.1 × 10^(−31) kg | 1.0 × 10^6 m/s | 7.3 × 10^(−10) m ; [야구공~Baseball] | 0.15 kg | 40 m/s | 1.1 × 10^(−34) m
? 야구공의 파동 성질을 볼 수 없는 까닭은? // Why do we not see the wave nature of a baseball?
> [파장이 너무 짧다~Its wavelength is far too small] | [파장이 너무 길다~Its wavelength is too long] | [야구공은 파장이 없다~It has no wavelength] | [너무 느리다~It is too slow]
- 핵의 크기(10^(−15) m)보다도 훨씬 짧아 회절을 볼 틈이 없어요. // It is far smaller than even a nucleus (10^(−15) m), so no slit can diffract it.
wA 전자의 파장이 원자 사이의 간격과 비슷한 것을 이용한 실험과 장치를 하나씩 쓰고, 전자의 속력을 2배로 하면 파장이 어떻게 되는지 쓰세요. // The electron's wavelength is close to atomic spacing. Name an experiment and a device that use this, and state the wavelength if the speed doubles.
+ 결정에서 전자의 회절 (데이비슨-거머 실험) // Electron diffraction from a crystal (Davisson–Germer)
+ 전자 현미경 // Electron microscope
+ 절반이 된다 (3.6 × 10^(−10) m) // It halves (3.6 × 10^(−10) m)
#5
~tab [쿼크~Quark] | [전하~Charge] ; [위 (u)~up (u)] | +2/3 e ; [아래 (d)~down (d)] | −1/3 e
? 중성자를 이루는 쿼크는? // Which quarks make up a neutron?
> udd | uud | uuu | ddd
- 2/3 − 1/3 − 1/3 = 0 이 되어야 해요. // The charges must add to zero: 2/3 − 1/3 − 1/3 = 0.
wK 양성자의 쿼크와 전하 계산을 쓰고, 네 가지 게이지 보손 가운데 하나와 그것이 나르는 힘을 쓰세요. // Give the quarks in a proton with the charge calculation, and name one gauge boson and the force it carries.
+ uud // uud
+ 2/3 + 2/3 − 1/3 = +1 // 2/3 + 2/3 − 1/3 = +1
+ 예: 광자, 전자기력 (또는 글루온, 강한 핵력) // e.g. photon, electromagnetic (or gluon, strong)
@ses4u-b
#1
~gr [거리 (Mpc)~distance (Mpc)] ; [멀어지는 속도 (km/s)~recession velocity (km/s)] ; 0,0 100,7000 200,14000 300,21000 400,28000
? 이 자료로 구한 허블 상수는? // What Hubble constant do these data give?
> 70 km/s/Mpc | 7000 km/s/Mpc | 400 km/s/Mpc | 0.014 km/s/Mpc
- 기울기 28 000 ÷ 400 = 70이에요. // The slope is 28 000 ÷ 400 = 70.
wC 이 그래프가 빅뱅 이론을 뒷받침하는 까닭과, 다른 증거 두 가지를 쓰세요. // Explain how this graph supports the Big Bang theory, and give two other pieces of evidence.
+ 은하들이 서로 멀어지므로 과거에는 모여 있었다 // Galaxies are moving apart, so they were once close together
+ 우주 배경 복사 // Cosmic microwave background
+ 수소와 헬륨의 비율 (약 75 : 25) // Ratio of hydrogen to helium (about 75 : 25)
#2
~lab hr
? 뜨겁지만 어두운 별들이 있는 곳은? // Which region has stars that are hot but dim?
> [4 (백색 왜성)~4 (white dwarfs)] | [2 (적색 거성)~2 (red giants)] | [3 (초거성)~3 (supergiants)] | [1 (주계열)~1 (main sequence)]
- H-R도의 왼쪽은 뜨겁고 아래쪽은 어두워요. 뜨거운 별은 1 m²에서 빛을 많이 내는데도 전체가 어두우니 아주 작은 별이에요. 이것이 백색 왜성이에요. // On an H-R diagram, left is hot and down is dim. A hot star gives off a lot of light per square metre, so if it is dim overall it must be very small: a white dwarf.
wT 온도가 비슷한데 2의 별이 주계열의 차가운 별보다 훨씬 밝은 까닭과, 태양이 옮겨 갈 길을 쓰세요. // Stars at 2 are as cool as some main-sequence stars but far brighter. Explain why, and give the Sun's future path.
+ 크기(표면적)가 훨씬 크다 // They are much larger (more surface area)
+ 태양은 1에서 2로 간다 // The Sun will move from 1 to 2
+ 그 뒤 4가 된다 // Then it ends at 4
#3
~flow ☀️ [무거운 별~Massive star] > 🔴 [초거성~Supergiant] > 💥 X > 🕳️ Y
? X에서 일어나는 일은? // What happens at X?
> [초신성 폭발~a supernova] | [행성상 성운~a planetary nebula] | [별의 탄생~star birth] | [일식~an eclipse]
- 핵이 무너지며 폭발해요. // The core collapses and the star explodes.
wC Y가 중성자별이 되거나 블랙홀이 되는 기준과, X가 우리 몸의 원소와 이어지는 까닭을 쓰세요. // State what decides whether Y is a neutron star or a black hole, and how X is linked to elements in our bodies.
+ 남은 핵의 질량이 약 3배 태양 질량보다 작으면 중성자별 // Neutron star if the remaining core is below about 3 solar masses
+ 더 크면 블랙홀 // Black hole if it is larger
+ 초신성이 무거운 원소를 만들고 퍼뜨린다 // Supernovae make and spread heavy elements
#4
~tab [별~Star] | [연주 시차 (″)~Parallax (″)] | [겉보기 등급~Apparent magnitude] ; A | 0.50 | 1.0 ; B | 0.10 | 1.0 ; C | 0.05 | 4.0
? 실제로 더 밝은 별은 A와 B 가운데 어느 것이며 까닭은? // Which star is truly brighter, A or B, and why?
> [B, 더 먼데 같은 밝기로 보인다~B, it is farther but looks equally bright] | [A, 더 가깝다~A, it is closer] | [둘이 같다~they are equal] | [A, 시차가 크다~A, its parallax is larger]
- 빛은 거리가 멀수록 퍼져서 어둡게 보여요. A는 2 pc, B는 10 pc로 5배 먼데도 같은 밝기로 보이니 B가 실제로는 5² = 25배 밝아요. // Light spreads out and looks dimmer with distance. A is at 2 pc and B at 10 pc, 5 times as far, yet they look equally bright. So B is really 5² = 25 times brighter.
wA C까지의 거리를 pc와 광년으로 구하고, 시차를 멀리 있는 은하에 쓰지 못하는 까닭을 쓰세요. (1 pc = 3.26 광년) // Find the distance to C in parsecs and light-years, and explain why parallax cannot be used for distant galaxies. (1 pc = 3.26 ly)
+ 1 ÷ 0.05 = 20 pc // 1 ÷ 0.05 = 20 pc
+ 약 65광년 // About 65 light-years
+ 시차가 너무 작아 잴 수 없다 // The angle is too small to measure
#5
~tab [망원경~Telescope] | [파장~Band] | [땅에서 관측~Works from the ground] ; A | [전파~radio] | [예~yes] ; B | [X선~X-ray] | [아니요~no] ; C | [가시광선~visible] | [맑은 밤에~on clear nights]
? B를 우주에 두어야 하는 까닭은? // Why must B be placed in space?
> [대기가 X선을 흡수한다~The atmosphere absorbs X-rays] | [X선은 우주에만 있다~X-rays exist only in space] | [땅이 너무 춥다~The ground is too cold] | [X선이 너무 느리다~X-rays are too slow]
- 대기는 X선과 감마선, 많은 자외선을 막아요. // The atmosphere blocks X-rays, gamma rays and much ultraviolet.
wA 먼지 구름 속에서 태어나는 별을 보려면 어떤 파장이 좋은지와 까닭, 망원경의 지름을 크게 하는 좋은 점을 쓰세요. // Which band is best for seeing stars forming inside dust clouds, and why? Give an advantage of a larger telescope.
+ 적외선 // Infrared
+ 긴 파장이 먼지를 지나간다 // Longer wavelengths pass through dust
+ 빛을 더 모으거나 더 자세히 볼 수 있다 // It gathers more light or shows finer detail
@ses4u-c
#1
~tab [행성~Planet] | [거리 (AU)~Distance (AU)] | [밀도 (g/cm³)~Density (g/cm³)] ; [수성~Mercury] | 0.39 | 5.4 ; [지구~Earth] | 1.0 | 5.5 ; [목성~Jupiter] | 5.2 | 1.3 ; [토성~Saturn] | 9.5 | 0.7
? 안쪽 행성의 밀도가 큰 까닭은? // Why are the inner planets denser?
> [태양 가까이는 뜨거워 암석과 금속만 굳었다~It was hot near the Sun, so only rock and metal condensed] | [안쪽 행성이 더 크다~The inner planets are larger] | [태양이 안쪽 행성을 눌렀다~The Sun squeezed them] | [바깥 행성은 비어 있다~The outer planets are hollow]
- 서리선 바깥에서는 얼음도 굳어 큰 핵이 기체를 끌어모았어요. // Beyond the frost line ice also condensed, and large cores pulled in gas.
wC0 태양계가 원반 모양이고 행성이 같은 방향으로 도는 까닭을 성운설로 설명하세요. // Use the nebular theory to explain why the solar system is flat and the planets orbit the same way.
+ 돌던 가스와 먼지 구름이 중력으로 오그라들었다 // A rotating cloud of gas and dust contracted under gravity
+ 빨리 돌면서 납작한 원반이 되었다 // It spun faster and flattened into a disk
+ 행성이 그 원반에서 만들어져 같은 방향으로 돈다 // Planets formed in that disk, so they share its direction
#2
~gr [평균 거리 a (AU)~average distance a (AU)] ; [주기 T (년)~period T (years)] ; ~0,0 1,1 2,2.83 3,5.2 4,8 5,11.2
? 4 AU에 있는 소행성의 주기는? // What is the period of an asteroid at 4 AU?
> [8년~8 years] | [4년~4 years] | [16년~16 years] | [2년~2 years]
- T² = 4³ = 64 이므로 T = 8년이에요. // T² = 4³ = 64, so T = 8 years.
wC0 혜성이 태양 가까이에서 빠르고 멀리서 느린 까닭을 케플러의 제2법칙과 에너지로 설명하세요. // Use Kepler's second law and energy to explain why a comet moves fast near the Sun and slowly far away.
+ 같은 시간에 같은 넓이를 쓸고 지나간다 // It sweeps equal areas in equal times
+ 가까우면 짧은 거리라 더 빨리 가야 한다 // Close in the radius is short, so it must move faster
+ 가까워질 때 중력 위치 에너지가 운동 에너지로 바뀐다 // Gravitational potential energy becomes kinetic as it approaches
#3
~tab [천체~Object] | [지름~Diameter] | [부딪치는 간격~Average time between impacts] ; A | 4 m | [약 1년~about 1 year] ; B | 50 m | [약 1000년~about 1000 years] ; C | 10 km | [약 1억 년~about 100 million years]
? 자료가 보여 주는 관계는? // What relationship do the data show?
> [클수록 드물게 부딪친다~Larger objects hit less often] | [클수록 자주 부딪친다~Larger objects hit more often] | [크기와 상관없다~Size does not matter] | [작은 것은 부딪치지 않는다~Small objects never hit]
- 큰 천체는 수가 적어 부딪칠 일이 드물어요. // Large objects are fewer, so impacts are rare.
wA C 크기의 충돌이 공룡의 멸종과 이어진다는 증거 하나와, 소행성의 길을 바꾸는 방법 하나를 쓰세요. // Give one piece of evidence linking a C-sized impact to the dinosaur extinction, and one way to deflect an asteroid.
+ 이리듐이 많은 층이나 칙술루브 구덩이 // The iridium-rich layer or the Chicxulub crater
+ 그 시기가 약 6600만 년 전 멸종과 맞는다 // Its age matches the extinction about 66 million years ago
+ 우주선을 부딪쳐 길을 바꾼다 (예: DART) // Hit it with a spacecraft (e.g. DART)
#4
~tab [행성~Planet] | [별까지~Distance from star] | [평균 온도~Average temperature] | [대기~Atmosphere] ; X | 0.05 AU | 1200 °C | [수소~hydrogen] ; Y | 1.0 AU | 15 °C | [질소와 산소~nitrogen, oxygen] ; Z | 6.0 AU | −150 °C | [거의 없음~almost none]
? 별이 태양과 비슷할 때 생명체가 살 만한 행성은? // The star is like the Sun. Which planet is most likely to be habitable?
> Y | X | Z | [X와 Z~X and Z]
- 액체 물이 있을 수 있는 온도와 대기를 갖췄어요. // It has a temperature that allows liquid water, and an atmosphere.
wA0 유로파처럼 태양에서 먼 위성이 생명체를 찾을 곳으로 꼽히는 까닭과, 외계 행성을 찾는 방법 하나를 쓰세요. // Explain why Europa, far from the Sun, is a target in the search for life, and describe one way to find exoplanets.
+ 얼음 밑에 액체 바다가 있을 것으로 본다 // It probably has a liquid ocean under the ice
+ 목성의 조석력이 열을 준다 // Tidal forces from Jupiter provide heat
+ 별의 밝기가 줄어드는 것을 본다 (통과법) // Watch for a dip in starlight (transit method)
#5
~tab [조건~Test] | [지구~Earth] | [명왕성~Pluto] ; [태양을 돈다~Orbits the Sun] | [예~yes] | [예~yes] ; [둥글다~Is round] | [예~yes] | [예~yes] ; [궤도 둘레를 치웠다~Has cleared its orbit] | [예~yes] | ?
? 명왕성이 만족하지 못한 조건은? // Which test does Pluto fail?
> [궤도 둘레를 치웠다~It has cleared its orbit] | [태양을 돈다~It orbits the Sun] | [둥글다~It is round] | [모두 만족한다~It passes all of them]
- 카이퍼 띠의 다른 천체들과 궤도를 함께 써서 왜행성이에요. // It shares its orbit with other Kuiper Belt objects, so it is a dwarf planet.
wA0 만유인력이 구심력이 된다는 식에서 v = √(GM/r)을 이끌어 내고, 먼 행성이 느린 까닭을 쓰세요. // Starting from gravity acting as the centripetal force, derive v = √(GM/r), and explain why distant planets are slower.
+ {GMm|r²} = {mv²|r} // {GMm|r²} = {mv²|r}
+ m과 r을 지워 v² = {GM|r} // Cancel m and r to get v² = {GM|r}
+ r이 클수록 v가 작다 // A larger r gives a smaller v
@ses4u-d
#1
~layers [이암 (삼엽충 없음)~D mudstone] ; [사암~C sandstone] ; [석회암~B limestone] ; [셰일~A shale]
? 뒤집힌 적이 없는 지층입니다. 석회암에 대한 설명으로 옳은 것은? // These layers were never overturned. Which statement about the limestone is correct?
> [셰일보다 젊고 사암보다 오래되었다~younger than the shale, older than the sandstone] | [가장 오래되었다~the oldest layer] | [가장 젊다~the youngest layer] | [사암보다 젊다~younger than the sandstone]
- 누중의 법칙: 아래로 갈수록 오래되었어요. // Superposition: deeper layers are older.
wT 화성암 맥이 셰일, 석회암, 사암을 자르고 이암에서 멈춥니다. 일어난 일의 순서를 까닭과 함께 쓰세요. // An igneous dike cuts the shale, limestone and sandstone but stops at the mudstone. Give the order of events with reasons.
+ 셰일, 석회암, 사암이 차례로 쌓였다 // Shale, limestone and sandstone were deposited in order
+ 그 뒤 맥이 뚫고 들어왔다 (관입의 법칙) // Then the dike intruded (cross-cutting relationships)
+ 마지막으로 이암이 쌓였다 // The mudstone was deposited last
#2
~gr [시간 (백만 년)~time (million years)] ; [모원소 (%)~parent isotope (%)] ; ~0,100 700,50 1400,25 2100,12.5 2800,6.25
? 모원소와 딸원소가 1 : 3인 암석의 나이는? // A rock has a parent to daughter ratio of 1 : 3. How old is it?
> [14억 년~1400 million years] | [7억 년~700 million years] | [21억 년~2100 million years] | [28억 년~2800 million years]
- 1 : 3이면 전체 4 가운데 모원소가 1이라 25%가 남았어요. 100% → 50% → 25%로 반감기가 두 번 지났으니, 그래프에서 25%인 때를 읽으면 14억 년이에요. // A ratio of 1 : 3 means 1 part of 4 is still parent, or 25%. Going 100% → 50% → 25% takes two half-lives, and the graph reaches 25% at 1.4 billion years.
wA 탄소-14(반감기 5730년)로 공룡 화석의 나이를 잴 수 없는 까닭과, 대신 쓰는 방법을 쓰세요. // Explain why carbon-14 (half-life 5730 years) cannot date dinosaur fossils, and what is used instead.
+ 공룡은 6600만 년보다 오래되었다 // Dinosaur fossils are more than 66 million years old
+ 탄소-14는 약 5만 년이면 거의 남지 않는다 // Almost no carbon-14 is left after about 50 000 years
+ 위아래 화산재를 반감기가 긴 원소로 잰다 // Date volcanic ash above and below with a long half-life isotope
#3
~time [5.39억 년 전~539 Ma]: 🐚 [캄브리아기 대폭발~Cambrian explosion] ; [2.52억 년 전~252 Ma]: 💀 X ; [6600만 년 전~66 Ma]: ☄️ Y
? X는 바다 생물의 약 90%가 사라진 사건입니다. X가 나누는 두 시대는? // At X about 90% of marine species died. Which two eras does X separate?
> [고생대와 중생대~Paleozoic and Mesozoic] | [중생대와 신생대~Mesozoic and Cenozoic] | [선캄브리아 시대와 고생대~Precambrian and Paleozoic] | [신생대와 현재~Cenozoic and today]
- 페름기 말 대멸종이에요. Y는 중생대와 신생대를 나눠요. // It is the end-Permian extinction. Y separates the Mesozoic and Cenozoic.
wT 지구의 역사 46억 년을 하루(24시간)로 줄이면 Y는 자정 몇 분 전인지 구하고, 시대의 경계를 대멸종으로 정하는 까닭을 쓰세요. // If Earth's 4600 million years were one 24-hour day, how many minutes before midnight is Y? Explain why eras are divided at mass extinctions.
+ 66 ÷ 4600 × 1440분 // 66 ÷ 4600 × 1440 min
+ 약 21분 전 // About 21 minutes before midnight
+ 그때 화석의 종류가 크게 바뀐다 // Fossils change sharply at those times
#4
~tab [층 (위에서)~Layer (from top)] | [암석~Rock] | [화석이나 구조~Fossil or structure] ; 3 | [셰일~shale] | [깊은 바다 화석~deep-sea fossils] ; 2 | [석회암~limestone] | [산호~coral] ; 1 | [사암~sandstone] | [바닷가 물결 자국~beach ripple marks]
? 아래에서 위로 갈수록 바다의 깊이는 어떻게 변했나? // How did the sea depth change from the bottom layer to the top?
> [깊어졌다~It became deeper] | [얕아졌다~It became shallower] | [변하지 않았다~It did not change] | [바다가 사라졌다~The sea disappeared]
- 바닷가 → 얕은 따뜻한 바다 → 깊은 바다로 바뀌었어요. // It went from beach, to warm shallow sea, to deep sea.
wT 산호 화석이 지금 추운 캐나다 북부에서 나옵니다. 가능한 설명 두 가지를 쓰세요. // Coral fossils are found in Canada's cold north. Give two possible explanations.
+ 대륙이 적도 가까이에서 옮겨 왔다 (판의 이동) // The continent moved from near the equator (plate motion)
+ 그때 지구의 기후가 더 따뜻했다 // Earth's climate was warmer then
@ses4u-e
#1
~tab [광물~Mineral] | [굳기~Hardness] | [조흔색~Streak] | [쪼개짐~Cleavage] | [산~Acid] ; A | 7 | [흼~white] | [없음~none] | [반응 없음~none] ; B | 3 | [흼~white] | [3방향~3 directions] | [거품~fizzes] ; C | 6 | [검정~black] | [없음~none] | [반응 없음~none]
? 방해석(calcite)은? // Which mineral is calcite?
> B | A | C | [모두 아니다~none]
- 굳기 3, 산에 거품이 나면 방해석이에요. // Hardness 3 and fizzing in acid point to calcite.
wT A와 B를 서로 긁으면 어떻게 되는지와, 색보다 조흔색이 믿을 만한 까닭을 쓰세요. // Predict what happens when A and B are scratched together, and explain why streak is more reliable than colour.
+ A가 B를 긁는다 // A scratches B
+ 굳기가 7로 더 크기 때문이다 // Because its hardness is greater (7)
+ 겉색은 불순물로 바뀌지만 가루의 색은 거의 같다 // Surface colour changes with impurities, but the powder colour stays the same
#2
~tab [암석~Rock] | [관찰~Observation] ; A | [큰 결정이 맞물림~large interlocking crystals] ; B | [둥근 모래알이 붙어 있음~rounded grains cemented together] ; C | [어둡고 밝은 줄무늬~light and dark bands]
? 땅속 깊은 곳에서 천천히 식은 암석은? // Which rock cooled slowly deep underground?
> [A (화강암)~A (granite)] | [B (사암)~B (sandstone)] | [C (편마암)~C (gneiss)] | [모두~all of them]
- 천천히 식을수록 결정이 크게 자라요. // Slow cooling lets crystals grow large.
wC B와 C의 암석 종류와 만들어진 과정을 쓰세요. // Classify B and C and describe how each formed.
+ B 퇴적암, C 변성암 // B sedimentary, C metamorphic
+ B: 알갱이가 쌓여 눌리고 붙었다 // B: grains were deposited, compacted and cemented
+ C: 높은 열과 압력으로 광물이 줄지어 늘어섰다 // C: heat and pressure lined up the minerals
#3
~cycle 🌋 [마그마~Magma] > 🪨 1 > 🏖️ [퇴적물~Sediment] > 🧱 2 > 🔥 3
? 1에서 퇴적물이 되는 과정은? // What process turns 1 into sediment?
> [풍화와 침식~weathering and erosion] | [녹음~melting] | [굳음~solidification] | [열과 압력~heat and pressure]
- 1은 화성암이에요. 비, 얼음, 바람이 부숴요. // 1 is igneous rock. Rain, ice and wind break it down.
wC 2와 3의 이름을 쓰고, 순환이 꼭 그림의 차례대로 일어나지는 않는다는 예를 하나 쓰세요. // Name 2 and 3, and give an example showing the cycle does not always follow this order.
+ 2 퇴적암 // 2 sedimentary rock
+ 3 변성암 // 3 metamorphic rock
+ 예: 화성암이 바로 변성암이 된다 // e.g. igneous rock can become metamorphic directly
#4
~bars [구리 1 t을 얻을 때 쓰는 에너지 (GJ)~Energy to produce 1 t of copper (GJ)] ; [광석~Ore]=60 ; [재활용~Recycled]=12
? 재활용하면 에너지를 몇 % 줄일 수 있는가? // By what percentage does recycling reduce the energy used?
> 80% | 20% | 48% | 12%
- (60 − 12) ÷ 60 = 80%예요. // (60 − 12) ÷ 60 = 80%.
wA0 서드베리의 니켈 광산이 지역에 준 좋은 점과 환경 문제, 되살리는 방법을 하나씩 쓰세요. // Give one benefit, one environmental problem and one form of restoration connected to nickel mining in Sudbury.
+ 좋은 점 (예: 일자리) // Benefit (e.g. jobs)
+ 문제 (예: SO₂로 산성비가 내려 나무가 죽었다) // Problem (e.g. SO₂ caused acid rain and killed trees)
+ 되살리기 (예: 석회를 뿌리고 나무를 심었다) // Restoration (e.g. spreading lime and planting trees)
#5
~tab [재료~Material] | [1시간에 스며든 물 (mL)~Water through in 1 h (mL)] ; [자갈~Gravel] | 950 ; [모래~Sand] | 600 ; [점토~Clay] | 5
? 쓰레기 매립지의 바닥에 가장 알맞은 재료는? // Which material is best for lining the bottom of a landfill?
> [점토~clay] | [자갈~gravel] | [모래~sand] | [자갈과 모래~gravel and sand]
- 투수성이 가장 작아 더러운 물이 지하수로 새지 않아요. // It has the lowest permeability, so dirty water does not reach groundwater.
wK0 쇄설성, 화학적, 유기적 퇴적암이 만들어지는 방법과 예를 하나씩 쓰세요. // For clastic, chemical and organic sedimentary rocks, describe how each forms and give an example.
+ 쇄설성: 부서진 알갱이가 붙음, 사암 // Clastic: broken grains cemented, sandstone
+ 화학적: 물이 증발해 남음, 암염 // Chemical: left by evaporating water, rock salt
+ 유기적: 생물의 유해, 석탄 // Organic: remains of living things, coal
@ses4u-f
#1
~gr [깊이 (km)~depth (km)] ; [지진파 속도 (km/s)~seismic wave speed (km/s)] ; [P파~P wave]= 0,6 1000,11.5 2900,13.7 2901,8 5100,10.3 6300,11.3 | [S파~S wave]= 0,3.5 1000,6.4 2900,7.3 2901,0
? S파가 2900 km에서 사라지는 것이 보여 주는 것은? // What does the disappearance of S waves at 2900 km show?
> [외핵은 액체이다~The outer core is liquid] | [외핵은 고체이다~The outer core is solid] | [외핵은 비어 있다~The outer core is empty] | [맨틀은 액체이다~The mantle is liquid]
- S파는 물질을 옆으로 흔들며 나아가요. 액체는 옆으로 밀면 그냥 흘러 버려 흔들림을 전하지 못해요. 그래서 2900 km 아래의 외핵은 액체예요. // S waves shake material sideways. A liquid just flows when pushed sideways and cannot pass the shaking on. So the outer core, below 2900 km, must be liquid.
wK 지구의 네 층을 바깥부터 쓰고, 자기장이 생기는 층과 까닭을 쓰세요. // List Earth's four layers from the outside in, and state which layer produces the magnetic field and why.
+ 지각, 맨틀, 외핵, 내핵 // Crust, mantle, outer core, inner core
+ 외핵 // Outer core
+ 액체 철과 니켈이 움직이며 전류를 만든다 // Moving liquid iron and nickel create electric currents
#2
~lab subduct
? 해양판이 대륙판 밑으로 들어가는 까닭은? // Why does the oceanic plate sink under the continental plate?
> [밀도가 더 크다~It is denser] | [더 두껍다~It is thicker] | [더 뜨겁다~It is hotter] | [더 가볍다~It is lighter]
- 현무암질 해양판이 화강암질 대륙판보다 무거워요. // Basaltic ocean crust is denser than granitic continental crust.
wC 1과 2가 생기는 까닭을 쓰고, 판이 서로 멀어지는 경계의 예를 하나 쓰세요. // Explain how 1 and 2 form, and give an example of a divergent boundary.
+ 1 해구: 판이 휘어 내려가며 깊은 골이 생긴다 // 1 trench: the plate bends down and makes a deep valley
+ 2 화산: 판에서 나온 물이 맨틀을 녹여 마그마가 오른다 // 2 volcano: water from the slab melts the mantle and magma rises
+ 예: 대서양 중앙 해령 // e.g. the Mid-Atlantic Ridge
#3
~gr [진앙까지 거리 (km)~distance to epicentre (km)] ; [걸린 시간 (초)~travel time (s)] ; [P파~P wave]= 0,0 200,33 400,66 600,100 | [S파~S wave]= 0,0 200,58 400,116 600,175
? P파와 S파가 50초 차이로 도착했습니다. 진앙까지의 거리는? // P and S waves arrive 50 s apart. How far away is the epicentre?
> [약 400 km~about 400 km] | [약 200 km~about 200 km] | [약 600 km~about 600 km] | [약 50 km~about 50 km]
- 400 km에서 116 − 66 = 50초예요. // At 400 km the gap is 116 − 66 = 50 s.
wC 진앙의 정확한 위치를 찾는 방법과, 관측소가 적어도 셋 필요한 까닭을 쓰세요. // Describe how to locate the epicentre, and explain why at least three stations are needed.
+ 각 관측소에서 거리를 반지름으로 원을 그린다 // Draw a circle around each station with the distance as radius
+ 두 원은 두 점에서 만난다 // Two circles meet at two points
+ 셋째 원이 한 점을 정한다 // The third circle picks one point
#4
~tab [화산~Volcano] | [실리카~Silica] | [점성~Viscosity] | [기체~Gas] ; A | 52% | [작다~low] | [적다~low] ; B | 64% | [크다~high] | [많다~high]
? 폭발적으로 분출할 화산과 까닭은? // Which volcano erupts explosively, and why?
> [B, 끈적한 마그마가 기체를 가둔다~B, thick magma traps gas] | [A, 마그마가 묽다~A, its magma is runny] | [A, 기체가 적다~A, it has little gas] | [B, 실리카가 적다~B, it has little silica]
- 갇힌 기체의 압력이 커져 터져요. // The trapped gas builds up pressure.
wK A와 B의 화산 모양과 예를 쓰고, 빙하가 남기는 지형 하나와 만들어지는 방법을 쓰세요. // Give the shape and an example of A and B, and describe one landform left by glaciers.
+ A 순상 화산, 하와이 // A shield volcano, Hawaii
+ B 성층 화산, 세인트헬렌스산 // B stratovolcano, Mount St. Helens
+ 빙하 지형 (예: 드럼린, 빙퇴석이 언덕으로 쌓임) // Glacial landform (e.g. drumlin or moraine, piles of till)
#5
~tab [물의 속도 (cm/s)~Water speed (cm/s)] | [옮길 수 있는 가장 큰 알갱이~Largest particle moved] ; 1 | [점토~clay] ; 20 | [모래~sand] ; 200 | [자갈~gravel]
? 강이 호수로 들어가며 느려질 때 가장 먼저 가라앉는 것은? // As a river slows on entering a lake, which particles settle first?
> [자갈~gravel] | [점토~clay] | [모래~sand] | [모두 함께~all together]
- 물이 빠를수록 큰 알갱이도 실어 갈 수 있어요. 느려지면 무거운 자갈부터 내려놓고, 모래, 진흙의 순서로 점점 멀리 가라앉아요. // Faster water can carry larger grains. As it slows it drops the heavy gravel first, then sand, then mud farther and farther out.
wC 이 때문에 삼각주에서 알갱이의 크기가 어떻게 나뉘는지와, 사층리로 알 수 있는 것을 쓰세요. // Describe how particle size is sorted in a delta as a result, and what cross-bedding tells us.
+ 강어귀 가까이에 굵은 알갱이가 쌓인다 // Coarse particles settle near the river mouth
+ 멀리 갈수록 고운 알갱이가 쌓인다 // Finer particles settle farther out
+ 옛 물이나 바람의 방향을 알 수 있다 // It shows the direction of past water or wind
`);
