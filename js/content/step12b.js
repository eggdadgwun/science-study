/* 작은 질문 계단 (12학년 물리·지구와 우주). 형식은 js/steps.js 맨 위에 */
(globalThis.STP = globalThis.STP || []).push(String.raw`
@sph4u-b
#a1
? 비스듬한 힘 T에서 옆으로 향하는 몫은? | T sin θ :: θ는 줄이 처음 방향에서 꺾인 각이에요. 처음 방향의 몫은 T cos θ예요. // For a slanted force T, the sideways part is | T sin θ :: θ is the bend from the original line. Along the line it is T cos θ.
? 줄의 양쪽이 모두 당기면 옆 방향의 힘은 모두? | 2T sin θ :: 이 힘이 내가 미는 힘과 균형을 이뤄요. // Both halves pull, so the total sideways force is | 2T sin θ :: This balances your push.
? 각이 아주 작으면 sin θ는? | 0에 가까워요 :: 작은 수로 나누면 답은 커져요. 그래서 조금 밀어도 줄은 크게 당겨져요. // For a tiny angle, sin θ is | near 0 :: Dividing by a small number gives a big one, so a small push makes a big tension.
#a2
? 기울기 10%는 무슨 뜻일까요? | 옆으로 100 m 가면 10 m 올라요 :: 높이 ÷ 가로 거리 = tan θ이니 tan θ = 0.10이에요. // What does a 10% slope mean? | up 10 m for every 100 m across :: Rise ÷ run = tan θ, so tan θ = 0.10.
? 비탈에서 중력을 나누면? | 나란한 몫 mg sin θ, 수직인 몫 mg cos θ :: 나란한 몫이 끌어내리고, 수직인 몫이 마찰을 만들어요. // On a slope, gravity splits into | mg sin θ along it and mg cos θ into it :: The first pulls down the slope, the second creates friction.
? 언제 미끄러질까요? | mg sin θ가 μmg cos θ보다 클 때 :: 양쪽을 mg cos θ로 나누면 tan θ > μ예요. // When does it slide? | when mg sin θ beats μmg cos θ :: Divide both by mg cos θ: tan θ > μ.
? 가속도를 알면 속력은? | v = √(2ad) :: 멈춰 있다가 거리 d를 간 경우예요. // From the acceleration, speed is | v = √(2ad) :: This is for starting at rest and going distance d.
#a3
? 원을 돌려면 어떤 힘이 필요할까요? | 중심을 향한 힘 mv²/r :: 여기서는 벽이 등을 안쪽으로 밀어요(N). // Moving in a circle needs | a force toward the centre, mv²/r :: Here the wall pushes your back inward (N).
? 아래로 떨어지지 않게 붙드는 힘은? | 벽과의 마찰 μN :: 벽이 세게 밀수록 마찰도 커져요. // What stops you falling? | friction with the wall, μN :: The harder the wall pushes, the more friction.
? 겨우 버틸 때의 식은? | μN = mg :: N에 mv²/r을 넣으면 질량 m이 지워져요. // At the limit | μN = mg :: Put in mv²/r for N and the mass cancels.
? 한 바퀴 걸리는 시간은? | 2πr ÷ v :: 60초를 이 값으로 나누면 1분에 도는 수예요. // The time for one turn is | 2πr ÷ v :: Divide 60 s by it for turns per minute.
#d1
? 줄에 매달린 추가 상자를 당기는 힘은? | 추의 무게 mg :: 움직이지 않으니 줄의 장력이 추의 무게와 같아요. // How hard does the hanging mass pull? | its weight, mg :: Nothing moves, so tension equals that weight.
? 정지 마찰은 늘 같은 크기일까요? | 필요한 만큼만 커져요 :: 최대 μN까지예요. 그래서 답이 하나가 아니라 범위예요. // Is static friction always the same size? | it grows only as needed :: Up to μN. That is why the answer is a range.
? 추가 너무 가벼우면 상자는 어디로 가려 하고 마찰은? | 내려가려 하고, 마찰은 위로 :: 마찰은 움직이려는 쪽의 반대예요. // If the mass is too light, the box tends | down, and friction acts up :: Friction opposes the motion about to happen.
? 너무 무거우면? | 끌려 올라가려 하고, 마찰은 아래로 :: 두 끝에서 식을 하나씩 써요. 추의 무게 = 나란한 중력 ∓ 최대 마찰이에요. // And if too heavy? | up, and friction acts down :: Write one equation for each end: weight = gravity along the slope ∓ maximum friction.
#d2
? 사람이 도는 원의 반지름은 사슬의 길이일까요? | 아니요, 가운데 축까지의 가로 거리 :: 팔의 길이에 사슬의 가로 몫 L sin θ를 더해요. // Is the circle's radius the chain length? | no, it is the horizontal distance to the axis :: Add L sin θ to the arm.
? 위아래로는 움직이나요? | 안 움직여요 :: 그래서 장력의 세로 몫 T cos θ = mg예요. 여기서 T가 나와요. // Is there any up or down motion? | no :: So the vertical part, T cos θ, equals mg. This gives T.
? 가로 방향에는 어떤 힘이 있을까요? | 장력의 가로 몫 T sin θ뿐 :: 이것이 중심으로 당기는 힘이니 mv²/r과 같다고 놓아요. // What force acts horizontally? | just T sin θ :: It points to the centre, so set it equal to mv²/r.
@sph4u-c
#a1
? 줄이 20 m인데 30 m 떨어졌다면 늘어난 길이는? | 10 m :: 떨어진 거리 − 처음 줄 길이예요. // A 20 m cord, and you fall 30 m. It stretched | 10 m :: Distance fallen − natural length.
? 맨 아래에서 잠깐 멈춘 순간의 운동 에너지는? | 0 :: 그래서 잃은 위치 에너지가 모두 줄에 들어 있어요. // At the lowest point, kinetic energy is | 0 :: So all the lost height energy is in the cord.
? 용수철에 저장된 에너지는? | ½kx² :: mgh = ½kx²에서 h는 떨어진 전체, x는 늘어난 길이예요. 둘은 달라요. // Energy in a spring is | ½kx² :: In mgh = ½kx², h is the whole fall and x the stretch. They differ.
? 줄이 당기는 힘은? | F = kx :: 가장 많이 늘어난 맨 아래에서 가장 세요. // The cord's pull is | F = kx :: It is strongest at the bottom.
#a2
? 사고를 거꾸로 푼다면 무엇부터 알아낼까요? | 부딪힌 바로 뒤의 속력 :: 미끄러진 자국에서 시작해 충돌 전으로 거슬러 가요. // Working backward, what do you find first? | the speed just after the crash :: Start from the skid and go back in time.
? 미끄러지며 에너지는 어디로 갔을까요? | 마찰이 모두 열로 바꿨어요 :: ½mv² = μmgd라서 v = √(2μgd)예요. // Where did the energy go in the skid? | friction turned it into heat :: ½mv² = μmgd, so v = √(2μgd).
? 충돌에서 늘 보존되는 것은? | 운동량 mv :: 방향이 있어서 동쪽과 북쪽을 따로 셈해요. // What is always conserved in the crash? | momentum, mv :: It has direction, so do east and north separately.
? 동쪽으로 가던 차는 A뿐이면 나중의 동쪽 운동량은? | 모두 A에게서 왔어요 :: 둘의 전체 질량 × v × cos θ = A의 질량 × A의 속력이에요. // If only car A went east, the eastward momentum afterward | all came from A :: Total mass × v × cos θ = A's mass × A's speed.
#a3
? 용수철에 무거운 것을 달면 흔들림은? | 느려져요 :: 무거우면 움직임을 바꾸기 어려워요. 그래서 시간으로 질량을 알 수 있어요. // A heavier mass on a spring swings | more slowly :: Heavy things are harder to turn around. So time reveals mass.
? 주기는 그래프에서 어떻게 읽나요? | 봉우리에서 다음 봉우리까지 :: 한 번 갔다가 제자리로 오는 시간이에요. // How do you read a period on the graph? | from one peak to the next :: It is the time for one full swing.
? T = 2π√(m/k)에서 m을 꺼내려면? | 양쪽을 제곱해요 :: T² = 4π²m/k가 되고, k를 곱하고 4π²으로 나누면 m이에요. // How do you free m from T = 2π√(m/k)? | square both sides :: T² = 4π²m/k. Multiply by k and divide by 4π².
? 의자에 앉아 잰 값은 누구의 질량? | 의자와 사람을 더한 것 :: 빈 의자를 따로 재어 빼요. // The value with you in the chair is the mass of | chair plus person :: Measure the empty chair and subtract.
#d1
? 힘-거리 그래프에서 선 아래의 넓이는? | 한 일, 곧 저장된 에너지 :: 힘 × 거리가 넓이니까요. // The area under a force-distance graph is | the work, or stored energy :: Force × distance is an area.
? 곧은 선이면 어떤 도형? | 세모 :: ½ × 밑변 × 높이예요. 거리는 m로 바꿔요. // A straight line makes what shape? | a triangle :: ½ × base × height. Use metres.
? 꺾인 선이면? | 구간마다 사다리꼴로 나누어 더해요 :: (왼쪽 높이 + 오른쪽 높이) ÷ 2 × 너비예요. // And a bent line? | cut it into trapezoids and add :: (left height + right height) ÷ 2 × width.
? 에너지가 4배면 속력은? | 2배 :: ½mv² = E라서 v = √(2E/m)예요. 속력은 제곱근으로 늘어요. // With 4 times the energy, the speed is | 2 times :: ½mv² = E, so v = √(2E/m). Speed grows as the square root.
#d2
? 우주에서 두 물체가 붙으면 운동량의 합은? | 그대로예요 :: 밖에서 미는 힘이 거의 없어서예요. 동쪽과 북쪽이 저마다 보존돼요. // When two objects stick in space, total momentum | stays the same :: There is almost no outside push. East and north are each conserved.
? 직각인 두 운동량 30과 40을 합치면? | 50 :: √(30² + 40²)이에요. 방향은 tan θ = 맞은변 ÷ 옆변으로 구해요. // Add momenta 30 and 40 at right angles. | 50 :: √(30² + 40²). Get direction from tan θ.
? 속도는? | 합친 운동량 ÷ 합친 질량 :: 이제 둘이 한 몸이니까요. // The velocity is | total momentum ÷ total mass :: They now move as one.
? 운동 에너지도 보존될까요? | 붙으면 줄어요 :: 찌그러지고 데워지는 데 쓰였어요. 앞의 ½mv²을 둘 더하고 뒤의 값과 견주어요. // Is kinetic energy conserved too? | no, it drops when they stick :: It went into bending and heat. Add both before and compare with after.
@sph4u-d
#t4
? 전하가 자기장 속을 움직이면 받는 힘은? | qvB, 움직이는 방향에 수직 :: 옆으로만 밀어 방향을 바꾸니 원을 그려요. 그래서 qvB = mv²/r이에요. // A charge moving through a magnetic field feels | qvB, at right angles to its motion :: A sideways push only turns it, so it goes in a circle: qvB = mv²/r.
? 전기장이 미는 힘은? | qE, 빠르기와 상관없어요 :: 자기장의 힘은 빠를수록 세지는데 이것은 늘 같아요. // The electric force is | qE, whatever the speed :: The magnetic force grows with speed, but this one does not.
? 두 힘을 반대로 걸면 곧게 지나가는 입자의 속력은? | v = E/B :: qE = qvB일 때만 비겨요. 더 빠르거나 느리면 휘어 걸러져요. 이것이 속도 선택기예요. // Set the two against each other. Which speed goes straight? | v = E/B :: They cancel only when qE = qvB. Others bend away. This is a velocity selector.
#a1
? 소행성 겉의 g는? | GM ÷ r² :: 지름이 아니라 반지름을 m로 넣어요. 지름 4 km면 r = 2000 m예요. // The g at the surface is | GM ÷ r² :: Use the radius in metres. A 4 km diameter means r = 2000 m.
? 중력 우물이란? | 중력에 붙들린 에너지의 깊이, −GMm/r :: 구덩이에서 나오려면 깊이만큼의 에너지가 필요해요. // What is a gravity well? | how deeply gravity holds you, −GMm/r :: To climb out you need energy equal to its depth.
? 겨우 빠져나오는 조건은? | ½mv² = GMm/r :: m을 지우면 탈출 속력 v = √(2GM/r)이에요. // You just escape when | ½mv² = GMm/r :: Cancel m for the escape speed, v = √(2GM/r).
? 못 벗어나면 높이는 왜 mgh로 안 구할까요? | 높이 오르면 g가 약해져서 :: 처음 에너지 = 꼭대기의 에너지로 놓고, 둘 다 −GMm/r을 써요. // If you do not escape, why not use mgh? | g weakens as you rise :: Set energy at the start equal to energy at the top, using −GMm/r in both.
#a2
? 나란한 두 판 사이의 전기장은? | E = V ÷ d :: 어디서나 같아요. d는 판 사이의 거리이고 m로 넣어요. // The field between two plates is | E = V ÷ d :: It is the same everywhere. d is the gap in metres.
? 방울이 받는 가속도는? | qE ÷ m :: F = qE이고 a = F/m이에요. // The drop's acceleration is | qE ÷ m :: F = qE and a = F/m.
? 이 움직임은 무엇과 닮았을까요? | 옆으로 던진 공 :: 앞으로는 빠르기가 그대로, 옆으로는 점점 빨라져요. 시간은 판의 길이 ÷ 앞으로 가는 속력이에요. // What does this motion resemble? | a ball thrown sideways :: Steady forward, speeding up sideways. Time = plate length ÷ forward speed.
? 판을 벗어난 뒤에는? | 힘이 없어 곧게 가요 :: 그래서 판 안(½at²)과 판 밖(옆 속력 × 시간)을 나누어 더해요. // After leaving the plates? | no force, so it goes straight :: Add the part inside (½at²) and the part outside (sideways speed × time).
#a3
? 자기장에서 원을 도는 까닭은? | 힘이 늘 움직이는 방향에 수직이라서 :: 이 힘이 구심력이니 qvB = mv²/r이에요. // Why does it move in a circle? | the force is always at right angles to the motion :: It is the centripetal force: qvB = mv²/r.
? 여기서 r을 꺼내면? | r = mv ÷ (qB) :: 양쪽에서 v 하나를 지워요. 무거울수록 큰 원이에요. // Solve for r. | r = mv ÷ (qB) :: Cancel one v. Heavier means a larger circle.
? 반원을 돈 뒤 닿는 자리는 출발점에서 얼마? | 지름, 곧 2r :: 그래서 두 자리의 차이는 2 × (r의 차이)예요. // After half a circle, how far is it from the start? | one diameter, 2r :: So the gap is 2 × the difference in r.
#d1
? 위성을 원으로 돌게 하는 힘은? | 지구의 중력뿐 :: 그래서 GMm/r² = mv²/r이에요. // What keeps a satellite in its circle? | only Earth's gravity :: So GMm/r² = mv²/r.
? 속력을 주기로 바꿔 쓰면? | v = 2πr ÷ T :: 한 바퀴의 길이를 걸린 시간으로 나누었어요. 넣으면 v²이 4π²r²/T²이 돼요. // Write speed using the period. | v = 2πr ÷ T :: One lap divided by its time. Then v² becomes 4π²r²/T².
? 늘 같은 자리 위에 있으려면 T는? | 하루, 86 400초 :: 지구가 도는 것과 함께 돌아야 해요. // To stay above one spot, T is | one day, 86 400 s :: It must turn with Earth.
? 구한 r은 어디서부터의 거리? | 지구의 중심 :: 땅 위의 높이는 지구 반지름을 빼요. // The r you find is measured from | Earth's centre :: Subtract Earth's radius for the height.
#d2
? 양성자는 왜 원을 돌까요? | 자기장이 옆으로 미니까 :: qvB = mv²/r에서 v = qBr/m이에요. 가장 바깥 원에서 가장 빨라요. // Why does the proton circle? | the magnetic field pushes it sideways :: From qvB = mv²/r, v = qBr/m. It is fastest on the outermost circle.
? 자기장이 속력을 높여 줄까요? | 아니요, 방향만 바꿔요 :: 속력은 틈의 전기장이 높여요. // Does the magnetic field speed it up? | no, it only turns it :: The electric field in the gap does that.
? 양성자가 1 V를 지나면 얻는 에너지는? | 1 eV :: 50 kV면 50 keV예요. 한 바퀴에 틈을 몇 번 지나는지 그림에서 세어요. // A proton crossing 1 V gains | 1 eV :: 50 kV gives 50 keV. Count how often it crosses the gap each lap.
? 몇 바퀴일까요? | 나올 때의 에너지 ÷ 한 바퀴에 얻는 에너지 :: 계단 높이 ÷ 한 칸의 높이와 같아요. // How many laps? | final energy ÷ energy per lap :: It is like stairs: total height ÷ one step.
@sph4u-e
#a1
? 빛이 좁은 틈을 지나면? | 옆으로 퍼져요 :: 회절이에요. 틈이 좁을수록 더 퍼져요. 가는 줄도 같은 무늬를 만들어요. // Light passing a narrow slit | spreads out :: This is diffraction. Narrower means more spread. A thin wire makes the same pattern.
? 첫 어두운 줄의 식은? | w sin θ = λ :: w는 틈의 너비, θ는 가운데에서 어두운 줄까지의 각이에요. // The first dark line is given by | w sin θ = λ :: w is the slit width and θ the angle from the centre.
? 각이 아주 작으면 sin θ는? | 옆 거리 ÷ 벽까지의 거리 :: 1 cm가 1 m 앞에 있으면 0.01이에요. 가운데에서 한쪽까지만 재요. // For a small angle, sin θ is | sideways distance ÷ distance to the wall :: 1 cm at 1 m is 0.01. Measure from the centre to one side only.
#a2
? 막에서 빛은 몇 번 되비칠까요? | 두 번, 윗면과 아랫면에서 :: 두 빛이 만나 커지거나 지워져요. // How many reflections does the film make? | two, top and bottom :: They meet and add or cancel.
? 마루와 골이 만나면? | 지워져요 :: 둘째 빛이 반 파장 늦으면 그렇게 돼요. // A crest meeting a trough | cancels :: This happens if the second ray is half a wavelength behind.
? 둘째 빛이 더 간 거리는? | 막 두께의 2배, 2t :: 내려갔다 올라오니까요. 2t = 반 파장이면 지워져요. // The second ray travels further by | twice the thickness, 2t :: Down and back up. It cancels if 2t is half a wavelength.
? 막 안에서 파장은? | 공기 중의 파장 ÷ 굴절률 :: 느려져 짧아져요. 그리고 더 느린 물질에서 되비치면 뒤집히는데, 여기서는 둘 다 뒤집혀 비겨요. // Inside the film the wavelength is | the one in air ÷ refractive index :: Light slows and shortens. Reflecting off a slower material flips a wave. Here both flip, so it evens out.
#a3
? 편광되지 않은 빛이 첫 필터를 지나면 세기는? | 절반 :: 온갖 방향으로 떨리던 빛 가운데 한 방향의 몫만 남아요. // Unpolarized light after the first filter is | half as strong :: Only one direction of vibration is left.
? 편광된 빛이 각 θ로 돌려진 필터를 지나면? | cos² θ 배 :: 말뤼스 법칙이에요. 60°면 0.25배예요. // Polarized light through a filter turned by θ is multiplied by | cos² θ :: This is Malus's law. At 60° it is 0.25.
? 지나온 빛은 이제 어느 방향으로 떨릴까요? | 그 필터의 방향 :: 그래서 다음 각은 처음 필터가 아니라 바로 앞 필터에서 재요. // The light that got through now vibrates | along that filter :: So measure the next angle from the filter just before, not the first.
#d1
? 줄이 촘촘한 회절 격자의 식은? | d sin θ = mλ :: d는 이웃한 줄의 간격이고, 첫째 밝은 점은 m = 1이에요. // The grating equation is | d sin θ = mλ :: d is the spacing of the lines, and the first bright spot has m = 1.
? 왜 한 파장일까요? | 이웃한 두 빛이 꼭 한 걸음 어긋나면 마루끼리 만나서 :: 발을 맞춰 걷는 사람이 한 걸음 뒤처져도 발은 맞아요. // Why one wavelength? | if neighbours differ by a full step, crests meet crests :: Two walkers one full step apart are still in step.
? d를 꺼내면? | d = λ ÷ sin θ :: 각이 클수록 간격이 좁아요. // Solve for d. | d = λ ÷ sin θ :: A larger angle means narrower spacing.
? 간격이 절반이면 같은 넓이에 들어가는 점은? | 4배 :: 줄의 수도, 줄을 따라가는 점의 수도 2배라서 제곱이에요. // Halve the spacing. How many more dots fit? | 4 times :: Twice the lines and twice the dots on each, so square it.
#d2
? 유리에서 빛의 빠르기는? | c ÷ n :: n은 굴절률이에요. n이 크면 느려요. // The speed of light in glass is | c ÷ n :: n is the refractive index. Larger n is slower.
? 그럼 길이 L을 지나는 시간은? | nL ÷ c :: 거리 ÷ 속력이에요. 두 색의 시간 차는 n의 차이 × L ÷ c예요. // The time to cover length L is | nL ÷ c :: Distance ÷ speed. For two colours the gap is the difference in n × L ÷ c.
? 달리기 주자들이 함께 떠났는데 빠르기가 다르면? | 결승선에서는 길게 늘어져요 :: 다음 무리를 너무 일찍 보내면 앞 무리와 섞여요. // Runners start together at different speeds. At the finish they are | spread out :: Send the next group too soon and they mix.
? 신호 하나가 0.01초 동안 번지면 1초에 몇 개까지? | 100개 :: 1 ÷ 번진 시간이에요. // If each pulse spreads over 0.01 s, how many fit in a second? | 100 :: 1 ÷ the spread.
@sph4u-f
#t3
? 광전 효과에서 전자 하나는 빛을 얼마나 받나요? | 광자 하나, hf만큼 :: 그 가운데 W는 금속에서 나오는 데 쓰고, 나머지가 운동 에너지예요. // In the photoelectric effect, one electron takes | one photon, hf :: W is spent getting out. The rest is kinetic energy.
? 튀어나온 전자를 멈추려면? | 거꾸로 미는 전압을 걸어요 :: 가장 빠른 전자까지 겨우 멈추는 전압 V를 정지 전압이라고 해요. // How can you stop those electrons? | with a voltage pushing back :: The voltage that just stops even the fastest is the stopping voltage, V.
? 전자가 전압 V를 거슬러 가며 잃는 에너지는? | eV :: 그래서 eV = hf − W예요. 양쪽을 e로 나누면 V = (h/e)f − W/e, 곧은 선이에요. // Climbing against V costs | eV :: So eV = hf − W. Divide by e: V = (h/e)f − W/e, a straight line.
#a1
? 움직이는 시계는? | 느리게 가요 :: 위성의 속력 때문에 늦어지는 비율이 약 v²/(2c²)이에요. // A moving clock | runs slow :: For satellite speeds the fraction is about v²/(2c²).
? 비율이 0.001인 시계는 1000초에 얼마나 늦을까요? | 1초 :: 비율 × 흐른 시간이에요. 하루는 86 400초예요. // A clock slow by a fraction of 0.001 loses how much in 1000 s? | 1 s :: Fraction × time. A day is 86 400 s.
? 높은 곳의 시계는? | 중력이 약해 빨리 가요 :: 두 효과는 방향이 반대라서 빼요. // A clock high up | runs fast, as gravity is weaker :: The two effects are opposite, so subtract.
? 시각이 틀리면 거리도 틀릴까요? | 네, 빛의 속력 × 시간의 오차만큼 :: 1 μs는 10⁻⁶초이고, 빛은 그동안 300 m를 가요. // If time is wrong, is distance wrong too? | yes, by light speed × the time error :: 1 μs is 10⁻⁶ s, and light goes 300 m in it.
#a2
? 질량이 사라지면? | 에너지 mc²이 돼요 :: 전자와 양전자가 둘이니 2mc²이에요. // When mass disappears it becomes | energy, mc² :: With an electron and a positron, 2mc².
? 왜 감마선이 둘일까요? | 운동량의 합이 0이어야 해서 :: 거의 멈춰 있었으니 반대로 똑같이 날아가야 지워져요. 에너지는 반씩이에요. // Why two gamma rays? | total momentum must stay 0 :: They were nearly still, so two equal rays must go opposite ways, half the energy each.
? 에너지에서 파장을 구하려면? | λ = hc ÷ E :: E는 J로 넣어요. // To get wavelength from energy? | λ = hc ÷ E :: Put E in joules.
#a3
? 움직이는 입자도 파동일까요? | 네, λ = h ÷ p :: p는 운동량 mv예요. 빠를수록 파장이 짧아요. // Is a moving particle also a wave? | yes, λ = h ÷ p :: p is momentum, mv. Faster means shorter.
? 전자를 전압 V로 가속하면 에너지는? | qV :: 이것이 모두 운동 에너지가 돼요. 5.0 kV는 5000 V예요. // Accelerated through V, an electron gains | qV :: It all becomes kinetic energy. 5.0 kV is 5000 V.
? 에너지에서 운동량을 구하려면? | p = √(2mE) :: E = ½mv²과 p = mv에서 v를 없앤 거예요. // To get momentum from energy? | p = √(2mE) :: Combine E = ½mv² and p = mv to remove v.
? 작은 것을 보려면 파장은? | 그것보다 짧아야 해요 :: 큰 물결은 작은 말뚝을 그냥 지나쳐요. 구한 파장과 돌기의 크기를 견주어요. // To see something small, the wavelength must be | shorter than it :: Big waves pass a thin post unchanged. Compare your wavelength with the spike.
#d1
? 반감기가 지날 때마다 남는 것은? | 절반 :: 반감기가 n번 지나면 (1/2)^n이에요. n은 지난 시간 ÷ 반감기예요. // After each half-life, what is left? | half :: After n of them, (1/2)^n. n = time ÷ half-life.
? 땅에서 본 뮤온의 여행 시간은? | 거리 ÷ 속력 :: 먼저 이 시간으로 상대성이 없을 때의 예측을 구해요. // The trip time seen from the ground is | distance ÷ speed :: First use it for the prediction without relativity.
? 빠르게 움직이는 뮤온의 시계는? | γ배 느리게 가요 :: γ = 1 ÷ √(1 − v²/c²)이에요. 0.6c면 1.25예요. // A fast muon's clock runs | slower by a factor γ :: γ = 1 ÷ √(1 − v²/c²). At 0.6c it is 1.25.
? 그럼 뮤온이 겪은 시간은? | 땅에서 잰 시간 ÷ γ :: 뮤온의 붕괴는 뮤온 자신의 시계를 따르니, 이 시간으로 반감기를 다시 세요. // So the time the muon lives through is | ground time ÷ γ :: Its decay follows its own clock, so count half-lives with this.
#d2
? 전자를 모두 멈추게 하는 전압이 말해 주는 것은? | 가장 빠른 전자의 운동 에너지 :: 에너지 = e × 전압이에요. 2 V면 2 eV예요. // The stopping voltage tells you | the fastest electron's kinetic energy :: Energy = e × voltage. 2 V means 2 eV.
? eV = hf − W를 e로 나누면? | V = (h/e)f − W/e :: y = mx + b와 같은 모양이라 그래프가 곧은 선이에요. // Divide eV = hf − W by e. | V = (h/e)f − W/e :: It has the form y = mx + b, so the graph is straight.
? 기울기는 무엇일까요? | h ÷ e :: 그래서 기울기에 e를 곱하면 h예요. 가로축의 눈금이 ×10¹⁴인지 꼭 봐요. // What is the slope? | h ÷ e :: Multiply it by e to get h. Check whether the axis is × 10¹⁴.
? V가 0이 되는 진동수는? | 전자가 겨우 나오는 문턱 진동수 f₀ :: 그때 hf₀ = W예요. 선이 가로축과 만나는 곳을 읽어요. // Where V is 0 you have | the threshold frequency f₀, where electrons barely escape :: There hf₀ = W. Read where the line meets the axis.
@ses4u-b
#t2
? 같은 온도의 별이 두 배로 크면 나오는 빛은? | 4배 :: 겉넓이가 반지름의 제곱으로 늘어요. // Same temperature, twice the radius. The light is | 4 times :: Surface area grows as the radius squared.
? 크기가 같고 온도(K)가 두 배면? | 16배 :: 같은 넓이에서 나오는 빛은 온도를 네 번 곱한 만큼 늘어요. 2⁴예요. // Same size, twice the temperature in K? | 16 times :: Light from each patch grows as temperature to the fourth power: 2⁴.
? 태양을 1로 놓고 둘을 합치면? | L = R²T⁴ :: 밝기, 반지름, 온도 가운데 둘을 알면 나머지를 구해요. // With the Sun as 1, put the two together. | L = R²T⁴ :: Two of luminosity, radius and temperature give the third.
#t4
? 시차 말고 아주 먼 은하의 거리는 어떻게 잴까요? | 진짜 밝기를 아는 것을 찾아요 :: 같은 전구가 어두워 보이면 멀리 있는 거예요. 이런 별을 표준 촛불이라고 해요. // How do you measure far beyond parallax? | find something of known true brightness :: If the same bulb looks dimmer, it is further. These are standard candles.
? 은하에서 쓰는 표준 촛불은? | Ia형 초신성 :: 백색 왜성이 늘 비슷한 질량에서 터져 진짜 밝기가 거의 같아요. // Which standard candle works for galaxies? | Type Ia supernovae :: White dwarfs explode at about the same mass, so they are nearly equally bright.
? 10배 멀면 보이는 밝기는? | 100분의 1 :: 거리의 제곱으로 어두워져요. // 10 times further looks | one hundredth as bright :: Brightness falls as distance squared.
#a1
? 겉보기 등급과 절대 등급은 무엇이 다를까요? | 보이는 밝기와 10 pc에 놓았을 때의 밝기 :: 진짜로 견주려면 모두 같은 거리에 세워야 해요. // Apparent and absolute magnitude are | how bright it looks, and how bright at 10 pc :: To compare fairly, put all at the same distance.
? 등급의 수가 작을수록? | 더 밝아요 :: 1등급이 2등급보다 밝고, 음수는 더 밝아요. // A smaller magnitude means | brighter :: 1 is brighter than 2, and negatives are brighter still.
? 시차가 0.1초각이면 거리는? | 10 pc :: d = 1 ÷ p예요. // A parallax of 0.1 arcsec is a distance of | 10 pc :: d = 1 ÷ p.
? 100 pc의 별에서 log(d/10)은? | 1 :: 100 ÷ 10 = 10이고 log 10 = 1이에요. 그래서 M = m − 5예요. 두 별을 같은 식에 넣어요. // For a star at 100 pc, log(d/10) is | 1 :: 100 ÷ 10 = 10 and log 10 = 1, so M = m − 5. Use the same formula for both stars.
#a2
? 은하의 빛이 붉은 쪽으로 밀리면? | 멀어지고 있어요 :: 멀리 있을수록 더 빨리 멀어져요. v = Hd예요. // Light shifted to red means the galaxy is | moving away :: Further ones recede faster: v = Hd.
? H는 그래프에서? | 기울기, 속력 ÷ 거리 :: 선 위의 점 하나를 골라 나누어요. // On the graph, H is | the slope, speed ÷ distance :: Pick a point on the line and divide.
? 집에서 120 km 떨어진 차가 60 km/h로 왔다면 언제 떠났을까요? | 2시간 전 :: 거리 ÷ 속력이에요. 은하도 똑같이 거꾸로 셈해요. // A car 120 km from home came at 60 km/h. It left | 2 hours ago :: Distance ÷ speed. Run galaxies backward the same way.
? 왜 Mpc을 km로 바꿀까요? | 속력이 km/s라서 :: 단위가 같아야 지워져 초가 남아요. 마지막에 초를 년으로 바꿔요. // Why change Mpc to km? | the speed is in km/s :: Units must match to cancel and leave seconds. Then change to years.
#a3
? 별의 밝기는 무엇이 정할까요? | 크기와 온도, L = R²T⁴ :: 태양을 1로 놓은 식이에요. // What sets a star's brightness? | size and temperature, L = R²T⁴ :: Here the Sun is 1.
? 온도가 태양의 절반이고 크기가 같으면 밝기는? | 16분의 1 :: 1/2을 네 번 곱해요. // Half the Sun's temperature, same size. Brightness? | one sixteenth :: Multiply 1/2 four times.
? 그런데도 아주 밝다면? | 아주 커야 해요 :: R² = L ÷ T⁴이니 R = √L ÷ T²이에요. // If it is very bright anyway, it must be | huge :: R² = L ÷ T⁴, so R = √L ÷ T².
? √10 000은? | 100 :: 0이 짝수 개면 반으로 줄여요. 홀수 개면 √10 = 3.16을 써요. // √10 000 is | 100 :: With an even number of zeros, halve them. If odd, use √10 = 3.16.
#d1
? 뜨거운 쇠젓가락 하나와 미지근한 난로 가운데 방을 더 데우는 것은? | 난로일 수 있어요 :: 온도뿐 아니라 겉넓이도 중요해요. // A red-hot pin or a warm stove: which heats a room more? | it can be the stove :: Surface area matters, not just temperature.
? 뜨거운데 어두운 별이면? | 아주 작아요 :: R = √L ÷ T²에 태양과의 비를 넣어요. // A star that is hot but dim must be | very small :: Put ratios to the Sun into R = √L ÷ T².
? 구의 부피는? | 4/3 × π × R³ :: 반지름을 세 번 곱해요. 밀도 = 질량 ÷ 부피예요. // The volume of a sphere is | 4/3 × π × R³ :: Multiply the radius three times. Density = mass ÷ volume.
? 태양 같은 별이 죽으면 남는 것은? | 백색 왜성 :: 아주 무거운 별은 중성자별이나 블랙홀을 남겨요. 구한 크기를 지구와 견주어 보세요. // What does a star like the Sun leave behind? | a white dwarf :: Very heavy stars leave neutron stars or black holes. Compare your radius with Earth's.
#d2
? 빈의 법칙은? | λ(최대) = 2.90 × 10⁻³ ÷ T :: 뜨거울수록 짧은 파장에서 가장 밝아요. 그래프의 꼭대기를 읽어요. // Wien's law is | λ(peak) = 2.90 × 10⁻³ ÷ T :: Hotter things peak at shorter wavelengths. Read the top of the curve.
? T를 꺼내면? | T = 2.90 × 10⁻³ ÷ λ :: λ는 m로 넣어요. 1 mm는 10⁻³ m예요. // Solve for T. | T = 2.90 × 10⁻³ ÷ λ :: Use metres. 1 mm is 10⁻³ m.
? 고무줄에 그린 물결은 고무줄을 늘이면? | 길어져요 :: 우주가 커지면 빛의 파장도 늘어나요. 파장이 2배면 온도는 절반이에요. // Draw a wave on a rubber band and stretch it. The wave | gets longer :: As space grows, so do light waves. Twice the wavelength is half the temperature.
? 하늘 어디서나 똑같이 온다면? | 한곳이 아니라 우주 전체에서 나온 빛이에요 :: 처음에 우주가 어디나 뜨거웠다는 뜻이에요. // If it comes equally from everywhere? | the whole universe gave it off, not one place :: It means the early universe was hot everywhere.
@ses4u-c
#a1
? 이오를 원으로 돌게 하는 힘은? | 목성의 중력 :: GMm/r² = mv²/r이에요. // What keeps Io in its circle? | Jupiter's gravity :: GMm/r² = mv²/r.
? 이오의 질량을 몰라도 될까요? | 네, 양쪽에서 지워져요 :: 무거운 돌과 가벼운 돌이 함께 떨어지는 것과 같은 까닭이에요. // Do you need Io's mass? | no, it cancels :: It is the same reason heavy and light stones fall together.
? 속력 대신 주기를 쓰면? | v = 2πr ÷ T :: 넣고 정리하면 M = 4π²r³ ÷ (GT²)이에요. T는 초로 바꿔요. // Use the period instead of speed. | v = 2πr ÷ T :: This gives M = 4π²r³ ÷ (GT²). Put T in seconds.
#a2
? 작은 찰흙이 큰 공에 박히면 보존되는 것은? | 운동량 :: 찰흙의 mv가 모두 둘의 운동량이 돼요. // Clay sticks to a big ball. What is conserved? | momentum :: The clay's mv becomes the pair's.
? 그때 큰 공의 속도 변화는? | 운동량 ÷ 큰 공의 질량 :: 작은 것의 질량은 아주 작아 더하지 않아도 돼요. // The big ball's change in velocity is | momentum ÷ its mass :: The small mass is too tiny to matter.
? 풍선에서 바람이 뒤로 나가면? | 풍선은 앞으로 가요 :: 충돌에서 돌조각이 뒤로 튀면 소행성도 더 밀려요. 계산보다 크면 이 몫을 생각해요. // Air rushes out of a balloon backward, and the balloon | goes forward :: Rocks flying back push the asteroid more. If the measured value is larger, think of this.
#a3
? 모닥불에서 두 배 멀어지면 받는 열은? | 4분의 1 :: 거리의 제곱으로 나누어요. // Move twice as far from a fire and you get | one quarter of the heat :: Divide by distance squared.
? 거리가 지구의 절반이면? | 4배 :: 1 ÷ 0.5² = 4예요. // At half Earth's distance? | 4 times :: 1 ÷ 0.5² = 4.
? 별이 태양보다 어두우면? | 그 비율도 곱해요 :: 받는 빛 = 별의 밝기 ÷ 거리², 모두 태양과 지구를 1로 놓아요. // If the star is dimmer than the Sun? | multiply by that ratio :: Light received = luminosity ÷ distance², with Sun and Earth as 1.
? 물이 액체로 있을 수 있는 둘레를 무엇이라 할까요? | 생명 가능 지대 :: 받는 빛이 금성과 화성 사이라면 그 안일 수 있어요. // The region where water can be liquid is the | habitable zone :: If the light falls between Venus's and Mars's, it may be inside.
#d1
? 타원의 긴반지름 a는? | 가장 가까운 거리와 가장 먼 거리의 평균 :: 1과 3이면 2예요. // The semi-major axis a of an ellipse is | the average of nearest and farthest distance :: For 1 and 3, it is 2.
? 태양을 도는 것의 주기는? | T² = a³ :: a는 AU, T는 년으로 넣어요. 지구는 1과 1이에요. // For anything orbiting the Sun | T² = a³ :: a in AU and T in years. Earth is 1 and 1.
? 지구에서 떠나 화성에 닿는 것은 타원의 얼마? | 절반 :: 가까운 끝에서 먼 끝까지만 가요. 그래서 T의 반이에요. // From Earth to Mars is how much of the ellipse? | half :: Only from the near end to the far end, so half of T.
#d2
? 온실 효과의 크기는 어떻게 잴까요? | 실제 온도 − 공기가 없을 때의 온도 :: 영하에서 영상으로 갈 때 음수를 빼면 더해져요. 15 − (−18) = 33이에요. // How do you measure a greenhouse effect? | actual temperature − temperature without air :: Subtracting a negative adds: 15 − (−18) = 33.
? 밝은 흰 구름은 햇빛을? | 많이 되비쳐요 :: 그래서 금성은 태양에 가까워도 흡수하는 빛이 적어요. // Bright clouds | reflect a lot of sunlight :: So Venus absorbs little, though it is nearer the Sun.
? 바다가 데워져 수증기가 늘면? | 수증기도 온실 기체라 더 더워져요 :: 더우면 또 증발해요. 처음 변화를 키우는 양의 되먹임이에요. // Warm seas add water vapour, which | warms things more, being a greenhouse gas :: That evaporates more. It is positive feedback.
? 화성은 왜 작을까요? | 공기가 아주 얇아서 :: 담요가 얇으면 거의 안 데워져요. // Why is Mars's effect small? | its air is very thin :: A thin blanket hardly warms.
@ses4u-d
#t4
? 바닷물에는 가벼운 산소 ¹⁶O와 무거운 ¹⁸O가 있어요. 먼저 증발하는 것은? | ¹⁶O가 든 물 :: 가벼워서 쉽게 날아가요. 그래서 눈과 얼음에는 ¹⁸O가 적어요. // Sea water holds light ¹⁶O and heavy ¹⁸O. Which evaporates first? | water with ¹⁶O :: It is lighter. So snow and ice have less ¹⁸O.
? 추워지면 극지방 얼음의 ¹⁸O는? | 더 적어져요 :: 오는 길에 무거운 것이 먼저 비로 떨어져요. 그래서 얼음의 ¹⁸O로 옛 기온을 읽어요. // In colder times, polar ice has | even less ¹⁸O :: Heavy water rains out on the way. So ¹⁸O in ice records old temperatures.
? 그때 바다에는? | ¹⁸O가 많아져요 :: ¹⁶O가 얼음에 갇혀 돌아오지 못해서예요. 바다 생물의 껍데기에 그 흔적이 남아요. // And the sea then has | more ¹⁸O :: The ¹⁶O is locked in ice. Sea shells keep the record.
#a1
? 반감기가 한 번 지나면 남는 것은 50%. 93%가 남았다면? | 아직 반감기의 작은 일부만 지났어요 :: 먼저 답을 어림해 두면 실수를 잡을 수 있어요. // After one half-life 50% is left. If 93% is left | only a small part of a half-life has passed :: Estimate first to catch mistakes.
? 딱 떨어지지 않을 때 쓰는 식은? | t = 반감기 × log(1/남은 비율) ÷ log 2 :: 남은 비율이 0.25면 log 4 ÷ log 2 = 2번이에요. // When it does not come out even, use | t = half-life × log(1/fraction left) ÷ log 2 :: For 0.25, log 4 ÷ log 2 = 2.
? 사암의 나이를 왜 바로 못 잴까요? | 더 오래된 모래가 모인 것이라서 :: 모래알의 나이가 나와요. 마그마에서 굳은 화산재는 생긴 때를 알려 줘요. // Why not date sandstone directly? | it is made of older sand :: You would get the grains' age. Ash from magma records when it formed.
? 아래층과 위층 사이에 낀 것의 나이는? | 두 나이 사이 :: 아래가 먼저 쌓였으니까요. // Something between two layers has an age | between theirs :: The lower one formed first.
#a2
? 1 cm²에 눈이 2 g이면 100 cm²에는? | 200 g :: 넓이마다의 양 × 넓이예요. 지구에는 겉넓이를 곱해요. // 2 g of snow on each cm². On 100 cm²? | 200 g :: Amount per area × area. For Earth, use its surface area.
? 흙 1 kg에 금이 1 g이고 금이 모두 5 g이면 흙은? | 5 kg :: 금의 질량 ÷ 흙에 든 비율이에요. 소행성도 이렇게 거꾸로 구해요. // 1 kg of soil holds 1 g of gold. With 5 g of gold, the soil was | 5 kg :: Mass of gold ÷ its fraction. Work back to the asteroid the same way.
? 질량에서 부피는? | 질량 ÷ 밀도 :: 단위를 kg과 m³로 맞춰요. // To get volume from mass? | mass ÷ density :: Match units: kg and m³.
? 구의 부피에서 반지름은? | r = ∛(3V ÷ 4π) :: V = 4/3 πr³을 뒤집은 거예요. 지름은 2배예요. // To get radius from a sphere's volume? | r = ∛(3V ÷ 4π) :: It is V = 4/3 πr³ turned around. Diameter is twice that.
#a3
? 탄소-14가 50% 남았으면? | 5730년 :: 반감기 한 번이에요. 61.6%면 이보다 젊어야 해요. // With 50% of carbon-14 left, the age is | 5730 years :: That is one half-life. 61.6% must be younger.
? 쌓이는 빠르기는? | 깊이 ÷ 나이 :: 1 m가 1000년이면 1년에 1 mm예요. // The rate of build-up is | depth ÷ age :: 1 m in 1000 years is 1 mm a year.
? 재지 않은 깊이의 나이는? | 깊이 ÷ 빠르기 :: 빠르기가 그대로였다고 볼 때만이에요. 두 구간의 빠르기가 같은지 먼저 확인해요. // The age at an unmeasured depth is | depth ÷ rate :: This assumes a steady rate. Check that both sections agree.
? 꽃가루는 무엇을 말해 줄까요? | 그때 둘레에 자란 나무, 곧 기후 :: 추운 곳의 나무가 많으면 추웠던 때예요. // What does pollen tell you? | which trees grew then, and so the climate :: Many cold-loving trees mean a cold time.
#d1
? 금이 간 접시에서 먼저 있던 것은? | 접시 :: 잘린 것이 자른 것보다 오래되었어요. // A plate has a crack. Which came first? | the plate :: What is cut is older than what cuts it.
? 빵 속에 든 건포도와 빵 가운데 먼저 생긴 것은? | 건포도 :: 사암 속의 자갈도 사암보다 오래되었어요. 포함의 법칙이에요. // In raisin bread, which was made first? | the raisins :: Pebbles in sandstone are older than it. This is the principle of inclusions.
? 처음의 25%가 남으면 반감기가 몇 번? | 2번 :: 100 → 50 → 25예요. 횟수에 반감기를 곱해요. // With 25% left, how many half-lives? | 2 :: 100 → 50 → 25. Multiply by the half-life.
? 공책 몇 장이 찢겨 나갔다면? | 기록이 비어 있어요 :: 깎이고 다시 쌓인 경계가 부정합이에요. 위와 아래의 나이를 빼면 사라진 시간이에요. // If pages are torn from a diary | there is a gap :: A surface eroded and buried again is an unconformity. Subtract the ages for the missing time.
#d2
? 얼음 속 공기 방울은 무엇을 말해 줄까요? | 눈이 얼음이 될 때의 공기 :: 그때의 CO₂를 바로 잴 수 있어요. // What do bubbles in ice hold? | air from when the snow became ice :: You can measure the CO₂ directly.
? 온도계가 없던 때의 기온은? | 얼음의 ¹⁸O로 알아요 :: 추울수록 무거운 산소가 적어요. // How do you know temperatures from before thermometers? | from ¹⁸O in the ice :: Colder means less heavy oxygen.
? 100년 동안 50 늘면 한 해에? | 0.5 :: 변한 양 ÷ 햇수예요. 두 시기에 똑같이 셈해요. // A rise of 50 in 100 years is how much a year? | 0.5 :: Change ÷ years. Do the same for both periods.
? 몇 배 빠른지는? | 큰 빠르기 ÷ 작은 빠르기 :: 두 값의 단위가 같은지 먼저 봐요. // How many times faster? | larger rate ÷ smaller rate :: Check that the units match first.
@ses4u-e
#a1
? 18K 금 10 g에 든 순금은? | 7.5 g :: 24 가운데 18이니 0.75를 곱해요. // 10 g of 18K gold holds how much pure gold? | 7.5 g :: 18 of 24 is 0.75.
? 돌 1톤에 금이 2 g 있고 절반만 꺼낼 수 있으면 얻는 금은? | 1 g :: 든 양 × 꺼내는 비율이에요. // A tonne holds 2 g and you recover half. You get | 1 g :: Amount × fraction recovered.
? 금 3 g이 필요하고 1톤에서 1 g을 얻으면 광석은? | 3톤 :: 필요한 양 ÷ 1톤에서 얻는 양이에요. // Needing 3 g at 1 g per tonne takes | 3 tonnes :: Needed ÷ gained per tonne.
? 광석 1톤마다 버리는 돌이 3톤이면 파낸 돌은? | 4톤 :: 1 + 3이에요. 버리는 돌도 세어요. // With 3 t of waste for every tonne of ore, you dig | 4 tonnes :: 1 + 3. Count the waste too.
#a2
? 땅속으로 들어가면 온도는? | 올라가요 :: 1 km에 25 °C씩이면 2 km에서는 땅 위보다 50 °C 높아요. // Going down, temperature | rises :: At 25 °C per km, 2 km down is 50 °C hotter than the surface.
? 온도에서 깊이를 구하려면? | 땅 위의 온도를 빼고 1 km의 몫으로 나누어요 :: 65 °C이고 땅 위가 15 °C면 50 ÷ 25 = 2 km예요. // To get depth from temperature? | subtract the surface value, then divide :: At 65 °C with a 15 °C surface, 50 ÷ 25 = 2 km.
? 대리암은 본디 무슨 돌이었을까요? | 석회암 :: 바다 생물의 껍데기가 쌓여 생긴 퇴적암이에요. // What was marble before? | limestone :: It is sedimentary, made from sea shells.
? 높은 산에 있으려면 무슨 일이 더 있어야 할까요? | 솟아오르고, 덮은 돌이 깎여야 해요 :: 깊이 묻혔던 만큼 올라왔어요. // To end up on a mountain it had to | rise, and have the cover worn away :: It came up as far as it was buried.
#a3
? 물이 차오른 양은 무엇과 같을까요? | 넣은 돌의 부피 :: 욕조에 들어가면 물이 올라오는 만큼이에요. 1 mL = 1 cm³예요. // The rise in water level equals | the volume of the stone :: Like getting into a bath. 1 mL = 1 cm³.
? 밀도는? | 질량 ÷ 부피 :: 구한 값을 금 19.3과 황철석 5.0에 견주어요. // Density is | mass ÷ volume :: Compare it with gold, 19.3, and pyrite, 5.0.
? 왜 색만 보면 안 될까요? | 겉이 비슷한 광물이 많아서 :: 긁어서 나온 가루의 색(조흔색)과 굳기는 잘 변하지 않아요. // Why not go by colour? | many minerals look alike :: The powder's colour (streak) and hardness are more reliable.
? 유리를 긁는다면 유리보다? | 단단해요 :: 금은 손톱 가까이 물러 유리를 못 긁어요. // If it scratches glass, it is | harder than glass :: Gold is soft and cannot.
#d1
? 마그마가 천천히 식으면 결정은? | 커져요 :: 원자가 제자리를 찾을 시간이 많아요. 빨리 식으면 작아요. // Magma that cools slowly grows | large crystals :: Atoms have time to find their places. Fast cooling makes small ones.
? 뜨거운 떡을 찬 접시에 놓으면 먼저 식는 곳은? | 접시에 닿은 가장자리 :: 암맥도 찬 돌에 닿은 가장자리와 가운데가 달라요. // Put hot food on a cold plate. Which part cools first? | the part touching it :: A dike's edges also touch cold rock.
? 밀가루 반죽이 구워져 빵이 되는 동안 녹았나요? | 아니요, 고체인 채 바뀌었어요 :: 돌이 열로 그렇게 바뀐 것을 변성암이라고 해요. 녹았다 굳으면 화성암이에요. // Did dough melt to become bread? | no, it changed while solid :: Rock changed that way by heat is metamorphic. If it melts and sets, it is igneous.
#d2
? 1000톤의 1%는? | 10톤 :: 전체 × 비율이에요. 0.90%는 0.0090이에요. // 1% of 1000 tonnes is | 10 tonnes :: Total × fraction. 0.90% is 0.0090.
? 황철석 1개에서 산이 2개, 산 1개에 석회암 1개면? | 황철석 1개에 석회암 2개 :: 가운데의 산을 다리 삼아 이어요. // 1 pyrite makes 2 acid, and 1 acid needs 1 limestone. So | 1 pyrite needs 2 limestone :: The acid is the bridge.
? 몰의 비를 질량의 비로 바꾸려면? | 몰 질량을 곱해요 :: 황철석 1 × 120 g에 석회암 2 × 100 g이에요. 톤으로 셈해도 비는 같아요. // To change a mole ratio into a mass ratio? | multiply by molar masses :: 1 × 120 g of pyrite to 2 × 100 g of limestone. Tonnes keep the same ratio.
@ses4u-f
#t3
? 그네를 그네의 박자에 맞춰 밀면? | 점점 크게 흔들려요 :: 이것이 공명이에요. 땅의 흔들리는 주기가 건물의 주기와 같으면 건물이 크게 흔들려요. // Push a swing in time with it and it | goes higher and higher :: This is resonance. If the ground's period matches a building's, the building sways hard.
? 지진파가 단단한 돌에서 무른 흙으로 들어가면? | 느려지고 진폭이 커져요 :: 진폭은 흔들리는 너비예요. 빨리 못 지나가니 에너지가 몰려 크게 흔들려요. // When a wave goes from hard rock into soft soil | it slows and its amplitude grows :: Amplitude is how far it swings. The energy bunches up.
? 물에 젖은 모래를 세게 흔들면? | 물처럼 흐물흐물해져요 :: 사이의 물이 눌려 알갱이를 떼어 놓아요. 액상화라고 하고, 위의 건물이 가라앉거나 기울어요. // Shake wet sand hard and it | acts like a liquid :: Water pressure pushes the grains apart. This is liquefaction, and buildings sink or tilt.
#t1
? 물에 뜬 나무토막 위에 짐을 올리면? | 더 깊이 가라앉아요 :: 지각도 천천히 흐르는 맨틀 위에 떠 있는 셈이에요. 이 균형을 지각 평형(아이소스타시)이라고 해요. // Load a block floating in water and it | sinks deeper :: Earth's crust also floats on slowly flowing mantle. This balance is isostasy.
? 짐을 내리면? | 다시 떠올라요 :: 맨틀은 아주 끈끈해서 수천 년이 걸려요. // Take the load off and it | rises again :: The mantle is so stiff that this takes thousands of years.
? 얼마나 가라앉을까요? | 올린 것과 밀려난 것의 질량이 같아질 만큼 :: 얼음의 밀도 × 두께 = 맨틀의 밀도 × 가라앉은 깊이예요. // How far does it sink? | until the mass pushed aside equals the load :: Ice density × thickness = mantle density × depth sunk.
#a1
? 시간은? | 거리 ÷ 속력 :: 30 km를 6 km/s로 가면 5초예요. // Time is | distance ÷ speed :: 30 km at 6 km/s takes 5 s.
? 경보는 언제 나갈까요? | P파가 관측소에 닿은 때 + 계산하는 시간 :: 전파는 아주 빨라 도시까지 가는 시간은 0으로 봐요. // When does the alert go out? | when P reaches the station + computing time :: Radio is so fast that its travel time is about 0.
? 센 흔들림은 언제 올까요? | S파가 도시에 닿을 때 :: 도시까지의 거리를 S파의 속력으로 나누어요. // When does strong shaking arrive? | when S reaches the city :: Divide the city's distance by the S speed.
? 남는 시간은? | S파가 닿는 때 − 경보가 나간 때 :: 모두 지진이 난 순간부터 잰 시각이에요. // The warning time is | S arrival − alert time :: Both are counted from the start of the quake.
#a2
? 열점이란? | 맨틀 깊은 곳에서 뜨거운 것이 올라오는 제자리 :: 촛불은 가만히 있고 종이를 천천히 지나가게 하면 그을린 자국이 줄을 이뤄요. // What is a hot spot? | a fixed place where hot rock rises :: Hold a candle still and slide paper over it, and you get a line of scorch marks.
? 그럼 오래된 섬일수록? | 열점에서 멀리 있어요 :: 판이 실어 간 거예요. 섬이 있는 쪽이 판이 가는 쪽이에요. // So the older the island | the further from the hot spot :: The plate carried it. The old islands lie in the direction of motion.
? 판의 속력은? | 거리의 차이 ÷ 나이의 차이 :: 그래프의 기울기예요. // The plate's speed is | difference in distance ÷ difference in age :: It is the slope of the graph.
? 1 km를 cm로 바꾸면? | 100 000 cm :: 100 km를 백만 년에 가면 1년에 10 cm예요. // 1 km in cm is | 100 000 cm :: 100 km in a million years is 10 cm a year.
#a3
? 배에 짐을 실으면? | 짐의 무게만큼 물을 밀어내고 가라앉아요 :: 땅은 맨틀 위에 떠 있고, 얼음이 짐이에요. // Load a boat and it | sinks, pushing aside water equal to the load :: The land floats on the mantle, and the ice is the load.
? 같은 넓이에서 질량은 무엇으로 견줄까요? | 밀도 × 두께 :: 얼음의 밀도 × 두께 = 맨틀의 밀도 × 가라앉은 깊이예요. // For equal areas, compare masses by | density × thickness :: Ice density × thickness = mantle density × depth sunk.
? 맨틀이 얼음보다 무거우면 가라앉는 깊이는 얼음의 두께보다? | 작아요 :: 적은 부피로도 같은 질량이 되니까요. 답이 3000 m보다 커지면 거꾸로 나눈 거예요. // The mantle is denser than ice, so the depth is | less than the ice thickness :: Less volume gives the same mass. If you get more than 3000 m, you divided the wrong way.
#d1
? 구의 부피는? | 4/3 × π × r³ :: 평균 밀도 = 질량 ÷ 부피예요. kg/m³를 1000으로 나누면 g/cm³예요. // A sphere's volume is | 4/3 × π × r³ :: Mean density = mass ÷ volume. Divide kg/m³ by 1000 for g/cm³.
? 겉의 돌보다 평균이 무거우면 속은? | 평균보다 더 무거워요 :: 가벼운 사과와 무거운 돌이 든 상자의 평균은 둘 사이니까요. // If the average is denser than surface rock, the inside is | denser than the average :: The average lies between the light and the heavy part.
? S파가 못 지나가는 곳은? | 액체 :: S파는 옆으로 흔드는 파동이라 액체에서는 못 가요. 그래프에서 S파가 사라지는 깊이가 핵의 겉이에요. // S-waves cannot pass through | liquid :: They shake sideways. The depth where S vanishes is the top of the core.
? 반지름이 전체의 절반인 공의 부피는? | 8분의 1 :: 비율을 세 번 곱해요. 전체 밀도 = 핵의 몫 × 핵 밀도 + 나머지 몫 × 맨틀 밀도로 놓고 풀어요. // A ball with half the radius has | one eighth of the volume :: Cube the ratio. Then whole density = core share × core density + rest × mantle density.
#d2
? 거리가 같은데 피해가 다르면 무엇이 다를까요? | 땅과 건물 :: 표에서 땅의 종류와 건물의 층수를 함께 봐요. // Same distance, different damage. What differs? | the ground and the buildings :: Read both columns together.
? 15층 건물의 주기는? | 1.5초 :: 층수 × 0.1초예요. 땅의 주기와 같은지 견주어요. // A 15-storey building's period is | 1.5 s :: Storeys × 0.1 s. Compare it with the ground's.
? 그네를 박자에 맞춰 밀면? | 점점 커져요, 공명 :: 땅과 건물의 주기가 같으면 이렇게 돼요. // Pushing a swing in time makes it | grow: resonance :: This happens when ground and building share a period.
? 바닷가에서 젖은 모래를 발로 구르면? | 물이 배어 나오며 물러져요 :: 센 흔들림에서는 모래 전체가 그렇게 되어 건물을 못 받쳐요. // Stamp on wet beach sand and it | oozes water and goes soft :: In strong shaking the whole layer does this and cannot hold buildings.
`);
