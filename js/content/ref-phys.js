/* 자료실: 물리와 수. 형식은 js/ref.js 맨 위에 */
(globalThis.REF = globalThis.REF || []).push(String.raw`
@units | 📏 | 단위와 접두어 // Units and prefixes
= g8-c:2,4 g8-d:2 snc1w-d:4 snc1w-e:4 sph3u-b:1,3 sch3u-d:1 sch3u-e:2
> 접두어는 10을 몇 번 곱하거나 나눈 것인지 알려 줘요. 1 km는 1000 m예요. // A prefix tells how many tens to multiply or divide by. 1 km is 1000 m.
| 접두어~Prefix | 기호~Symbol | 크기~Size | 예~Example
- 테라~tera | T | 10¹² | 1 TB
- 기가~giga | G | 10⁹ | 1 GW
- 메가~mega | M | 10⁶ | 1 MJ
- 킬로~kilo | k | 10³ | 1 km = 1000 m
- 센티~centi | c | 10⁻² | 1 cm = 0.01 m
- 밀리~milli | m | 10⁻³ | 1 mm = 0.001 m
- 마이크로~micro | μ | 10⁻⁶ | 1 μm
- 나노~nano | n | 10⁻⁹ | 1 nm
- 피코~pico | p | 10⁻¹² | 1 pm
# 자주 바꾸는 단위 // Common conversions
| 이것은~This | 같아요~Equals | 이것은~This | 같아요~Equals
- 1 mL | 1 cm³ | 1 L | 1000 cm³ = 0.001 m³
- 1 m² | 10 000 cm² | 1 m³ | 1 000 000 cm³ = 1000 L
- 1 g/cm³ | 1000 kg/m³ | 1 m/s | 3.6 km/h
- 1 kWh | 3.6 × 10⁶ J | 1 kcal | 4184 J
- 1 eV | 1.60 × 10⁻¹⁹ J | 1 atm | 101.3 kPa = 760 mmHg
- 1 u | 1.66 × 10⁻²⁷ kg | 1 AU | 1.50 × 10¹¹ m
- 1 ly | 9.46 × 10¹⁵ m | 1 pc | 3.26 ly = 3.09 × 10¹⁶ m
- 1 rpm | 1/60 Hz | 1 마력~1 horsepower | 746 W
# 이름이 있는 단위의 속뜻 // What the named units are made of
| 단위~Unit | 재는 것~Measures | 풀어 쓰면~In base units
- N | 힘~force | kg·m/s²
- J | 에너지, 일~energy, work | N·m = kg·m²/s²
- W | 일률~power | J/s
- Pa | 압력~pressure | N/m²
- Hz | 진동수~frequency | 1/s
- C | 전하~charge | A·s
- V | 전압~voltage | J/C
- Ω | 저항~resistance | V/A
- T | 자기장~magnetic field | N/(A·m)

@const | 🔣 | 물리와 화학의 상수 // Physical constants
= sph3u-d:3 sph3u-e:4 snc2d-e:1 sch3u-d:1 sch3u-f:3 sch4u-c:1 sch4u-f:3 sph4u-c:2 sph4u-d:1,2,3,4 sph4u-f:1,2,3,4 ses4u-c:5 ses4u-b:1
| 이름~Name | 기호~Symbol | 값~Value
- 빛의 속력~speed of light | c | 3.00 × 10⁸ m/s
- 만유인력 상수~gravitational constant | G | 6.67 × 10⁻¹¹ N·m²/kg²
- 지구의 중력장~Earth's gravity | g | 9.8 N/kg = 9.8 m/s²
- 쿨롱 상수~Coulomb constant | k | 8.99 × 10⁹ N·m²/C²
- 기본 전하~elementary charge | e | 1.60 × 10⁻¹⁹ C
- 플랑크 상수~Planck constant | h | 6.63 × 10⁻³⁴ J·s = 4.14 × 10⁻¹⁵ eV·s
- hc | hc | 1240 eV·nm
- 전자의 질량~electron mass | mₑ | 9.11 × 10⁻³¹ kg = 0.511 MeV/c²
- 양성자의 질량~proton mass | mₚ | 1.673 × 10⁻²⁷ kg = 938.3 MeV/c²
- 중성자의 질량~neutron mass | mₙ | 1.675 × 10⁻²⁷ kg = 939.6 MeV/c²
- 원자 질량 단위~atomic mass unit | u | 1.66 × 10⁻²⁷ kg = 931.5 MeV/c²
- 아보가드로 수~Avogadro constant | N_A | 6.02 × 10²³ /mol
- 기체 상수~gas constant | R | 8.31 kPa·L/(mol·K) = 8.31 J/(mol·K)
- 패러데이 상수~Faraday constant | F | 96 500 C/mol
- 물의 이온곱 (25 °C)~ion product of water (25 °C) | Kw | 1.0 × 10⁻¹⁴
- 기체 1몰의 부피, STP (0 °C, 100 kPa)~molar volume at STP (0 °C, 100 kPa) | — | 22.7 L/mol
- 기체 1몰의 부피, SATP (25 °C, 100 kPa)~molar volume at SATP (25 °C, 100 kPa) | — | 24.8 L/mol
- 빈의 상수~Wien's constant | b | 2.90 × 10⁻³ m·K
- 슈테판-볼츠만 상수~Stefan-Boltzmann constant | σ | 5.67 × 10⁻⁸ W/(m²·K⁴)
- 허블 상수 (약)~Hubble constant (about) | H₀ | 70 km/s/Mpc

@trig | 📐 | 삼각비 표 // Sine, cosine and tangent table
= snc2d-e:3 sph3u-b:1,4 sph3u-c:2,4 sph3u-d:1 sph4u-b:1,2 sph4u-e:1,3
> 직각삼각형에서 sin은 맞은변 ÷ 빗변, cos은 옆변 ÷ 빗변, tan는 맞은변 ÷ 옆변이에요. 비스듬한 힘이나 빛을 나눌 때 써요. // In a right triangle, sin is opposite ÷ hypotenuse, cos is adjacent ÷ hypotenuse and tan is opposite ÷ adjacent. Use them to split slanted forces or rays.
* trig

@density | ⚖️ | 여러 물질의 밀도와 점성 // Density and viscosity
= g8-c:1,2,3 g7-d:1 snc1w-c:5
> 밀도가 1.00보다 작으면 물에 뜨고, 크면 가라앉아요. // Less than 1.00 floats on water. More sinks.
| 물질~Substance | 밀도 (g/cm³)~Density (g/cm³) | 물질~Substance | 밀도 (g/cm³)~Density (g/cm³)
- 공기 (20 °C)~air (20 °C) | 0.0012 | 메이플 시럽~maple syrup | 1.33
- 코르크~cork | 0.24 | 꿀~honey | 1.42
- 소나무~pine wood | 0.4~0.6 | 콘크리트~concrete | 2.4
- 에탄올~ethanol | 0.79 | 알루미늄~aluminum | 2.70
- 얼음~ice | 0.92 | 철~iron | 7.87
- 식용유~cooking oil | 0.92 | 구리~copper | 8.96
- 물 (4 °C)~water (4 °C) | 1.00 | 은~silver | 10.5
- 바닷물~sea water | 1.03 | 납~lead | 11.3
- 우유~milk | 1.03 | 수은~mercury | 13.5
- 글리세린~glycerin | 1.26 | 금~gold | 19.3
# 점성 (20 °C, mPa·s) // Viscosity (20 °C, mPa·s)
| 유체~Fluid | 점성~Viscosity | 유체~Fluid | 점성~Viscosity
- 공기~air | 0.018 | 올리브유~olive oil | 약 84~about 84
- 물~water | 1.0 | 글리세린~glycerin | 약 1400~about 1400
- 물 (60 °C)~water (60 °C) | 0.47 | 꿀~honey | 2000~10 000

@heatcap | 🌡️ | 비열, 녹음열, 기화열 // Specific heat and latent heat
= g7-e:1,2 g8-e:3 snc2d-d:1 sph3u-d:3 sch4u-d:1,5
> 비열이 크면 천천히 데워지고 천천히 식어요. 물이 유난히 커서 바닷가의 기온이 천천히 바뀌어요. // A large specific heat means slow warming and cooling. Water's is unusually large, so coasts change temperature slowly.
| 물질~Substance | 비열 J/(kg·°C)~Specific heat J/(kg·°C) | J/(g·°C)
- 물~water | 4180 | 4.18
- 에탄올~ethanol | 2440 | 2.44
- 얼음~ice | 2100 | 2.10
- 수증기~steam | 2010 | 2.01
- 공기~air | 1005 | 1.01
- 알루미늄~aluminum | 900 | 0.90
- 모래, 유리~sand, glass | 약 800~about 800 | 0.80
- 철~iron | 450 | 0.45
- 구리~copper | 385 | 0.39
- 은~silver | 235 | 0.24
- 금, 납~gold, lead | 130 | 0.13
# 상태가 바뀔 때의 열 // Heat for changes of state
| 물질~Substance | 녹는점 (°C)~Melts (°C) | 녹음열 (kJ/kg)~Fusion (kJ/kg) | 끓는점 (°C)~Boils (°C) | 기화열 (kJ/kg)~Vaporization (kJ/kg)
- 물~water | 0 | 334 | 100 | 2260
- 에탄올~ethanol | −114 | 108 | 78 | 840
- 알루미늄~aluminum | 660 | 397 | 2519 | 10 900
- 철~iron | 1538 | 247 | 2861 | 6090
- 납~lead | 327 | 23 | 1749 | 866
# 열을 전하는 정도 W/(m·K) // Thermal conductivity W/(m·K)
| 잘 전함~Conductors | 값~Value | 잘 못 전함~Insulators | 값~Value
- 은~silver | 429 | 유리~glass | 약 1~about 1
- 구리~copper | 401 | 물~water | 0.6
- 알루미늄~aluminum | 237 | 나무~wood | 0.1~0.2
- 철~iron | 80 | 스타이로폼~styrofoam | 0.03
- 스테인리스강~stainless steel | 15 | 공기~air | 0.026

@machines | ⚙️ | 단순 기계 여섯 가지와 역학적 이득 // Six simple machines
= g8-d:2,3
> 이상적인 역학적 이득은 마찰이 없을 때의 값이에요. 실제는 이보다 작아요. // The ideal mechanical advantage assumes no friction. The real one is smaller.
| 기계~Machine | 이상적인 역학적 이득~Ideal mechanical advantage | 예~Examples
- 지레~lever | 힘팔 ÷ 짐팔~effort arm ÷ load arm | 시소, 병따개~seesaw, bottle opener
- 바퀴와 축~wheel and axle | 바퀴 반지름 ÷ 축 반지름~wheel radius ÷ axle radius | 문손잡이, 운전대~doorknob, steering wheel
- 도르래~pulley | 짐을 드는 줄의 수~ropes holding the load | 깃대 (1), 크레인 (여럿)~flagpole (1), crane (several)
- 빗면~inclined plane | 빗면 길이 ÷ 높이~slope length ÷ height | 경사로~ramp
- 쐐기~wedge | 길이 ÷ 두께~length ÷ thickness | 도끼, 칼~axe, knife
- 나사~screw | 둘레 ÷ 나사산 간격~circumference ÷ pitch | 나사못, 병뚜껑~screw, jar lid
# 지레의 세 종류 // Three classes of lever
| 종류~Class | 가운데에 있는 것~In the middle | 예~Examples
- 1종~1st | 받침점~fulcrum | 시소, 가위~seesaw, scissors
- 2종~2nd | 짐~load | 외바퀴 수레, 병따개~wheelbarrow, bottle opener
- 3종~3rd | 힘~effort | 집게, 낚싯대~tongs, fishing rod

@materials | 🏗️ | 건축 재료가 버티는 힘 // Strength of building materials
= g7-d:1,3,4
> 1 MPa은 1 cm²에 약 10 kg을 올려놓은 것과 같은 압력이에요. 콘크리트는 누르는 힘에는 강하지만 당기는 힘에는 약해요. // 1 MPa is like about 10 kg resting on 1 cm². Concrete is strong when squeezed but weak when pulled.
| 재료~Material | 압축을 버팀 (MPa)~In compression (MPa) | 인장을 버팀 (MPa)~In tension (MPa) | 밀도 (g/cm³)~Density (g/cm³)
- 콘크리트~concrete | 20~40 | 2~5 | 2.4
- 강철 (구조용)~structural steel | 약 250~about 250 | 400~550 | 7.85
- 소나무 (결 방향)~pine (along the grain) | 30~50 | 70~100 | 0.5
- 벽돌~brick | 10~60 | 2~3 | 1.9
- 유리~glass | 약 1000~about 1000 | 30~90 | 2.5
! 만드는 방법에 따라 값이 크게 달라지는 대푯값이에요. // Typical values. They vary a lot with how the material is made.

@tribo | 🎈 | 마찰 전기 서열 // Electrostatic series
= snc1w-d:1
> 둘을 문지르면 위에 있는 것이 전자를 내주어 +, 아래에 있는 것이 전자를 받아 −가 돼요. 멀리 떨어진 것끼리일수록 잘 대전돼요. // Rub two together: the one higher up gives electrons and becomes +, the lower one takes them and becomes −. The further apart, the stronger the charge.
| 차례~Order | 물질~Material | 전자를~Electrons
- 1 | 아크릴~acrylic | 쉽게 내줌 (+)~gives easily (+)
- 2 | 유리~glass | 쉽게 내줌 (+)~gives easily (+)
- 3 | 사람의 머리카락~human hair | 쉽게 내줌 (+)~gives easily (+)
- 4 | 나일론~nylon | 내줌~gives
- 5 | 양털~wool | 내줌~gives
- 6 | 고양이 털~cat fur | 내줌~gives
- 7 | 비단~silk | 가운데쯤~near the middle
- 8 | 종이, 면~paper, cotton | 가운데쯤~near the middle
- 9 | 고무 (풍선)~rubber (balloon) | 받음~takes
- 10 | 비닐 (PVC)~vinyl (PVC) | 잘 받음 (−)~takes easily (−)
- 11 | 테플론~Teflon | 잘 받음 (−)~takes easily (−)
! 습기와 겉면의 상태에 따라 가까운 것끼리는 차례가 바뀔 수 있어요. // Neighbours can swap places with humidity and surface condition.

@appliance | 💡 | 가전제품의 전력과 재료의 저항 // Appliance power and resistivity
= snc1w-d:2,4,5 sph3u-f:1,4
> 전력 × 시간이 쓴 에너지예요. 120 V에서 전류는 전력 ÷ 120이에요. // Power × time is the energy used. At 120 V, current is power ÷ 120.
| 기구~Appliance | 전력 (W, 대략)~Power (W, typical) | 120 V에서 전류 (A)~Current at 120 V (A)
- LED 전구~LED bulb | 9 | 0.08
- 백열전구~incandescent bulb | 60 | 0.50
- 노트북~laptop | 60 | 0.50
- 텔레비전~television | 100 | 0.83
- 냉장고 (평균)~fridge (average) | 50~150 | 0.4~1.3
- 전자레인지~microwave | 1200 | 10
- 헤어드라이어~hair dryer | 1500 | 12.5
- 전기 주전자~electric kettle | 1500 | 12.5
- 전기난로~space heater | 1500 | 12.5
# 재료의 비저항 (20 °C, Ω·m) // Resistivity (20 °C, Ω·m)
| 재료~Material | 비저항~Resistivity | 종류~Kind
- 은~silver | 1.6 × 10⁻⁸ | 도체~conductor
- 구리~copper | 1.7 × 10⁻⁸ | 도체~conductor
- 알루미늄~aluminum | 2.7 × 10⁻⁸ | 도체~conductor
- 철~iron | 9.7 × 10⁻⁸ | 도체~conductor
- 니크롬~nichrome | 1.1 × 10⁻⁶ | 열선~heating wire
- 규소~silicon | 약 10²~10³~about 10² to 10³ | 반도체~semiconductor
- 유리~glass | 10¹⁰~10¹⁴ | 절연체~insulator
- 고무~rubber | 약 10¹³~about 10¹³ | 절연체~insulator

@gridco2 | 🏭 | 발전 방법마다 나오는 CO₂ // CO₂ from making electricity
= snc1w-d:4 snc2d-d:4 snc1w-b:4
> 발전소를 짓고 부수는 것까지 모두 친 값이에요. 바람과 원자력은 연료를 태우지 않아 아주 적어요. // These count building and closing the plant too. Wind and nuclear burn no fuel, so they are very low.
| 방법~Source | 1 kWh에 CO₂ (g, 중앙값)~CO₂ per kWh (g, median) | 다시 채워지나~Renewable? | 늘 켤 수 있나~Always available?
- 석탄~coal | 820 | 아니요~no | 네~yes
- 천연가스~natural gas | 490 | 아니요~no | 네~yes
- 태양광 (큰 발전소)~solar (utility) | 48 | 네~yes | 낮에만~daytime only
- 지열~geothermal | 38 | 네~yes | 네~yes
- 수력~hydro | 24 | 네~yes | 대개~mostly
- 원자력~nuclear | 12 | 아니요~no | 네~yes
- 풍력 (육지)~wind (onshore) | 11 | 네~yes | 바람이 불 때~when windy
! 출처: 기후변화에 관한 정부 간 협의체(IPCC) 2014년 보고서 // Source: IPCC report, 2014

@refract | 🌈 | 굴절률과 임계각 // Refractive index and critical angle
= snc2d-e:3 sph4u-e:4,5
> 수가 클수록 그 속에서 빛이 느려요. 임계각은 그 물질에서 공기로 나갈 때의 값이에요. // A larger number means slower light inside. The critical angle is for light going from the material into air.
| 물질~Material | 굴절률 n~Index n | 빛의 속력 (m/s)~Light speed (m/s) | 임계각~Critical angle
- 진공~vacuum | 1.0000 | 3.00 × 10⁸ | —
- 공기~air | 1.0003 | 3.00 × 10⁸ | —
- 얼음~ice | 1.31 | 2.29 × 10⁸ | 49.8°
- 물~water | 1.33 | 2.26 × 10⁸ | 48.8°
- 에탄올~ethanol | 1.36 | 2.21 × 10⁸ | 47.3°
- 플루오린화 마그네슘~magnesium fluoride | 1.38 | 2.17 × 10⁸ | 46.4°
- 글리세린~glycerin | 1.47 | 2.04 × 10⁸ | 42.9°
- 아크릴~acrylic | 1.49 | 2.01 × 10⁸ | 42.2°
- 크라운 유리~crown glass | 1.52 | 1.97 × 10⁸ | 41.1°
- 플린트 유리~flint glass | 1.62 | 1.85 × 10⁸ | 38.1°
- 사파이어~sapphire | 1.77 | 1.69 × 10⁸ | 34.4°
- 다이아몬드~diamond | 2.42 | 1.24 × 10⁸ | 24.4°

@lenses | 🔍 | 렌즈와 거울이 맺는 상 // Images from lenses and mirrors
= snc2d-e:2,4
> 물체가 초점 거리 f의 몇 배에 있는지만 보면 상을 알 수 있어요. // Just compare the object's distance with the focal length f.
| 물체의 자리~Object at | 볼록렌즈·오목거울의 상~Converging lens or mirror | 쓰임~Used in
- 2f보다 멀리~beyond 2f | 작고 거꾸로 선 실상~smaller, inverted, real | 카메라, 눈~camera, eye
- 꼭 2f~at 2f | 크기가 같고 거꾸로 선 실상~same size, inverted, real | 복사기~photocopier
- f와 2f 사이~between f and 2f | 크고 거꾸로 선 실상~larger, inverted, real | 영사기~projector
- 꼭 f~at f | 상이 안 맺힘~no image | 손전등~flashlight
- f보다 가까이~inside f | 크고 바로 선 허상~larger, upright, virtual | 돋보기, 화장 거울~magnifier, makeup mirror
- 오목렌즈·볼록거울 (어디든)~diverging lens or mirror (anywhere) | 작고 바로 선 허상~smaller, upright, virtual | 근시 안경, 가게 거울~glasses for near-sight, store mirror

@emspec | 📡 | 전자기 스펙트럼 // Electromagnetic spectrum
= snc2d-e:1 ses4u-b:5 sph4u-e:5 sph4u-f:3 sch4u-c:5
> 아래로 갈수록 파장이 짧고 에너지가 커요. 셋 다 c = fλ, E = hf로 이어져 있어요. // Going down, the wavelength shortens and the energy grows. They are linked by c = fλ and E = hf.
| 이름~Name | 파장~Wavelength | 진동수 (Hz)~Frequency (Hz) | 쓰임~Uses
- 전파~radio | 1 m보다 긺~over 1 m | 3 × 10⁸ 아래~below 3 × 10⁸ | 라디오, MRI~radio, MRI
- 마이크로파~microwave | 1 mm~1 m | 3 × 10⁸~3 × 10¹¹ | 전자레인지, 와이파이~microwave oven, Wi-Fi
- 적외선~infrared | 700 nm~1 mm | 3 × 10¹¹~4.3 × 10¹⁴ | 열화상, 리모컨~thermal camera, remote
- 가시광선~visible | 400~700 nm | 4.3~7.5 × 10¹⁴ | 눈, 사진~eyes, photos
- 자외선~ultraviolet | 10~400 nm | 7.5 × 10¹⁴~3 × 10¹⁶ | 살균, 형광~sterilizing, fluorescence
- X선~X-ray | 0.01~10 nm | 3 × 10¹⁶~3 × 10¹⁹ | 뼈 사진~bone images
- 감마선~gamma ray | 0.01 nm보다 짧음~under 0.01 nm | 3 × 10¹⁹ 위~above 3 × 10¹⁹ | 암 치료~cancer treatment
# 눈에 보이는 빛의 색 // Colours of visible light
| 색~Colour | 파장 (nm)~Wavelength (nm) | 광자 하나의 에너지 (eV)~Energy of one photon (eV)
- 🔴 빨강~red | 620~700 | 1.8~2.0
- 🟠 주황~orange | 590~620 | 2.0~2.1
- 🟡 노랑~yellow | 570~590 | 2.1~2.2
- 🟢 초록~green | 495~570 | 2.2~2.5
- 🔵 파랑~blue | 450~495 | 2.5~2.8
- 🟣 보라~violet | 400~450 | 2.8~3.1

@friction | 🧊 | 마찰 계수 // Coefficients of friction
= sph3u-c:4 sph4u-b:2
> 움직이기 전(정지 마찰)이 움직일 때(운동 마찰)보다 커요. 겉면의 상태에 따라 조금씩 달라요. // Static friction (before moving) is larger than kinetic (while moving). Values vary with the surfaces.
| 겉면~Surfaces | 정지 μ_s~Static μ_s | 운동 μ_k~Kinetic μ_k
- 고무와 마른 콘크리트~rubber on dry concrete | 1.0 | 0.8
- 고무와 젖은 콘크리트~rubber on wet concrete | 0.7 | 0.5
- 고무와 얼음~rubber on ice | 0.1~0.15 | 0.05~0.1
- 강철과 강철 (마름)~steel on dry steel | 0.74 | 0.57
- 강철과 강철 (기름)~steel on oiled steel | 0.15 | 0.06
- 나무와 나무~wood on wood | 0.25~0.5 | 0.2
- 강철과 얼음~steel on ice | 0.1 | 0.01~0.03
- 왁스 바른 스키와 눈~waxed ski on snow | 0.1 | 0.05
- 테플론과 강철~Teflon on steel | 0.04 | 0.04
- 사람의 관절~human joints | 0.01 | 0.003

@gravity | 🪐 | 곳마다 다른 중력 // Gravity in different places
= sph3u-c:3,5 sph4u-d:1 ses4u-c:5
> 질량은 어디서나 같지만 무게는 질량 × g라서 곳마다 달라요. // Mass is the same everywhere, but weight is mass × g and changes.
| 곳~Place | 질량 (kg)~Mass (kg) | 반지름 (m)~Radius (m) | g (N/kg) | 탈출 속력 (km/s)~Escape speed (km/s)
- 태양~Sun | 1.99 × 10³⁰ | 6.96 × 10⁸ | 274 | 618
- 수성~Mercury | 3.30 × 10²³ | 2.44 × 10⁶ | 3.7 | 4.3
- 금성~Venus | 4.87 × 10²⁴ | 6.05 × 10⁶ | 8.9 | 10.4
- 지구~Earth | 5.97 × 10²⁴ | 6.37 × 10⁶ | 9.8 | 11.2
- 달~Moon | 7.35 × 10²² | 1.74 × 10⁶ | 1.6 | 2.4
- 화성~Mars | 6.42 × 10²³ | 3.39 × 10⁶ | 3.7 | 5.0
- 목성~Jupiter | 1.90 × 10²⁷ | 7.15 × 10⁷ | 24.8 | 59.5
- 토성~Saturn | 5.68 × 10²⁶ | 6.03 × 10⁷ | 10.4 | 35.5
- 천왕성~Uranus | 8.68 × 10²⁵ | 2.56 × 10⁷ | 8.9 | 21.3
- 해왕성~Neptune | 1.02 × 10²⁶ | 2.48 × 10⁷ | 11.1 | 23.5
! 큰 네 행성의 반지름과 g는 적도에서, 구름 꼭대기의 값이에요. // For the four giant planets, radius and g are for the equator at the cloud tops.

@sound | 🔊 | 소리의 속력과 크기 // Speed and loudness of sound
= sph3u-e:2,4
| 물질~Material | 소리의 속력 (m/s)~Speed of sound (m/s) | 물질~Material | 소리의 속력 (m/s)~Speed of sound (m/s)
- 공기 (0 °C)~air (0 °C) | 331 | 바닷물~sea water | 약 1530~about 1530
- 공기 (20 °C)~air (20 °C) | 343 | 나무~wood | 3300~4000
- 헬륨 (0 °C)~helium (0 °C) | 965 | 알루미늄~aluminum | 약 6400~about 6400
- 물 (25 °C)~water (25 °C) | 1497 | 강철~steel | 약 5960~about 5960
# 소리의 크기 // Loudness
| 소리~Sound | dB | 들어도 괜찮은 시간~Safe listening time
- 겨우 들리는 소리~just audible | 0 | —
- 속삭임~whisper | 30 | —
- 대화~conversation | 60 | —
- 진공청소기~vacuum cleaner | 75 | —
- 잔디깎이~lawn mower | 90 | 약 2시간 30분~about 2.5 hours
- 공연장, 크게 튼 이어폰~concert, loud earphones | 100 | 약 15분~about 15 minutes
- 사이렌~siren | 120 | 바로 위험~dangerous at once
- 가까운 제트기~jet nearby | 140 | 바로 다침~immediate damage
! 85 dB에 하루 8시간을 한계로 보고, 3 dB마다 시간을 절반으로 줄여요. // The limit is 8 hours a day at 85 dB, halved for every 3 dB more.

@halflife | ☢️ | 방사성 동위 원소의 반감기 // Half-lives of radioactive isotopes
= sph3u-d:4,5 sch3u-b:5 ses4u-d:2 sch4u-d:5 snc1w-c:5
> 반감기가 한 번 지날 때마다 남은 것이 절반이 돼요. 나이를 재려면 나이와 비슷한 크기의 반감기를 골라요. // Half of what is left decays in each half-life. To date something, choose a half-life of about the same size as its age.
| 동위 원소~Isotope | 반감기~Half-life | 붕괴~Decay | 바뀐 것~Becomes | 쓰임~Use
- 플루오린-18~fluorine-18 | 110분~110 min | β⁺ | O-18 | PET 촬영~PET scans
- 테크네튬-99m~technetium-99m | 6.0시간~6.0 h | γ | Tc-99 | 몸속 촬영~body imaging
- 라돈-222~radon-222 | 3.8일~3.8 days | α | Po-218 | 지하실의 위험~danger in basements
- 아이오딘-131~iodine-131 | 8.0일~8.0 days | β⁻ | Xe-131 | 갑상샘 치료~thyroid treatment
- 코발트-60~cobalt-60 | 5.27년~5.27 years | β⁻, γ | Ni-60 | 암 치료~cancer treatment
- 수소-3~hydrogen-3 | 12.3년~12.3 years | β⁻ | He-3 | 빛나는 표지판~glowing signs
- 세슘-137~cesium-137 | 30.1년~30.1 years | β⁻ | Ba-137 | 원전 사고의 흔적~trace of reactor accidents
- 플루토늄-238~plutonium-238 | 87.7년~87.7 years | α | U-234 | 우주선 전지~spacecraft batteries
- 아메리슘-241~americium-241 | 432년~432 years | α | Np-237 | 연기 감지기~smoke detectors
- 탄소-14~carbon-14 | 5730년~5730 years | β⁻ | N-14 | 5만 년까지의 유물~objects up to 50 000 years
- 플루토늄-239~plutonium-239 | 24 100년~24 100 years | α | U-235 | 핵연료~nuclear fuel
- 우라늄-235~uranium-235 | 7.04억 년~704 million years | α … | Pb-207 | 오래된 암석~old rocks
- 칼륨-40~potassium-40 | 12.5억 년~1.25 billion years | β⁻, EC | Ca-40, Ar-40 | 화산암~volcanic rocks
- 우라늄-238~uranium-238 | 44.7억 년~4.47 billion years | α … | Pb-206 | 지구에서 가장 오래된 암석~the oldest rocks
# 핵이 바뀌는 규칙 // What each decay changes
| 방사선~Radiation | 무엇~What it is | 질량수~Mass number | 원자번호~Atomic number | 막는 것~Stopped by
- α | 헬륨 핵~helium nucleus | −4 | −2 | 종이~paper
- β⁻ | 빠른 전자~fast electron | 0 | +1 | 알루미늄 몇 mm~a few mm of aluminum
- β⁺ | 양전자~positron | 0 | −1 | 알루미늄 몇 mm~a few mm of aluminum
- γ | 전자기파~electromagnetic wave | 0 | 0 | 두꺼운 납, 콘크리트~thick lead or concrete

@workf | 🔦 | 금속의 일함수 // Work functions of metals
= sph4u-f:3
> 광자의 에너지가 이 값보다 커야 전자가 나와요. 문턱 파장은 1240 ÷ 일함수(eV)예요. // Electrons come out only if the photon energy is larger than this. Threshold wavelength is 1240 ÷ work function (eV).
| 금속~Metal | 일함수 (eV)~Work function (eV) | 문턱 파장 (nm)~Threshold wavelength (nm)
- 세슘~cesium | 1.95~2.1 | 590~640
- 칼륨~potassium | 2.3 | 540
- 나트륨~sodium | 2.3~2.75 | 450~540
- 칼슘~calcium | 2.9 | 430
- 알루미늄~aluminum | 4.1~4.3 | 약 300~about 300
- 아연~zinc | 4.3 | 290
- 은~silver | 4.3~4.7 | 약 275~about 275
- 구리~copper | 4.5~5.1 | 약 260~about 260
- 금~gold | 5.1~5.5 | 약 235~about 235
- 백금~platinum | 5.6~5.9 | 약 215~about 215

@binding | 💫 | 핵자 하나의 결합 에너지 // Binding energy per nucleon
= sph4u-f:2 ses4u-b:3
> 수가 클수록 단단히 묶인 핵이에요. 철 둘레가 가장 커서, 가벼운 핵은 합치고 무거운 핵은 쪼갤 때 에너지가 나와요. // A larger number is a more tightly bound nucleus. It peaks near iron, so light nuclei release energy by fusing and heavy ones by splitting.
* plot 질량수 (핵자의 수)~mass number (nucleons) | MeV | 0,245 | 0,10 | 핵자당 결합 에너지~binding energy per nucleon:2,1.11 3,2.83 4,7.07 12,7.68 16,7.98 56,8.79 92,8.51 141,8.33 235,7.59 238,7.57
| 핵~Nucleus | 질량 (u)~Mass (u) | 핵자당 (MeV)~Per nucleon (MeV)
- H-1 | 1.007825 | 0
- 중성자 n~neutron n | 1.008665 | —
- H-2 | 2.014102 | 1.11
- H-3 | 3.016049 | 2.83
- He-3 | 3.016029 | 2.57
- He-4 | 4.002602 | 7.07
- C-12 | 12.000000 | 7.68
- O-16 | 15.994915 | 7.98
- Fe-56 | 55.934937 | 8.79
- Ni-62 | 61.928345 | 8.79
- Kr-92 | 91.926156 | 8.51
- Ba-141 | 140.914411 | 8.33
- U-235 | 235.043930 | 7.59
- U-238 | 238.050788 | 7.57

@smodel | 🧩 | 표준 모형의 입자 // Particles of the Standard Model
= sph4u-f:5 sph4u-d:5 sph4u-c:5
| 종류~Kind | 이름~Name | 기호~Symbol | 전하~Charge | 질량 (MeV/c²)~Mass (MeV/c²)
- 쿼크~quark | 위~up | u | +2/3 | 2.2
- 쿼크~quark | 아래~down | d | −1/3 | 4.7
- 쿼크~quark | 맵시~charm | c | +2/3 | 1270
- 쿼크~quark | 기묘~strange | s | −1/3 | 93
- 쿼크~quark | 꼭대기~top | t | +2/3 | 약 173 000~about 173 000
- 쿼크~quark | 바닥~bottom | b | −1/3 | 4180
- 렙톤~lepton | 전자~electron | e⁻ | −1 | 0.511
- 렙톤~lepton | 뮤온~muon | μ⁻ | −1 | 105.7
- 렙톤~lepton | 타우~tau | τ⁻ | −1 | 1777
- 렙톤~lepton | 중성미자 셋~three neutrinos | νₑ, ν_μ, ν_τ | 0 | 거의 0~almost 0
- 힘~force carrier | 광자 (전자기력)~photon (electromagnetic) | γ | 0 | 0
- 힘~force carrier | 글루온 (강한 힘)~gluon (strong) | g | 0 | 0
- 힘~force carrier | W (약한 힘)~W (weak) | W⁺, W⁻ | ±1 | 80 400
- 힘~force carrier | Z (약한 힘)~Z (weak) | Z | 0 | 91 200
- 질량~gives mass | 힉스~Higgs | H | 0 | 125 000
# 네 가지 기본 힘 견주기 // Comparing the four forces
| 힘~Force | 상대적 세기~Relative strength | 미치는 거리~Range
- 강한 핵력~strong | 1 | 10⁻¹⁵ m
- 전자기력~electromagnetic | 약 10⁻²~about 10⁻² | 끝없음~infinite
- 약한 핵력~weak | 약 10⁻⁶~about 10⁻⁶ | 10⁻¹⁸ m
- 중력~gravity | 약 10⁻³⁸~about 10⁻³⁸ | 끝없음~infinite
`);
