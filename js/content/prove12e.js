/* 개념 더 깊이와 수식 완전 풀이: SES4U. 쓰는 형식은 js/prove.js 첫머리 */
(globalThis.PROVE = globalThis.PROVE || []).push(String.raw`
@ses4u-b
#1
? 모든 은하가 우리에게서 멀어지면 우리가 우주의 중심인가요? :: 아니에요. 고무줄에 단추를 같은 간격으로 달고 늘이면, 어느 단추에서 봐도 나머지가 다 멀어지고 멀리 있는 단추일수록 빨리 멀어져요. 어느 은하에서 봐도 똑같이 보이므로 중심은 따로 없어요. // If every galaxy recedes from us, are we the centre? :: No. Stretch a rubber band with evenly spaced buttons: from any button, all others move away, the far ones faster. Every galaxy sees the same, so there is no centre.
? 멀어지는 속력은 어떻게 재나요? :: 별빛 속 흡수선은 원소마다 정해진 자리에 있어요. 공간이 늘어나면 빛의 파장도 함께 늘어나 선들이 모두 붉은 쪽으로 밀려요(적색 이동). 얼마나 밀렸는지가 속력을 알려 줘요. // How is recession speed measured? :: Each element's absorption lines have known places. Stretching space stretches the light, so all lines shift toward red (redshift). The size of the shift gives the speed.
= v = H₀d, t ≈ {1|H₀} :: 허블 법칙과 우주의 나이 // Hubble's law and the age of the universe
" 두 배 멀면 두 배 빨리 멀어져요. 그래서 거꾸로 돌리면 모두 같은 때에 만나요. // Twice as far recedes twice as fast, so run backward, everything meets at the same moment.
% 1초에 모든 길이가 h배만큼 늘어남 → 늘어난 길이 = hd // each second every length grows by a fraction h → growth = hd :: 고무줄의 어느 부분이나 같은 비율로 늘어난다고 봐요. 원래 길이 d가 길수록 늘어난 양도 커요. // Every part stretches by the same fraction, so a longer d grows by more.
% v = H₀d :: 1초에 늘어난 거리가 곧 속력이에요. 그 비율을 H₀라고 불러요. // Growth per second is the speed; call the fraction H₀.
% t = {d|v} :: 지금까지 늘 같은 속력이었다면, 거리 ÷ 속력이 걸린 시간이에요. // If the speed never changed, distance ÷ speed is the time taken.
% t = {d|H₀d} = {1|H₀} :: d가 지워져요. 어느 은하로 재도 답이 같으니, 모두 한때 모여 있었다는 뜻이에요. // d cancels. Every galaxy gives the same time, so all were once together.
> H₀ = 70 km/s/Mpc이고 1 Mpc = 3.09 × 10¹⁹ km이니 1/H₀ = 3.09 × 10¹⁹ ÷ 70 = 4.4 × 10¹⁷ s. 1년은 3.16 × 10⁷ s라 약 140억 년이에요. // H₀ = 70 km/s/Mpc and 1 Mpc = 3.09 × 10¹⁹ km, so 1/H₀ = 3.09 × 10¹⁹ ÷ 70 = 4.4 × 10¹⁷ s. With 3.16 × 10⁷ s in a year, that is about 14 billion years.
! 실제 팽창은 처음에 느려지다가 나중에 빨라졌어요. 이를 넣어 계산한 나이가 138억 년이고, 우연히 1/H₀와 비슷해요. // Expansion first slowed, then sped up. Including that gives 13.8 billion years, which happens to be close to 1/H₀.
, v  H₀  H₀d  d  h  hd  t  Mpc :: 멀어지는 속력, 허블 상수, 그 곱, 거리, 1초에 늘어나는 비율, 그 곱, 시간, 326만 광년 // recession speed, Hubble constant, product, distance, fraction grown each second, product, time, 3.26 million light-years
#2
? 온도가 같은데 밝기가 다른 별은 어떻게 된 건가요? :: 온도가 같으면 1 m²가 내는 빛은 같아요. 그런데 훨씬 밝다면 넓이가 넓은, 곧 큰 별이에요. H-R도에서 같은 세로줄의 위쪽에 있는 별이 거성인 까닭이에요. // How can stars of equal temperature differ in brightness? :: Equal temperature means equal light per square metre. Much brighter means more area: a bigger star. That is why stars higher in the same column of the H-R diagram are giants.
? 등급은 왜 숫자가 작을수록 밝은가요? :: 2000년 전 그리스에서 가장 밝은 별을 '1등', 겨우 보이는 별을 '6등'이라 한 순위에서 왔어요. 뒤에 재어 보니 1등과 6등은 약 100배 차이여서 5등급 = 100배로 정했어요. // Why do smaller magnitudes mean brighter? :: Ancient Greeks ranked the brightest stars "first" and the faintest "sixth". Measured later, they differed about 100 times, so 5 magnitudes was defined as 100 times.
= L = 4πR^2 × σT^4 :: 별의 광도 // A star's luminosity
" 별이 내는 빛 = 겉넓이 × 1 m²가 내는 빛이에요. // Total light = surface area × light from each square metre.
% 겉넓이 = 4πR^2 // surface area = 4πR^2 :: 공의 겉넓이예요. 반지름이 2배면 4배예요. // The area of a sphere: 4 times for double the radius.
% 1 m²의 빛 = σT^4 // light per m² = σT^4 :: 뜨거운 물체에서 재어 얻은 법칙이에요(슈테판-볼츠만). 온도가 2배면 2 × 2 × 2 × 2 = 16배예요. // A law found by measurement (Stefan–Boltzmann): doubling T gives 2 × 2 × 2 × 2 = 16 times.
% L = 4πR^2σT^4 :: 넓이와 1 m²의 빛을 곱해요. // Multiply area by light per square metre.
% {L|L_☉} = ({R|R_☉})^2({T|T_☉})^4 :: 태양의 식으로 나누면 4π와 σ가 지워져, 태양의 몇 배인지만 넣으면 돼요. // Divide by the Sun's equation: 4π and σ cancel, leaving only "how many times the Sun".
> 반지름이 100배, 온도가 절반인 적색 거성: 100² × (1/2)⁴ = 10 000 ÷ 16 = 625배 밝아요. 차가워도 커서 밝아요. // A red giant 100 times wider at half the temperature: 100² × (1/2)⁴ = 10 000 ÷ 16 = 625 times as bright. Cool, but big.
= 밝기 비 = 100^({Δm|5}) = 2.512^(Δm) // brightness ratio = 100^({Δm|5}) = 2.512^(Δm) :: 등급과 밝기 // Magnitudes and brightness
" 등급은 '빼기', 밝기는 '곱하기'로 움직여요. // Magnitudes go by subtraction, brightness by multiplication.
% 1등급마다 x배, 5등급이면 x^5 = 100 // each magnitude is x times, so x^5 = 100 :: 한 등급 차이마다 같은 배수 x가 곱해지게 만들었어요. // The scale multiplies by the same x at every step.
% x = 100^({1|5}) = 2.512 :: 다섯 번 곱해 100이 되는 수예요. // The number that gives 100 after five multiplications.
% 밝기 비 = 2.512^(Δm) // ratio = 2.512^(Δm) :: 등급 차이만큼 되풀이해 곱해요. // Multiply once per magnitude of difference.
> 1등성과 6등성: Δm = 5라 100배. 1등성과 3등성: 2.512² = 6.3배예요. // Magnitudes 1 and 6: Δm = 5, 100 times. Magnitudes 1 and 3: 2.512² = 6.3 times.
, L ; R ; T ; σ ; L_☉  R_☉  T_☉ ; Δm ; x :: 광도, 반지름, 표면 온도(K), 정해진 상수, 태양의 값 셋, 등급 차이, 한 등급의 배수 // luminosity, radius, surface temperature (K), a constant, the Sun's three values, magnitude difference, factor per magnitude
#3
? 왜 무거운 별이 먼저 죽나요? :: 연료가 많지만 훨씬 빨리 태워요. 질량이 10배면 광도는 수천 배쯤이라, 연료 10배를 수천 배 빨리 써요. 큰 차가 기름통은 커도 기름을 훨씬 많이 먹는 것과 같아요. // Why do massive stars die first? :: They have more fuel but burn it far faster. Ten times the mass shines thousands of times brighter, like a big car with a larger tank and a much larger thirst.
? 철에서 왜 멈추나요? :: 핵자 하나의 결합 에너지가 철 근처에서 가장 커요. 골짜기의 바닥이라, 합쳐도 쪼개도 에너지가 나오지 않고 오히려 들어요. 난로가 꺼지니 버티던 압력이 사라져요. // Why does fusion stop at iron? :: Binding energy per nucleon peaks near iron: the bottom of a valley. Fusing or splitting it costs energy. The furnace goes out and the pressure that held the star up is lost.
= r = {2GM|c^2} :: 블랙홀의 크기 (슈바르츠실트 반지름) // The size of a black hole (Schwarzschild radius)
" 어느 크기까지 눌러야 빛도 못 나오는지 구해요. // How small must a mass be squeezed before light cannot escape?
% ½mv^2 = {GMm|r} :: 겨우 벗어나는 물체는 운동 에너지를 모두 써서 중력의 언덕을 넘어요. // To just escape, all the kinetic energy goes into climbing out of gravity.
% ½v^2 = {GM|r} :: m을 지워요. 무엇을 던지든 탈출 속력은 같아요. // Cancel m: escape speed is the same for any object.
% v^2 = {2GM|r} :: 2를 곱해요. r이 작을수록 탈출하기 어려워요. // Multiply by 2. Smaller r is harder to escape.
% c^2 = {2GM|r} :: 탈출 속력이 빛의 속력이 되는 경계예요. // Set the escape speed to the speed of light.
% r = {2GM|c^2} :: r과 c²의 자리를 바꿔요. // Swap r and c².
> 태양(1.99 × 10³⁰ kg): 2 × 6.67 × 10⁻¹¹ × 1.99 × 10³⁰ ÷ (3.00 × 10⁸)² = 2950 m, 약 3 km예요. 지구는 약 9 mm예요. // The Sun (1.99 × 10³⁰ kg): 2 × 6.67 × 10⁻¹¹ × 1.99 × 10³⁰ ÷ (3.00 × 10⁸)² = 2950 m, about 3 km. For Earth, about 9 mm.
! 빛에 ½mv²을 쓰는 것은 엄밀히는 틀려요. 제대로 하려면 일반 상대성 이론이 필요한데, 답은 우연히 똑같아요. // Using ½mv² for light is not strictly right. The proper route is general relativity, which happens to give the same answer.
, r ; G ; M ; GM  GMm ; m ; v ; c :: 반지름, 만유인력 상수, 별의 질량, 곱한 것들, 던진 물체의 질량, 속력, 빛의 속력 // radius, gravitational constant, mass of the star, products, mass of the thrown object, speed, speed of light
#4
? 왜 연주 시차만으로 다 재지 않나요? :: 멀수록 각이 너무 작아져요. 1000 pc 떨어진 별의 시차는 0.001″로, 약 4000 km 밖의 동전을 보는 각의 크기예요. 그래서 가까운 별로 세페이드의 진짜 밝기를 맞추고, 세페이드로 은하 거리를 재는 식으로 한 칸씩 올라가요. // Why not use parallax for everything? :: The angle becomes too tiny. At 1000 pc it is 0.001″, a coin seen from roughly 4000 km. So nearby stars calibrate Cepheids, and Cepheids reach galaxies, one rung at a time.
= d(pc) = {1|p(″)} :: 연주 시차 // Stellar parallax
" 지구가 반대편으로 옮겨 가면 가까운 별이 배경 앞에서 조금 움직여 보여요. 그 각의 절반이 p예요. // As Earth moves to the other side of its orbit, a near star seems to shift. Half that angle is p.
~pf parallax
% tan p = {1 AU|d} :: 태양, 지구, 별로 직각삼각형을 그려요. 마주 보는 변이 1 AU, 붙은 변이 d예요. // Sun, Earth and star form a right triangle: opposite side 1 AU, adjacent side d.
% tan p ≈ p → d = {1 AU|p} :: 각이 아주 작으면 탄젠트는 각(라디안)과 거의 같아요. // For tiny angles, tan is nearly the angle in radians.
% 1″ = {1|3600}° = 4.848 × 10^-6 rad :: 1도의 3600분의 1을 라디안으로 바꿔요. // Convert 1/3600 of a degree to radians.
% 1 pc = {1 AU|4.848 × 10^-6} = 206 265 AU = 3.26광년 // 1 pc = {1 AU|4.848 × 10^-6} = 206 265 AU = 3.26 ly :: 시차가 꼭 1″가 되는 거리를 1 pc라고 이름 붙였어요. // The distance whose parallax is exactly 1″ is named 1 pc.
% d(pc) = {1|p(″)} :: 거리와 각은 반비례하니, 각이 절반이면 2 pc예요. // Distance and angle are inversely related: half the angle means 2 pc.
> 프록시마: p = 0.768″ → 1 ÷ 0.768 = 1.30 pc = 4.24광년이에요. // Proxima: p = 0.768″ → 1 ÷ 0.768 = 1.30 pc = 4.24 ly.
! p는 6개월 동안 움직인 전체 각의 절반이에요. 전체 각을 주면 먼저 2로 나눠요. // p is half the total shift over 6 months. If given the total, halve it first.
= {b₁|b₂} = {d₂^2|d₁^2} → d = √({L|4πb}) :: 밝기로 거리 재기 // Distance from brightness
" 진짜 밝기 L을 알면, 얼마나 어두워 보이는지로 거리를 구해요. // Knowing true luminosity L, faintness gives distance.
% b = {L|4πd^2} :: 빛이 반지름 d인 공의 겉면에 고루 퍼져요. // Light spreads evenly over a sphere of radius d.
% d^2 = {L|4πb} :: d²과 b의 자리를 바꿔요. // Swap d² and b.
% d = √({L|4πb}) :: 제곱근을 씌워요. // Take the square root.
> 같은 세페이드가 25배 어둡게 보이면 √25 = 5배 멀어요. // A matching Cepheid that looks 25 times fainter is √25 = 5 times farther.
, d ; p ; AU ; pc ; rad ; b₁  b₂  d₁  d₂ ; b ; L :: 거리, 시차, 지구와 태양의 거리, 파섹, 라디안, 두 별이 보이는 밝기와 거리, 보이는 밝기, 광도 // distance, parallax, Earth–Sun distance, parsec, radian, apparent brightness and distance of two stars, apparent brightness, luminosity
#5
? 흡수선은 왜 원소의 지문인가요? :: 원자 속 전자는 정해진 계단에만 설 수 있어요. 계단의 차이와 꼭 맞는 빛만 삼키니, 그 색만 검게 빠져요. 계단의 간격은 원소마다 달라요. 헬륨은 지구보다 태양 빛에서 먼저 발견됐어요. // Why are absorption lines fingerprints? :: Electrons stand only on fixed steps and absorb only light matching the gaps, leaving dark lines. The spacing differs for every element. Helium was found in sunlight before it was found on Earth.
= λ_max = {b|T} :: 빈의 법칙 // Wien's law
" 뜨거울수록 가장 센 빛의 파장이 짧아요. 온도 × 파장이 늘 같기 때문이에요. // Hotter objects peak at shorter wavelengths because temperature × wavelength stays fixed.
% 3000 K → 967 nm, 6000 K → 483 nm :: 뜨거운 물체의 빛을 재면 온도가 2배일 때 봉우리의 파장이 절반이에요. // Measured: double the temperature, half the peak wavelength.
% λ_maxT = 2.90 × 10^-3 m·K = b :: 어느 온도에서나 둘을 곱하면 같은 값이에요. 이 상수를 b라고 해요. // The product is the same at any temperature. Call it b.
% λ_max = {b|T} :: T로 나눠요. // Divide by T.
% T = {b|λ_max} :: 별빛을 재어 온도를 알아낼 때는 이 모양을 써요. // Use this form to find a star's temperature from its light.
> 가장 센 빛이 290 nm인 별: 2.90 × 10⁻³ ÷ 2.90 × 10⁻⁷ = 10 000 K. 태양의 5800 K보다 뜨거워 푸르스름해요. // A star peaking at 290 nm: 2.90 × 10⁻³ ÷ 2.90 × 10⁻⁷ = 10 000 K, hotter than the Sun's 5800 K, so bluish.
* 사람은 310 K라 약 9.4 μm의 적외선을 내요. 열화상 카메라가 보는 빛이에요. // People at 310 K glow at about 9.4 μm, the infrared that thermal cameras see.
! T는 반드시 켈빈으로 넣고, nm는 m로 바꿔요. // T must be in kelvins; change nm to m.
, λ_max  λ_maxT  T  b :: 가장 센 빛의 파장, 그 곱, 표면 온도, 빈 상수 // peak wavelength, product, surface temperature, Wien's constant

@ses4u-c
#1
? 구름은 왜 공 모양이 아니라 원반이 되나요? :: 도는 방향으로 오그라들려면 점점 더 빨리 돌아야 해서 버티는 힘이 생겨요. 위아래로는 그런 버팀이 없어 그냥 떨어져요. 피자 반죽을 돌리면 납작해지는 것처럼, 가운데 면에 모여요. // Why a disc rather than a ball? :: Shrinking inward requires ever faster spinning, which resists. Up and down nothing resists, so material falls to the middle plane, like spun pizza dough.
? 왜 가까운 행성은 작고 먼 행성은 큰가요? :: 안쪽은 뜨거워 녹는점이 높은 암석과 금속만 굳는데, 이것은 구름의 1% 안팎뿐이에요. 동결선 밖에서는 훨씬 흔한 얼음까지 굳어 큰 씨앗이 되고, 그 중력으로 수소와 헬륨을 끌어모았어요. // Why are inner planets small and outer ones large? :: Near the Sun only rock and metal, about 1% of the cloud, could solidify. Beyond the frost line, far more common ice did too, building big cores that pulled in hydrogen and helium.
= v₂ = v₁{r₁|r₂} :: 줄어들면 빨라져요 (각운동량 보존) // Shrink and speed up (angular momentum)
" 밖에서 비트는 힘이 없으면 질량 × 속력 × 반지름이 그대로예요. // With no outside twist, mass × speed × radius stays the same.
% mv₁r₁ = mv₂r₂ :: 처음과 나중의 '도는 양'이 같아요. 중력은 가운데로만 당겨서 비틀지 못해요. // The amount of spin is the same before and after. Gravity pulls to the centre, so it cannot twist.
% v₁r₁ = v₂r₂ :: m을 지워요. // Cancel m.
% v₂ = v₁{r₁|r₂} :: r₂로 나눠요. 반지름이 10분의 1이면 속력은 10배예요. // Divide by r₂. A tenth of the radius gives ten times the speed.
% {T₂|T₁} = {r₂|r₁} × {v₁|v₂} = ({r₂|r₁})^2 :: 한 바퀴 시간은 2πr ÷ v예요. 길은 짧아지고 속력은 빨라져 두 번 줄어요. // One turn takes 2πr ÷ v. The path is shorter and the speed higher, so it shrinks twice over.
> 반지름이 100분의 1로 줄면 속력은 100배, 한 바퀴 시간은 10 000분의 1이에요. // Radius down 100 times: speed up 100 times, period down 10 000 times.
, m ; v₁  v₂ ; r₁  r₂ ; mv₁r₁  mv₂r₂  v₁r₁  v₂r₂ ; T₁  T₂ :: 질량, 처음과 나중의 속력, 반지름, 도는 양, 한 바퀴 도는 시간 // mass, first and final speed, radius, amount of spin, time per turn
#2
? 넓이가 같다는 2법칙은 왜 성립하나요? :: 태양의 중력은 태양 쪽으로만 당겨서 '도는 양'을 바꾸지 못해요. 짧은 시간에 쓰는 넓이는 ½ × 거리 × 옆으로 간 길이인데, 이것이 바로 도는 양의 절반이에요. 그러니 늘 같아요. // Why does the equal-area law hold? :: The Sun pulls only toward itself and cannot change the amount of spin. The area swept in a moment is ½ × distance × sideways path, which is half of that amount, so it stays constant.
? 지구가 태양에 가장 가까울 때가 여름인가요? :: 아니에요. 1월 초에 가장 가까운데 북반구는 겨울이에요. 거리 차이는 3%뿐이고, 계절은 자전축이 23.5° 기울어서 생겨요. // Is summer when Earth is nearest the Sun? :: No. Earth is nearest in early January, during northern winter. The distance varies only 3%; the 23.5° tilt makes seasons.
= T^2 = a^3 :: 케플러의 셋째 법칙 (년과 AU) // Kepler's third law (years and AU)
" 먼 행성은 길도 길고 걸음도 느려서, 거리보다 주기가 더 빨리 늘어요. // A far planet has a longer path and slower pace, so its period grows faster than its distance.
% 길 = 2πa // path = 2πa :: 원이라고 보면 거리가 4배일 때 길도 4배예요. // For a circle, 4 times the distance is 4 times the path.
% v ∝ {1|√(a)} :: 중력이 약해져서 4배 멀면 속력은 √4 = 2분의 1이에요(뒤의 뉴턴의 설명에서 증명해요). // Weaker gravity: 4 times as far moves at half the speed (proved in the section on Newton).
% T = {2πa|v} ∝ a × √(a) = a^(1.5) :: 시간 = 길 ÷ 속력. 길 4배를 절반의 속력으로 가니 8배 걸려요. // Time = path ÷ speed: 4 times the path at half the speed takes 8 times as long.
% T^2 ∝ a^3 :: 양쪽을 제곱하면 깔끔해져요. 8² = 64 = 4³이에요. // Square both sides: 8² = 64 = 4³.
% T^2 = a^3 :: 지구는 T = 1, a = 1이니 비례 상수가 1이에요. // Earth has T = 1 and a = 1, so the constant is 1.
> 목성 a = 5.20: 5.20³ = 140.6, √140.6 = 11.9년. 실제 값도 11.9년이에요. // Jupiter, a = 5.20: 5.20³ = 140.6 and √140.6 = 11.9 years, matching the observed value.
! 년과 AU로 재고 태양을 돌 때만 상수가 1이에요. 달이나 위성에는 쓸 수 없어요. // The constant is 1 only in years and AU around the Sun, not for moons or satellites.
, T  a  v :: 공전 주기(년), 평균 거리(AU), 속력 // period (years), average distance (AU), speed
#3
? 별똥별, 유성체, 운석은 무엇이 다른가요? :: 우주에 떠 있을 때는 유성체, 대기에서 빛날 때는 유성(별똥별), 땅에 닿으면 운석이에요. 대부분은 모래알만 하고, 앞의 공기를 세게 눌러 뜨거워져 빛나요. // How do meteoroid, meteor and meteorite differ? :: In space it is a meteoroid, glowing in the air a meteor, on the ground a meteorite. Most are sand-sized and glow because they compress and heat the air ahead.
? 구덩이는 왜 비스듬히 부딪쳐도 둥근가요? :: 돌이 땅을 '파는' 것이 아니라 닿는 순간 폭발하기 때문이에요. 폭발은 모든 방향으로 똑같이 퍼지니 웬만한 각도에서는 둥글어요. // Why are craters round even for slanted hits? :: The rock does not dig; it explodes on contact, and an explosion spreads equally in all directions.
= E_k = ½mv^2 :: 충돌 에너지 // Impact energy
" 속력이 2배면 에너지는 4배예요. 우주의 속력은 엄청나게 커서 작은 돌도 무서워요. // Double the speed, four times the energy. Cosmic speeds are huge, so even small rocks are fearsome.
% W = Fd, F = ma :: 멈춰 있던 물체를 밀어 주는 일이 에너지가 돼요. // Work done pushing an object from rest becomes its energy.
% d = {v^2|2a} :: 가속도 a로 속력 v가 되려면 평균 속력 v/2로 v/a초 가야 하니 거리는 v²/2a예요. // To reach v at acceleration a takes v/a seconds at average speed v/2: distance v²/2a.
% E_k = ma × {v^2|2a} = ½mv^2 :: a가 지워져요. 어떻게 빨라졌는지는 상관없어요. // a cancels: how it sped up does not matter.
% m = ρ × {4|3}πr^3 :: 소행성의 질량은 공의 부피에 밀도를 곱해요. 지름이 2배면 에너지는 8배예요. // An asteroid's mass is a sphere's volume times density: twice the width, 8 times the energy.
> 지름 50 m 암석(3000 kg/m³): m = 3000 × 4.19 × 25³ = 1.96 × 10⁸ kg. 초속 20 km면 ½ × 1.96 × 10⁸ × (2.0 × 10⁴)² = 3.9 × 10¹⁶ J, TNT 약 900만 톤이에요. // A 50 m rock (3000 kg/m³): m = 3000 × 4.19 × 25³ = 1.96 × 10⁸ kg. At 20 km/s: ½ × 1.96 × 10⁸ × (2.0 × 10⁴)² = 3.9 × 10¹⁶ J, about 9 million tonnes of TNT.
! km/s는 m/s로 바꾼 다음 제곱해요. 그냥 제곱하면 백만 배 틀려요. // Change km/s to m/s before squaring, or you are off by a million.
, E_k  m  v  W  F  Fd  ma  a  d  ρ  r :: 운동 에너지, 질량, 속력, 일, 힘, 힘 × 거리, 질량 × 가속도, 가속도, 거리, 밀도, 반지름 // kinetic energy, mass, speed, work, force, force × distance, mass × acceleration, acceleration, distance, density, radius
#4
? 물이 있으면 생명이 있다는 뜻인가요? :: 아니에요. 물은 화학 반응이 일어날 무대일 뿐이에요. 에너지와 탄소 같은 재료, 그리고 긴 시간도 필요해요. 생명 가능 지대는 '찾아볼 만한 곳'이라는 뜻이에요. // Does water mean life? :: No. Water is only the stage for chemistry. Energy, materials such as carbon and much time are needed too. "Habitable zone" means "worth a look".
? 띠 밖에는 물이 없나요? :: 목성의 위성 유로파는 띠에서 훨씬 멀지만 얼음 밑에 바다가 있다고 봐요. 목성의 중력이 위성을 주물러 속을 데우기 때문이에요. 별빛만이 열은 아니에요. // Can there be water outside the zone? :: Jupiter's moon Europa lies far outside yet probably has an ocean under its ice, warmed as Jupiter's gravity kneads it. Starlight is not the only heat.
= d = √({L|L_☉}) AU :: 지구만큼 빛을 받는 거리 // Distance that receives as much light as Earth
" 별이 4배 밝으면 2배 멀리 있어야 지구와 똑같이 따뜻해요. // If a star is 4 times brighter, stand twice as far away for the same warmth.
% 세기 = {L|4πd^2} // intensity = {L|4πd^2} :: 빛이 반지름 d인 공의 겉면에 퍼져요. // Light spreads over a sphere of radius d.
% {L|4πd^2} = {L_☉|4π(1 AU)^2} :: 지구가 받는 세기와 같다고 놓아요. // Set it equal to what Earth receives.
% {L|d^2} = {L_☉|(1 AU)^2} :: 4π를 지워요. // Cancel 4π.
% d^2 = {L|L_☉}(1 AU)^2 :: d²만 남겨요. // Isolate d².
% d = √({L|L_☉}) AU :: 제곱근을 씌워요. // Take the square root.
> 광도가 태양의 0.040배인 적색 왜성: √0.040 = 0.20 AU. 수성(0.39 AU)보다 가까워요. // A red dwarf with 0.040 of the Sun's light: √0.040 = 0.20 AU, closer than Mercury (0.39 AU).
= {ΔF|F} = ({R_p|R_s})^2 :: 통과법으로 잰 행성 크기 // Planet size from a transit
" 행성이 별의 얼굴을 가린 넓이만큼 빛이 줄어요. // The light dips by the share of the star's face that is covered.
% 별의 얼굴 = πR_s^2, 행성의 그림자 = πR_p^2 // star's face = πR_s^2, planet's disc = πR_p^2 :: 멀리서 보면 둘 다 동그라미예요. // From afar both are circles.
% {ΔF|F} = {πR_p^2|πR_s^2} = ({R_p|R_s})^2 :: 가려진 넓이 ÷ 전체 넓이예요. // Covered area ÷ whole area.
% R_p = R_s√({ΔF|F}) :: 어두워진 비율의 제곱근이 크기의 비예요. // The square root of the dip gives the size ratio.
> 1% 어두워지면 √0.01 = 0.1배로 목성만 해요. 지구는 (1/109)² = 0.008%만 가려서 찾기 어려워요. // A 1% dip gives √0.01 = 0.1, Jupiter-sized. Earth blocks only (1/109)² = 0.008%, so it is hard to spot.
, d ; L ; L_☉ ; AU ; F ; ΔF ; R_p  R_s :: 거리, 별의 광도, 태양의 광도, 지구와 태양의 거리, 별빛의 양, 줄어든 양, 행성과 별의 반지름 // distance, star's luminosity, Sun's luminosity, Earth–Sun distance, starlight, drop in starlight, radii of planet and star
#5
? 지구가 태양으로 떨어지지 않는 까닭은? :: 사실 늘 떨어지고 있어요. 옆으로 초속 30 km로 가는 동안 태양 쪽으로 조금 떨어지는데, 그만큼 궤도가 휘어 거리가 그대로예요. 옆으로 가는 속력이 없다면 곧장 떨어져요. // Why doesn't Earth fall into the Sun? :: It is always falling. While moving sideways at 30 km/s it falls slightly toward the Sun, just enough to curve the path and keep its distance. Without sideways speed it would fall straight in.
= T^2 = {4π^2|GM}r^3 :: 뉴턴이 증명한 케플러 3법칙 // Newton's proof of Kepler's third law
" 중력이 구심력 노릇을 한다는 한 문장에서 케플러의 법칙이 나와요. // Kepler's law follows from one sentence: gravity acts as the centripetal force.
~pf circ
% {GMm|r^2} = {mv^2|r} :: 왼쪽은 태양이 당기는 힘, 오른쪽은 원을 돌 때 필요한 힘이에요. 둘이 같아야 궤도에 머물러요. // Left: the Sun's pull. Right: the force needed to go in a circle. They must match.
% {GM|r} = v^2 :: 양쪽에서 m을 지우고 r을 곱해요. 행성의 질량은 상관없어요. // Cancel m and multiply by r. The planet's mass does not matter.
% v = {2πr|T} :: 한 바퀴의 길 ÷ 한 바퀴의 시간이에요. // Path of one lap ÷ time of one lap.
% {GM|r} = {4π^2r^2|T^2} :: v를 넣고 제곱해요. 2π의 제곱은 4π²이에요. // Substitute and square; (2π)² = 4π².
% GMT^2 = 4π^2r^3 :: 양쪽에 rT²을 곱해 분수를 없애요. // Multiply both sides by rT² to clear fractions.
% T^2 = {4π^2|GM}r^3 :: GM으로 나눠요. 앞의 분수는 태양을 도는 모두에게 같은 수예요. // Divide by GM. The fraction is the same for everything circling the Sun.
> 지구: r = 1.496 × 10¹¹ m, GM = 1.327 × 10²⁰이면 T² = 39.48 × 3.348 × 10³³ ÷ 1.327 × 10²⁰ = 9.96 × 10¹⁴, T = 3.16 × 10⁷ s = 365일이에요. // Earth: r = 1.496 × 10¹¹ m, GM = 1.327 × 10²⁰ give T² = 39.48 × 3.348 × 10³³ ÷ 1.327 × 10²⁰ = 9.96 × 10¹⁴ and T = 3.16 × 10⁷ s = 365 days.
* M = 4π²r³/(GT²)로 뒤집으면 도는 것만 보고 가운데의 질량을 재요. 우리 은하 한가운데의 블랙홀도 이렇게 쟀어요. // Turn it around, M = 4π²r³/(GT²), and you weigh the centre by watching what orbits it. The Milky Way's central black hole was weighed this way.
, T ; r ; G ; M ; m ; v ; GM  GMm  GMT  GT  rT :: 주기, 궤도 반지름, 만유인력 상수, 가운데 질량, 도는 물체의 질량, 속력, 곱한 것들 // period, orbit radius, gravitational constant, central mass, orbiting mass, speed, and products of these

@ses4u-d
#1
? 지층이 뒤집혔는지는 어떻게 아나요? :: 위아래를 알려 주는 흔적을 찾아요. 말라 갈라진 틈은 아래로 갈수록 좁은 V자이고, 점이층리는 아래가 굵어요. 이것이 거꾸로면 지층이 뒤집힌 거예요. // How can I tell if layers are overturned? :: Look for "this way up" marks. Mud cracks are V-shaped, narrowing down, and graded beds are coarse at the bottom. If reversed, the layers were flipped.
? 좋은 표준 화석의 조건은 왜 '짧게, 넓게, 많이'인가요? :: 짧게 살았어야 시기가 좁혀지고, 넓게 살았어야 먼 지층끼리 견줄 수 있고, 많아야 찾기 쉬워요. 상어처럼 수억 년을 산 생물은 시기를 말해 주지 못해요. // Why must index fossils be brief, widespread and common? :: Brief narrows the date, widespread links distant layers, common makes them easy to find. Sharks, around for hundreds of millions of years, tell little about the date.
? 순서 문제는 어디서부터 풀까요? :: 맨 아래 퇴적층부터 쌓고, 다음에 '자르거나 휘게 한 것'을 넣어요. 잘린 것은 자른 것보다 먼저예요. 부정합 아래가 기울었는데 위가 평평하면 쌓임 → 기울어짐 → 깎임 → 다시 쌓임이에요. // Where do I start on a sequence problem? :: Lay the beds from the bottom, then add whatever cuts or folds them. What is cut is older than the cutter. Tilted beds under flat ones mean: deposit, tilt, erode, deposit again.
#2
? 어미 원소가 처음에 얼마였는지 모르는데 나이를 어떻게 아나요? :: 새로 생긴 딸 원소가 갇혀 있으면, 남은 어미 + 생긴 딸 = 처음 어미예요. 그래서 지금 둘을 재면 충분해요. 처음부터 딸이 섞였는지는 여러 광물을 함께 재어 확인해요. // How can we know the age without knowing the starting amount? :: If the daughter atoms stayed trapped, remaining parent + daughter = original parent, so measuring both now is enough. Several minerals are compared to check for daughter present at the start.
? 반감기가 두 번 지나면 왜 0이 아닌가요? :: 처음 양의 절반이 아니라 '남은 것'의 절반이 바뀌어요. 동전 100개를 던져 앞면을 치우면 50개, 다시 던지면 25개가 남는 것과 같아요. // Why isn't it zero after two half-lives? :: Half of what remains changes, not half of the original. Toss 100 coins and remove heads: 50 remain, then 25.
= t = T × {log(N₀/N)|log 2} :: 방사성 연대 // Radiometric age
" 몇 번이나 절반이 됐는지 세고, 한 번의 시간을 곱해요. // Count the halvings and multiply by the time for each.
% N = N₀({1|2})^n :: 반감기마다 ½을 곱해요. n번이면 ½을 n번 곱한 거예요. // Multiply by ½ every half-life, n times.
% {N₀|N} = 2^n :: 뒤집으면 '몇 배 줄었나'예요. 1/8 남았다면 8 = 2³이라 n = 3이에요. // Flip it to see how many times it shrank: 1/8 left means 8 = 2³, so n = 3.
% log(N₀/N) = n log 2 :: 딱 떨어지지 않으면 로그로 지수를 내려요. // If it is not a neat power, a log brings the exponent down.
% n = {log(N₀/N)|log 2} :: log 2로 나눠요. // Divide by log 2.
% t = n × T :: 번수 × 반감기 = 지난 시간이에요. // Number × half-life = time passed.
> 탄소-14가 20% 남았다면 N₀/N = 5, n = 0.699 ÷ 0.301 = 2.32, t = 2.32 × 5730 = 13 300년이에요. // 20% of carbon-14 left: N₀/N = 5, n = 0.699 ÷ 0.301 = 2.32, t = 2.32 × 5730 = 13 300 years.
= {D|N} = 2^n − 1 :: 딸과 어미의 비로 구하기 // Using the daughter-to-parent ratio
" 처음 양을 모를 때는 지금 있는 둘의 비를 써요. // When the starting amount is unknown, use the ratio of the two present now.
% D = N₀ − N :: 사라진 어미가 모두 딸이 됐어요. // Every lost parent became a daughter.
% {D|N} = {N₀|N} − 1 :: 양쪽을 N으로 나눠요. // Divide both sides by N.
% {D|N} = 2^n − 1 :: N₀/N 자리에 2ⁿ을 넣어요. // Put 2ⁿ for N₀/N.
> 딸 : 어미 = 3 : 1이면 2ⁿ = 4라 n = 2. 우라늄-235(7.04억 년)라면 14.1억 년이에요. // Daughter : parent = 3 : 1 gives 2ⁿ = 4, n = 2. For uranium-235 (704 million years): 1.41 billion years.
! 딸 : 어미가 1 : 1일 때가 반감기 한 번이에요. 3 : 1을 세 번이라고 하지 않도록 조심해요. // 1 : 1 is one half-life. Do not read 3 : 1 as three.
, t  T  N  N₀  N₀/N  n  D :: 나이, 반감기, 남은 어미, 처음 어미, 몇 배 줄었나, 반감기의 횟수, 딸의 수 // age, half-life, parent left, original parent, how many times it shrank, number of half-lives, daughters
#3
? 산소가 생긴 것이 왜 큰 사건인가요? :: 바다에 녹아 있던 철이 녹슬어 가라앉아 지금 우리가 캐는 붉은 철광석 층이 됐어요. 산소를 못 견디는 미생물은 숨어들었고, 뒤에 오존층이 생겨 생물이 땅으로 올라올 수 있었어요. // Why was the rise of oxygen a big event? :: Iron dissolved in the sea rusted and sank, making the red iron ore we mine. Oxygen-hating microbes retreated, and later the ozone layer let life move onto land.
? 대멸종 뒤에는 무엇이 달라지나요? :: 빈자리가 생겨요. 6600만 년 전 큰 공룡이 사라진 뒤 작던 포유류가 그 자리로 퍼져 다양해졌어요. 새는 살아남은 공룡의 후손이에요. // What changes after a mass extinction? :: Roles open up. When the large dinosaurs vanished 66 million years ago, small mammals spread into the gaps. Birds descend from surviving dinosaurs.
= 달력의 날 = {사건의 나이|46억 년} × 365 // days on the calendar = {age of event|4.6 billion years} × 365 :: 지구의 역사를 1년으로 줄이기 // Earth's history as one year
" 너무 큰 수는 아는 길이에 맞춰 줄이면 느낌이 와요. // Shrink huge numbers onto a scale you know.
% {달력의 날|365} = {사건의 나이|46억 년} // {days|365} = {age|4.6 billion years} :: 전체에서 차지하는 비율이 두 자에서 같아야 해요. // The fraction of the whole must match on both scales.
% 날 = {나이|46억} × 365 // days = {age|4.6 billion} × 365 :: 365를 곱해요. 12월 31일 자정에서 거꾸로 센 날이에요. // Multiply by 365. Count back from midnight on December 31.
% 1일 = {46억|365} ≈ 1260만 년 // 1 day = {4.6 billion|365} ≈ 12.6 million years :: 하루가 얼마인지 알면 어림하기 쉬워요. // Knowing one day's worth makes estimates easy.
> 큰 공룡의 멸종(6600만 년 전): 66 ÷ 12.6 = 5.2일 전, 12월 26일쯤. 현생 인류(30만 년 전)는 마지막 34분이에요. // End of the large dinosaurs (66 million years ago): 66 ÷ 12.6 = 5.2 days before the end, about December 26. Modern humans (300 000 years) fill the last 34 minutes.
#4
? '현재는 과거의 열쇠'에도 한계가 있나요? :: 자연의 법칙은 그대로지만 빠르기와 조건은 달랐어요. 산소가 없던 때나 거대한 충돌처럼 지금은 볼 수 없는 일도 있었어요. 그래서 여러 증거를 겹쳐 봐요. // Does "the present is the key to the past" have limits? :: The laws hold, but rates and conditions differed: an oxygen-free air or giant impacts are not seen today. So several lines of evidence are combined.
? 산소-18은 왜 온도계가 되나요? :: 가벼운 산소-16 물이 먼저 증발해 눈이 되어 빙하에 갇혀요. 빙하가 커질수록 바다에는 무거운 산소-18이 많이 남아요. 그때 살던 조개의 껍데기에 산소-18이 많으면 추운 때였다는 뜻이에요. // How is oxygen-18 a thermometer? :: Water with light oxygen-16 evaporates first, falls as snow and is locked in ice. As ice sheets grow, the sea keeps more oxygen-18. Shells rich in it record cold times.
? 산꼭대기의 바다 화석은 물이 그만큼 높았다는 뜻인가요? :: 아니에요. 바다 밑에 쌓인 지층이 판끼리 밀려 솟아오른 거예요. 히말라야 꼭대기의 석회암에도 바다 화석이 있고, 지금도 해마다 몇 mm씩 솟아요. // Do sea fossils on mountains mean the sea was that high? :: No. Sea-floor layers were pushed up by colliding plates. Himalayan summits hold marine limestone and still rise a few millimetres a year.

@ses4u-e
#1
? 흑연과 다이아몬드는 왜 다른 광물인가요? :: 둘 다 탄소지만 쌓은 방법이 달라요. 다이아몬드는 탄소 하나가 넷과 단단히 이어진 입체 그물이라 굳기 10이고, 흑연은 층끼리 약하게 붙은 종이 다발이라 밀려 벗겨져요. 성분뿐 아니라 구조도 광물의 조건이에요. // Why are graphite and diamond different minerals? :: Both are carbon, stacked differently. In diamond each carbon joins four others in a 3D net, hardness 10. Graphite is a stack of loosely held sheets that slide off. Structure counts as well as composition.
? 쪼개짐과 깨짐은 어떻게 구별하나요? :: 결합이 약한 면이 있으면 그 면을 따라 평평하게 쪼개져요(운모). 모든 방향이 비슷하게 튼튼하면 아무렇게나 깨져요(석영). 결정면은 자라면서 생긴 겉모양이고, 쪼개진 면은 깨뜨릴 때마다 같은 방향으로 또 나타나요. // How do cleavage and fracture differ? :: Weakly bonded planes split flat (mica). If all directions are equally strong it breaks irregularly (quartz). Crystal faces form by growth; cleavage planes reappear in the same direction every time you break it.
= 비중 = {공기 중 무게|공기 중 무게 − 물속 무게} // specific gravity = {weight in air|weight in air − weight in water} :: 광물의 비중 // Specific gravity of a mineral
" 부피를 자로 재지 않고도, 물속에서 얼마나 가벼워지는지로 밀도를 알아내요. // Find density without measuring volume, from how much lighter it is in water.
% 비중 = {광물의 밀도|물의 밀도} // specific gravity = {density of mineral|density of water} :: 같은 부피의 물보다 몇 배 무거운지예요. // How many times heavier than the same volume of water.
% 비중 = {광물의 무게|같은 부피인 물의 무게} // specific gravity = {weight of mineral|weight of equal volume of water} :: 부피가 같으니 밀도의 비는 무게의 비예요. // With equal volumes the density ratio is the weight ratio.
% 같은 부피인 물의 무게 = 공기 중 − 물속 // weight of that water = in air − in water :: 아르키메데스의 원리예요. 밀어낸 물의 무게만큼 가벼워져요. // Archimedes: it gets lighter by the weight of water it displaces.
% 비중 = {공기 중|공기 중 − 물속} // specific gravity = {in air|in air − in water} :: 넣으면 저울만으로 구할 수 있어요. // Substitute, and a scale is all you need.
> 공기 중 5.30 N, 물속 3.30 N이면 5.30 ÷ 2.00 = 2.65로 석영이에요. // 5.30 N in air and 3.30 N in water: 5.30 ÷ 2.00 = 2.65, quartz.
. 무게 ÷ 무게라 단위가 없어요. // Weight ÷ weight has no unit.
#2
? 굵은 결정과 작은 결정이 섞인 화성암은 어떻게 생겼나요? :: 두 번에 걸쳐 식었어요. 깊은 곳에서 천천히 큰 결정이 자라다가, 갑자기 솟아 나머지가 빨리 굳었어요. 반상 조직이라고 하고, 식은 이야기가 그대로 남아 있는 거예요. // How does an igneous rock get both large and tiny crystals? :: It cooled in two stages: large crystals grew slowly at depth, then the melt rose and the rest froze quickly. This porphyritic texture records its cooling story.
? 엽리와 층리는 둘 다 줄무늬인데 어떻게 구별하나요? :: 층리는 쌓인 순서라 알갱이나 화석이 층마다 달라요. 엽리는 눌려서 납작한 광물이 나란히 선 것이라 반짝이고, 원래 층과 다른 방향일 수도 있어요. // How do I tell bedding from foliation? :: Bedding is the order of deposition, with grains or fossils changing by layer. Foliation is flat minerals lined up under pressure: shiny, and often at an angle to the original beds.
? 석회암과 대리암은 산에 둘 다 거품이 나는데? :: 성분이 같은 탄산 칼슘이라 그래요. 구별은 조직으로 해요. 석회암에는 화석 조각이나 층이 보이고, 대리암은 다시 자란 결정이 맞물려 설탕처럼 반짝여요. // Limestone and marble both fizz in acid, so how do they differ? :: Both are calcium carbonate, so look at texture. Limestone shows fossils or layers; marble has regrown, interlocking crystals that sparkle like sugar.
#3
? 땅속 깊은 화강암이 어떻게 땅 위에 있나요? :: 위의 암석이 깎이면 짐을 내린 배처럼 지각이 떠올라요. 깎이고 떠오르기를 수백만 년 되풀이해 깊은 암석이 드러나요. 캐나다 순상지는 옛 산맥의 뿌리예요. // How does deep granite reach the surface? :: As rock above erodes, the crust rises like an unloaded ship. Millions of years of erosion and rising expose deep rock. The Canadian Shield is the root of ancient mountains.
? 1년에 0.1 mm는 정말 큰 변화인가요? :: 0.1 mm × 1억 년 = 10 km예요. 시간이 충분하면 느린 것이 산을 없애요. 지질학에서 빠르기보다 더 센 것은 시간이에요. // Is 0.1 mm a year really much? :: 0.1 mm × 100 million years = 10 km. Given time, slow processes remove mountains. In geology, time beats speed.
? 순환에서 물질은 새로 생기나요? :: 거의 아니에요. 같은 원자가 자리를 바꿀 뿐이에요. 오늘 해변의 모래는 옛날 산의 석영이었고, 언젠가 사암이 되었다가 규암이 될 수 있어요. // Does the cycle make new matter? :: Hardly any; the same atoms move around. Beach sand was once quartz in a mountain and may become sandstone, then quartzite.
#4
? 품위가 낮은 광석은 왜 환경 부담이 큰가요? :: 같은 구리 1 t을 얻으려고 1% 광석이면 100 t, 0.5%면 200 t을 캐고 부숴야 해요. 나머지는 모두 찌꺼기예요. 그래서 재활용이 에너지도 찌꺼기도 크게 줄여요. // Why are low-grade ores harder on the environment? :: One tonne of copper takes 100 t of 1% ore but 200 t of 0.5% ore, all crushed, and the rest is waste. Recycling saves much energy and waste.
= 필요한 광석 = {원하는 금속|품위 × 회수율} // ore needed = {metal wanted|grade × recovery} :: 광석의 양 계산 // How much ore is needed
" 광석 가운데 금속의 비율이 품위이고, 그중 실제로 뽑아낸 비율이 회수율이에요. // Grade is the share of ore that is metal; recovery is the share actually extracted.
% 들어 있는 금속 = 광석 × 품위 // metal in the ore = ore × grade :: 1.2%는 소수로 0.012예요. // 1.2% is 0.012 as a decimal.
% 얻은 금속 = 광석 × 품위 × 회수율 // metal recovered = ore × grade × recovery :: 뽑는 동안 조금 잃으니 한 번 더 곱해요. // Some is lost in processing, so multiply again.
% 광석 = {얻은 금속|품위 × 회수율} // ore = {metal recovered|grade × recovery} :: 거꾸로 필요한 광석을 구하려면 두 비율로 나눠요. // To work backward, divide by both shares.
> 구리 100 t, 품위 0.80%, 회수율 90%: 100 ÷ (0.0080 × 0.90) = 13 900 t이에요. 찌꺼기가 13 800 t 나와요. // 100 t of copper at 0.80% grade and 90% recovery: 100 ÷ (0.0080 × 0.90) = 13 900 t of ore, leaving 13 800 t of waste.
! 금은 %가 아니라 g/t로 써요. 5 g/t은 0.0005%예요. // Gold is given in g/t, not %. 5 g/t is 0.0005%.
#5
? 공극률과 투과성은 어떻게 다른가요? :: 공극률은 빈틈의 양, 투과성은 물이 지나가기 쉬운 정도예요. 스티로폼은 빈틈이 많지만 서로 막혀 물이 안 통하고, 스펀지는 이어져 있어 잘 통해요. 점토는 틈이 많아도 너무 작아 물이 붙들려요. // How do porosity and permeability differ? :: Porosity is how much empty space; permeability is how easily water passes. Foam has sealed pores, a sponge has connected ones. Clay has many pores, but so small that water clings.
= 공극률 = {틈의 부피|전체 부피} × 100% // porosity = {volume of pores|total volume} × 100% :: 공극률 // Porosity
" 전체에서 빈틈이 차지하는 비율이에요. // The share of the whole that is empty space.
% 전체 부피 = 알갱이 + 틈 // total volume = grains + pores :: 모래 한 컵은 알갱이와 그 사이의 틈으로 되어 있어요. // A cup of sand is grains plus the gaps.
% 틈의 부피 = 가득 찰 때까지 부은 물 // volume of pores = water added until full :: 물이 틈을 채우니 물의 부피를 재면 돼요. // Water fills the gaps, so measure the water.
% 공극률 = {부은 물|전체} × 100% // porosity = {water added|total} × 100% :: 전체로 나눠 비율로 바꿔요. // Divide by the total for a percentage.
> 모래 250 mL에 물 90 mL가 들어가면 90 ÷ 250 = 36%예요. // If 250 mL of sand takes 90 mL of water, porosity is 90 ÷ 250 = 36%.
! 모두 같은 크기로 잘 고른 둥근 알갱이라면 크기가 커져도 공극률은 그대로예요. 달라지는 것은 투과성이에요. // For well-sorted round grains, larger size does not change porosity. It changes permeability.

@ses4u-f
#1
? 안쪽이 더 뜨거운데 왜 내핵은 고체인가요? :: 위에서 누르는 압력이 엄청나 원자들이 풀려 돌아다닐 틈이 없어요. 압력이 녹는점을 온도보다 더 많이 올린 거예요. 조금 밖의 바깥핵은 압력이 덜해 녹아 있어요. // Why is the inner core solid if it is hotter? :: Enormous pressure leaves atoms no room to flow, raising the melting point above the actual temperature. In the outer core the pressure is less, so it is molten.
? 지각과 암석권은 같은 말인가요? :: 아니에요. 지각은 '무엇으로 되어 있나'로 나눈 것이고, 암석권은 '얼마나 단단한가'로 나눈 거예요. 암석권에는 지각과 맨틀의 맨 위 단단한 부분이 함께 들어가요. 움직이는 판은 암석권이에요. // Are crust and lithosphere the same? :: No. Crust is defined by composition, lithosphere by stiffness, and it includes the rigid top of the mantle. The moving plates are lithosphere.
= ρ = {M|V} = {3g|4πGR} :: 지구의 평균 밀도 // Earth's average density
" 땅 위에서 물건이 떨어지는 빠르기만으로 지구 속이 무겁다는 것을 알 수 있어요. // How fast things fall at the surface tells us that the inside is heavy.
% mg = {GMm|R^2} :: 무게는 지구가 당기는 만유인력이에요. // Weight is Earth's gravitational pull.
% M = {gR^2|G} :: m을 지우고 M만 남겨요. // Cancel m and isolate M.
% V = {4|3}πR^3 :: 지구를 공으로 봐요. // Treat Earth as a sphere.
% ρ = {gR^2|G} × {3|4πR^3} = {3g|4πGR} :: 질량 ÷ 부피예요. 나누기는 뒤집어 곱하고 R²을 지워요. // Mass ÷ volume: flip and multiply, then cancel R².
> 3 × 9.81 ÷ (4π × 6.67 × 10⁻¹¹ × 6.37 × 10⁶) = 29.4 ÷ (5.34 × 10⁻³) = 5510 kg/m³ = 5.5 g/cm³예요. // 3 × 9.81 ÷ (4π × 6.67 × 10⁻¹¹ × 6.37 × 10⁶) = 29.4 ÷ (5.34 × 10⁻³) = 5510 kg/m³ = 5.5 g/cm³.
* 겉의 암석은 2.7뿐이니 평균이 5.5가 되려면 속은 훨씬 무거워야 해요. 철로 된 핵이 있다는 첫 증거예요. // Surface rock is only 2.7, so the inside must be much denser: early evidence for an iron core.
, ρ ; M ; V ; g ; G ; R ; m ; mg ; GR  GMm :: 밀도, 지구의 질량, 부피, 중력 가속도, 만유인력 상수, 지구 반지름, 물체의 질량, 무게, 곱한 것들 // density, Earth's mass, volume, gravitational acceleration, gravitational constant, Earth's radius, object's mass, weight, products
#2
? 대륙은 왜 가라앉지 않나요? :: 대륙 지각은 약 2.7, 맨틀은 약 3.3 g/cm³라 물 위의 나무처럼 떠 있어요. 해양판은 식을수록 무거워져 가라앉아요. 그래서 대륙에는 40억 년 된 암석이 있지만 바다 밑바닥은 거의 모두 2억 년보다 젊어요. // Why don't continents sink? :: At about 2.7 against the mantle's 3.3 g/cm³ they float like wood. Ocean plates get denser as they cool and sink. So continents hold 4-billion-year-old rock, while almost all sea floor is under 200 million years old.
? 하와이는 판의 가장자리도 아닌데 왜 화산이 있나요? :: 깊은 곳에서 뜨거운 물질이 한자리로 솟아요(열점). 판이 그 위를 지나가 촛불 위로 종이를 미는 것처럼 화산섬이 줄지어 생겨요. 섬의 나이와 거리로 판의 속력을 재요. // Why is Hawaii volcanic without a plate edge? :: Hot material rises at one spot (a hot spot). The plate slides over it, like paper over a candle, leaving a chain of islands whose ages and distances give the plate's speed.
= v = {d|t} :: 판의 빠르기 // Speed of a plate
" 거리를 cm로, 시간을 년으로 바꿔 나누면 끝이에요. 단위 바꾸기가 핵심이에요. // Change distance to cm, keep years, and divide. The units are the whole trick.
% v = {d|t} :: 속력의 뜻이에요. // The definition of speed.
% 1 km = 100 000 cm = 10^5 cm :: 1 km = 1000 m이고 1 m = 100 cm예요. // 1 km = 1000 m and 1 m = 100 cm.
% 1 km/백만 년 = {10^5 cm|10^6년} = 0.1 cm/년 // 1 km per million years = {10^5 cm|10^6 years} = 0.1 cm per year :: 이것을 외우면 빨라요. 10으로 나누기만 하면 돼요. // Remember this shortcut: just divide by 10.
> 510만 년 된 카우아이 섬이 열점에서 약 500 km: 500 ÷ 5.1 = 98 km/백만 년 = 9.8 cm/년이에요. // Kauai, 5.1 million years old, is about 500 km from the hot spot: 500 ÷ 5.1 = 98 km per million years = 9.8 cm per year.
! 해령에서는 바닥이 양쪽으로 갈라져요. 두 판이 멀어지는 속력은 한쪽 속력의 2배예요. // At a ridge the floor spreads both ways, so the plates separate at twice the one-sided speed.
, v  d  t :: 속력, 간 거리, 걸린 시간 // speed, distance moved, time taken
#3
? 규모가 1 커지면 얼마나 센가요? :: 흔들림의 폭은 10배, 에너지는 약 32배예요. 2가 커지면 32 × 32 ≈ 1000배예요. 규모 5가 여러 번 나도 규모 7의 에너지를 대신 풀려면 1000번이나 필요해요. // How much stronger is one more magnitude? :: Shaking amplitude is 10 times and energy about 32 times. Two more is 32 × 32 ≈ 1000 times. It would take 1000 magnitude 5 quakes to release a magnitude 7's energy.
= d = {v_Pv_S|v_P − v_S} × Δt :: 진원까지의 거리 // Distance to an earthquake
" 두 사람이 함께 떠났는데 도착이 벌어졌다면, 벌어진 시간이 곧 거리를 말해 줘요. // If two runners start together, the gap between their arrivals tells how far they ran.
~pf quake
% t_P = {d|v_P}, t_S = {d|v_S} :: 같은 거리 d를 저마다의 속력으로 왔어요. // Both covered the same distance d at their own speeds.
% Δt = t_S − t_P = {d|v_S} − {d|v_P} :: 지진계에서 읽는 것은 도착한 시간의 차이예요. // The seismograph shows the difference in arrival times.
% Δt = d × {v_P − v_S|v_Pv_S} :: 분모를 v_Pv_S로 맞춰 빼요. 1/3 − 1/5 = (5 − 3)/15과 같은 방법이에요. // Use the common denominator v_Pv_S, as in 1/3 − 1/5 = (5 − 3)/15.
% d = {v_Pv_S|v_P − v_S} × Δt :: 뒤집힌 분수를 곱해 d만 남겨요. // Multiply by the flipped fraction to isolate d.
> v_P = 6.0, v_S = 3.5 km/s: 21.0 ÷ 2.5 = 8.4라 Δt = 20 s면 168 km예요. 확인: 168/3.5 − 168/6.0 = 48 − 28 = 20 s예요. // v_P = 6.0 and v_S = 3.5 km/s: 21.0 ÷ 2.5 = 8.4, so Δt = 20 s gives 168 km. Check: 168/3.5 − 168/6.0 = 48 − 28 = 20 s.
* '시간 차 × 약 8 km'라는 빠른 셈이 여기서 나와요. // This is where the shortcut "time gap × about 8 km" comes from.
! 거리만 알지 방향은 몰라요. 세 관측소의 원이 만나야 자리가 정해져요. // This gives distance, not direction. Three stations' circles must meet to fix the place.
, d ; v_P  v_S ; v_Pv_S ; t_P  t_S ; Δt :: 거리, P파와 S파의 속력, 그 곱, 두 파가 온 시간, 시간의 차이 // distance, speeds of P and S waves, their product, arrival times, time gap
#4
? 빙하는 얼음인데 어떻게 흐르나요? :: 두께가 수십 m를 넘으면 무게에 눌려 아래쪽 얼음이 꿀처럼 천천히 모양을 바꿔요. 바닥이 녹아 미끄러지기도 해요. 앞 끝이 물러나는 때에도 얼음은 여전히 앞으로 흐르고 있어요. 녹는 것이 더 빠를 뿐이에요. // How can ice flow? :: Beyond some tens of metres thick, its weight makes the lower ice deform slowly like honey, and it may slide on meltwater. Even a retreating glacier still flows forward; it just melts faster.
? 용암은 천천히 흐르는데 화산이 왜 위험한가요? :: 가장 무서운 것은 용암이 아니라 화쇄류예요. 수백 도의 재와 기체가 시속 100 km 넘게 비탈을 쓸고 내려와요. 화산재가 물과 섞인 진흙 흐름도 먼 마을까지 덮쳐요. // If lava is slow, why are volcanoes dangerous? :: The worst danger is the pyroclastic flow: ash and gas at hundreds of degrees racing downhill at over 100 km/h. Mudflows of ash and water can reach distant towns.
? 큰 화산 뒤에 왜 추워지나요? :: 이산화 황이 높은 곳까지 올라가 황산 물방울이 되어 햇빛을 되돌려 보내요. 1991년 피나투보 화산 뒤 지구 평균 기온이 약 0.5 °C 내려갔다가 2년쯤 뒤 돌아왔어요. // Why does it cool after a big eruption? :: Sulfur dioxide reaches high altitude and forms droplets that reflect sunlight. After Pinatubo in 1991 the world cooled about 0.5 °C, recovering in about two years.
#5
? 가장 고운 진흙이 왜 모래보다 깎기 어려운가요? :: 진흙 알갱이는 납작하고 서로 끈끈하게 붙어 있어요. 떼어 내려면 빠른 물이 필요하지만, 한 번 뜨면 아주 느린 물에서도 가라앉지 않아요. 깎는 속력과 나르는 속력은 다른 거예요. // Why is fine mud harder to erode than sand? :: Clay flakes stick together, so fast water is needed to lift them. Once afloat they stay up even in slow water. Eroding speed and carrying speed are different things.
? 사층리로 바람이나 물의 방향을 어떻게 아나요? :: 모래 언덕은 바람이 부는 쪽에서 알갱이가 올라가 반대쪽으로 굴러떨어지며 나아가요. 그 비탈이 켜켜이 남은 것이 사층리예요. 비탈이 내려가는 쪽이 흐름이 가던 쪽이에요. // How does cross-bedding show current direction? :: Grains climb a dune's upwind side and tumble down the far side. Those slopes are preserved as cross-beds, and they dip the way the flow was going.
? 점이층리는 왜 아래가 굵은가요? :: 흙탕물 병을 흔들었다 세우면 굵은 것부터 가라앉아요. 바다 밑에서 진흙 흐름이 한꺼번에 내려왔다 멈출 때도 똑같아요. 한 층이 사건 하나예요. // Why are graded beds coarse at the bottom? :: Shake a jar of muddy water and let it stand: coarse grains land first. The same happens when an undersea mudflow stops. Each bed is one event.
`);
