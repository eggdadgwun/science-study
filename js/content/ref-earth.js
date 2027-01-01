/* 자료실: 지구와 우주. 형식은 js/ref.js 맨 위에 */
(globalThis.REF = globalThis.REF || []).push(String.raw`
@planets | 🪐 | 태양계 행성의 실제 값 // Planet data
= snc1w-e:1 ses4u-c:1,2,4,5 sph4u-d:1
> 1 AU는 지구와 태양 사이의 거리예요. 거리를 세제곱한 수와 공전 주기를 제곱한 수가 같은지 확인해 보세요 (케플러 제3법칙). // 1 AU is the distance from Earth to the Sun. Check that distance cubed equals period squared (Kepler's third law).
| 행성~Planet | 거리 (AU)~Distance (AU) | 공전 (년)~Year (Earth years) | 자전~Day length | 지름 (지구=1)~Diameter (Earth=1) | 질량 (지구=1)~Mass (Earth=1) | 밀도 (g/cm³)~Density (g/cm³)
- 수성~Mercury | 0.39 | 0.24 | 58.6일~58.6 days | 0.38 | 0.055 | 5.4
- 금성~Venus | 0.72 | 0.62 | 243일 (거꾸로)~243 days (backward) | 0.95 | 0.82 | 5.2
- 지구~Earth | 1.00 | 1.00 | 23.9시간~23.9 h | 1.00 | 1.00 | 5.5
- 화성~Mars | 1.52 | 1.88 | 24.6시간~24.6 h | 0.53 | 0.11 | 3.9
- 목성~Jupiter | 5.20 | 11.9 | 9.9시간~9.9 h | 11.2 | 318 | 1.3
- 토성~Saturn | 9.58 | 29.4 | 10.7시간~10.7 h | 9.45 | 95 | 0.69
- 천왕성~Uranus | 19.2 | 84 | 17.2시간 (거꾸로)~17.2 h (backward) | 4.0 | 14.5 | 1.3
- 해왕성~Neptune | 30.1 | 165 | 16.1시간~16.1 h | 3.9 | 17.1 | 1.6
# 표면은 어떤 곳일까 // What the surface is like
| 행성~Planet | 평균 온도 (°C)~Mean temperature (°C) | 대기~Atmosphere | 확인된 위성~Known moons
- 수성~Mercury | 167 (−180~430) | 거의 없음~almost none | 0
- 금성~Venus | 464 | 두꺼운 CO₂~thick CO₂ | 0
- 지구~Earth | 15 | N₂, O₂ | 1
- 화성~Mars | −65 | 옅은 CO₂~thin CO₂ | 2
- 목성~Jupiter | −110 | H₂, He | 90개 넘음~over 90
- 토성~Saturn | −140 | H₂, He | 270개 넘음~over 270
- 천왕성~Uranus | −195 | H₂, He, CH₄ | 28개 넘음~over 27
- 해왕성~Neptune | −200 | H₂, He, CH₄ | 16
! 큰 네 행성은 딱딱한 표면이 없어서 구름 높이의 온도예요. 위성의 수는 새로 찾을 때마다 늘어요. // The four giants have no solid surface, so the temperature is at cloud level. Moon counts grow as more are found.
# 작은 천체 // Small bodies
| 천체~Body | 어디에~Where | 공전 (년)~Year | 지름 (km)~Diameter (km)
- 세레스~Ceres | 소행성대, 2.8 AU~asteroid belt, 2.8 AU | 4.6 | 940
- 명왕성~Pluto | 카이퍼대, 39.5 AU~Kuiper belt, 39.5 AU | 248 | 2377
- 에리스~Eris | 산란 원반, 68 AU~scattered disc, 68 AU | 약 560~about 560 | 2326
- 핼리 혜성~Halley's comet | 0.59~35 AU | 약 76~about 76 | 약 11~about 11

@moon | 🌙 | 달의 모양 변화와 일식·월식 // Moon phases and eclipses
= snc1w-e:2
> 달은 약 29.5일마다 같은 모양으로 돌아와요. 북반구에서 본 모습이에요. // The Moon repeats its shape about every 29.5 days. This is the view from the northern hemisphere.
| 모양~Shape | 이름~Name | 며칠째~Day | 보이는 때~When you see it
- 🌑 | 삭 (새달)~new moon | 0 | 안 보임~not visible
- 🌒 | 초승달~waxing crescent | 약 4~about 4 | 초저녁 서쪽~west, early evening
- 🌓 | 상현달 (오른쪽 반달)~first quarter | 약 7~about 7 | 낮부터 한밤까지~noon to midnight
- 🌔 | 차가는 달~waxing gibbous | 약 11~about 11 | 오후부터 새벽까지~afternoon to early morning
- 🌕 | 보름달~full moon | 약 15~about 15 | 밤새~all night
- 🌖 | 기우는 달~waning gibbous | 약 18~about 18 | 늦은 저녁부터 아침까지~late evening to morning
- 🌗 | 하현달 (왼쪽 반달)~third quarter | 약 22~about 22 | 한밤부터 낮까지~midnight to noon
- 🌘 | 그믐달~waning crescent | 약 26~about 26 | 새벽 동쪽~east, before dawn
# 일식과 월식 // Eclipses
| 이름~Name | 늘어선 차례~Line-up | 달의 모양~Moon phase | 누가 보나~Who sees it
- 일식~solar eclipse | 태양, 달, 지구~Sun, Moon, Earth | 삭~new moon | 달그림자가 지나는 좁은 곳~a narrow strip under the Moon's shadow
- 월식~lunar eclipse | 태양, 지구, 달~Sun, Earth, Moon | 보름~full moon | 밤인 곳 모두~everywhere it is night
! 일식을 맨눈으로 보면 눈을 다쳐요. 꼭 일식 안경을 써요. // Never look at a solar eclipse with bare eyes. Use eclipse glasses.

@stars | ⭐ | 별의 분류와 실제 별 // Star classes and real stars
= snc1w-e:3 ses4u-b:2,3,4
> 색이 푸를수록 뜨겁고, 붉을수록 덜 뜨거워요. 밝기는 태양을 1로 봐요. // Bluer stars are hotter and redder ones cooler. Luminosity is compared with the Sun = 1.
| 분광형~Class | 겉 온도 (K)~Surface (K) | 색~Colour | 수소 흡수선~Hydrogen lines | 예~Example
- O | 30 000 이상~over 30 000 | 파랑~blue | 약함~weak | 민타카~Mintaka
- B | 10 000~30 000 | 청백~blue-white | 중간~medium | 리겔~Rigel
- A | 7500~10 000 | 흰색~white | 가장 셈~strongest | 시리우스~Sirius
- F | 6000~7500 | 황백~yellow-white | 중간~medium | 프로키온~Procyon
- G | 5200~6000 | 노랑~yellow | 약함~weak | 태양~Sun
- K | 3700~5200 | 주황~orange | 아주 약함~very weak | 아크투루스~Arcturus
- M | 2400~3700 | 빨강~red | 아주 약함~very weak | 베텔게우스~Betelgeuse
# 실제 별 자료 // Data for real stars
| 별~Star | 분광형~Class | 온도 (K)~Temp. (K) | 광도 (태양=1)~Luminosity (Sun=1) | 거리 (광년)~Distance (ly) | 종류~Kind
- 태양~Sun | G2 | 5772 | 1 | 0.000016 | 주계열성~main sequence
- 프록시마~Proxima Centauri | M5.5 | 2990 | 0.0016 | 4.25 | 주계열성~main sequence
- 센타우루스 알파 A~Alpha Centauri A | G2 | 5790 | 1.5 | 4.37 | 주계열성~main sequence
- 바너드별~Barnard's Star | M4 | 3200 | 0.0035 | 5.96 | 주계열성~main sequence
- 시리우스 A~Sirius A | A1 | 9940 | 25 | 8.6 | 주계열성~main sequence
- 시리우스 B~Sirius B | DA2 | 25 000 | 0.056 | 8.6 | 백색 왜성~white dwarf
- 프로키온 A~Procyon A | F5 | 6530 | 6.9 | 11.5 | 주계열성 끝~end of main sequence
- 알타이르~Altair | A7 | 7700 | 11 | 16.7 | 주계열성~main sequence
- 베가~Vega | A0 | 9600 | 40 | 25 | 주계열성~main sequence
- 아크투루스~Arcturus | K1.5 | 4290 | 170 | 37 | 적색 거성~red giant
- 알데바란~Aldebaran | K5 | 3900 | 440 | 65 | 적색 거성~red giant
- 스피카~Spica | B1 | 25 000 | 20 000 | 250 | 청색 거성~blue giant
- 베텔게우스~Betelgeuse | M2 | 3600 | 약 100 000~about 100 000 | 약 550~about 550 | 적색 초거성~red supergiant
- 리겔~Rigel | B8 | 12 100 | 약 120 000~about 120 000 | 약 860~about 860 | 청색 초거성~blue supergiant
* hr
# 질량과 수명 // Mass and lifetime
| 질량 (태양=1)~Mass (Sun=1) | 광도 (태양=1)~Luminosity (Sun=1) | 주계열 수명~Main-sequence life | 마지막 모습~Ends as
- 0.2 | 약 0.005~about 0.005 | 5000억 년 이상~over 500 billion years | 백색 왜성~white dwarf
- 0.5 | 약 0.04~about 0.04 | 약 800억 년~about 80 billion years | 백색 왜성~white dwarf
- 1 | 1 | 약 100억 년~about 10 billion years | 백색 왜성~white dwarf
- 2 | 약 16~about 16 | 약 12억 년~about 1.2 billion years | 백색 왜성~white dwarf
- 10 | 약 6000~about 6000 | 약 2000만 년~about 20 million years | 중성자별~neutron star
- 25 | 약 80 000~about 80 000 | 약 700만 년~about 7 million years | 블랙홀 또는 중성자별~black hole or neutron star

@distance | 📏 | 우주의 거리와 재는 방법 // Cosmic distances and how we measure them
= snc1w-e:4 ses4u-b:1,4,5
| 어디까지~To | 거리~Distance | 빛이 가는 시간~Light travel time
- 달~Moon | 384 400 km | 1.3초~1.3 s
- 태양~Sun | 1.50 × 10⁸ km = 1 AU | 8.3분~8.3 min
- 해왕성~Neptune | 약 30 AU~about 30 AU | 4.2시간~4.2 h
- 프록시마~Proxima Centauri | 4.25 ly = 1.30 pc | 4.25년~4.25 years
- 은하수의 중심~centre of the Milky Way | 약 26 000 ly~about 26 000 ly | 약 26 000년~about 26 000 years
- 안드로메다은하~Andromeda Galaxy | 약 250만 ly~about 2.5 million ly | 약 250만 년~about 2.5 million years
- 처녀자리 은하단~Virgo Cluster | 약 5400만 ly~about 54 million ly | 약 5400만 년~about 54 million years
# 거리의 사다리 // The distance ladder
| 방법~Method | 쓸 수 있는 거리~Works out to | 재는 것~What we measure
- 레이더~radar | 태양계 안~inside the solar system | 신호가 돌아오는 시간~time for the echo
- 시차~parallax | 약 3만 광년~about 30 000 ly | 여섯 달 동안 별이 움직여 보이는 각~shift in angle over six months
- 세페이드 변광성~Cepheid variables | 약 1억 광년~about 100 million ly | 밝기가 바뀌는 주기~period of brightness change
- Ia형 초신성~type Ia supernovae | 수십억 광년~billions of ly | 가장 밝을 때의 밝기~peak brightness
- 적색 이동~redshift | 가장 먼 은하~the farthest galaxies | 선 스펙트럼이 밀린 정도~shift of spectral lines
# 우주의 나이 이야기 // Timeline of the universe
| 빅뱅 뒤~After the Big Bang | 일어난 일~What happened
- 1초 안~within 1 s | 양성자와 중성자가 생김~protons and neutrons form
- 약 3~20분~about 3 to 20 min | 가벼운 핵 (He)이 생김~light nuclei (He) form
- 약 38만 년~about 380 000 years | 원자가 생기고 빛이 퍼짐 (우주 배경 복사)~atoms form, light travels freely (CMB)
- 약 2억 년~about 200 million years | 첫 별~first stars
- 약 92억 년~about 9.2 billion years | 태양계가 생김~solar system forms
- 138억 년~13.8 billion years | 지금~today

@missions | 🚀 | 우주 탐사의 기록과 캐나다 // Space missions and Canada
= snc1w-e:4
| 해~Year | 일~Event
- 1957 | 스푸트니크 1호, 첫 인공위성~Sputnik 1, first satellite
- 1961 | 유리 가가린, 처음으로 우주에 간 사람~Yuri Gagarin, first human in space
- 1962 | 알루엣 1호, 캐나다의 첫 위성~Alouette 1, Canada's first satellite
- 1969 | 아폴로 11호, 사람이 달에 섬~Apollo 11, people on the Moon
- 1977 | 보이저 1호와 2호 출발~Voyager 1 and 2 launch
- 1981 | 캐나다 로봇 팔 캐나다암이 처음 날아감~Canadarm first flies
- 1984 | 마크 가노, 우주에 간 첫 캐나다 사람~Marc Garneau, first Canadian in space
- 1990 | 허블 우주 망원경~Hubble Space Telescope
- 1992 | 로버타 본다, 우주에 간 첫 캐나다 여성~Roberta Bondar, first Canadian woman in space
- 1998 | 국제 우주 정거장을 짓기 시작함~International Space Station begins
- 2001 | 캐나다암2, 우주 정거장에 달림~Canadarm2 on the station
- 2012 | 큐리오시티, 화성에 내림 (캐나다 기기 APXS)~Curiosity on Mars (with Canada's APXS)
- 2013 | 크리스 해드필드, 우주 정거장의 첫 캐나다인 선장~Chris Hadfield, first Canadian to command the station
- 2021 | 제임스 웹 우주 망원경 출발~James Webb Space Telescope launches

@geotime | 🦕 | 지질 시대표 // Geological time scale
= ses4u-d:1,2,3,4 sbi3u-c:2 sbi3u-f:5
> 아래가 오래된 시대예요. 땅속에서 아래층이 더 오래된 것과 같은 차례예요. // The oldest is at the bottom, just as lower rock layers are older.
| 대~Era | 기~Period | 시작 (100만 년 전)~Began (million years ago) | 생물과 사건~Life and events
- 신생대~Cenozoic | 제4기~Quaternary | 2.58 | 빙하기, 사람~ice ages, humans
- 신생대~Cenozoic | 신제3기~Neogene | 23.0 | 풀밭, 초기 사람의 조상~grasslands, early human ancestors
- 신생대~Cenozoic | 고제3기~Paleogene | 66.0 | 포유류가 번성~mammals spread
- 중생대~Mesozoic | 백악기~Cretaceous | 145 (143) | 꽃식물, 끝에 공룡 멸종~flowering plants, dinosaurs die out at the end
- 중생대~Mesozoic | 쥐라기~Jurassic | 201.4 | 큰 공룡, 첫 새~large dinosaurs, first birds
- 중생대~Mesozoic | 트라이아스기~Triassic | 251.9 | 첫 공룡과 포유류~first dinosaurs and mammals
- 고생대~Paleozoic | 페름기~Permian | 298.9 | 판게아, 끝에 가장 큰 멸종~Pangaea, largest extinction at the end
- 고생대~Paleozoic | 석탄기~Carboniferous | 358.9 | 석탄 숲, 첫 파충류~coal forests, first reptiles
- 고생대~Paleozoic | 데본기~Devonian | 419.6 | 어류, 첫 양서류~fishes, first amphibians
- 고생대~Paleozoic | 실루리아기~Silurian | 443.1 | 땅 위의 식물이 퍼짐~plants spread on land
- 고생대~Paleozoic | 오르도비스기~Ordovician | 486.9 | 바닷속 생물이 다양~sea life diversifies
- 고생대~Paleozoic | 캄브리아기~Cambrian | 538.8 | 삼엽충, 생물의 폭발적 증가~trilobites, burst of animal life
- 선캄브리아 시대~Precambrian | 원생누대~Proterozoic | 2500 | 산소가 늘어남, 첫 진핵생물~oxygen rises, first eukaryotes
- 선캄브리아 시대~Precambrian | 시생누대~Archean | 4031 (4000) | 첫 세균, 스트로마톨라이트~first bacteria, stromatolites
- 선캄브리아 시대~Precambrian | 명왕누대~Hadean | 4567 (4600) | 지구가 생김~Earth forms
! 괄호 속은 교과서에 따라 쓰는 값이에요. 경계는 새로 재면 조금씩 바뀌어요. // Values in brackets appear in some books. Boundaries shift a little as dating improves.
# 표준 화석 // Index fossils
| 화석~Fossil | 시대~Age | 살던 곳~Lived in
- 삼엽충~trilobites | 고생대~Paleozoic | 바다~sea
- 필석~graptolites | 고생대 (오르도비스~실루리아)~Paleozoic (Ordovician to Silurian) | 바다~sea
- 방추충~fusulinids | 고생대 끝 (석탄~페름)~late Paleozoic (Carboniferous to Permian) | 바다~sea
- 암모나이트~ammonites | 중생대~Mesozoic | 바다~sea
- 매머드~mammoths | 신생대 (제4기)~Cenozoic (Quaternary) | 추운 땅~cold land
# 다섯 번의 대멸종 // The five mass extinctions
| 언제~When | 100만 년 전~Million years ago | 사라진 종 (약)~Species lost (about)
- 오르도비스기 끝~end Ordovician | 444 | 85%
- 데본기 후기~late Devonian | 372 | 75%
- 페름기 끝~end Permian | 252 | 90% 이상~over 90%
- 트라이아스기 끝~end Triassic | 201 | 80%
- 백악기 끝~end Cretaceous | 66 | 75%

@minerals | 💎 | 모스 굳기와 광물 알아보기 // Mohs scale and mineral identification
= ses4u-e:1,4
> 굳기가 큰 것이 작은 것에 흠을 내요. 손톱은 2.5, 구리 동전은 3.5, 유리와 쇠못은 5.5쯤이에요. // A harder one scratches a softer one. A fingernail is 2.5, a copper coin 3.5, glass and a steel nail about 5.5.
| 굳기~Hardness | 광물~Mineral | 긁어 보기~Scratch test
- 1 | 활석~talc | 손톱에 쉽게 긁힘~scratched easily by a fingernail
- 2 | 석고~gypsum | 손톱에 긁힘~scratched by a fingernail
- 3 | 방해석~calcite | 구리 동전에 긁힘~scratched by a copper coin
- 4 | 형석~fluorite | 쇠못에 쉽게 긁힘~scratched easily by a nail
- 5 | 인회석~apatite | 쇠못에 겨우 긁힘~just scratched by a nail
- 6 | 정장석~orthoclase feldspar | 유리를 긁음~scratches glass
- 7 | 석영~quartz | 유리를 쉽게 긁음~scratches glass easily
- 8 | 황옥 (토파즈)~topaz | 석영을 긁음~scratches quartz
- 9 | 강옥 (루비, 사파이어)~corundum (ruby, sapphire) | 황옥을 긁음~scratches topaz
- 10 | 금강석 (다이아몬드)~diamond | 모두를 긁음~scratches everything
# 광물 알아보기 표 // Mineral identification table
| 광물~Mineral | 화학식~Formula | 색~Colour | 조흔색~Streak | 광택~Lustre | 굳기~Hardness | 깨지는 모양~Cleavage or fracture | 밀도~Density
- 석영~quartz | SiO₂ | 투명, 여러 색~clear, many colours | 흰색~white | 유리~glassy | 7 | 조개껍데기 모양 깨짐~conchoidal fracture | 2.65
- 정장석~orthoclase | KAlSi₃O₈ | 분홍, 흰색~pink, white | 흰색~white | 유리~glassy | 6 | 두 방향, 90°~two at 90° | 2.56
- 사장석~plagioclase | NaAlSi₃O₈~CaAl₂Si₂O₈ | 흰색, 회색~white, grey | 흰색~white | 유리~glassy | 6 | 두 방향, 약 90°~two near 90° | 2.7
- 흑운모~biotite | K(Mg,Fe)₃AlSi₃O₁₀(OH)₂ | 검정, 갈색~black, brown | 흰색~회색~white to grey | 유리, 진주~glassy, pearly | 2.5~3 | 한 방향, 얇은 판~one, thin sheets | 3.0
- 백운모~muscovite | KAl₃Si₃O₁₀(OH)₂ | 투명, 은색~clear, silvery | 흰색~white | 진주~pearly | 2~2.5 | 한 방향, 얇은 판~one, thin sheets | 2.8
- 방해석~calcite | CaCO₃ | 흰색, 투명~white, clear | 흰색~white | 유리~glassy | 3 | 세 방향, 기운 상자 모양. 산에 거품~three, slanted box. Fizzes in acid | 2.71
- 백운석~dolomite | CaMg(CO₃)₂ | 흰색, 분홍~white, pink | 흰색~white | 유리~glassy | 3.5~4 | 세 방향. 가루만 산에 거품~three. Powder fizzes in acid | 2.85
- 암염~halite | NaCl | 투명, 흰색~clear, white | 흰색~white | 유리~glassy | 2.5 | 세 방향, 90° (정육면체). 짠맛~three at 90° (cubes). Salty | 2.17
- 석고~gypsum | CaSO₄·2H₂O | 흰색, 투명~white, clear | 흰색~white | 유리, 진주~glassy, pearly | 2 | 한 방향이 뚜렷~one perfect | 2.32
- 형석~fluorite | CaF₂ | 보라, 초록~purple, green | 흰색~white | 유리~glassy | 4 | 네 방향~four | 3.18
- 감람석~olivine | (Mg,Fe)₂SiO₄ | 올리브 초록~olive green | 흰색~white | 유리~glassy | 6.5~7 | 조개껍데기 모양 깨짐~conchoidal fracture | 3.3
- 황철석~pyrite | FeS₂ | 옅은 금색~pale gold | 초록빛 검정~greenish black | 금속~metallic | 6~6.5 | 고르지 않게 깨짐~uneven fracture | 5.0
- 금~gold | Au | 금색~gold | 금색~gold | 금속~metallic | 2.5~3 | 두드리면 펴짐~flattens when hit | 19.3
- 적철석~hematite | Fe₂O₃ | 검정, 붉은색~black, red | 붉은 갈색~reddish brown | 금속, 흙~metallic or earthy | 5~6 | 고르지 않게 깨짐~uneven fracture | 5.3
- 자철석~magnetite | Fe₃O₄ | 검정~black | 검정~black | 금속~metallic | 5.5~6.5 | 자석에 붙음~magnetic | 5.2
- 방연석~galena | PbS | 은회색~silver grey | 회색~grey | 금속~metallic | 2.5 | 세 방향, 90°~three at 90° | 7.6
- 황동석~chalcopyrite | CuFeS₂ | 놋쇠색~brassy yellow | 초록빛 검정~greenish black | 금속~metallic | 3.5~4 | 고르지 않게 깨짐~uneven fracture | 4.2

@rocks | 🪨 | 암석 알아보기 표 // Rock identification table
= ses4u-e:2,3,5
# 화성암 // Igneous rocks
| 결정의 크기~Crystal size | 밝음 (규산질, SiO₂ 많음)~Light (felsic, much SiO₂) | 중간~Intermediate | 어두움 (고철질)~Dark (mafic)
- 큼 (땅속에서 천천히 식음)~large (cooled slowly underground) | 화강암~granite | 섬록암~diorite | 반려암~gabbro
- 작음 (땅 위에서 빨리 식음)~small (cooled fast at the surface) | 유문암~rhyolite | 안산암~andesite | 현무암~basalt
- 없음, 구멍 많음~none, or full of holes | 흑요석, 부석~obsidian, pumice | — | 스코리아~scoria
# 퇴적물과 퇴적암 // Sediments and sedimentary rocks
| 알갱이의 크기 (mm)~Grain size (mm) | 퇴적물~Sediment | 암석~Rock
- 2보다 큼, 둥긂~over 2, rounded | 자갈~gravel | 역암~conglomerate
- 2보다 큼, 모남~over 2, angular | 모난 자갈~angular gravel | 각력암~breccia
- 0.0625~2 | 모래~sand | 사암~sandstone
- 0.004~0.0625 | 실트~silt | 실트암~siltstone
- 0.004보다 작음~under 0.004 | 진흙~clay | 셰일~shale
- 물에서 앙금이 됨~precipitated from water | 탄산 칼슘, 소금~calcium carbonate, salt | 석회암, 암염~limestone, rock salt
- 생물이 쌓임~built by living things | 조개, 식물~shells, plants | 석회암, 석탄~limestone, coal
# 변성암: 무엇이 무엇으로 // Metamorphic rocks: what becomes what
| 원래 암석~Parent rock | 변성암~Becomes | 엽리 (줄무늬)~Foliation
- 셰일~shale | 점판암 → 천매암 → 편암 → 편마암~slate → phyllite → schist → gneiss | 있음~yes
- 화강암~granite | 편마암~gneiss | 있음~yes
- 현무암~basalt | 녹색 편암 → 각섬암~greenschist → amphibolite | 대개 있음~usually
- 사암~sandstone | 규암~quartzite | 없음~no
- 석회암~limestone | 대리암~marble | 없음~no

@layers | 🌍 | 지구 속의 층 // Layers inside the Earth
= ses4u-f:1,2
| 층~Layer | 깊이 (km)~Depth (km) | 밀도 (g/cm³)~Density (g/cm³) | 온도 (°C)~Temperature (°C) | 상태와 재료~State and material
- 대륙 지각~continental crust | 0~35 (높은 산 밑 70)~0 to 35 (70 under mountains) | 2.7 | 0~약 600~0 to about 600 | 고체, 화강암질~solid, granitic
- 해양 지각~oceanic crust | 0~7 | 3.0 | 0~약 200~0 to about 200 | 고체, 현무암질~solid, basaltic
- 상부 맨틀~upper mantle | 35~660 | 3.3~4.0 | 약 600~1600~about 600 to 1600 | 고체, 천천히 흐름~solid, flows slowly
- 하부 맨틀~lower mantle | 660~2890 | 4.4~5.6 | 약 1600~3700~about 1600 to 3700 | 고체~solid
- 외핵~outer core | 2890~5150 | 9.9~12.2 | 약 4000~5000~about 4000 to 5000 | 액체, 철과 니켈~liquid, iron and nickel
- 내핵~inner core | 5150~6371 | 12.8~13.1 | 약 5200~about 5200 | 고체, 철과 니켈~solid, iron and nickel
# 판의 경계 // Plate boundaries
| 경계~Boundary | 움직임~Movement | 생기는 것~What forms | 실제 장소~Real place
- 발산 (바다)~divergent (ocean) | 멀어짐~apart | 해령, 새 지각~mid-ocean ridge, new crust | 대서양 중앙 해령~Mid-Atlantic Ridge
- 발산 (대륙)~divergent (continent) | 멀어짐~apart | 열곡~rift valley | 동아프리카 열곡대~East African Rift
- 수렴 (해양−대륙)~convergent (ocean−continent) | 부딪힘, 해양판이 들어감~together, ocean plate sinks | 해구, 화산 산맥~trench, volcanic mountains | 안데스, 캐스케이드~Andes, Cascades
- 수렴 (해양−해양)~convergent (ocean−ocean) | 부딪힘, 오래된 판이 들어감~together, older plate sinks | 해구, 섬 호~trench, island arc | 일본, 마리아나~Japan, Marianas
- 수렴 (대륙−대륙)~convergent (continent−continent) | 부딪혀 솟음~together, crust piles up | 높은 산맥~high mountains | 히말라야~Himalayas
- 보존 (변환)~transform | 스쳐 지나감~slide past | 지진, 단층~earthquakes, faults | 산안드레아스, 퀸샬럿 단층~San Andreas, Queen Charlotte Fault

@quakes | 📉 | 지진의 규모, 진도, 지진파 // Earthquakes: magnitude, intensity and waves
= ses4u-f:3
> 규모가 1 커지면 땅의 흔들림은 10배, 에너지는 약 32배가 돼요. // One step up in magnitude is 10 times the shaking and about 32 times the energy.
| 규모~Magnitude | 느낌~Effects | 한 해에 (약)~Per year (about)
- 2 이하~2 or less | 거의 못 느낌~usually not felt | 수십만 번 이상~hundreds of thousands or more
- 3 | 약하게 느낌~felt slightly | 약 100 000번~about 100 000
- 4 | 흔들리고 덜컹거림~shaking, rattling | 약 10 000번~about 10 000
- 5 | 약한 건물이 다침~damage to weak buildings | 약 1500번~about 1500
- 6 | 사람이 사는 곳에 큰 피해~strong damage in populated areas | 약 130번~about 130
- 7 | 넓은 곳에 심한 피해~serious damage over a wide area | 약 15번~about 15
- 8 이상~8 or more | 아주 넓은 곳이 무너짐~destruction over a huge area | 약 1번~about 1
# 지진파 // Seismic waves
| 파~Wave | 지각에서 속력 (km/s)~Speed in the crust (km/s) | 흔드는 방향~Motion | 지나는 곳~Travels through
- P파~P wave | 6 | 앞뒤 (종파)~back and forth (longitudinal) | 고체, 액체~solid, liquid
- S파~S wave | 3.5 | 옆 (횡파)~sideways (transverse) | 고체만~solid only
- 표면파~surface waves | 2~4.5 | 땅거죽을 굴림~rolls the surface | 땅거죽~surface
# 실제로 일어난 큰 지진 // Real large earthquakes
| 해~Year | 곳~Place | 규모~Magnitude
- 1700 | 캐스케이드 (캐나다 서해안)~Cascadia (Canada's west coast) | 약 9.0~about 9.0
- 1949 | 하이다과이 (퀸샬럿섬), 캐나다~Haida Gwaii, Canada | 8.1 (8.0)
- 1960 | 칠레, 가장 큰 기록~Chile, largest recorded | 9.5
- 2004 | 수마트라, 인도네시아~Sumatra, Indonesia | 9.1
- 2010 | 아이티~Haiti | 7.0
- 2011 | 도호쿠, 일본~Tohoku, Japan | 9.1 (9.0)
- 2023 | 튀르키예~Türkiye | 7.8

@volcano | 🌋 | 마그마의 종류와 화산 // Magma types and volcanoes
= ses4u-f:4
| 마그마~Magma | SiO₂ (%) | 온도 (°C)~Temperature (°C) | 끈적임~Viscosity | 터지는 모습~Eruption | 화산의 예~Example
- 현무암질~basaltic | 45~52 | 1000~1200 | 작음~low | 조용히 흐름~gentle flows | 순상 화산, 마우나로아~shield, Mauna Loa
- 안산암질~andesitic | 52~63 | 800~1000 | 중간~medium | 때때로 폭발~sometimes explosive | 성층 화산, 후지산~composite, Mount Fuji
- 유문암질~rhyolitic | 68 이상~over 68 | 650~800 | 큼~high | 크게 폭발~very explosive | 칼데라, 옐로스톤~caldera, Yellowstone
# 화산 폭발 지수 (VEI) // Volcanic Explosivity Index (VEI)
| VEI | 뿜은 양~Volume erupted | 예~Example
- 3 | 0.01 km³ 이상~over 0.01 km³ | 네바도델루이스 1985~Nevado del Ruiz 1985
- 4 | 0.1 km³ 이상~over 0.1 km³ | 에이야퍄들라이외퀴들 2010~Eyjafjallajökull 2010
- 5 | 1 km³ 이상~over 1 km³ | 세인트헬렌스 1980~Mount St. Helens 1980
- 6 | 10 km³ 이상~over 10 km³ | 피나투보 1991~Pinatubo 1991
- 7 | 100 km³ 이상~over 100 km³ | 탐보라 1815~Tambora 1815

@atmos | 🌫️ | 대기의 층 // Layers of the atmosphere
= snc2d-d:1,2 sch3u-f:4 ses4u-d:4
| 층~Layer | 높이 (km)~Height (km) | 올라갈수록 온도는~Temperature going up | 여기서 생기는 일~What happens here
- 대류권~troposphere | 0~12 | 내려감 (15 → −57 °C)~falls (15 → −57 °C) | 날씨, 구름~weather, clouds
- 성층권~stratosphere | 12~50 | 올라감 (−57 → 0 °C쯤)~rises (−57 → about 0 °C) | 오존층 (15~35 km)~ozone layer (15 to 35 km)
- 중간권~mesosphere | 50~85 | 내려감 (약 −90 °C까지)~falls (to about −90 °C) | 별똥별이 탐~meteors burn up
- 열권~thermosphere | 85~600 | 올라감 (1000 °C 넘게)~rises (over 1000 °C) | 오로라, 우주 정거장~aurora, space station
- 외기권~exosphere | 600 이상~over 600 | — | 인공위성~satellites

@climate | 🌡️ | CO₂와 지구 기온의 실제 기록 // Real records of CO₂ and temperature
= snc2d-d:2,3,4 snc1w-b:4 g7-e:4 ses4u-d:4 sch3u-f:4
> 기온은 1850~1900년 평균과 견준 값이에요. 산업화 전의 CO₂는 약 280 ppm이었어요. // Temperature is compared with the 1850 to 1900 average. CO₂ before industry was about 280 ppm.
| 해~Year | CO₂ (ppm) | 기온의 변화 (°C, 약)~Temperature change (°C, about)
- 1960 | 317 | 0.3
- 1970 | 326 | 0.3
- 1980 | 339 | 0.6
- 1990 | 354 | 0.8
- 2000 | 370 | 0.7
- 2010 | 390 | 1.0
- 2020 | 414 | 1.3
- 2024 | 425 | 1.55
* plot 해~year | CO₂ (ppm) | 1955,2030 | 300,440 | CO₂:1960,317 1970,326 1980,339 1990,354 2000,370 2010,390 2020,414 2024,425
! CO₂는 하와이 마우나로아 관측소, 기온은 세계 기상 기구와 여러 기관의 평균이에요. // CO₂ is from the Mauna Loa Observatory in Hawaii. Temperature is from the World Meteorological Organization and other agencies.
# 온실가스 견주기 // Comparing greenhouse gases
| 기체~Gas | 100년 동안 데우는 힘 (CO₂=1)~Warming over 100 years (CO₂=1) | 머무는 시간~Time in air | 나오는 곳~Main sources
- CO₂ | 1 | 수백 년 이상~hundreds of years or more | 화석 연료, 숲 파괴~fossil fuels, clearing forests
- 메테인 CH₄~methane CH₄ | 약 28~about 28 | 약 12년~about 12 years | 소, 쓰레기장, 가스 누출~cattle, landfills, gas leaks
- 아산화 질소 N₂O~nitrous oxide N₂O | 약 273~about 273 | 약 110년~about 110 years | 비료~fertilizer
- SF₆ | 약 24 000~about 24 000 | 1000년 이상~over 1000 years | 전기 설비~electrical equipment
- 수증기 H₂O~water vapour H₂O | — (되먹임으로 늘어남)~— (grows by feedback) | 며칠~days | 바다의 증발~evaporation from oceans
# 빛을 되비추는 정도 (알베도) // How much light is reflected (albedo)
| 겉면~Surface | 알베도~Albedo | 겉면~Surface | 알베도~Albedo
- 갓 내린 눈~fresh snow | 0.80~0.90 | 사막 모래~desert sand | 0.40
- 바다 얼음~sea ice | 0.50~0.70 | 풀밭~grass | 0.25
- 두꺼운 구름~thick cloud | 0.60~0.90 | 숲~forest | 0.08~0.18
- 지구 평균~Earth average | 0.30 | 바다~open ocean | 0.06
- 콘크리트~concrete | 0.55 | 아스팔트~asphalt | 0.04~0.12

@water | 💧 | 지구의 물은 어디에 // Where Earth's water is
= g8-e:1,2,3 g7-e:3 snc1w-b:1
| 어디에~Where | 모든 물 중에~Share of all water | 민물 중에~Share of fresh water
- 바다~oceans | 약 97%~about 97% | —
- 모든 민물~all fresh water | 약 3% (2.5%)~about 3% (2.5%) | 100%
- 빙하와 만년설~glaciers and ice caps | 약 1.7%~about 1.7% | 약 69%~about 69%
- 지하수 (민물)~fresh groundwater | 약 0.8%~about 0.8% | 약 30%~about 30%
- 땅 위와 공기 속의 민물~surface and air water | 약 0.03%~about 0.03% | 약 1%~about 1%
! 민물은 대부분 얼음과 땅속에 있어서, 바로 쓸 수 있는 물은 아주 적어요. // Most fresh water is ice or underground, so very little is easy to use.
# 오대호 // The Great Lakes
| 호수~Lake | 넓이 (km²)~Area (km²) | 가장 깊은 곳 (m)~Deepest (m) | 물의 양 (km³)~Volume (km³)
- 슈피리어호~Superior | 82 100 | 406 | 12 100
- 미시간호~Michigan | 57 800 | 282 | 4920
- 휴런호~Huron | 59 600 | 229 | 3540
- 이리호~Erie | 25 700 | 64 | 484
- 온타리오호~Ontario | 18 960 | 244 | 1640

@watertest | 🚰 | 물이 깨끗한지 재는 값 // Water quality numbers
= g8-e:2,4
> 온타리오주 먹는 물 기준과 물고기가 사는 물의 흔한 기준이에요. // Ontario drinking water limits, and common guides for water where fish live.
| 재는 것~Test | 괜찮은 값~Good value | 벗어나면~If not
- pH | 6.5~8.5 | 물고기가 살기 어렵고 관이 녹슮~hard for fish, pipes corrode
- 녹은 산소~dissolved oxygen | 6 mg/L 이상 (찬물 물고기)~over 6 mg/L (cold-water fish) | 5보다 낮으면 물고기가 힘들어함~below 5 stresses fish
- 탁도 (먹는 물)~turbidity (drinking) | 1 NTU 이하~1 NTU or less | 세균이 숨을 수 있음~germs can hide
- 질산염 (질소로)~nitrate (as nitrogen) | 10 mg/L 이하~10 mg/L or less | 아기에게 위험, 조류가 늘어남~danger to babies, algae grow
- 대장균 (먹는 물)~E. coli (drinking) | 100 mL에 0마리~0 per 100 mL | 배탈, 끓여 마시기~illness, boil the water
- 납~lead | 0.010 mg/L 이하~0.010 mg/L or less | 뇌 발달에 해로움~harms the brain

@mineuse | ⛏️ | 자원과 재활용 // Resources and recycling
= ses4u-e:4,5 g8-d:1
| 광석~Ore | 얻는 것~Gives | 쓰임~Used for | 캐나다의 산지~Canadian source
- 적철석, 자철석~hematite, magnetite | 철~iron | 강철~steel | 래브라도, 퀘벡~Labrador, Quebec
- 펜틀란다이트~pentlandite | 니켈~nickel | 스테인리스, 전지~stainless steel, batteries | 서드베리, 온타리오~Sudbury, Ontario
- 황동석~chalcopyrite | 구리~copper | 전선~wires | 브리티시컬럼비아, 온타리오~British Columbia, Ontario
- 섬아연석~sphalerite | 아연~zinc | 도금~galvanizing | 뉴브런즈윅, 온타리오~New Brunswick, Ontario
- 우라니나이트~uraninite | 우라늄~uranium | 원자력~nuclear power | 서스캐처원~Saskatchewan
- 칼리암염~sylvite | 칼륨~potassium | 비료~fertilizer | 서스캐처원~Saskatchewan
- 킴벌라이트~kimberlite | 다이아몬드~diamond | 보석, 공구~jewels, tools | 노스웨스트준주~Northwest Territories
# 새로 만들지 않고 재활용하면 아끼는 에너지 // Energy saved by recycling
| 재료~Material | 아끼는 에너지 (약)~Energy saved (about)
- 알루미늄~aluminum | 95%
- 구리~copper | 85%
- 강철~steel | 60~74%
- 종이~paper | 40~60%
- 유리~glass | 30%
`);
