/* 개념 더 깊이와 수식 완전 풀이: SPH3U. 쓰는 형식은 js/prove.js 첫머리 */
(globalThis.PROVE = globalThis.PROVE || []).push(String.raw`
@sph3u-b
#1
? 거리와 변위는 왜 따로 쓰나요? :: 운동장을 한 바퀴 돌면 다리는 400 m를 걸었지만 자리는 그대로예요. 걸은 길의 길이가 거리(400 m), 처음 자리에서 나중 자리로 그은 화살표가 변위(0 m)예요. 연료나 피로를 따질 때는 거리, 어디에 도착했는지 따질 때는 변위가 필요해요. // Why keep distance and displacement apart? :: Walk one lap of a track and your legs covered 400 m, but you are back where you began. The length walked is distance (400 m). The arrow from start to finish is displacement (0 m). Distance tells you about fuel and tired legs; displacement tells you where you ended up.
? 벡터는 어떻게 더하나요? :: 첫 화살표의 끝에 둘째 화살표의 꼬리를 붙여요. 처음 꼬리에서 마지막 끝까지 그은 화살표가 합이에요. 같은 방향이면 크기를 더하고, 반대면 빼고, 직각이면 아래의 피타고라스 정리를 써요. // How do you add vectors? :: Put the tail of the second arrow on the tip of the first. The arrow from the first tail to the last tip is the sum. Same direction: add the sizes. Opposite: subtract. At right angles: use the Pythagorean theorem below.
= c = √(a^2 + b^2) :: 직각으로 움직인 두 변위의 합 // Adding two displacements at right angles
" 동쪽으로 a, 북쪽으로 b만큼 갔을 때 출발점에서 곧장 잰 길이 c를 구하는 식이에요. // Go a east and b north. This gives c, the straight-line length from the start.
~pf pyth
% (a + b)^2 :: 한 변이 a + b인 큰 정사각형을 그려요. 이것이 큰 정사각형의 넓이예요. // Draw a big square with sides a + b. This is its area.
% 4 × {ab|2} + c^2 :: 네 귀퉁이에 똑같은 직각삼각형(넓이 ab ÷ 2)을 놓으면 가운데에 한 변이 c인 기울어진 정사각형이 남아요. 같은 큰 정사각형의 넓이를 다른 방법으로 센 거예요. // Put the same right triangle (area ab ÷ 2) in each corner. A tilted square with side c is left in the middle. This counts the same big area another way.
% (a + b)^2 = 2ab + c^2 :: 같은 넓이를 두 번 셌으니 서로 같아요. 4 × ab ÷ 2 = 2ab예요. // Both count the same area, so they are equal. 4 × ab ÷ 2 = 2ab.
% a^2 + 2ab + b^2 = 2ab + c^2 :: 왼쪽 괄호를 풀었어요. (a + b)(a + b)를 하나씩 곱하면 a², ab, ba, b²이 나와요. // Expand the left side: (a + b)(a + b) gives a², ab, ba and b².
% a^2 + b^2 = c^2 :: 양쪽에 똑같이 있는 2ab를 빼요. // Subtract 2ab, which appears on both sides.
% c = √(a^2 + b^2) :: 양쪽에 제곱근을 씌워 c만 남겨요. 길이는 음수가 될 수 없어 +만 골라요. // Take the square root to leave c alone. A length cannot be negative, so keep the + root.
> a = 40 m, b = 30 m이면 c² = 1600 + 900 = 2500이고 c = 50 m예요. 실제로 걸은 거리 70 m보다 짧아요. 곧은길이 늘 가장 짧으니 맞는 결과예요. // With a = 40 m and b = 30 m, c² = 1600 + 900 = 2500, so c = 50 m. It is shorter than the 70 m walked, as a straight line should be.
! 두 움직임이 직각일 때만 써요. 비스듬하면 각 화살표를 가로와 세로로 먼저 나눠야 해요. // Use it only when the two moves are at right angles. Otherwise split each arrow into across and up parts first.
, a  b ; c ; ab  ba  a²  b²  c² :: 직각을 이루는 두 변, 빗변, 그 곱과 제곱 // the two sides at the right angle, the hypotenuse, their products and squares
#2
? '가속도가 0'과 '속도가 0'은 어떻게 다른가요? :: 속도 0은 지금 멈춰 있다는 뜻, 가속도 0은 속도가 바뀌지 않는다는 뜻이에요. 고속도로를 일정하게 달리는 차는 속도가 크지만 가속도가 0이에요. 위로 던진 공은 꼭대기에서 속도가 0이지만 가속도는 여전히 아래로 9.8 m/s²예요. // How is zero acceleration different from zero velocity? :: Zero velocity means stopped right now. Zero acceleration means the velocity is not changing. A car at a steady highway speed has a large velocity and zero acceleration. A ball at the top of its flight has zero velocity but still accelerates at 9.8 m/s² downward.
? 음의 가속도는 늘 느려진다는 뜻인가요? :: 아니에요. 부호는 방향만 알려 줘요. 앞을 +로 정했을 때 뒤로(−) 달리면서 가속도도 −이면 뒤쪽으로 점점 빨라져요. 속도와 가속도의 부호가 같으면 빨라지고 다르면 느려져요. // Does negative acceleration always mean slowing down? :: No. The sign only shows direction. If forward is +, an object moving backward (−) with a negative acceleration speeds up backward. Same signs: faster. Opposite signs: slower.
= a = {v₂ − v₁|Δt} :: 평균 가속도 // Average acceleration
" 속도가 바뀐 양을 걸린 초의 수로 똑같이 나눠, 1초의 몫을 구해요. // Share the change in velocity equally among the seconds to find the change in one second.
% Δv = v₂ − v₁ :: 변한 양은 늘 '나중 − 처음'이에요. 용돈이 3천 원에서 8천 원이 됐으면 8 − 3 = 5천 원 늘어난 것과 같아요. // A change is always final minus initial. Money going from $3 to $8 has changed by 8 − 3 = $5.
% {Δv|Δt} :: Δt초 동안 생긴 변화를 Δt로 나누면 1초마다의 변화가 돼요. 사탕 12개를 3명에게 나누면 1명에 4개인 것과 같은 나눗셈이에요. // Divide the change by the seconds it took to get the change per second, just as 12 candies among 3 people is 4 each.
% a = {Δv|Δt} = {v₂ − v₁|Δt} :: 이 '1초의 몫'에 가속도 a라는 이름을 붙였어요. 증명한 것이 아니라 가속도의 뜻을 식으로 적은 거예요. // We name this per-second share a. It is not proved; it is the definition of acceleration written as a formula.
% aΔt = v₂ − v₁ :: 양쪽에 Δt를 곱하면 분모가 사라져요. // Multiply both sides by Δt to clear the bottom of the fraction.
% v₂ = v₁ + aΔt :: 양쪽에 v₁을 더하면 나중 속도를 구하는 식이 돼요. '나중 속도 = 처음 속도 + 그동안 늘어난 속도'라는 말이에요. // Add v₁ to both sides to get the final velocity: the start plus what was gained.
> 4 m/s로 가던 자전거가 3초 뒤 10 m/s면 a = (10 − 4) ÷ 3 = 2 m/s²예요. 되짚으면 4 → 6 → 8 → 10으로 1초마다 2씩 늘어 맞아요. // A bike going from 4 m/s to 10 m/s in 3 s has a = (10 − 4) ÷ 3 = 2 m/s². Check: 4 → 6 → 8 → 10, up by 2 each second.
. (m/s) ÷ s = m/s². s로 두 번 나눴다는 표시일 뿐, '제곱한 초'라는 특별한 시간이 있는 것은 아니에요. // (m/s) ÷ s = m/s². It only records dividing by seconds twice; there is no special "square second".
* 같은 변화가 절반의 시간에 일어나면 분모가 절반이라 가속도는 2배가 돼요. // The same change in half the time halves the bottom, so the acceleration doubles.
#3
? 식이 다섯 개나 되는 까닭은? :: 등가속도 운동에는 v₁, v₂, a, Δt, Δd 다섯 양이 나와요. 식마다 그 가운데 하나씩 빠져 있어요. 문제에 나오지도 않고 묻지도 않는 양을 찾아, 그것이 빠진 식을 고르면 돼요. // Why so many equations? :: Uniform acceleration involves five quantities: v₁, v₂, a, Δt and Δd. Each equation leaves one of them out. Find the quantity that is neither given nor asked for, and pick the equation without it.
? 다 외워야 하나요? :: a의 뜻과 '그래프 아래 넓이 = 변위'만 알면 나머지는 모두 만들 수 있어요. 아래에서 하나씩 만들어 봐요. // Must I memorize them all? :: No. From the meaning of a and "area under the graph = displacement" you can build the rest, as shown below.
= Δd = {v₁ + v₂|2} Δt :: 평균 속도로 구하는 변위 // Displacement from the average velocity
" 속도가 고르게 변할 때, 처음과 나중의 딱 가운데 속도로 내내 달린 것과 같은 거리를 가요. // When velocity changes steadily, you travel as far as if you had held the middle velocity all along.
~pf area
% 변위 = 속도 × 시간 = 그래프 아래 넓이 // displacement = velocity × time = area under the graph :: 속도가 일정하면 v-t 그래프 아래는 높이 v, 너비 Δt인 직사각형이라 넓이가 바로 변위예요. 속도가 변해도 시간을 아주 잘게 자르면 얇은 직사각형들의 합이라 똑같이 넓이예요. // At constant velocity the region under the v-t graph is a rectangle, height v and width Δt, so its area is the displacement. If velocity changes, slice time very thin: the slices are thin rectangles, and their total is still the area.
% 사다리꼴 넓이 = {(윗변 + 아랫변) × 높이|2} // area of a trapezoid = {(sum of parallel sides) × width|2} :: 속도가 v₁에서 v₂로 곧게 오르면 선 아래 모양은 사다리꼴이에요. 나란한 두 변이 v₁과 v₂, 그 사이의 폭이 Δt예요. // A straight rise from v₁ to v₂ makes a trapezoid. Its parallel sides are v₁ and v₂, and the width between them is Δt.
% Δd = {v₁ + v₂|2} Δt :: 이름을 바꿔 넣으면 끝이에요. (v₁ + v₂) ÷ 2가 바로 평균 속도예요. // Substitute the names. (v₁ + v₂) ÷ 2 is the average velocity.
> 4 m/s에서 10 m/s까지 3초: 평균 7 m/s × 3 s = 21 m. // From 4 m/s to 10 m/s in 3 s: average 7 m/s × 3 s = 21 m.
= Δd = v₁Δt + ½aΔt^2 :: 나중 속도 없이 구하는 변위 // Displacement without the final velocity
" 처음 속도로 그냥 갔을 거리에, 빨라진 덕분에 더 간 거리를 보태요. // The distance you would cover at the starting velocity, plus the extra from speeding up.
% Δd = {v₁ + v₂|2} Δt :: 방금 만든 식에서 시작해요. 문제가 v₂를 알려 주지 않으니 v₂를 없애는 것이 목표예요. // Start from the last result. We are not told v₂, so the goal is to remove it.
% v₂ = v₁ + aΔt :: 가속도의 뜻에서 나온 식이에요. v₂를 다른 양으로 바꿔 쓸 수 있어요. // From the meaning of acceleration. It lets us write v₂ in other terms.
% Δd = {v₁ + (v₁ + aΔt)|2} Δt :: v₂ 자리에 v₁ + aΔt를 그대로 끼워 넣어요(대입). // Put v₁ + aΔt in place of v₂ (substitution).
% Δd = {2v₁ + aΔt|2} Δt :: v₁이 두 개이니 2v₁이에요. // There are two v₁, making 2v₁.
% Δd = (v₁ + ½aΔt) Δt :: 분자의 두 항을 각각 2로 나눠요. 2v₁ ÷ 2 = v₁, aΔt ÷ 2 = ½aΔt. // Divide each term on top by 2: 2v₁ ÷ 2 = v₁ and aΔt ÷ 2 = ½aΔt.
% Δd = v₁Δt + ½aΔt^2 :: 괄호 밖의 Δt를 두 항에 모두 곱해요. Δt × Δt = Δt²이에요. // Multiply both terms by the Δt outside. Δt × Δt = Δt².
> v₁ = 4, a = 2, Δt = 3이면 4 × 3 + ½ × 2 × 9 = 12 + 9 = 21 m. 앞의 식과 같은 답이에요. 12는 그래프 아래 직사각형, 9는 그 위 삼각형의 넓이예요. // With v₁ = 4, a = 2, Δt = 3: 4 × 3 + ½ × 2 × 9 = 12 + 9 = 21 m, the same answer. The 12 is the rectangle under the graph and the 9 is the triangle on top.
. v₁Δt는 (m/s) × s = m, aΔt²은 (m/s²) × s² = m. 둘 다 m라서 더할 수 있어요. // v₁Δt is (m/s) × s = m and aΔt² is (m/s²) × s² = m. Both are metres, so they can be added.
* 멈춘 상태(v₁ = 0)에서 출발하면 Δd = ½aΔt²이에요. 시간이 2배면 거리는 2² = 4배예요. // From rest (v₁ = 0), Δd = ½aΔt². Double the time and you go 2² = 4 times as far.
= v₂^2 = v₁^2 + 2aΔd :: 시간 없이 구하는 나중 속도 // Final velocity without time
" 시간을 모를 때 속도, 가속도, 거리만 이어 줘요. 브레이크를 밟고 멈추는 거리를 구할 때 써요. // Links velocity, acceleration and distance when time is unknown, for example stopping distance.
% Δt = {v₂ − v₁|a} :: a = (v₂ − v₁) ÷ Δt에서 Δt만 남겨요. 양쪽에 Δt를 곱하고 a로 나누면 돼요. // From a = (v₂ − v₁) ÷ Δt, isolate Δt: multiply by Δt, then divide by a.
% Δd = {v₁ + v₂|2} × {v₂ − v₁|a} :: 평균 속도 식의 Δt 자리에 넣어 시간을 없애요. // Substitute into the average-velocity equation to remove time.
% Δd = {(v₂ + v₁)(v₂ − v₁)|2a} :: 분수끼리 곱할 때는 위는 위끼리, 아래는 아래끼리 곱해요. // Multiply fractions: tops together, bottoms together.
% (v₂ + v₁)(v₂ − v₁) = v₂^2 − v₁^2 :: 풀어 보면 v₂² − v₂v₁ + v₁v₂ − v₁²이고, 가운데 두 항이 서로 지워져요. // Expanding gives v₂² − v₂v₁ + v₁v₂ − v₁², and the two middle terms cancel.
% 2aΔd = v₂^2 − v₁^2 :: 양쪽에 2a를 곱해 분모를 없애요. // Multiply both sides by 2a to clear the bottom.
% v₂^2 = v₁^2 + 2aΔd :: 양쪽에 v₁²을 더해요. // Add v₁² to both sides.
> 4² + 2 × 2 × 21 = 16 + 84 = 100이고 √100 = 10 m/s. 앞에서 본 나중 속도와 같아요. // 4² + 2 × 2 × 21 = 16 + 84 = 100 and √100 = 10 m/s, the final velocity used before.
* 완전히 멈추면(v₂ = 0) 거리 = v₁² ÷ (2 × 느려지는 정도)예요. 속력이 2배면 멈추는 거리는 4배라서 과속이 위험해요. // Coming to rest (v₂ = 0), distance = v₁² ÷ (2 × deceleration). Twice the speed needs four times the distance, which is why speeding is dangerous.
! 세 식 모두 가속도가 일정할 때만 맞아요. 넓이를 사다리꼴로 본 순간 그 조건을 썼어요. // All three need constant acceleration. We used that when we called the area a trapezoid.
#4
? 옆으로 움직이는데 왜 떨어지는 시간은 그대로인가요? :: 중력은 아래로만 당겨요. 옆 방향으로는 미는 힘이 없으니(공기 저항 무시) 옆 속도는 떨어지는 일에 끼어들지 못해요. 같은 높이에서 하나는 놓고 하나는 옆으로 던지면 두 공이 동시에 땅에 닿아요. // Why does moving sideways not change the fall time? :: Gravity pulls only downward. Nothing pushes sideways (ignoring air), so sideways velocity plays no part in the fall. Drop one ball and throw another level from the same height: they land together.
= y = ½gt^2, x = vₓt :: 수평으로 던진 물체의 세로와 가로 // Down and across for a level throw
" 한 운동을 두 줄로 나눠 적어요. 세로는 자유 낙하, 가로는 일정한 속도예요. 둘을 잇는 것은 같은 시간 t뿐이에요. // Write one motion as two lines: free fall downward, constant velocity across. The only link is the shared time t.
~pf proj
% Δd = v₁Δt + ½aΔt^2 :: 앞에서 만든 식이에요. 세로와 가로에 따로따로 써요. // The equation built earlier. Use it separately for down and across.
% y = 0 × t + ½gt^2 = ½gt^2 :: 세로: 옆으로 던졌으니 처음에 아래로 가는 속도는 0이고, 가속도는 g예요. // Down: thrown level, so the starting downward velocity is 0 and the acceleration is g.
% x = vₓt + ½ × 0 × t^2 = vₓt :: 가로: 미는 힘이 없으니 가속도가 0이라 뒤 항이 사라져요. // Across: no force, so acceleration is 0 and the second term vanishes.
% t^2 = {2y|g} :: 세로 식의 양쪽에 2를 곱하고 g로 나눠요. // Multiply the downward equation by 2 and divide by g.
% t = √(2y/g) :: 제곱근을 씌우면 떨어지는 시간이에요. 식 안에 vₓ가 없다는 것이 '옆 속도는 상관없다'의 증명이에요. // Take the square root for the fall time. There is no vₓ in it, which proves that sideways velocity does not matter.
% x = vₓ√(2y/g) :: 그 시간을 가로 식에 넣으면 얼마나 멀리 가는지 나와요. // Put that time into the across equation to get the range.
> 높이 20 m에서 15 m/s로 던지면 t = √(40 ÷ 9.8) = 2.02 s, x = 15 × 2.02 = 30 m예요. // From 20 m up at 15 m/s: t = √(40 ÷ 9.8) = 2.02 s and x = 15 × 2.02 = 30 m.
. m ÷ (m/s²) = s²이고 √(s²) = s. 시간이 맞아요. // m ÷ (m/s²) = s² and √(s²) = s, a time, as it should be.
* 높이가 4배면 시간은 √4 = 2배예요. t = x ÷ vₓ를 y 식에 넣으면 y가 x²에 비례하는데, 이런 곡선이 포물선이에요. // Four times the height gives √4 = 2 times the time. Putting t = x ÷ vₓ into y shows y grows as x², and that curve is a parabola.
, y  x :: 떨어진 높이, 옆으로 간 거리 // height fallen, distance across
#5
? 속도계는 어떤 속도를 보여 주나요? :: 바로 지금의 순간 속도예요. 평균 속도는 전체 변위를 전체 시간으로 나눈 값이라, 중간에 쉬었는지 빨리 달렸는지는 알려 주지 않아요. // Which velocity does a speedometer show? :: The instantaneous one, right now. Average velocity is total displacement over total time, so it hides stops and sprints.
= v = {Δd|Δt} :: 평균 속도에서 순간 속도로 // From average to instantaneous velocity
" 시간을 재는 구간을 점점 줄이면 평균 속도가 그 순간의 속도에 다가가요. // Shrink the time interval and the average velocity closes in on the velocity at that instant.
% d = t^2 :: 예로 t초 뒤의 자리가 t² m인 물체를 봐요. t = 3초일 때의 속도를 알고 싶어요. // Take an object whose position after t seconds is t² metres. We want its velocity at t = 3 s.
% {4^2 − 3^2|1} = {16 − 9|1} = 7 :: 3초에서 4초까지, 1초 동안의 평균은 7 m/s예요. // From 3 s to 4 s, the average over 1 s is 7 m/s.
% {3.1^2 − 3^2|0.1} = {0.61|0.1} = 6.1 :: 구간을 0.1초로 줄이면 6.1 m/s예요. // Shrink the interval to 0.1 s: 6.1 m/s.
% {3.01^2 − 3^2|0.01} = {0.0601|0.01} = 6.01 :: 0.01초로 줄이면 6.01 m/s. 6에 점점 다가가요. // At 0.01 s it is 6.01 m/s, closing in on 6.
% {(3 + h)^2 − 3^2|h} = {6h + h^2|h} = 6 + h :: 구간을 글자 h로 두면 까닭이 보여요. h가 0에 가까워지면 6만 남아요. 그래서 3초일 때의 순간 속도는 6 m/s예요. // Call the interval h to see why. As h shrinks toward 0 only 6 is left, so the velocity at 3 s is 6 m/s.
> 그래프로 보면 두 점을 잇는 선의 기울기가 평균 속도, 두 점이 겹칠 만큼 가까워졌을 때의 접선 기울기가 순간 속도예요. // On a graph, the slope of the line joining two points is the average velocity. When the points nearly merge, the slope of the tangent is the instantaneous velocity.
, d  h :: 자리, 아주 짧은 시간 구간 // position, a very short time interval

@sph3u-c
#1
? 제1법칙은 제2법칙에서 나오나요? :: F = ma에 F = 0을 넣으면 a = 0이라 '힘이 없으면 속도가 그대로'가 나와요. 그래도 따로 두는 까닭은, 흔들리지 않는 관찰자가 있다는 것을 먼저 약속해야 제2법칙을 쓸 수 있기 때문이에요. // Does the first law follow from the second? :: Put F = 0 into F = ma and a = 0, so velocity stays the same. It is still stated separately because we must first agree on a non-accelerating observer before the second law can be used.
? 작용과 반작용은 왜 서로 지워지지 않나요? :: 두 힘은 서로 다른 물체에 작용해요. 내가 벽을 미는 힘은 벽에, 벽이 나를 미는 힘은 나에게 작용해요. 한 물체의 힘만 더하니 둘을 함께 더할 일이 없어요. // Why don't action and reaction cancel? :: They act on different objects. My push acts on the wall; the wall's push acts on me. We only add forces on one object, so the two are never added together.
= F = ma :: 뉴턴의 제2법칙 // Newton's second law
" 알짜힘이 클수록 빨리 속도가 변하고, 질량이 클수록 버텨요. // A larger net force changes velocity faster; a larger mass resists more.
% a ∝ F :: 수레를 같은 질량으로 두고 힘을 2배, 3배로 하면 가속도도 2배, 3배가 돼요. 실험으로 찾은 사실이에요. // Keep the cart's mass the same: double or triple the force and the acceleration doubles or triples. This is found by experiment.
% a ∝ {1|m} :: 같은 힘으로 질량을 2배, 3배로 하면 가속도는 ½, ⅓이 돼요. // Keep the force the same: double or triple the mass and the acceleration falls to ½ or ⅓.
% a ∝ {F|m} :: 두 결과를 한 줄로 모아요. F는 위로, m은 아래로 가요. // Combine both results in one line: F on top, m below.
% F = k × ma :: 비례한다는 말은 어떤 수 k를 곱하면 같아진다는 뜻이에요. 양쪽에 m을 곱해 옮겨 적었어요. // "Proportional" means equal after multiplying by some number k. We also multiplied both sides by m.
% 1 N = 1 kg × 1 m/s^2 → k = 1 :: 힘의 단위 N을 '1 kg을 1 m/s²로 가속시키는 힘'이라고 정했어요. 그러면 1 = k × 1 × 1이라 k = 1이에요. // The newton is defined as the force that gives 1 kg an acceleration of 1 m/s². Then 1 = k × 1 × 1, so k = 1.
% F = ma :: k = 1이라 쓸 필요가 없어졌어요. // With k = 1 we can leave it out.
> 10 kg 상자를 30 N으로 밀면 a = 30 ÷ 10 = 3 m/s²예요. 1초마다 3 m/s씩 빨라져요. // Push a 10 kg box with a net 30 N: a = 30 ÷ 10 = 3 m/s², gaining 3 m/s each second.
. kg × m/s² = N // kg × m/s² = N
! F는 모든 힘을 더한 알짜힘이에요. 내가 미는 힘 하나만 넣으면 틀려요. // F is the net force, all forces added. Using only your own push gives a wrong answer.
, k :: 비례 상수, 비례를 등호로 바꿔 주는 수 // constant of proportionality, the number that turns ∝ into =
#2
? 자유 물체도에는 무엇을 그리나요? :: 물체 하나만 점이나 상자로 그리고, 그 물체를 '밀거나 당기는' 것만 화살표로 그려요. 물체가 남에게 주는 힘, 속도, 가속도는 힘이 아니니 그리지 않아요. 닿은 것마다 하나씩 묻고(바닥? 줄? 손?), 마지막에 중력을 더하면 빠뜨리지 않아요. // What goes on a free-body diagram? :: Draw one object as a dot or box, with an arrow for each thing pushing or pulling on it. Leave out forces it exerts on others, velocity and acceleration. Ask about each thing it touches (floor? rope? hand?), then add gravity.
= ΣF = ma :: 힘을 방향별로 더하기 // Adding forces by direction
" 가로 힘과 세로 힘은 서로 간섭하지 않으니 F = ma를 방향마다 한 번씩 써요. // Horizontal and vertical forces do not interfere, so use F = ma once in each direction.
% ΣF_y = F_N − mg :: 위를 +로 정해요. 바닥이 미는 F_N은 위(+), 중력 mg는 아래(−)예요. // Choose up as +. The floor's push F_N is up (+) and gravity mg is down (−).
% F_N − mg = m × 0 :: 상자가 뜨지도 가라앉지도 않으니 세로 가속도는 0이에요. // The box neither rises nor sinks, so its vertical acceleration is 0.
% F_N = mg :: 양쪽에 mg를 더해요. 평평한 바닥에서 수직 항력이 무게와 같은 까닭이에요. 늘 그런 것이 아니라 이 조건에서 나온 결과예요. // Add mg to both sides. This is why the normal force equals weight on a level floor. It is a result of these conditions, not a rule.
% ΣF_x = F − F_f = ma :: 가로: 미는 힘은 +, 마찰은 반대라 −예요. // Horizontal: the push is + and friction opposes it, so −.
% a = {F − F_f|m} :: 양쪽을 m으로 나누면 가속도예요. // Divide by m to get the acceleration.
> m = 10 kg, F = 50 N, F_f = 20 N이면 a = (50 − 20) ÷ 10 = 3 m/s²이고, F_N = 10 × 9.8 = 98 N이에요. // m = 10 kg, F = 50 N, F_f = 20 N: a = (50 − 20) ÷ 10 = 3 m/s², and F_N = 10 × 9.8 = 98 N.
, ΣF_y  ΣF_x :: 세로 힘의 합, 가로 힘의 합 // sum of vertical forces, sum of horizontal forces
, F_f  F_N :: 마찰력, 수직 항력(바닥이 미는 힘) // friction, normal force (the floor's push)
#3
? 질량과 무게는 어떻게 다른가요? :: 질량(kg)은 물체를 이루는 양이고 어디서나 같아요. 무게(N)는 그 질량을 별이 당기는 힘이라 장소마다 달라요. 달에서는 g가 1.6 N/kg이라 무게가 6분의 1쯤으로 줄지만, 밀 때 느끼는 묵직함(질량)은 그대로예요. // How do mass and weight differ? :: Mass (kg) is how much matter there is and is the same everywhere. Weight (N) is the pull on that mass and depends on place. On the Moon g is 1.6 N/kg, so weight drops to about one sixth, but the object is just as hard to push sideways.
= F_g = mg :: 무게 // Weight
" 1 kg마다 9.8 N씩 당겨지니, kg의 수를 곱해요. // Every kilogram is pulled with 9.8 N, so multiply by the number of kilograms.
% a = g = 9.8 m/s^2 :: 공기가 없으면 무엇이든 같은 가속도로 떨어져요. 재 보면 9.8 m/s²예요. // Without air, everything falls with the same acceleration, measured as 9.8 m/s².
% F = ma :: 떨어지는 물체에 제2법칙을 써요. 이때 힘은 중력 하나뿐이에요. // Apply the second law to a falling object. Gravity is the only force.
% F_g = mg :: F를 F_g로, a를 g로 바꿔 넣었어요. // Replace F with F_g and a with g.
% g = {F_g|m} = 9.8 N/kg :: m으로 나누면 g는 '1 kg이 받는 힘'이기도 해요. // Dividing by m shows that g is also the force on each kilogram.
> 60 kg인 사람: 지구 60 × 9.8 = 588 N, 달 60 × 1.6 = 96 N이에요. // A 60 kg person: 60 × 9.8 = 588 N on Earth and 60 × 1.6 = 96 N on the Moon.
. 1 N/kg = 1 (kg·m/s²)/kg = 1 m/s². 그래서 두 단위는 같은 말이에요. // 1 N/kg = 1 (kg·m/s²)/kg = 1 m/s², so the two units mean the same thing.
! 가만히 놓인 물체도 무게는 mg예요. 떨어지는 경우로 유도했지만 지구가 당기는 힘은 멈춰 있어도 그대로예요. // A resting object also weighs mg. We used falling to derive it, but Earth pulls just as hard when the object is still.
#4
? 멈춰 있을 때와 미끄러질 때 마찰은 왜 다른가요? :: 정지 마찰은 미는 힘에 맞춰 커지며 버티다가 한계를 넘으면 미끄러져요. 미끄러지기 시작하면 표면이 서로 깊이 맞물릴 틈이 없어 대개 조금 약해져요. 그래서 상자는 처음 움직일 때가 가장 힘들어요. // Why is friction different at rest and in motion? :: Static friction grows to match your push until it reaches a limit. Once sliding, surfaces have less time to settle into each other, so friction is usually a little weaker. That is why starting a box moving is the hardest part.
= F_f = μF_N :: 마찰력 // Friction
" 마찰은 두 면을 누르는 힘의 몇 분의 몇이에요. 그 비율이 μ예요. // Friction is a fraction of the force pressing the surfaces together. That fraction is μ.
% F_f ∝ F_N :: 상자에 짐을 얹어 누르는 힘을 2배로 하면 끄는 데 드는 힘도 2배예요. 수없이 재서 얻은 경험 법칙이에요. // Load the box to double the pressing force and the pull needed also doubles. It is a rule found by many measurements.
% {F_f|F_N} = μ :: 비례하면 나눈 값이 늘 같아요. 그 값에 마찰 계수 μ라는 이름을 붙여요. // If two things are proportional, their ratio is constant. Call it μ, the coefficient of friction.
% F_f = μF_N :: 양쪽에 F_N을 곱해요. // Multiply both sides by F_N.
% F_f = μmg :: 평평한 바닥이고 위아래로 당기는 다른 힘이 없을 때만 F_N = mg를 넣을 수 있어요. // Only on a level floor with no other vertical pull may you replace F_N with mg.
% a = {−μmg|m} = −μg :: 밀지 않고 미끄러지는 물체에 F = ma를 쓰면 질량이 지워져요. 무거운 차나 가벼운 차나 같은 길에서 비슷하게 멈추는 까닭이에요. // For a sliding object with no push, F = ma gives this and mass cancels. That is why heavy and light cars stop in similar distances on the same road.
> μ = 0.30, 10 kg이면 F_f = 0.30 × 98 = 29 N, 미끄러지며 느려지는 정도는 0.30 × 9.8 = 2.9 m/s²예요. // With μ = 0.30 and 10 kg: F_f = 0.30 × 98 = 29 N, and it slows at 0.30 × 9.8 = 2.9 m/s².
. N ÷ N이라 μ에는 단위가 없어요. // N ÷ N, so μ has no unit.
! 정지 마찰은 F_f ≤ μ_sF_N이에요. 등호는 막 미끄러지려는 순간에만 맞아요. // For static friction F_f ≤ μ_sF_N. The equal sign holds only when it is just about to slip.
, μ_s :: 정지 마찰 계수 // coefficient of static friction
, μmg  μg :: 평평한 바닥의 마찰력, 그 마찰이 만드는 감속 // friction on a level floor, the deceleration it causes
#5
? 무거운 것이 더 세게 당겨지는데 왜 함께 떨어지나요? :: 볼링공은 당기는 힘이 크지만 그만큼 움직이기도 어려워요. 힘도 질량에 비례하고 버티는 정도도 질량에 비례해서 두 효과가 똑같이 지워져요. // Heavier things are pulled harder, so why do they fall together? :: A bowling ball is pulled harder but is just as much harder to move. The pull and the resistance both grow with mass, and the two effects cancel exactly.
= a = g :: 모든 물체가 같이 떨어지는 까닭 // Why everything falls alike
" 질량이 식에서 사라지는 것을 직접 보는 증명이에요. // A proof in which you watch the mass disappear.
% ΣF = F_g = mg :: 공기 저항이 없으면 힘은 중력뿐이에요. // Without air resistance, gravity is the only force.
% ma = mg :: 제2법칙의 ΣF 자리에 ma를 넣어요. // Replace ΣF with ma by the second law.
% {ma|m} = {mg|m} :: 양쪽을 같은 수 m으로 나눠요. 질량은 0이 아니니 나눠도 돼요. // Divide both sides by m. Mass is not 0, so this is allowed.
% a = g :: m이 지워졌어요. 답에 m이 없으니 1 kg이든 100 kg이든 같아요. // The m is gone, so 1 kg and 100 kg fall the same way.
> 1 kg: 9.8 N ÷ 1 = 9.8 m/s². 100 kg: 980 N ÷ 100 = 9.8 m/s². // 1 kg: 9.8 N ÷ 1 = 9.8 m/s². 100 kg: 980 N ÷ 100 = 9.8 m/s².
! 깃털이 늦게 떨어지는 것은 공기 저항 때문이에요. 1971년 아폴로 15호가 공기 없는 달에서 망치와 깃털을 함께 떨어뜨려 확인했어요. // A feather falls slowly because of air. In 1971 Apollo 15 dropped a hammer and a feather together on the airless Moon to show it.

@sph3u-d
#1
? 무거운 가방을 들고 서 있으면 왜 '일'이 0인가요? :: 물리의 일은 힘이 물체를 그 방향으로 움직였을 때 건네준 에너지예요. 가방이 움직이지 않았으니 가방에 간 에너지는 0이에요. 팔이 아픈 것은 근육 속에서 섬유가 계속 당겼다 풀리며 에너지를 열로 쓰기 때문이에요. // Why is holding a heavy bag zero work? :: In physics, work is the energy handed over when a force moves something along its own direction. The bag did not move, so it received none. Your arm tires because muscle fibres keep tightening and releasing, turning energy into heat.
= W = FΔd cos θ :: 비스듬한 힘이 한 일 // Work done by an angled force
" 힘 가운데 움직이는 방향의 몫만 골라 거리를 곱해요. // Take only the part of the force along the motion, then multiply by distance.
~pf comp
% W = FΔd :: 힘과 움직임이 같은 방향일 때의 뜻이에요. 1 N으로 1 m를 밀면 1 J이라고 정했어요. // The meaning of work when force and motion line up. Pushing with 1 N over 1 m is defined as 1 J.
% cos θ = {밑변|빗변} = {F_∥|F} // cos θ = {adjacent|hypotenuse} = {F_∥|F} :: 비스듬한 힘 F를 빗변으로 하는 직각삼각형을 그려요. 바닥과 나란한 변이 움직이는 방향의 몫 F∥예요. // Draw a right triangle with the slanted force F as hypotenuse. The side along the ground is F∥, the part along the motion.
% F_∥ = F cos θ :: 양쪽에 F를 곱해요. // Multiply both sides by F.
% F_⊥ = F sin θ → 0 J :: 위로 향한 몫은 물체를 위로 움직이지 않았으니 일을 하지 않아요. // The upward part does not move the object upward, so it does no work.
% W = F_∥Δd = FΔd cos θ :: 남은 것은 나란한 몫 × 거리예요. // What remains is the parallel part times the distance.
> 50 N으로 30° 위로 끌어 20 m 가면 50 × 20 × cos 30° = 1000 × 0.866 = 866 J이에요. // Pull with 50 N at 30° for 20 m: 50 × 20 × cos 30° = 1000 × 0.866 = 866 J.
. N × m = J. cos θ는 길이의 비라 단위가 없어요. // N × m = J. cos θ is a ratio of lengths and has no unit.
* θ = 0°면 cos = 1이라 모두 일, 90°면 0, 180°면 −1이라 에너지를 빼앗는 음의 일이에요. 마찰이 그래요. // θ = 0° gives cos = 1 (all of it), 90° gives 0, and 180° gives −1: negative work that takes energy away, as friction does.
, F_∥  F_⊥ :: 움직임과 나란한 몫, 수직인 몫 // part along the motion, part at right angles to it
= P = {W|Δt} = Fv :: 일률 // Power
" 1초에 얼마나 일하는지예요. // How much work is done each second.
% P = {W|Δt} :: 일의 양을 초로 나눈 것이 일률의 뜻이에요. // Work divided by seconds is what power means.
% P = {FΔd|Δt} :: 힘과 같은 방향으로 갈 때 W = FΔd를 넣어요. // For motion along the force, put in W = FΔd.
% P = F × {Δd|Δt} = Fv :: Δd ÷ Δt는 속도 v예요. 같은 엔진이 빨리 달릴수록 미는 힘이 줄어드는 까닭이에요. // Δd ÷ Δt is velocity v. This is why an engine of fixed power pushes less hard at higher speed.
> 60 kg인 사람이 3 m 계단을 4초에 오르면 W = 60 × 9.8 × 3 = 1764 J, P = 1764 ÷ 4 = 441 W예요. // A 60 kg person climbing 3 m in 4 s: W = 60 × 9.8 × 3 = 1764 J, P = 1764 ÷ 4 = 441 W.
. J ÷ s = W // J ÷ s = W
, Fv :: 힘 × 속도 // force × velocity
, v :: 속도 // velocity
#2
? 에너지가 보존되면 왜 아껴 써야 하나요? :: 전체 양은 그대로지만, 쓸 때마다 일부가 미지근한 열로 흩어져요. 흩어진 열은 다시 모아 쓰기 어려워요. 아낀다는 것은 쓰기 좋은 꼴의 에너지를 아끼는 거예요. // If energy is conserved, why save it? :: The total stays the same, but each use spreads some out as lukewarm heat, which is hard to gather and use again. Saving energy means saving its useful forms.
= E_k = ½mv^2 :: 운동 에너지 // Kinetic energy
" 멈춘 물체를 속도 v까지 밀어 주는 데 든 일이 고스란히 운동 에너지가 돼요. // The work needed to push an object from rest up to velocity v becomes its kinetic energy.
% W = FΔd :: 마찰 없는 바닥에서 멈춘 물체를 일정한 힘 F로 밀어요. // Push an object from rest with constant force F on a frictionless floor.
% W = maΔd :: F 자리에 ma를 넣어요. // Replace F with ma.
% v^2 = 0^2 + 2aΔd :: 시간 없는 운동 방정식에 v₁ = 0, v₂ = v를 넣어요. // Use the time-free equation of motion with v₁ = 0 and v₂ = v.
% aΔd = {v^2|2} :: 양쪽을 2로 나눠요. ½이 바로 여기서 생겨요. // Divide both sides by 2. This is where the ½ comes from.
% W = m × {v^2|2} = ½mv^2 :: 일의 식에 있는 aΔd 자리에 넣어요. 가속도와 거리가 사라지고 질량과 속도만 남아요. 어떻게 밀었든 상관없다는 뜻이에요. // Put it in place of aΔd. Acceleration and distance vanish, leaving mass and velocity, so it does not matter how the push was done.
% E_k = ½mv^2 :: 이 일이 물체 안에 저장됐으니 운동 에너지라고 불러요. // That work is now stored in the motion, so we call it kinetic energy.
> 2 kg이 3 m/s: ½ × 2 × 9 = 9 J. 6 m/s면 ½ × 2 × 36 = 36 J로 4배예요. // 2 kg at 3 m/s: ½ × 2 × 9 = 9 J. At 6 m/s: ½ × 2 × 36 = 36 J, four times as much.
. kg × (m/s)² = (kg·m/s²) × m = N·m = J // kg × (m/s)² = (kg·m/s²) × m = N·m = J
= E_g = mgh :: 중력 퍼텐셜 에너지 // Gravitational potential energy
" 중력을 이기고 h만큼 들어 올리는 데 든 일이에요. // The work done lifting an object by h against gravity.
% F = mg :: 일정한 속도로 천천히 들면 알짜힘이 0이라 드는 힘은 무게와 같아요. // Lift slowly at constant velocity: the net force is 0, so the lifting force equals the weight.
% W = FΔd = mg × h :: 움직인 거리는 높이 h, 힘과 같은 방향이에요. // The distance is the height h, along the force.
% E_g = mgh :: 이 일이 높이에 저장돼요. 놓으면 되돌려 받아요. // This work is stored by height and comes back when you let go.
! h는 내가 정한 기준에서 잰 높이예요. 바닥이든 책상이든 하나로 정해 끝까지 쓰면 돼요. 결과에는 높이의 차이만 남아요. // h is measured from a level you choose. Floor or desk both work if you keep to one, because only differences matter.
= ½mv₁^2 + mgh₁ = ½mv₂^2 + mgh₂ :: 역학적 에너지 보존 // Conservation of mechanical energy
" 떨어지며 잃은 높이 에너지만큼 운동 에너지가 늘어 합이 그대로예요. // Height energy lost in falling reappears as kinetic energy, so the total stays the same.
% v₂^2 = v₁^2 + 2g(h₁ − h₂) :: 떨어지는 물체의 가속도는 g, 내려온 거리는 h₁ − h₂예요. 시간 없는 운동 방정식에 넣었어요. // A falling object accelerates at g and drops h₁ − h₂. Put these into the time-free equation.
% ½mv₂^2 = ½mv₁^2 + mg(h₁ − h₂) :: 모든 항에 ½m을 곱해 에너지 모양으로 만들어요. // Multiply every term by ½m to turn them into energies.
% ½mv₂^2 = ½mv₁^2 + mgh₁ − mgh₂ :: 괄호를 풀어요. // Expand the bracket.
% ½mv₂^2 + mgh₂ = ½mv₁^2 + mgh₁ :: 양쪽에 mgh₂를 더해요. 왼쪽은 나중의 합, 오른쪽은 처음의 합이에요. // Add mgh₂ to both sides. The left is the final total, the right the initial total.
% v = √(2gh) :: 멈춘 상태에서 h만큼 내려오면 mgh = ½mv²이에요. m을 지우고 2를 곱한 뒤 제곱근을 씌워요. // From rest, dropping by h: mgh = ½mv². Cancel m, multiply by 2 and take the square root.
> 5 m를 내려오면 v = √(2 × 9.8 × 5) = √98 = 9.9 m/s예요. 질량은 필요 없어요. // Dropping 5 m gives v = √(2 × 9.8 × 5) = √98 = 9.9 m/s. No mass is needed.
! 마찰이 있으면 그만큼 열로 빠져나가요. 그때는 처음의 합 = 나중의 합 + 열로 적어요. // With friction some energy leaves as heat. Then write initial total = final total + heat.
, h₁  h₂ :: 처음 높이, 나중 높이 // starting height, final height
, 2g :: 2 × 9.8 = 19.6 // 2 × 9.8 = 19.6
, v₁  v₂ :: 처음 속도, 나중 속도 // starting velocity, final velocity
#3
? 얼음이 녹는 동안 온도계는 왜 멈춰 있나요? :: 넣은 열이 분자를 더 빨리 움직이게 하는 대신, 분자끼리 붙잡은 손을 떼는 데 모두 쓰여요. 온도는 분자가 움직이는 빠르기라서 그동안 변하지 않아요. // Why does the thermometer stall while ice melts? :: The heat goes into breaking the molecules' hold on each other, not into making them move faster. Temperature measures how fast they move, so it stays the same.
= Q = mcΔT :: 온도를 바꾸는 열 // Heat that changes temperature
" 1 kg을 1 °C 올리는 데 드는 열 c를, 질량과 온도 변화만큼 곱해요. // c is the heat for 1 kg and 1 °C. Multiply by the mass and the temperature change.
% 1 kg, 1 °C → c :: 비열 c의 뜻이에요. 물은 4180 J이에요. // The meaning of specific heat capacity c. For water it is 4180 J.
% m kg, 1 °C → mc :: 1 kg짜리 m개를 데우는 것과 같으니 m배예요. // It is like warming m separate kilograms, so m times as much.
% m kg, ΔT °C → mcΔT :: 1 °C 올리는 일을 ΔT번 되풀이하니 다시 ΔT배예요. // Repeat the 1 °C step ΔT times, so multiply by ΔT.
% Q = mcΔT :: 그 전체 열이 Q예요. // The total heat is Q.
> 물 0.50 kg을 20 °C에서 80 °C로: 0.50 × 4180 × 60 = 125 400 J ≈ 1.3 × 10^5 J. // 0.50 kg of water from 20 °C to 80 °C: 0.50 × 4180 × 60 = 125 400 J ≈ 1.3 × 10^5 J.
. kg × J/(kg·°C) × °C = J. kg와 °C가 지워져요. // kg × J/(kg·°C) × °C = J. The kg and °C cancel.
= Q = mL :: 상태를 바꾸는 열 // Heat that changes state
" 온도가 변하지 않으니 ΔT가 없어요. 1 kg에 드는 열 L에 질량만 곱해요. // Temperature does not change, so there is no ΔT. Multiply the heat for 1 kg, L, by the mass.
% 1 kg → L :: 1 kg의 상태를 바꾸는 데 드는 열이 L(잠열)이에요. 얼음을 녹일 때 3.34 × 10⁵ J/kg예요. // L (latent heat) is the heat to change the state of 1 kg. Melting ice takes 3.34 × 10⁵ J/kg.
% m kg → mL = Q :: m배를 해요. // Multiply by m.
> 얼음 0.20 kg을 녹이면 0.20 × 3.34 × 10^5 = 6.7 × 10^4 J이에요. 같은 양의 물을 80 °C 데우는 열과 비슷해요. // Melting 0.20 kg of ice takes 0.20 × 3.34 × 10^5 = 6.7 × 10^4 J, about what it takes to warm that water by 80 °C.
! 얼음 → 물 → 뜨거운 물처럼 이어지면 구간마다 따로 구해 더해요. 온도가 변하는 구간은 mcΔT, 머무는 구간은 mL이에요. // For ice to water to hot water, find each stage and add: mcΔT while temperature changes, mL while it holds.
, mc  mL :: 질량 × 비열, 질량 × 잠열 // mass × specific heat, mass × latent heat
#4
? 언제 붕괴할지 모르는데 반감기는 왜 정확한가요? :: 핵 하나가 언제 바뀔지는 동전 던지기처럼 알 수 없어요. 하지만 동전을 수십억 개 던지면 절반이 앞면인 것은 거의 확실해요. 눈에 보이는 시료에는 핵이 셀 수 없이 많아서 비율이 아주 고르게 나와요. // If decay is random, why is half-life exact? :: One nucleus is as unpredictable as one coin toss. But toss billions of coins and almost exactly half are heads. Any visible sample holds a huge number of nuclei, so the fraction comes out very steady.
= N = N₀({1|2})^n, n = {t|T} :: 반감기 // Half-life
" 반감기가 한 번 지날 때마다 ½을 한 번 곱해요. // Multiply by ½ once for each half-life that passes.
% N₀ → N₀ × ½ :: 반감기 1번: 절반이 남아요. // After 1 half-life, half is left.
% N₀ × ½ × ½ = N₀(½)^2 :: 2번: 남은 것의 절반이라 처음의 ¼이에요. 처음 양의 절반이 또 줄어 0이 되는 것이 아니에요. // After 2: half of what was left, so ¼ of the start. It does not lose half of the original again and reach 0.
% N₀ × ½ × ½ × ½ = N₀(½)^3 :: 3번: ⅛. 곱한 ½의 개수가 지난 반감기의 수와 같아요. // After 3: ⅛. The number of ½'s equals the number of half-lives.
% N = N₀(½)^n :: n번이면 ½을 n번 곱해요. 거듭제곱은 이 반복 곱셈을 줄여 쓴 거예요. // After n, multiply by ½ n times. The power is just short for that.
% n = {t|T} :: 전체 시간 t 안에 반감기 T가 몇 번 들어가는지 나눠서 세요. // Divide to count how many half-lives T fit in the time t.
> 80 mg, T = 8일, 24일 뒤: n = 3이라 80 × ⅛ = 10 mg. 세어 보면 80 → 40 → 20 → 10이에요. // 80 mg, T = 8 days, after 24 days: n = 3, so 80 × ⅛ = 10 mg. Count it: 80 → 40 → 20 → 10.
. t와 T의 단위를 똑같이 맞춰야 n이 단위 없는 횟수가 돼요. // t and T must be in the same unit so that n is a plain count.
* n이 정수가 아니어도 돼요. n = 1.5면 (½)^(1.5) = 0.354로, 절반과 ¼ 사이예요. // n need not be whole. For n = 1.5, (½)^(1.5) = 0.354, between a half and a quarter.
#5
? 효율이 100%가 될 수 없는 까닭은? :: 움직이는 부분에는 마찰이, 전선에는 저항이 있어 에너지 일부가 꼭 열로 새요. 에너지가 사라진 것이 아니라 원하지 않는 곳으로 간 거예요. // Why can't efficiency reach 100%? :: Moving parts have friction and wires have resistance, so some energy always leaks out as heat. It is not destroyed; it goes where you do not want it.
= 효율 = {쓸모 있는 에너지|넣은 에너지} × 100% // efficiency = {useful energy out|energy in} × 100% :: 효율 // Efficiency
" 넣은 것을 100으로 보면 쓸모 있게 나온 것이 몇인지예요. // If you put in 100, how much comes out usefully?
% E_(in) = E_(out) + E_열 // E_(in) = E_(out) + E_heat :: 에너지는 보존되니 넣은 것은 쓸모 있는 것과 새어 나간 열로 나뉘어요. // Energy is conserved, so the input splits into useful output and waste heat.
% {E_(in)|E_(in)} = {E_(out)|E_(in)} + {E_열|E_(in)} // {E_(in)|E_(in)} = {E_(out)|E_(in)} + {E_heat|E_(in)} :: 모두 넣은 에너지로 나눠요. // Divide everything by the input.
% 1 = 효율 + 버려진 비율 // 1 = efficiency + wasted fraction :: 왼쪽은 1이에요. 버려진 비율이 0보다 크니 효율은 1(100%)보다 작아요. // The left side is 1. Since the wasted fraction is above 0, efficiency is below 1 (100%).
> 전동기에 500 J을 넣어 400 J만큼 들어 올리면 400 ÷ 500 × 100% = 80%이고, 100 J은 열이에요. // A motor takes 500 J and does 400 J of lifting: 400 ÷ 500 × 100% = 80%, with 100 J lost as heat.
* 두 장치를 이으면 효율을 곱해요. 40% 발전소와 90% 송전이면 0.40 × 0.90 = 36%예요. // For devices in a chain, multiply. A 40% power plant and 90% transmission give 0.40 × 0.90 = 36%.
, E_(in)  E_(out)  E_열 :: 넣은 에너지, 쓸모 있게 나온 에너지, 열로 나간 에너지 // E_(in)  E_(out)  E_heat :: energy in, useful energy out, energy lost as heat

@sph3u-e
#1
? 파동이 지나갈 때 물도 함께 흘러가나요? :: 아니에요. 물 위의 오리는 제자리에서 오르내릴 뿐이에요. 옮겨 가는 것은 물이 아니라 흔들림과 에너지예요. 경기장의 파도타기에서 사람은 자리에 있고 모양만 도는 것과 같아요. // Does the water travel with the wave? :: No. A duck on the water just bobs in place. What travels is the disturbance and its energy, as in a stadium wave where the people stay in their seats.
= v = fλ, f = {1|T} :: 파동의 식 // The wave equation
" 1초에 파동이 f개 지나가고 하나의 길이가 λ이니, 1초에 가는 길이는 f × λ예요. // In 1 second f waves pass, each λ long, so the wave moves f × λ each second.
~pf wave
% v = {Δd|Δt} :: 속도는 늘 거리 ÷ 시간이에요. 마루 하나를 눈으로 따라가요. // Velocity is always distance ÷ time. Follow one crest.
% Δd = λ, Δt = T :: 한 번 흔들리는 시간(주기 T) 동안 파동은 딱 한 파장 λ만큼 나아가요. // In the time of one vibration (period T) the wave moves exactly one wavelength λ.
% v = {λ|T} :: 거리와 시간 자리에 넣어요. // Substitute for distance and time.
% f = {1|T} :: 한 번에 T초가 걸리면 1초에는 1 ÷ T번이에요. 한 번에 0.5초면 1초에 2번이지요. // If one takes T seconds, 1 second holds 1 ÷ T of them. At 0.5 s each there are 2 per second.
% v = λ × {1|T} = fλ :: λ ÷ T는 λ × (1 ÷ T)와 같으니 1 ÷ T를 f로 바꿔요. // λ ÷ T is the same as λ × (1 ÷ T), so replace 1 ÷ T by f.
> 440 Hz 소리가 343 m/s로 가면 λ = 343 ÷ 440 = 0.78 m예요. // A 440 Hz sound at 343 m/s has λ = 343 ÷ 440 = 0.78 m.
. Hz × m = (1/s) × m = m/s // Hz × m = (1/s) × m = m/s
! 속도는 매질이 정해요. 진동수를 2배로 하면 속도가 아니라 파장이 절반이 돼요. // The medium sets the speed. Double the frequency and the wavelength halves; the speed stays.
, Δd  Δt :: 간 거리, 걸린 시간 // distance moved, time taken
#2
? 소리는 왜 종파인가요? :: 공기 분자는 서로 붙어 있지 않아 옆으로 끌어당기지 못해요. 앞으로 밀면 앞 분자에 부딪쳐 밀림이 전해질 뿐이에요. 그래서 흔들림이 나아가는 방향과 나란한 종파만 지나가요. 줄은 이어져 있어 옆으로도 당길 수 있으니 횡파가 생겨요. // Why is sound longitudinal? :: Air molecules are not joined, so they cannot drag each other sideways. A push only bumps the molecule in front, passing the push along. Only vibration parallel to the travel direction gets through. A string is connected, so it can pull sideways and carry a transverse wave.
? 빽빽한 곳과 성긴 곳은 그래프에서 어디인가요? :: 소리를 압력 그래프로 그리면 빽빽한 곳(밀)이 마루, 성긴 곳(소)이 골이에요. 그래프가 물결 모양이라고 공기가 위아래로 흔들리는 것은 아니에요. 세로축은 압력이에요. // Where are compressions on a graph? :: Plot sound as pressure and compressions are crests, rarefactions are troughs. The wavy graph does not mean air moves up and down; the vertical axis is pressure.
? 지진이 났을 때 왜 두 번 흔들리나요? :: 종파인 P파가 먼저, 횡파인 S파가 나중에 와요. 종파는 암석을 누르는 힘으로, 횡파는 비트는 힘으로 전해지는데 암석은 누를 때 더 단단하게 버텨서 P파가 빨라요. // Why does an earthquake shake twice? :: The longitudinal P wave arrives first and the transverse S wave later. P waves squeeze rock and S waves shear it. Rock resists squeezing more stiffly, so P waves are faster.
#3
? 공명은 왜 작은 힘으로 큰 흔들림을 만드나요? :: 그네를 돌아올 때마다 맞춰 밀면 작은 힘이 매번 보태져 점점 커져요. 박자가 어긋나면 어떤 때는 밀고 어떤 때는 막아 서로 지워져요. 물체가 스스로 흔들리는 박자(고유 진동수)에 맞을 때만 쌓여요. // How does resonance build a large vibration from small pushes? :: Push a swing each time it returns and every push adds up. Push off-beat and some pushes help while others hinder, cancelling out. Only pushes at the natural frequency build up.
= f_맥 = |f₁ − f₂| // f_beat = |f₁ − f₂| :: 맥놀이 // Beats
" 두 소리의 박자가 1초에 몇 번 어긋났다 다시 맞는지 세요. // Count how many times per second two sounds drift apart and meet again.
~pf beat
% f₁T_맥, f₂T_맥 // f₁T_beat, f₂T_beat :: 크게 들린 때부터 다음에 크게 들릴 때까지를 T맥이라 해요. 그동안 첫 소리는 f₁T맥번, 둘째 소리는 f₂T맥번 흔들려요. // Let T_beat be the time from one loud moment to the next. In it the first sound vibrates f₁T_beat times and the second f₂T_beat times.
% f₁T_맥 − f₂T_맥 = 1 // f₁T_beat − f₂T_beat = 1 :: 다시 마루와 마루가 만나려면 빠른 쪽이 딱 한 번 더 흔들려야 해요. 트랙에서 빠른 사람이 한 바퀴 앞서면 다시 나란해지는 것과 같아요. // For crests to line up again, the faster one must have made exactly one extra vibration, like a runner lapping another.
% (f₁ − f₂)T_맥 = 1 // (f₁ − f₂)T_beat = 1 :: 공통인 T맥을 밖으로 묶어요. // Factor out T_beat.
% f_맥 = {1|T_맥} = f₁ − f₂ // f_beat = {1|T_beat} = f₁ − f₂ :: 1초의 횟수는 1 ÷ 걸리는 시간이에요. 어느 쪽이 큰지 모르니 절댓값을 써요. // The number per second is 1 ÷ the time for one. We may not know which is larger, so use the absolute value.
> 440 Hz와 443 Hz면 1초에 3번 커졌다 작아져요. 조율할 때 맥놀이가 사라지면 두 음이 같아진 거예요. // 440 Hz and 443 Hz give 3 beats each second. When tuning, the beats vanish once the notes match.
, f_맥  T_맥 :: 맥놀이 진동수, 맥놀이 한 번의 시간 // f_beat  T_beat :: beat frequency, time for one beat
, f₁T_맥  f₂T_맥 :: 그 시간 동안 흔들린 횟수 // f₁T_beat  f₂T_beat :: vibrations in that time
= f_n = {nv|2L} :: 양 끝이 묶인 줄의 진동수 // Frequencies of a string fixed at both ends
" 줄 길이에 반 파장이 딱 맞게 들어가는 진동만 살아남아요. // Only vibrations that fit a whole number of half-waves on the string survive.
% L = {λ|2} :: 양 끝은 묶여 움직일 수 없는 마디예요. 마디와 마디 사이는 반 파장이니, 가장 단순한 진동은 줄 길이가 반 파장이에요. // Both ends are tied, so they are nodes. Nodes are half a wave apart, so the simplest vibration fits one half-wave.
% L = n × {λ|2} :: 반 파장이 2개, 3개, n개 들어가도 양 끝이 마디예요. // Two, three or n half-waves also leave nodes at the ends.
% λ = {2L|n} :: 양쪽에 2를 곱하고 n으로 나눠요. // Multiply by 2 and divide by n.
% f = {v|λ} = v × {n|2L} = {nv|2L} :: v = fλ에서 나온 f = v ÷ λ에 넣어요. 분수로 나누는 것은 뒤집어 곱하는 것과 같아요. // Put it into f = v ÷ λ. Dividing by a fraction is multiplying by its reverse.
> 줄 0.65 m, v = 286 m/s, n = 1이면 f = 286 ÷ 1.30 = 220 Hz예요. // String 0.65 m, v = 286 m/s, n = 1: f = 286 ÷ 1.30 = 220 Hz.
* 줄을 손가락으로 눌러 길이를 절반으로 하면 진동수가 2배, 한 옥타브 높아져요. // Press the string at its middle: half the length doubles the frequency, one octave up.
, f_n ; n ; nv  2L :: n번째 진동수, 들어간 반 파장의 개수, 위와 아래의 곱 // the nth frequency, the number of half-waves, and the products on top and below
#4
? 따뜻한 공기에서 소리는 왜 빨라지나요? :: 소리는 분자끼리 부딪쳐 전해져요. 따뜻하면 분자가 빨리 움직여 옆 분자에 더 빨리 닿으니 소식이 빨리 전해져요. // Why is sound faster in warm air? :: Sound passes by molecules bumping. In warm air they move faster and reach their neighbours sooner, so the message travels faster.
= v = 331.4 + 0.606t :: 온도에 따른 소리의 속도 // Speed of sound and temperature
" 0 °C일 때의 속도에서 시작해 1 °C 오를 때마다 0.606 m/s씩 더해요. // Start from the speed at 0 °C and add 0.606 m/s for each degree.
% v ∝ √(T) :: 분자의 빠르기는 절대 온도 T(K)의 제곱근에 비례하고, 소리도 그것을 따라가요. // Molecular speed goes as the square root of absolute temperature T (K), and sound follows it.
% v = 331.4 × √({273 + t|273}) :: 0 °C는 273 K이고 그때 재면 331.4 m/s예요. 이 온도와의 비로 적었어요. // 0 °C is 273 K, where the measured speed is 331.4 m/s. Write other temperatures as a ratio to it.
% √(1 + {t|273}) ≈ 1 + {t|546} :: 1에 아주 작은 수를 더한 것의 제곱근은 1 + (그 수의 절반)과 거의 같아요. 예: √1.02 = 1.00995 ≈ 1.01. // The square root of 1 plus a small number is nearly 1 plus half that number. Example: √1.02 = 1.00995 ≈ 1.01.
% v ≈ 331.4 + {331.4|546}t = 331.4 + 0.607t :: 괄호를 풀면 1 °C마다의 몫이 나와요. 교과서의 0.606과 거의 같아요. // Expanding gives the amount per degree, nearly the textbook 0.606.
> 20 °C: 331.4 + 0.606 × 20 = 343.5 m/s. 정확한 제곱근 식으로는 343.3 m/s라 차이가 0.1%도 안 돼요. // 20 °C: 331.4 + 0.606 × 20 = 343.5 m/s. The exact square-root formula gives 343.3 m/s, within 0.1%.
! 보통 날씨의 온도에서만 잘 맞는 어림식이에요. 수백 °C에서는 제곱근 식을 써야 해요. // It is an approximation for everyday temperatures. At hundreds of degrees use the square-root form.
, t :: 섭씨 온도 (°C) // temperature in °C
, 0.606t  0.607t :: 온도 때문에 빨라진 만큼 // extra speed due to temperature
#5
? 두 파동이 만나면 부서지지 않나요? :: 겹치는 동안만 높이가 더해지고, 지나가면 저마다 원래 모양으로 돌아가요. 공 두 개와 달리 파동은 물체가 아니라 흔들림이라서, 같은 자리의 물이 두 명령을 함께 따른 뒤 각자 갈 길을 가요. // Do waves break when they meet? :: No. Their heights add only while they overlap, then each goes on unchanged. Unlike two balls, waves are disturbances: the water follows both instructions at once, then each moves on.
= λ = 2 × d_마디 // λ = 2 × d_node :: 정상파의 마디 사이 거리 // Distance between nodes in a standing wave
" 이웃한 마디 사이는 반 파장이라, 두 배 하면 파장이에요. // Neighbouring nodes are half a wavelength apart, so double the gap.
% 입사파 + 반사파 // incoming + reflected :: 같은 진동수의 두 파동이 마주 보고 와서 높이를 더해요(중첩의 원리). // Two waves of equal frequency meet head-on and their heights add (superposition).
% +A + (−A) = 0 :: 한쪽이 마루일 때 다른 쪽이 늘 골인 자리가 있어요. 합이 늘 0이라 움직이지 않는 마디예요. // At some points one is always up when the other is equally down. The sum is always 0: a node.
% x → 다음 자리에서 두 경로의 차이가 2x만큼 바뀜 // x → the difference between the two paths changes by 2x :: 마디에서 x만큼 옆으로 가면 한 파동은 x만큼 더 가고 다른 파동은 x만큼 덜 가요. // Move x from a node: one wave has travelled x more and the other x less.
% 2x = λ → x = {λ|2} :: 차이가 딱 한 파장이 되면 다시 똑같이 지워져요. 그래서 다음 마디는 반 파장 옆이에요. // When the difference is one full wavelength they cancel again, so the next node is half a wavelength away.
% λ = 2 × d_마디 // λ = 2 × d_node :: x가 바로 마디 사이 거리예요. 2를 곱해 λ를 구해요. // x is the node spacing. Multiply by 2 to get λ.
> 마디 사이가 0.40 m면 λ = 0.80 m예요. 50 Hz라면 v = 50 × 0.80 = 40 m/s예요. // Nodes 0.40 m apart give λ = 0.80 m. At 50 Hz, v = 50 × 0.80 = 40 m/s.
, d_마디  x  2x :: 마디 사이 거리, 옆으로 간 거리, 경로 차이 // d_node  x  2x :: node spacing, distance moved, path difference

@sph3u-f
#1
? 병렬로 전구를 더 달면 왜 전체 저항이 줄어드나요? :: 저항이 하나 늘었지만 전류가 지날 길도 하나 늘었어요. 계산대를 하나 더 열면 줄이 빨리 빠지는 것과 같아요. 그래서 합친 저항은 가장 작은 저항보다도 작아요. // Why does adding a parallel bulb lower total resistance? :: You added a resistor but also another path, like opening another checkout lane. The combined resistance is even less than the smallest one.
= R = R₁ + R₂ :: 직렬로 이은 저항 // Resistors in series
" 한 줄로 이으면 전류가 두 저항을 차례로 모두 지나야 해요. // In one line, the current must pass through both resistors in turn.
% I = I₁ = I₂ :: 길이 하나라 1초에 지나는 전하의 수가 어디서나 같아요. // With one path, the same charge passes every point each second.
% V = V₁ + V₂ :: 전하가 저항마다 에너지를 나눠 내니, 다 더하면 전지가 준 만큼이에요(에너지 보존). // Charge gives up energy in each resistor, adding to what the battery gave (energy conservation).
% IR = IR₁ + IR₂ :: 저마다 V = IR을 써요. // Use V = IR for each.
% R = R₁ + R₂ :: 모든 항에 있는 I로 나눠요. // Divide every term by I.
= {1|R} = {1|R₁} + {1|R₂} :: 병렬로 이은 저항 // Resistors in parallel
" 갈림길에서는 전류가 나뉘어 흘러요. // At a fork, the current splits.
% I = I₁ + I₂ :: 갈라졌다 다시 모이니 전체 전류는 합이에요. 전하는 사라지지 않아요. // It splits and rejoins, so the total is the sum. Charge is not lost.
% V = V₁ = V₂ :: 두 저항의 양 끝이 같은 전선에 이어져 있어 전압이 같아요. // Both resistors connect to the same two wires, so they have the same voltage.
% {V|R} = {V|R₁} + {V|R₂} :: 저마다 I = V ÷ R을 써요. // Use I = V ÷ R for each.
% {1|R} = {1|R₁} + {1|R₂} :: 모든 항을 V로 나눠요. // Divide every term by V.
> 6 Ω과 3 Ω 병렬: 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 → R = 2 Ω. 뒤집는 것을 잊고 ½ Ω이라고 하지 마세요. // 6 Ω and 3 Ω in parallel: 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2, so R = 2 Ω. Do not forget to flip it over.
, IR  IR₁  IR₂ :: 전류 × 저항 = 전압 // current × resistance = voltage
= P = IV = I^2R = {V^2|R} :: 전력 // Electric power
" 1초에 지나는 전하의 수에, 전하 1 C이 내놓는 에너지를 곱해요. // Charge passing each second times the energy each coulomb gives up.
% V = {E|Q}, I = {Q|t} :: 전압은 전하 1 C마다의 에너지, 전류는 1초마다의 전하예요. 두 양의 뜻이에요. // Voltage is energy per coulomb; current is charge per second. These are definitions.
% V × I = {E|Q} × {Q|t} = {E|t} :: 곱하면 Q가 지워지고 에너지 ÷ 시간, 곧 전력 P가 남아요. // Multiply: Q cancels, leaving energy ÷ time, which is power P.
% P = I × (IR) = I^2R :: V 자리에 IR을 넣어요. // Replace V with IR.
% P = {V|R} × V = {V^2|R} :: 이번에는 I 자리에 V ÷ R을 넣어요. // This time replace I with V ÷ R.
> 12 V, 4 Ω: I = 3 A. 세 식 모두 3 × 12 = 36, 3² × 4 = 36, 144 ÷ 4 = 36 W예요. // 12 V, 4 Ω: I = 3 A. All three agree: 3 × 12 = 36, 3² × 4 = 36, 144 ÷ 4 = 36 W.
. (C/s) × (J/C) = J/s = W // (C/s) × (J/C) = J/s = W
! I²R은 전류가 같은 직렬에서, V²/R은 전압이 같은 병렬에서 비교하기 편해요. // I²R is handy in series, where current is shared; V²/R in parallel, where voltage is shared.
, E  Q  t :: 에너지(J), 전하량(C), 시간(s) // energy (J), charge (C), time (s)
#2
? 전류가 흐르면 왜 둘레에 자기장이 생기나요? :: 움직이는 전하는 둘레의 공간을 바꿔 다른 움직이는 전하와 자석을 밀거나 당겨요. 1820년 외르스테드가 전선 옆 나침반이 돌아가는 것을 보고 알아냈어요. 자석의 힘도 결국 원자 속 전자의 움직임에서 나와요. // Why does current create a magnetic field? :: Moving charge changes the space around it, pushing or pulling magnets and other moving charges. Ørsted saw it in 1820 when a compass turned beside a wire. Even a magnet's force comes from the motion of electrons in its atoms.
? 오른손 규칙은 어떻게 쓰나요? :: 곧은 도선: 엄지를 전류 방향(+에서 −)으로 세우고 도선을 감아쥐면 손가락이 감긴 쪽이 자기장이에요. 코일: 손가락을 전류가 도는 쪽으로 감으면 엄지가 N극이에요. 전자가 가는 방향으로 하면 반대가 되니 전류 방향을 먼저 확인해요. // How do I use the right-hand rule? :: Straight wire: point your thumb along the current (+ to −) and your curled fingers show the field. Coil: curl your fingers with the current and your thumb points to N. Electron flow is opposite, so check the current direction first.
? 코일로 감으면 왜 세지나요? :: 고리 하나하나의 자기장이 안쪽에서 모두 같은 방향이라 더해져요. 감은 수와 전류를 늘리면 세지고, 안에 철심을 넣으면 철 속의 작은 자석들이 줄을 맞춰 훨씬 세져요. // Why does coiling make it stronger? :: Inside the coil each loop's field points the same way, so they add. More turns and more current strengthen it, and an iron core helps far more because tiny magnets in the iron line up.
#3
? 자석을 가만히 두면 왜 전류가 안 생기나요? :: 전류를 미는 것은 자기장 자체가 아니라 자기장의 변화예요. 가만히 있으면 공짜로 에너지가 나오지 않는다는 뜻이기도 해요. 전기를 만들려면 손이나 물, 증기가 자석을 계속 움직여야 해요. // Why is there no current with a still magnet? :: It is the change in the field that drives current, not the field itself. It also means no free energy: a hand, water or steam must keep the magnet moving.
= V ∝ N{ΔΦ|Δt} :: 패러데이 법칙 // Faraday's law
" 코일을 지나는 자기력선이 빨리 바뀔수록, 많이 감을수록 전압이 커요. // The faster the field lines through the coil change, and the more turns, the larger the voltage.
% V ∝ {1|Δt} :: 같은 자석을 두 배 빨리 넣으면 전압계 바늘이 두 배로 가요. // Push the same magnet in twice as fast and the meter reads twice as much.
% V ∝ ΔΦ :: 두 배 센 자석이면 지나는 자기력선의 변화도 두 배, 전압도 두 배예요. // A magnet twice as strong doubles the change in field lines and the voltage.
% V ∝ N :: 감은 고리마다 같은 전압이 생기고, 고리는 직렬이라 전지를 잇듯 더해져요. // Each loop gains the same voltage, and loops are in series, so they add like batteries.
% V ∝ N{ΔΦ|Δt} :: 세 결과를 한 줄로 모았어요. // Combine the three results.
> 감은 수 2배, 넣는 시간 절반이면 전압은 2 × 2 = 4배예요. // Twice the turns and half the time give 2 × 2 = 4 times the voltage.
! 방향은 렌츠 법칙이 정해요. 생긴 전류는 늘 그 변화를 막는 쪽이에요. 만약 돕는 쪽이라면 자석이 저절로 빨라지며 에너지가 공짜로 생기니 에너지 보존에 어긋나요. // Lenz's law gives the direction: the induced current always opposes the change. If it helped, the magnet would speed up on its own and make energy from nothing.
, ΔΦ  Φ :: 코일을 지나는 자기력선 수의 변화, 그 수 // change in the field lines through the coil, and that number
#4
? 변압기는 왜 직류에서 안 되나요? :: 2차 코일에 전압이 생기려면 자기장이 계속 바뀌어야 해요. 교류는 1초에 60번 방향을 바꿔 늘 변화가 있지만 직류는 켤 때와 끌 때만 잠깐 변해요. // Why don't transformers work on DC? :: The second coil needs a changing field. AC reverses back and forth 60 times a second, but DC changes only when switched on or off.
= {V_s|V_p} = {N_s|N_p} :: 변압기의 전압 // Transformer voltage
" 고리 하나마다 생기는 전압이 양쪽에서 같으니, 전압은 감은 수에 비례해요. // Each loop has the same voltage on both sides, so voltage is proportional to turns.
% V_p = N_p{ΔΦ|Δt} :: 1차 코일: 패러데이 법칙이에요. // Primary coil: Faraday's law.
% V_s = N_s{ΔΦ|Δt} :: 2차 코일: 철심이 자기력선을 그대로 옮겨 주니 고리마다의 변화 ΔΦ/Δt가 같아요. // Secondary coil: the iron core carries the same field lines, so ΔΦ/Δt per loop is the same.
% {V_s|V_p} = {N_s|N_p} :: 아래 식을 위 식으로 나누면 같은 ΔΦ/Δt가 지워져요. // Divide the second by the first and the common ΔΦ/Δt cancels.
= {I_p|I_s} = {V_s|V_p} :: 변압기의 전류 // Transformer current
" 전압을 올리면 전류는 그만큼 줄어요. 에너지를 공짜로 늘릴 수는 없어요. // Raise the voltage and the current falls by the same factor. Energy cannot be made for free.
% V_pI_p = V_sI_s :: 이상적인 변압기는 들어간 전력과 나온 전력이 같아요(에너지 보존). // In an ideal transformer, power in equals power out (energy conservation).
% {I_p|I_s} = {V_s|V_p} :: 양쪽을 V_p와 I_s로 나눠요. // Divide both sides by V_p and I_s.
> 120 V를 1200 V로 올리면(감은 수 10배) 10 A가 1 A가 돼요. 전력은 1200 W 그대로예요. // Step 120 V up to 1200 V (10 times the turns) and 10 A becomes 1 A. The power stays 1200 W.
= P_손실 = I^2R // P_loss = I^2R :: 높은 전압으로 보내는 까닭 // Why power is sent at high voltage
" 전선에서 새는 열은 전류의 제곱에 비례하니 전류를 줄이는 것이 답이에요. // Heat lost in the wires grows as current squared, so the answer is to cut the current.
% I = {P|V} :: 보낼 전력 P가 정해져 있으면 전압이 클수록 전류가 작아요. // For a fixed power P to send, higher voltage means less current.
% P_손실 = I^2R = {P^2R|V^2} // P_loss = I^2R = {P^2R|V^2} :: 전선의 저항 R에서 나는 열이에요. V가 분모에서 제곱이에요. // Heat in the wires of resistance R. V is squared on the bottom.
> 전압을 10배로 올리면 전류는 1/10, 손실은 1/100이에요. // Raising the voltage ten times gives 1/10 the current and 1/100 the loss.
! V²/R로 손실을 구할 때 송전 전압을 넣으면 틀려요. 그 V는 전선 양 끝 사이에서 떨어진 전압이어야 해요. 그래서 I²R이 안전해요. // Do not put the transmission voltage into V²/R for the loss. That V must be the drop along the wire itself, so I²R is safer.
, P_손실 :: 전선에서 열로 새는 전력 // P_loss :: power lost as heat in the wires
, P^2R :: 보낸 전력의 제곱 × 전선의 저항 // power squared × wire resistance
#5
? 전류의 방향과 전자의 방향은 왜 반대인가요? :: 전류의 방향은 +전하가 움직이는 쪽으로 정했는데, 전자가 발견되기 한참 전이었어요. 나중에 도선에서는 −인 전자가 움직인다는 것을 알았지만, 계산 결과가 같아서 약속을 그대로 써요. // Why is current opposite to electron flow? :: Current was defined as the way + charge moves, long before electrons were found. We later learned that negative electrons move in wires, but the results come out the same, so the convention stayed.
= Q = It :: 흘러간 전하의 양 // Charge that has flowed
" 1초에 I만큼 흐르니 t초 동안은 t배예요. // I coulombs pass each second, so t seconds give t times as much.
% I = {Q|t} :: 전류의 뜻: 1초에 지나간 전하예요. 1 A = 1 C/s. // The meaning of current: charge per second. 1 A = 1 C/s.
% Q = It :: 양쪽에 t를 곱해요. // Multiply both sides by t.
% 전자 수 = {Q|1.60 × 10^(−19)} // number of electrons = {Q|1.60 × 10^(−19)} :: 전자 하나의 전하로 나누면 몇 개가 지나갔는지 세요. // Divide by the charge of one electron to count them.
> 2 A가 10초 흐르면 Q = 20 C이고 전자는 20 ÷ (1.60 × 10⁻¹⁹) = 1.25 × 10²⁰개예요. // 2 A for 10 s is Q = 20 C, or 20 ÷ (1.60 × 10⁻¹⁹) = 1.25 × 10²⁰ electrons.
! t는 초예요. 분으로 주면 60을 곱해요. // t is in seconds. Multiply minutes by 60.
`);
