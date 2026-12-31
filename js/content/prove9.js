/* 개념 더 깊이와 수식 완전 풀이: SNC1W. 쓰는 형식은 js/prove.js 첫머리 */
(globalThis.PROVE = globalThis.PROVE || []).push(String.raw`
@snc1w-b
#1
? 흙은 어느 권역인가요? :: 네 권역이 만나는 곳이에요. 부서진 바위(암석권) 사이에 물(수권)과 공기(대기권)가 있고, 벌레와 세균과 뿌리(생물권)가 살아요. 권역은 상자가 아니라 서로 겹친 동그라미예요. // Which sphere is soil? :: It is where all four meet: crumbled rock (lithosphere) with water (hydrosphere), air (atmosphere) and worms, bacteria and roots (biosphere). Spheres overlap; they are not separate boxes.
? 화산 폭발을 네 권역으로 설명해 보면? :: 땅에서 용암이 나오고(암석권), 재가 하늘을 덮고(대기권), 재가 강을 막고(수권), 식물이 묻혀 동물의 먹이가 줄어요(생물권). 문제에서 '영향을 설명하라'고 하면 이 네 칸을 채우면 돼요. // How would I explain an eruption with four spheres? :: Lava comes out (lithosphere), ash fills the sky (atmosphere), ash chokes rivers (hydrosphere), and plants are buried so animals lose food (biosphere). When a question says "explain the effects", fill in these four boxes.
? 사람은 자연 바깥에 있나요? :: 우리도 생물권의 일부예요. 우리가 내뿜는 CO₂와 버린 물이 다른 권역을 바꾸고, 바뀐 날씨와 물이 다시 우리에게 와요. // Are people outside nature? :: We are part of the biosphere. The CO₂ and wastewater we release change the other spheres, and the changed weather and water come back to us.
#2
? 나무의 무게는 어디서 왔나요? :: 흙이 아니라 대부분 공기의 CO₂와 물이에요. 370년쯤 전 판 헬몬트가 화분에 버드나무를 5년 길렀더니 나무는 약 74 kg 늘었는데 흙은 60 g쯤만 줄었어요. 나무의 몸은 굳은 공기인 셈이에요. // Where does a tree's mass come from? :: Not soil, but mostly CO₂ from air and water. About 370 years ago van Helmont reported that in 5 years his willow gained about 74 kg while the soil lost only about 60 g. A tree is largely solidified air.
? 광합성과 호흡이 반대라면 식물은 왜 둘 다 하나요? :: 광합성은 돈을 벌어 저금하는 일, 호흡은 저금을 찾아 쓰는 일이에요. 식물도 자라고 뿌리를 뻗으려면 에너지를 꺼내 써야 하고, 뿌리처럼 빛이 닿지 않는 곳은 호흡만 해요. // If they are opposites, why do plants do both? :: Photosynthesis is earning and saving; respiration is withdrawing and spending. Plants need energy to grow too, and roots in the dark can only respire.
= 6CO₂ + 6H₂O + 빛 → C₆H₁₂O₆ + 6O₂ // 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂ :: 광합성 식의 6은 어디서 왔나 // Where the 6s come from
" 원자는 새로 생기거나 없어지지 않으니, 왼쪽과 오른쪽의 원자 수를 똑같이 맞추면 돼요. // Atoms are never made or lost, so make the count equal on both sides.
% C₆H₁₂O₆ = C 6, H 12, O 6 :: 먼저 만들 것의 원자를 세요. 아래 작은 숫자가 개수예요. // First count what we want to build. The small numbers are counts.
% C: 6CO₂ :: 탄소는 CO₂에서만 와요. 한 개에 C가 하나씩이니 6개가 필요해요. // Carbon comes only from CO₂, one each, so we need 6.
% H: 6H₂O :: 수소는 물에서만 와요. 한 개에 H가 둘이니 12 ÷ 2 = 6개예요. // Hydrogen comes only from water, two each: 12 ÷ 2 = 6.
% O (왼쪽) = 6 × 2 + 6 × 1 = 18 // O (left) = 6 × 2 + 6 × 1 = 18 :: CO₂에는 O가 둘, H₂O에는 하나씩 있어요. // CO₂ has two O, H₂O one.
% 18 − 6 = 12 → 6O₂ :: 포도당이 6개를 가져가고 12개가 남아요. O₂는 두 개씩 짝이라 12 ÷ 2 = 6개예요. // Glucose takes 6, leaving 12. O₂ comes in pairs: 12 ÷ 2 = 6.
> 확인: C 6 = 6, H 12 = 12, O 18 = 6 + 12예요. 거꾸로 쓰면 세포 호흡의 식이에요. // Check: C 6 = 6, H 12 = 12, O 18 = 6 + 12. Read backward it is cellular respiration.
! 앞의 큰 6은 '여섯 개', 아래의 작은 6은 '한 개 안에 여섯 원자'예요. // The big 6 in front means six molecules; the small 6 means six atoms within one.
, C  H  O :: 탄소 원자의 수, 수소 원자의 수, 산소 원자의 수 // number of carbon atoms, number of hydrogen atoms, number of oxygen atoms
#3
? 왜 사자는 토끼보다 훨씬 적나요? :: 단계를 오를 때마다 에너지가 약 10분의 1이 되기 때문이에요. 풀 1000 kg이 받치는 초식 동물은 100 kg, 육식 동물은 10 kg쯤이에요. 위로 갈수록 자리가 좁은 피라미드예요. // Why are there far fewer lions than rabbits? :: Each step keeps about a tenth of the energy. Roughly, 1000 kg of grass supports 100 kg of plant eaters and 10 kg of meat eaters. It is a pyramid with little room at the top.
? 에너지는 왜 돌지 않고 물질은 도나요? :: 에너지는 끝내 열이 되어 우주로 빠져나가서 다시 모아 쓸 수 없어요. 그래서 해가 날마다 새로 보내 줘야 해요. 원자는 지구를 떠나지 않으니 모습만 바꾸며 돌아요. // Why does matter cycle but not energy? :: Energy ends up as heat and leaves to space, so the Sun must keep supplying it. Atoms stay on Earth and keep changing partners.
= 다음 단계 에너지 = 지금 에너지 × 0.1 // energy at next level = energy now × 0.1 :: 10% 규칙 // The 10% rule
" 한 칸 오를 때마다 10으로 한 번 나눠요. // Divide by 10 for each step up.
% 10% = {10|100} = 0.1 :: 퍼센트는 '100 가운데 몇'이에요. // Percent means "out of 100".
% 풀 → 메뚜기: 10 000 × 0.1 = 1000 kJ // grass → grasshopper: 10 000 × 0.1 = 1000 kJ :: 첫째 걸음이에요. // First step.
% 메뚜기 → 개구리: 1000 × 0.1 = 100 kJ // grasshopper → frog: 1000 × 0.1 = 100 kJ :: 남은 것에 다시 0.1을 곱해요. 처음 값에 곱하지 않아요. // Multiply what is left by 0.1, not the original.
% 개구리 → 뱀: 100 × 0.1 = 10 kJ // frog → snake: 100 × 0.1 = 10 kJ :: 세 걸음이면 0.1을 세 번 곱해 1000분의 1이에요. // Three steps multiply by 0.1 three times: one thousandth.
> 거꾸로 뱀에게 10 kJ을 주려면 풀이 10 × 10 × 10 × 10 = 10 000 kJ 있어야 해요. // Backward: giving the snake 10 kJ takes 10 × 10 × 10 × 10 = 10 000 kJ of grass.
! 10%는 평균이에요. 실제로는 5~20%쯤으로 달라요. // 10% is an average; real values run about 5 to 20%.
#4
? 온실 기체는 정말 담요처럼 일하나요? :: 비슷하지만 똑같지는 않아요. 햇빛은 들여보내고, 땅이 내는 적외선은 삼켰다가 사방으로 다시 내보내요. 그 일부가 땅으로 돌아와 더 따뜻해져요. // Do greenhouse gases really act like a blanket? :: Similar, not identical. They let sunlight in, absorb infrared from the ground and re-emit it in all directions. Some returns to the ground and warms it.
? 오존층 구멍 때문에 더워지는 건가요? :: 아니에요. 가장 흔한 오해예요. 오존층은 자외선을 막는 층이고, 지구 온난화는 CO₂ 같은 기체가 적외선을 붙들어 생겨요. 서로 다른 문제예요. // Is warming caused by the ozone hole? :: No, a very common mix-up. The ozone layer blocks ultraviolet; warming comes from gases such as CO₂ trapping infrared. They are separate problems.
? 북극은 왜 더 빨리 더워지나요? :: 흰 얼음은 햇빛을 되돌려 보내지만, 녹으면 어두운 바다가 드러나 햇빛을 삼켜요. 그러면 더 녹아요. 스스로 커지는 고리예요. 흰 옷과 검은 옷을 입고 햇볕에 서 보면 차이를 느낄 수 있어요. // Why does the Arctic warm faster? :: White ice reflects sunlight; when it melts, dark sea absorbs it and melts more. The loop feeds itself, like the difference between white and black shirts in the sun.

@snc1w-c
#1
? 금박 실험은 왜 그렇게 놀라웠나요? :: 톰슨의 생각대로 +전하가 고루 퍼져 있다면 알파 입자는 모두 거의 곧게 지나야 해요. 그런데 8000개에 하나쯤이 뒤로 튕겼어요. 러더퍼드는 '휴지에 대포를 쏘았는데 튕겨 나온 것 같다'고 했어요. 아주 작고 무거운 +덩어리가 있다는 뜻이에요. // Why was the gold foil result a shock? :: If positive charge were spread out as Thomson thought, all alpha particles would go nearly straight. But about 1 in 8000 bounced back. Rutherford compared it to a cannon shell bouncing off tissue paper. There must be a tiny, heavy, positive lump.
? 핵은 얼마나 작은가요? :: 원자를 큰 경기장만큼 키우면 핵은 가운데 놓인 콩알만 해요. 그런데 원자의 질량 99.9%가 그 콩알에 있어요. // How small is the nucleus? :: If an atom were a stadium, the nucleus would be a pea at the centre, yet the pea would hold 99.9% of the mass.
? 원자가 거의 빈 공간이면 왜 책상을 통과하지 못하나요? :: 손의 원자와 책상의 원자 겉에는 모두 전자가 있어요. 전자끼리는 −라서 가까워지면 세게 밀어내요. 만진다는 느낌이 바로 그 밀침이에요. // If atoms are mostly empty, why can't my hand pass through a desk? :: Both surfaces are covered with electrons, which are all negative and repel strongly when close. That push is what touch feels like.
#2
? 주기율표의 35.5 같은 소수는 왜 나오나요? :: 중성자 수가 다른 원자들이 섞여 있어 낸 평균이에요. 염소는 35가 약 75%, 37이 약 25%라 0.75 × 35 + 0.25 × 37 = 35.5예요. 질량수가 필요하면 가까운 정수로 반올림해요. // Why does the table show decimals such as 35.5? :: It is an average over atoms with different neutron counts. Chlorine is about 75% mass 35 and 25% mass 37: 0.75 × 35 + 0.25 × 37 = 35.5. Round to get the most typical mass number.
= 중성자 수 = 질량수 − 원자번호 // neutrons = mass number − atomic number :: 중성자의 수 // Counting neutrons
" 핵 속 입자의 전체 수에서 양성자를 빼면 중성자가 남아요. // Take the protons from the total in the nucleus and neutrons are left.
% 원자번호 = 양성자 수 // atomic number = number of protons :: 원소의 이름표예요. 양성자가 11개면 언제나 나트륨이에요. // The element's ID: 11 protons is always sodium.
% 질량수 = 양성자 수 + 중성자 수 // mass number = protons + neutrons :: 전자는 양성자의 약 1840분의 1로 가벼워 세지 않아요. // Electrons weigh about 1/1840 of a proton, so they are not counted.
% 질량수 − 양성자 수 = 중성자 수 // mass number − protons = neutrons :: 양쪽에서 양성자 수를 빼요. 상자에 사과와 배가 23개인데 사과가 11개면 배는 12개인 것과 같아요. // Subtract protons from both sides: 23 fruits, 11 apples, so 12 pears.
> 나트륨-23: 23 − 11 = 중성자 12개예요. // Sodium-23: 23 − 11 = 12 neutrons.
= 전자 수 = 양성자 수 − 전하 // electrons = protons − charge :: 이온의 전자 세기 // Electrons in an ion
" 전하는 +와 −를 합친 값이에요. // Charge is the pluses and minuses added up.
% 전하 = 양성자 수 − 전자 수 // charge = protons − electrons :: 양성자는 +1, 전자는 −1이에요. // Each proton is +1, each electron −1.
% 전자 수 = 양성자 수 − 전하 // electrons = protons − charge :: 전자 수와 전하의 자리를 바꿔요. // Swap electrons and charge.
> Mg²⁺: 12 − 2 = 10개, O²⁻: 8 − (−2) = 10개예요. 음수를 빼면 더하기가 돼요. // Mg²⁺: 12 − 2 = 10. O²⁻: 8 − (−2) = 10. Subtracting a negative adds.
! +이온은 '무언가를 얻은' 것이 아니라 전자를 잃은 거예요. // A positive ion has not gained something; it has lost electrons.
#3
? 전자는 정말 행성처럼 도나요? :: 아니에요. 보어 그림은 전자의 '에너지 층'을 보여 주는 지도예요. 실제 전자는 구름처럼 퍼져 있어요. 그래도 1~20번 원소의 성질과 결합을 맞히는 데는 이 간단한 지도로 충분해요. // Do electrons really orbit like planets? :: No. The Bohr picture is a map of energy levels; real electrons are spread like clouds. For elements 1 to 20 the simple map predicts bonding well enough.
? 불꽃놀이 색은 전자와 무슨 상관이 있나요? :: 열을 받은 전자가 위층으로 뛰었다가 내려오며 층의 차이만큼 빛을 내요. 층의 간격이 원소마다 달라 색도 달라요. 나트륨은 노랑, 구리는 청록이에요. // What do electrons have to do with fireworks? :: Heated electrons jump up a level and give out light when they fall. Level gaps differ by element, so colours do too: sodium yellow, copper blue-green.
= 전자 수 = 2 + 8 + 8 + 2 // electrons = 2 + 8 + 8 + 2 :: 칼슘(20)의 전자 배치 // Arranging calcium's 20 electrons
" 극장의 앞줄부터 자리를 채우듯, 안쪽 껍질부터 채우고 남은 것을 다음으로 넘겨요. // Like filling a theatre from the front row, fill inner shells first and pass on the rest.
% 20 − 2 = 18 :: 첫째 껍질에는 2개만 들어가요. 핵에 가까워 자리가 좁아요. // The first shell holds only 2; it is small.
% 18 − 8 = 10 :: 둘째 껍질에 8개를 넣어요. // Put 8 in the second.
% 10 − 8 = 2 :: 셋째에도 8개를 넣어요(20번까지의 규칙). // Put 8 in the third (the rule up to element 20).
% 2 → 원자가 전자 2개, 2족 // 2 → 2 valence electrons, group 2 :: 넷째에 2개가 남아요. 맨 바깥 전자 수가 족을, 껍질 수 4가 주기를 알려 줘요. // Two are left for the fourth. The outer count gives the group; 4 shells give the period.
> 염소(17): 17 − 2 − 8 = 7이라 2, 8, 7이에요. 원자가 전자 7개, 3주기예요. // Chlorine (17): 17 − 2 − 8 = 7, so 2, 8, 7: 7 valence electrons, period 3.
#4
? 나트륨은 물에서 터지는데 왜 소금은 안전한가요? :: 나트륨 원자는 바깥 전자 하나를 급히 내놓으려고 해요. 소금 속 나트륨은 이미 그 전자를 염소에 준 이온이라 더 할 일이 없어요. 원소와 화합물은 성질이 아예 달라요. // Sodium explodes in water, so why is salt safe? :: A sodium atom is eager to give away its outer electron. In salt it has already given it to chlorine and is settled. Compounds behave nothing like their elements.
? 왜 아래로 갈수록 알칼리 금속은 세지고 할로젠은 약해지나요? :: 아래로 갈수록 바깥 껍질이 핵에서 멀어 전자를 붙드는 힘이 약해요. 알칼리 금속은 '내놓기'가 일이라 쉬워지고, 할로젠은 '빼앗기'가 일이라 어려워져요. 같은 까닭, 반대 결과예요. // Going down, why do alkali metals get more reactive but halogens less? :: Outer shells get farther from the nucleus, so electrons are held weakly. Alkali metals need to give, which gets easier; halogens need to grab, which gets harder. Same cause, opposite result.
? 준금속은 왜 쓸모가 있나요? :: 전기가 '조금' 통하기 때문이에요. 온도나 섞은 물질로 통하는 정도를 조절할 수 있어 켜고 끄는 스위치가 돼요. 규소로 만든 반도체가 휴대폰 안에 수십억 개 있어요. // Why are metalloids useful? :: They conduct a little, and we can tune how much with temperature or added atoms, making switches. A phone holds billions made of silicon.
#5
? 끓는 것은 물리 변화인가요, 화학 변화인가요? :: 물리 변화예요. 김도 얼음도 모두 H₂O이고 식히면 돌아와요. 거품의 정체도 공기가 아니라 수증기예요. 전기로 물을 나누면 수소와 산소라는 새 물질이 생기니 화학 변화예요. // Is boiling physical or chemical? :: Physical. Steam and ice are both H₂O, and the bubbles are water vapour, not air. Splitting water with electricity makes new substances, hydrogen and oxygen: a chemical change.
? 동위 원소는 왜 화학 성질이 거의 같나요? :: 화학은 바깥 전자가 하는 일인데, 중성자는 전하가 없어 전자에 영향을 주지 않아요. 무게만 달라요. 그래서 의사는 방사성 아이오딘으로 갑상샘을 볼 수 있어요. 몸이 보통 아이오딘과 구별하지 못하거든요. // Why do isotopes react alike? :: Chemistry is done by outer electrons, and neutrons have no charge to affect them. Only mass differs. That is why doctors can image the thyroid with radioactive iodine: the body cannot tell it apart.
= 밀도 = {질량|부피} // density = {mass|volume} :: 밀도로 물질 알아내기 // Identifying a substance by density
" 1 cm³짜리 조각 하나의 질량이에요. 크기와 상관없이 물질마다 정해져 있어요. // The mass of a single 1 cm³ piece. It is fixed for a substance whatever the size.
% 알루미늄 10 cm³ = 27 g, 20 cm³ = 54 g // aluminum: 10 cm³ = 27 g, 20 cm³ = 54 g :: 부피가 2배면 질량도 2배예요. // Twice the volume, twice the mass.
% {27|10} = {54|20} = 2.7 g/cm³ :: 그래서 나누면 늘 같은 값이 나와요. 이 값이 밀도예요. // So dividing always gives the same value: the density.
% 질량 = 밀도 × 부피 // mass = density × volume :: 양쪽에 부피를 곱해요. // Multiply both sides by volume.
% 부피 = {질량|밀도} // volume = {mass|density} :: 다시 밀도로 나눠요. // Then divide by density.
> 반지 38.6 g을 물에 넣으니 2.0 cm³ 올라갔다면 38.6 ÷ 2.0 = 19.3 g/cm³로 순금과 같아요. // A 38.6 g ring raises water by 2.0 cm³: 38.6 ÷ 2.0 = 19.3 g/cm³, the same as pure gold.
. g ÷ cm³ = g/cm³. 단위를 읽으면 무엇을 무엇으로 나눌지 알 수 있어요. // g ÷ cm³ = g/cm³. The unit tells you what to divide by what.

@snc1w-d
#1
? 겨울에 왜 더 자주 찌릿한가요? :: 공기 속 물방울이 전하를 조금씩 데려가는데 겨울 공기는 말라서 전하가 몸에 쌓여요. 문손잡이에 가까워지면 쌓인 전자가 한꺼번에 뛰어요. 작은 번개예요. // Why more shocks in winter? :: Moist air carries charge away, but dry winter air lets it build up. Near a doorknob the electrons jump at once: a tiny lightning bolt.
? 접촉으로 대전하는 것과 유도로 대전하는 것은 무엇이 다른가요? :: 접촉은 전자를 나눠 받아 '같은' 전하가 돼요. 유도는 대전체를 가까이만 대고, 밀려난 전자를 접지로 내보낸 다음 끊어서 '반대' 전하가 돼요. // How does charging by contact differ from induction? :: Contact shares electrons, giving the same charge. In induction the charged object only comes near; pushed electrons leave through a ground, then it is cut, leaving the opposite charge.
? 자동차 안은 번개에 왜 안전한가요? :: 고무 바퀴 때문이 아니에요. 전하가 금속 차체의 겉으로 흘러 땅으로 가고, 안쪽으로는 들어오지 않기 때문이에요. // Why is a car safe in lightning? :: Not because of the rubber tires. The charge flows over the outside of the metal body to the ground and does not enter.
#2
? 전자는 아주 느리다는데 전등은 왜 바로 켜지나요? :: 전선은 이미 전자로 가득 찬 물 호스와 같아요. 한쪽에서 밀면 반대쪽에서 바로 나와요. 전자 하나는 1초에 1 mm도 못 가지만, '민다'는 신호는 거의 빛처럼 빨라요. // Electrons drift slowly, so why does a lamp light at once? :: A wire is like a hose already full of water: push one end and it comes out the other. A single electron drifts under 1 mm per second, but the push travels at nearly light speed.
? 전류는 전구에서 써서 없어지나요? :: 아니에요. 들어간 만큼 나와요. 물레방아를 돌린 물이 줄지 않는 것과 같아요. 써서 줄어드는 것은 전하가 나르는 에너지예요. // Is current used up in a bulb? :: No. As much leaves as enters, like water turning a mill. What gets spent is the energy the charges carry.
= V = I × R :: 옴의 법칙 // Ohm's law
" 전류 1 A를 흘리는 데 필요한 볼트 수가 저항이에요. 전류가 I배면 볼트도 I배예요. // Resistance is the volts needed per ampere. For I amperes you need I times as many.
~pf ohm
% 1.5 V → 0.10 A, 3.0 V → 0.20 A, 4.5 V → 0.30 A :: 건전지를 하나씩 더하며 재요. // Measure while adding cells.
% {1.5|0.10} = {3.0|0.20} = {4.5|0.30} = 15 :: 전압 ÷ 전류가 늘 15예요. 이 물건이 전기를 막는 정도예요. // Voltage ÷ current is always 15: how strongly this object resists.
% R = {V|I} :: 이 값에 저항이라는 이름과 Ω(옴)이라는 단위를 붙여요. // Name it resistance, with unit Ω (ohm).
% V = IR :: 양쪽에 I를 곱해요. // Multiply both sides by I.
% I = {V|R} :: 양쪽을 R로 나누면 전류를 구하는 모양이에요. // Divide by R to get current.
> 12 V 전지에 4.0 Ω: 12 ÷ 4.0 = 3.0 A예요. // 12 V across 4.0 Ω: 12 ÷ 4.0 = 3.0 A.
* 저항이 2배면 전류는 절반, 전압이 2배면 전류도 2배예요. // Double the resistance, half the current; double the voltage, double the current.
! 전구의 필라멘트는 뜨거워지면 저항이 커져서 직선이 휘어요. 온도가 그대로일 때 꼭 맞는 법칙이에요. // A filament's resistance rises when hot, bending the line. The law holds at constant temperature.
, V  I  R  Ω  A :: 전압(볼트), 전류, 저항, 저항의 단위 옴, 전류의 단위 암페어 // voltage (volts), current, resistance, ohm, ampere
#3
? 병렬에서는 저항을 더했는데 왜 전체가 작아지나요? :: 마트 계산대를 하나 더 여는 것과 같아요. 새 계산대도 시간이 걸리지만 줄은 더 빨리 빠져요. 저항이 아니라 '길'을 더한 거예요. // Why does adding a resistor in parallel lower the total? :: It is like opening another checkout. The new one takes time too, but the line moves faster. You added a path.
= 직렬: R = R₁ + R₂ // series: R = R₁ + R₂ :: 직렬의 전체 저항 // Total resistance in series
" 길이 하나라 전류는 같고, 전압을 나눠 써요. // One path: same current, shared voltage.
% I = I₁ = I₂ :: 갈림길이 없으니 어디서나 전류가 같아요. // With no branches the current is the same everywhere.
% V = V₁ + V₂ :: 전지가 준 에너지를 두 저항이 차례로 나눠 써요. // The two resistors take turns spending the cell's energy.
% IR = IR₁ + IR₂ :: 저마다 V = IR을 넣어요. // Put V = IR into each.
% R = R₁ + R₂ :: 모두 I로 나눠요. // Divide everything by I.
> 4.0 Ω과 8.0 Ω에 12 V: R = 12 Ω, I = 1.0 A, 전압은 4.0 V와 8.0 V로 더하면 12 V예요. // 4.0 Ω and 8.0 Ω on 12 V: R = 12 Ω, I = 1.0 A, voltages 4.0 V and 8.0 V, adding to 12 V.
= 병렬: {1|R} = {1|R₁} + {1|R₂} // parallel: {1|R} = {1|R₁} + {1|R₂} :: 병렬의 전체 저항 // Total resistance in parallel
" 길이 여럿이라 전압은 같고, 전류가 갈라져요. // Several paths: same voltage, split current.
% V = V₁ = V₂ :: 두 저항의 양 끝이 모두 전지의 양 끝에 바로 이어져 있어요. // Each resistor connects straight to both ends of the cell.
% I = I₁ + I₂ :: 갈라졌다가 다시 만나니 더하면 전체예요. // The current splits and rejoins, so add the parts.
% {V|R} = {V|R₁} + {V|R₂} :: 저마다 I = V/R을 넣어요. // Put I = V/R into each.
% {1|R} = {1|R₁} + {1|R₂} :: 모두 V로 나눠요. // Divide everything by V.
% R = {R₁R₂|R₁ + R₂} :: 두 개일 때는 분모를 맞춰 더한 다음 뒤집으면 '곱 ÷ 합'이에요. // For two, use a common denominator and flip: product over sum.
> 6.0 Ω과 3.0 Ω: 18 ÷ 9.0 = 2.0 Ω이에요. 가장 작은 3.0보다도 작아야 맞아요. // 6.0 Ω and 3.0 Ω: 18 ÷ 9.0 = 2.0 Ω. It must be less than the smallest, 3.0.
! 1/R까지만 구하고 멈추기 쉬워요. 1/6 + 1/3 = 1/2이면 답은 ½이 아니라 뒤집은 2예요. // Do not stop at 1/R. If 1/6 + 1/3 = 1/2, the answer is 2, not ½.
, R ; R₁  R₂ ; R₁R₂ ; V  I ; V₁  V₂  I₁  I₂ ; IR :: 전체 저항, 저항 하나하나, 그 곱, 전체 전압과 전류, 저항마다의 전압과 전류, 전류 × 저항 // total resistance, each resistance, their product, total voltage and current, those of each resistor, current × resistance
#4
? kW와 kWh는 어떻게 다른가요? :: kW는 자동차의 속력, kWh는 달린 거리와 같아요. 빠르게(kW) 오래(시간) 달리면 멀리(kWh) 가요. 요금은 달린 거리로 매겨요. // How do kW and kWh differ? :: kW is like speed and kWh like distance. Going fast (kW) for a long time covers more distance (kWh), and you pay for the distance.
= E = P × t :: 쓴 전기 에너지 // Electrical energy used
" 1시간에 쓰는 양 × 켜 둔 시간이에요. 시급 × 일한 시간 = 받은 돈과 같아요. // Amount per hour × hours, like hourly wage × hours = pay.
% P = {E|t} :: 전력의 뜻이에요. 시간마다 쓰는 에너지예요. // The meaning of power: energy per unit time.
% P × t = E :: 양쪽에 t를 곱해요. // Multiply both sides by t.
% 요금 = E × 단가 = P × t × 단가 // cost = E × rate = P × t × rate :: 1 kWh의 값을 곱하면 돈이에요. // Multiply by the price of 1 kWh.
% 1 kWh = 1000 J/s × 3600 s = 3 600 000 J :: 1 W는 1초에 1 J이고, 1시간은 3600초예요. // 1 W is 1 J per second, and an hour has 3600 s.
> 1500 W 히터를 하루 4시간씩 30일: 1.5 × 120 = 180 kWh. 1 kWh에 $0.12면 $21.60이에요. // A 1500 W heater, 4 h a day for 30 days: 1.5 × 120 = 180 kWh. At $0.12 per kWh: $21.60.
! W는 1000으로 나눠 kW로, 분은 60으로 나눠 시간으로 바꾼 다음 곱해요. // Divide W by 1000 for kW and minutes by 60 for hours before multiplying.
, E  P  t :: 에너지(kWh), 전력(kW), 시간(h) // energy (kWh), power (kW), time (h)
#5
? 전기 난로는 효율이 100%에 가까운데 왜 가장 좋은 난방이 아닌가요? :: 전기를 모두 열로 바꾸니 100%예요. 그런데 열펌프는 전기로 열을 '만들지 않고' 바깥의 열을 '옮겨서' 쓴 전기의 3배쯤 되는 열을 들여와요. 에너지를 만든 것이 아니라 옮긴 것이라 법칙을 어기지 않아요. // An electric heater is nearly 100% efficient, so why isn't it the best? :: It turns all electricity to heat. A heat pump moves heat from outside instead of making it, delivering about 3 times the electricity used. It moves energy rather than creating it, so no law is broken.
= 효율 = {쓸모 있는 에너지|넣은 에너지} × 100% // efficiency = {useful energy|energy put in} × 100% :: 에너지 효율 // Energy efficiency
" 100을 넣으면 몇이 원하는 일에 쓰이는지예요. 시험의 백분율 점수와 똑같은 셈이에요. // Out of 100 put in, how much does the job? It is computed just like a test percentage.
% 넣은 에너지 = 쓸모 있는 것 + 낭비된 것 // energy in = useful + wasted :: 에너지는 사라지지 않아요. // Energy never disappears.
% {쓸모 있는 것|넣은 것} ≤ 1 // {useful|input} ≤ 1 :: 일부는 전체보다 클 수 없어요. // A part cannot exceed the whole.
% 효율 = {쓸모 있는 것|넣은 것} × 100% // efficiency = {useful|input} × 100% :: 100을 곱해 퍼센트로 읽어요. // Multiply by 100 to read it as a percent.
% 쓸모 있는 것 = 넣은 것 × {효율|100} // useful = input × {efficiency|100} :: 거꾸로 쓸 때는 퍼센트를 소수로 바꿔 곱해요. // To reverse it, turn the percent into a decimal and multiply.
> LED가 전기 50 J로 빛 20 J을 내면 20 ÷ 50 × 100 = 40%, 나머지 30 J은 열이에요. // An LED turns 50 J into 20 J of light: 20 ÷ 50 × 100 = 40%. The other 30 J is heat.
! 큰 수로 나눠요. 답이 100%를 넘으면 위아래가 바뀐 거예요. // Divide by the larger number. Over 100% means it is upside down.

@snc1w-e
#1
? 교과서의 태양계 그림은 왜 실제와 다른가요? :: 크기와 거리를 함께 맞추면 그릴 수 없기 때문이에요. 태양을 농구공(24 cm)으로 줄이면 지구는 약 26 m 밖의 2 mm짜리 알갱이고, 해왕성은 약 770 m 밖이에요. 우주는 거의 비어 있어요. // Why aren't textbook solar systems to scale? :: Size and distance cannot both fit. With the Sun as a 24 cm basketball, Earth is a 2 mm grain about 26 m away and Neptune is about 770 m away. Space is nearly empty.
? 명왕성은 왜 빠졌나요? :: 행성은 태양을 돌고, 둥글고, 자기 길을 치웠어야 해요. 명왕성의 길에는 비슷한 얼음덩어리가 많아 셋째를 못 채워요. 명왕성이 바뀐 것이 아니라 우리가 이름의 뜻을 분명히 한 거예요. // Why was Pluto dropped? :: A planet orbits the Sun, is round and has cleared its path. Pluto shares its zone with many icy bodies, failing the third. Pluto did not change; we made the definition clear.
= 거리(AU) = {거리(km)|150 000 000} // distance (AU) = {distance (km)|150 000 000} :: AU로 바꾸기 // Converting to AU
" 지구와 태양의 거리를 자 하나로 삼아, 몇 자인지 세는 거예요. // Use the Earth–Sun distance as one ruler and count rulers.
% 1 AU = 150 000 000 km :: 자의 길이예요. // The ruler's length.
% km ÷ (1 AU의 km) = AU // km ÷ (km in 1 AU) = AU :: '몇 번 들어가나'는 나누기예요. 3 m는 1 m가 몇 번인지와 같아요. // "How many times does it fit?" is division.
% AU × 150 000 000 = km :: 거꾸로는 곱해요. // Multiply to go back.
% 시간 = {거리|빛의 속력} = {150 000 000|300 000} = 500초 // time = {distance|speed of light} = {150 000 000|300 000} = 500 s :: 빛이 1 AU를 가는 시간은 8분 20초예요. AU에 8.3분을 곱하면 돼요. // Light takes 8 min 20 s for 1 AU, so multiply AU by 8.3 minutes.
> 목성 7억 8000만 km: 780 ÷ 150 = 5.2 AU, 빛은 5.2 × 8.3 = 43분 걸려요. // Jupiter, 780 million km: 780 ÷ 150 = 5.2 AU; light takes 5.2 × 8.3 = 43 minutes.
#2
? 여름은 태양에 가까워서 더운가요? :: 아니에요. 그렇다면 남반구와 북반구가 함께 여름이어야 해요. 지구는 1월에 태양에 가장 가까운데 캐나다는 겨울이에요. 기운 축 때문에 햇빛이 높이 뜨고 오래 비추는 것이 여름이에요. // Is summer hot because we are closer to the Sun? :: No; then both hemispheres would have summer together. Earth is closest in January, in Canada's winter. Summer comes from the tilt: a higher Sun and longer days.
? 달의 모양은 지구 그림자 때문인가요? :: 아니에요. 그림자가 덮는 것은 월식이고, 드물어요. 달의 모양은 밝은 절반을 어느 쪽에서 보느냐예요. 어두운 방에서 전등을 켜고 공을 든 채 한 바퀴 돌아 보면 초승달부터 보름달까지 다 보여요. // Are phases caused by Earth's shadow? :: No, that is a lunar eclipse, which is rare. Phases depend on how much of the lit half faces us. In a dark room, hold a ball near a lamp and turn around: you will see every phase.
? 왜 달마다 일식과 월식이 없나요? :: 달이 도는 길이 지구의 길에 대해 약 5° 기울어 있어서예요. 대개 달은 태양의 위나 아래로 비켜 가고, 두 길이 만나는 곳에서만 셋이 똑바로 늘어서요. // Why isn't there an eclipse every month? :: The Moon's orbit is tilted about 5° to Earth's. Usually it passes above or below; the three line up only where the paths cross.
#3
? 별은 왜 터지거나 쪼그라들지 않고 버티나요? :: 줄다리기를 하고 있어요. 중력은 안으로, 핵융합이 만든 뜨거운 압력은 밖으로 밀어요. 연료가 떨어지면 줄 한쪽을 놓는 셈이라 별이 바뀌기 시작해요. // Why doesn't a star explode or collapse? :: It is a tug-of-war: gravity pulls in, hot pressure from fusion pushes out. When fuel runs out, one side lets go and the star changes.
? 태양은 앞으로 어떻게 되나요? :: 약 50억 년 뒤 수소가 떨어지면 부풀어 적색 거성이 되고, 겉을 날려 보낸 뒤 지구만 한 백색 왜성으로 식어 가요. 가벼운 편이라 초신성이나 블랙홀은 되지 않아요. // What will happen to the Sun? :: In about 5 billion years it will swell into a red giant, shed its outer layers and fade as an Earth-sized white dwarf. It is too light for a supernova or black hole.
? 우리 몸이 별에서 왔다는 말은 진짜인가요? :: 진짜예요. 처음 우주에는 거의 수소와 헬륨뿐이었어요. 뼈의 칼슘, 피의 철은 별 속이나 별이 터질 때 만들어져 우주에 흩어진 것이에요. // Are we really made of star stuff? :: Yes. The early universe had almost only hydrogen and helium. The calcium in bones and iron in blood were made in stars or their explosions.
#4
? 빅뱅은 어디에서 일어났나요? :: 한 점에서 빈 공간으로 터진 폭발이 아니에요. 공간 자체가 어디서나 함께 늘어났어요. 그래서 '여기'를 포함해 모든 곳이 빅뱅이 있던 곳이에요. // Where did the Big Bang happen? :: It was not an explosion into empty space. Space itself expanded everywhere, so it happened everywhere, including here.
? 우주에 돈을 쓰는 것이 우리에게 무슨 도움이 되나요? :: 날씨 예보, GPS, 산불과 얼음 감시가 모두 위성 덕분이에요. 캐나다의 로봇 팔 기술은 수술 로봇에도 쓰였어요. 비용, 위험, 쓰레기 같은 단점과 함께 저울질해 보는 것이 이 단원의 질문이에요. // How does space spending help us? :: Weather forecasts, GPS, and tracking fires and ice depend on satellites. Canada's robotic arm technology led to surgical robots. Weighing this against cost, risk and debris is the question of this unit.
= 1광년 = 300 000 km/s × 1년 // 1 light-year = 300 000 km/s × 1 year :: 광년의 길이 // How long a light-year is
" 거리 = 속력 × 시간이에요. 빛의 속력으로 1년을 간 거리예요. // Distance = speed × time: one year at the speed of light.
% 1년 = 365 × 24 × 60 × 60초 = 31 536 000초 // 1 year = 365 × 24 × 60 × 60 s = 31 536 000 s :: 속력이 '1초에'이니 시간도 초로 바꿔요. // Speed is per second, so change the year to seconds.
% 300 000 × 31 536 000 = 9 460 800 000 000 km :: 속력 × 시간이에요. // Speed × time.
% ≈ 9.46 × 10^12 km :: 0이 너무 많아서 10의 거듭제곱으로 써요. 소수점을 12칸 옮긴 거예요. // Too many digits, so use a power of ten: the decimal moves 12 places.
> 가장 가까운 별은 4.2광년: 4.2 × 9.46 = 약 40조 km예요. 지금 보는 별빛은 4년 전에 떠났어요. // The nearest star is 4.2 light-years away: 4.2 × 9.46 = about 40 trillion km. The light you see left 4 years ago.
`);
