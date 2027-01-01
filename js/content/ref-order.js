/* 자료실 차례: @과목 이모지 | 이름 // Name,  # 묶음 // Group,  - 자료 | 짧은 이름 // Short name. 쉬운 것부터. 모든 자료가 꼭 한 번 나와야 함 */
globalThis.REFORDER = String.raw`
@chem 🧪 | 화학 // Chemistry
# 원소와 원자 // Elements and atoms
- ptable | 주기율표 // Periodic table
- atommodels | 원자 모형의 역사 // Atomic models
- isotopes | 동위 원소 // Isotopes
- eshells | 전자 배치 // Electron configurations
- trends | 주기적 경향 값 // Periodic trends
# 이온과 이름 // Ions and names
- ions | 이온 표 // Ions
- naming | 이름 붙이는 말 // Naming words
- oxnum | 산화수 규칙 // Oxidation numbers
# 물질의 성질과 결합 // Properties and bonding
- boil | 혼합물 분리 // Separating mixtures
- vsepr | 분자 모양 // Molecular shapes
- solids | 고체의 종류 // Types of solids
- bonds | 결합 에너지 // Bond energies
# 용액과 산·염기 // Solutions, acids and bases
- soluble | 물에 녹는지 // What dissolves
- solcurve | 온도와 용해도 // Solubility curves
- labsol | 용액의 농도 // Concentrations
- acidbase | pH와 지시약 // pH and indicators
- ka | 약산·약염기 (Ka) // Weak acids and bases
- ksp | 용해도곱 (Ksp) // Solubility products
# 반응, 에너지, 평형 // Reactions, energy, equilibrium
- activity | 활동도 서열 // Activity series
- redox | 환원 전위 // Reduction potentials
- fuels | 연료의 연소열 // Heats of combustion
- heatf | 생성 엔탈피 // Enthalpies of formation
- kinetics | 반응 속도 // Reaction rates
- keq | 평형 상수 // Equilibrium constants
# 기체 // Gases
- airmix | 공기의 성분 // What air is made of
- gasdata | 기체의 값과 법칙 // Gas data and laws
- vapour | 물의 증기 압력 // Water vapour pressure
# 유기 화학 // Organic chemistry
- groups | 작용기 // Functional groups
- polymers | 플라스틱 // Plastics
# 실험실 안전 // Lab safety
- whmis | WHMIS 그림 // WHMIS symbols
@bio 🧬 | 생물 // Biology
# 세포 // Cells
- organelle | 세포 소기관 // Organelles
- osmosis | 확산과 삼투 // Osmosis
- cellcycle | 세포 주기 // Cell cycle
- atpcount | 호흡과 광합성 // Respiration and photosynthesis
# 생체 물질 // Molecules of life
- macro | 생체 고분자 // Macromolecules
- amino | 아미노산 20가지 // 20 amino acids
# DNA와 유전 // DNA and genetics
- genetics | 교배와 유전 질환 // Crosses and conditions
- bloodtype | 혈액형 // Blood types
- dnadata | DNA와 효소 // DNA and enzymes
- codon | 코돈 표 // Codon table
# 사람의 몸 // Human body
- organs | 기관계 // Organ systems
- vitals | 몸의 정상 수치 // Normal body values
- enzymes | 소화 효소 // Digestive enzymes
- hormones | 사람의 호르몬 // Human hormones
- imaging | 의료 영상 // Medical imaging
- virus | 바이러스와 병 // Viruses and disease
# 식물 // Plants
- planttissue | 식물의 조직 // Plant tissues
- planth | 식물 호르몬 // Plant hormones
# 분류, 진화, 생태계 // Diversity, evolution, ecosystems
- foodweb | 온타리오 먹이그물 // Ontario food webs
- succession | 천이의 단계 // Succession
- classify | 생물 분류표 // Classification
- evolution | 진화의 증거 // Evidence of evolution
- popdens | 개체군 밀도 // Population density
- popdata | 세계 인구와 번식 // World population
@phys ⚙️ | 물리 // Physics
# 단위와 상수 // Units and constants
- units | 단위와 접두어 // Units and prefixes
- const | 물리 상수 // Physical constants
- trig | 삼각비 표 // Trig table
# 힘과 운동 // Forces and motion
- machines | 단순 기계 // Simple machines
- forces7 | 다리와 하중 // Bridges and loads
- materials | 건축 재료 // Building materials
- speeds | 속력과 가속도 // Speeds and accelerations
- friction | 마찰 계수 // Friction
- gravity | 곳마다 다른 중력 // Gravity by place
- circular | 원운동 // Circular motion
# 밀도와 열 // Density and heat
- density | 밀도와 점성 // Density and viscosity
- heatcap | 비열과 기화열 // Specific and latent heat
# 빛과 소리 // Light and sound
- lights | 빛을 내는 방법 // Ways of making light
- lenses | 렌즈와 거울의 상 // Lens and mirror images
- refract | 굴절률 // Refractive index
- emspec | 전자기 스펙트럼 // EM spectrum
- sound | 소리의 속력과 크기 // Speed and loudness
- waves | 음의 진동수 // Note frequencies
# 전기와 자기 // Electricity and magnetism
- tribo | 마찰 전기 // Static electricity
- appliance | 가전제품의 전력 // Appliance power
- gridco2 | 발전과 CO₂ // Power sources and CO₂
- magnets | 자기장의 세기 // Magnetic fields
# 핵과 현대 물리 // Nuclear and modern physics
- halflife | 반감기 // Half-lives
- binding | 핵 결합 에너지 // Nuclear binding energy
- workf | 일함수 // Work functions
- smodel | 표준 모형 // Standard Model
@earth 🌍 | 지구와 우주 // Earth and space
# 물 // Water
- water | 지구의 물 // Earth's water
- watertest | 수질 검사 // Water quality
# 대기와 기후 // Air and climate
- atmos | 대기의 층 // Atmosphere layers
- climate | CO₂와 기온 // CO₂ and temperature
# 태양계 // Solar system
- moon | 달의 모양과 일식 // Moon phases, eclipses
- planets | 행성 // Planets
- craters | 충돌 구덩이 // Impact craters
# 별과 우주 // Stars and universe
- stars | 별의 분류 // Star classes
- distance | 우주의 거리 // Cosmic distances
- missions | 우주 탐사 // Space missions
# 암석과 광물 // Rocks and minerals
- minerals | 광물과 모스 굳기 // Minerals and Mohs scale
- rocks | 암석 알아보기 // Rock identification
- sediment | 퇴적물 // Sediments
- mineuse | 자원과 재활용 // Resources and recycling
# 땅속과 지구의 역사 // Inside Earth and its history
- layers | 지구 속의 층 // Earth's layers
- quakes | 지진 // Earthquakes
- volcano | 화산 // Volcanoes
- geotime | 지질 시대표 // Geological time scale
`;
