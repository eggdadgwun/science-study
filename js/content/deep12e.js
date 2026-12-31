/* Grade 12 지구·우주과학 (SES4U) 심화 카드(DEP)와 중간·기말 심화 문제(DXQ). 형식은 js/apply.js 맨 위에. 따로 밝히지 않은 관측 숫자는 문제를 위해 만든 값 */
(window.DEP = window.DEP || []).push(String.raw`
@ses4u-b
# 지구만 한 별의 무게 // A star the size of Earth
k 2,3,5
~tab # | [시리우스 A~Sirius A] | [시리우스 B~Sirius B] ; [광도 (태양 = 1)~Luminosity (Sun = 1)] | 25 | 0.026 ; [겉 온도 (K)~Surface temperature (K)] | 9900 | 25 000 ; [질량 (태양 = 1)~Mass (Sun = 1)] | 2.1 | 1.0
S 가장 밝은 별 시리우스에는 아주 어두운 짝별 B가 있어요. 태양의 겉 온도는 5770 K, 반지름은 7.0 × 10⁸ m, 질량은 2.0 × 10³⁰ kg이에요. // Sirius, the brightest star in the night sky, has a very faint companion, B. The Sun has a surface temperature of 5770 K, a radius of 7.0 × 10⁸ m and a mass of 2.0 × 10³⁰ kg.
? 시리우스 B는 A보다 뜨거운데 왜 훨씬 어두울까요? 반지름과 밀도를 구해 어떤 별인지 밝혀 보세요. // Sirius B is hotter than A, so why is it so much fainter? Find its radius and density, and identify the kind of star.
- 광도는 R²T⁴에 비례한다 // Luminosity is proportional to R²T⁴
- 질량을 부피로 나누어 밀도를 구한다 // Divide mass by volume to get density
> R = √0.026 ÷ (25 000 ÷ 5770)² = 0.161 ÷ 18.8 = 0.0086 :: 태양을 1로 놓은 값이에요. 뜨거운데 어두우니 겉넓이가 아주 작아요. // This is in Sun radii. It is hot but faint, so its surface must be tiny.
> 0.0086 × 7.0 × 10⁸ = 6.0 × 10⁶ m :: 지구의 반지름 6.4 × 10⁶ m와 거의 같아요. // This is almost Earth's radius, 6.4 × 10⁶ m.
> 2.0 × 10³⁰ ÷ (9.0 × 10²⁰) = 2.2 × 10⁹ kg/m³ :: 부피는 4/3 πR³이에요. 물의 200만 배로, 찻숟가락 하나가 10톤쯤이에요. // The volume is 4/3 πR³. It is 2 million times as dense as water, so a teaspoon would be about 10 tonnes.
> → 백색 왜성 || → white dwarf :: 핵융합이 끝난 별의 속이 남아 식어 가는 것이에요. // It is the leftover core of a star that has finished fusion and is cooling.
^ A의 반지름은 √25 ÷ (9900 ÷ 5770)² = 1.7이에요. B는 A의 약 200분의 1 크기인데 질량은 절반이나 돼요. // A's radius is √25 ÷ (9900 ÷ 5770)² = 1.7. B is about 1/200 the size of A but has half its mass.
? 지금은 A가 더 무거운데, 먼저 죽은 것은 B예요. 어떻게 된 일일까요? // A is heavier now, yet B died first. How is that possible?
> B는 처음에 더 무거웠음 → 빨리 진화 || B was once heavier → evolved faster :: 무거운 별일수록 연료를 빨리 써요. // Heavier stars use up their fuel faster.
> 적색 거성 때 바깥층을 잃음 || lost its outer layers as a red giant :: 처음 질량의 많은 부분을 우주로 날려 보내고 속만 남았어요. // Much of its original mass blew away, leaving only the core.
? B가 가장 세게 내는 빛의 파장을 구하고, X선 망원경으로 보면 B가 A보다 밝은 까닭을 추리해 보세요. // Find the peak wavelength of B, and infer why B outshines A in an X-ray telescope.
> λ = 2.90 × 10⁻³ ÷ 25 000 = 116 nm → 자외선 || λ = 2.90 × 10⁻³ ÷ 25 000 = 116 nm → ultraviolet :: 뜨거울수록 파장이 짧은 빛을 많이 내요. // Hotter objects give more short-wavelength light.
> A는 X선을 거의 내지 않음 || A gives off almost no X-rays :: 온도의 차이가 짧은 파장에서는 크기의 차이를 이겨요. // At short wavelengths, the difference in temperature beats the difference in size.
! 뜨거운 별은 밝다고 하기 → 광도는 온도와 크기가 함께 정해요 // A hot star is a bright star → Luminosity depends on both temperature and size
* 빛깔은 온도를, 밝기는 크기를 알려 줘요. // Colour gives the temperature, and then brightness gives the size.
---
: 밤하늘에서 가장 밝은 별 곁에 아주 작은 별이 숨어 있어요. 지구만 한 크기인데 태양만큼 무거워요. // Beside the brightest star in the night sky hides a tiny one. It is the size of Earth but as heavy as the Sun.
? 그 크기를 어떻게 알았을까요? 망원경으로는 점으로만 보이는데요. // How do we know its size? Even in a telescope, it is only a dot.
: 빛깔로 온도를 알 수 있어요. 이 별은 태양보다 네 배 넘게 뜨거워요. // Its colour tells us its temperature. It is over 4 times as hot as the Sun.
: 뜨거우면 밝아야 하는데 아주 어두워요. 그렇다면 빛을 내는 겉이 아주 작다는 뜻이죠. // Something so hot should be bright, but it is very faint. So the surface that gives off light must be tiny.
$ R = 0.0086 :: 태양 반지름의 천분의 구쯤이에요. 지구와 거의 같아요. // It is about 9 thousandths of the Sun's radius, almost the same as Earth.
: 거기에 태양만 한 질량이 들어 있으니, 한 숟가락이 십 톤이나 돼요. 백색 왜성이에요. // It packs in the mass of the Sun, so one spoonful weighs 10 tonnes. This is a white dwarf.
: 정리할게요. 온도와 광도를 알면 크기를 알 수 있어요. 뜨겁고 어두우면 작은 별이에요. // To sum up, temperature and luminosity give you size. Hot and faint means small.
# 우주에서 가장 오래된 빛 // The oldest light in the universe
k 1,5
~gr [파장 (mm)~wavelength (mm)] ; [빛의 세기 (상댓값)~intensity (relative)] ; 0.3,2 0.5,30 0.7,70 0.9,95 1.06,100 1.3,93 1.6,78 2.0,58 3.0,27 4.0,14
S 하늘 어디를 보아도 똑같은 약한 전파가 와요. 그 스펙트럼을 재니 그래프처럼 매끈한 곡선이 나왔어요. λ(최대) = 2.90 × 10⁻³ m·K ÷ T예요. // The same faint radio signal comes from every direction in the sky. Its spectrum is a smooth curve, as shown. The peak follows λ(max) = 2.90 × 10⁻³ m·K ÷ T.
? 이 빛의 온도를 구하고, 이것이 왜 대폭발의 증거인지 설명해 보세요. // Find the temperature of this light, and explain why it is evidence for the big bang.
- 그래프의 꼭대기 파장을 읽는다 // Read the peak wavelength from the graph
- 우주가 커지면 빛의 파장이 어떻게 되는지 잇는다 // Link the expansion of space to the wavelength of light
> T = 2.90 × 10⁻³ ÷ (1.06 × 10⁻³) = 2.74 K :: 절대 영도보다 3도도 높지 않아요. // It is less than 3 degrees above absolute zero.
> 처음에는 약 3000 K의 뜨거운 기체가 낸 빛 || first given off by gas at about 3000 K :: 우주가 38만 살쯤 되어 원자가 생기자 빛이 곧게 나아갈 수 있게 되었어요. // When the universe was about 380 000 years old, atoms formed and light could travel freely.
> 3000 ÷ 2.74 ≈ 1100배 → 우주가 그만큼 커짐 || 3000 ÷ 2.74 ≈ 1100 times → space has grown that much :: 공간이 늘어나며 빛의 파장도 함께 늘어나 식었어요. // As space stretched, so did the wavelength, and the light cooled.
^ 처음 꼭대기 파장은 2.90 × 10⁻³ ÷ 3000 = 967 nm였고, 1100배 하면 1.06 mm로 그래프와 맞아요. // The peak was once 2.90 × 10⁻³ ÷ 3000 = 967 nm, and 1100 times that is 1.06 mm, as on the graph.
? 별이나 은하의 빛을 모은 것이 아니라는 것을 무엇으로 알 수 있을까요? // How do we know it is not just the combined light of stars and galaxies?
> 모든 방향이 10만분의 1까지 같음 || equal in all directions to 1 part in 100 000 :: 은하라면 많은 쪽과 적은 쪽이 있어야 해요. // Galaxies would give more light in some directions than others.
> 하나의 온도에 꼭 맞는 매끈한 곡선 || a smooth curve for a single temperature :: 온도가 다른 별빛을 섞으면 이런 모양이 되지 않고 흡수선도 있어야 해요. // Mixed starlight would not fit one temperature and would show absorption lines.
? 그 10만분의 1의 차이는 왜 중요할까요? 우주에 이것이 전혀 없었다면요? // Why do those tiny differences of 1 part in 100 000 matter? What if there had been none?
> 조금 빽빽한 곳이 중력으로 뭉침 → 은하 || slightly denser spots pulled together → galaxies :: 우리가 지금 있는 까닭의 씨앗이에요. // They are the seeds of everything we see today.
> 완전히 고르면 별도 은하도 없음 || perfectly even → no stars or galaxies :: 어느 쪽으로도 더 당길 까닭이 없으니까요. // Gravity would have had no reason to pull more in any one place.
! 대폭발이 일어난 자리에서 이 빛이 온다고 하기 → 모든 곳이 함께 뜨거웠으니 모든 방향에서 와요 // This light comes from where the big bang happened → Everywhere was hot, so it comes from every direction
* 가장 차가운 빛이 가장 뜨거웠던 때를 말해 줘요. // The coldest light tells us about the hottest time.
---
: 오래된 텔레비전의 지지직거리는 화면에는 우주에서 온 빛이 조금 섞여 있었어요. // The snowy static on old televisions contained a little light from the beginning of the universe.
: 이 빛은 하늘의 모든 방향에서 똑같이 와요. 별도 은하도 없는 캄캄한 곳에서도요. // This light comes equally from every direction, even from dark places with no stars or galaxies.
$ 2.90 × 10⁻³ ÷ (1.06 × 10⁻³) = 2.74 K :: 꼭대기 파장으로 온도를 구하면 이 점 칠 켈빈이에요. 아주 차가워요. // From the peak wavelength, its temperature is 2.7 kelvins. It is extremely cold.
? 그런데 이것이 왜 뜨거운 대폭발의 증거일까요? // So why is it evidence for a hot big bang?
: 처음에는 삼천 켈빈의 눈부신 빛이었어요. 우주가 천백 배 커지면서 파장도 천백 배 늘어나 식은 거예요. // It began as dazzling light at 3000 kelvins. Space grew 1100 times, and the wavelength stretched with it, so the light cooled.
: 거의 고르지만 아주 조금씩 달라요. 그 작은 차이가 뭉쳐 은하가 되고 우리가 되었어요. // It is almost even but not quite. Those tiny differences clumped together and became galaxies, and us.
: 정리할게요. 파장으로 온도를 재고, 온도의 비로 우주가 커진 정도를 재요. // To sum up, wavelength gives temperature, and the ratio of temperatures tells how much the universe has grown.
@ses4u-c
# 화성으로 가는 가장 아끼는 길 // The cheapest road to Mars
k 2,5
~tab # | [태양에서의 거리 (AU)~Distance from the Sun (AU)] | [공전 주기 (년)~Orbital period (years)] ; [지구~Earth] | 1.00 | 1.00 ; [화성~Mars] | 1.52 | 1.88 ; [우주선의 궤도~Spacecraft orbit] | [1.00에서 1.52~from 1.00 to 1.52] | ?
S 우주선은 연료를 아끼려고 지구에서 화성까지 곧게 가지 않아요. 태양을 도는 타원의 절반을 따라가요. // To save fuel, a spacecraft does not fly straight to Mars. It follows half of an ellipse around the Sun.
? 화성까지 며칠이 걸리는지 케플러의 법칙으로 구해 보세요. // Use Kepler's laws to find how many days the trip takes.
- 타원의 긴반지름을 구한다 // Find the semi-major axis of the ellipse
- T² = a³을 쓰고 절반만 센다 // Use T² = a³ and take half
> a = (1.00 + 1.52) ÷ 2 = 1.26 AU :: 태양에 가장 가까운 거리와 먼 거리의 평균이에요. // It is the average of the nearest and farthest distances from the Sun.
> T = √(1.26³) = 1.41년 || T = √(1.26³) = 1.41 years :: 거리를 AU, 시간을 년으로 쓰면 상수가 1이에요. // With AU and years, the constant is 1.
> 절반: 0.707년 = 258일 || half: 0.707 years = 258 days :: 가까운 쪽 끝에서 먼 쪽 끝까지만 가요. // The craft goes only from the near end to the far end.
^ 지구와 화성의 주기 1.00과 1.88 사이에 1.41이 있으니 알맞아요. 실제 탐사선도 일곱에서 열 달이 걸렸어요. // The value 1.41 lies between 1.00 and 1.88, as it should. Real probes have taken about 7 to 10 months.
? 아무 때나 떠나면 왜 안 될까요? 떠날 때 화성은 지구보다 몇 도 앞에 있어야 할까요? // Why can it not leave at any time? How far ahead of Earth must Mars be at launch?
> 258일 동안 화성: 258 ÷ 687 × 360° = 135° || in 258 days Mars moves 258 ÷ 687 × 360° = 135° :: 화성의 한 해는 687일이에요. // A year on Mars is 687 days.
> 우주선은 180° → 180 − 135 = 45° 앞 || the craft moves 180° → 180 − 135 = 45° ahead :: 날아가는 공을 받으려면 떨어질 곳으로 가야 하는 것과 같아요. // It is like running to where a ball will land.
> 이런 때는 1 ÷ (1 − 1/1.88) = 2.14년마다 || this happens every 1 ÷ (1 − 1/1.88) = 2.14 years :: 지구가 화성을 한 바퀴 따라잡아야 다시 같은 모양이 돼요. // Earth must gain a full lap on Mars for the same arrangement to return.
? 가는 동안 엔진을 끄고 있어도 되는 까닭과, 우주선이 점점 느려지는 까닭을 설명해 보세요. // Explain why the engine can be off during the trip, and why the craft slows down on the way.
> 관성 + 태양의 중력 → 타원 || inertia + the Sun's gravity → ellipse :: 뉴턴이 케플러의 법칙을 설명한 방법이에요. 우주에는 멈추게 할 공기가 없어요. // This is how Newton explained Kepler's laws. There is no air in space to stop it.
> 멀어질수록 느려짐 = 케플러 제2법칙 || slows as it moves away = Kepler's second law :: 운동 에너지가 태양의 중력을 거슬러 오르는 데 쓰여요. // Its kinetic energy is spent climbing against the Sun's gravity.
! 화성까지의 거리를 속력으로 나누기 → 지구도 화성도 움직이니 궤도의 절반으로 셈해요 // Distance to Mars ÷ speed → Both planets move, so use half an orbit
* 화성은 겨냥하는 곳이 아니라 만날 약속을 하는 곳이에요. // You do not aim at Mars. You make an appointment with it.
---
: 화성에 가려면 화성을 향해 쏘면 될까요? 아니에요. 도착할 때쯤 화성은 다른 곳에 가 있어요. // To go to Mars, do you aim at Mars? No. By the time you arrive, it will be somewhere else.
: 연료를 가장 아끼는 길은 태양을 도는 타원의 절반이에요. 한쪽 끝은 지구, 다른 쪽 끝은 화성의 궤도에 닿아요. // The road that saves the most fuel is half an ellipse around the Sun. One end touches Earth's orbit and the other touches that of Mars.
$ a = 1.26 → T = 1.41 :: 두 거리의 평균은 일 점 이육이에요. 세제곱하고 제곱근을 내면 한 바퀴에 일 점 사일 년이죠. // The average distance is 1.26. Cube it, take the square root, and one full orbit is 1.41 years.
$ 0.707 → 258 :: 우리는 절반만 가면 되니 이백오십팔 일이에요. // We need only half of it, which is 258 days.
? 그럼 언제든 떠나도 될까요? // So can we leave whenever we like?
: 화성이 사십오 도 앞에 있을 때 떠나야 해요. 이 기회는 이 년 두 달쯤마다 한 번씩 와요. // We must leave when Mars is 45 degrees ahead. That chance comes only about every 2 years and 2 months.
: 정리할게요. 케플러의 법칙으로 걸리는 시간을 구하고, 그동안 화성이 갈 자리를 셈하세요. // To sum up, use Kepler's law to find the time, and work out where Mars will be by then.
# 세 자매 행성의 다른 운명 // Three sister planets with different fates
k 4,1,3
~tab # | [금성~Venus] | [지구~Earth] | [화성~Mars] ; [태양에서의 거리 (AU)~Distance from the Sun (AU)] | 0.72 | 1.00 | 1.52 ; [공기가 없을 때의 온도 (°C)~Temperature with no greenhouse effect (°C)] | −44 | −18 | −63 ; [실제 평균 온도 (°C)~Actual mean temperature (°C)] | 464 | 15 | −60 ; [겉의 기압 (지구 = 1)~Surface pressure (Earth = 1)] | 92 | 1 | 0.006 ; [질량 (지구 = 1)~Mass (Earth = 1)] | 0.82 | 1 | 0.11
S 세 행성은 같은 원반의 안쪽에서 암석으로 태어났어요. 그런데 지금은 하나만 생명이 살 수 있어요. // The three planets formed from rock in the inner part of the same disk. Yet today, only one can support life.
? 세 행성의 온실 효과의 크기를 구하고, 금성이 뜨거운 까닭이 태양과의 거리만은 아님을 보여 보세요. // Find the size of the greenhouse effect on each planet, and show that Venus is not hot just because it is close to the Sun.
- 실제 온도에서 공기가 없을 때의 온도를 뺀다 // Subtract the temperature without a greenhouse effect
- 물이 어떤 상태였을지 따라가 본다 // Follow what happened to the water
> 금성 508, 지구 33, 화성 3 °C || Venus 508, Earth 33, Mars 3 °C :: 공기의 두께와 성분이 온도를 바꿔요. // The amount and kind of air changes the temperature.
> 금성은 구름이 빛을 많이 되비쳐 −44 °C여야 함 || Venus should be −44 °C, since its clouds reflect much light :: 햇빛만 치면 지구보다 추워야 하니, 뜨거운 것은 두꺼운 CO₂ 때문이에요. // Counting only the sunlight it absorbs, it would be colder than Earth. Its thick CO₂ makes it hot.
> 물의 증발 → 온실 효과 → 더 증발 || water evaporates → more greenhouse effect → more evaporation :: 양성 되먹임이 끝까지 가서 바다가 사라졌어요. // This positive feedback ran to the end, and any oceans were lost.
^ 지구에도 금성만큼의 탄소가 있어요. 다만 비에 녹아 석회암 속에 갇혀 있을 뿐이에요. // Earth has about as much carbon as Venus, but rain has locked it up in limestone.
? 화성에는 강이 흐른 흔적이 있어요. 물과 공기는 어디로 갔을까요? // Mars has traces of ancient rivers. Where did its water and air go?
> 질량 0.11 → 약한 중력, 빨리 식은 속 || mass 0.11 → weak gravity, fast-cooling interior :: 작은 행성은 열을 빨리 잃어요. 핵이 식자 자기장이 사라졌어요. // Small planets lose heat quickly. When the core cooled, the magnetic field faded.
> 태양풍이 공기를 벗겨 냄 → 물은 얼거나 날아감 || solar wind stripped the air → water froze or escaped :: 기압이 낮으면 물은 액체로 있을 수 없어요. // At such low pressure, liquid water cannot last.
? 외계 행성이 "생명 가능 지대에 있다"는 뉴스를 들으면 무엇을 더 물어야 할까요? // When you hear that a planet is "in the habitable zone," what else should you ask?
> 질량, 공기의 성분, 자기장, 별의 폭발 || mass, air, magnetic field, flares from its star :: 표에서 거리만으로는 온도를 맞히지 못했어요. // The table shows that distance alone does not predict temperature.
> 물이 있어도 생명이 있다는 뜻은 아님 || water does not prove life :: 알맞은 거리는 필요한 조건이지 충분한 조건이 아니에요. // The right distance is necessary but not sufficient.
! 금성이 뜨거운 것은 태양에 가깝기 때문이라고 하기 → 더 가까운 수성의 평균보다도 뜨거워요. 온실 효과 때문이에요 // Venus is hot because it is close to the Sun → It is hotter than Mercury, which is closer. The cause is its greenhouse effect
* 거리는 출발점일 뿐, 질량과 공기가 행성의 운명을 정해요. // Distance is only the start. Mass and air decide a planet's fate.
---
: 금성, 지구, 화성은 같은 곳에서 태어난 자매예요. 그런데 하나는 불지옥, 하나는 얼음 사막이 되었어요. // Venus, Earth and Mars are sisters, born in the same region. Yet one became an oven and another a frozen desert.
? 태양에서의 거리 때문일까요? // Is it because of their distances from the Sun?
$ -44 °C → 464 °C :: 금성은 두꺼운 구름이 햇빛을 되비쳐서, 공기의 효과가 없다면 지구보다 추워야 해요. 그런데 사백육십사 도예요. // Venus has thick clouds that reflect sunlight. Without its air, it should be colder than Earth. But it is 464 degrees.
: 이산화 탄소가 열을 가두었어요. 물이 증발할수록 더 뜨거워지고, 뜨거울수록 더 증발했어요. // Carbon dioxide trapped the heat. The more water evaporated, the hotter it got, and the hotter it got, the more evaporated.
: 화성은 너무 작았어요. 속이 빨리 식어 자기장을 잃고, 태양풍이 공기를 벗겨 갔어요. // Mars was too small. Its inside cooled fast, it lost its magnetic field, and the solar wind stripped away its air.
: 지구는 알맞은 크기와 비와 바다 덕분에 이산화 탄소를 돌 속에 가두어 두었어요. // Thanks to its size, its rain and its oceans, Earth locked much of its carbon dioxide away in rock.
: 정리할게요. 알맞은 거리만으로는 모자라요. 질량과 공기와 자기장까지 물어보세요. // To sum up, the right distance is not enough. Ask about the mass, the air and the magnetic field as well.
@ses4u-d
# 돌 사이에서 사라진 시간 // The time that is missing between rocks
k 1,2,3
~tab [위에서 아래로~From top to bottom] | [관찰~Observation] | [남은 ²³⁵U~²³⁵U remaining] ; [사암~Sandstone] | [바닥에 화강암 자갈, 약 5억 년 전 삼엽충~granite pebbles at its base, trilobites of about 500 million years ago] | - ; [경계면~Boundary] | [울퉁불퉁하고 풍화됨~uneven and weathered] | - ; [검은 암맥~Dark dyke] | [화강암을 자르지만 사암은 못 자름~cuts the granite but not the sandstone] | 50% ; [화강암~Granite] | [가장 아래~at the bottom] | 25%
S 어느 협곡의 절벽을 조사했어요. ²³⁵U는 반감기 7.04억 년으로 ²⁰⁷Pb이 돼요. // A canyon wall was studied. ²³⁵U decays to ²⁰⁷Pb with a half-life of 704 million years.
? 사건의 차례를 쓰고, 사암과 그 아래 바위 사이에서 사라진 시간이 얼마인지 구해 보세요. // Put the events in order, and find how much time is missing between the sandstone and the rock beneath it.
- 상대 연대로 차례부터 정한다 // Use relative dating to set the order first
- 화성암의 나이를 반감기로 구한다 // Use half-lives to date the igneous rocks
> 화강암: 25% → 반감기 2번 → 14.1억 년 || granite: 25% → 2 half-lives → 1408 million years :: 마그마가 굳을 때 시계가 0에서 시작해요. // The clock starts at zero when the magma solidifies.
> 암맥: 50% → 1번 → 7.0억 년 || dyke: 50% → 1 half-life → 704 million years :: 자르는 것이 잘리는 것보다 젊어요. 나이와 맞아요. // A rock that cuts is younger than what it cuts, and the ages agree.
> 화강암 → 암맥 → 솟아올라 깎임 → 바다가 덮음 → 사암 || granite → dyke → uplift and erosion → sea covers it → sandstone :: 자갈이 된 화강암은 사암보다 먼저 있었어요. // The granite must be older than the sandstone that contains its pebbles.
> 7.0억 − 5.0억 = 적어도 2억 년이 사라짐 || 704 − 500 = at least 204 million years missing :: 경계면은 부정합이에요. 그동안의 기록은 깎여 나갔거나 쌓이지 않았어요. // The boundary is an unconformity. The record of that time was eroded or never laid down.
^ 화강암 바로 위만 보면 14.1억 − 5.0억 = 9억 년이 넘게 비어 있어요. 화강암은 깊은 곳에서 굳으니 그 위의 돌이 몇 km나 깎인 거예요. // Directly above the granite, over 900 million years are missing. Granite forms deep down, so kilometres of rock were removed.
? 사암의 나이는 왜 우라늄으로 바로 잴 수 없을까요? // Why can uranium not date the sandstone directly?
> 모래알은 더 오래된 바위의 조각 || its grains are pieces of older rock :: 재면 모래알이 태어난 때가 나와요. 사암은 그보다 젊다는 것만 알 수 있어요. // We would get the age of the grains. The sandstone can only be younger than that.
> 삼엽충 = 표준 화석 || trilobites = index fossils :: 짧은 시대에 넓게 산 화석은 퇴적암의 나이를 좁혀 줘요. // Fossils that lived widely but briefly narrow down the age.
? 다른 곳에서 이 암맥이 어떤 이암층까지 자르고 있었어요. 이암의 나이에 대해 무엇을 말할 수 있을까요? // Elsewhere, the same dyke also cuts a mudstone. What can you say about the age of the mudstone?
> 7.0억 년보다 오래됨 || older than 704 million years :: 이 협곡에서는 사라진 시간의 기록이 그곳에는 남아 있는 거예요. // Part of the time missing here is recorded there.
> 여러 곳을 이어야 전체 역사가 됨 || many places together make the full history :: 어느 한 절벽도 지구의 책을 모두 갖고 있지 않아요. // No single cliff holds the whole book of Earth.
! 닿아 있는 두 층은 이어서 쌓였다고 하기 → 부정합이면 수억 년이 비어 있을 수 있어요 // Layers that touch formed one after the other → At an unconformity, hundreds of millions of years may be missing
* 돌이 없는 자리도 시간의 기록이에요. // The absence of rock is also a record of time.
---
: 절벽에 손을 짚어 보세요. 한 뼘 위와 한 뼘 아래의 나이가 이억 년 넘게 차이 날 수 있어요. // Put your hand on a cliff. The rock just above and just below your hand may differ in age by over 200 million years.
: 먼저 차례를 정해요. 암맥은 화강암을 자르니 더 젊고, 사암은 자르지 못했으니 사암이 더 젊어요. // First, the order. The dyke cuts the granite, so it is younger. It does not cut the sandstone, so the sandstone is younger still.
$ 25% | 50% :: 화강암의 우라늄은 반의 반이 남았으니 두 번, 암맥은 반이 남았으니 한 번 줄었어요. // The granite has a quarter of its uranium left, so 2 half-lives. The dyke has half, so 1.
? 그럼 암맥과 사암 사이에는 무슨 일이 있었을까요? // So what happened between the dyke and the sandstone?
: 땅이 솟아 깎였어요. 그동안의 기록은 바람과 물에 쓸려 갔죠. 그 경계를 부정합이라고 해요. // The land rose and was worn down. The record of that time was carried away by wind and water. The boundary is called an unconformity.
$ 704 - 500 = 204 :: 암맥과 화석을 견주면 적어도 이억 년이 비어 있어요. // Comparing the dyke with the fossils, at least 200 million years are missing.
: 정리할게요. 차례는 자른 모양으로, 숫자는 화성암으로, 빈 시간은 둘의 차로 찾으세요. // To sum up, get the order from what cuts what, the numbers from igneous rock, and the missing time from the difference.
# 얼음 속에 갇힌 옛날 공기 // Ancient air trapped in ice
k 4,2
~gr [몇 천 년 전~thousand years ago] ; [값~value] ; [남극의 기온 변화 (°C)~Antarctic temperature change (°C)]= 140,-8 130,3 120,0 110,-4 90,-5 70,-7 50,-6 20,-9 10,0 0,0 | [CO₂ ÷ 10 (ppm)~CO₂ ÷ 10 (ppm)]= 140,19 130,28.5 120,27 110,24.5 90,23 70,23 50,21 20,18.5 10,26.5 0,28
S 남극의 얼음을 깊이 뚫어 얻은 기록이에요. 얼음 분자로 기온을, 갇힌 공기 방울로 CO₂를 알 수 있어요. 맨 오른쪽은 산업화 전이고, 지금은 CO₂가 425 ppm쯤이에요. // This record comes from a deep ice core in Antarctica. The ice itself shows the temperature, and trapped air bubbles show the CO₂. The right-hand end is before industry began. Today, CO₂ is about 425 ppm.
? 빙하기가 끝날 때(2만 년 전에서 1만 년 전) CO₂가 늘어난 빠르기를 구하고, 지난 170년과 견주어 보세요. // Find how fast CO₂ rose at the end of the ice age, from 20 000 to 10 000 years ago, and compare it with the last 170 years.
- 두 시기의 변화량을 시간으로 나눈다 // Divide the change by the time for each period
- 범위를 벗어났는지도 본다 // Also check whether it lies outside the past range
> (265 − 185) ÷ 10 000 = 0.0080 ppm/년 || (265 − 185) ÷ 10 000 = 0.0080 ppm/year :: 그래프의 값에 10을 곱해 읽어요. // Multiply the values on the graph by 10.
> (425 − 280) ÷ 170 = 0.85 ppm/년 || (425 − 280) ÷ 170 = 0.85 ppm/year :: 산업화 뒤의 변화예요. // This is the change since industry began.
> 0.85 ÷ 0.0080 ≈ 110배 || 0.85 ÷ 0.0080 ≈ 110 times :: 자연의 가장 큰 변화보다 백 배쯤 빨라요. // This is about 100 times as fast as one of the largest natural changes.
^ 14만 년 동안 CO₂는 185에서 285 ppm 사이였어요. 425는 이 범위를 훨씬 벗어나요. // For 140 000 years, CO₂ stayed between 185 and 285 ppm. A value of 425 is far outside that range.
? 두 곡선이 함께 움직여요. 그럼 CO₂가 빙하기를 끝낸 첫째 원인일까요? // The two curves move together. Does that make CO₂ the first cause of the end of the ice age?
> 시작은 궤도의 변화로 달라진 햇빛 || started by changes in sunlight due to Earth's orbit :: 남극에서는 기온이 CO₂보다 조금 먼저 오르기도 해요. // In Antarctica, temperature sometimes rises slightly before CO₂.
> 따뜻해진 바다가 CO₂를 내놓음 → 더 따뜻해짐 || warmer oceans release CO₂ → more warming :: CO₂는 변화를 키운 되먹임이에요. 원인이면서 결과이기도 해요. // CO₂ was a feedback that made the change larger, both effect and cause.
? 얼음의 나이는 어떻게 알까요? 탄소-14만으로 되지 않는 까닭은요? // How do we know the age of the ice? Why is carbon-14 not enough?
> 해마다의 층, 화산재, 얼음이 흐르는 모형 || yearly layers, volcanic ash and models of ice flow :: 날짜를 아는 화산재가 다른 기록과 이어 주는 못이 돼요. // Ash of known age pins the record to other records.
> ¹⁴C는 약 5만 년까지 || ¹⁴C works to about 50 000 years :: 반감기가 5730년이라 10만 년이면 거의 남지 않아요. // With a half-life of 5730 years, almost none is left after 100 000 years.
! 옛날에도 CO₂가 변했으니 지금도 자연스러운 일이라고 하기 → 빠르기와 범위가 다르고, 지금의 탄소는 화석 연료에서 왔어요 // CO₂ changed before, so today's rise is natural → The rate and range differ, and today's carbon is from fossil fuels
* 얼음은 온도계이자 공기를 담은 병이에요. // Ice is both a thermometer and a bottle of old air.
---
: 남극의 얼음 속에는 십만 년 전의 공기가 방울째 들어 있어요. 옛날 하늘을 병에 담아 둔 셈이에요. // Inside Antarctic ice are bubbles of air 100 thousand years old. It is like the ancient sky, kept in bottles.
: 그래프를 보면 기온과 이산화 탄소가 손을 잡은 듯 함께 오르내려요. // On the graph, temperature and carbon dioxide rise and fall together, as if holding hands.
$ 0.0080 ppm :: 빙하기가 끝날 때 이산화 탄소는 일 년에 천분의 팔씩 늘었어요. 만 년이나 걸린 일이에요. // When the ice age ended, carbon dioxide rose by 8 thousandths of a unit a year. It took 10 thousand years.
$ 0.85 ppm :: 지난 백칠십 년은 그보다 백 배쯤 빨라요. // Over the last 170 years, the rise has been about 100 times as fast.
? 옛날에도 변했으니 괜찮은 것 아닐까요? // It changed in the past too, so is it nothing to worry about?
: 옛날에는 숲과 동물이 옮겨 갈 시간이 만 년 있었어요. 지금은 백 년이에요. 빠르기가 문제예요. // Back then, forests and animals had 10 thousand years to move. Now they have a hundred. The problem is the speed.
: 정리할게요. 과거의 기록은 얼마나 변했는지만이 아니라 얼마나 빨리 변했는지도 알려 줘요. // To sum up, records of the past tell us not only how much things changed, but how fast.
@ses4u-e
# 결정의 크기가 기억하는 것 // What crystal size remembers
k 2,3
~gr [암맥 가장자리에서의 거리 (m)~distance from the edge of the dyke (m)] ; [결정의 크기 (mm)~crystal size (mm)] ; 0,0.1 0.5,0.4 1,0.9 2,1.7 3,2.1 4,2.2 5,2.1 6,1.7 7,0.9 7.5,0.4 8,0.1
S 셰일 속으로 뚫고 들어간 너비 8 m의 암맥을 가로지르며 결정의 크기를 쟀어요. 암맥 곁의 셰일은 양쪽 2 m까지 검고 단단한 돌로 바뀌어 있어요. // Crystal size was measured across an 8 m wide dyke that pushed into shale. The shale has turned into hard, dark rock for 2 m on both sides.
? 결정의 크기가 이렇게 바뀌는 까닭과, 셰일이 바뀐 까닭을 설명해 보세요. // Explain why crystal size changes this way and why the shale has changed.
- 어디가 빨리 식었을지 생각한다 // Think about where it cooled fastest
- 셰일이 녹았는지, 녹지 않고 바뀌었는지 가른다 // Decide whether the shale melted or changed while solid
> 가장자리: 찬 셰일에 닿음 → 빨리 식음 → 0.1 mm || edge: touches cold shale → cools fast → 0.1 mm :: 원자가 모일 시간이 없어 작은 결정이 많이 생겨요. // Atoms had no time to gather, so many tiny crystals formed.
> 가운데: 천천히 식음 → 2.2 mm || middle: cools slowly → 2.2 mm :: 같은 마그마라도 식는 시간이 다르면 다른 모습이 돼요. // The same magma looks different when it cools at a different rate.
> 셰일 → 열로 다시 결정이 됨 → 접촉 변성암 || shale → recrystallized by heat → contact metamorphic rock :: 녹았다면 화성암이 되었을 거예요. 고체인 채로 바뀐 거예요. // If it had melted, it would have become igneous. It changed while still solid.
^ 그래프가 가운데(4 m)를 중심으로 양쪽이 같아요. 두 벽이 비슷한 온도의 셰일이었다는 뜻이에요. // The graph is symmetrical about the middle, 4 m, so the shale on both sides was at a similar temperature.
? 만약 결정의 크기가 한쪽 끝에서만 작고 다른 끝에서는 2.0 mm라면 어떻게 해석할까요? // What if the crystals were small at only one edge and 2.0 mm at the other?
> 한쪽이 나중에 끊겨 나감 || one side was cut off later :: 큰 결정이 있는 끝은 원래 가운데였고, 단층이나 침식으로 잘렸을 거예요. // The coarse end was once the middle and was removed by a fault or erosion.
> 셰일의 변성된 띠가 그쪽에 없는지 확인 || check whether the baked zone is missing there :: 다른 증거로 가설을 시험해요. // Test the idea with a second line of evidence.
? 큰 결정(10 mm)이 작은 결정(0.2 mm) 사이에 박힌 화산암은 어떤 역사를 가졌을까요? // What is the history of a volcanic rock with large crystals (10 mm) set among tiny ones (0.2 mm)?
> 깊은 곳에서 천천히 + 땅 위에서 빨리 || slowly at depth + quickly at the surface :: 두 번에 나누어 식었어요. 큰 것이 먼저 생겼어요. // It cooled in two stages, and the large crystals formed first.
> 다시 묻혀 열과 압력을 받으면 변성암, 녹으면 마그마로 || if buried again: metamorphic, or magma if melted :: 암석의 순환에는 정해진 순서가 없어요. // The rock cycle has no fixed order.
! 결정이 크면 오래된 돌이라고 하기 → 크기는 나이가 아니라 식은 빠르기를 말해 줘요 // Large crystals mean old rock → Size shows cooling rate, not age
* 결정의 크기는 돌이 식을 때 지닌 시계예요. // Crystal size is a clock that ran while the rock was cooling.
---
: 까만 돌벽이 셰일 사이를 뚫고 서 있어요. 가장자리와 가운데를 들여다보면 알갱이의 크기가 달라요. // A wall of dark rock cuts through the shale. Look closely, and the grains at the edge and the middle are different sizes.
$ 0.1 mm | 2.2 mm :: 가장자리는 눈에 잘 안 보일 만큼 작고, 가운데는 쌀알의 반쯤이에요. // At the edge, they are almost too small to see. In the middle, they are nearly half the size of a grain of rice.
? 같은 마그마에서 나왔는데 왜 다를까요? // They came from the same magma, so why are they different?
: 식은 빠르기가 달라서예요. 찬 셰일에 닿은 곳은 순식간에 굳어 결정이 자랄 틈이 없었어요. // Because they cooled at different speeds. The part touching cold shale hardened at once, and its crystals had no time to grow.
: 셰일도 그냥 있지는 않았어요. 뜨거운 열에 구워져 단단한 변성암이 되었어요. 녹지는 않았고요. // The shale did not stay the same either. It was baked into hard metamorphic rock, but it did not melt.
: 이렇게 결정과 구워진 띠를 함께 보면, 돌이 어떻게 식었는지 되감아 볼 수 있어요. // By looking at the crystals and the baked zone together, we can replay how the rock cooled.
: 정리할게요. 크면 천천히, 작으면 빨리 식은 거예요. 나이와는 상관없어요. // To sum up, large crystals mean slow cooling and small crystals mean fast. It has nothing to do with age.
# 광산이 문을 닫은 뒤 // After the mine closes
k 1,4,5
~flow ⛏️ [황철석이 든 폐석~waste rock with pyrite] > 🌧️ [비와 산소~rain and oxygen] > 🧪 [황산~sulfuric acid] > 🏞️ [강~river]
S 금광이 남긴 폐석 1000톤에는 황철석(FeS₂, 120 g/mol)이 0.90% 들어 있어요. 황철석 1 mol은 비와 공기를 만나 결국 H₂SO₄ 2 mol을 만들어요. 석회암의 CaCO₃는 100 g/mol이에요. // A gold mine left 1000 t of waste rock containing 0.90% pyrite (FeS₂, 120 g/mol). With rain and air, 1 mol of pyrite finally forms 2 mol of H₂SO₄. The CaCO₃ in limestone is 100 g/mol.
? 이 산을 모두 없애려면 석회암이 몇 톤 필요할까요? // How many tonnes of limestone would neutralize all this acid?
- 황철석의 질량을 구한다 // Find the mass of pyrite
- 황철석 1 mol에 CaCO₃ 몇 mol이 필요한지 정한다 // Decide how many moles of CaCO₃ each mole of pyrite needs
> 1000 × 0.0090 = 9.0톤 || 1000 × 0.0090 = 9.0 t :: 1%도 안 되는 광물이 문제를 만들어요. // A mineral that makes up less than 1% causes the problem.
> H₂SO₄ 1개에 CaCO₃ 1개 → 황철석 1개에 2개 || 1 CaCO₃ per H₂SO₄ → 2 per pyrite :: CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂예요. // The reaction is CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂.
> 9.0 × 200 ÷ 120 = 15톤 || 9.0 × 200 ÷ 120 = 15 t :: 황철석 120 g마다 CaCO₃ 200 g이에요. // Each 120 g of pyrite needs 200 g of CaCO₃.
^ 폐석의 1.5%예요. 그러니 폐석에 방해석이 1.5% 넘게 섞여 있다면 스스로 산을 없앨 수 있어요. // That is 1.5% of the waste. So if the rock already holds over 1.5% calcite, it can neutralize itself.
? 석회암을 섞는 대신 산이 생기는 것을 처음부터 막으려면 어떻게 할까요? // How could the acid be prevented from forming in the first place?
> 산소나 물 가운데 하나를 끊음 || cut off either oxygen or water :: 셋(황철석, 물, 산소)이 모두 있어야 반응해요. // All three, pyrite, water and oxygen, are needed.
> 물속에 잠그거나 점토로 덮음 || keep it under water or cover it with clay :: 물속에는 산소가 적고, 점토는 알갱이가 잘아 물이 거의 지나지 못해요. // Water holds little oxygen, and clay is so fine that water hardly passes.
? 광산 회사는 "금이 다 떨어지면 떠나겠다"고 해요. 허가하기 전에 무엇을 약속받아야 할까요? // The company says, "We will leave when the gold runs out." What should it promise before getting a permit?
> 되살리는 비용을 먼저 맡김 || pay a clean-up deposit in advance :: 산은 광산이 닫힌 뒤 수십 년 동안 나올 수 있어요. // Acid can keep forming for decades after closing.
> 물을 오래 재고 공개함 || long-term public water testing :: 금의 값에는 이런 비용도 들어가야 해요. // The price of gold should include these costs.
! 폐석은 그냥 돌이라 안전하다고 하기 → 땅속에서 산소를 못 만나던 광물이 밖으로 나오면 반응해요 // Waste rock is just rock → Minerals that never met oxygen underground react once exposed
* 광물의 성질을 알면 파낸 뒤의 일까지 책임질 수 있어요. // If you know the minerals, you can take responsibility for what happens after digging.
---
: 금을 다 캔 산에는 돌무더기만 남아요. 그런데 비가 올 때마다 강물이 붉어지고 물고기가 사라져요. // When the gold is gone, only piles of rock remain. But each time it rains, the river turns red and the fish disappear.
? 그냥 돌인데 무슨 일일까요? // It is only rock, so what is happening?
: 돌 속의 황철석이 범인이에요. 땅속에서는 산소를 못 만났는데, 파헤쳐지자 비와 산소를 만나 황산을 만들어요. // The culprit is pyrite. Underground, it never met oxygen. Dug up, it meets rain and air and makes sulfuric acid.
$ 1000 × 0.0090 = 9.0 :: 천 톤 가운데 구 톤뿐이에요. 하지만 이것으로도 강을 해치기에 넉넉해요. // It is only 9 tonnes in a thousand. But that is enough to harm a river.
$ 9.0 × 200 ÷ 120 = 15 :: 석회암 십오 톤이 있어야 이 산을 모두 없앨 수 있어요. // It takes 15 tonnes of limestone to neutralize it all.
: 더 좋은 방법은 처음부터 막는 거예요. 물속에 잠그거나 점토로 덮어 산소를 끊어요. // It is better to stop it at the start. Keep it under water or cover it with clay, and cut off the oxygen.
: 정리할게요. 자원을 캘 때는 남는 돌의 광물까지 살펴야 해요. 그 값도 금의 값이에요. // To sum up, when we mine, we must study the minerals in the rock left behind. That is part of the price of gold.
@ses4u-f
# 파 보지 않고 핵의 밀도 재기 // Weighing the core without digging
k 1,3
~tab [값~Quantity] | [자료~Data] ; [지구의 질량~Earth's mass] | 5.97 × 10²⁴ kg ; [지구의 반지름~Earth's radius] | 6370 km ; [지각과 맨틀의 평균 밀도~Mean density of crust and mantle] | 4.5 g/cm³ ; [S파가 사라지는 깊이~Depth where S waves stop] | 2890 km ; [겉에서 줍는 암석~Rocks at the surface] | 2.7 g/cm³
S 가장 깊이 판 구멍도 12 km쯤이에요. 그런데 우리는 6370 km 아래의 핵이 무엇으로 되어 있는지 알아요. // The deepest hole ever drilled is about 12 km. Yet we know what the core, down to 6370 km, is made of.
? 지구 전체의 평균 밀도를 구하고, 핵의 평균 밀도를 어림해 보세요. // Find the mean density of the whole Earth, and estimate the mean density of the core.
- 질량을 부피로 나눈다 // Divide mass by volume
- 핵이 차지하는 부피의 비율을 구해 나눈다 // Find the fraction of the volume that is core
> 5.97 × 10²⁴ ÷ (1.083 × 10²¹) = 5510 kg/m³ = 5.51 g/cm³ :: 겉의 돌 2.7의 두 배예요. 속에 훨씬 무거운 것이 있어야 해요. // This is twice the 2.7 of surface rock, so there must be something much denser inside.
> 핵의 반지름: 6370 − 2890 = 3480 km || core radius: 6370 − 2890 = 3480 km :: S파는 액체를 지나지 못하니, 사라지는 곳이 액체인 바깥 핵의 시작이에요. // S waves cannot pass through liquid, so where they stop is the start of the liquid outer core.
> 부피의 비율: (3480 ÷ 6370)³ = 0.163 || volume fraction: (3480 ÷ 6370)³ = 0.163 :: 반지름은 절반이 넘어도 부피는 6분의 1쯤이에요. // Over half the radius is only about a sixth of the volume.
> (5.51 − 0.837 × 4.5) ÷ 0.163 = 10.7 g/cm³ :: 전체의 밀도는 두 부분을 부피의 비율로 평균한 값이에요. // The overall density is an average weighted by volume.
^ 핵의 질량은 0.163 × 10.7 ÷ 5.51 = 32%로, 알려진 값인 약 3분의 1과 맞아요. // The core holds 0.163 × 10.7 ÷ 5.51 = 32% of the mass, matching the accepted value of about a third.
? 철의 밀도는 땅 위에서 7.9 g/cm³예요. 그런데도 핵이 철이라고 하는 까닭은 무엇일까요? // Iron has a density of 7.9 g/cm³ at the surface. Why do we still say the core is iron?
> 엄청난 압력이 원자를 눌러 밀도가 커짐 || huge pressure squeezes the atoms closer :: 실험실에서 눌러 보면 철은 핵의 압력에서 10보다 조금 더 커요. // In laboratory tests, iron at core pressures is somewhat denser than 10.
> 철 운석, 자기장 || iron meteorites, magnetic field :: 부서진 작은 천체의 핵이 철이고, 자기장을 만들려면 전기가 통하는 액체가 흘러야 해요. // Broken cores of small bodies are iron, and a magnetic field needs a flowing liquid that conducts.
? 같은 방법으로 달(평균 3.3 g/cm³)에 대해 무엇을 말할 수 있을까요? // What does the same reasoning say about the Moon, with a mean density of 3.3 g/cm³?
> 맨틀 암석과 비슷 → 핵이 아주 작음 || close to mantle rock → a very small core :: 달이 지구의 맨틀이 튀어나와 만들어졌다는 생각과 맞아요. // This fits the idea that the Moon formed from mantle rock thrown out by an impact.
> 달에 놓은 지진계가 확인 || seismometers left on the Moon confirm it :: 밀도만으로는 어림이고, 지진파가 있어야 경계를 알 수 있어요. // Density gives only an estimate. Seismic waves are needed to find the boundary.
! 핵이 반지름의 절반이 넘으니 부피도 절반이라고 하기 → 부피는 반지름의 세제곱이라 16%뿐이에요 // Over half the radius means over half the volume → Volume goes with the cube, so it is only 16%
* 갈 수 없는 곳은 무게와 파동으로 들여다봐요. // Where we cannot go, we look with mass and waves.
---
: 땅속 깊은 곳에 무엇이 있는지, 파 보지 않고 어떻게 알까요? 저울과 지진이 알려 줘요. // How can we know what is deep in the ground without digging? A scale and earthquakes tell us.
$ 5.51 | 2.7 :: 지구 전체의 밀도는 오 점 오인데, 우리가 줍는 돌은 이 점 칠이에요. 속이 훨씬 무거운 거예요. // The whole Earth has a density of 5.5, but the rocks we pick up are 2.7. The inside must be far denser.
? 그 무거운 것은 어디서부터 시작될까요? // Where does the dense part begin?
: 지진의 에스파가 이천팔백구십 킬로미터 깊이에서 뚝 끊겨요. 거기부터 액체로 된 핵이에요. // Seismic S waves stop at a depth of 2890 kilometres. That is where the liquid core begins.
$ (3480 ÷ 6370)³ = 0.163 :: 핵의 부피는 전체의 십육 퍼센트뿐이에요. // The core is only 16 percent of the volume.
$ 10.7 :: 그 작은 부피로 전체의 밀도를 끌어올리려면 십 점 칠은 되어야 해요. 눌린 철과 니켈에 꼭 맞아요. // To raise the average that much, its density must be 10.7. That fits squeezed iron and nickel.
: 정리할게요. 질량으로 무거운 것이 있음을 알고, 지진파로 어디인지를 찾아요. // To sum up, mass tells us something heavy is there, and seismic waves tell us where.
# 같은 지진, 다른 피해 // One earthquake, different damage
k 3,5
~tab [동네~District] | [땅속~Ground] | [흔들린 폭 (cm)~Shaking (cm)] | [땅이 떨리는 주기 (초)~Ground period (s)] | [피해~Damage] ; A | [단단한 암반~solid bedrock] | 2 | 0.2 | [거의 없음~almost none] ; B | [옛 호수의 두꺼운 점토~thick clay of an old lake] | 20 | 2.0 | [20층쯤 되는 건물이 무너짐~buildings of about 20 storeys collapse] ; C | [물이 찬 고운 모래~fine sand full of water] | 12 | 1.0 | [집이 기울고 가라앉음~houses tilt and sink]
S 규모 7.0의 지진이 난 도시에서 진원까지의 거리가 같은 세 동네를 견주었어요. 건물이 스스로 떨리는 주기는 층수 × 0.1초쯤이에요. // After a magnitude 7.0 earthquake, three districts at the same distance from the source were compared. The natural period of a building is about 0.1 s times its number of storeys.
? 세 동네의 피해가 다른 까닭을 저마다 설명해 보세요. // Explain why the damage differed in each district.
- 땅이 파동의 진폭을 어떻게 바꾸는지 본다 // See how the ground changes the amplitude of the waves
- 땅의 주기와 건물의 주기를 견준다 // Compare the period of the ground with that of the buildings
> A: 단단한 돌은 파동이 빨리 지나감 → 2 cm || A: waves pass quickly through hard rock → 2 cm :: 에너지가 넓게 퍼져 진폭이 작아요. // The energy is spread out, so the amplitude is small.
> B: 무른 점토에서 느려짐 → 진폭 10배, 20층 × 0.1 = 2.0초 || B: waves slow in soft clay → 10 times the amplitude; 20 storeys × 0.1 = 2.0 s :: 땅과 건물의 주기가 같아 공명이 일어나 점점 크게 흔들려요. // The ground and the buildings have the same period, so resonance makes the shaking grow.
> C: 흔들린 모래가 물처럼 됨 → 액상화 || C: shaken sand behaves like liquid → liquefaction :: 알갱이 사이의 물이 눌려 알갱이를 떼어 놓으니 건물을 받치지 못해요. // Water squeezed between the grains pushes them apart, so they cannot hold up buildings.
^ B에서는 2층집(0.2초)이 오히려 멀쩡할 수 있어요. A에서 위험한 것은 2층쯤 되는 낮은 집이에요. // In B, two-storey houses (0.2 s) may survive. In A, it is the low buildings that match the ground.
? 규모와 진도 가운데 세 동네에서 달랐던 것은 무엇일까요? 규모 8.0이었다면 에너지는 몇 배일까요? // Which differed among the districts, magnitude or intensity? How much more energy would a magnitude 8.0 release?
> 규모는 하나, 진도가 셋 || one magnitude, three intensities :: 규모는 지진의 크기, 진도는 그곳의 흔들림이에요. // Magnitude is the size of the earthquake. Intensity is the shaking at a place.
> 약 32배 || about 32 times :: 규모가 1 커지면 파동의 진폭은 10배, 에너지는 약 32배예요. // One step in magnitude means 10 times the wave amplitude and about 32 times the energy.
? 새 병원을 지을 땅으로 C밖에 없다면 어떻게 해야 할까요? // If C is the only land for a new hospital, what should be done?
> 말뚝을 아래의 단단한 층까지 박음 || drive piles down to firm ground :: 모래가 물처럼 되어도 건물은 기둥이 받쳐요. // Even if the sand turns to liquid, the piles hold the building.
> 모래를 다지고 물길을 냄 || compact the sand and add drains :: 알갱이가 빽빽하면 액상화가 잘 일어나지 않아요. // Tightly packed grains resist liquefaction.
! 진원에서 같은 거리면 피해도 같다고 하기 → 땅의 종류와 건물의 높이가 피해를 크게 바꿔요 // The same distance means the same damage → Ground type and building height change it greatly
* 지진은 땅을 흔들고, 땅은 건물을 골라 흔들어요. // The earthquake shakes the ground, and the ground chooses which buildings to shake.
---
: 같은 지진인데 길 하나를 사이에 두고 한쪽은 멀쩡하고 한쪽은 무너졌어요. 왜 그럴까요? // It was the same earthquake. On one side of the street nothing happened, and on the other, buildings fell. Why?
: 비밀은 발밑의 땅에 있어요. 단단한 암반에서는 이 센티미터만 흔들렸어요. // The secret is in the ground below. On solid bedrock, it moved only 2 centimetres.
$ 2 cm → 20 cm :: 옛날 호수였던 무른 점토에서는 열 배나 크게 흔들렸어요. 그릇에 담긴 젤리처럼요. // On soft clay, once the bottom of a lake, it moved 10 times as far, like jelly in a bowl.
? 그런데 왜 하필 이십 층쯤 되는 건물이 무너졌을까요? // But why was it the buildings of about 20 storeys that fell?
: 땅이 이 초마다 흔들렸고, 이 건물도 이 초마다 흔들리거든요. 그네를 박자에 맞춰 미는 것과 같아요. // The ground swayed every 2 seconds, and so do these buildings. It is like pushing a swing in time.
: 물이 찬 모래는 또 달라요. 흔들리면 물처럼 되어 집이 기울고 가라앉아요. // Sand full of water is different again. When shaken, it acts like a liquid, and houses tilt and sink.
: 정리할게요. 건물을 짓기 전에 땅속부터 물어보세요. 무른가, 물이 찼는가, 박자가 맞는가. // To sum up, before you build, ask about the ground. Is it soft? Is it full of water? Does its rhythm match the building?
`);
(window.DXQ = window.DXQ || []).push(String.raw`
@ses4u-b
T2,4 세 별의 연주 시차와 겉보기 밝기를 쟀어요. 밝기는 태양을 1 pc에 놓았을 때를 1로 했어요. 저마다 거리와 광도를 구하고, 온도와 함께 H-R도에서 어떤 별인지 나누세요. 하늘에서 가장 밝아 보이는 별이 실제로도 가장 밝은지 답하세요. // The parallax and apparent brightness of three stars were measured. Brightness is given with the Sun at 1 pc as 1. Find the distance and luminosity of each, and classify it on the H-R diagram using its temperature. Is the star that looks brightest really the most luminous?
~tab [별~Star] | [시차 (″)~Parallax (″)] | [겉보기 밝기~Apparent brightness] | [겉 온도 (K)~Temperature (K)] ; A | 0.10 | 4.0 | 4000 ; B | 0.025 | 1.0 | 19 000 ; C | 0.20 | 0.10 | 6500
+ 거리 10, 40, 5.0 pc을 구한다 // Finds distances of 10, 40 and 5.0 pc
+ 거리의 제곱을 곱해 400, 1600, 2.5를 구한다 // Multiplies by distance squared to find 400, 1600 and 2.5
+ A는 적색 거성, B와 C는 주계열성이라고 나눈다 // Classifies A as a red giant and B and C as main sequence stars
+ 가장 밝아 보이는 것은 A이지만 실제로는 B라고 답한다 // Answers that A looks brightest but B is most luminous
= 거리는 시차의 역수로 A는 10 pc, B는 40 pc, C는 5.0 pc이다. 밝기는 거리의 제곱에 반비례하므로 광도는 밝기에 거리의 제곱을 곱한다. A는 4.0 × 100 = 400, B는 1.0 × 1600 = 1600, C는 0.10 × 25 = 2.5(태양 = 1)이다. A는 4000 K로 차가운데 태양의 400배로 밝으니 겉넓이가 매우 큰 적색 거성이다. B는 뜨겁고 밝아 주계열의 왼쪽 위에, C는 태양보다 조금 뜨겁고 밝아 주계열의 가운데에 있다. 하늘에서는 A가 가장 밝아 보이지만, 실제로는 네 배 멀리 있는 B가 가장 밝다. 시차를 재지 않았다면 알 수 없었을 것이다. // Distance is the inverse of parallax: 10 pc for A, 40 pc for B and 5.0 pc for C. Brightness falls with the square of distance, so luminosity is brightness times distance squared. A is 4.0 × 100 = 400, B is 1.0 × 1600 = 1600 and C is 0.10 × 25 = 2.5, with the Sun as 1. A is cool at 4000 K but 400 times as luminous as the Sun, so its surface is huge and it is a red giant. B is hot and bright, at the upper left of the main sequence, and C is slightly hotter and brighter than the Sun, near the middle. A looks brightest in the sky, but B, four times farther away, is really the most luminous. Without parallax, we could not have known.
T3,2 한 성단의 별들은 거의 함께 태어났어요. 세 성단에서 주계열에 남아 있는 가장 무거운 별을 찾았어요. 별의 수명이 100억 년 × (질량)^−2.5(질량은 태양 = 1)일 때 저마다 나이를 구하고, 성단 1에는 있고 성단 3에는 없을 천체와 그 반대의 천체를 까닭과 함께 하나씩 쓰세요. // Stars in a cluster formed at almost the same time. In three clusters, the heaviest star still on the main sequence was found. If a star's lifetime is 10 billion years × (mass)^−2.5, with the Sun's mass as 1, find the age of each cluster. Give one kind of object expected in cluster 1 but not in 3, and one in 3 but not in 1, with reasons.
~tab [성단~Cluster] | [남아 있는 가장 무거운 별~Heaviest star left] ; 1 | 10 ; 2 | 2.0 ; 3 | 0.90
+ 약 3200만 년, 18억 년, 130억 년을 구한다 // Finds about 32 million, 1.8 billion and 13 billion years
+ 무거운 별이 먼저 주계열을 떠난다고 설명한다 // Explains that heavier stars leave the main sequence first
+ 성단 1에만 푸른 주계열성이 있다고 쓴다 // States that only cluster 1 has blue main sequence stars
+ 성단 3에는 가벼운 별이 남긴 백색 왜성이 있다고 쓴다 // States that cluster 3 has white dwarfs left by lighter stars
= 남아 있는 가장 무거운 별의 수명이 곧 성단의 나이이다. 성단 1은 100억 × 10^−2.5 = 3200만 년, 성단 2는 100억 × 2.0^−2.5 = 18억 년, 성단 3은 100억 × 0.90^−2.5 = 130억 년이다. 무거운 별은 연료가 많지만 훨씬 밝게 써 버려 먼저 떠난다. 성단 1에는 질량이 태양의 10배에 가까운 푸른 주계열성이 있지만, 성단 3에서는 모두 오래전에 초신성으로 끝나 중성자별이나 블랙홀만 남았다. 반대로 성단 3에는 태양 같은 별이 적색 거성을 거쳐 남긴 백색 왜성이 많다. 성단 1에서는 8배보다 가벼운 별이 아직 주계열에 있어 백색 왜성이 생길 시간이 없었다. // The lifetime of the heaviest star left gives the age of the cluster. Cluster 1 is 10 billion × 10^−2.5 = 32 million years, cluster 2 is 10 billion × 2.0^−2.5 = 1.8 billion years, and cluster 3 is 10 billion × 0.90^−2.5 = 13 billion years. Heavy stars have more fuel but burn it far faster, so they leave first. Cluster 1 still has blue main sequence stars of nearly 10 solar masses. In cluster 3, all of these ended long ago as supernovas and left only neutron stars or black holes. Cluster 3, however, has many white dwarfs, left by Sun-like stars after their red giant stage. In cluster 1, stars below 8 solar masses are still on the main sequence, so there has been no time to make white dwarfs.
C1,5 "대폭발은 우주의 한가운데에서 폭탄이 터진 것"이라고 쓴 동화책이 있어요. 출판사에 이 문장을 고쳐 달라는 편지를 쓰세요. 공간이 커진다는 생각을 비유로 설명하고, 대폭발의 증거 세 가지를 스펙트럼의 관측과 함께 넣은 뒤, 새 문장을 제안하세요. // A picture book says, "The big bang was a bomb that went off in the middle of the universe." Write a letter asking the publisher to correct it. Explain the expansion of space with a comparison, give three pieces of evidence including observations of spectra, and suggest a new sentence.
+ 폭발이 아니라 공간이 늘어난 것이며 중심이 없다고 설명한다 // Explains that space itself expanded and has no centre
+ 은하의 적색 이동이 멀수록 크다는 증거를 쓴다 // Uses the evidence that redshift increases with distance
+ 우주 배경 복사와 수소, 헬륨의 비율을 증거로 쓴다 // Uses background radiation and the ratio of hydrogen to helium
+ 아이가 이해할 새 문장을 쓴다 // Writes a new sentence a child could understand
= 출판사께. 그림이 아름다운 책이지만 한 문장을 고쳐 주십시오. 폭탄은 빈 곳의 한 점에서 터져 밖으로 퍼집니다. 대폭발은 공간 자체가 커진 일입니다. 건포도 빵이 부풀 때 어느 건포도에서 보아도 다른 건포도가 멀어지듯, 우주에는 가운데가 없습니다. 증거는 셋입니다. 첫째, 은하의 스펙트럼에서 수소의 흡수선이 붉은 쪽으로 밀려 있고, 먼 은하일수록 더 많이 밀려 있습니다. 둘째, 하늘의 모든 방향에서 2.7 K의 같은 복사가 옵니다. 한 점에서 터졌다면 한쪽에서만 와야 합니다. 셋째, 오래된 별에서도 수소와 헬륨의 질량이 약 3 대 1로, 뜨거웠던 처음 몇 분을 셈한 값과 맞습니다. 이렇게 바꾸면 어떨까요? "아주 옛날, 온 우주가 뜨겁고 빽빽했는데, 빵이 부풀듯 모든 곳이 한꺼번에 커지기 시작했어요." // Dear publisher, your book is beautifully drawn, but please correct one sentence. A bomb goes off at one point in empty space and spreads outward. In the big bang, space itself grew. When raisin bread rises, every raisin sees the others moving away, and in the same way the universe has no centre. There are three pieces of evidence. First, in the spectra of galaxies, hydrogen absorption lines are shifted toward red, and the shift is larger for more distant galaxies. Second, the same radiation, at 2.7 K, comes from every direction. If there had been a bomb at one point, it would come from one side. Third, even in old stars, hydrogen and helium are in a mass ratio of about 3 to 1, as calculated for the first few hot minutes. How about this? "Long ago, the whole universe was hot and crowded, and then every part of it began to grow at once, like rising bread."
A5,3 세 가지를 관측할 망원경 시간을 나누어야 해요. (가) 먼지 속에서 태어나는 300 K인 별 (나) 블랙홀로 빨려 드는 1.0 × 10^7 K인 기체 (다) 5800 K인 태양 같은 별. 가장 센 빛의 파장을 저마다 구하고(λ = 2.90 × 10^-3 ÷ T), 어떤 망원경을 어디에 놓아야 할지 추천하세요. 블랙홀은 빛을 내지 않는데 어떻게 관측되는지도 쓰세요. // You must assign telescopes to three targets: (i) a newborn star at 300 K inside dust, (ii) gas at 1.0 × 10^7 K falling into a black hole and (iii) a Sun-like star at 5800 K. Find the peak wavelength for each (λ = 2.90 × 10^-3 ÷ T), and recommend the type and location of telescope. Explain how a black hole can be observed when it gives off no light.
+ 9.7 μm, 0.29 nm, 500 nm를 구한다 // Finds 9.7 μm, 0.29 nm and 500 nm
+ 적외선, X선, 가시광선 망원경을 짝짓는다 // Matches infrared, X-ray and visible telescopes
+ X선과 이 적외선은 대기가 막으므로 우주에 둔다고 쓴다 // States that the atmosphere blocks X-rays and much infrared, so these go in space
+ 떨어지는 기체가 뜨거워지거나 짝별이 도는 것으로 안다고 설명한다 // Explains detection by hot infalling gas or an orbiting companion
= (가)는 2.90 × 10^-3 ÷ 300 = 9.7 × 10^-6 m로 적외선, (나)는 2.9 × 10^-10 m, 곧 0.29 nm로 X선, (다)는 5.0 × 10^-7 m로 가시광선이다. (가)에는 적외선 우주 망원경을 쓰겠다. 긴 파장은 먼지를 잘 지나오고, 땅에서는 수증기가 막는 데다 망원경 자신도 300 K라 적외선으로 빛나기 때문이다. (나)의 X선은 대기를 전혀 지나지 못하므로 우주에 두어야 한다. (다)는 땅의 큰 망원경이면 된다. 값도 싸고 고치기 쉽다. 블랙홀은 무거운 별이 초신성으로 끝난 뒤 남은 것이라 빛이 나오지 못한다. 그러나 짝별의 기체가 빨려 들며 서로 비벼 천만 도로 뜨거워져 X선을 내고, 짝별이 보이지 않는 무거운 것 둘레를 도는 속력으로 질량도 알 수 있다. // Target (i) peaks at 2.90 × 10^-3 ÷ 300 = 9.7 × 10^-6 m, in the infrared, (ii) at 2.9 × 10^-10 m, or 0.29 nm, in X-rays, and (iii) at 5.0 × 10^-7 m, in visible light. For (i), I would use an infrared space telescope. Long wavelengths pass through dust, but on the ground water vapour blocks them, and a telescope at 300 K glows in the infrared itself. X-rays from (ii) cannot pass through the atmosphere at all, so that telescope must be in space. For (iii), a large ground telescope is enough, and it is cheaper and easier to repair. A black hole is left when a massive star ends as a supernova, and no light escapes from it. But gas from a companion star rubs together as it falls in, heats to ten million degrees and emits X-rays. The orbital speed of the companion around the unseen object also gives its mass.
A4,1 우주가 커지는 빠르기를 재는 두 방법이 서로 다른 값을 내요. 초신성을 쓰면 73, 우주 배경 복사를 쓰면 67 km/s/Mpc예요. 우주의 나이를 대략 978 ÷ H(십억 년)로 저마다 구하고, 차이가 왜 문제인지 설명하세요. 먼지가 초신성을 어둡게 했는데 몰랐다면 H가 어느 쪽으로 틀리는지 판단하고, 이 차이를 풀 관측을 하나 제안하세요. // Two methods disagree on how fast the universe is expanding: 73 km/s/Mpc from supernovas and 67 from background radiation. Estimate the age for each as 978 ÷ H in billions of years, and explain why the difference matters. If dust had dimmed the supernovas without our knowing, in which direction would H be wrong? Suggest one observation to help settle the difference.
+ 13.4와 14.6(십억 년)을 구한다 // Finds 13.4 and 14.6 billion years
+ 측정 오차보다 차이가 크면 모형이 불완전할 수 있다고 설명한다 // Explains that a gap larger than the errors may mean an incomplete model
+ 먼지가 있으면 거리를 크게 재어 H가 작아진다고 판단한다 // Judges that dust makes distances too large and H too small
+ 다른 원리의 거리 재기 같은 독립된 관측을 제안한다 // Suggests an independent observation, such as another distance method
= 나이는 978 ÷ 73 = 134억 년, 978 ÷ 67 = 146억 년이다. 팽창의 빠르기가 늘 같았다고 본 어림값이라 실제 셈과는 조금 다르다. 두 값의 차이 9%는 저마다의 오차 1~2%보다 크다. 둘 다 바르게 쟀다면 초기 우주에서 지금까지를 잇는 우리의 모형에 빠진 것이 있다는 뜻이라 중요하다. 먼지가 초신성을 어둡게 했다면 우리는 더 멀리 있다고 잘못 잰다. H는 속력을 거리로 나눈 값이므로 작게 나온다. 먼지를 고치면 73보다 커지니 차이는 오히려 벌어져, 먼지로는 설명되지 않는다. 시차를 더 멀리까지 정확히 재거나, 중성자별이 부딪힐 때의 중력파처럼 밝기를 쓰지 않는 방법으로 거리를 재자고 제안한다. // The ages are 978 ÷ 73 = 13.4 and 978 ÷ 67 = 14.6 billion years. These assume a constant rate of expansion, so they differ a little from full calculations. The 9% gap is larger than the errors of 1 to 2% in each method. If both are measured correctly, something is missing from our model linking the early universe to today, and that is why it matters. If dust dimmed the supernovas, we would judge them to be too far away. H is speed divided by distance, so it would come out too small. Correcting for dust would raise it above 73 and widen the gap, so dust cannot explain the difference. I suggest measuring parallax accurately to greater distances, or finding distances without brightness, such as from gravitational waves when neutron stars collide.
@ses4u-c
T2,5 어떤 혜성이 태양에서 0.50 AU까지 다가왔다가 10 AU까지 멀어져요. 가장 가까울 때의 속력은 58 km/s예요. 긴반지름과 주기, 가장 멀 때의 속력을 구하세요. 이 혜성이 대부분의 시간을 어디에서 보내는지 케플러의 제2법칙으로, 가까울 때 빨라지는 까닭을 뉴턴의 생각으로 설명하세요. // A comet comes within 0.50 AU of the Sun and then moves out to 10 AU. Its speed at the closest point is 58 km/s. Find its semi-major axis, its period and its speed at the farthest point. Use Kepler's second law to explain where it spends most of its time, and Newton's ideas to explain why it speeds up when close.
+ 5.25 AU와 약 12년을 구한다 // Finds 5.25 AU and about 12 years
+ 약 2.9 km/s를 구한다 // Finds about 2.9 km/s
+ 같은 시간에 같은 넓이라 먼 곳에 오래 머문다고 설명한다 // Explains with equal areas that it lingers far from the Sun
+ 태양의 중력이 다가올 때 앞으로 당긴다고 설명한다 // Explains that the Sun's gravity pulls it forward as it approaches
= 긴반지름은 (0.50 + 10) ÷ 2 = 5.25 AU이고, 주기는 √(5.25³) = 12.0년이다. 제2법칙에 따라 태양과 혜성을 이은 선은 같은 시간에 같은 넓이를 쓸고 지나간다. 두 끝에서는 거리와 속력의 곱이 같으므로 0.50 × 58 = 10 × v, v = 2.9 km/s이다. 먼 곳에서는 선이 길어 조금만 움직여도 넓이가 채워지므로, 혜성은 12년의 대부분을 목성 궤도 근처나 그 바깥에서 느리게 보내고 태양 곁은 몇 달 만에 지나간다. 뉴턴에 따르면 태양의 중력은 언제나 태양 쪽으로 당긴다. 다가올 때는 그 힘의 일부가 앞쪽을 향해 빨라지고, 멀어질 때는 뒤쪽을 향해 느려진다. 위치 에너지와 운동 에너지가 서로 바뀌는 것이기도 하다. // The semi-major axis is (0.50 + 10) ÷ 2 = 5.25 AU, and the period is √(5.25³) = 12.0 years. By the second law, a line from the Sun to the comet sweeps equal areas in equal times. At the two ends, distance times speed is the same, so 0.50 × 58 = 10 × v and v = 2.9 km/s. Far out, the line is long, so a small movement sweeps the required area. The comet therefore spends most of its 12 years moving slowly near or beyond Jupiter's orbit and passes the Sun within months. According to Newton, gravity always pulls toward the Sun. As the comet approaches, part of that force points forward and speeds it up. As it leaves, part points backward and slows it. In terms of energy, potential and kinetic energy are changing into each other.
T4,2 태양과 질량과 크기가 같은 별의 밝기를 재니 4.0일마다 그래프처럼 어두워졌어요. 어두워진 정도로 행성의 반지름이 별의 몇 배인지, 주기로 거리를 구하세요. 공기가 없을 때의 온도가 278 ÷ √a(K, a는 AU)라면 이 행성에 물이 액체로 있을 수 있는지 판단하고, 태양계가 만들어진 과정으로 볼 때 이 행성이 왜 뜻밖인지 설명하세요. // A star with the Sun's mass and size dims every 4.0 days, as shown. Use the depth of the dip to find the planet's radius as a fraction of the star's, and use the period to find its distance. If its temperature without an atmosphere is 278 ÷ √a in kelvins, with a in AU, judge whether liquid water is possible. Explain why this planet is surprising in view of how the solar system formed.
~gr [시간 (시간)~time (hours)] ; [별의 밝기 (%)~brightness (%)] ; 0,100 1,100 1.5,99 2,99 3,99 3.5,99 4,100 5,100
+ √0.01 = 0.10배를 구한다 // Finds √0.01 = 0.10
+ 약 0.049 AU를 구한다 // Finds about 0.049 AU
+ 약 1250 K라 액체 물이 없다고 판단한다 // Finds about 1250 K and judges that liquid water is impossible
+ 큰 기체 행성은 얼음이 있는 먼 곳에서 생겨 안으로 옮겨 왔을 것이라고 설명한다 // Explains that a gas giant likely formed far out where ice existed and moved inward
= 별빛이 1% 줄었으니 행성이 별의 원판의 1%를 가린 것이다. 넓이는 반지름의 제곱이므로 반지름은 √0.01 = 0.10배로, 목성만 한 크기이다. 주기는 4.0 ÷ 365 = 0.0110년이고 a³ = T²에서 a = 0.049 AU로, 수성보다 8배쯤 가깝다. 온도는 278 ÷ √0.049 = 1250 K, 약 980 °C이므로 액체 물은 있을 수 없다. 태양계에서는 별에 가까운 곳이 뜨거워 암석과 금속만 굳었고, 얼음이 굳는 먼 곳에서 큰 핵이 자라 기체를 끌어모아 목성이 되었다. 그래서 별 바로 곁의 목성만 한 행성은 뜻밖이다. 먼 곳에서 생긴 뒤 원반의 기체나 다른 행성과 힘을 주고받으며 안쪽으로 옮겨 왔을 것이다. // The light falls by 1%, so the planet covers 1% of the star's disk. Area goes with the square of the radius, so its radius is √0.01 = 0.10 of the star's, about the size of Jupiter. The period is 4.0 ÷ 365 = 0.0110 years, and from a³ = T², a = 0.049 AU, about 8 times closer than Mercury. The temperature is 278 ÷ √0.049 = 1250 K, about 980 °C, so liquid water is impossible. In the solar system, only rock and metal could solidify in the hot region near the Sun. Farther out, ice also solidified, and large cores grew and pulled in gas to become Jupiter. A Jupiter-sized planet right beside its star is therefore surprising. It probably formed far out and moved inward as it interacted with gas in the disk or with other planets.
C5,3 "명왕성이 불쌍해요. 왜 행성에서 쫓아냈어요?"라는 초등학생의 편지에 답장을 쓰세요. 행성의 세 가지 조건을 설명하고, 명왕성이 무엇을 못 갖췄는지, 카이퍼대에서 비슷한 천체가 발견된 일이 왜 이름을 다시 정하게 했는지 담으세요. 이름이 바뀌어도 바뀌지 않는 것도 알려 주세요. // Reply to a child's letter that says, "I feel sorry for Pluto. Why did you kick it out of the planets?" Explain the three conditions for a planet, which one Pluto does not meet, and why finding similar objects in the Kuiper Belt led scientists to rethink the word. Include what does not change when a name changes.
+ 태양을 돌고, 둥글고, 궤도 둘레를 치웠다는 조건을 쓴다 // Gives the conditions: orbits the Sun, is round, has cleared its orbit
+ 셋째 조건을 못 갖췄다고 설명한다 // Explains that Pluto does not meet the third
+ 에리스 같은 비슷한 천체들의 발견과 잇는다 // Links this to similar objects such as Eris
+ 과학의 분류는 증거에 따라 바뀌지만 천체는 그대로라고 말한다 // States that classifications change with evidence but the object does not
= 안녕! 명왕성을 아끼는 마음이 참 예뻐요. 걱정하지 마세요. 명왕성은 어디로도 쫓겨나지 않고 지금도 태양을 돌고 있어요. 바뀐 것은 우리가 붙인 이름뿐이에요. 2006년에 과학자들은 행성이 되려면 세 가지가 필요하다고 정했어요. 태양을 돌 것, 스스로의 중력으로 둥글 것, 그리고 자기가 다니는 길의 둘레를 깨끗이 치웠을 것. 명왕성은 앞의 둘은 갖췄지만 길에 비슷한 얼음 친구들이 아주 많아요. 이곳을 카이퍼대라고 해요. 명왕성만 한 에리스가 발견되자, 둘 다 행성이라고 하면 곧 수십 개가 될 판이었어요. 그래서 왜소 행성이라는 새 모둠을 만들었지요. 명왕성은 꼴찌 행성에서 새 가족의 맏이가 된 셈이에요. // Hello! It is lovely that you care about Pluto. Do not worry. Pluto was not sent anywhere, and it is still going around the Sun. Only the name we gave it has changed. In 2006, scientists decided that a planet must do three things: go around the Sun, be round because of its own gravity, and have cleared the area around its path. Pluto does the first two, but its path is full of icy friends, in a region called the Kuiper Belt. When Eris was found, about the same size as Pluto, calling both of them planets would soon have meant dozens of planets. So scientists made a new group, the dwarf planets. You could say that Pluto went from being the smallest planet to being the eldest child of a new family.
A2,5 북극의 바다 얼음을 날마다 살필 위성의 궤도를 골라요. (가) 적도 위 정지 궤도(지구 중심에서 42 200 km) (나) 두 극을 지나는 낮은 궤도(7170 km). 달(384 400 km, 27.3일)과 케플러의 제3법칙으로 (나)의 주기를 분으로 구하고, 하루에 몇 바퀴 도는지 구하세요. 하나를 고르고, 케플러의 법칙을 태양이 아닌 지구에도 쓸 수 있는 까닭을 쓰세요. // Choose an orbit for a satellite that checks Arctic sea ice every day: (i) geostationary above the equator, 42 200 km from Earth's centre, or (ii) a low orbit over both poles, at 7170 km. Use the Moon (384 400 km, 27.3 days) and Kepler's third law to find the period of (ii) in minutes and the number of orbits per day. Choose one, and explain why Kepler's laws work for Earth as well as for the Sun.
+ T²/r³이 같음을 써서 약 100분을 구한다 // Uses constant T²/r³ to find about 100 minutes
+ 하루 약 14바퀴를 구한다 // Finds about 14 orbits per day
+ 정지 궤도에서는 북극이 비스듬하거나 안 보인다고 설명한다 // Explains that the Arctic is seen edge-on or not at all from the equator
+ 중력이 원인이라 중심 천체가 바뀌어도 상수만 달라진다고 설명한다 // Explains that gravity is the cause, so only the constant changes with the central body
= 같은 지구를 도는 천체끼리는 T²/r³이 같다. 그래서 T = 27.3 × (7170 ÷ 384 400)^1.5 = 0.0695일 = 100분이고, 하루에 1440 ÷ 100 = 14바퀴쯤 돈다. (나)를 고르겠다. 정지 위성은 늘 같은 곳을 보지만 적도 위에 있어 북극은 지평선 가까이 비스듬히 보이거나 아예 보이지 않고, 36 000 km나 떨어져 자세하지도 않다. (나)는 돌 때마다 북극을 지나고, 그동안 지구가 25°쯤 돌아 하루면 지구 전체를 훑는다. 겨울에는 해가 뜨지 않으므로 전파를 쏘는 장비를 실어야 한다. 케플러는 행성에서 규칙을 찾았지만, 뉴턴은 그 까닭이 중력임을 보였다. 중심 천체의 질량에 따라 상수만 달라질 뿐 달에도 위성에도 똑같이 맞는다. // For objects orbiting the same Earth, T²/r³ is the same. So T = 27.3 × (7170 ÷ 384 400)^1.5 = 0.0695 days = 100 minutes, or about 1440 ÷ 100 = 14 orbits a day. I choose (ii). A geostationary satellite always watches the same area, but from above the equator the Arctic is seen at a low slant or not at all, and from 36 000 km away there is little detail. Satellite (ii) crosses the Arctic on every orbit. Meanwhile Earth turns about 25°, so in a day it scans the whole planet. In winter the Sun does not rise there, so it should carry radar. Kepler found the pattern in the planets, but Newton showed that gravity is the reason. Only the constant changes with the mass of the central body, so the law fits the Moon and satellites as well.
A3,1 세 운석을 연구한 자료로, 우주 기지에 쓸 소행성을 골라요. 저마다 어디서 어떻게 생겼는지 태양계의 탄생과 이어 설명하고, 로켓 연료로 쓸 물을 얻을 소행성과 건물에 쓸 금속을 얻을 소행성을 추천하세요. 세 나이가 모두 비슷한 것은 무엇을 뜻하나요? // Use data from three meteorites to choose asteroids for a space base. Explain where and how each formed in the early solar system. Recommend one source of water for rocket fuel and one of metal for construction. What does it mean that all three ages are so similar?
~tab [운석~Meteorite] | [성분~Composition] | [나이 (억 년)~Age (100 million years)] ; P | [철 91%, 니켈 8%~iron 91%, nickel 8%] | 45.6 ; Q | [진흙 광물, 물 10%, 탄소 2%~clay minerals, water 10%, carbon 2%] | 45.7 ; R | [규산염 암석, 물 0.1%~silicate rock, water 0.1%] | 45.6
+ P는 녹아 나뉜 작은 천체의 핵이라고 설명한다 // Explains P as the core of a small body that melted and separated
+ Q는 태양에서 멀고 찬 곳에서 생겼다고 설명한다 // Explains that Q formed in a cold region far from the Sun
+ 물은 Q, 금속은 P라고 추천한다 // Recommends Q for water and P for metal
+ 태양계가 약 46억 년 전 한꺼번에 생겼다는 뜻이라고 쓴다 // States that the solar system formed all together about 4.6 billion years ago
= P는 거의 철과 니켈이다. 한때 녹을 만큼 뜨거웠던 작은 천체 속에서 무거운 금속이 가라앉아 핵이 되었고, 나중에 충돌로 깨져 드러난 것이다. Q는 물과 탄소가 많다. 태양에서 멀어 얼음이 남을 수 있는 찬 원반에서 생겨 한 번도 크게 데워지지 않았다. R은 태양에 더 가까운 뜨거운 곳에서 암석만 굳은 것이다. 그래서 물은 Q와 같은 소행성에서 얻고, 전기로 수소와 산소로 나누어 연료로 쓴다. 금속은 P와 같은 소행성에서 얻겠다. 다만 단단해 자르기 어려우니 가는 길에 드는 연료와 함께 따져야 한다. 세 나이가 45.6~45.7억 년으로 거의 같은 것은 태양계의 천체들이 하나의 원반에서 짧은 때에 함께 태어났다는 증거이다. // P is almost pure iron and nickel. Inside a small body that was once hot enough to melt, heavy metal sank to form a core, and a later collision broke it open. Q is rich in water and carbon. It formed in the cold part of the disk, far enough from the Sun for ice to survive, and was never strongly heated. R formed nearer the Sun, where only rock could solidify. So I would get water from an asteroid like Q and split it with electricity into hydrogen and oxygen for fuel. I would get metal from one like P, although it is hard to cut, and the fuel needed to reach it must be counted too. The ages, 4.56 to 4.57 billion years, are almost the same. This is evidence that the bodies of the solar system were born together from one disk in a short time.
@ses4u-d
T2,1 호수 바닥의 진흙을 뚫어 깊이마다 나뭇조각의 탄소-14 나이를 쟀어요. 쌓인 빠르기를 구하고, 규칙에서 벗어난 자료를 찾아 두 가지로 설명해 보세요. 어느 설명이 맞는지 가릴 방법도 제안하세요. 70 cm의 나뭇조각에는 처음의 ¹⁴C가 몇 % 남아 있을까요? (반감기 5730년) // Mud was drilled from a lake bed, and pieces of wood at each depth were dated with carbon-14. Find the rate of deposition. Identify the result that breaks the pattern, give two possible explanations and suggest how to decide between them. What percentage of the original ¹⁴C is left in the wood at 70 cm? (half-life 5730 years)
~tab [깊이 (cm)~Depth (cm)] | [나이 (년)~Age (years)] ; 10 | 1000 ; 30 | 3000 ; 50 | 9000 ; 70 | 7000 ; 90 | 9000
+ 100년에 1 cm를 구한다 // Finds 1 cm per 100 years
+ 50 cm의 9000년이 5000년이어야 한다고 찾는다 // Finds that 9000 years at 50 cm should be 5000
+ 오래된 나무가 씻겨 왔거나 시료가 오염되었다고 설명한다 // Suggests that older wood washed in or the sample was contaminated
+ 약 43%를 구하고 가릴 방법을 제안한다 // Finds about 43% and suggests a way to decide
= 10 cm에 1000년, 90 cm에 9000년이므로 100년에 1 cm씩 쌓였다. 이 규칙이면 50 cm는 5000년이어야 하는데 9000년이다. 지층 누중의 법칙에 따라 아래층이 더 오래되어야 하지만 50 cm가 70 cm보다 오래된 것으로 나왔다. 첫째, 홍수가 강가의 오래된 나무를 씻어 와 5000년 전의 진흙에 묻었을 수 있다. 나무의 나이는 나무가 죽은 때이지 묻힌 때가 아니다. 둘째, 오래된 탄소가 시료에 섞였을 수 있다. 같은 층에서 그 자리에 자란 물풀의 씨를 재거나, 가까운 다른 곳을 뚫어 견주면 가릴 수 있다. 70 cm의 나무에는 (1/2)^(7000 ÷ 5730) = (1/2)^1.22 = 43%가 남아 있다. // From 1000 years at 10 cm to 9000 years at 90 cm, the mud built up at 1 cm per 100 years. At 50 cm the age should be 5000 years, not 9000. By the law of superposition, lower layers should be older, yet 50 cm appears older than 70 cm. First, a flood may have washed old wood from a river bank into mud 5000 years old. The date tells when the tree died, not when it was buried. Second, older carbon may have contaminated the sample. We could decide by dating seeds of water plants that grew in that same layer, or by drilling nearby and comparing. The wood at 70 cm has (1/2)^(7000 ÷ 5730) = (1/2)^1.22 = 43% of its original ¹⁴C.
C3,4 방송 다큐멘터리의 해설을 쓰세요. 제목은 "산소가 없던 지구"예요. 약 25억 년 전의 바다에서 붉은 철의 층이 쌓인 까닭, 남세균이 한 일, 산소가 늘자 생긴 좋은 일과 나쁜 일을 담고, 이것을 어떤 암석과 화석의 증거로 아는지 시청자에게 설명하세요. // Write the narration for a TV documentary titled "Earth Without Oxygen." Include why layers of red iron built up in the seas about 2.5 billion years ago, what cyanobacteria did, and the good and bad results of rising oxygen. Explain to viewers what rocks and fossils tell us this.
+ 남세균의 광합성이 산소를 냈다고 설명한다 // Explains that cyanobacteria released oxygen by photosynthesis
+ 녹아 있던 철이 산소와 만나 가라앉았다고 설명한다 // Explains that dissolved iron reacted with oxygen and settled
+ 오존층과 큰 생물, 그리고 산소에 약한 생물의 죽음을 함께 쓴다 // Includes the ozone layer and larger life as well as the death of life harmed by oxygen
+ 줄무늬 철광층과 스트로마톨라이트를 증거로 든다 // Uses banded iron formations and stromatolites as evidence
= 이 붉은 줄무늬 돌을 보십시오. 우리가 쓰는 철의 대부분이 이런 층에서 나옵니다. 25억 년 전, 하늘에는 산소가 거의 없었습니다. 바다에는 철이 녹아 초록빛을 띠었을지도 모릅니다. 그때 남세균이라는 작은 생물이 햇빛으로 양분을 만들며 산소를 내놓았습니다. 산소는 곧바로 녹은 철을 붙잡아 녹으로 만들었고, 녹은 바다 밑에 쌓였습니다. 바다의 철이 줄어들자 산소는 하늘로 올라갔습니다. 산소가 독이었던 많은 생물은 죽거나 진흙 속으로 숨었습니다. 그러나 하늘에는 오존층이 생겨 자외선을 막았고, 산소로 큰 힘을 내는 생물의 길이 열렸습니다. 어떻게 아느냐고요? 줄무늬 철광층과, 남세균이 층층이 쌓아 올린 스트로마톨라이트 화석이 그 증인입니다. // Look at this rock with its red bands. Most of the iron we use comes from layers like these. Two and a half billion years ago, the sky had almost no oxygen. The seas were full of dissolved iron and may even have looked green. Then tiny living things called cyanobacteria began using sunlight to make food, and they released oxygen. At once, the oxygen seized the dissolved iron and turned it to rust, which settled on the sea floor. As the iron ran low, oxygen escaped into the sky. For many living things it was a poison, and they died or hid in the mud. But an ozone layer formed and blocked ultraviolet light, and the way was open for life that uses oxygen for energy. How do we know? Our witnesses are the banded iron layers and stromatolites, fossils built up in layers by cyanobacteria.
A4,2 세 연구팀이 저마다 다른 때의 기후를 알고 싶어 해요. (가) 지난 1000년의 여름 기온을 해마다 (나) 지난 50만 년의 CO₂ (다) 공룡이 살던 1억 년 전의 바다 온도. 나이테, 얼음 코어, 바다 퇴적물의 껍데기 화석 가운데 저마다 하나를 추천하고, 나이를 재는 방법과 한계를 쓰세요. // Three teams want to study past climates: (i) summer temperature in each of the last 1000 years, (ii) CO₂ over the last 500 000 years and (iii) sea temperature 100 million years ago, in the time of the dinosaurs. Recommend one record for each from tree rings, ice cores and fossil shells in sea sediments, and state how each is dated and its limits.
~tab [기록~Record] | [닿는 과거~How far back] | [자세함~Detail] ; [나이테~Tree rings] | [약 1만 년~about 10 000 years] | [해마다~yearly] ; [얼음 코어~Ice core] | [약 80만 년~about 800 000 years] | [몇 년에서 수백 년~years to centuries] ; [바다 퇴적물의 껍데기~Shells in sea sediment] | [1억 년 넘게~over 100 million years] | [약 천 년 넘게 뭉뚱그림~blurs 1000 years or more]
+ (가)에 나이테를 추천하고 해마다 센다고 쓴다 // Recommends tree rings for (i), counted year by year
+ (나)에 공기 방울이 있는 얼음 코어를 추천한다 // Recommends ice cores with air bubbles for (ii)
+ (다)에 껍데기 화석을 추천하고 산소의 비율로 온도를 안다고 쓴다 // Recommends shells for (iii), with temperature from oxygen isotopes
+ 저마다 나이 재는 방법이나 한계를 쓴다 // States a dating method or limit for each
= (가)에는 나이테를 추천한다. 해마다 고리가 하나씩 생겨 세면 나이를 알고, 넓이가 여름의 따뜻함을 보여 준다. 다만 가뭄도 고리를 좁게 하므로 추운 곳의 나무를 여럿 골라야 한다. (나)에는 얼음 코어뿐이다. 옛 공기가 방울로 직접 갇혀 있어 짐작이 아니라 CO₂를 바로 잴 수 있다. 층을 세고, 날짜를 아는 화산재로 맞춘다. 가장 오래된 얼음이 약 80만 년이라 더 옛날은 모른다. (다)에는 작은 껍데기 화석을 쓴다. 껍데기에 든 무거운 산소와 가벼운 산소의 비율이 물의 온도에 따라 달라지기 때문이다. 위아래 화산재를 우라늄으로 재고 표준 화석으로 맞춘다. 1000년 넘는 시간이 섞여 해마다의 일은 볼 수 없고, 나중에 광물이 바뀐 껍데기는 빼야 한다. // For (i), I recommend tree rings. One ring forms each year, so counting gives the date, and the width shows how warm the summer was. Drought also makes rings narrow, so several trees from cold places should be used. For (ii), only ice cores will do. Old air is trapped in bubbles, so CO₂ is measured directly and not guessed. Layers are counted and matched with volcanic ash of known age. The oldest ice is about 800 000 years, so earlier times are out of reach. For (iii), I would use tiny fossil shells, because the ratio of heavy to light oxygen in a shell depends on the water temperature. Ash above and below is dated with uranium and matched with index fossils. Each sample mixes 1000 years or more, so single years cannot be seen, and shells whose minerals later changed must be left out.
@ses4u-e
T1,3 같은 묘지에 세워진 대리암과 화강암 묘비가 비바람에 깎인 두께를 쟀어요. 저마다 100년에 깎이는 빠르기를 구하고, 두 암석을 이루는 광물의 성질로 차이를 설명하세요. 1950년 뒤로 대리암의 기울기가 커진 까닭도 추리하고, 깎인 물질이 암석의 순환에서 어떻게 되는지 쓰세요. // The thickness lost by marble and granite gravestones in one cemetery was measured. Find the rate per 100 years for each, and explain the difference using the properties of their minerals. Infer why the marble curve gets steeper after 1950, and describe what happens to the lost material in the rock cycle.
~gr [해~year] ; [깎인 두께 (mm)~thickness lost (mm)] ; [대리암~marble]= 1850,0 1900,1.0 1950,2.0 1980,4.4 2000,5.2 | [화강암~granite]= 1850,0 1900,0.05 1950,0.10 1980,0.13 2000,0.15
+ 1950년까지 대리암 2.0 mm, 화강암 0.10 mm를 구한다 // Finds 2.0 mm for marble and 0.10 mm for granite per 100 years up to 1950
+ 방해석은 산에 녹고 석영과 장석은 잘 견딘다고 설명한다 // Explains that calcite dissolves in acid while quartz and feldspar resist
+ 산성비가 심해진 때라고 추리한다 // Infers a period of stronger acid rain
+ 녹은 이온이 바다로 가 석회암이 될 수 있다고 잇는다 // Links dissolved ions to new limestone in the sea
= 1850년에서 1950년까지 100년에 대리암은 2.0 mm, 화강암은 0.10 mm 깎여 20배 차이가 난다. 대리암은 방해석(CaCO₃)으로 되어 있어 무르고(굳기 3), 빗물의 약한 산에도 녹는다. 화강암의 석영은 굳기 7이고 산과 거의 반응하지 않으며 장석도 천천히만 점토로 바뀐다. 1950년에서 1980년 사이 대리암은 30년에 2.4 mm로 네 배쯤 빨라졌다. 공장과 발전소가 황을 많이 태워 산성비가 심해진 때와 맞고, 1980년 뒤에 다시 느려진 것은 규제로 줄어든 덕분일 것이다. 녹은 Ca²⁺와 HCO₃⁻는 강을 거쳐 바다로 가고, 조개와 산호의 껍데기가 되어 쌓이면 석회암이 된다. 깊이 묻혀 열과 압력을 받으면 다시 대리암이 된다. // From 1850 to 1950, marble lost 2.0 mm per 100 years and granite 0.10 mm, a difference of 20 times. Marble is made of calcite, CaCO₃, which is soft, with hardness 3, and dissolves even in the weak acid of rain. The quartz in granite has hardness 7 and hardly reacts with acid, and feldspar turns to clay only slowly. From 1950 to 1980, marble lost 2.4 mm in 30 years, about four times as fast. This matches the period when factories and power stations burned much sulfur and acid rain was strong. The slowing after 1980 is probably thanks to controls. The dissolved Ca²⁺ and HCO₃⁻ flow down rivers to the sea and become the shells of clams and corals, which pile up as limestone. Buried deep under heat and pressure, it becomes marble again.
C5,4 "석유는 땅속 호수에 고여 있다"고 믿는 친구에게, 석유가 왜 사암 속에 있고 그 위에 셰일이 있어야 하는지 스펀지와 비닐에 빗대어 설명하는 글을 쓰세요. 구멍이 많은 것과 물이 잘 지나가는 것의 차이, 이런 층이 이산화 탄소를 묻는 데에도 쓰일 수 있는 까닭과 걱정거리도 담으세요. // A friend believes that oil sits in underground lakes. Write an explanation, using a sponge and plastic wrap as comparisons, of why oil is found in sandstone with shale above it. Include the difference between being porous and being permeable, and why such layers might also store carbon dioxide, with one concern.
+ 석유가 알갱이 사이의 구멍에 들어 있다고 설명한다 // Explains that oil is held in pores between grains
+ 공극률과 투수율을 구별한다 // Distinguishes porosity from permeability
+ 셰일이 뚜껑이 되어 위로 뜨는 석유를 막는다고 설명한다 // Explains that shale is a cap that stops rising oil
+ CO₂ 저장의 원리와 새는 걱정을 쓴다 // Describes CO₂ storage and the concern about leaks
= 땅속에 석유 호수는 없어. 부엌의 스펀지를 떠올려 봐. 겉으로는 단단한데 물을 가득 머금지? 사암도 그래. 둥근 모래알 사이에 빈 구멍이 있고, 석유는 거기에 스며 있어. 그런데 구멍이 많다고 다 되는 것은 아니야. 구멍이 서로 이어져야 흐를 수 있어. 셰일은 아주 잔 진흙이라 구멍은 많아도 너무 작고 끊어져 있어서 거의 흐르지 못해. 석유는 물보다 가벼워 위로 올라가려 하는데, 위에 셰일이라는 비닐이 덮여 있으면 그 밑에 모여. 층이 위로 볼록하면 더 잘 모이지. 이렇게 수백만 년을 가둔 곳이라면 CO₂도 가둘 수 있겠지? 다만 옛날에 뚫은 구멍이나 단층으로 새지 않는지 오래 지켜보아야 해. // There are no lakes of oil underground. Think of a kitchen sponge. It feels solid but can hold a lot of water. Sandstone is like that. There are gaps between its rounded grains, and the oil soaks into them. But having many gaps is not enough. They must be joined so that liquid can flow. Shale is made of very fine mud. It has many gaps too, but they are tiny and cut off from one another, so almost nothing flows. Oil is lighter than water and tends to rise. If shale lies on top like plastic wrap, the oil collects underneath, especially where the layers arch upward. If a place has held oil for millions of years, it could hold CO₂ too. But we must watch for a long time to be sure that it does not leak through old wells or faults.
A5,4 콘크리트에 쓸 모래가 모자라요. 강바닥에서 파내기, 사막의 모래 가져오기, 바위를 부수어 만들기 가운데 하나를 추천하세요. 자료로 저마다 모래알의 모양이 왜 다른지 퇴적물이 옮겨진 방식으로 설명하고, 환경에 주는 영향도 견주세요. // Sand for concrete is running short. Recommend one: dredge it from river beds, bring desert sand or crush rock. Use the data to explain why the grains differ in shape, based on how the sediment was carried, and compare the effects on the environment.
~tab [모래~Sand] | [알갱이의 모양~Grain shape] | [콘크리트의 세기 (상댓값)~Strength of concrete (relative)] | [값 (상댓값)~Cost (relative)] ; [강~River] | [조금 모남~slightly angular] | 100 | 1.0 ; [사막~Desert] | [매우 둥글고 고름~very round, all one size] | 62 | 1.4 ; [부순 바위~Crushed rock] | [매우 모남~very angular] | 105 | 1.5
+ 바람에 오래 부딪힌 사막 모래가 둥글고 고르다고 설명한다 // Explains that long collisions in wind make desert sand round and even
+ 둥글면 서로 맞물리지 못해 약하다고 설명한다 // Explains that round grains do not lock together, giving weak concrete
+ 강바닥을 파면 강둑과 생물이 피해를 입는다고 쓴다 // States that dredging harms river banks and living things
+ 세기, 값, 환경을 견주어 하나를 추천한다 // Recommends one by weighing strength, cost and environment
= 강의 모래는 물이 충격을 덜어 주고 옮겨진 거리도 짧아 조금 모가 나 있다. 사막의 모래는 바람에 날리며 오랫동안 서로 부딪혀 둥글게 갈렸고, 바람이 들 수 있는 크기만 남아 고르다. 둥근 알은 서로 맞물리지 못하고 시멘트와 붙는 힘도 약해 세기가 62뿐이라 건물에는 위험하다. 강 모래는 가장 싸지만, 많이 파면 바닥이 낮아져 강둑과 다리가 무너지고 물고기가 알 낳을 곳을 잃는다. 이 비용은 값에 들어 있지 않다. 그래서 부순 바위를 추천한다. 모가 난 알이 잘 맞물려 105로 가장 세다. 값은 1.5배이지만 도시 가까운 채석장이면 운반비를 줄일 수 있다. 먼지와 소음은 물을 뿌려 줄이고, 헌 건물의 콘크리트를 부수어 함께 쓰겠다. // River sand is slightly angular, because water cushions the blows and it has not travelled far. Desert sand has been blown by wind and has knocked together for a very long time, so it is round. Only sizes that wind can lift remain, so it is all one size. Round grains cannot lock together and grip cement poorly, so the strength is only 62, which is unsafe for buildings. River sand is cheapest, but heavy dredging lowers the river bed, undermines banks and bridges and destroys places where fish spawn. That cost is not in the price. So I recommend crushed rock. Its angular grains lock together and give the greatest strength, 105. It costs 1.5 times as much, but a quarry near the city would save on transport. Dust and noise can be reduced by spraying water, and concrete from old buildings could be crushed and used as well.
@ses4u-f
T2,1 두 바다의 해령에서 멀어지며 해양 지각의 나이를 쟀어요. 저마다 해령의 한쪽 판이 움직이는 빠르기를 cm/년으로 구하고, 바다가 넓어지는 빠르기를 구하세요. 가장 오래된 해양 지각이 약 2억 년뿐인데 대륙에는 40억 년 된 암석이 있는 까닭과, 해령에서 멀수록 바다가 깊어지는 까닭을 설명하세요. // The age of the oceanic crust was measured with distance from the ridges of two oceans. Find the speed of the plate on one side of each ridge in cm per year and the rate at which each ocean widens. Explain why the oldest oceanic crust is only about 200 million years old while continents have rock 4 billion years old, and why the sea gets deeper away from the ridge.
~gr [해령에서의 거리 (km)~distance from ridge (km)] ; [지각의 나이 (백만 년)~age of crust (million years)] ; [바다 P~ocean P]= 0,0 200,10 400,20 800,40 1200,60 | [바다 Q~ocean Q]= 0,0 300,5 600,10 1200,20 1800,30
+ P 2.0, Q 6.0 cm/년을 구한다 // Finds 2.0 cm/year for P and 6.0 for Q
+ 넓어지는 빠르기 4.0과 12 cm/년을 구한다 // Finds widening rates of 4.0 and 12 cm/year
+ 오래된 해양 지각은 섭입하여 맨틀로 돌아간다고 설명한다 // Explains that old oceanic crust is subducted into the mantle
+ 식으면서 밀도가 커져 가라앉는다고 설명한다 // Explains that it cools, becomes denser and sinks lower
= 바다 P에서는 1200 km를 6000만 년에 갔으므로 120 000 000 ÷ 60 000 000 = 2.0 cm/년이고, Q에서는 1800 km를 3000만 년에 가 6.0 cm/년이다. 두 판이 반대로 멀어지므로 바다는 저마다 한 해에 4.0 cm, 12 cm씩 넓어진다. 해령에서는 맨틀이 올라와 녹아 새 지각이 생긴다. 해양 지각은 현무암질이라 밀도가 크고, 식으면서 더 무거워져 해구에서 대륙 밑으로 가라앉아 맨틀로 돌아간다. 그래서 2억 년이 넘은 것은 거의 남지 않는다. 대륙 지각은 가벼운 화강암질이라 섭입하지 못하고 남아 40억 년 된 암석이 있다. 해령 가까이의 판은 뜨거워 부풀어 있지만, 멀어지며 식어 줄어들고 무거워져 낮게 가라앉으므로 바다가 깊어진다. // In ocean P, the crust moved 1200 km in 60 million years: 120 000 000 ÷ 60 000 000 = 2.0 cm/year. In Q, it moved 1800 km in 30 million years, or 6.0 cm/year. The two plates move apart, so the oceans widen by 4.0 and 12 cm a year. At a ridge, mantle rises, partly melts and forms new crust. Oceanic crust is dense basalt and gets denser as it cools, until it sinks beneath a continent at a trench and returns to the mantle. So almost none older than 200 million years is left. Continental crust is lighter, more like granite, and does not subduct, so rocks 4 billion years old survive. Near a ridge, the plate is hot and swollen. As it moves away, it cools, shrinks, becomes denser and rides lower, so the sea is deeper.
C3,2 "다음 주 토요일에 큰 지진이 난다"는 글이 퍼지고 있어요. 과학 기자로서, 이 말이 왜 근거가 없는지, 과학자가 할 수 있는 예측과 할 수 없는 예측은 무엇인지, 몇 초 전에 울리는 지진 경보는 예언과 어떻게 다른지 설명하는 기사를 쓰세요. 독자가 할 일 두 가지도 넣으세요. // A post saying "A great earthquake will strike next Saturday" is spreading. As a science reporter, write an article explaining why it has no basis, what scientists can and cannot predict, and how an alert that sounds seconds before shaking differs from a prophecy. Include two things readers should do.
+ 정확한 날짜, 장소, 규모는 예측할 수 없다고 설명한다 // Explains that exact date, place and size cannot be predicted
+ 판의 경계와 과거 기록으로 확률을 말할 수 있다고 쓴다 // States that plate boundaries and past records give probabilities
+ 경보는 이미 난 지진의 P파를 잡아 S파보다 먼저 알린다고 설명한다 // Explains that alerts detect P waves of an earthquake that has already begun
+ 할 일 두 가지를 구체적으로 쓴다 // Gives two specific actions
= 결론부터 말하면, 다음 주 토요일의 지진을 아는 사람은 아무도 없습니다. 지진은 판이 맞물린 곳에 수백 년 쌓인 힘이 한순간에 풀릴 때 나는데, 어느 바위가 언제 버티지 못할지 땅속 깊은 곳을 들여다볼 방법이 없습니다. 과학자가 말할 수 있는 것은 확률입니다. 판의 경계에서 지난 지진이 몇 년마다 났는지, 판이 한 해에 몇 cm 미는지를 재어 "앞으로 50년 안에 몇 %"라고 합니다. 휴대 전화의 경보는 예언이 아닙니다. 이미 난 지진의 빠른 P파를 잡아, 더 느리고 세게 흔드는 S파가 닿기 몇 초 전에 알리는 것입니다. 그 글을 퍼뜨리지 마세요. 대신 오늘 책장을 벽에 고정하고, 물과 손전등을 챙기십시오. 지진은 토요일을 기다리지 않습니다. // In short, no one knows of any earthquake next Saturday. Earthquakes happen when stress that has built up for centuries where plates lock together is released in an instant. We have no way to see deep underground which rock will give way, or when. What scientists can give is a probability. They measure how often past earthquakes struck a plate boundary and how many centimetres the plates push each year, and say, "There is this percent chance in the next 50 years." The alert on your phone is not a prophecy. It detects the fast P waves of an earthquake that has already begun and warns you seconds before the slower, stronger S waves arrive. Please do not share that post. Instead, fix your bookcase to the wall today and pack water and a flashlight. Earthquakes do not wait for Saturday.
A4,5 산골 마을 위에 빙하가 녹아 생긴 호수(물 2.0 × 10^6 m³)가 있어요. 호수를 막은 둑은 빙하가 쌓아 놓은 빙퇴석이에요. 둑이 터지면 물이 1초에 1000 m³씩 쏟아져 12 km 아래의 마을까지 5.0 m/s로 와요. 물이 다 빠지는 시간과 마을에 닿는 시간을 구하고, 빙퇴석 둑이 약한 까닭을 설명한 뒤, 경보, 물 빼기, 마을 옮기기 가운데 무엇을 먼저 할지 추천하세요. // Above a mountain village is a lake of glacial meltwater holding 2.0 × 10^6 m³. It is held back by a moraine left by the glacier. If the dam breaks, 1000 m³ of water escapes each second and travels at 5.0 m/s to the village, 12 km below. Find how long the lake takes to drain and how long the water takes to arrive. Explain why a moraine dam is weak, and recommend what to do first: an alarm, draining the lake or moving the village.
+ 2000초, 약 33분을 구한다 // Finds 2000 s, about 33 min
+ 2400초, 40분을 구한다 // Finds 2400 s, or 40 min
+ 크기가 섞이고 굳지 않은 퇴적물이라 물에 쉽게 깎인다고 설명한다 // Explains that unsorted, loose sediment is easily eroded by water
+ 시간을 근거로 차례가 있는 계획을 추천한다 // Recommends a plan in order, based on the times
= 물이 다 빠지는 데 2.0 × 10^6 ÷ 1000 = 2000 s, 약 33분이 걸리고, 마을까지 오는 데 12 000 ÷ 5.0 = 2400 s, 40분이 걸린다. 빙퇴석은 빙하가 큰 바위부터 고운 가루까지 가리지 않고 밀어다 쌓은 것이다. 층도 없고 굳지도 않아, 물이 한 번 넘치면 고운 것부터 쓸려 나가 금이 순식간에 깊어진다. 속에 얼음이 남아 있으면 녹으면서 더 약해진다. 먼저 이번 달에 수위 감지기와 경보를 놓겠다. 40분이면 높은 곳으로 걸어갈 수 있으므로 값싸게 목숨을 구한다. 동시에 관을 놓아 물을 천천히 빼면 위험 자체가 줄어든다. 마을을 옮기는 것은 마지막이다. 빙하가 계속 녹으면 호수가 다시 차므로, 해마다 위성으로 살펴야 한다. // Draining takes 2.0 × 10^6 ÷ 1000 = 2000 s, about 33 minutes, and the water reaches the village in 12 000 ÷ 5.0 = 2400 s, or 40 minutes. A moraine is material a glacier pushed along and dropped without sorting, from boulders to fine powder. It has no layers and is not cemented, so once water spills over, the fine parts wash out first and the gap deepens quickly. Any ice left inside weakens it more as it melts. First, this month, I would install water-level sensors and an alarm. In 40 minutes people can walk to high ground, so this saves lives cheaply. At the same time, pipes should slowly drain the lake, which reduces the danger itself. Moving the village is the last resort. The glacier will keep melting and the lake could refill, so it should be checked by satellite every year.
`);
