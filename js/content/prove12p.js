/* 개념 더 깊이와 수식 완전 풀이: SPH4U. 쓰는 형식은 js/prove.js 첫머리 */
(globalThis.PROVE = globalThis.PROVE || []).push(String.raw`
@sph4u-b
#1
? 벡터를 왜 가로와 세로로 쪼개나요? :: 비스듬한 화살표끼리는 그냥 더할 수 없지만, 가로끼리와 세로끼리는 보통 수처럼 더할 수 있어요. 직각인 두 방향은 서로 영향을 주지 않기 때문이에요. 쪼개기 → 방향별로 더하기 → 다시 합치기, 이 세 단계면 화살표가 몇 개든 풀려요. // Why split vectors into across and up? :: Slanted arrows cannot simply be added, but across parts add like ordinary numbers, and so do up parts, because directions at right angles do not affect each other. Split, add in each direction, recombine: this works for any number of arrows.
= Aₓ = A cos θ, A_y = A sin θ :: 벡터 성분 // Vector components
" 화살표에 옆과 위에서 빛을 비췄을 때 생기는 두 그림자의 길이예요. // The two shadows the arrow casts on the across and up axes.
~pf comp
% cos θ = {Aₓ|A}, sin θ = {A_y|A} :: 화살표 A를 빗변으로 직각삼각형을 그려요. 코사인은 각에 붙은 변 ÷ 빗변, 사인은 마주 보는 변 ÷ 빗변이에요. // Draw a right triangle with arrow A as hypotenuse. Cosine is the side next to the angle ÷ hypotenuse; sine is the opposite side ÷ hypotenuse.
% Aₓ = A cos θ :: 첫 식의 양쪽에 A를 곱해요. // Multiply the first by A.
% A_y = A sin θ :: 둘째 식도 A를 곱해요. // Multiply the second by A.
% Aₓ^2 + A_y^2 = A^2(cos^2 θ + sin^2 θ) = A^2 :: 확인: 제곱해서 더하면 cos²θ + sin²θ = 1이라 원래 길이로 돌아와요. // Check: square and add. Since cos²θ + sin²θ = 1, the original length returns.
> 80 N, 35°: 가로 80 × 0.819 = 66 N, 세로 80 × 0.574 = 46 N이고 √(66² + 46²) = 80 N이에요. // 80 N at 35°: across 80 × 0.819 = 66 N, up 80 × 0.574 = 46 N, and √(66² + 46²) = 80 N.
! 코사인은 '각이 붙어 있는 변'이에요. 각을 세로축에서 쟀다면 cos이 세로가 돼요. 늘 가로가 cos인 것이 아니에요. // Cosine goes with the side touching the angle. If the angle is measured from the vertical, cos gives the vertical part.
= R = √(Rₓ^2 + R_y^2), tan θ = {R_y|Rₓ} :: 성분을 다시 합치기 // Recombining components
" 방향별로 더한 두 합으로 전체 화살표의 길이와 각을 구해요. // Use the two directional sums to find the size and angle of the total arrow.
% Rₓ = Aₓ + Bₓ, R_y = A_y + B_y :: 가로는 가로끼리, 세로는 세로끼리 부호를 살려 더해요. // Add across parts and up parts separately, keeping signs.
% R^2 = Rₓ^2 + R_y^2 :: 두 합이 직각을 이루니 피타고라스 정리예요. // The two sums are at right angles, so use Pythagoras.
% R = √(Rₓ^2 + R_y^2) :: 제곱근을 씌워요. // Take the square root.
% tan θ = {R_y|Rₓ} :: 탄젠트는 마주 보는 변 ÷ 붙은 변이에요. 계산기의 tan⁻¹로 각을 얻어요. // Tangent is opposite ÷ adjacent. Use tan⁻¹ for the angle.
> 동 30 N과 북 40 N: √(900 + 1600) = 50 N, tan⁻¹(40 ÷ 30) = 53°(동에서 북으로). // 30 N east and 40 N north: √(900 + 1600) = 50 N at tan⁻¹(40 ÷ 30) = 53° north of east.
! 가로 합이 음수면 계산기의 각이 반대쪽을 가리켜요. 그림을 그려 방향을 확인해요. // If Rₓ is negative the calculator points the wrong way. Sketch it to check.
, A^2 :: A의 제곱 // A squared
, Bₓ  B_y :: 둘째 벡터의 가로와 세로 // across and up parts of a second vector
#2
? 왜 축을 비탈에 맞춰 기울이나요? :: 물체는 비탈을 따라서만 움직여요. 축을 비탈과 나란하게 잡으면 가속도가 한 축에만 있고, 수직인 쪽은 가속도가 0이라 식이 간단해져요. 축은 사람이 정하는 것이라 답은 어떻게 잡아도 같아요. // Why tilt the axes? :: The object only moves along the slope. Axes along the slope put all the acceleration on one axis and leave 0 on the other, so the equations are simple. Axes are our choice; the answer is the same either way.
= a = g(sin θ − μ cos θ) :: 비탈을 미끄러지는 가속도 // Acceleration down a slope
" 비탈 아래로 당기는 몫에서 마찰이 버티는 몫을 빼요. // The pull down the slope minus what friction holds back.
~pf ramp
% mg → mg sin θ, mg cos θ :: 중력을 비탈과 나란한 몫과 비탈을 누르는 몫으로 나눠요. 비탈이 θ만큼 기울면 중력과 '비탈에 수직인 선' 사이의 각도 θ예요. 마주 보는 변이 나란한 몫이라 sin이에요. // Split gravity into a part along the slope and a part pressing into it. When the slope tilts by θ, the angle between gravity and the line perpendicular to the slope is also θ. The part along the slope is opposite θ, so it takes sin.
% F_N − mg cos θ = 0 :: 비탈에 수직인 쪽: 뜨거나 파고들지 않으니 힘이 비겨요. // Perpendicular to the slope: it neither lifts off nor sinks in, so forces balance.
% F_f = μF_N = μmg cos θ :: 마찰은 수직 항력에 비례해요. 여기서 F_N은 mg가 아니라 mg cos θ예요. // Friction is proportional to the normal force, which here is mg cos θ, not mg.
% mg sin θ − μmg cos θ = ma :: 비탈과 나란한 쪽: 내려가는 쪽을 +로 하고 F = ma를 써요. 마찰은 위쪽이라 −예요. // Along the slope, with downhill as +, use F = ma. Friction points uphill, so −.
% a = g sin θ − μg cos θ = g(sin θ − μ cos θ) :: 모든 항에 m이 있어 지워지고, g를 묶어요. // Every term has m, so it cancels. Factor out g.
> 30°, μ = 0.20: 9.8 × (0.500 − 0.20 × 0.866) = 9.8 × 0.327 = 3.2 m/s². // 30°, μ = 0.20: 9.8 × (0.500 − 0.20 × 0.866) = 9.8 × 0.327 = 3.2 m/s².
* 극단으로 확인해요. θ = 0°면 sin이 0이라 스스로 미끄러지지 않고, θ = 90°면 a = g인 자유 낙하예요. // Test the extremes. At 0° sin is 0, so it will not slide by itself. At 90°, a = g: free fall.
* 일정한 속도로 미끄러지면 a = 0이라 sin θ = μ cos θ, 곧 μ = tan θ예요. 각만 재서 마찰 계수를 구할 수 있어요. // At constant velocity a = 0, so sin θ = μ cos θ and μ = tan θ. You can find μ by measuring an angle.
! 멈춰 있던 물체라면 먼저 mg sin θ가 최대 정지 마찰보다 큰지 봐요. 작으면 움직이지 않으니 a = 0이에요. // If it starts at rest, first check that mg sin θ beats the maximum static friction. If not, a = 0.
, F :: 힘(N) // force (N)
#3
? 원심력은 진짜 힘인가요? :: 도는 차 안에서 몸이 바깥으로 쏠리는 느낌은 몸이 곧게 가려는 관성 때문이에요. 땅에서 보면 바깥으로 미는 힘은 없고, 차 문이 몸을 안쪽으로 밀 뿐이에요. 원심력은 도는 기준틀에서 F = ma를 쓰려고 넣는 가상의 힘이에요. // Is centrifugal force real? :: The outward lean in a turning car is your body trying to go straight. Seen from the ground nothing pushes outward; the door pushes you inward. Centrifugal force is a fictitious force added so F = ma works in the rotating frame.
= a_c = {v^2|r}, F_c = {mv^2|r} :: 구심 가속도와 구심력 // Centripetal acceleration and force
" 속력은 그대로여도 방향이 바뀌니 가속도가 있어요. 그 크기를 닮은 삼각형으로 구해요. // Speed is constant but direction changes, so there is acceleration. Similar triangles give its size.
~pf circ
% 자리의 삼각형: 두 변 r, r, 밑변 ≈ vΔt // position triangle: sides r, r, base ≈ vΔt :: 아주 짧은 Δt 동안 물체는 원을 따라 vΔt만큼 가요. 짧으면 호와 곧은 선이 거의 같아요. 두 반지름 사이의 각을 Δθ라 해요. // In a very short Δt the object moves vΔt along the circle. For a short time the arc is nearly straight. Call the angle between the two radii Δθ.
% 속도의 삼각형: 두 변 v, v, 밑변 Δv // velocity triangle: sides v, v, base Δv :: 속도 화살표 두 개의 꼬리를 한 점에 모아요. 속도는 늘 반지름과 직각이라, 반지름이 Δθ 돌면 속도도 똑같이 Δθ 돌아요. // Put the tails of the two velocity arrows together. Velocity is always at right angles to the radius, so when the radius turns by Δθ, velocity turns by the same Δθ.
% {Δv|v} = {vΔt|r} :: 두 삼각형은 모두 이등변이고 사이 각이 같아 닮았어요. 그래서 밑변 ÷ 옆변의 비가 같아요. // Both triangles are isosceles with the same angle, so they are similar and base ÷ side is equal.
% Δv = {v^2Δt|r} :: 양쪽에 v를 곱해요. // Multiply both sides by v.
% a_c = {Δv|Δt} = {v^2|r} :: 가속도의 뜻대로 Δt로 나누면 Δt가 지워져요. // Divide by Δt, as acceleration means; Δt cancels.
% F_c = ma_c = {mv^2|r} :: 뉴턴의 제2법칙에 넣으면 필요한 알짜힘이에요. Δt가 0에 가까우면 Δv는 v와 직각, 곧 중심 쪽을 향해요. // Newton's second law gives the net force needed. As Δt shrinks, Δv becomes perpendicular to v, pointing to the centre.
> 1200 kg 차가 15 m/s로 반지름 50 m를 돌면 a_c = 225 ÷ 50 = 4.5 m/s², F_c = 1200 × 4.5 = 5400 N이에요. // A 1200 kg car at 15 m/s on a 50 m curve: a_c = 225 ÷ 50 = 4.5 m/s² and F_c = 1200 × 4.5 = 5400 N.
. (m/s)² ÷ m = m²/s² ÷ m = m/s² // (m/s)² ÷ m = m²/s² ÷ m = m/s²
* 속력이 2배면 필요한 힘은 4배, 반지름이 2배면 절반이에요. 빗길 급커브가 위험한 까닭이에요. // Twice the speed needs 4 times the force; twice the radius needs half. This is why sharp wet curves are dangerous.
! F_c를 자유 물체도에 따로 그리지 마세요. 장력, 마찰, 중력처럼 실제로 있는 힘들의 합이 mv²/r이 되는 거예요. // Do not draw F_c as an extra force. The real forces (tension, friction, gravity) add up to mv²/r.
, Δθ ; v^2Δt  v^2 :: 돈 각, 식에 나오는 곱 // the angle turned, and products in the working
#4
? 브레이크를 밟을 때 앞으로 미는 힘은 누가 주나요? :: 아무도 밀지 않아요. 버스가 느려지는데 몸은 하던 대로 계속 가려는 것뿐이에요. 땅에서 보면 관성이고, 버스 안에서 보면 까닭 없는 힘처럼 보여요. // Who pushes you forward when the bus brakes? :: Nobody. The bus slows while your body keeps going. From the ground it is inertia; from inside it looks like a force with no source.
= F_가상 = −ma_틀 // F_fict = −ma_frame :: 가상의 힘 // Fictitious force
" 가속하는 기준틀에서도 F = ma를 쓰려면, 틀의 가속도와 반대인 힘 하나를 더 적어야 해요. // To use F = ma in an accelerating frame, add one extra force opposite to the frame's acceleration.
% a_땅 = a_틀 + a_안 // a_ground = a_frame + a_inside :: 땅에서 본 가속도는 틀의 가속도와 틀 안에서 본 가속도의 합이에요. 움직이는 버스 안에서 걷는 것과 같은 덧셈이에요. // Acceleration seen from the ground is the frame's plus the one seen inside, like walking inside a moving bus.
% F_실제 = ma_땅 = ma_틀 + ma_안 // F_real = ma_ground = ma_frame + ma_inside :: 제2법칙은 땅(관성 기준틀)에서 맞아요. 그 식에 넣어요. // The second law holds in the ground's inertial frame, so substitute there.
% F_실제 − ma_틀 = ma_안 // F_real − ma_frame = ma_inside :: ma_틀을 왼쪽으로 옮겨요. // Move ma_frame to the left.
% F_실제 + F_가상 = ma_안 // F_real + F_fict = ma_inside :: −ma_틀을 '힘 하나'라고 부르면 틀 안에서도 F = ma 모양이 돼요. // Call −ma_frame a force and the law looks like F = ma inside the frame too.
> 버스가 앞으로 2 m/s²로 출발하면 60 kg인 사람은 뒤로 120 N 밀리는 느낌을 받아요. // When a bus accelerates forward at 2 m/s², a 60 kg person feels pushed back with 120 N.
, F_가상 ; F_실제 ; a_틀 ; a_땅 ; a_안 ; ma_틀  ma_땅  ma_안 :: 가상의 힘, 실제 힘, 틀의 가속도, 땅에서 본 가속도, 틀 안에서 본 가속도, 거기에 질량을 곱한 것 // F_fict ; F_real ; a_frame ; a_ground ; a_inside ; ma_frame  ma_ground  ma_inside :: fictitious force, real force, the frame's acceleration, acceleration seen from the ground, acceleration seen from inside, those times mass
= F_N = m(g + a) :: 엘리베이터의 겉보기 무게 // Apparent weight in an elevator
" 체중계는 중력이 아니라 바닥이 미는 힘 F_N을 보여 줘요. // A scale shows the floor's push F_N, not gravity.
% F_N − mg = ma :: 위를 +로 하고 제2법칙을 써요. 위로 가속하면 a는 +예요. // Take up as + and use the second law. Accelerating upward, a is +.
% F_N = mg + ma = m(g + a) :: mg를 옮기고 m을 묶어요. // Move mg over and factor out m.
> 60 kg, 위로 1.5 m/s²: 60 × 11.3 = 678 N. 아래로 1.5 m/s²: 60 × 8.3 = 498 N이에요. // 60 kg, up at 1.5 m/s²: 60 × 11.3 = 678 N. Down at 1.5 m/s²: 60 × 8.3 = 498 N.
* 줄이 끊겨 a = −g면 F_N = 0, 무중량으로 느껴요. 일정한 속도로 오르내릴 때는 a = 0이라 평소와 같아요. // If the cable breaks, a = −g and F_N = 0: weightless. At constant velocity a = 0 and all is normal.
#5
? 놀이공원 원판에서 어느 자리가 가장 힘든가요? :: 모두 같은 시간에 한 바퀴를 도니 주기 T가 같아요. a = 4π²r/T²에서 r이 클수록 커지니 바깥쪽이 힘들어요. v²/r만 보면 r이 클수록 작아질 것 같지만, 바깥은 v도 함께 커져요. // Where on a spinning disc is it hardest to hold on? :: Everyone shares the same period T. In a = 4π²r/T² a larger r means more, so the outside is hardest. v²/r alone suggests the opposite, but v also grows outward.
= a_c = {4π^2r|T^2} = 4π^2rf^2 :: 주기와 진동수로 나타낸 구심 가속도 // Centripetal acceleration from period or frequency
" 속력을 재기 어렵고 한 바퀴 시간만 알 때 써요. // Use it when you know the time for one turn, not the speed.
% v = {2πr|T} :: 한 바퀴의 길이는 원둘레 2πr이고 걸리는 시간은 T예요. 거리 ÷ 시간이에요. // One turn covers the circumference 2πr in time T: distance ÷ time.
% a_c = {v^2|r} = v^2 × {1|r} :: 앞에서 증명한 식이에요. // The formula proved earlier.
% v^2 = {4π^2r^2|T^2} :: 분수의 제곱은 위와 아래를 각각 제곱해요. 2² = 4, π², r², T². // Square top and bottom: 2² = 4, π², r² and T².
% a_c = {4π^2r^2|T^2} × {1|r} = {4π^2r|T^2} :: r²을 r로 나누면 r 하나가 남아요. // r² divided by r leaves one r.
% a_c = 4π^2rf^2 :: f = 1/T니 1/T² = f²이에요. // Since f = 1/T, 1/T² = f².
> r = 4.0 m, T = 4.0 s: 39.5 × 4.0 ÷ 16 = 9.9 m/s²로 중력과 비슷해요. // r = 4.0 m, T = 4.0 s: 39.5 × 4.0 ÷ 16 = 9.9 m/s², about the same as gravity.
. m ÷ s² = m/s² // m ÷ s² = m/s²
! rpm(1분에 몇 바퀴)은 60으로 나눠 Hz로 바꾼 뒤 넣어요. // Convert rpm to Hz by dividing by 60 first.
, r^2 ; T^2 ; v^2 ; 4π^2r^2  4π²r :: 반지름의 제곱, 주기의 제곱, 속력의 제곱, 곱한 것들 // radius squared, period squared, speed squared, products of these

@sph4u-c
#1
? 에너지로 풀 때와 힘으로 풀 때는 어떻게 고르나요? :: 시간이나 가속도를 물으면 힘과 운동 방정식, 속력과 거리만 물으면 에너지가 쉬워요. 용수철처럼 힘이 계속 바뀌면 등가속도 식을 쓸 수 없으니 에너지가 거의 유일한 길이에요. // When should I use energy, and when forces? :: If time or acceleration is asked, use forces and motion. If only speed and distance matter, energy is easier. When the force keeps changing, as with a spring, constant-acceleration equations fail and energy is the way.
= W = ΔE_k :: 일-에너지 정리 // Work–energy theorem
" 알짜힘이 한 일만큼 운동 에너지가 늘거나 줄어요. // Kinetic energy changes by exactly the work the net force does.
% W = FΔd = maΔd :: 알짜힘 F가 한 일에 F = ma를 넣어요. // Work by the net force, with F = ma.
% aΔd = {v₂^2 − v₁^2|2} :: 시간 없는 운동 방정식 v₂² = v₁² + 2aΔd에서 aΔd만 남겨요. // Isolate aΔd in the time-free equation v₂² = v₁² + 2aΔd.
% W = ½mv₂^2 − ½mv₁^2 :: 넣고 m을 두 항에 나눠 줘요. // Substitute and share m between the two terms.
% W = E_(k2) − E_(k1) = ΔE_k :: 나중 운동 에너지 − 처음 운동 에너지예요. // Final minus initial kinetic energy.
> 1000 kg 차가 10에서 20 m/s로: ½ × 1000 × (400 − 100) = 1.5 × 10^5 J. 속력은 10 늘었지만 0에서 10까지의 5.0 × 10^4 J보다 3배 들어요. // A 1000 kg car from 10 to 20 m/s: ½ × 1000 × (400 − 100) = 1.5 × 10^5 J, three times the 5.0 × 10^4 J needed from 0 to 10.
! 힘이 변해도 정리는 맞아요. 길을 잘게 잘라 조각마다 더하면 중간 값이 모두 지워지고 처음과 끝만 남아요. // It holds even for changing forces. Cut the path into small pieces and add: the middle values cancel, leaving only start and end.
, E_(k1)  E_(k2) ; v₂^2  v₁^2 :: 처음과 나중의 운동 에너지, 속도의 제곱 // starting and final kinetic energy, velocities squared
= E_e = ½kx^2 :: 용수철에 저장된 에너지 // Energy stored in a spring
" 당길수록 힘이 커지니, 힘-거리 그래프 아래의 삼각형 넓이로 구해요. // The force grows as you pull, so take the triangle under the force–distance graph.
~pf spring
% F = kx :: 훅의 법칙: 2배 늘리려면 2배의 힘이 들어요. 내가 당기는 힘은 kx, 용수철이 되당기는 힘은 반대라 −kx예요. // Hooke's law: twice the stretch takes twice the force. My pull is kx; the spring pulls back with −kx.
% W = F-x 그래프 아래 넓이 // W = area under the F-x graph :: 힘이 일정하면 넓이는 직사각형 F × x예요. 변하면 얇게 잘라 더하니 역시 넓이예요. // For a constant force the area is the rectangle F × x. If it changes, thin slices add up to the area again.
% W = ½ × x × kx :: 0부터 kx까지 곧게 오르니 밑변 x, 높이 kx인 삼각형이에요. // It rises straight from 0 to kx: a triangle with base x and height kx.
% E_e = ½kx^2 :: x × x = x². 이 일이 용수철에 저장돼요. // x × x = x². This work is stored in the spring.
> k = 40 N/m, x = 0.15 m: ½ × 40 × 0.0225 = 0.45 J. // k = 40 N/m, x = 0.15 m: ½ × 40 × 0.0225 = 0.45 J.
. (N/m) × m² = N·m = J // (N/m) × m² = N·m = J
* 2배 늘리면 에너지는 4배예요. 힘도 2배, 거리도 2배라서예요. // Twice the stretch stores 4 times the energy: twice the force over twice the distance.
! 마지막 힘 kx에 거리 x를 그냥 곱하면 2배로 틀려요. 처음부터 그 힘이 든 것이 아니니까요. // Multiplying the final force kx by x gives double the right answer, because that force was not needed all along.
, kx  x^2 :: 용수철을 당기는 힘, 늘어난 길이의 제곱 // force on the spring, stretch squared
#2
? 더 크게 당겨도 주기가 그대로인 까닭은? :: 멀리 당기면 갈 길이 길어지지만 되당기는 힘도 똑같은 비율로 세져 더 빨리 움직여요. 두 효과가 딱 맞게 지워져 한 번 흔들리는 시간이 같아요. // Why doesn't a bigger pull change the period? :: A bigger pull means a longer path but also a proportionally stronger force and faster motion. The two effects cancel, so each swing takes the same time.
= T = 2π√(m/k) :: 용수철 진자의 주기 // Period of a mass on a spring
" 흔들리는 물체를 '일정하게 도는 점의 그림자'로 보면 원운동의 식으로 주기를 구할 수 있어요. // See the oscillation as the shadow of a point circling steadily, then use circular motion.
~pf shm
% a = −{k|m}x :: 용수철: F = −kx와 F = ma에서 ma = −kx, m으로 나눠요. 가속도가 늘 가운데를 향하고 거리에 비례해요. // Spring: from F = −kx and F = ma, ma = −kx; divide by m. The acceleration always points to the middle and grows with distance.
% a_c = {4π^2|T^2}A :: 반지름 A인 원을 주기 T로 도는 점의 구심 가속도예요. // The centripetal acceleration of a point circling with radius A and period T.
% x = A cos θ, a = −{4π^2|T^2}A cos θ :: 위에서 비춘 그림자의 자리는 A cos θ, 가속도의 그림자도 cos θ배예요. 중심을 향하니 −예요. // The shadow's position is A cos θ, and the acceleration's shadow is also cos θ times. It points to the centre, so −.
% a = −{4π^2|T^2}x :: A cos θ를 x로 바꿔 쓰면, 그림자도 '거리에 비례하고 가운데를 향하는' 가속도예요. 용수철과 똑같은 운동이에요. // Replace A cos θ with x: the shadow's acceleration also grows with distance and points to the middle, just like the spring.
% {k|m} = {4π^2|T^2} :: 두 식이 같은 운동을 나타내니 x 앞의 수가 같아야 해요. // Both describe the same motion, so the numbers in front of x must match.
% T^2 = 4π^2{m|k} :: 양쪽에 T²을 곱하고 m/k를 곱해요. // Multiply both sides by T² and by m/k.
% T = 2π√(m/k) :: 제곱근을 씌워요. √(4π²) = 2π예요. // Take the square root; √(4π²) = 2π.
> m = 0.50 kg, k = 50 N/m: 2π × √0.010 = 6.28 × 0.10 = 0.63 s. // m = 0.50 kg, k = 50 N/m: 2π × √0.010 = 6.28 × 0.10 = 0.63 s.
. kg ÷ (N/m) = kg·m ÷ (kg·m/s²) = s², 제곱근은 s예요. // kg ÷ (N/m) = kg·m ÷ (kg·m/s²) = s², whose square root is s.
* 식에 A가 없어요. 크게 당겨도 주기가 같다는 증명이에요. 질량이 4배면 주기는 √4 = 2배예요. // There is no A in it, which proves the period does not depend on the pull. Four times the mass gives √4 = 2 times the period.
, T^2  4π^2 :: 주기의 제곱, 약 39.5 // the period squared, about 39.5
, a_c  θ :: 구심 가속도, 기울기나 돈 각 // centripetal acceleration, angle of tilt or turn
#3
? 에어백은 충격량을 줄이나요? :: 아니에요. 몸을 멈추는 데 필요한 충격량(운동량의 변화)은 같아요. 에어백은 멈추는 시간을 늘려 힘을 줄여요. FΔt가 일정하면 Δt가 10배일 때 F는 10분의 1이에요. // Does an airbag reduce impulse? :: No. The impulse needed to stop you (your momentum change) is the same. The airbag lengthens the stopping time to cut the force: with FΔt fixed, 10 times Δt means one tenth of F.
= FΔt = Δp :: 충격량과 운동량 // Impulse and momentum
" 힘을 얼마나 오래 주었는지가 운동량을 얼마나 바꾸는지 정해요. // How long a force acts decides how much momentum changes.
% F = ma :: 제2법칙에서 시작해요. // Start from the second law.
% F = m × {v₂ − v₁|Δt} :: 가속도의 뜻을 넣어요. // Put in the meaning of acceleration.
% FΔt = m(v₂ − v₁) :: 양쪽에 Δt를 곱해요. // Multiply both sides by Δt.
% FΔt = mv₂ − mv₁ :: 괄호를 풀면 'mv의 나중 값 − 처음 값'이에요. 그래서 mv에 운동량 p라는 이름을 줄 만해요. // Expanding gives the final mv minus the initial mv, so mv deserves its own name: momentum p.
% FΔt = p₂ − p₁ = Δp :: 왼쪽이 충격량이에요. // The left side is impulse.
> 0.15 kg 공이 +30 m/s로 와서 −40 m/s로 튀면 Δp = 0.15 × (−40 − 30) = −10.5 kg·m/s. 0.0010 s 만에 바뀌면 힘은 10 500 N이에요. // A 0.15 kg ball arriving at +30 m/s and leaving at −40 m/s: Δp = 0.15 × (−40 − 30) = −10.5 kg·m/s. In 0.0010 s the force is 10 500 N.
. N·s = (kg·m/s²) × s = kg·m/s // N·s = (kg·m/s²) × s = kg·m/s
! 튕겨 나오면 부호가 바뀌어 변화가 커져요. 40 − 30 = 10이 아니라 −70이에요. // When it bounces back the sign flips, so the change is large: −70, not 40 − 30 = 10.
, p₁  p₂  mv₁  mv₂ :: 처음과 나중의 운동량 // momentum before and after
#4
? 운동 에너지는 사라지는데 운동량은 왜 늘 보존되나요? :: 운동량은 방향이 있어 두 물체가 주고받은 힘(작용·반작용)이 정확히 지워져요. 에너지는 소리, 열, 찌그러짐 같은 다른 꼴로 바뀔 수 있지만, 운동량이 바뀔 다른 꼴은 없어요. // Why is momentum always conserved when kinetic energy is not? :: Momentum has direction, and the forces the two objects exchange cancel exactly. Energy can turn into sound, heat and dents, but momentum has no other form to turn into.
= m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′ :: 운동량 보존 // Conservation of momentum
" 부딪치기 전의 합과 뒤의 합이 같아요. 뉴턴의 제3법칙에서 바로 나와요. // The total before equals the total after. It follows directly from Newton's third law.
~pf crash
% F₁ = −F₂ :: 부딪치는 동안 서로 미는 힘은 크기가 같고 방향이 반대예요(제3법칙). // During the collision the pushes are equal and opposite (third law).
% F₁Δt = −F₂Δt :: 닿아 있는 시간은 둘에게 똑같으니 양쪽에 같은 Δt를 곱해요. // They touch for the same time, so multiply both by the same Δt.
% Δp₁ = −Δp₂ :: 충격량은 운동량의 변화예요. 한쪽이 잃은 만큼 다른 쪽이 얻어요. // Impulse is change in momentum. What one loses the other gains.
% m₁v₁′ − m₁v₁ = −(m₂v₂′ − m₂v₂) :: 변화를 '나중 − 처음'으로 풀어 써요. ′은 부딪친 뒤예요. // Write each change as final − initial. The ′ means after.
% m₁v₁′ + m₂v₂′ = m₁v₁ + m₂v₂ :: 뒤의 것끼리 왼쪽, 앞의 것끼리 오른쪽으로 모아요. // Collect the after terms on the left and the before terms on the right.
> 2 kg이 6 m/s로 와서 멈춰 있던 4 kg에 붙으면 12 = 6v, v = 2 m/s. 운동 에너지는 36 J에서 12 J로 줄어 24 J이 열과 소리가 됐어요. // 2 kg at 6 m/s sticks to a resting 4 kg: 12 = 6v, v = 2 m/s. Kinetic energy falls from 36 J to 12 J; 24 J became heat and sound.
! 바깥에서 오는 힘이 없거나 아주 짧은 순간일 때만 맞아요. 방향이 반대인 속도에는 −를 붙여요. // It needs no outside force, or a very brief collision. Give opposite velocities a − sign.
, F₁  F₂ ; F₁Δt  F₂Δt :: 첫 물체와 둘째 물체가 받는 힘, 그 충격량 // forces on the first and second objects, and their impulses
, Δp₁  Δp₂ :: 두 물체의 운동량 변화 // momentum changes of the two objects
= v₁ − v₂ = −(v₁′ − v₂′) :: 탄성 충돌에서 가까워지는 속력 = 멀어지는 속력 // Elastic collisions: closing speed = separating speed
" 운동 에너지까지 보존되는 충돌에서는 서로 다가오던 속력 그대로 멀어져요. // If kinetic energy is also conserved, objects separate as fast as they approached.
% m₁(v₁ − v₁′) = m₂(v₂′ − v₂) :: 운동량 보존을 물체별로 모아요. // Rearrange momentum by object.
% m₁(v₁^2 − v₁′^2) = m₂(v₂′^2 − v₂^2) :: 운동 에너지 보존에 2를 곱하고 물체별로 모아요. // Double the kinetic energy equation and rearrange by object.
% v₁ + v₁′ = v₂′ + v₂ :: 둘째 식을 첫째 식으로 나눠요. a² − b² = (a − b)(a + b)라서 (a + b)만 남아요. // Divide the second by the first. Since a² − b² = (a − b)(a + b), only (a + b) is left.
% v₁ − v₂ = −(v₁′ − v₂′) :: 같은 물체가 아니라 같은 때끼리 모아 적어요. // Group by time instead of by object.
> 같은 질량이고 둘째가 멈춰 있으면 첫째는 멈추고 둘째가 그 속도로 나가요. 당구공이 그래요. // With equal masses and the second at rest, the first stops and the second leaves with its velocity, as billiard balls do.
, v₁′  v₂′ ; v₁′^2  v₂′^2  v₁^2  v₂^2 :: 충돌 뒤의 속도, 속도의 제곱 // velocities after the collision, and squared velocities
, a²  b² :: 아무 수의 제곱 // squares of any two numbers
, b :: 감쇠의 세기를 나타내는 상수 // constant for the strength of damping
#5
? 중성미자는 어떻게 '계산으로' 발견됐나요? :: 원자핵이 붕괴할 때 나온 입자들의 운동량과 에너지를 더해 보니 모자랐어요. 1930년 파울리는 보이지 않는 입자가 나머지를 들고 갔다고 했고, 1956년에 정말로 찾았어요. 보존 법칙을 믿은 덕분이에요. // How was the neutrino found by arithmetic? :: Adding the momentum and energy of the particles from a decaying nucleus came up short. In 1930 Pauli said an unseen particle carried the rest, and in 1956 it was detected. Trust in conservation laws paid off.
= Σp_x = Σp_x′, Σp_y = Σp_y′ :: 두 방향의 운동량 보존 // Momentum conservation in two directions
" 비스듬한 충돌도 가로와 세로로 나누면 한 줄 문제 두 개가 돼요. // Split a glancing collision into across and up, and it becomes two one-line problems.
% Σp = Σp′ :: 운동량의 합은 화살표로서 같아요. // The total momentum arrow is the same before and after.
% Σp_x = Σp_x′, Σp_y = Σp_y′ :: 두 화살표가 같으면 가로 그림자도 세로 그림자도 저마다 같아야 해요. // If two arrows are equal, so are their across parts and their up parts.
% p′ = √(p_x′^2 + p_y′^2) :: 두 성분을 피타고라스 정리로 다시 합쳐요. // Recombine the parts with Pythagoras.
> 1000 kg이 동쪽 20 m/s, 1500 kg이 북쪽 10 m/s로 와서 붙으면 p는 동 20 000, 북 15 000이에요. 합은 25 000 kg·m/s, 2500 kg으로 나누면 10 m/s, 방향은 tan⁻¹(15 ÷ 20) = 37°(동에서 북으로)예요. // 1000 kg at 20 m/s east and 1500 kg at 10 m/s north stick together: p is 20 000 east and 15 000 north, 25 000 kg·m/s in all. Divide by 2500 kg: 10 m/s at tan⁻¹(15 ÷ 20) = 37° north of east.
! 속력끼리 더하지 마세요. 꼭 질량을 곱한 운동량을 방향별로 더해요. // Do not add speeds. Add momentum, mass included, in each direction.
, p′ ; Σp  Σp′ ; p_x′  p_y′  p_x′^2  p_y′^2 :: 충돌 뒤의 운동량, 전체 합, 충돌 뒤의 가로·세로 운동량과 그 제곱 // momentum after, the totals, and the across and up parts after with their squares

@sph4u-d
#1
? 우주 정거장에는 정말 중력이 없나요? :: 400 km 높이의 중력은 땅의 90%쯤이에요. 사람과 정거장이 함께 떨어지고 있어 서로 누르지 않으니 떠 있는 것처럼 보여요. 옆으로 아주 빨라서 떨어져도 땅이 둥글게 휘어 닿지 않을 뿐이에요. // Is there really no gravity on the space station? :: At 400 km gravity is still about 90% as strong. Crew and station fall together, so nothing presses and they float. They move sideways so fast that Earth's surface curves away beneath them.
= F = {Gm₁m₂|r^2}, g = {GM|r^2} :: 만유인력과 중력장 // Universal gravitation and gravitational field
" 질량이 클수록 세게, 멀수록 제곱으로 약하게 당겨요. // Larger masses pull harder; the pull weakens with distance squared.
% F ∝ m₁, F ∝ m₂ :: 무게는 물체의 질량에 비례해요. 제3법칙 때문에 물체도 지구를 같은 힘으로 당기니 지구의 질량에도 비례해야 해요. // Weight is proportional to the object's mass. By the third law the object pulls Earth equally, so it must be proportional to Earth's mass too.
% F ∝ {1|r^2} :: 뉴턴은 달로 확인했어요. 달은 지구 반지름의 60배 거리에 있고, 달의 구심 가속도는 0.0027 m/s²로 9.8의 1/3600 = 1/60²이에요. // Newton checked with the Moon: it is 60 Earth radii away, and its centripetal acceleration is 0.0027 m/s², which is 9.8 × 1/3600 = 9.8/60².
% F = {Gm₁m₂|r^2} :: 비례를 등호로 바꾸는 수가 G예요. 1798년 캐번디시의 실험으로 잰 값이 6.67 × 10⁻¹¹ N·m²/kg²이에요. // G is the number that turns ∝ into =. Cavendish's 1798 experiment gives 6.67 × 10⁻¹¹ N·m²/kg².
% mg = {GMm|r^2} :: 물체가 별 M 위에 있으면 무게 mg가 바로 이 힘이에요. // On a planet of mass M, the weight mg is this very force.
% g = {GM|r^2} :: 양쪽을 m으로 나눠요. 그래서 g는 물체와 상관없이 자리마다 정해진 값, 곧 '장'이에요. // Divide by m. So g belongs to the place, not the object: it is a field.
> 지구: 6.67 × 10⁻¹¹ × 5.97 × 10²⁴ ÷ (6.37 × 10⁶)² = 3.98 × 10¹⁴ ÷ 4.06 × 10¹³ = 9.8 N/kg. // Earth: 6.67 × 10⁻¹¹ × 5.97 × 10²⁴ ÷ (6.37 × 10⁶)² = 3.98 × 10¹⁴ ÷ 4.06 × 10¹³ = 9.8 N/kg.
* 땅에서 지구 반지름만큼 올라가면 중심까지 거리가 2배라 g는 1/4이에요. // One Earth radius above the ground, the distance to the centre doubles and g falls to 1/4.
! r은 땅에서의 높이가 아니라 중심에서의 거리예요. 높이에 반지름을 더해요. // r is measured from the centre. Add the planet's radius to the height.
= v = √(GM/r) :: 인공위성의 속력 // Orbital speed
" 중력이 딱 필요한 구심력만큼일 때 원을 그리며 돌아요. // A circular orbit happens when gravity is exactly the centripetal force needed.
% {GMm|r^2} = {mv^2|r} :: 위성에 작용하는 힘은 중력뿐이니 그것이 구심력이에요. // Gravity is the only force, so it is the centripetal force.
% {GM|r^2} = {v^2|r} :: 양쪽을 위성의 질량 m으로 나눠요. // Divide both sides by the satellite's mass m.
% {GM|r} = v^2 :: 양쪽에 r을 곱해요. // Multiply both sides by r.
% v = √(GM/r) :: 제곱근을 씌워요. m이 없으니 무거운 위성도 같은 속력으로 돌아요. // Take the square root. There is no m, so heavy and light satellites orbit alike.
> 400 km 위(r = 6.77 × 10⁶ m): √(3.98 × 10¹⁴ ÷ 6.77 × 10⁶) = √(5.88 × 10⁷) = 7.7 × 10³ m/s. // At 400 km (r = 6.77 × 10⁶ m): √(3.98 × 10¹⁴ ÷ 6.77 × 10⁶) = √(5.88 × 10⁷) = 7.7 × 10³ m/s.
* 멀리 있는 위성일수록 천천히 돌아요. r이 4배면 속력은 절반이에요. // Farther satellites move more slowly: 4 times r gives half the speed.
, GMm  v^2 :: G와 두 질량의 곱, 속력의 제곱 // G times the two masses, speed squared
#2
? 전기장이란 무엇인가요? :: 전하 둘레의 공간에 매겨 둔 '여기 1 C을 놓으면 받을 힘'이에요. 온도 지도에 자리마다 온도가 적힌 것처럼 자리마다 화살표가 있어요. 아직 전하를 놓지 않았어도 장은 있어요. // What is an electric field? :: It labels the space around a charge with the force 1 C would feel at each place. Like a temperature map, every point has a value, here an arrow. The field exists even before you put a charge there.
= F = {kq₁q₂|r^2}, E = {kq|r^2} :: 쿨롱 법칙과 전기장 // Coulomb's law and electric field
" 만유인력과 모양이 똑같고, 질량 대신 전하가 들어가요. // It has the same shape as gravitation, with charge in place of mass.
% F ∝ q₁q₂ :: 쿨롱은 1785년 비틀림 저울로 전하를 절반으로 나누면 힘도 절반이 되는 것을 쟀어요. // In 1785 Coulomb's torsion balance showed that halving a charge halves the force.
% F ∝ {1|r^2} :: 거리를 2배로 하니 힘이 1/4이었어요. 전하에서 나온 선들이 공 모양으로 퍼지고, 공의 겉넓이 4πr²이 r²에 비례해 커지기 때문이라고 볼 수 있어요. // Doubling the distance gave 1/4 the force. Picture lines spreading out over a sphere whose surface 4πr² grows as r².
% F = {kq₁q₂|r^2} :: 비례 상수 k = 8.99 × 10⁹ N·m²/C²이에요. // The constant is k = 8.99 × 10⁹ N·m²/C².
% E = {F|q} = {kq₁q|r^2} ÷ q :: 전기장의 뜻은 1 C이 받는 힘이에요. 시험 전하 q를 놓고 받은 힘을 q로 나눠요. // The field is force per coulomb: place a test charge q and divide its force by q.
% E = {kq₁|r^2} :: q가 지워져요. 장은 놓은 전하가 아니라 장을 만든 전하 q₁과 거리만으로 정해져요. // q cancels. The field depends only on the source charge q₁ and the distance.
> 2.0 μC에서 0.30 m: 8.99 × 10⁹ × 2.0 × 10⁻⁶ ÷ 0.090 = 2.0 × 10⁵ N/C. // 0.30 m from 2.0 μC: 8.99 × 10⁹ × 2.0 × 10⁻⁶ ÷ 0.090 = 2.0 × 10⁵ N/C.
! 크기를 구할 때는 전하의 절댓값을 넣고, 방향은 '같으면 밀고 다르면 당긴다'로 따로 정해요. // Use absolute values for size, then set direction by "like repels, unlike attracts".
, kq₁  kq₁q  q₁q₂ :: k와 전하의 곱 // products of k and the charges
#3
? 전위차(전압)를 높이에 비유하면? :: 높은 곳의 공이 굴러 내려오며 빨라지듯 +전하는 전위가 높은 곳에서 낮은 곳으로 밀려요. 전압은 두 곳의 '높이 차'이고, 전하 1 C이 그만큼 내려가며 얻는 에너지예요. // How is voltage like height? :: A ball rolls down and speeds up; a + charge is pushed from high to low potential. Voltage is the "height difference": the energy each coulomb gains going down.
= W = qΔV, E = {V|d} :: 평행판 사이의 전기장 // Field between parallel plates
" 판 사이에서는 전기장이 어디나 같아서 일 = 힘 × 거리로 간단히 구해요. // The field is the same everywhere between the plates, so work is simply force × distance.
% ΔV = {W|q} → W = qΔV :: 전위차의 뜻은 1 C마다의 일이에요. q를 곱하면 일이에요. // Potential difference means work per coulomb. Multiply by q for work.
% W = Fd = qEd :: 다른 방법으로도 구해요. 전기력 F = qE가 판 사이 거리 d만큼 밀어요. // Find it another way: the force F = qE pushes across the gap d.
% qV = qEd :: 같은 일을 두 번 구했으니 같아요. // Same work, so they are equal.
% E = {V|d} :: q와 d로 나눠요. // Divide by q and d.
> 200 V, 0.010 m: E = 2.0 × 10⁴ V/m. // 200 V across 0.010 m: E = 2.0 × 10⁴ V/m.
. V/m = (J/C)/m = (N·m/C)/m = N/C라서 전기장의 두 단위는 같아요. // V/m = (J/C)/m = (N·m/C)/m = N/C, so the two field units agree.
, qEd  qV  qE  Fd :: 전기력 × 거리, 전하 × 전압, 전기력, 힘 × 거리 // electric force × distance, charge × voltage, electric force, force × distance
= v = √(2qV/m) :: 전압으로 가속된 전하의 속력 // Speed of a charge accelerated by a voltage
" 전기가 해 준 일이 모두 운동 에너지가 돼요. // All the electrical work becomes kinetic energy.
% qV = ½mv^2 :: 멈춰 있던 전하에 일-에너지 정리를 써요. // Work–energy theorem for a charge starting at rest.
% v^2 = {2qV|m} :: 2를 곱하고 m으로 나눠요. // Multiply by 2 and divide by m.
% v = √(2qV/m) :: 제곱근을 씌워요. // Take the square root.
> 전자, 200 V: 2 × 1.60 × 10⁻¹⁹ × 200 ÷ 9.11 × 10⁻³¹ = 7.03 × 10¹³, 제곱근은 8.4 × 10⁶ m/s예요. // An electron, 200 V: 2 × 1.60 × 10⁻¹⁹ × 200 ÷ 9.11 × 10⁻³¹ = 7.03 × 10¹³; the root is 8.4 × 10⁶ m/s.
! 빛의 속력의 10분의 1을 크게 넘는 답이 나오면 상대성 이론의 식을 써야 해요. // If the answer goes well above a tenth of the speed of light, relativity is needed.
, 2qV  v^2  mv^2 :: 2 × 전하 × 전압, 속력의 제곱, 질량 × 속력의 제곱 // 2 × charge × voltage, speed squared, mass × speed squared
#4
? 자기력은 왜 일을 하지 않나요? :: 자기력은 늘 움직이는 방향과 직각이에요. 직각인 힘은 방향만 바꾸고 빠르게도 느리게도 하지 못해요. 그래서 속력이 그대로인 원운동이 돼요. // Why does a magnetic force do no work? :: It is always at right angles to the motion. Such a force turns the particle without speeding or slowing it, so it circles at constant speed.
= F = qvB sin θ :: 움직이는 전하가 받는 자기력 // Magnetic force on a moving charge
" 전하가 크고, 빠르고, 자기장이 셀수록 커요. 자기장과 나란히 가면 0이에요. // Larger for more charge, more speed and stronger field; zero when moving along the field.
% F ∝ q, F ∝ v, F ∝ B :: 하나씩만 바꿔 재면 모두 비례해요. // Change one at a time: each is proportional.
% v_⊥ = v sin θ :: 자기장을 가로지르는 몫만 힘을 받아요. 나란한 몫은 힘을 받지 않아요. // Only the part of the velocity crossing the field counts; the part along it feels nothing.
% F = qvB sin θ :: 1 C이 1 m/s로 수직으로 지날 때 1 N을 받는 자기장을 1 T로 정해서, 비례 상수가 1이에요. // One tesla is defined as the field giving 1 N on 1 C crossing at 1 m/s, so the constant is 1.
, v_⊥ :: 자기장에 수직인 속도의 몫 // the part of velocity at right angles to the field
= r = {mv|qB} :: 자기장 속 원운동의 반지름 // Radius of the circle in a magnetic field
" 자기력이 구심력 역할을 해요. // The magnetic force plays the role of centripetal force.
% qvB = {mv^2|r} :: 직각으로 들어가면 sin 90° = 1이고, 힘은 이것뿐이니 구심력과 같아요. // Entering at right angles, sin 90° = 1, and this is the only force, so it equals the centripetal force.
% qB = {mv|r} :: 양쪽을 v로 나눠요. v²에서 하나가 지워져요. // Divide both sides by v; one v goes from v².
% r = {mv|qB} :: 양쪽에 r을 곱하고 qB로 나눠요. // Multiply by r and divide by qB.
> 전자 8.4 × 10⁶ m/s, B = 0.010 T: 9.11 × 10⁻³¹ × 8.4 × 10⁶ ÷ (1.60 × 10⁻¹⁹ × 0.010) = 4.8 × 10⁻³ m. // An electron at 8.4 × 10⁶ m/s in 0.010 T: 9.11 × 10⁻³¹ × 8.4 × 10⁶ ÷ (1.60 × 10⁻¹⁹ × 0.010) = 4.8 × 10⁻³ m.
* 무거운 입자는 크게 돌아요. 이것으로 원자의 질량을 재는 기계가 질량 분석기예요. // Heavier particles make wider circles. A mass spectrometer uses this to weigh atoms.
, θ :: 두 방향 사이의 각 // angle between the two directions
#5
? 네 힘 가운데 중력이 가장 약한데 왜 우주를 지배하나요? :: 전기력은 +와 −가 섞여 서로 지워지고, 핵력은 원자핵보다 조금만 멀어도 닿지 않아요. 중력은 지워지지 않고 늘 당기기만 하며 멀리까지 닿아서, 물질이 많이 모이면 이겨요. // Gravity is the weakest of the four forces, so why does it rule the universe? :: Electric forces cancel because + and − mix, and nuclear forces do not reach beyond the nucleus. Gravity never cancels, always attracts and reaches far, so it wins when matter piles up.
? 양성자끼리 밀어내는데 원자핵은 왜 안 터지나요? :: 아주 가까운 거리(약 10⁻¹⁵ m)에서는 강한 핵력이 전기력보다 100배쯤 세게 붙잡아요. 중성자는 밀지 않으면서 붙잡는 힘만 보태는 접착제 같은 구실을 해요. 핵이 너무 크면 핵력이 반대쪽까지 닿지 않아 방사성이 돼요. // Protons repel, so why don't nuclei burst? :: Within about 10⁻¹⁵ m the strong force holds roughly 100 times harder than electric repulsion. Neutrons act as glue, adding attraction without repulsion. In very large nuclei the strong force cannot reach across, so they are radioactive.
? 약한 핵력은 무슨 일을 하나요? :: 밀고 당기기보다 입자의 종류를 바꿔요. 중성자를 양성자로 바꾸는 베타 붕괴가 그 일이에요. 태양에서 양성자가 중성자로 바뀌어 핵융합이 시작되는 것도 약한 핵력 덕분이에요. // What does the weak force do? :: Rather than pushing or pulling, it changes particle types. Beta decay, turning a neutron into a proton, is its work. It also turns protons into neutrons in the Sun, which gets fusion started.

@sph4u-e
#1
? 두 빛이 만나 어두워질 수 있나요? :: 네. 한 파동의 마루와 다른 파동의 골이 만나면 합이 0이라 어두워요. 에너지가 사라진 것이 아니라 밝은 무늬 쪽으로 옮겨 간 거예요. 알갱이만으로는 설명할 수 없어서 빛이 파동이라는 증거가 됐어요. // Can two lights make darkness? :: Yes. Where a crest meets a trough the sum is 0 and it is dark. The energy is not lost; it moves to the bright fringes. Particles alone cannot explain this, so it was evidence that light is a wave.
= d sin θ = mλ, Δx = {Lλ|d} :: 영의 이중 슬릿 // Young's double slit
" 두 틈에서 온 빛의 길이 차가 파장의 정수배인 곳이 밝아요. // It is bright wherever the paths from the two slits differ by a whole number of wavelengths.
~pf slit
% 길 차이 = 0, λ, 2λ, … → 밝음 // path difference = 0, λ, 2λ, … → bright :: 차이가 파장의 정수배면 마루와 마루가 만나 커져요. // With whole wavelengths of difference, crests meet crests and add.
% 길 차이 = d sin θ // path difference = d sin θ :: 화면이 아주 멀면 두 빛은 거의 나란히 가요. 위 틈에서 아래 빛에 수선을 내리면 작은 직각삼각형이 생겨요. 빗변은 틈 사이 거리 d, 각은 θ, 마주 보는 변이 더 간 길이라 d sin θ예요. // With a far screen the two rays are nearly parallel. Drop a perpendicular from the top slit onto the lower ray to make a small right triangle. Its hypotenuse is d, its angle θ, and the opposite side is the extra path: d sin θ.
% d sin θ = mλ (m = 0, 1, 2, …) :: 두 줄을 합치면 밝은 무늬의 조건이에요. // Combine the two for bright fringes.
% tan θ = {x|L} :: 큰 직각삼각형을 봐요. 화면까지 거리가 L, 가운데에서 무늬까지가 x예요. // Now the big triangle: L to the screen, x from the centre to the fringe.
% sin θ ≈ tan θ = {x|L} :: 각이 작으면(10° 아래) 사인과 탄젠트가 거의 같아요. 5°에서 0.0872와 0.0875예요. // For small angles (below about 10°) sine and tangent are nearly equal: at 5°, 0.0872 and 0.0875.
% d{x_m|L} = mλ → x_m = {mλL|d} :: 넣고 L을 곱하고 d로 나눠요. // Substitute, multiply by L and divide by d.
% Δx = x_(m+1) − x_m = {Lλ|d} :: 이웃한 두 무늬의 차이는 (m + 1) − m = 1개 몫이에요. m이 없으니 무늬 간격이 모두 같아요. // Neighbouring fringes differ by (m + 1) − m = 1 share. No m is left, so the spacing is even.
> λ = 600 nm, d = 0.20 mm, L = 2.0 m: 2.0 × 6.00 × 10⁻⁷ ÷ 2.0 × 10⁻⁴ = 6.0 × 10⁻³ m = 6.0 mm. // λ = 600 nm, d = 0.20 mm, L = 2.0 m: 2.0 × 6.00 × 10⁻⁷ ÷ 2.0 × 10⁻⁴ = 6.0 × 10⁻³ m = 6.0 mm.
. m × m ÷ m = m. mm와 nm를 먼저 m로 바꿔요. // m × m ÷ m = m. Change mm and nm to m first.
* 틈을 좁히면(d 작게) 무늬가 넓어져요. 빨강(긴 λ)이 파랑보다 넓게 벌어져요. // Closer slits (smaller d) spread the fringes. Red (longer λ) spreads more than blue.
, x ; x_m  x_(m+1) :: 가운데에서 무늬까지 거리, m번째와 그다음 무늬의 자리 // distance from centre to a fringe, positions of the mth and next fringe
, mλ  mλL :: m개의 파장, 거기에 L을 곱한 것 // m wavelengths, and that times L
#2
? 두 스피커 사이를 걸으면 왜 소리가 커졌다 작아지나요? :: 자리마다 두 스피커까지의 거리 차가 달라요. 차가 파장의 정수배면 크게, 반 파장이 남으면 조용해져요. 틈 두 개를 지난 빛과 똑같은 일이에요. // Why does sound rise and fall as you walk between two speakers? :: The difference in distance to the speakers changes with position. Whole wavelengths: loud. Half a wavelength left over: quiet. It is the same as light through two slits.
= ΔL = mλ, ΔL = (m + ½)λ :: 보강과 상쇄의 조건 // Conditions for constructive and destructive interference
" 더 온 길을 파장으로 나눠, 나머지가 0이면 보강, 절반이면 상쇄예요. // Divide the extra path by λ. Remainder 0: they build up. Remainder ½: they cancel.
% λ마다 같은 모양 // the shape repeats every λ :: 파동은 λ만큼 옮기면 자기 자신과 똑같이 겹쳐요. // Shift a wave by λ and it matches itself.
% ΔL = mλ → A + A = 2A :: 정수배 어긋나면 마루가 마루에 맞아 높이가 2배예요. // Off by whole wavelengths, crest meets crest and the height doubles.
% ½λ 옮김 → 위아래가 뒤집힘 // shift by ½λ → upside down :: 반 파장 옮기면 마루가 골 자리에 와요. // Shifted by half a wavelength, crests sit on troughs.
% ΔL = (m + ½)λ → A + (−A) = 0 :: 정수배에 반이 남으면 서로 지워져요. // Whole wavelengths plus a half: they cancel.
> λ = 0.50 m이고 거리 차 1.25 m: 1.25 ÷ 0.50 = 2.5. 반이 남아 조용해요. // λ = 0.50 m and a difference of 1.25 m: 1.25 ÷ 0.50 = 2.5. A half is left over, so it is quiet.
! 두 파원이 같은 박자로 출발했을 때의 규칙이에요. 처음부터 반대로 흔들리면 결과가 뒤바뀌어요. // This assumes the sources start in step. If they start opposite, the results swap.
, ΔL  A  2A  −A :: 길 차이, 파동 하나의 높이, 두 배, 뒤집힌 높이 // path difference, height of one wave, doubled, inverted
#3
? 편광 선글라스는 왜 물 위의 반짝임을 없애나요? :: 수면에서 비스듬히 반사된 빛은 대부분 수평으로 흔들려요. 선글라스는 세로로 흔들리는 빛만 지나게 해 그 반짝임을 막아요. 고개를 옆으로 눕히면 다시 반짝여요. // Why do polarized sunglasses kill glare? :: Light glancing off water vibrates mostly horizontally. The glasses pass only vertical vibration, so the glare is blocked. Tilt your head sideways and it returns.
= I = I₀ cos^2 θ :: 말뤼스 법칙 // Malus's law
" 편광판은 흔들림의 화살표에서 자기 방향의 몫만 지나게 해요. 밝기는 그 제곱이에요. // A polarizer passes only the part of the vibration along its axis. Brightness goes as its square.
% E₀ :: 편광된 빛의 전기장이 흔들리는 크기를 E₀라 해요. 화살표로 볼 수 있어요. // Let E₀ be the size of the electric vibration, drawn as an arrow.
% E = E₀ cos θ :: 화살표와 편광판 축 사이의 각이 θ면 축 방향의 몫은 cos θ배예요. 벡터 성분과 같아요. // With angle θ between the arrow and the axis, the part along the axis is cos θ times, as for any vector component.
% I ∝ E^2 :: 파동이 나르는 에너지는 흔들림 크기의 제곱에 비례해요. 용수철 에너지 ½kx²과 같은 까닭이에요. // The energy of a wave goes as amplitude squared, as in the spring energy ½kx².
% {I|I₀} = {E^2|E₀^2} = cos^2 θ :: 지난 빛과 들어온 빛의 비를 구하면 E₀²이 지워져요. // Take the ratio of passed to incoming; E₀² cancels.
% I = I₀ cos^2 θ :: 양쪽에 I₀를 곱해요. // Multiply by I₀.
> 60°: cos²60° = 0.25라 1/4만 지나가요. 90°면 0으로 완전히 어두워요. // At 60°, cos²60° = 0.25, so a quarter passes. At 90° it is 0: completely dark.
! 전구처럼 편광되지 않은 빛은 첫 판에서 각과 상관없이 절반이 돼요(cos²의 평균이 ½). 말뤼스 법칙은 둘째 판부터 써요. // Unpolarized light, as from a bulb, drops to half at the first sheet whatever the angle (the average of cos² is ½). Use Malus's law from the second sheet on.
, E  E₀ ; E^2  E₀^2 :: 지난 빛과 들어온 빛의 전기장 크기, 그 제곱 // size of the electric vibration after and before, and their squares
, kx² :: 용수철 상수 × 늘어난 길이의 제곱 // spring constant × stretch squared
#4
? 비눗방울 색은 물감이 아닌데 어디서 오나요? :: 얇은 막의 앞면과 뒷면에서 반사된 두 빛이 겹쳐요. 두께에 따라 어떤 색은 커지고 어떤 색은 지워져요. 방울이 흘러내려 두께가 바뀌니 색도 계속 움직여요. // Where do bubble colours come from without dye? :: Light reflecting from the front and back of the thin film overlaps. Depending on thickness, some colours build and others cancel. As the bubble drains, thickness and colours change.
= t = {λ|4n} :: 반사를 없애는 가장 얇은 막 // Thinnest antireflection film
" 막을 왕복한 길이가 막 속 파장의 절반이면 두 반사가 지워져요. // If the round trip in the film is half the wavelength inside it, the two reflections cancel.
~pf film
% 두 반사 모두 뒤집힘 → 서로 비김 // both reflections flip → no net effect :: 빛은 굴절률이 더 큰 물질에 부딪쳐 반사할 때 위아래가 뒤집혀요. 공기 → 막 → 유리로 n이 커지면 앞뒤 반사가 모두 뒤집혀서 차이가 없어요. // Light flips upside down when it reflects off a higher index. With n rising from air to film to glass, both reflections flip, so there is no difference.
% 길 차이 = 2t // path difference = 2t :: 뒷면에서 반사한 빛은 두께 t를 갔다가 돌아와요. // Light from the back surface travels t in and t out.
% λ_막 = {λ|n} // λ_film = {λ|n} :: 막 속에서는 빛이 n배 느려지는데 진동수는 그대로라 파장이 n분의 1이에요. // Inside the film light is n times slower at the same frequency, so its wavelength is n times shorter.
% 2t = ½ × {λ|n} :: 지워지려면 차이가 막 속 파장의 절반이어야 해요. 가장 얇은 경우예요. // To cancel, the difference must be half the wavelength in the film; this is the thinnest case.
% t = {λ|4n} :: 양쪽을 2로 나눠요. // Divide both sides by 2.
> λ = 550 nm, n = 1.38: 550 ÷ 5.52 = 100 nm. // λ = 550 nm, n = 1.38: 550 ÷ 5.52 = 100 nm.
! 비눗방울은 뒷면이 공기라 뒷면 반사는 뒤집히지 않아요. 그때는 같은 두께 λ/4n에서 오히려 밝아져요. 먼저 뒤집힘의 개수를 세요. // In a soap bubble the back is air, so that reflection does not flip. Then t = λ/4n is bright instead. Count the flips first.
, λ_막 :: 막 속의 파장 // λ_film :: wavelength inside the film
#5
? 프리즘은 왜 색을 나누나요? :: 유리 속에서 보라색 빛이 빨간색보다 조금 더 느려요. 느릴수록 더 많이 꺾이니 색마다 다른 각도로 나와요. 색을 만들어 내는 것이 아니라 흰빛 속에 섞여 있던 색을 펼치는 거예요. // Why does a prism split colours? :: In glass violet travels slightly slower than red. Slower light bends more, so each colour leaves at a different angle. The prism does not make colours; it spreads those already mixed in white light.
= λ = {c|f} :: 전자기파의 파장 // Wavelength of electromagnetic waves
" 빛은 1초에 c만큼 가면서 f번 흔들려요. 간 길이를 흔들린 수로 나누면 하나의 길이예요. // In 1 second light goes c and vibrates f times. Distance divided by vibrations gives the length of one.
% c = fλ :: v = fλ에서 속력이 빛의 속력 c예요. // In v = fλ the speed is the speed of light c.
% λ = {c|f} :: 양쪽을 f로 나눠요. // Divide both sides by f.
> FM 100 MHz: 3.00 × 10⁸ ÷ 1.00 × 10⁸ = 3.0 m. 안테나가 길쭉한 까닭이에요. // FM at 100 MHz: 3.00 × 10⁸ ÷ 1.00 × 10⁸ = 3.0 m, which is why antennas are long.
* c가 정해져 있으니 진동수가 클수록 파장은 짧아요. 감마선은 원자보다 짧고 라디오파는 건물만 해요. // c is fixed, so higher frequency means shorter wavelength. Gamma rays are shorter than atoms; radio waves can be as long as buildings.
, f  fλ :: 진동수, 진동수 × 파장 // frequency, frequency × wavelength

@sph4u-f
#1
? 움직이는 시계가 느리다면 그 안의 사람도 느리다고 느끼나요? :: 아니에요. 그 사람에게는 시계도, 심장도, 생각도 함께 느려지니 모두 평소와 같아요. 느려 보이는 것은 바깥에서 비교할 때뿐이에요. // If a moving clock runs slow, does the person with it notice? :: No. Their clock, heart and thoughts all slow together, so everything seems normal. Only a comparison from outside shows it.
= Δt = {Δt₀|√(1 − v²/c²)} :: 시간 지연 // Time dilation
" 빛의 속력이 누구에게나 같다는 약속 하나와 피타고라스 정리만으로 나와요. // It follows from one rule, that light has the same speed for everyone, plus Pythagoras.
~pf clock
% 2h = cΔt₀ → h = {cΔt₀|2} :: 두 거울 사이를 빛이 오르내리는 시계를 우주선에 실어요. 함께 탄 사람에게는 빛이 똑바로 올라갔다 내려와요. 한 번 똑딱하는 시간이 Δt₀예요. // Put a clock on a spaceship in which light bounces between two mirrors. For someone aboard, light goes straight up and down. One tick takes Δt₀.
% 옆으로 간 길 = {vΔt|2}, 빛이 간 길 = {cΔt|2} // sideways = {vΔt|2}, light's path = {cΔt|2} :: 땅에서 보면 우주선이 가는 동안 빛은 비스듬히 올라가요. 길이 더 길지만 빛의 속력은 똑같이 c예요. 그래서 시간 Δt가 더 걸려야 해요. 절반(올라가는 길)만 봐요. // From the ground the ship moves, so light rises on a slant. The path is longer but the speed is still c, so it must take a longer time Δt. Look at the upward half.
% ({cΔt|2})^2 = ({vΔt|2})^2 + ({cΔt₀|2})^2 :: 비스듬한 길이 빗변, 옆으로 간 길과 높이 h가 직각인 두 변이에요. 피타고라스 정리예요. // The slanted path is the hypotenuse; the sideways distance and height h are the legs. This is Pythagoras.
% c^2Δt^2 = v^2Δt^2 + c^2Δt₀^2 :: 제곱을 풀고 모든 항에 4를 곱해요. // Expand the squares and multiply every term by 4.
% (c^2 − v^2)Δt^2 = c^2Δt₀^2 :: v²Δt²을 왼쪽으로 옮기고 Δt²을 묶어요. // Move v²Δt² to the left and factor out Δt².
% (1 − {v²|c²})Δt^2 = Δt₀^2 :: 모든 항을 c²으로 나눠요. // Divide everything by c².
% Δt = {Δt₀|√(1 − v²/c²)} :: 괄호로 나누고 제곱근을 씌워요. // Divide by the bracket and take the square root.
> v = 0.80c: 1 − 0.64 = 0.36, √0.36 = 0.60, Δt = Δt₀ ÷ 0.60 = 1.67Δt₀. 우주선에서 3년이 땅에서는 5년이에요. // v = 0.80c: 1 − 0.64 = 0.36, √0.36 = 0.60, so Δt = Δt₀ ÷ 0.60 = 1.67Δt₀. Three years aboard is five years on the ground.
* 자동차 속도에서는 v²/c²이 0에 가까워 Δt = Δt₀예요. 그래서 평소에 느끼지 못해요. v가 c에 다가가면 분모가 0에 가까워 시간이 끝없이 늘어나요. // At car speeds v²/c² is almost 0 and Δt = Δt₀, so we never notice. As v nears c the bottom nears 0 and the time grows without limit.
! Δt₀는 시계와 함께 움직이는 사람이 한곳에서 잰 시간이에요. 늘 가장 짧아요. // Δt₀ is measured by someone moving with the clock, at one place. It is always the shortest.
= L = L₀√(1 − v²/c²) :: 길이 수축 // Length contraction
" 시간이 다르게 흐르면 같은 속도로 잰 길이도 달라야 앞뒤가 맞아요. // If times differ, lengths measured at the same speed must differ too.
% L₀ = vΔt :: 땅에 멈춰 있는 길의 길이 L₀예요. 땅의 사람은 우주선이 Δt 동안 지나갔다고 재요. // L₀ is the length of a road at rest on the ground. Ground observers see the ship take Δt to cover it.
% L = vΔt₀ :: 우주선의 사람은 길이 같은 속력 v로 지나가는 것을 자기 시계로 Δt₀ 동안 봐요. // Those aboard see the road rush past at the same speed v for Δt₀ on their clock.
% {L|L₀} = {vΔt₀|vΔt} = {Δt₀|Δt} :: 나누면 v가 지워져요. // Divide and v cancels.
% {Δt₀|Δt} = √(1 − v²/c²) :: 방금 증명한 시간 지연에서 나와요. // From the time dilation just proved.
% L = L₀√(1 − v²/c²) :: 양쪽에 L₀를 곱해요. // Multiply by L₀.
> 0.80c로 4.0광년을 가면 우주선에서는 4.0 × 0.60 = 2.4광년이에요. 그래서 2.4 ÷ 0.80 = 3년 만에 도착해요. 위의 3년, 5년과 딱 맞아요. // Travelling 4.0 light-years at 0.80c, those aboard measure 4.0 × 0.60 = 2.4 light-years and arrive in 2.4 ÷ 0.80 = 3 years, matching the 3 and 5 years above.
! 움직이는 방향의 길이만 줄어요. 높이와 너비는 그대로예요. // Only the length along the motion shrinks. Height and width stay the same.
, h ; 2h ; vΔt  cΔt  cΔt₀  vΔt₀ :: 거울 사이 높이, 왕복 거리, 속력 × 시간으로 구한 거리들 // height between mirrors, round trip, and distances from speed × time
, c^2  v^2  Δt^2  Δt₀^2  c^2Δt^2  v^2Δt^2  c^2Δt₀^2 :: 제곱한 것과 그 곱 // squares and their products
, v²/c²  L₀ :: 속력이 빛의 몇 분의 몇인지를 제곱한 것, 멈춰서 잰 길이 // (speed as a fraction of light speed) squared, length measured at rest
#2
? 질량이 에너지로 '바뀐다'는 말은 무슨 뜻인가요? :: 가만히 있는 물체도 질량만큼의 에너지를 품고 있다는 뜻이에요. 핵반응 뒤에 질량을 재 보면 조금 가벼워져 있고, 그 차이에 c²을 곱한 만큼 빛과 운동 에너지가 나와 있어요. // What does "mass turns into energy" mean? :: Even a resting object holds energy in proportion to its mass. After a nuclear reaction the products weigh slightly less, and that difference times c² has come out as light and motion.
= E = mc^2 :: 질량-에너지 동등성 // Mass–energy equivalence
" 상자 안에서 빛을 쏘는 생각 실험으로, 빛이 나른 에너지만큼 질량도 옮겨 갔음을 보여요. // A thought experiment: light fired inside a box carries mass along with its energy.
% p = {E|c} :: 전자기 이론과 실험에서, 에너지 E인 빛은 운동량 E/c를 가져요. 빛도 물체를 살짝 밀어요. // From electromagnetism and experiment, light of energy E has momentum E/c. Light does push things slightly.
% Mv = {E|c} → v = {E|Mc} :: 떠 있는 상자(질량 M)의 왼쪽 벽에서 빛을 쏘면 운동량 보존으로 상자가 뒤로 밀려요. // Fire light from the left wall of a floating box of mass M. By momentum conservation the box recoils.
% Δt = {L|c}, Δx = vΔt = {EL|Mc^2} :: 빛이 길이 L인 상자를 가로지르는 동안 상자는 Δx만큼 뒤로 가고, 빛이 오른쪽 벽에 닿으면 멈춰요. // While light crosses the box of length L, the box moves back Δx, stopping when the light lands.
% mL = MΔx :: 밖에서 민 힘이 없으니 전체의 무게 중심은 그대로여야 해요. 상자가 뒤로 간 만큼 빛이 질량 m을 앞으로 L만큼 옮겼어야 비겨요. // No outside force acted, so the centre of mass cannot move. To balance the box's shift, the light must have carried some mass m forward by L.
% mL = M × {EL|Mc^2} = {EL|c^2} :: Δx를 넣으면 M이 지워져요. // Put in Δx; M cancels.
% m = {E|c^2} → E = mc^2 :: L로 나누고 c²을 곱해요. // Divide by L, multiply by c².
> 1 g이면 0.0010 × (3.00 × 10⁸)² = 9.0 × 10¹³ J이에요. 1 GW 발전소가 하루 넘게(25시간) 만드는 에너지예요. // For 1 g: 0.0010 × (3.00 × 10⁸)² = 9.0 × 10¹³ J, the output of a 1 GW power plant for 25 hours.
. kg × (m/s)² = J // kg × (m/s)² = J
! 짧게 줄인 증명이라 상자가 밀리는 동안의 작은 효과는 무시했어요. 아인슈타인의 더 엄밀한 유도도 같은 결과예요. // This short argument ignores tiny effects of the box's motion. Einstein's stricter derivations give the same result.
, M ; Mv ; Mc  Mc^2  MΔx :: 상자의 질량, 상자의 운동량, 그 곱들 // mass of the box, its momentum, and products
, L ; EL  mL ; vΔt  Δx ; c^2 ; E/c :: 상자의 길이, 그것과의 곱, 상자가 간 거리, 빛의 속력의 제곱, 빛의 운동량 // length of the box, products with it, distance the box moves, light speed squared, momentum of light
, GW :: 10억 와트 // one billion watts
#3
? 빨간빛을 아무리 세게 비춰도 전자가 안 나오는 까닭은? :: 빛은 에너지 덩어리(광자)로 와요. 전자는 광자를 한 번에 하나만 받아요. 덩어리 하나가 전자를 떼기에 모자라면, 모자란 덩어리가 아무리 많이 와도 소용없어요. 1 달러를 넣어야 하는 기계에 10센트를 많이 던져도 안 되는 것과 같아요. // Why can't intense red light free electrons? :: Light comes in packets (photons), and an electron takes one at a time. If one packet is too small, more of them do not help, like a machine that takes only $1 coins however many dimes you offer.
= E_k = hf − W :: 광전 효과 // Photoelectric effect
" 광자 하나의 에너지로 전자를 떼는 값을 치르고, 남은 것이 전자의 운동 에너지예요. // One photon pays the cost of freeing an electron; what is left is the electron's kinetic energy.
~pf photo
% E = hf :: 플랑크와 아인슈타인: 광자 하나의 에너지는 진동수에 비례해요. h = 6.63 × 10⁻³⁴ J·s예요. // Planck and Einstein: a photon's energy is proportional to frequency, with h = 6.63 × 10⁻³⁴ J·s.
% f = {c|λ} → E = {hc|λ} :: c = fλ에서 f를 바꿔 넣으면 파장으로도 쓸 수 있어요. // Using c = fλ to replace f gives a version with wavelength.
% hf = W + E_k :: 에너지 보존: 받은 것 = 떼는 데 쓴 것(일함수 W) + 남은 것. // Energy conservation: received = cost of freeing it (work function W) + left over.
% E_k = hf − W :: 양쪽에서 W를 빼요. 가장 쉽게 떨어진 전자의 최대 운동 에너지예요. // Subtract W. This is the maximum kinetic energy, for the most loosely held electrons.
% hf₀ = W → f₀ = {W|h} :: 겨우 떨어지면 E_k = 0이에요. 이보다 낮은 진동수로는 하나도 나오지 않아요. // Barely freed means E_k = 0. Below this frequency none come out.
> 400 nm 빛은 1240 ÷ 400 = 3.10 eV예요. W = 2.30 eV인 금속이면 E_k = 0.80 eV로 나와요. // Light of 400 nm carries 1240 ÷ 400 = 3.10 eV. From a metal with W = 2.30 eV, electrons leave with E_k = 0.80 eV.
* E_k-f 그래프는 기울기가 h인 직선이에요. 금속을 바꾸면 선이 나란히 옮겨 갈 뿐 기울기는 같아요. // The graph of E_k against f is a line of slope h. Another metal shifts the line but keeps the slope.
! 밝기를 높이면 광자의 수가 늘어 전자가 '많이' 나올 뿐, 하나하나가 빨라지지는 않아요. // Brighter light means more photons and more electrons, not faster ones.
, hf₀  f₀ :: 겨우 떼어 내는 광자의 에너지, 문턱 진동수 // energy of a photon that barely frees an electron, threshold frequency
#4
? 사람도 파동인데 왜 문을 지날 때 퍼지지 않나요? :: 파장이 h ÷ (질량 × 속도)인데 사람은 질량이 너무 커서 10⁻³⁶ m쯤이에요. 원자보다도 어마어마하게 작아 퍼짐을 볼 방법이 없어요. 전자는 아주 가벼워 파장이 원자만 해서 무늬가 보여요. // If people are waves too, why don't we spread out at doorways? :: The wavelength is h ÷ (mass × velocity). For a person it is about 10⁻³⁶ m, far smaller than an atom, so no spreading shows. Electrons are so light that their wavelength is atom-sized and patterns appear.
= λ = {h|mv} :: 드브로이 물질파 // de Broglie wavelength
" 빛에서 맞는 파장과 운동량의 관계를 물질에도 쓴 거예요. // Apply light's link between wavelength and momentum to matter.
% p = {E|c} :: 빛의 운동량이에요. // The momentum of light.
% p = {hf|c} :: 광자의 에너지 E = hf를 넣어요. // Put in the photon energy E = hf.
% p = {h|λ} :: c = fλ에서 f/c = 1/λ예요. // From c = fλ, f/c = 1/λ.
% λ = {h|p} = {h|mv} :: λ만 남기고 물질의 운동량 p = mv를 넣어요. 물질에도 맞는지는 증명한 것이 아니라 드브로이의 대담한 가설(1924)이고, 1927년 전자 회절 실험으로 확인됐어요. // Isolate λ and use p = mv for matter. That it works for matter was not proved but was de Broglie's bold guess (1924), confirmed by electron diffraction in 1927.
> 전자 2.0 × 10⁶ m/s: 6.63 × 10⁻³⁴ ÷ (9.11 × 10⁻³¹ × 2.0 × 10⁶) = 3.6 × 10⁻¹⁰ m로 원자 크기쯤이에요. // An electron at 2.0 × 10⁶ m/s: 6.63 × 10⁻³⁴ ÷ (9.11 × 10⁻³¹ × 2.0 × 10⁶) = 3.6 × 10⁻¹⁰ m, about the size of an atom.
. J·s ÷ (kg·m/s) = (kg·m²/s) ÷ (kg·m/s) = m // J·s ÷ (kg·m/s) = (kg·m²/s) ÷ (kg·m/s) = m
, p  E  f/c  hf :: 운동량, 빛의 에너지, 진동수 ÷ 빛의 속력, 광자의 에너지 // momentum, light energy, frequency ÷ light speed, photon energy
#5
? 쿼크는 왜 따로 볼 수 없나요? :: 쿼크 사이의 힘은 고무줄처럼 멀어질수록 버텨요. 세게 당기면 끊어지는데, 그때 든 에너지가 새 쿼크 짝을 만들어 다시 묶여 버려요. 그래서 늘 둘이나 셋씩 묶인 모습만 보여요. // Why can't we see a single quark? :: The force between quarks holds on like a rubber band as they separate. Pull hard enough to break it and the energy creates a new quark pair, which binds again. We only ever see groups.
? 뮤온은 어떻게 상대성 이론의 증거가 되나요? :: 뮤온은 약 2.2 μs면 사라져요. 빛의 속력으로도 660 m밖에 못 가는데, 15 km 위에서 생긴 것이 땅에서 많이 잡혀요. 빨리 움직이는 뮤온의 시계가 느리게 가서 더 오래 버티기 때문이에요. // How do muons support relativity? :: A muon lasts about 2.2 μs. Even at light speed that is only 660 m, yet many made 15 km up reach the ground. Their fast-moving clocks run slow, so they last longer.
= {2|3} + {2|3} − {1|3} = 1 :: 쿼크로 센 양성자의 전하 // Proton charge from quarks
" 위 쿼크 u는 +⅔, 아래 쿼크 d는 −⅓이에요. 셋을 더하면 우리가 아는 전하가 나와요. // An up quark u has +⅔ and a down quark d has −⅓. Three of them add to the charge we know.
% 양성자 1 = 2u + d // proton 1 = 2u + d :: 양성자는 u 둘과 d 하나예요. 전하를 모르는 수로 두고 식을 세워요. // A proton is two u and one d. Treat the charges as unknowns.
% 중성자 0 = u + 2d // neutron 0 = u + 2d :: 중성자는 u 하나와 d 둘이에요. // A neutron is one u and two d.
% u = −2d :: 둘째 식을 옮겨요. // Rearrange the second.
% 1 = 2 × (−2d) + d = −3d :: 첫째 식에 넣어요. // Substitute into the first.
% d = −{1|3}, u = {2|3} :: −3으로 나누면 d, 그것에 −2를 곱하면 u예요. 분수 전하는 두 입자의 전하가 1과 0이라서 저절로 나와요. // Divide by −3 for d, multiply by −2 for u. The fractions are forced by the charges 1 and 0.
> 양성자: ⅔ + ⅔ − ⅓ = 1. 중성자: ⅔ − ⅓ − ⅓ = 0. // Proton: ⅔ + ⅔ − ⅓ = 1. Neutron: ⅔ − ⅓ − ⅓ = 0.
, u  d ; 2u  2d  3d :: 위 쿼크와 아래 쿼크의 전하, 그 2배와 3배 // charges of the up and down quarks, doubled and tripled
`);
