/* Grade 12 지구·우주과학 (SES4U) 응용 카드. 형식은 js/apply.js 맨 위에 */
(window.APL = window.APL || []).push(String.raw`
@ses4u-b
# 가장 밝은 별이 가장 센 별일까 // Is the brightest star the most powerful?
k 4,2
~tab [별~Star] | [시차 (″)~Parallax (″)] | [겉보기 등급~Apparent magnitude] ; [시리우스~Sirius] | 0.379 | −1.46 ; [리겔~Rigel] | 0.0038 | 0.13
S 겨울 밤하늘에서 시리우스는 가장 밝은 별이고, 리겔은 그보다 어두워 보여요. 하지만 보이는 밝기는 거리에도 달려 있어요. // In the winter sky, Sirius is the brightest star, and Rigel looks dimmer. But how bright a star looks also depends on its distance.
? 두 별의 절대 등급을 구해, 진짜로는 어느 별이 얼마나 더 밝은지 알아보세요. // Find each star's absolute magnitude, and see which is really brighter and by how much.
- 시차로 거리를 구한다 // Find distance from parallax
- 두 별을 모두 10파섹에 놓았다고 보고 견준다 // Compare them as if both were at 10 parsecs
> d = 1/p → 2.64 pc, 263 pc :: 시차가 작을수록 멀어요. 리겔이 100배 멀어요. // Smaller parallax means farther. Rigel is 100 times farther.
> M = m − 5 log(d/10) → −1.46 + 2.89 = 1.43 :: 시리우스를 10 pc로 밀면 더 어두워져 등급의 수가 커져요. // Pushed back to 10 pc, Sirius would look dimmer, so its number rises.
> 0.13 − 7.10 = −6.97 :: 리겔을 10 pc로 당기면 보름달과 견줄 만큼은 아니어도 금성보다 훨씬 밝아요. // Pulled in to 10 pc, Rigel would far outshine Venus.
> 2.512^(1.43 + 6.97) ≈ 2300 → 리겔이 2300배 || 2.512^(1.43 + 6.97) ≈ 2300 → Rigel is 2300 times brighter :: 등급 하나의 차이는 2.512배예요. // One magnitude is a factor of 2.512.
^ 거리는 100배라 빛은 10 000분의 1로 약해져요. 리겔이 2300배 세니 0.23배로 보여야 하고, 겉보기 등급의 차이 1.59로 구한 0.23배와 같아요. // Rigel is 100 times farther, so its light is 10 000 times weaker. Being 2300 times more powerful, it should look 0.23 times as bright, which matches 0.23 from the difference of 1.59 magnitudes.
? 두 별은 모두 푸른 흰색이고 표면 온도도 비슷해요. 그런데도 리겔이 훨씬 센 까닭은 무엇일까요? // Both stars are blue-white with similar surface temperatures. Why is Rigel so much more powerful?
> L ∝ R²T⁴ → T가 비슷하면 R 차이 || L ∝ R²T⁴ → similar T, so R differs :: 같은 온도라면 겉넓이가 넓을수록 빛을 많이 내요. // At the same temperature, more surface gives more light.
> √2300 ≈ 48배 || √2300 ≈ 48 times :: 리겔은 시리우스보다 수십 배 큰 초거성이에요. // Rigel is a supergiant, tens of times larger than Sirius.
? 리겔의 시차는 오차가 ±0.0003″예요. 시리우스보다 거리를 믿기 어려운 까닭을 숫자로 보이세요. // Rigel's parallax has an uncertainty of ±0.0003″. Show with numbers why its distance is less certain than that of Sirius.
> 0.0003 ÷ 0.0038 = 8% :: 거리도 8%쯤, 곧 ±21 pc가 불확실해요. // The distance is uncertain by about 8%, or ±21 pc.
> 0.0003 ÷ 0.379 = 0.08% :: 같은 오차라도 시차가 크면 거의 문제가 안 돼요. 그래서 먼 별에는 다른 방법을 함께 써요. // The same error hardly matters when the parallax is large. So distant stars need other methods too.
! 등급이 클수록 밝다고 하기 → 등급은 작을수록 밝아요. −6.97이 1.43보다 훨씬 밝아요 // A larger magnitude is brighter → Smaller is brighter, so −6.97 far outshines 1.43
* 별의 진짜 밝기를 알려면 거리부터 알아야 해요. // To know a star's true brightness, first find its distance.
---
: 겨울밤 남쪽 하늘을 보면 유난히 반짝이는 별이 있어요. 시리우스, 밤하늘에서 가장 밝은 별이에요. // Look south on a winter night and one star sparkles more than any other. It is Sirius, the brightest star in the night sky.
: 그 옆 오리온자리의 발에는 리겔이 있어요. 조금 어두워 보이죠. // Nearby, at the foot of Orion, is Rigel. It looks a little dimmer.
? 그럼 리겔은 시리우스보다 약한 별일까요? // So is Rigel a weaker star than Sirius?
$ 2.64 pc,  263 pc :: 거리를 재면 놀라워요. 리겔이 100배나 멀리 있어요! // The distances are a surprise. Rigel is 100 times farther away!
: 공평하게 견주려면 둘을 같은 거리에 놓아야 해요. 천문학자는 10파섹에 놓기로 약속했어요. // For a fair contest, put both at the same distance. Astronomers agreed on 10 parsecs.
$ M = 1.43,  M = −6.97 :: 시리우스는 1.43, 리겔은 마이너스 6.97이 돼요. 등급은 작을수록 밝아요. // Sirius becomes 1.43, and Rigel becomes minus 6.97. Remember that smaller means brighter.
$ 2.512^8.4 ≈ 2300 :: 등급 차이 8.4는 2300배예요. 리겔은 시리우스가 2300개 모인 것과 같아요. // A difference of 8.4 magnitudes is a factor of 2300. One Rigel equals 2300 stars like Sirius.
: 온도는 비슷하니 리겔은 엄청나게 큰 별이에요. 초거성이라고 불러요. // The two are similar in temperature, so Rigel must be enormous. We call it a supergiant.
: 정리할게요. 밝아 보이는 것과 진짜 밝은 것은 달라요. 거리를 먼저 묻는 습관을 가지세요. // To sum up, looking bright and being bright are different. Always ask about the distance first.
# 은하의 속력으로 우주의 나이 재기 // Telling the age of the universe from speeding galaxies
k 1,5
~gr [거리 (Mpc)~distance (Mpc)] ; [멀어지는 속력 (km/s)~speed away (km/s)] ; [은하~galaxies]= 0,0 50,3400 100,7100 150,10400 200,14000
S 은하들의 빛은 붉은 쪽으로 밀려 있어요. 멀리 있는 은하일수록 더 빨리 멀어져요. 그래프는 은하 네 개를 잰 결과예요. 1 Mpc은 3.09×10^19 km예요. // Light from galaxies is shifted toward red. The farther a galaxy is, the faster it moves away. The graph shows four measured galaxies. 1 Mpc is 3.09×10^19 km.
? 그래프로 허블 상수를 구하고, 우주의 나이를 어림해 보세요. // Use the graph to find the Hubble constant and estimate the age of the universe.
- 기울기가 허블 상수이다 // The slope is the Hubble constant
- 거리 ÷ 속력으로 되감는 데 걸리는 시간을 구한다 // Distance over speed gives the time to rewind
> H = 14 000 ÷ 200 = 70 km/s/Mpc :: 1 Mpc 멀어질 때마다 70 km/s씩 빨라져요. // For each extra Mpc, galaxies recede 70 km/s faster.
> t = d/v = 200 × 3.09×10¹⁹ ÷ 14 000 = 4.4×10¹⁷ s :: 이 은하가 줄곧 같은 속력이었다면, 처음에 우리와 붙어 있던 때까지의 시간이에요. // If the speed never changed, this is how long ago the galaxy was right next to us.
> 4.4×10¹⁷ ÷ 3.16×10⁷ = 1.4×10¹⁰년 || 4.4×10¹⁷ ÷ 3.16×10⁷ = 1.4×10¹⁰ years :: 1년은 3.16×10⁷초예요. 약 140억 년이에요. // One year is 3.16×10⁷ s, so it is about 14 billion years.
^ 다른 방법으로 얻은 138억 년과 가까워요. 가장 늙은 별이 약 130억 년이니 별보다 우주가 늙어야 한다는 조건도 맞아요. // It is close to 13.8 billion years found by other methods. The oldest known stars are about 13 billion years old, and the universe must be older than its stars.
? 100 Mpc 은하로 셈해도 같은 나이가 나올까요? 왜 그럴까요? // Would the galaxy at 100 Mpc give the same age? Why?
> 100 × 3.09×10¹⁹ ÷ 7100 = 4.4×10¹⁷ s :: 거리가 절반이면 속력도 절반쯤이라 시간은 같아요. // Half the distance comes with half the speed, so the time is the same.
> 모두 같은 때에 출발 || all started at the same time :: 곧은 직선이라는 것이 곧 한때 모두 모여 있었다는 증거예요. // A straight line is itself evidence that everything was once together.
? “모두 우리에게서 멀어지니 우리가 우주의 가운데다.” 이 말에 답해 보세요. // Respond to, “Everything moves away from us, so we are at the centre of the universe.”
> 다른 은하에서 보아도 모두 멀어짐 || from any galaxy, all others recede :: 공간 자체가 고르게 늘어나기 때문이에요. // This is because space itself stretches evenly.
> 가운데가 없음 || there is no centre :: 부푸는 풍선 겉면의 점처럼 어느 점도 특별하지 않아요. // Like dots on the skin of an inflating balloon, no dot is special.
! 속력을 거리로 나눈 70을 그대로 나이로 쓰기 → 단위를 km로 맞춰 1/H를 구해야 시간이 돼요 // Use 70 itself as the age → Convert Mpc to km and take 1/H to get a time
* 허블 상수의 역수가 우주의 나이를 어림해 줘요. // One over the Hubble constant estimates the age of the universe.
---
: 우주는 몇 살일까요? 태어난 날을 본 사람은 없지만, 은하들이 답을 알고 있어요. // How old is the universe? No one saw it begin, but the galaxies know the answer.
: 멀리 있는 은하의 빛은 붉은 쪽으로 밀려 있어요. 공간이 늘어나면서 멀어지고 있다는 뜻이에요. // Light from distant galaxies is shifted toward red. That means they are moving away as space stretches.
$ v = Hd :: 그래프를 그리면 곧은 직선이에요. 두 배 멀면 두 배 빨라요. // Plot them, and you get a straight line. Twice as far, twice as fast.
? 이 영화를 거꾸로 돌리면 어떻게 될까요? // What happens if we play this movie backward?
: 멀리 있는 은하는 빨리, 가까운 은하는 천천히 돌아와서, 모두 같은 때에 한데 모여요. // Far galaxies rush back and near ones stroll, and they all come together at the same moment.
$ t = d/v = 4.4×10¹⁷ s :: 그때까지 걸리는 시간이 거리 나누기 속력이에요. // The time it takes is distance divided by speed.
$ 1.4×10¹⁰ y :: 햇수로 바꾸면 140억 년. 정밀하게 잰 138억 년과 거의 같아요! // In years, that is 14 billion. It almost matches the precise value of 13.8 billion!
: 우리가 가운데에 있는 것은 아니에요. 어느 은하에서 보아도 다른 은하가 모두 멀어져 보여요. // We are not at the centre. From any galaxy, all the others seem to move away.
: 정리할게요. 기울기를 구하고, 뒤집고, 단위를 맞추세요. 그러면 우주의 나이가 나와요. // To sum up, find the slope, flip it, and match the units. Out comes the age of the universe.
# 오리온의 어깨가 터지면 // When Orion's shoulder explodes
k 3,2
~tab [별~Star] | [표면 온도 (K)~Surface temp (K)] | [광도 (태양 = 1)~Luminosity (Sun = 1)] ; [태양~Sun] | 5800 | 1 ; [베텔게우스~Betelgeuse] | 3500 | [약 1×10⁵~about 1×10⁵]
S 오리온자리의 붉은 별 베텔게우스는 곧 초신성으로 터질 거라고 해요. ‘곧’은 10만 년쯤 안이라는 뜻이에요. 거리는 약 550광년이에요. // The red star Betelgeuse in Orion is said to explode as a supernova “soon,” which means within about 100 000 years. It is about 550 light-years away.
? 베텔게우스의 반지름이 태양의 몇 배인지 구해 보세요. 태양의 자리에 놓으면 어느 행성까지 삼킬까요? 화성은 태양 반지름의 330배, 목성은 1100배 거리에 있어요. // Find Betelgeuse's radius compared with the Sun's. If it replaced the Sun, which planets would it swallow? Mars is at 330 solar radii and Jupiter at 1100.
- 광도는 겉넓이와 온도의 네제곱에 비례한다 // Luminosity depends on surface area and the fourth power of temperature
- 구한 반지름을 행성까지의 거리와 견준다 // Compare the radius with the distances to the planets
> L = R²T⁴ (태양 = 1) → R = √L ÷ T² || L = R²T⁴ (Sun = 1) → R = √L ÷ T² :: 태양과의 비로 쓰면 상수가 모두 사라져요. // Using ratios to the Sun, all the constants vanish.
> T = 3500 ÷ 5800 = 0.603 → T² = 0.364 :: 차가운 별은 같은 넓이에서 빛을 적게 내요. // A cool star gives less light from each square metre.
> R = √100 000 ÷ 0.364 = 316 ÷ 0.364 ≈ 870 :: 차가운데도 밝으려면 엄청나게 커야 해요. // To be cool and yet so bright, it must be enormous.
> 330 < 870 < 1100 → 화성까지 삼킴 || 330 < 870 < 1100 → swallows Mars, not Jupiter :: 수성, 금성, 지구, 화성이 모두 별 속이에요. // Mercury, Venus, Earth and Mars would all be inside.
^ 온도가 태양과 같다면 316배면 되고, 더 차가우니 그보다 커야 해요. 870은 알맞아요. 광도의 오차가 커서 600~900배로 보기도 해요. // At the Sun's temperature, 316 would be enough, and a cooler star must be larger, so 870 makes sense. The luminosity is uncertain, so estimates range from about 600 to 900.
? 오늘 밤 터지는 것을 보았다면 실제로는 언제 터진 것이고, 무엇이 가장 먼저 도착할까요? // If we saw it explode tonight, when did it really happen, and what would arrive first?
> 약 550년 전 || about 550 years ago :: 빛이 오는 데 550년이 걸려요. // The light needs 550 years to get here.
> 중성미자가 빛보다 몇 시간 먼저 || neutrinos, hours before the light :: 중심에서 바로 빠져나오지만, 빛은 충격파가 겉에 닿아야 나와요. // They escape the core at once, but light must wait for the shock wave to reach the surface.
? 터진 뒤에는 무엇이 남을까요? 남은 중심의 질량으로 나누어 말해 보세요. // What will remain afterward? Answer according to the mass of the leftover core.
> 태양의 1.4~3배쯤 → 중성자별 || about 1.4 to 3 Suns → neutron star :: 중성자끼리 버티는 압력이 무너지는 것을 막아요. // The pressure of packed neutrons stops the collapse.
> 약 3배 이상 → 블랙홀 || over about 3 → black hole :: 버틸 힘이 없어 끝없이 무너져요. // Nothing can hold it up, so it collapses without end.
! 붉은 별은 차가우니 어둡다고 하기 → 차가워도 겉넓이가 크면 아주 밝아요. 그것이 초거성이에요 // Red stars are cool, so they are dim → With enough surface, a cool star is very bright, and that is a supergiant
* 별의 온도와 광도를 알면 크기가 나오고, 질량이 마지막 모습을 정해요. // Temperature and luminosity give a star's size, and mass decides its end.
---
: 오리온자리의 한쪽 어깨에 붉은 별이 하나 있어요. 언젠가 이 어깨가 폭발할 거예요. // On Orion's shoulder there is a red star. One day, that shoulder will explode.
: 붉다는 것은 차갑다는 뜻이에요. 그런데도 태양보다 10만 배나 밝아요. // Red means cool. Yet it is 100 thousand times brighter than the Sun.
? 차가운데 어떻게 그렇게 밝을까요? // How can something cool be so bright?
$ R = √L ÷ T² = 870 :: 아주 크기 때문이에요. 반지름이 태양의 870배쯤이에요. // Because it is huge. Its radius is about 870 times the Sun's.
: 태양 자리에 놓으면 지구도, 화성도 별의 속이에요. 목성만 겨우 바깥에 남아요. // Put it where the Sun is, and Earth and Mars would be inside the star. Only Jupiter and beyond would be left outside.
: 이렇게 무거운 별은 연료를 빨리 써요. 중심에 철이 쌓이면 더는 버티지 못하고 무너지며 터져요. // Such a massive star burns fuel fast. When iron fills its core, it can no longer hold itself up, and it collapses and explodes.
$ 550 ly → 550 y :: 오늘 밤 터지는 모습을 본다면, 사실은 550년 전에 일어난 일이에요. // If we saw it tonight, it would really have happened 550 years ago.
: 낮에도 보일 만큼 밝겠지만, 이만큼 멀면 지구는 안전해요. // It would be bright enough to see by day, but at this distance, Earth would be safe.
: 정리할게요. 온도와 광도로 크기를 알고, 질량으로 마지막을 알아요. // To sum up, temperature and luminosity tell us the size, and mass tells us how the star will end.
@ses4u-c
# 망원경으로 목성의 무게 재기 // Weighing Jupiter with a telescope
k 2,5
~tab [위성~Moon] | [궤도 반지름 (m)~Orbit radius (m)] | [주기 (일)~Period (days)] ; [이오~Io] | 4.22×10⁸ | 1.77 ; [유로파~Europa] | 6.71×10⁸ | 3.55 ; [가니메데~Ganymede] | 1.07×10⁹ | 7.15
S 갈릴레이는 목성 둘레를 도는 작은 점들을 밤마다 그렸어요. 이 점들이 언제 돌아오는지만 알아도 목성의 질량을 알 수 있어요. // Night after night, Galileo drew tiny dots circling Jupiter. Knowing only when they return is enough to find Jupiter's mass.
? 이오의 자료로 목성의 질량을 구해 보세요. // Use the data for Io to find the mass of Jupiter.
- 중력이 구심력이라고 놓는다 // Set gravity equal to the centripetal force
- 주기를 초로 바꾼다 // Convert the period to seconds
> GMm/r² = 4π²mr/T² → M = 4π²r³/(GT²) :: 이오의 질량 m은 지워져요. 몰라도 돼요. // Io's mass m cancels, so we do not need it.
> T = 1.77 × 86 400 = 1.53×10⁵ s :: 하루는 86 400초예요. // A day has 86 400 seconds.
> M = 39.5 × 7.52×10²⁵ ÷ (6.67×10⁻¹¹ × 2.34×10¹⁰) = 1.90×10²⁷ kg :: 지구(5.97×10²⁴ kg)의 318배예요. // That is 318 times Earth's 5.97×10²⁴ kg.
^ 가니메데로 하면 39.5 × 1.23×10²⁷ ÷ (6.67×10⁻¹¹ × 3.82×10¹¹) = 1.90×10²⁷ kg으로 같아요. // Ganymede gives 39.5 × 1.23×10²⁷ ÷ (6.67×10⁻¹¹ × 3.82×10¹¹) = 1.90×10²⁷ kg, the same.
? 이오와 유로파의 자료가 케플러 제3법칙에 맞는지, 주기의 비로 확인해 보세요. // Check with ratios whether Io and Europa follow Kepler's third law.
> (6.71 ÷ 4.22)³ = 1.590³ = 4.02 :: 거리의 비를 세제곱해요. // Cube the ratio of the distances.
> (3.55 ÷ 1.77)² = 4.02 :: 주기의 비를 제곱하면 같아요. 이오가 두 번 돌 때 유로파는 한 번 돌아요. // Square the ratio of the periods and it matches. Io goes around twice for each orbit of Europa.
? 목성의 평균 밀도는 1330 kg/m³, 지구는 5510 kg/m³예요. 무엇을 알 수 있고, 태양계의 어디에서 태어났다는 뜻일까요? // Jupiter's mean density is 1330 kg/m³, and Earth's is 5510 kg/m³. What does this tell us, and where was Jupiter born?
> 대부분 수소와 헬륨 || mostly hydrogen and helium :: 바위로 된 행성이라면 이렇게 가벼울 수 없어요. // A rocky planet could not have such a low density.
> 눈선 바깥에서 태어남 || born beyond the frost line :: 추워서 얼음까지 뭉쳐 큰 핵이 생기고, 그 중력이 기체를 끌어모았어요. // In the cold, ice also clumped into a large core, whose gravity gathered gas.
! 이오의 질량을 알아야 한다고 하기 → m은 양쪽에서 지워져요. 도는 것의 질량은 필요 없어요 // You must know Io's mass → m cancels from both sides, so the mass of the orbiting body is not needed
* 무언가가 돌고 있으면 가운데의 질량을 잴 수 있어요. // If something orbits it, you can weigh it.
---
: 목성을 저울에 올릴 수는 없어요. 하지만 작은 달 하나만 지켜보면 무게를 알 수 있어요. // You cannot put Jupiter on a scale. But by watching one small moon, you can find its mass.
: 이오는 1.77일마다 목성을 한 바퀴 돌아요. 목성이 무거울수록 세게 당기니, 더 빨리 돌아야 떨어지지 않아요. // Io circles Jupiter every 1.77 days. The heavier Jupiter is, the harder it pulls, and the faster Io must go to stay in orbit.
$ M = 4π²r³/(GT²) :: 케플러의 법칙을 뉴턴이 설명한 식이에요. 거리와 주기만 있으면 돼요. // This is Kepler's law as explained by Newton. All we need is distance and period.
? 그런데 이오의 질량은 왜 식에 없을까요? // But why is Io's mass missing from the formula?
: 이오가 무거우면 중력도 커지지만 방향을 바꾸기도 그만큼 어려워요. 그래서 서로 지워져요. // If Io were heavier, gravity would pull harder, but it would also be harder to turn. The two cancel.
$ M = 1.90×10²⁷ kg :: 숫자를 넣으면 지구의 318배예요! // Put in the numbers, and it is 318 times the mass of Earth!
: 다른 달로 해도 같은 답이 나와요. 서로 다른 자료가 같은 답을 주면 믿을 수 있죠. // Try another moon and you get the same answer. When different data agree, we can trust the result.
: 이 방법은 태양에도, 먼 별에도, 은하 가운데의 블랙홀에도 통해요. // The same method works for the Sun, for distant stars, and even for the black hole at the centre of our galaxy.
: 정리할게요. 주기를 초로 바꾸고, 거리는 세제곱, 주기는 제곱이에요. // To sum up, change the period to seconds, cube the distance, and square the period.
# 소행성을 살짝 밀어 지구 구하기 // Saving Earth with a gentle push
k 3
~tab [무엇~What] | [값~Value] ; [우주선의 질량~Mass of spacecraft] | 580 kg ; [부딪히는 속력~Impact speed] | 6.1 km/s ; [소행성의 질량~Mass of asteroid] | 4.3×10⁹ kg ; [잰 속도 변화~Measured change in velocity] | 2.7 mm/s
S 2022년에 DART 우주선이 지름 150 m쯤인 소행성 디모르포스에 일부러 부딪혔어요. 위험한 소행성을 비켜 가게 할 수 있는지 알아본 시험이에요. 값은 어림한 것이에요. // In 2022 the DART spacecraft crashed on purpose into Dimorphos, an asteroid about 150 m wide. It tested whether a dangerous asteroid could be nudged aside. The values are approximate.
? 우주선이 박히기만 했다면 속도가 얼마나 변했을지 구하고, 잰 값과 견주어 무엇이 더 일어났는지 추론해 보세요. // Find the velocity change if the craft had simply stuck in, compare it with the measured value, and infer what else happened.
- 운동량 보존을 쓴다 // Use conservation of momentum
- 예측과 측정을 견준다 // Compare prediction and measurement
> 580 × 6100 = 3.54×10⁶ kg·m/s :: 우주선이 가져온 운동량이에요. // This is the momentum the craft brought.
> Δv = 3.54×10⁶ ÷ 4.3×10⁹ = 0.82 mm/s :: 소행성의 질량이 훨씬 커서 변화는 작아요. // The asteroid is so massive that the change is tiny.
> 2.7 ÷ 0.82 = 3.3배 || 2.7 ÷ 0.82 = 3.3 times :: 충돌로 튀어나간 돌조각이 로켓의 기체처럼 뒤로 날아가며 더 밀었어요. // Rock blasted backward acted like rocket exhaust and pushed even more.
^ 정말 튀어나온 먼지 꼬리가 수천 km나 뻗은 것을 망원경으로 봤어요. 더 밀린 까닭과 맞아요. // Telescopes really saw a tail of dust thousands of kilometres long, which fits the extra push.
? 겨우 2.7 mm/s로 지구를 구할 수 있을까요? 지구에 닿기 10년 전에 밀었다고 하고 비켜 간 거리를 어림해 보세요. // Can a mere 2.7 mm/s save Earth? Estimate the miss distance if the push comes 10 years before impact.
> 0.0027 × 3.16×10⁸ = 8.5×10⁵ m = 850 km :: 10년은 3.16×10⁸초예요. 단순하게 속도와 시간을 곱한 값이에요. // Ten years is 3.16×10⁸ s. This simply multiplies speed by time.
> 지구 반지름 6370 km → 아직 모자람 || Earth's radius 6370 km → not enough :: 더 일찍, 더 무겁게, 또는 여러 번 부딪혀야 해요. 실제로는 궤도가 바뀌어 어긋남이 더 커지기도 해요. // It needs an earlier, heavier or repeated hit. In reality, the changed orbit can make the shift larger.
? 시민들이 묻습니다. “핵폭탄으로 부수면 되지 않나요?” 어떻게 답할까요? // People ask, “Why not blow it up with a bomb?” How would you answer?
> 조각이 그대로 지구로 올 수 있음 || pieces may keep coming :: 하나의 위험이 여러 개로 나뉠 수 있어요. // One danger could turn into many.
> 가장 좋은 방어는 일찍 찾기 || the best defence is finding it early :: 같은 어긋남에 필요한 속도는 남은 시간에 반비례해요. 20년 전이면 절반만 밀면 돼요. // The push needed is inversely proportional to time. With 20 years, half the push is enough.
! 소행성을 멈추거나 부숴야 한다고 하기 → 몇 mm/s만 바꿔도 시간이 지나면 비켜 가요 // You must stop or destroy the asteroid → A change of a few mm/s, given time, makes it miss
* 작은 밀기에 긴 시간을 곱하면 큰 거리가 돼요. // A small push times a long time makes a large distance.
---
: 2022년, 인류는 처음으로 천체의 길을 일부러 바꿨어요. 자동판매기만 한 우주선으로 축구장보다 큰 소행성을 들이받은 거예요. // In 2022, humans changed the path of a space rock on purpose for the first time. A craft the size of a vending machine hit an asteroid larger than a football field.
$ Δv = 0.82 mm/s :: 그냥 박히기만 했다면 속도는 1초에 0.82밀리미터 변해요. 개미보다 느리죠. // If it had simply stuck in, the change would be 0.82 millimetres per second, slower than an ant.
? 그런데 실제로는 2.7이 변했어요. 나머지는 어디에서 왔을까요? // But the real change was 2.7. Where did the rest come from?
: 충돌로 돌조각이 뒤로 뿜어져 나갔어요. 로켓이 기체를 뿜고 나아가는 것과 같아요. // The crash blasted rock backward, just as a rocket moves forward by throwing out gas.
$ 2.7 mm/s × 10 y = 850 km :: 이렇게 작은 변화도 10년이 지나면 850킬로미터가 돼요. // Even this tiny change becomes 850 kilometres after ten years.
: 지구를 완전히 비켜 가려면 일곱 배 넘게 더 필요해요. 더 일찍 하거나 여러 번 하면 되죠. // To miss Earth completely we need more than seven times that, so we go earlier or hit it several times.
: 그래서 지구를 지키는 첫 번째 일은 폭탄이 아니라, 하늘을 살피며 소행성을 일찍 찾는 거예요. // So the first job in protecting Earth is not building bombs. It is searching the sky and finding asteroids early.
: 정리할게요. 운동량 보존으로 작은 변화를 구하고, 시간을 곱하세요. 시간이 가장 센 무기예요. // To sum up, use momentum to find the small change, then multiply by time. Time is our strongest weapon.
# 붉은 별 곁의 따뜻한 행성 // A warm planet beside a red star
k 4,2
~tab [무엇~What] | [태양과 지구~Sun and Earth] | [붉은 왜성과 행성~Red dwarf and planet] ; [별의 광도~Star's luminosity] | 1 | 0.0016 ; [별의 질량~Star's mass] | 1 | 0.12 ; [거리 (AU)~Distance (AU)] | 1 | 0.050
S 태양계에서 가까운 붉은 왜성 곁에서 지구만 한 행성이 발견되었어요. 별에서 겨우 0.050 AU, 지구와 태양 거리의 20분의 1이에요. 너무 뜨겁지 않을까요? // An Earth-sized planet was found around a red dwarf near our solar system. It is only 0.050 AU from its star, one-twentieth of the distance from Earth to the Sun. Isn't it far too hot?
? 행성이 받는 빛이 지구의 몇 배인지 구해, 물이 액체로 있을 수 있는지 판단해 보세요. 화성은 지구의 0.43배, 금성은 1.9배를 받아요. // Find how much light the planet gets compared with Earth, and judge whether water could be liquid. Mars gets 0.43 and Venus 1.9 times Earth's amount.
- 빛의 세기는 광도에 비례하고 거리의 제곱에 반비례한다 // Light received is proportional to luminosity and inversely proportional to distance squared
- 화성과 금성의 값 사이에 드는지 본다 // See whether it falls between Mars and Venus
> 0.0016 ÷ 0.050² = 0.0016 ÷ 0.0025 = 0.64 :: 가깝지만 별이 훨씬 어두워서 지구보다 적게 받아요. // It is close, but the star is so dim that it gets less than Earth.
> 0.43 < 0.64 < 1 → 가능성 있음 || 0.43 < 0.64 < 1 → possible :: 지구와 화성 사이예요. 알맞은 대기가 있다면 물이 액체일 수 있어요. // It falls between Earth and Mars. With the right atmosphere, water could be liquid.
^ 지구가 이 별에서 똑같은 빛을 받으려면 √0.0016 = 0.040 AU에 있어야 해요. 0.050은 조금 더 머니 1보다 작은 것이 맞아요. // To get Earth's light from this star, a planet must be at √0.0016 = 0.040 AU. At 0.050 it is a little farther, so less than 1 makes sense.
? 이 행성의 1년은 며칠일까요? // How many days long is a year on this planet?
> T² = a³/M = 0.050³ ÷ 0.12 = 1.04×10⁻³ :: AU, 해, 태양 질량으로 쓰면 상수가 1이에요. // In AU, years and solar masses, the constant is 1.
> T = 0.0323년 = 12일 || T = 0.0323 y = 12 days :: 2주도 안 되어 새해가 와요. // New Year comes in less than two weeks.
? “지구를 닮은 행성 발견, 이사 갈 수 있다!”라는 기사 제목을 평가해 보세요. // Evaluate the headline, “Earth's twin found, and we can move in!”
> 폭발이 잦은 별 → 대기를 잃을 수 있음 || flaring star → may lose its air :: 붉은 왜성은 X선을 세게 뿜고, 행성은 20배나 가까워요. // Red dwarfs throw out strong X-rays, and the planet is 20 times closer.
> 한쪽만 별을 봄 || one side always faces the star :: 가까우면 조석력 때문에 달처럼 같은 면만 보여요. 한쪽은 늘 낮, 다른 쪽은 늘 밤이에요. // Tides lock a close planet, as with our Moon. One side has endless day and the other endless night.
! 별에 가까우니 뜨겁다고 하기 → 별의 광도와 거리를 함께 봐야 해요 // It is close, so it must be hot → You must consider both luminosity and distance
* 생명 가능 지대의 자리는 별마다 달라요. 거기 있다고 생명이 있는 것은 아니에요. // The habitable zone differs for each star, and being in it does not mean life is there.
---
: 별에 지구보다 20배나 가까운 행성이 있어요. 듣기만 해도 뜨거울 것 같죠? // There is a planet 20 times closer to its star than we are to the Sun. Sounds scorching, right?
: 하지만 그 별은 붉은 왜성이에요. 태양보다 600배나 어두워요. 모닥불 대신 촛불 곁에 앉은 셈이죠. // But that star is a red dwarf, 600 times dimmer than the Sun. It is like sitting by a candle and not a campfire.
? 그럼 얼마나 따뜻할까요? // So how warm is it?
$ 0.0016 ÷ 0.050² = 0.64 :: 광도를 거리의 제곱으로 나눠요. 지구가 받는 빛의 64퍼센트예요. // Divide the luminosity by the distance squared. It gets 64 percent of the light Earth does.
: 지구와 화성의 사이예요. 공기가 알맞다면 물이 흐를 수도 있어요. // That is between Earth and Mars. With the right air, water might flow there.
$ T = 12일 || T = 12 days :: 한 바퀴 도는 데는 12일이면 돼요. 생일이 한 달에 두 번 넘게 오겠네요! // It takes only 12 days to go around. You would have more than two birthdays a month!
: 그래도 이사 갈 생각은 아직 일러요. 붉은 왜성은 자주 폭발해서 행성의 공기를 날려 버릴 수 있어요. // But do not pack yet. Red dwarfs flare often and may blow the planet's air away.
: 또 행성의 한쪽은 늘 낮이고 다른 쪽은 늘 밤일 거예요. // One side of the planet probably has endless day, and the other endless night.
: 정리할게요. 생명 가능 지대는 거리만이 아니라 별의 밝기로 정해져요. 그리고 그것은 첫 조건일 뿐이에요. // To sum up, the habitable zone depends on the star's brightness as well as distance. And it is only the first requirement.
@ses4u-d
# 화산재 사이에 낀 공룡의 나이 // Dating a dinosaur between two ash beds
k 1,2
~tab [층 (위에서 아래로)~Layer (top to bottom)] | [남은 우라늄-235~Uranium-235 left] ; [윗화산재~upper ash] | 92.88% ; [공룡 뼈가 든 사암~sandstone with dinosaur bone] | [잴 수 없음~cannot be measured] ; [아래화산재~lower ash] | 92.75%
S 앨버타의 한 골짜기에서 공룡 뼈를 찾았어요. 뼈가 든 사암은 나이를 바로 잴 수 없지만, 위와 아래에 화산재 층이 있어요. 재 속의 지르콘에서 우라늄-235(반감기 7.04억 년)를 쟀어요. // A dinosaur bone was found in an Alberta valley. The sandstone around it cannot be dated directly, but there is volcanic ash above and below. Uranium-235, with a half-life of 704 million years, was measured in zircon crystals from the ash.
? 두 화산재의 나이를 구하고, 공룡이 살던 때의 범위를 정해 보세요. // Find the age of each ash bed and give the range of time when the dinosaur lived.
- 남은 비율에서 지난 시간을 구한다 // Find elapsed time from the fraction left
- 지층 누중의 법칙으로 범위를 정한다 // Use superposition to set the range
> t = 704 × log(1/0.9288) ÷ log 2 = 75.0 :: 단위는 백만 년이에요. 반감기의 10분의 1쯤 지났어요. // In millions of years. Only about a tenth of a half-life has passed.
> t = 704 × log(1/0.9275) ÷ log 2 = 76.4 :: 아래층이 더 늙었어요. 누중의 법칙과 맞아요. // The lower bed is older, as superposition says.
> 7500만 년 < 뼈 < 7640만 년 || 75.0 < bone < 76.4 million years :: 뼈는 아래 재보다 나중에, 위 재보다 먼저 묻혔어요. // The bone was buried after the lower ash and before the upper ash.
^ 백악기(1억 4500만~6600만 년 전)의 끝 무렵이고, 공룡이 살던 때와 맞아요. // This is late in the Cretaceous (145 to 66 million years ago), when dinosaurs lived.
? 사암 속의 모래알에서 지르콘을 골라 재면 뼈의 나이를 바로 알 수 있지 않을까요? // Why not date zircon from the sand grains around the bone?
> 모래알의 나이 = 원래 암석의 나이 || grain age = age of the original rock :: 모래는 훨씬 오래된 암석이 깎여 온 것이라 10억 년이 넘기도 해요. // Sand is worn from much older rock, sometimes over a billion years old.
> 화산재는 굳은 때 = 쌓인 때 || ash crystals form about when they are deposited :: 그래서 화산재가 지층의 시계가 돼요. // That is why ash is the clock of rock layers.
? 왜 탄소-14(반감기 5730년)를 쓰지 않았을까요? // Why not use carbon-14, with a half-life of 5730 years?
> 7500만 ÷ 5730 ≈ 13 000번 || 75 million ÷ 5730 ≈ 13 000 half-lives :: 원자가 하나도 남지 않아요. // Not a single atom would be left.
> 약 5만 년까지만 || only up to about 50 000 years :: 재려는 나이와 반감기가 어울려야 해요. // The half-life must suit the age you want to measure.
! 두 나이의 평균 7570만 년이 뼈의 나이라고 하기 → 알 수 있는 것은 범위예요. 그 사이 어디인지는 몰라요 // The bone is 75.7 million years old, the average → We know only the range, not where in it the bone lies
* 절대 연대로 층의 나이를 재고, 상대 연대로 화석을 그 사이에 놓아요. // Absolute dating gives the ages of layers, and relative dating places the fossil between them.
---
: 박물관에서 7500만 년 전 공룡이라는 설명을 본 적 있죠? 그런데 뼈에는 날짜가 쓰여 있지 않아요. // You have seen museum signs that say a dinosaur is 75 million years old. But bones do not come with a date on them.
? 그럼 어떻게 나이를 알까요? // So how do we know its age?
: 비밀은 뼈가 아니라 화산재예요. 뼈가 든 층의 위와 아래에 옛 화산의 재가 쌓여 있어요. // The secret is not the bone but volcanic ash. Ancient ash lies above and below the layer with the bone.
: 재 속의 지르콘이라는 작은 결정에는 우라늄이 갇혀 있어요. 정해진 빠르기로 줄어드는 시계예요. // Tiny crystals of zircon in the ash trap uranium. It decays at a fixed rate, like a clock.
$ 92.88% → 75.0,  92.75% → 76.4 :: 위쪽 재는 7500만 년, 아래쪽 재는 7640만 년이에요. // The upper ash is 75 million years old, and the lower ash is 76.4 million.
: 뼈는 그 사이에 있으니, 공룡은 이 두 때의 사이에 살았어요. 샌드위치처럼 끼워서 알아낸 거예요. // The bone lies between them, so the dinosaur lived between those two times. We found its age like the filling of a sandwich.
: 옆에 있는 모래알의 나이를 재면 안 돼요. 모래는 훨씬 오래된 바위에서 왔거든요. // Do not date the sand grains beside it. The sand came from much older rock.
: 정리할게요. 재는 나이를 알려 주고, 층의 순서는 화석의 자리를 알려 줘요. 둘을 함께 써야 해요. // To sum up, ash gives the ages, and the order of layers gives the fossil's place. You need both.
# 얇은 진흙층이 말한 충돌의 크기 // What a thin clay layer says about an impact
k 3,1
~tab [무엇~What] | [값~Value] ; [진흙층의 이리듐~Iridium in the clay] | 5.5×10⁻⁴ g/m² ; [지구의 겉넓이~Earth's surface area] | 5.1×10¹⁴ m² ; [운석 속 이리듐~Iridium in meteorites] | [100만분의 0.50~0.50 parts per million] ; [운석의 밀도~Density of meteorites] | 3000 kg/m³
S 6600만 년 전의 지층에는 세계 어디에나 얇은 진흙층이 있어요. 이 층에는 땅에 드문 금속 이리듐이 많아요. 이 층 위로는 공룡의 화석이 나오지 않아요. // All over the world, rocks from 66 million years ago contain a thin layer of clay. It is rich in iridium, a metal rare in Earth's crust. Above it, no dinosaur fossils are found.
? 이리듐이 모두 소행성에서 왔다고 하고, 소행성의 지름을 어림해 보세요. // Assume all the iridium came from an asteroid, and estimate its diameter.
- 온 지구에 쌓인 이리듐의 질량을 구한다 // Find the total mass of iridium around the world
- 운석 속의 비율로 소행성의 질량을 구한다 // Use the share in meteorites to get the asteroid's mass
> 5.5×10⁻⁴ × 5.1×10¹⁴ = 2.8×10¹¹ g :: 넓이마다의 양에 지구의 겉넓이를 곱해요. // Multiply the amount per area by Earth's surface.
> 2.8×10¹¹ ÷ 5.0×10⁻⁷ = 5.6×10¹⁷ g = 5.6×10¹⁴ kg :: 이리듐은 100만분의 0.50뿐이니 전체는 200만 배예요. // Iridium is only 0.50 parts per million, so the whole is 2 million times more.
> V = 5.6×10¹⁴ ÷ 3000 = 1.9×10¹¹ m³ :: 질량을 밀도로 나눠요. // Divide mass by density.
> r = ∛(3V÷4π) = 3.6×10³ m → 지름 약 7 km || r = ∛(3V÷4π) = 3.6×10³ m → about 7 km across :: 높은 산 하나만 한 돌이에요. // A rock the size of a high mountain.
^ 멕시코 칙술루브에서 찾은 같은 나이의 구덩이는 지름이 180 km쯤이에요. 보통 구덩이는 10~20배 크니 소행성은 9~18 km예요. 우리 값이 조금 작은 것은 이리듐이 모두 이 층에 쌓이지는 않았기 때문일 수 있어요. // The crater of the same age at Chicxulub, Mexico, is about 180 km wide. Craters are usually 10 to 20 times wider than the object, so the asteroid was 9 to 18 km. Our value may be a little small because not all the iridium settled in this layer.
? 이리듐이 두 배 넓게가 아니라 두 배 많이 쌓였다면 지름도 두 배일까요? // If there were twice as much iridium, would the diameter be twice as large?
> 질량 × 2 → 지름 × ∛2 = 1.26 || mass × 2 → diameter × ∛2 = 1.26 :: 부피는 지름의 세제곱에 비례해요. // Volume grows with the cube of the diameter.
> 7 km → 9 km :: 그래서 이리듐의 양이 조금 틀려도 지름은 크게 틀리지 않아요. // So even if the iridium amount is somewhat off, the diameter is not far wrong.
? “화산이 이리듐을 뿜었을 수도 있다”는 반론이 있어요. 충돌을 뒷받침할 다른 증거를 들어 보세요. // Some object, “Volcanoes could also release iridium.” What other evidence supports an impact?
> 충격 석영과 유리 알갱이 || shocked quartz and glass beads :: 화산에서는 볼 수 없는 아주 큰 압력의 흔적이에요. // They record pressures far beyond any volcano.
> 같은 나이의 큰 구덩이 || a large crater of the same age :: 증거 여럿이 한곳을 가리켜요. 같은 때 인도의 큰 화산도 환경을 나쁘게 했을 수 있어요. // Several lines of evidence point the same way. Huge eruptions in India may also have harmed the environment at that time.
! 소행성에 맞아 공룡이 모두 죽었다고 하기 → 먼지와 그을음이 햇빛을 가려 식물이 줄고 먹이 사슬이 무너졌어요 // The asteroid hit and killed all the dinosaurs → Dust and soot blocked sunlight, plants failed, and food webs collapsed
* 얇은 층 하나에 지구 전체의 사건이 적혀 있을 수 있어요. // One thin layer can record an event that touched the whole Earth.
---
: 손가락 너비의 진흙층이 있어요. 그 아래에는 공룡이 있고, 그 위에는 한 마리도 없어요. // There is a layer of clay no thicker than a finger. Below it are dinosaurs. Above it, not one.
: 이 진흙에는 이리듐이 많아요. 땅에는 드물지만 운석에는 흔한 금속이죠. // This clay is full of iridium, a metal that is rare on Earth but common in meteorites.
? 이 조금의 금속으로 소행성의 크기를 알 수 있을까요? // Can this trace of metal tell us how big the asteroid was?
$ 2.8×10¹¹ g :: 온 세계에 쌓인 양을 더하면 이리듐만 28만 톤이에요. // Add up what fell all over the world, and it is 280 thousand tonnes of iridium alone.
$ 5.6×10¹⁴ kg :: 운석에는 이리듐이 100만분의 0.5뿐이니, 소행성 전체는 그 200만 배예요. // Meteorites are only half a millionth iridium, so the whole asteroid had 2 million times more mass.
$ 지름 ≈ 7 km || diameter ≈ 7 km :: 밀도로 나누어 공으로 만들면 지름이 7킬로미터예요. 산 하나가 날아온 거예요! // Divide by the density and shape it into a ball. It is 7 kilometres across. A mountain fell from the sky!
: 나중에 멕시코에서 나이가 같은 큰 구덩이가 발견되었어요. 정말 충돌이 있었던 거예요. // Later, a huge crater of the same age was found in Mexico. There really was an impact.
: 공룡은 돌에 맞아 죽은 것이 아니에요. 먼지가 햇빛을 가려 먹을 것이 사라졌어요. // The dinosaurs were not all struck by rock. Dust blocked the sunlight, and their food disappeared.
: 정리할게요. 작은 것을 정확하게 재고 지구만큼 키우면, 아무도 보지 못한 일을 알 수 있어요. // To sum up, measure something small with care, scale it up to the size of Earth, and you can learn what no one ever saw.
# 호수 바닥의 꽃가루 달력 // The pollen calendar at the bottom of a lake
k 4,2
~bars [가문비나무 꽃가루의 비율 (%)~Spruce pollen (%)] ; 0 m=5 ; 2 m=8 ; 4 m=20 ; 5 m=65
S 온타리오의 한 호수 바닥에서 5 m 길이의 진흙 기둥을 뽑았어요. 탄소-14(반감기 5730년)로 재니 2.0 m에는 처음의 61.6%, 4.0 m에는 38.0%가 남아 있었어요. 가문비나무는 추운 곳에서 잘 자라요. // A 5 m core of mud was taken from the bottom of an Ontario lake. Carbon-14, with a half-life of 5730 years, was 61.6% of the original at 2.0 m and 38.0% at 4.0 m. Spruce trees thrive in cold places.
? 두 깊이의 나이로 진흙이 쌓이는 빠르기를 구하고, 5.0 m의 나이를 어림해 보세요. // Use the ages at the two depths to find how fast the mud builds up, and estimate the age at 5.0 m.
- 남은 비율에서 나이를 구한다 // Get ages from the fraction left
- 쌓이는 빠르기가 일정한지 확인한다 // Check whether the rate is steady
> 5730 × log(1/0.616) ÷ log 2 = 4000년 || 5730 × log(1/0.616) ÷ log 2 = 4000 y :: 반감기보다 조금 적게 지났어요. // Somewhat less than one half-life.
> 5730 × log(1/0.380) ÷ log 2 = 8000년 || 5730 × log(1/0.380) ÷ log 2 = 8000 y :: 깊이가 두 배일 때 나이도 두 배예요. // Twice the depth, twice the age.
> 2.0 m ÷ 4000년 = 0.50 mm/년 || 2.0 m ÷ 4000 y = 0.50 mm/y :: 두 구간의 빠르기가 같으니 일정했다고 볼 수 있어요. // Both parts give the same rate, so it seems steady.
> 5.0 m ÷ 0.50 mm = 10 000년 || 5.0 m ÷ 0.50 mm = 10 000 y :: 같은 빠르기가 이어졌다고 본 어림이에요. // This assumes the same rate continued.
^ 온타리오의 빙하는 1만 년 남짓 전에 물러났어요. 호수가 그 뒤에 생겼을 테니 1만 년은 알맞아요. // The ice left Ontario a little over 10 000 years ago. The lake formed after that, so 10 000 years makes sense.
? 그래프로 1만 년 전부터 지금까지의 기후를 이야기해 보세요. // Use the graph to tell the story of the climate from 10 000 years ago to today.
> 5 m: 65% → 추움 || 5 m: 65% → cold :: 빙하가 막 물러난 뒤라 지금의 북쪽 숲과 비슷했어요. // The ice had just left, and the land looked like today's northern forest.
> 4 m: 20% → 빠르게 따뜻해짐 || 4 m: 20% → warmed quickly :: 2000년 만에 다른 나무가 숲을 채웠어요. // Within 2000 years, other trees took over.
? 꽃가루만 보고 기온을 말할 때 조심할 점은 무엇이고, 무엇을 더 재면 좋을까요? // What should you be careful about when reading temperature from pollen, and what else would you measure?
> 비율은 다른 나무의 양에도 달림 || percent depends on other trees too :: 가문비나무가 그대로여도 소나무가 늘면 비율은 줄어요. // Even if spruce stayed the same, its percent falls when pine increases.
> 산소 동위 원소, 벌레 화석 || oxygen isotopes, insect fossils :: 서로 다른 자료가 같은 이야기를 하면 더 믿을 수 있어요. // When different records agree, we can trust them more.
! 깊은 곳일수록 최근이라고 하기 → 아래가 먼저 쌓여 더 오래되었어요 // Deeper means more recent → The bottom was laid down first, so it is older
* 깊이를 나이로 바꾸면 진흙 기둥이 기후의 일기가 돼요. // Turn depth into age, and a mud core becomes a climate diary.
---
: 호수 바닥의 진흙은 지저분해 보이지만, 해마다 한 장씩 쌓인 일기장이에요. // The mud at the bottom of a lake looks dirty, but it is a diary with a new page added each year.
: 봄마다 꽃가루가 날려 호수에 떨어지고, 가라앉아 진흙에 묻혀요. 껍질이 단단해서 수천 년을 버텨요. // Each spring, pollen blows onto the lake, sinks and is buried. Its tough shell lasts for thousands of years.
$ 2.0 m → 4000 y,  4.0 m → 8000 y :: 탄소 14로 재면 2미터는 4000년 전, 4미터는 8000년 전이에요. // Carbon dating says 2 metres is 4000 years old, and 4 metres is 8000.
$ 0.50 mm/y :: 해마다 0.5밀리미터씩 쌓인 거예요. 그러니 5미터는 1만 년 전이에요. // So half a millimetre builds up each year, and 5 metres takes us back 10 thousand years.
? 1만 년 전 이곳에는 어떤 숲이 있었을까요? // What kind of forest stood here 10 thousand years ago?
: 꽃가루의 65퍼센트가 가문비나무예요. 추운 북쪽에서 자라는 나무죠. 빙하가 막 떠난 땅이었어요. // Spruce makes up 65 percent of the pollen. It grows in the cold north. The glaciers had only just left.
: 그 뒤로 가문비나무는 빠르게 줄었어요. 기후가 따뜻해졌다는 뜻이에요. // After that, spruce dropped quickly, which means the climate warmed.
: 하지만 하나의 증거만 믿지는 마세요. 산소 동위 원소와 벌레 화석도 함께 봐야 해요. // But do not trust just one kind of evidence. Look at oxygen isotopes and insect fossils as well.
: 정리할게요. 깊이를 나이로 바꾸고, 그때 산 생물로 기후를 읽으세요. // To sum up, turn depth into age, then read the climate from what was living at the time.
`);
window.APL.push(String.raw`
@ses4u-e
# 금반지 하나에 돌은 몇 톤 // How many tonnes of rock for one gold ring?
k 4,5
~tab [무엇~What] | [값~Value] ; [반지의 질량~Mass of ring] | [6.0 g, 금 75%~6.0 g, 75% gold] ; [광석의 품위~Ore grade] | [1.5 g/t (돌 1톤에 금 1.5 g)~1.5 g/t (1.5 g of gold per tonne)] ; [뽑아내는 비율~Recovery] | 90% ; [버리는 돌 : 광석~Waste rock : ore] | 3 : 1
S 광산에서 캔 돌에는 금이 아주 조금 들어 있어요. 광석에 닿으려면 금이 없는 돌도 걷어 내야 해요. // Rock from a gold mine contains only a trace of gold. To reach the ore, miners must also remove rock with no gold at all.
? 반지 하나를 만들려면 돌을 모두 몇 톤 파내야 하는지 구해 보세요. // Find how many tonnes of rock must be dug up for one ring.
- 반지 속 금의 질량을 구한다 // Find the mass of gold in the ring
- 품위와 뽑아내는 비율로 광석의 양을 구한다 // Use grade and recovery to get the ore
> 6.0 × 0.75 = 4.5 g :: 나머지는 단단하게 하려고 섞은 은과 구리예요. // The rest is silver and copper, added for hardness.
> 1.5 × 0.90 = 1.35 g/t :: 돌 1톤에서 실제로 얻는 금이에요. // This is the gold actually recovered from each tonne.
> 4.5 ÷ 1.35 = 3.3 t :: 부숴서 처리해야 하는 광석이에요. // This much ore must be crushed and treated.
> 3.3 × 4 = 13 t :: 광석 1에 버리는 돌 3이니 모두 4배예요. // With 3 parts waste to 1 part ore, the total is 4 times as much.
^ 품위 1.5 g/t는 100만분의 1.5예요. 4.5 g의 100만 배쯤이면 3톤이니 크기가 맞아요. // A grade of 1.5 g/t is 1.5 parts per million. Around a million times 4.5 g is a few tonnes, so the size is right.
? 금값이 두 배로 오르면 품위 0.8 g/t인 돌도 캐기 시작해요. 지구의 금이 늘어난 것일까요? // When the price of gold doubles, mines start digging rock with only 0.8 g/t. Has the Earth gained more gold?
> 매장된 양은 그대로 || the amount in the ground is the same :: 자원의 전체 양은 변하지 않아요. // The total resource does not change.
> 매장량(이익이 나는 양)은 늘어남 || reserves (worth mining) grow :: 매장량은 값과 기술에 따라 바뀌어요. 하지만 돌과 폐기물은 두 배 가까이 나와요. // Reserves depend on price and technology. But the rock and waste nearly double.
? 버린 돌에는 황철석(FeS₂)이 있어요. 무엇이 걱정되고, 어떻게 막을 수 있을까요? // The waste rock contains pyrite (FeS₂). What is the worry, and how can it be prevented?
> FeS₂ + 물 + 공기 → 황산 || FeS₂ + water + air → sulfuric acid :: 산성 물이 비소와 구리 같은 금속을 녹여 강으로 흘러요. // The acid water dissolves metals such as arsenic and copper and runs into rivers.
> 물에 잠그거나 덮고 석회석을 섞음 || flood or cover it, add limestone :: 산소를 막고, 생긴 산은 중화해요. 광산이 문을 닫은 뒤에도 지켜봐야 해요. // This keeps out oxygen and neutralizes acid. It must be watched even after the mine closes.
! 품위 1.5 g/t를 1.5%로 읽기 → 1톤은 100만 g이니 0.00015%예요 // Read 1.5 g/t as 1.5% → A tonne is a million grams, so it is 0.00015%
* 작은 물건 뒤에도 큰 돌더미가 있어요. // Even a small object can have a mountain of rock behind it.
---
: 손가락에 낀 금반지는 6그램이에요. 그런데 이 반지가 남긴 돌은 몇 그램이 아니에요. // The gold ring on a finger weighs 6 grams. But the rock it leaves behind is not measured in grams.
$ 6.0 × 0.75 = 4.5 g :: 금의 비율이 75퍼센트니 진짜 금은 4.5그램이에요. // It is 75 percent gold, so the real gold is 4.5 grams.
? 돌 1톤에는 금이 얼마나 들어 있을까요? // How much gold is in a tonne of rock?
$ 1.5 g/t :: 겨우 1.5그램이에요. 그것도 90퍼센트만 뽑아낼 수 있어요. // Only 1.5 grams, and just 90 percent of that can be recovered.
$ 4.5 ÷ 1.35 = 3.3 t :: 그래서 광석 3.3톤을 가루로 부숴야 해요. // So 3.3 tonnes of ore must be crushed to powder.
$ × 4 = 13 t :: 광석을 덮은 돌까지 걷어 내면 13톤, 큰 트럭 한 대 분량이에요! // Add the rock that covered the ore, and it is 13 tonnes, a full truckload!
: 버린 돌은 비를 맞으면 산성 물을 만들 수 있어요. 그래서 광산은 돌을 덮고 오래 지켜봐야 해요. // Rained on, the waste can make acid water. So mines must cover it and keep watch for a long time.
: 다행히 금은 녹슬지 않아요. 헌 금과 오래된 휴대폰에서 다시 얻으면 새로 파내지 않아도 돼요. // Luckily, gold does not rust. If we recover it from old jewellery and phones, we need not dig as much.
: 정리할게요. 품위, 뽑아내는 비율, 버리는 돌. 이 세 가지를 차례로 따지세요. // To sum up, work through the grade, the recovery and the waste rock, one at a time.
# 산꼭대기에 있는 바다의 돌 // Sea rock at the top of a mountain
k 3,2
~flow 🐚 [조개껍데기가 쌓임~shells pile up] > 🪨 [석회암~limestone] > 🌡️ [깊이 묻혀 대리암~buried, marble] > ⛰️ [솟아올라 산꼭대기~lifted to the peak]
S 높은 산꼭대기에서 대리암을 찾았어요. 함께 나온 광물은 약 500°C에서 생기는 것이에요. 땅은 1 km 깊어질 때마다 25°C씩 뜨거워지고, 땅 위는 15°C라고 봐요. // Marble was found at the top of a high mountain. Minerals in it form at about 500°C. Assume the ground warms by 25°C for each kilometre of depth, from 15°C at the surface.
? 이 돌이 얼마나 깊이 묻혔는지 구하고, 이 돌이 겪은 일을 차례로 말해 보세요. // Find how deeply this rock was buried, and tell its history in order.
- 온도를 깊이로 바꾼다 // Turn temperature into depth
- 암석의 종류에서 과정을 읽는다 // Read the processes from the rock types
> (500 − 15) ÷ 25 = 19 km :: 땅 위의 온도를 먼저 빼요. // First subtract the surface temperature.
> 바다 생물 → 석회암 || sea life → limestone :: 얕고 따뜻한 바다에서 껍데기가 쌓여 굳은 퇴적암이에요. // Shells piled up in a warm, shallow sea and hardened into sedimentary rock.
> 석회암 → 대리암 || limestone → marble :: 열과 압력으로 방해석이 녹지 않고 큰 결정으로 다시 자랐어요. // Under heat and pressure, calcite regrew into larger crystals without melting.
> 19 km 솟아오름 + 위의 돌이 깎임 || uplift of 19 km + erosion above :: 두 판이 부딪히며 밀어 올렸어요. // Two colliding plates pushed it up.
^ 대륙 지각은 30~50 km이니 19 km는 지각 안이에요. 화강암이 녹기 시작하는 약 650°C보다 낮으니 녹지 않은 것도 맞아요. // Continental crust is 30 to 50 km thick, so 19 km is inside it. The temperature is below about 650°C, where granite starts to melt, so it fits that the rock never melted.
? 해마다 1.0 mm씩 솟아올랐다면 땅 위로 나오는 데 얼마나 걸렸을까요? // At 1.0 mm a year, how long did it take to reach the surface?
> 19 km ÷ 1.0 mm = 1.9×10⁷년 || 19 km ÷ 1.0 mm = 1.9×10⁷ y :: 19 km는 1900만 mm예요. // 19 km is 19 million mm.
> 1900만 년 || 19 million years :: 손톱이 자라는 것보다 훨씬 느려도, 시간이 길면 산이 돼요. // It is far slower than fingernails grow, but given time, it makes a mountain.
? 이 대리암은 다음에 무엇이 될 수 있을까요? 두 갈래로 말해 보세요. // What could this marble become next? Give two paths.
> 빗물에 녹아 바다로 → 다시 석회암 || dissolved by rain, to the sea → limestone again :: 산꼭대기에서는 풍화가 가장 그럴듯해요. // At a mountaintop, weathering is the most likely.
> 다시 묻혀 더 뜨거워짐 → 마그마 → 화성암 || buried and heated more → magma → igneous rock :: 순환에는 정해진 순서가 없어요. // The cycle has no fixed order.
! 뜨거워서 녹았다가 굳은 것이라고 하기 → 녹지 않고 고체인 채로 변했어요. 녹았다면 화성암이에요 // It melted and hardened again → It changed while solid. If it had melted, it would be igneous
* 암석 하나에는 온도, 깊이, 시간의 기록이 있어요. // A single rock records temperature, depth and time.
---
: 산꼭대기에서 하얀 대리암을 주웠어요. 그런데 이 돌의 고향은 바다예요. // You pick up white marble at the top of a mountain. But this rock was born in the sea.
: 먼 옛날 조개껍데기가 바다 밑에 쌓여 석회암이 되었어요. 그리고 땅속 깊이 묻혔죠. // Long ago, shells piled up on the sea floor and became limestone. Then it was buried deep underground.
? 얼마나 깊이 묻혔는지 어떻게 알까요? // How do we know how deep it went?
$ (500 − 15) ÷ 25 = 19 km :: 돌 속의 광물이 온도계예요. 500도에서 생긴 광물이 있으니, 깊이는 19킬로미터예요. // The minerals are a thermometer. They form at 500 degrees, so the rock was 19 kilometres down.
: 그곳에서 석회암은 녹지 않은 채 대리암으로 바뀌었어요. 이것을 변성이라고 해요. // There the limestone turned into marble without melting. We call this metamorphism.
$ 19 km ÷ 1 mm/y = 1900만 년 || 19 km ÷ 1 mm/y = 19 million y :: 그리고 해마다 1밀리미터씩 솟아 1900만 년 만에 햇빛을 봤어요. // Then it rose a millimetre a year, and saw sunlight after 19 million years.
: 이제 비가 이 돌을 조금씩 녹여요. 녹은 것은 바다로 돌아가 다시 조개껍데기가 되고요. // Now rain slowly dissolves it. What dissolves returns to the sea and becomes shells again.
: 정리할게요. 암석의 종류는 과정을, 광물은 온도와 깊이를 알려 줘요. 돌을 보면 여행기를 읽을 수 있어요. // To sum up, the type of rock tells the process, and its minerals tell temperature and depth. You can read a rock like a travel diary.
# 금일까, 바보의 금일까 // Gold or fool's gold?
k 1
~tab [검사~Test] | [주운 돌~The find] | [금~Gold] | [황철석~Pyrite] ; [조흔색~streak] | [검은 초록~greenish black] | [노랑~yellow] | [검은 초록~greenish black] ; [굳기~hardness] | [유리를 긁음~scratches glass] | 2.5~3 | 6~6.5 ; [밀도 (g/cm³)~density (g/cm³)] | ? | 19.3 | 5.0
S 강가에서 반짝이는 노란 돌을 주웠어요. 친구는 금이라며 신났어요. 질량은 38.5 g이고, 물이 든 눈금실린더에 넣으니 물이 50.0 mL에서 57.7 mL로 올라갔어요. // You find a shiny yellow stone by a river, and your friend is thrilled, sure it is gold. Its mass is 38.5 g. In a graduated cylinder, it raises the water from 50.0 mL to 57.7 mL.
? 밀도를 구하고, 세 가지 검사를 합쳐 이 돌이 무엇인지 판단해 보세요. // Find its density, and use all three tests to decide what it is.
- 밀려난 물의 부피가 돌의 부피이다 // The water displaced equals the volume of the stone
- 하나가 아니라 여러 성질로 판단한다 // Judge by several properties, not just one
> 57.7 − 50.0 = 7.7 cm³ :: 1 mL는 1 cm³예요. // 1 mL is 1 cm³.
> 38.5 ÷ 7.7 = 5.0 g/cm³ :: 황철석의 값이에요. 금이라면 네 배 가까이 무거워야 해요. // It matches pyrite. Gold would be almost four times as heavy.
> 조흔색 검은 초록, 유리를 긁음 → 황철석 || greenish-black streak, scratches glass → pyrite :: 세 검사가 모두 같은 답이에요. // All three tests agree.
^ 금이었다면 7.7 cm³의 질량은 149 g이었을 거예요. 38.5 g과는 헷갈릴 수 없어요. // If it were gold, 7.7 cm³ would have a mass of 149 g, nothing like 38.5 g.
? 색만 보고 광물을 정하면 왜 위험할까요? // Why is it risky to identify a mineral by colour alone?
> 불순물이 색을 바꿈 || impurities change colour :: 석영은 투명, 보라, 분홍이 모두 있어요. // Quartz can be clear, purple or pink.
> 조흔색은 거의 일정함 || streak hardly changes :: 가루로 만들면 겉의 녹과 결정 크기의 영향이 사라져요. // Powder removes the effects of tarnish and crystal size.
? 망치로 두드리면 금은 납작해지고 황철석은 부서져요. 결합으로 까닭을 설명해 보세요. // Hit with a hammer, gold flattens but pyrite shatters. Explain using bonding.
> 금: 금속 결합 → 층이 미끄러짐 || gold: metallic bonds → layers slide :: 자유 전자가 원자를 계속 묶어 줘요. // Free electrons keep holding the atoms together.
> 황철석: 방향이 정해진 결합 → 깨짐 || pyrite: directional bonds → breaks :: 어긋나면 결합이 끊어져요. // When shifted, the bonds break.
! 노랗고 반짝이면 금이라고 하기 → 색은 가장 믿기 어려운 성질이에요. 조흔색, 굳기, 밀도를 확인해요 // Yellow and shiny means gold → Colour is the least reliable property, so check streak, hardness and density
* 광물은 여러 성질을 모아 판단해요. // Identify a mineral by combining several properties.
---
: 강가에서 노랗게 반짝이는 돌을 주웠어요! 부자가 된 걸까요? 과학자처럼 확인해 봐요. // You find a glittering yellow stone by the river! Are you rich? Let us check like scientists.
: 먼저 초벌구이 도자기판에 문질러요. 진짜 금은 노란 줄, 이 돌은 검은 초록 줄이 나왔어요. 불길하네요. // First, rub it on an unglazed tile. Real gold leaves a yellow line. This left greenish black. That is a bad sign.
: 다음은 유리예요. 금은 무른데 이 돌은 유리를 긁었어요. // Next, glass. Gold is soft, but this stone scratched it.
? 그래도 모르니 밀도를 재 볼까요? 울퉁불퉁한 돌의 부피는 어떻게 잴까요? // To be sure, let us measure the density. But how do you find the volume of a lumpy stone?
$ 57.7 − 50.0 = 7.7 cm³ :: 물에 넣으면 돼요. 올라간 물만큼이 돌의 부피예요. // Drop it in water. The rise in the water equals its volume.
$ 38.5 ÷ 7.7 = 5.0 g/cm³ :: 밀도는 5.0. 금은 19.3이에요. 네 배 가까이 가벼워요. // The density is 5.0. Gold is 19.3. This is nearly four times too light.
: 답은 황철석, 별명은 바보의 금이에요. 옛날 탐험가들도 배에 가득 싣고 갔다가 실망했대요. // The answer is pyrite, known as fool's gold. Even early explorers shipped home loads of it and were disappointed.
: 정리할게요. 색은 믿지 말고, 조흔색과 굳기와 밀도를 함께 보세요. // To sum up, do not trust colour. Use streak, hardness and density together.
@ses4u-f
# 흔들리기 전에 울리는 경보 // The alarm that rings before the shaking
k 3
~tab [무엇~What] | [값~Value] ; [P파의 속력~P-wave speed] | 6.0 km/s ; [S파의 속력~S-wave speed] | 3.5 km/s ; [진원에서 관측소까지~Source to station] | 21 km ; [진원에서 도시까지~Source to city] | 140 km ; [컴퓨터가 판단하는 시간~Computer time] | 4.0 s
S 지진이 나면 빠르지만 약한 P파가 먼저 가고, 느리지만 센 S파가 뒤따라요. 진원 가까운 관측소가 P파를 느끼면 전파로 먼 도시에 경보를 보내요. // In an earthquake, fast but weak P waves travel first, and slow but strong S waves follow. A station near the source detects the P waves and sends an alert to a distant city by radio.
? 도시 사람들은 센 흔들림이 오기 몇 초 전에 경보를 받을까요? // How many seconds of warning does the city get before the strong shaking?
- 경보가 울리는 때와 S파가 닿는 때를 저마다 구한다 // Find when the alarm rings and when the S waves arrive
- 두 때의 차이가 대피할 시간이다 // The difference is the time to take cover
> P파 → 관측소: 21 ÷ 6.0 = 3.5 s || P waves → station: 21 ÷ 6.0 = 3.5 s :: 가장 먼저 알아챌 수 있는 때예요. // The earliest moment anyone can know.
> 경보: 3.5 + 4.0 = 7.5 s || alert: 3.5 + 4.0 = 7.5 s :: 전파는 빛의 속력이라 가는 시간은 거의 0이에요. // Radio travels at the speed of light, so its travel time is almost zero.
> S파 → 도시: 140 ÷ 3.5 = 40 s || S waves → city: 140 ÷ 3.5 = 40 s :: 땅을 흔드는 큰 파동이에요. // These are the ones that shake the ground hard.
> 40 − 7.5 = 32.5 s :: 약 32초예요. 책상 밑으로 들어가고 기차를 늦출 수 있어요. // About 32 seconds, enough to get under a desk and slow the trains.
^ 경보가 없어도 P파는 140 ÷ 6.0 = 23 s에 도시에 닿아요. 경보는 그보다 16초쯤 빨라요. // Without the alert, P waves reach the city at 140 ÷ 6.0 = 23 s. The alert beats them by about 16 s.
? 진원에서 24 km 떨어진 마을은 경보를 얼마나 일찍 받을까요? 무엇을 뜻할까요? // How early is the alert for a town 24 km from the source? What does that mean?
> S파: 24 ÷ 3.5 = 6.9 s < 7.5 s || S waves: 24 ÷ 3.5 = 6.9 s < 7.5 s :: 경보보다 흔들림이 먼저 와요. // The shaking comes before the alert.
> 경보가 닿지 않는 곳 || the blind zone :: 진원 가까이가 가장 세게 흔들리는데 경보는 늦어요. 그래서 튼튼한 건물이 먼저예요. // The strongest shaking is near the source, where the alert is too late. Strong buildings come first.
? 이것은 지진을 예측하는 것일까요? 이웃에게 설명해 보세요. // Is this earthquake prediction? Explain it to a neighbour.
> 이미 일어난 지진을 알림 || it reports a quake that has already begun :: 언제 일어날지는 아직 아무도 몰라요. // No one can yet say when one will happen.
> 파동보다 빠른 전파를 쓴 것 || it uses radio, faster than the waves :: 번개를 보고 천둥을 기다리는 것과 비슷해요. // It is like seeing lightning and waiting for thunder.
! 경보와 P파가 닿는 시간의 차이로 셈하기 → 다치게 하는 것은 S파이니 S파가 닿을 때까지를 셈해요 // Count the time until the P waves arrive → The S waves cause the damage, so count until they arrive
* 멀리 있을수록 S파와의 차이가 커져 대피할 시간이 길어요. // The farther away you are, the longer you have before the S waves.
---
: 휴대폰이 갑자기 울려요. 지진 경보! 그리고 30초 뒤에 정말로 땅이 흔들려요. 어떻게 미리 알았을까요? // Your phone blares an earthquake alert. Thirty seconds later, the ground really shakes. How did it know?
: 지진파에는 두 가지가 있어요. 빠르지만 약한 P파와, 느리지만 센 S파예요. // There are two kinds of waves. P waves are fast but weak. S waves are slow but strong.
$ 21 ÷ 6.0 = 3.5 s :: 진원 가까운 관측소가 3.5초 만에 P파를 느껴요. // A station near the source feels the P waves after 3.5 seconds.
$ 3.5 + 4.0 = 7.5 s :: 컴퓨터가 4초 동안 크기를 판단하고 전파로 경보를 보내요. 7.5초예요. // A computer takes 4 seconds to judge the size, then sends the alert by radio. That is 7.5 seconds.
? 센 S파는 언제 도시에 닿을까요? // When do the strong S waves reach the city?
$ 40 − 7.5 = 32.5 s :: 40초예요. 그러니 32초의 시간이 생겨요. 몸을 숨기고 가스를 끄기에 충분해요. // At 40 seconds. So you gain 32 seconds, enough to take cover and shut off the gas.
: 하지만 진원과 아주 가까운 곳은 경보보다 흔들림이 먼저 와요. 그래서 건물을 튼튼하게 짓는 것이 더 중요해요. // But very close to the source, the shaking comes first. That is why strong buildings matter more.
: 이것은 예언이 아니에요. 이미 시작된 지진보다 전파가 더 빠를 뿐이에요. // This is not a prediction. Radio simply travels faster than an earthquake that has already begun.
: 정리할게요. 경보가 울리는 때와 S파가 닿는 때를 따로 구하고, 빼세요. // To sum up, find when the alarm rings and when the S waves arrive, then subtract.
# 섬들이 적어 놓은 판의 속력 // The speed of a plate, written in islands
k 2,4
~gr [활화산에서의 거리 (km)~distance from active volcano (km)] ; [섬의 나이 (백만 년)~age of island (million years)] ; [하와이의 섬들~Hawaiian islands]= 0,0.4 220,1.3 350,3.2 520,5.1
S 하와이의 섬들은 한 줄로 늘어서 있어요. 남동쪽 끝의 섬에서만 화산이 타오르고, 북서쪽으로 갈수록 섬은 늙고 낮아요. 자료는 어림한 값이에요. // The Hawaiian islands lie in a line. Only the island at the southeast end has active volcanoes, and the islands get older and lower toward the northwest. The data are approximate.
? 그래프로 태평양판이 해마다 몇 cm씩 어느 쪽으로 움직이는지 구해 보세요. // Use the graph to find how many centimetres a year the Pacific plate moves, and in which direction.
- 마그마가 솟는 곳은 제자리이고 판이 움직인다고 본다 // Assume the magma source stays put while the plate moves
- 거리를 나이의 차이로 나눈다 // Divide distance by the difference in age
> 520 km ÷ (5.1 − 0.4) = 111 km/백만 년 || 520 km ÷ (5.1 − 0.4) = 111 km per million y :: 가장 먼 섬이 열점 위에서 태어나 520 km를 움직였어요. // The farthest island was born over the hot spot and has moved 520 km.
> 111 km ÷ 10⁶년 = 11 cm/년 || 111 km ÷ 10⁶ y = 11 cm/y :: 111 km는 1.11×10⁷ cm예요. // 111 km is 1.11×10⁷ cm.
> 북서쪽으로 || toward the northwest :: 늙은 섬이 있는 쪽이 판이 가는 쪽이에요. // The plate moves toward the older islands.
^ GPS로 바로 잰 태평양판의 속력은 1년에 7~10 cm예요. 다른 방법과 크기가 비슷해요. // GPS measures the Pacific plate directly at about 7 to 10 cm a year, which is similar.
? 화산은 보통 판의 경계에 있는데, 하와이는 판의 한가운데예요. 어떻게 된 일일까요? // Volcanoes usually sit at plate boundaries, but Hawaii is in the middle of a plate. How is that possible?
> 맨틀 깊은 곳에서 뜨거운 기둥이 솟음 || a hot plume rises from deep in the mantle :: 열점은 판의 경계와 상관이 없어요. // A hot spot has nothing to do with plate edges.
> 압력이 줄어 녹음 → 현무암 → 순상 화산 || lower pressure → melting → basalt → shield volcano :: 규소가 적은 묽은 용암이 멀리 흘러 완만해요. // Runny, low-silica lava flows far and makes gentle slopes.
? 섬들은 왜 북서쪽으로 갈수록 낮아질까요? 다음 섬은 어디에 생길까요? // Why do the islands get lower toward the northwest? Where will the next one appear?
> 식어서 가라앉음 + 파도에 깎임 || cools and sinks + worn by waves :: 화산이 멈추면 새 용암이 없으니 줄어들기만 해요. // With no new lava, an island can only shrink.
> 남동쪽 바다 밑 || on the sea floor to the southeast :: 이미 카마에후아카날로아라는 바닷속 화산이 자라고 있어요. // An undersea volcano, Kamaʻehuakanaloa, is already growing there.
! 화산이 남동쪽으로 옮겨 간다고 하기 → 열점은 거의 제자리이고, 판이 북서쪽으로 지나가요 // The volcano moves southeast → The hot spot stays nearly fixed while the plate slides northwest
* 섬의 나이와 거리를 나누면 판의 속력이 나와요. // Distance divided by age gives the speed of the plate.
---
: 하와이의 섬들은 마치 줄을 선 것처럼 늘어서 있어요. 이 줄은 판이 남긴 발자국이에요. // The Hawaiian islands stand in a row, as if lined up. That row is a trail of footprints left by a plate.
: 촛불 위로 종이를 천천히 끌어 본다고 생각해 보세요. 탄 자국이 한 줄로 생기죠. // Imagine pulling a sheet of paper slowly over a candle. You would get a line of burn marks.
? 촛불은 무엇이고, 종이는 무엇일까요? // What is the candle, and what is the paper?
: 촛불은 맨틀에서 솟는 열점이고, 종이는 태평양판이에요. 열점은 가만히 있고 판이 지나가요. // The candle is a hot spot rising from the mantle, and the paper is the Pacific plate. The hot spot stays while the plate slides over it.
$ 520 km ÷ 4.7 = 111 :: 가장 늙은 섬은 520킬로미터 떨어져 있고, 나이의 차이는 470만 년이에요. // The oldest island is 520 kilometres away, and the ages differ by 4.7 million years.
$ 11 cm/y :: 나누면 1년에 11센티미터. 머리카락이 자라는 빠르기와 비슷해요. // Divide, and it is 11 centimetres a year, about as fast as your hair grows.
: 열점을 떠난 섬은 화산이 꺼지고, 식어서 가라앉고, 파도에 깎여 바다 밑으로 사라져요. // Once an island leaves the hot spot, its volcano dies. It cools, sinks and is worn away until it slips under the sea.
: 그리고 남동쪽 바다 밑에서는 벌써 다음 섬이 자라고 있어요. // Meanwhile, to the southeast, the next island is already growing under the water.
: 정리할게요. 거리를 나이로 나누면 속력, 늙은 쪽이 판이 가는 쪽이에요. // To sum up, distance over age gives the speed, and the older end shows the direction.
# 얼음이 떠나자 솟아오르는 땅 // The land that rises after the ice
k 1,4
~tab [무엇~What] | [값~Value] ; [사라진 얼음의 두께~Thickness of lost ice] | 3000 m ; [얼음의 밀도~Density of ice] | 0.92 g/cm³ ; [맨틀의 밀도~Density of mantle] | 3.3 g/cm³ ; [지금 솟는 빠르기~Rate of rise today] | [1년에 1.0 cm~1.0 cm a year]
S 캐나다 허드슨만 둘레의 땅은 해마다 1 cm쯤 솟고 있어요. 옛 바닷가가 언덕 위에 계단처럼 남아 있어요. 지진도 화산도 없는데 왜 솟을까요? // Around Hudson Bay in Canada, the land rises about 1 cm a year. Old beaches climb the hillsides like steps. There are no volcanoes or big earthquakes, so why does it rise?
? 3000 m의 얼음이 땅을 얼마나 눌렀을지 구해 보세요. // Find how far 3000 m of ice pushed the land down.
- 지각은 맨틀 위에 떠 있다 // The crust floats on the mantle
- 얼음의 무게만큼 맨틀이 밀려난다 // Mantle is pushed aside until its weight equals the ice
> 0.92 × 3000 = 3.3 × x :: 같은 넓이에서 얼음의 질량과 밀려난 맨틀의 질량이 같아요. // For the same area, the mass of ice equals the mass of mantle displaced.
> x = 2760 ÷ 3.3 = 840 m :: 땅이 840 m나 가라앉았다가, 얼음이 녹자 다시 솟는 거예요. // The land sank 840 m, and has been rising since the ice melted.
^ 물에 뜬 얼음이 부피의 90%쯤 잠기는 것과 같은 원리예요. 맨틀은 얼음의 3.6배 무거우니 3000 ÷ 3.6 = 830 m쯤이 맞아요. // It is the same idea as an iceberg floating with about 90% under water. Mantle is 3.6 times denser than ice, so about 3000 ÷ 3.6 = 830 m is right.
? 아직 150 m쯤 더 솟아야 한다고 해요. 지금 빠르기로 얼마나 걸릴까요? 실제로는 더 길까요, 짧을까요? // About 150 m of rise is thought to remain. How long would it take at today's rate? Would the real time be longer or shorter?
> 150 ÷ 0.010 = 15 000년 || 150 ÷ 0.010 = 15 000 y :: 빠르기가 그대로라고 본 값이에요. // This assumes a constant rate.
> 실제로는 더 김 || longer in reality :: 평형에 가까워질수록 느려져요. 처음에는 훨씬 빨랐어요. // It slows as it nears balance. At first it was much faster.
? 맨틀은 지진파 S파가 지나가는 고체예요. 고체인데 어떻게 땅이 떠오를 수 있을까요? // S waves pass through the mantle, so it is solid. How can land float up on a solid?
> 짧은 시간: 고체 → S파가 지남 || short times: solid → S waves pass :: 몇 초의 흔들림에는 단단하게 버텨요. // It resists shaking that lasts seconds.
> 수천 년: 아주 천천히 흐름 || thousands of years: flows very slowly :: 뜨거운 맨틀은 엿처럼 흘러요. 판이 움직이는 까닭과도 같아요. // Hot mantle creeps like cold taffy, the same reason plates can move.
! 얼음 두께 3000 m만큼 땅이 내려갔다고 하기 → 맨틀이 훨씬 무거우니 840 m만 밀려나도 균형이 맞아요 // The land sank by the full 3000 m → Mantle is much denser, so moving 840 m of it is enough to balance
* 지각은 배처럼 떠 있어서, 짐을 내리면 솟아올라요. // The crust floats like a boat, and it rises when the load is removed.
---
: 허드슨만의 할머니는 어릴 때 배를 묶던 바위가 지금은 땅 한가운데 있다고 말해요. 바다가 줄어든 걸까요? // A grandmother by Hudson Bay says the rock where she once tied her boat now stands on dry land. Did the sea shrink?
: 아니에요. 땅이 솟았어요! 해마다 1센티미터씩, 지금도요. // No. The land rose! It still does, 1 centimetre each year.
? 무엇이 땅을 밀어 올릴까요? // What is pushing it up?
: 2만 년 전 이곳에는 3킬로미터 두께의 얼음이 있었어요. 그 무게에 땅이 배처럼 가라앉았죠. // Twenty thousand years ago, ice 3 kilometres thick lay here. Under its weight, the land sank like a loaded boat.
$ 0.92 × 3000 = 3.3 × x :: 얼음의 무게와 밀려난 맨틀의 무게가 같아질 때까지 가라앉아요. // It sank until the weight of the mantle pushed aside equalled the weight of the ice.
$ x = 840 m :: 840미터나 내려갔어요. 얼음이 녹자 짐을 내린 배처럼 떠오르고 있어요. // It went down 840 metres. When the ice melted, the land began to rise, like a boat unloading its cargo.
: 맨틀은 고체지만 아주 천천히 흘러요. 그래서 얼음이 사라지고 1만 년이 지나도 아직 다 솟지 못했어요. // The mantle is solid, but it flows very slowly. So even 10 thousand years after the ice left, the land has not finished rising.
: 정리할게요. 지각은 떠 있어요. 짐을 얹으면 가라앉고 내리면 솟아요. 밀도의 비가 깊이를 정해요. // To sum up, the crust floats. Load it and it sinks. Unload it and it rises. The ratio of densities sets the depth.
`);
