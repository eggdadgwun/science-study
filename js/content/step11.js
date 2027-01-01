/* 작은 질문 계단 (11학년). 형식은 js/steps.js 맨 위에 */
(globalThis.STP = globalThis.STP || []).push(String.raw`
@sbi3u-b
#a1
? 같은 종이면 유전자의 염기가 모두 똑같을까요? | 거의 같아요 :: 사람마다 얼굴이 다르듯 조금은 달라요. 그래도 다른 종과의 차이보다 훨씬 작아요. // Do members of one species have identical gene sequences? | nearly :: They differ a little, as faces do, but far less than different species do.
? 200개 가운데 4개가 다르면 몇 %? | 2% :: 다른 수 ÷ 전체 수 × 100이에요. // 4 differences in 200 bases is what percent? | 2% :: Differences ÷ total × 100.
? 세 물고기 가운데 어느 것이 같은 종일까요? | 다른 비율이 기준보다 작은 것 :: 저마다 %를 구해 2%와 견주어요. // How do you pick the matching fish? | find the one below the limit :: Work out each percent and compare with 2%.
#a2
? 절반씩 줄면 3일 뒤에는 처음의 얼마? | 8분의 1 :: 1/2 × 1/2 × 1/2이에요. // Halving each day, what fraction is left after 3 days? | one eighth :: 1/2 × 1/2 × 1/2.
? 어떤 세균이 먼저 죽을까요? | 약에 약한 것 :: 약에 조금 더 잘 견디는 것은 끝까지 남아요. // Which bacteria die first? | the ones weakest against the drug :: Those that resist a little better last longest.
? 남은 세균이 다시 늘어나면 그 자손은? | 잘 견디는 성질을 물려받아요 :: 약을 끝까지 먹어 남는 것이 없게 해야 하는 까닭이에요. // If the survivors multiply, their offspring | inherit the resistance :: That is why you finish the medicine, so none are left.
#a3
? 한 명이 3명에게 옮기면 두 번 옮겨 간 뒤 새 환자는? | 9명 :: 3명이 저마다 3명에게 옮겨요. 3 × 3이에요. // If each person infects 3, how many new cases after two rounds? | 9 :: Each of the 3 infects 3 more: 3 × 3.
? 절반이 면역이면 한 명이 실제로 옮기는 수는? | 절반으로 줄어요 :: 만나는 사람의 절반에게는 안 옮아요. 옮기는 수 × 면역 없는 비율이에요. // If half are immune, each case infects | half as many :: Half the people met cannot catch it. Multiply by the fraction not immune.
? 환자가 늘지 않으려면 한 명이 몇 명에게 옮겨야 할까요? | 1명보다 적게 :: 1보다 작으면 점점 사라져요. 이것을 식으로 쓰면 필요한 면역 비율이 나와요. // To stop growth, each case must infect | fewer than 1 person :: Below 1, the outbreak fades. Write that as an inequality to get the immune fraction.
#d1
? 모든 생물을 가장 크게 나누면 몇 무리? | 세 역: 세균역, 고세균역, 진핵생물역 :: 먼저 핵막이 있는지 봐요. 있으면 진핵생물역이에요. // What are the largest groups of life? | three domains: Bacteria, Archaea, Eukarya :: First check for a nuclear membrane. If there is one, it is Eukarya.
? 핵이 없는 둘은 무엇으로 가를까요? | 세포벽의 성분 :: 펩티도글리칸은 세균의 세포벽에만 있어요. 없으면 고세균일 수 있어요. // How do you separate the two that lack a nucleus? | by what the cell wall is made of :: Only bacteria have peptidoglycan. Without it, it may be an archaeon.
? 생김새가 같으면 가까운 친척일까요? | 꼭 그렇지 않아요 :: 작은 공이나 막대 모양은 흔해요. rRNA 같은 분자의 차이가 더 믿을 만해요. // Does looking alike mean close relatives? | not always :: Tiny balls and rods are common shapes. Molecules such as rRNA tell you more.
? 진핵생물이면서 단세포로 연못에 사는 것은 대개? | 원생생물계 :: 아메바와 짚신벌레가 여기 들어요. // A single-celled eukaryote from a pond is usually a | protist :: Amoebas and paramecia belong here.
#d2
? 10^-3은 얼마인가요? | 1000분의 1 :: 0.001이에요. 10^-5은 10만분의 1, 10^-8은 1억분의 1이에요. // What is 10^-3? | one thousandth :: It is 0.001. 10^-5 is one in 100 000, and 10^-8 is one in 100 million.
? 글자 2000자를 베끼며 1000자에 한 번 틀리면 틀린 곳은 평균? | 2곳 :: 글자 수 × 한 글자에서 틀릴 확률이에요. 유전체의 길이와 오류율도 이렇게 곱해요. // Copy 2000 letters with 1 error per 1000. Average errors? | 2 :: Number of letters × chance of error for each. Do the same with genome length and error rate.
? RNA 바이러스는 왜 더 많이 틀릴까요? | 베낀 것을 고치는 일이 거의 없어서 :: DNA를 베끼는 효소는 틀린 글자를 다시 고쳐요. // Why do RNA viruses make more errors? | they rarely proofread :: The enzymes that copy DNA go back and fix mistakes.
? 바이러스의 겉모습이 바뀌면 작년의 항체는? | 알아보지 못해요 :: 항체는 겉 단백질의 모양에 꼭 맞게 만들어져요. 범인이 변장한 셈이에요. // If a virus changes its surface, last year's antibodies | do not recognize it :: Antibodies fit the shape of surface proteins. The virus is in disguise.
@sbi3u-c
#t3
? 대립유전자의 빈도란? | 그 유전자 자리 전체에서 차지하는 비율 :: 한 사람이 둘씩 가지니 10명이면 모두 20개예요. 그 가운데 a가 5개면 빈도는 0.25예요. // What is allele frequency? | its share of all copies of that gene :: Each person has two, so 10 people have 20 copies. If 5 are a, the frequency is 0.25.
? AA가 6명, Aa가 3명, aa가 1명이면 a는 모두 몇 개? | 5개 :: Aa는 1개씩, aa는 2개씩이에요. 3 + 2 = 5예요. // With 6 AA, 3 Aa and 1 aa, how many a are there? | 5 :: One from each Aa and two from each aa: 3 + 2.
? Aa가 AA나 aa보다 더 잘 살아남으면? | A와 a가 모두 남아요 :: 이형 접합이 유리하면 해로워 보이는 대립유전자도 사라지지 않아요. // If Aa survives better than AA or aa? | both A and a stay :: When carriers have an advantage, even a harmful allele does not disappear.
#a1
? 100마리 가운데 30%가 살아남으면? | 30마리 :: 처음 수 × 살아남은 비율이에요. // 100 animals with 30% survival leaves | 30 :: Starting number × survival rate.
? 무리마다 살아남는 비율이 다르면 먼저 무엇을 구할까요? | 무리마다 살아남은 수 :: 둘을 더하면 살아남은 전체예요. // If groups survive at different rates, find first | the survivors in each group :: Add them for the total survivors.
? 살아남은 것 가운데 짧은 털의 비율은? | 짧은 털의 수 ÷ 살아남은 전체 :: 처음의 전체로 나누면 안 돼요. 그리고 처음의 비율과 견주어요. // The share of short fur among survivors is | short-fur survivors ÷ all survivors :: Do not divide by the original total. Then compare with the share at the start.
#a2
? 두 종이 갈라진 지 오래될수록 단백질의 차이는? | 많아져요 :: 갈라진 뒤 저마다 다른 돌연변이가 쌓여요. // The longer ago two species split, their proteins | differ more :: Each line collects its own mutations.
? 차이가 3인 동물과 30인 동물 가운데 가까운 친척은? | 차이가 3인 동물 :: 작은 수부터 늘어놓으면 가까운 차례예요. // Which is the closer relative, one with 3 differences or 30? | the one with 3 :: List them from smallest to largest.
? 진화의 증거에는 무엇이 있을까요? | 화석, 몸의 구조, 분자 :: 세 가지가 같은 답을 가리키면 아주 믿을 만해요. 고래에서 하나씩 찾아보세요. // What kinds of evidence show evolution? | fossils, body structure, molecules :: If all three agree, the case is strong. Find one of each for whales.
#a3
? 동전을 1000번이 아니라 10번만 던지면 앞면의 비율은? | 절반에서 많이 벗어날 수 있어요 :: 수가 적으면 우연이 큰 힘을 가져요. // Toss a coin just 10 times. The share of heads | can be far from half :: With small numbers, chance has a big effect.
? 적은 수가 떨어져 나와 새 집단을 만들면? | 비율이 우연히 달라져요 :: 더 좋은 색이라서가 아니에요. 유전적 부동 가운데 창시자 효과라고 해요. // A few individuals start a new group. The proportions | change by chance :: The colour is not better. This kind of genetic drift is the founder effect.
? 두 집단이 오래 만나지 못하면? | 서로 다른 변화가 쌓여요 :: 끝내 짝짓기를 못 하게 되면 다른 종이에요. 격리 → 변화 → 생식 격리의 차례로 말해 보세요. // If two groups stay apart for long? | different changes build up :: When they can no longer breed together, they are separate species. Tell it as isolation → change → no interbreeding.
#d1
? 아기 1000명에게 이 유전자는 모두 몇 개? | 2000개 :: 한 사람이 둘씩 가져요. // How many copies of this gene do 1000 babies have? | 2000 :: Each has two.
? S의 수는 어떻게 셀까요? | AS의 수 + 2 × SS의 수 :: AS에는 하나, SS에는 둘이 있어요. 전체 개수로 나누면 빈도예요. // How do you count S? | number of AS + 2 × number of SS :: AS has one and SS has two. Divide by all copies for the frequency.
? 살아남는 비율이 유전자형마다 다르면? | 유전자형마다 따로 곱해요 :: AA, AS, SS의 어른 수를 구한 뒤 S를 다시 세어요. // If survival differs by genotype? | multiply for each one separately :: Find the adults of AA, AS and SS, then count S again.
? 말라리아가 많은 곳에서 가장 잘 사는 것은? | AS :: AA는 말라리아에, SS는 빈혈에 약해요. AS가 S를 계속 지켜 줘요. // Where malaria is common, who does best? | AS :: AA is weak against malaria and SS has severe anemia. AS keeps S going.
#d2
? 100만 년에 2%씩 달라진다면 1% 다를 때 걸린 시간은? | 50만 년 :: 차이 ÷ 빠르기예요. 1 ÷ 2 = 0.5, 단위가 100만 년이에요. // At 2% per million years, a 1% difference took | 500 000 years :: Difference ÷ rate. 1 ÷ 2 = 0.5 million.
? 생물학에서 같은 종인지는 무엇으로 정하나요? | 새끼를 낳고, 그 새끼도 새끼를 낳을 수 있는지 :: 생김새가 아니에요. // What decides if two animals are one species? | whether they have offspring that can also breed :: It is not how they look.
? 그럼 표에서 어느 칸을 먼저 볼까요? | 본토와 짝지었을 때의 결과 :: DNA 차이는 언제 갈라졌는지를, 짝짓기 결과는 종이 다른지를 알려 줘요. // So which column matters first? | the result of mating with the mainland :: DNA tells when they split. Mating tells whether they are separate species.
@sbi3u-d
#a1
? 부모의 대립유전자 둘은 생식세포에 어떻게 들어갈까요? | 하나씩 나뉘어 들어가요 :: Ff인 사람은 F와 f를 반반 만들어요. // How do a parent's two alleles enter gametes? | one each :: An Ff parent makes half F and half f.
? 퍼넷 사각형은 무엇을 적는 표일까요? | 두 부모의 생식세포가 만나는 모든 경우 :: 한쪽은 위, 한쪽은 옆에 적고 칸을 채워요. // What does a Punnett square show? | every way the parents' gametes can meet :: Put one parent on top and the other on the side, then fill in the boxes.
? 네 칸 가운데 한 칸이면 확률은? | 25% :: 네 칸은 저마다 똑같이 일어나요. 열성 병은 ff 칸에서만 나타나요. // One box out of four is what probability? | 25% :: Each box is equally likely. A recessive disease shows only in ff.
#a2
? 남자와 여자의 성염색체는? | 남자 XY, 여자 XX :: Y는 작아서 X에 있는 많은 유전자가 없어요. // What sex chromosomes do males and females have? | males XY, females XX :: Y is small and lacks many genes found on X.
? 아들은 X를 누구에게서 받나요? | 어머니 :: 아버지에게서는 Y를 받아야 아들이니까요. // Who gives a son his X? | his mother :: He gets Y from his father.
? 열성인 b가 하나뿐일 때 가려 줄 짝이 없으면? | 그대로 나타나요 :: 남자는 X가 하나뿐이라 그래요. 딸과 아들을 나누어 칸을 세어 보세요. // A recessive b with no partner to hide it | shows up :: Males have only one X. Count daughters and sons separately.
#a3
? 짝이 한 쌍이면 생식세포의 종류는? | 2가지 :: 어머니에게서 온 것과 아버지에게서 온 것 가운데 하나예요. // With one pair of chromosomes, how many kinds of gamete? | 2 :: It is either the one from your mother or the one from your father.
? 두 쌍이면? | 4가지 :: 2 × 2예요. 옷 2벌과 모자 2개로 꾸미는 방법과 같아요. // With two pairs? | 4 :: 2 × 2, like 2 shirts with 2 hats.
? 세 쌍이면? | 8가지, 2³ :: 쌍이 하나 늘 때마다 2를 곱해요. 23쌍까지 이어 보세요. // With three pairs? | 8, or 2³ :: Each extra pair multiplies by 2. Carry on to 23 pairs.
#d1
? 두 형질이 섞여 복잡하면 어떻게 시작할까요? | 한 형질씩 따로 세어요 :: 먼저 색만 보고 검은 것과 흰 것을 세고, 다음에 길이만 봐요. // Two traits at once look messy. How do you start? | count one trait at a time :: First count black and white only, then look at length only.
? 3 : 1이 나오면 부모는? | 둘 다 이형 접합 (Bb × Bb) :: BB, Bb, Bb, bb 가운데 셋이 우성으로 보여요. // A 3 : 1 ratio means the parents are | both heterozygous, Bb × Bb :: Of BB, Bb, Bb and bb, three look dominant.
? 두 일이 서로 상관없을 때 함께 일어날 확률은? | 두 확률을 곱해요 :: 검을 확률 3/4과 짧을 확률 3/4을 곱하면 9/16이에요. // Two independent events happen together with probability | the product of the two :: Black 3/4 times short 3/4 is 9/16.
? 기대한 수와 실제 수가 비슷하면? | 두 유전자가 따로 나뉘었다는 증거예요 :: 전체 160에 9/16, 3/16, 3/16, 1/16을 곱해 견주어 보세요. // If expected and actual numbers are close? | the two genes sort independently :: Multiply 160 by 9/16, 3/16, 3/16 and 1/16 and compare.
#d2
? 건강한 부모에게서 아픈 아이가 나오면 그 병은? | 열성 :: 부모가 숨기고 있던 대립유전자가 둘 모인 거예요. 우성이면 부모도 아파야 해요. // Healthy parents have a sick child. The disease is | recessive :: Two hidden alleles came together. If it were dominant, a parent would be sick.
? 딸의 X 두 개는 어디서 왔을까요? | 어머니에게서 하나, 아버지에게서 하나 :: 아버지의 X는 하나뿐이라 딸은 꼭 그것을 받아요. // Where do a daughter's two X chromosomes come from? | one from each parent :: The father has only one X, so every daughter gets it.
? X에 있는 열성 병을 딸이 앓는다면 아버지는? | 아버지도 앓아야 해요 :: 아버지가 준 X에도 그 대립유전자가 있고, 아버지에게는 가려 줄 짝이 없어요. // If a daughter has an X-linked recessive disease, her father | must have it too :: His X carries it and he has no other X to hide it.
? 만약 아버지가 건강하다면? | X에 있다는 가정이 틀렸어요 :: 가정했다가 모순이 나오면 버리는 방법이에요. 가계도에서 4번의 아버지를 보세요. // And if the father is healthy? | the X-linked idea is wrong :: Assume something, find a contradiction, and drop it. Look at person 4's father.
@sbi3u-e
#t2
? 산소는 폐에서 왜 피로 들어갈까요? | 산소의 압력이 폐에서 더 높아서 :: 물질은 많은 쪽에서 적은 쪽으로 퍼져요. 기체에서는 그 많고 적음을 압력(kPa)으로 말해요. // Why does oxygen pass from lungs to blood? | its pressure is higher in the lungs :: Substances spread from more to less. For a gas we describe that by its pressure, in kPa.
? 산소만의 압력은 어떻게 구하나요? | 공기 전체의 압력 × 산소의 비율 :: 공기가 100 kPa이고 산소가 21%면 21 kPa예요. // How do you find the pressure of oxygen alone? | total air pressure × fraction of oxygen :: In air at 100 kPa with 21% oxygen, it is 21 kPa.
#a1
? 우유의 젖당은 그대로 흡수될까요? | 잘라야 흡수돼요 :: 젖당은 당 두 개가 이어진 이당류예요. 락테이스라는 효소가 둘로 잘라요. // Can milk sugar be absorbed as it is? | no, it must be cut first :: Lactose is two sugars joined. The enzyme lactase cuts it.
? 잘 잘라졌다면 핏속 포도당은? | 올라요 :: 잘린 포도당이 소장에서 피로 들어가니까요. 그래프에서 누가 오르는지 보세요. // If it is cut well, blood glucose | rises :: The glucose enters blood from the small intestine. See whose line goes up.
? 못 자른 젖당은 어디로 갈까요? | 대장 :: 그곳의 세균이 먹고 기체를 내요. // Where does uncut lactose go? | to the large intestine :: Bacteria there feed on it and make gas.
#a2
? 높은 산의 공기는 무엇이 다를까요? | 전체 압력이 낮아요 :: 산소의 비율 21%는 같지만 공기가 성겨요. // What is different about air on a high mountain? | its total pressure is lower :: Oxygen is still 21%, but the air is thinner.
? 압력 50 kPa의 공기에서 산소만의 압력은? | 10.5 kPa :: 50 × 0.21이에요. 세 곳의 값도 이렇게 구해요. // In air at 50 kPa, the oxygen pressure is | 10.5 kPa :: 50 × 0.21. Do the same for the three places.
? 폐와 피의 산소 압력 차이가 작아지면? | 산소가 천천히 들어가요 :: 언덕이 완만하면 공이 천천히 구르는 것과 같아요. // If the difference between lungs and blood shrinks? | oxygen enters more slowly :: A ball rolls slowly on a gentle slope.
#a3
? '네제곱에 비례한다'는 무슨 뜻일까요? | 네 번 곱한 만큼 바뀐다 :: 반지름이 2배면 흐름은 2 × 2 × 2 × 2 = 16배예요. // What does "proportional to the fourth power" mean? | multiply the change four times :: If radius doubles, flow is 2 × 2 × 2 × 2 = 16 times.
? 그럼 반지름이 절반이면? | 1/2을 네 번 곱해요 :: 조금만 좁아져도 흐름은 아주 크게 줄어요. // And if the radius is halved? | multiply 1/2 four times :: A little narrowing cuts flow a lot.
? 심장 근육은 무엇으로 산소를 받을까요? | 심장을 둘러싼 동맥(관상 동맥) :: 계단을 오르면 심장이 더 일하는데, 좁은 혈관은 더 보내 주지 못해요. // How does heart muscle get oxygen? | from the coronary arteries around it :: On stairs the heart works harder, but a narrow vessel cannot deliver more.
#d1
? 헤모글로빈은 무슨 일을 하나요? | 폐에서 산소를 붙들고 조직에서 놓아요 :: 산소를 나르는 버스예요. 산소 압력이 높은 곳에서 태우고 낮은 곳에서 내려 줘요. // What does hemoglobin do? | picks up oxygen in the lungs and drops it in tissues :: It is a bus. It loads where oxygen pressure is high and unloads where it is low.
? 그래프에서 산소 압력 5일 때 값이 70%면? | 자리의 70%에 산소가 붙어 있어요 :: 가로축에서 압력을 찾고, 위로 올라가 곡선을 만나 읽어요. // If the curve reads 70% at a pressure of 5? | 70% of the seats hold oxygen :: Find the pressure along the bottom, go up to the curve and read across.
? 폐에서 95%, 근육에서 70%면 내려놓은 것은? | 25% :: 태운 것에서 아직 타고 있는 것을 빼요. // 95% in the lungs and 70% in muscle. How much was dropped off? | 25% :: Subtract what is still on board.
? 곡선이 오른쪽으로 옮겨 가면 같은 압력에서 붙드는 비율은? | 줄어요 :: 산소를 더 쉽게 놓는다는 뜻이에요. 두 곡선에서 2 kPa의 값을 견주어 보세요. // If the curve shifts right, how much is held at the same pressure? | less :: It lets go more easily. Compare the two curves at 2 kPa.
#d2
? 음식이 몸에 들어오려면 거쳐야 할 두 단계는? | 소화(자르기)와 흡수(들여오기) :: 어느 한쪽만 막혀도 양분을 못 얻어요. // What two steps bring food into the body? | digestion (cutting) and absorption (taking in) :: If either is blocked, you get no nutrients.
? 자르는 일을 하는 것은? | 효소 :: 우유를 마시면 배가 아픈 사람은 젖당을 자르는 효소가 모자라요. // What does the cutting? | enzymes :: People who get a sore stomach from milk lack the enzyme for lactose.
? 들여오는 일을 하는 것은? | 소장의 융털 :: 겉넓이가 넓을수록 많이 들여와요. 납작해지면 잘게 잘린 것도 못 들여와요. // What does the taking in? | villi in the small intestine :: More surface takes in more. If they are flat, even digested food is lost.
? 250에서 50만 남았다면 몇 %? | 20% :: 남은 것 ÷ 처음 것이에요. 표에서 한 음식만 흡수를 못 하는지, 모두 못 하는지도 보세요. // 50 left from 250 is what percent? | 20% :: What is left ÷ the normal value. Also see whether one food fails or all of them.
@sbi3u-f
#a1
? 무엇 때문인지 알려면 몇 가지를 바꾸어야 할까요? | 딱 한 가지 :: 나머지가 모두 같아야 그 한 가지 때문이라고 말할 수 있어요. // To find a cause, how many things should differ? | just one :: Only if all else is equal can you blame that one thing.
? 그럼 '끝을 덮은 무리'는 누구와 견줄까요? | 아래를 덮은 무리 :: 덮개가 있는 것은 같고 덮은 자리만 달라요. // So which group do you compare with "tip covered"? | the group covered lower down :: Both have a cover. Only its place differs.
? 줄기의 한쪽 세포만 길어지면? | 짧은 쪽으로 굽어요 :: 옥신은 세포를 길게 하는 호르몬이고 그늘 쪽으로 모여요. // If cells on one side of a stem grow longer? | it bends toward the shorter side :: Auxin makes cells longer, and it gathers on the shaded side.
#a2
? 그래프에서 '먼저'는 어떻게 읽나요? | 봉우리가 더 왼쪽에 있는 것 :: 가로축이 시각이니 왼쪽일수록 이른 때예요. // How do you read "first" on the graph? | the peak further left :: The horizontal axis is time, so left is earlier.
? 빨대로 마실 때는 아래에서 미나요, 위에서 당기나요? | 위에서 당겨요 :: 나무도 잎에서 물이 나가며 위에서 당겨요. 미는 것이라면 뿌리가 먼저여야 해요. // With a straw, do you push from below or pull from above? | pull from above :: Trees pull too, as leaves lose water. If it were a push, roots would lead.
? 물기둥은 왜 안 끊어질까요? | 물 분자끼리 서로 붙어서 :: 응집이라고 해요. 물관 벽에 붙는 것은 부착이에요. // Why does the water column not break? | water molecules stick to each other :: That is cohesion. Sticking to the vessel wall is adhesion.
#a3
? 외떡잎식물의 잎맥과 꽃잎은? | 나란한맥, 3의 배수 :: 벼와 백합이 그래요. 뿌리는 수염뿌리예요. // What veins and petals do monocots have? | parallel veins, petals in threes :: Rice and lilies are examples. Their roots are fibrous.
? 쌍떡잎식물은? | 그물맥, 4나 5의 배수 :: 콩과 장미가 그래요. 뿌리는 굵은 원뿌리에서 곁뿌리가 나와요. // And dicots? | net-like veins, petals in fours or fives :: Beans and roses are examples. A thick main root has side branches.
? 얕은 흙을 촘촘히 붙잡는 뿌리는 어느 쪽일까요? | 수염뿌리 :: 잔디밭을 들추면 흙이 뿌리에 엉겨 나와요. 깊이 박는 것은 곧은 뿌리예요. // Which root holds shallow soil in a mesh? | fibrous roots :: Lift some turf and the soil clings to it. Taproots go deep instead.
#d1
? 잎에서 만든 당은 무엇을 타고 내려갈까요? | 체관 :: 나무줄기에서는 껍질 바로 안쪽에 있어요. 껍질을 벗기면 체관도 끊어져요. // What carries sugar down from the leaves? | phloem :: In a trunk it lies just under the bark. Strip the bark and it is cut.
? 물은? | 물관 :: 물관은 안쪽의 나무 부분에 있어 껍질을 벗겨도 남아요. // And water? | xylem :: It is in the wood inside, so it survives when the bark is gone.
? 길이 막히면 막힌 곳 바로 앞에서는? | 쌓여요 :: 당은 위에서 내려오니 고리 위쪽에 쌓이고 아래쪽은 모자라요. // When a road is blocked, just before the block | things pile up :: Sugar comes from above, so it collects above the ring and runs short below.
? 뿌리는 당을 스스로 만들 수 있을까요? | 못 만들어요 :: 땅속에는 빛이 없어요. 저장한 녹말로 버티다 떨어지면 뿌리털이 죽고, 그제야 물도 줄어요. // Can roots make their own sugar? | no :: There is no light underground. They live on stored starch. When it runs out, root hairs die and only then does water drop.
#d2
? 끝눈이란? | 줄기 맨 끝의 눈 :: 옆에 난 눈은 곁눈이에요. 곁눈이 자라면 곁가지가 돼요. // What is an apical bud? | the bud at the very top :: Buds on the sides are lateral buds. They grow into branches.
? 끝눈이 있을 때와 없을 때를 견주면 무엇을 알까요? | 끝눈이 곁눈에 주는 영향 :: 없앴더니 곁가지가 늘었다면 끝눈이 막고 있던 거예요. // What does comparing with and without the tip show? | what the tip does to side buds :: If cutting it gives more branches, it was holding them back.
? 끝눈을 자르고 옥신을 발라 주는 까닭은? | 옥신만으로 끝눈을 대신할 수 있는지 보려고 :: 대신할 수 있으면 끝눈이 보내던 신호가 옥신이라는 뜻이에요. // Why cut the tip and add auxin? | to see if auxin alone can replace it :: If it can, auxin is the signal the tip was sending.
? 맹물을 바른 묶음은 왜 있을까요? | 바르는 일 자체의 영향을 빼려고 :: 이런 비교 기준을 대조군이라고 해요. // Why is there a plain water group? | to rule out the effect of just applying something :: This is called a control.
@sch3u-b
#t3
? 고체 소금은 왜 전기가 안 통할까요? | 이온이 제자리에 묶여 있어서 :: 녹이거나 물에 풀면 이온이 움직여 통해요. // Why does solid salt not conduct? | its ions are locked in place :: Melt or dissolve it and they move, so it conducts.
? 금속은 고체인데 왜 통할까요? | 자유롭게 움직이는 전자가 있어서 :: 금속 결합은 많은 원자가 바깥 전자를 함께 쓰는 거예요. // Why does a solid metal conduct? | it has electrons that move freely :: In metallic bonding, many atoms share their outer electrons.
? 설탕이나 얼음은 왜 쉽게 녹을까요? | 분자끼리의 약한 힘만 끊으면 돼서 :: 분자 안의 결합은 그대로예요. // Why do sugar and ice melt easily? | only the weak pull between molecules must break :: The bonds inside each molecule stay.
? 모래(SiO₂)는 왜 아주 높은 온도에서야 녹을까요? | 모든 원자가 공유 결합으로 이어져 있어서 :: 따로 떨어진 분자가 없어 강한 결합을 직접 끊어야 해요. 공유 그물이라고 해요. // Why does sand (SiO₂) need a very high temperature to melt? | every atom is joined by covalent bonds :: There are no separate molecules, so strong bonds must break. It is a covalent network.
#a1
? 90점이 70%, 60점이 30%인 반의 평균은? | 81점 :: 90 × 0.70 + 60 × 0.30이에요. 많은 쪽으로 치우쳐요. // 70% of a class scored 90 and 30% scored 60. The average is | 81 :: 90 × 0.70 + 60 × 0.30. It leans toward the larger group.
? 69.15%를 곱하려면? | 0.6915로 바꿔요 :: 100으로 나누어요. // To multiply by 69.15%, write it as | 0.6915 :: Divide by 100.
? 두 동위 원소의 비율이 같지 않으면 평균은 한가운데일까요? | 흔한 쪽으로 치우쳐요 :: 어느 쪽이 흔한지 먼저 보고 답을 어림해 두세요. // If the two isotopes are not equally common, is the average in the middle? | no, it leans to the common one :: Check which is common and estimate first.
#a2
~pt 3,11,19
? 표에서 아래로 내려가면 전자 껍질의 수는? | 하나씩 늘어요 :: Li는 2층, Na는 3층, K는 4층이에요. // Going down the table, the number of shells | grows by one each row :: Li has 2, Na has 3 and K has 4.
? 자석이 멀어지면 끄는 힘은? | 약해져요 :: 바깥 전자도 핵에서 멀면 약하게 붙들려 떼기 쉬워요. // As a magnet moves away, its pull | weakens :: An outer electron far from the nucleus is held weakly and is easy to remove.
? 세 원소가 원자 하나에서 내놓는 전자는? | 모두 하나 :: 그래서 전자 1몰을 얻으려면 금속도 1몰이 필요해요. 1몰의 질량만 견주면 돼요. // How many electrons does one atom of each give? | one :: So 1 mole of electrons needs 1 mole of metal. Just compare the masses of 1 mole.
#a3
? 금속과 비금속이 만나면 어떤 결합? | 이온 결합 :: 비금속끼리면 공유 결합으로 분자를 만들어요. // A metal with a non-metal forms what bond? | ionic :: Non-metals together share electrons and form molecules.
? 염화 나트륨, 염화 칼슘, 설탕 가운데 분자 물질은? | 설탕 :: C, H, O는 모두 비금속이에요. // Which of sodium chloride, calcium chloride and sugar is molecular? | sugar :: C, H and O are all non-metals.
? 물에 녹아 전기가 통하려면 무엇이 있어야 할까요? | 움직이는 전하, 곧 이온 :: 설탕은 전하 없는 분자로 흩어져요. 녹는점도 함께 봐요. // For a solution to conduct, it needs | moving charges, such as ions :: Sugar spreads out as neutral molecules. Check the melting point too.
? Ca²⁺와 Cl⁻의 전하를 0으로 맞추면? | 1 대 2 :: +2를 지우려면 −1이 둘 필요해요. // Balance Ca²⁺ and Cl⁻ to zero. | 1 to 2 :: Two −1 charges cancel +2.
#d1
~pt 11,12,13,14,15,16,17,18
? 이온화 에너지란? | 전자 하나를 떼어 내는 데 드는 에너지 :: 둘째, 셋째 전자는 남은 전자가 더 세게 붙들려 점점 많이 들어요. // What is ionization energy? | the energy to remove one electron :: Each next electron is held more tightly, so it takes more.
? 바깥 껍질의 전자를 다 떼고 안쪽 껍질을 건드리면? | 갑자기 훨씬 많이 들어요 :: 안쪽은 핵에 가깝고 꽉 차 있어서예요. // Once the outer electrons are gone and you reach an inner shell? | the energy jumps :: Inner electrons are close to the nucleus in a full shell.
? 나트륨은 몇째 전자에서 뛸까요? | 둘째 :: 바깥 전자가 1개라 하나를 떼면 끝이에요. 뛰기 바로 앞까지의 개수가 바깥 전자의 수예요. // At which electron does sodium jump? | the second :: It has one outer electron. The count before the jump is the number of outer electrons.
? 바깥 전자가 6개인 3주기 원소는? | 황 (S) :: 위의 표 셋째 줄에서 왼쪽부터 여섯째를 찾아요. 금속은 전자를 잃고 비금속은 얻어 8개를 채워요. // Which period 3 element has 6 outer electrons? | sulfur (S) :: Count six from the left in the third row. Metals lose electrons and non-metals gain them to reach 8.
#d2
? 네 물질을 먼저 어떤 종류로 나눌 수 있을까요? | 이온, 분자, 금속, 공유 그물 :: NaCl은 금속 + 비금속, PCl₃는 작은 분자, Fe는 금속, SiO₂는 모래의 그물이에요. // What four types of solid are there? | ionic, molecular, metallic, covalent network :: NaCl is metal + non-metal, PCl₃ is a small molecule, Fe is a metal and SiO₂ is the network in sand.
? 고체일 때도 전기가 통하는 것은? | 금속 :: 움직이는 전자가 늘 있어요. // Which conducts even as a solid? | metal :: Its electrons are always free to move.
? 녹았을 때만 통하는 것은? | 이온 물질 :: 고체에서는 이온이 묶여 있어요. // Which conducts only when melted? | ionic :: Its ions are locked in the solid.
? 안 통하는 둘 가운데 녹는점이 아주 낮은 것과 아주 높은 것은? | 분자 물질과 공유 그물 :: 약한 힘만 끊느냐, 강한 결합을 끊느냐의 차이예요. // Two never conduct. The one with a very low and the one with a very high melting point are | molecular and covalent network :: One breaks weak pulls, the other strong bonds.
@sch3u-c
#a1
? 질소 기체의 화학식은? | N₂ :: 질소, 산소, 수소, 염소 기체는 원자 둘이 짝을 이뤄요. // What is the formula of nitrogen gas? | N₂ :: Nitrogen, oxygen, hydrogen and chlorine gases go in pairs.
? 왼쪽에 N이 3개, 오른쪽에 2개면 몇으로 맞출까요? | 6 :: 3과 2의 최소공배수예요. 앞의 계수만 바꿔요. // 3 N on the left and 2 on the right. Aim for | 6 :: It is the least common multiple. Change only the numbers in front.
? 한 물질이 여럿으로 나뉘면 반응의 종류는? | 분해 :: 여럿이 하나가 되면 합성이에요. // One substance into several is | decomposition :: Several into one is synthesis.
#a2
? 금속이 녹슨다는 것은 원자가 무엇을 잃는 일일까요? | 전자 :: 전자를 잃으면 이온이 되어 떨어져 나가요. // When metal corrodes, its atoms lose | electrons :: They become ions and come away.
? 활동도 서열에서 위에 있을수록? | 전자를 더 쉽게 내놓아요 :: Mg > Al > Zn > Fe > Cu > Ag 차례예요. // Higher in the activity series means a metal | gives up electrons more easily :: The order is Mg > Al > Zn > Fe > Cu > Ag.
? 두 금속이 붙어 있으면 어느 쪽이 먼저 녹을까요? | 위에 있는 쪽 :: 먼저 전자를 내주어 아래 금속을 지켜 줘요. 철과 아연, 철과 구리를 저마다 견주어 보세요. // If two metals touch, which corrodes first? | the higher one :: It gives electrons and protects the lower one. Compare iron with zinc, then with copper.
#a3
? 완전 연소와 불완전 연소는 무엇이 다를까요? | 산소가 넉넉한지 :: 넉넉하면 CO₂, 모자라면 CO나 그을음(C)이 생겨요. // What separates complete from incomplete combustion? | whether there is enough oxygen :: Plenty gives CO₂. Too little gives CO or soot (C).
? CH₄ + O₂ → CO₂ + H₂O는 어떤 차례로 맞출까요? | C, H, 마지막에 O :: O₂는 혼자 있는 원소라 맨 나중에 맞추면 다른 것이 안 흐트러져요. // In what order do you balance CH₄ + O₂ → CO₂ + H₂O? | C, then H, then O last :: O₂ is an element by itself, so fixing it last disturbs nothing.
? O가 13개 필요한데 O₂는 둘씩이면? | 6.5개라 식 전체를 2배로 해요 :: 그래서 C₄H₁₀ 앞에 2가 붙어요. // You need 13 O but O₂ comes in twos? | that is 6.5, so double the whole equation :: This is why C₄H₁₀ gets a 2 in front.
? 닫힌 텐트에서 불이 오래 타면 산소는? | 줄어들어요 :: 파란 불꽃이 노랗게 바뀌는 까닭을 여기서 찾아보세요. // A flame burns for long in a closed tent. Oxygen | runs low :: Use this to explain why blue turns to yellow.
#d1
? 금속 A를 B의 용액에 넣었더니 반응했어요. 더 활발한 것은? | A :: 센 쪽이 약한 쪽을 밀어내고 이온 자리를 차지해요. // Metal A reacts in a solution of B. Which is more active? | A :: The stronger one pushes the weaker out of solution.
? 반응이 없었다면? | A가 B보다 약해요 :: 반응이 없는 것도 중요한 증거예요. // And if nothing happens? | A is less active than B :: No reaction is evidence too.
? 표에서 차례를 정하는 쉬운 방법은? | 금속마다 이긴 횟수를 세요 :: 많이 밀어낸 금속이 가장 위예요. // What is an easy way to rank them? | count each metal's wins :: The one that displaces the most is on top.
? 산에서 기포(H₂)가 나려면 금속은 서열에서 어디에 있어야 할까요? | 수소보다 위 :: 산 속의 H⁺를 밀어내야 하니까요. 이 표에 수소가 있는지 보세요. // To make bubbles of H₂ in acid, a metal must be | above hydrogen in the series :: It has to push out H⁺. See whether hydrogen is in this table.
#d2
? 프로페인 C₃H₈이 완전히 타면 CO₂와 H₂O는 몇 개씩? | 3개와 4개 :: 탄소 3개가 CO₂ 3개로, 수소 8개가 둘씩 H₂O 4개로 가요. // Burn C₃H₈ completely. How many CO₂ and H₂O? | 3 and 4 :: 3 carbons make 3 CO₂. 8 hydrogens, two each, make 4 H₂O.
? 오른쪽의 산소 원자는 모두 몇 개? | 10개 :: CO₂에 3 × 2, H₂O에 4 × 1이에요. 그래서 O₂는 5개예요. // How many oxygen atoms are on the right? | 10 :: 3 × 2 in CO₂ and 4 × 1 in H₂O. So 5 O₂.
? 산소가 모자라면 탄소는 어떻게 될까요? | CO나 그을음(C)이 돼요 :: 뜨거운 그을음이 노랗게 빛나요. 표에서 어느 버너가 그런지 찾아보세요. // If oxygen is short, carbon becomes | CO or soot (C) :: Hot soot glows yellow. Find that burner in the table.
? 장작이 덜 타 숯이 남으면 나온 열은? | 다 탔을 때보다 적어요 :: 숯을 더 태울 수 있으니 에너지가 아직 그 안에 있어요. // If wood leaves charcoal, the heat released was | less than with full burning :: Charcoal can still burn, so energy is still in it.
@sch3u-d
#t3
? 몰은 왜 쓸까요? | 원자는 너무 작아 묶음으로 세려고 :: 달걀 12개를 한 판으로 세듯 6.02 × 10²³개를 1몰로 세요. // Why use moles? | atoms are too tiny to count singly :: Like a dozen eggs, 6.02 × 10²³ make 1 mole.
? 화학량론 문제의 세 걸음은? | 질량 → 몰 → 다른 물질의 몰 → 질량 :: 계수는 몰의 비라서 그램끼리는 바로 바꿀 수 없어요. 늘 몰로 건너가요. // What is the path for these problems? | mass → moles → moles of the other → mass :: The coefficients compare moles, not grams, so always cross over in moles.
#a1
? 물 36 g은 몇 몰? (18 g/mol) | 2몰 :: 질량 ÷ 몰 질량이에요. // How many moles is 36 g of water (18 g/mol)? | 2 :: Mass ÷ molar mass.
? 2 C₈H₁₈ → 16 CO₂이면 옥테인 1몰에 CO₂는? | 8몰 :: 16 ÷ 2예요. 탄소가 8개니 당연하지요. // From 2 C₈H₁₈ → 16 CO₂, 1 mole of octane gives | 8 moles of CO₂ :: 16 ÷ 2. It makes sense, since octane has 8 carbons.
? 몰을 다시 그램으로 바꾸려면? | 몰 × 몰 질량 :: CO₂는 44 g/mol이에요. // To turn moles back into grams? | moles × molar mass :: CO₂ is 44 g/mol.
? 생긴 기체가 연료보다 무거울 수 있을까요? | 네, 공기의 산소가 붙으니까요 :: 친구가 빠뜨린 것이 바로 이 산소예요. // Can the gas weigh more than the fuel? | yes, oxygen from the air joins on :: That oxygen is what the friend forgot.
#a2
? H₂O에서 산소의 질량 비율은? | 16 ÷ 18 = 89% :: 그 원소의 질량 ÷ 전체 몰 질량이에요. // What percent of H₂O is oxygen by mass? | 16 ÷ 18 = 89% :: Mass of that element ÷ molar mass.
? 요소 CO(NH₂)₂에 질소는 몇 개? | 2개 :: 괄호 밖의 2가 안의 것을 모두 두 번 세요. // How many N atoms are in urea, CO(NH₂)₂? | 2 :: The 2 outside the bracket doubles everything inside.
? 20 kg 가운데 40%가 질소면? | 8 kg :: 봉지 값을 이 8로 나누면 질소 1 kg의 값이 나와요. // If 40% of 20 kg is nitrogen? | 8 kg :: Divide the bag's price by 8 for the cost of 1 kg of nitrogen.
#a3
? 빵 2장과 치즈 1장으로 샌드위치를 만들어요. 빵 10장, 치즈 8장이면 몇 개? | 5개 :: 빵이 먼저 떨어져요. 먼저 떨어지는 쪽이 한계 반응물이에요. // A sandwich needs 2 bread and 1 cheese. With 10 bread and 8 cheese? | 5 :: Bread runs out first. What runs out first is the limiting reactant.
? 1 대 1 반응에서 0.01몰과 0.05몰이면 한계는? | 0.01몰인 쪽 :: 그램이 아니라 몰로 견주어요. // In a 1 : 1 reaction with 0.01 mol and 0.05 mol, the limit is | the 0.01 mol :: Compare moles, not grams.
? 이론적 수득량이란? | 한계 반응물이 모두 바뀌었을 때의 양 :: 실제로 얻은 양을 이것으로 나누면 수득률이에요. // What is theoretical yield? | the amount if all the limiting reactant changed :: Actual ÷ theoretical is the percent yield.
#d1
? N₂ + 3H₂에서 N₂ 1몰에 필요한 H₂는? | 3몰 :: 계수가 레시피예요. N₂가 2몰이면 6몰이 필요해요. // In N₂ + 3H₂, 1 mole of N₂ needs | 3 moles of H₂ :: The coefficients are the recipe. 2 moles of N₂ need 6.
? 한계 반응물은 어떻게 찾을까요? | 한쪽을 다 쓰는 데 필요한 양과 가진 양을 견주어요 :: 가진 것이 모자란 쪽이 한계예요. // How do you find the limiting reactant? | compare what is needed with what you have :: The one you are short of is limiting.
? H₂ 3몰에서 NH₃는? | 2몰 :: 계수의 비 2/3를 곱해요. 늘 한계 반응물에서 시작해요. // 3 moles of H₂ give how much NH₃? | 2 moles :: Multiply by 2/3, the coefficient ratio. Always start from the limiting reactant.
? 남은 반응물은? | 처음 몰 − 쓴 몰 :: 쓴 몰은 한계 반응물의 몰과 계수로 구하고, 마지막에 그램으로 바꿔요. // And the leftover? | starting moles − used moles :: Get used moles from the limiting reactant, then change to grams.
#d2
? 태운 뒤 시료의 탄소는 모두 어디에 있을까요? | CO₂ 속에 :: CO₂ 하나에 탄소가 하나니 CO₂의 몰 = 탄소의 몰이에요. // After burning, where is all the carbon? | in the CO₂ :: Each CO₂ has one carbon, so moles of CO₂ = moles of C.
? 수소는? | H₂O 속에 :: 물 하나에 수소가 둘이니 몰에 2를 곱해요. // And the hydrogen? | in the H₂O :: Each water has two, so multiply moles by 2.
? 산소는 왜 생성물로 셀 수 없을까요? | 공기에서 온 산소가 섞여서 :: 그래서 시료의 질량에서 C와 H의 질량을 빼요. // Why not count oxygen from the products? | oxygen from the air is mixed in :: So subtract the masses of C and H from the sample.
? 몰의 비가 1 : 2 : 1이면 실험식은? | CH₂O :: 몰 질량을 실험식의 질량으로 나눈 수만큼 아래 수에 곱하면 분자식이에요. // A mole ratio of 1 : 2 : 1 gives what empirical formula? | CH₂O :: Divide the molar mass by its mass, and multiply the subscripts by that number.
@sch3u-e
#a1
? 몰 농도는? | 녹은 물질의 몰 ÷ 용액의 L :: 0.5몰이 2 L에 있으면 0.25 mol/L예요. // What is molar concentration? | moles of solute ÷ litres of solution :: 0.5 mol in 2 L is 0.25 mol/L.
? 100 mL에 1 g이면 300 mL에는? | 3 g :: 부피가 3배면 녹은 것도 3배예요. 이 질량을 몰로 바꿔요. // 1 g in 100 mL. In 300 mL? | 3 g :: Three times the volume, three times the solute. Then change to moles.
? 주스에 물을 타면 주스 속 설탕의 양은? | 그대로예요 :: 그래서 진할 때의 몰(c₁V₁)과 묽힌 뒤의 몰(c₂V₂)이 같아요. // Add water to juice. The amount of sugar | stays the same :: So moles before, c₁V₁, equal moles after, c₂V₂.
#a2
? 물에 녹으면 Na₂CO₃는? | Na⁺ 2개와 CO₃²⁻ 1개로 갈라져요 :: 이온 물질은 이온으로 흩어져요. // In water, Na₂CO₃ becomes | two Na⁺ and one CO₃²⁻ :: Ionic compounds separate into ions.
? 앞뒤로 그대로 녹아 있는 이온은? | 구경꾼 이온 :: 알짜 이온 반응식에서는 빼고, 실제로 만난 이온만 써요. // Ions that stay dissolved throughout are called | spectator ions :: Leave them out of the net ionic equation.
? 1 L에 10 mg이면 200 L에는? | 2000 mg = 2 g :: 모두의 질량을 구해 몰로 바꾸고, 1 대 1이니 같은 몰의 탄산 나트륨이 필요해요. // 10 mg in each litre. In 200 L? | 2000 mg = 2 g :: Get the total mass, change to moles, and match it 1 to 1 with sodium carbonate.
#a3
? 원점을 지나는 직선은 무슨 뜻일까요? | 둘이 비례해요 :: 압력이 2배면 녹는 양도 2배예요. // A straight line through zero means | the two are proportional :: Twice the pressure dissolves twice as much.
? 1 L에 0.1몰이면 0.5 L에는? | 0.05몰 :: 농도 × 부피(L)예요. 355 mL는 0.355 L예요. // At 0.1 mol per litre, 0.5 L holds | 0.05 mol :: Concentration × volume in litres. 355 mL is 0.355 L.
? 기체 1몰이 24.8 L면 0.1몰은? | 2.48 L :: 몰 × 1몰의 부피예요. // If 1 mole of gas is 24.8 L, 0.1 mole is | 2.48 L :: Moles × volume of one mole.
#d1
? KI를 넉넉히 넣으면 물속의 납 이온은? | 거의 모두 앙금이 돼요 :: 모자라면 납이 물에 남아 적게 재게 돼요. // With plenty of KI, the lead ions | nearly all become solid :: With too little, some lead stays in the water and you measure too low.
? PbI₂ 1몰에 든 납은? | 1몰 :: 화학식의 Pb에는 아래 수가 없으니 하나예요. 앙금의 몰이 곧 납의 몰이에요. // 1 mole of PbI₂ holds how much lead? | 1 mole :: Pb has no subscript, so one. Moles of solid equal moles of lead.
? 앙금의 질량에서 몰을 구하려면? | 질량 ÷ 몰 질량 :: 461.0 g/mol로 나누어요. // To get moles from the mass of solid? | mass ÷ molar mass :: Divide by 461.0 g/mol.
? mol/L를 mg/L로 바꾸려면? | 납의 몰 질량을 곱하고 1000을 곱해요 :: 먼저 g/L가 되고, 1 g은 1000 mg이에요. // To turn mol/L into mg/L? | multiply by lead's molar mass, then by 1000 :: First you get g/L, and 1 g is 1000 mg.
#d2
? 적정은 무엇을 하는 실험일까요? | 농도를 아는 용액으로 모르는 용액을 재는 것 :: 산을 꼭 없애는 데 염기가 얼마나 들었는지 봐요. // What does a titration do? | measures an unknown with a known solution :: You see how much base just uses up the acid.
? 네 값 가운데 하나만 많이 다르면? | 평균에서 빼요 :: 처음은 대강 빨리 재는 연습이라 벗어나기 쉬워요. // One of four readings is far off. You | leave it out of the average :: The first is a rough trial.
? 쓴 NaOH의 몰은? | 농도 × 부피 :: 부피를 mL로 넣으면 밀리몰(mmol)이 나와요. 1 대 1 반응이니 산도 같은 몰이에요. // Moles of NaOH used? | concentration × volume :: With mL you get millimoles. In a 1 : 1 reaction, the acid is the same.
? 10배로 묽혀서 쟀다면 처음 농도는? | 잰 값의 10배 :: 묽힌 것을 되돌려요. g/L로 바꾸려면 몰 질량을 곱해요. // If you diluted 10 times before measuring, the original is | 10 times your result :: Undo the dilution. Multiply by molar mass for g/L.
@sch3u-f
#a1
? 계기가 0이면 타이어 속 압력도 0일까요? | 아니요, 바깥 공기와 같아요 :: 계기는 바깥보다 얼마나 높은지만 보여 줘요. 진짜 압력은 101을 더해요. // If a gauge reads 0, is the pressure 0? | no, it equals the outside air :: A gauge shows only the extra. Add 101 for the real pressure.
? 섭씨를 켈빈으로 바꾸려면? | 273을 더해요 :: 20 °C는 293 K예요. −25 °C는 248 K예요. // To change Celsius to kelvin? | add 273 :: 20 °C is 293 K and −25 °C is 248 K.
? 부피가 그대로면 온도가 반이 될 때 압력은? | 반이 돼요 :: 켈빈으로 셀 때만 맞아요. P₁/T₁ = P₂/T₂예요. 답은 다시 계기 값으로 바꿔요. // At fixed volume, halve the temperature and the pressure | halves :: This works only in kelvin: P₁/T₁ = P₂/T₂. Change back to a gauge reading at the end.
#a2
? 더운 공기는 왜 가벼울까요? | 같은 부피에 든 분자가 적어서 :: 분자가 빨라져 서로 멀어져요. // Why is hot air lighter? | fewer molecules fit in the same volume :: They move faster and spread out.
? PV = nRT를 1 L에 든 몰수로 바꾸면? | n/V = P/(RT) :: 양쪽을 V와 RT로 나누었어요. 여기에 몰 질량을 곱하면 밀도(g/L)예요. // Turn PV = nRT into moles per litre. | n/V = P/(RT) :: Divide both sides by V and RT. Multiply by molar mass for density in g/L.
? 풍선이 들어 올릴 수 있는 질량은? | 밀려난 찬 공기의 질량 − 안의 더운 공기의 질량 :: 물에 뜨는 것과 같은 원리예요. 여기서 천과 바구니 450 kg을 먼저 빼요. // How much can a balloon lift? | mass of cold air pushed aside − mass of hot air inside :: It is like floating in water. Take off the 450 kg of balloon first.
#a3
? 공기의 압력은 누가 만들까요? | 산소와 질소가 저마다 벽을 때려서 :: 둘의 몫을 더하면 전체예요. 저마다의 몫을 부분 압력이라고 해요. // What makes air pressure? | oxygen and nitrogen each hitting the walls :: Their shares add up to the total. Each share is a partial pressure.
? 전체 200 kPa에 산소가 21%면 산소의 몫은? | 42 kPa :: 전체 압력 × 비율이에요. // In a total of 200 kPa with 21% oxygen, oxygen's share is | 42 kPa :: Total pressure × fraction.
? 10 m마다 101 kPa가 더해지면 20 m에서는? | 303 kPa :: 물 위의 공기 101에 101 × 2를 더해요. 30 m도 이렇게 구해요. // Adding 101 kPa every 10 m, the pressure at 20 m is | 303 kPa :: 101 for the air above plus 101 × 2. Do 30 m the same way.
#d1
? 기체의 압력을 구하려면 식에 무엇이 필요할까요? | 몰, 온도(K), 부피(L) :: PV = nRT에서 P = nRT ÷ V예요. // What do you need for the pressure of a gas? | moles, temperature in K, volume in L :: From PV = nRT, P = nRT ÷ V.
? 문제에는 고체의 질량만 있어요. 기체의 몰은? | 고체의 몰을 구해 계수로 바꿔요 :: 2NaN₃ → 2Na + 3N₂이니 고체 2몰에 기체 3몰이에요. // You only have the mass of a solid. How do you get moles of gas? | find moles of solid, then use the coefficients :: 2NaN₃ → 2Na + 3N₂, so 2 moles of solid give 3 of gas.
? 고체 4몰이면 N₂는? | 6몰 :: 4 × 3/2예요. 이제 이 수가 n이에요. // 4 moles of solid give how much N₂? | 6 moles :: 4 × 3/2. That number is n.
? 27 °C는? | 300 K :: 273을 더해 식에 넣어요. // 27 °C is | 300 K :: Add 273 before using the formula.
#d2
? 압력이 반이 되면 기체의 부피는? | 2배 :: 온도가 같을 때예요. 누르는 힘이 약하면 부풀어요. // Halve the pressure and the volume of a gas | doubles :: This is at the same temperature. Less squeeze, more swelling.
? 온도(K)가 내려가면 부피는? | 줄어요 :: 압력이 같을 때예요. 하늘에서는 두 가지가 함께 일어나 서로 겨뤄요. // And as the temperature in kelvin falls? | it shrinks :: This is at the same pressure. Up high both happen and compete.
? 둘을 한 식에 쓰면? | V₂ = V₁ × (P₁ ÷ P₂) × (T₂ ÷ T₁) :: 첫 괄호는 부풀리는 몫, 둘째 괄호는 줄이는 몫이에요. 몇 배씩인지 따로 보세요. // Put both in one formula. | V₂ = V₁ × (P₁ ÷ P₂) × (T₂ ÷ T₁) :: The first bracket swells it and the second shrinks it. Look at each factor.
? 20 km에서는 90 m³보다 작고 30 km에서는 크다면? | 그 사이에서 터져요 :: 두 값 가운데 90에 가까운 쪽을 보고 높이를 어림해요. // Below 90 m³ at 20 km and above it at 30 km? | it bursts in between :: See which value is nearer 90 to estimate the height.
@sph3u-b
#a1
? 10초 동안 0에서 20 m/s가 되면 가속도는? | 2 m/s² :: 속도의 변화 ÷ 시간이에요. 1초마다 2 m/s씩 빨라져요. // From 0 to 20 m/s in 10 s is what acceleration? | 2 m/s² :: Change in velocity ÷ time. It gains 2 m/s each second.
? 그래프에서는 무엇이 가속도일까요? | 기울기 :: 속도-시간 그래프가 곧은 선이면 가속도가 일정해요. // What shows acceleration on the graph? | the slope :: A straight velocity-time line means constant acceleration.
? 시간을 모르고 속도와 가속도만 알 때 거리는? | v² = v₀² + 2ad :: 아는 것과 찾는 것이 모두 들어 있고 모르는 것이 없는 식을 골라요. // To get distance without time, use | v² = v₀² + 2ad :: Pick the equation with what you know and what you want, and nothing else.
#a2
? 배는 강물 위에서 동시에 몇 방향으로 움직일까요? | 두 방향 :: 스스로 북쪽으로 가고, 강물이 동쪽으로 실어 가요. // In how many directions does the boat move at once? | two :: It drives north while the river carries it east.
? 직각인 두 속도 6과 8을 합치면? | 10 :: √(6² + 8²)이에요. 피타고라스 정리예요. // Add velocities 6 and 8 at right angles. | 10 :: √(6² + 8²), by the Pythagorean theorem.
? 강을 건너는 시간은 어느 속도가 정할까요? | 북쪽 속도만 :: 강물은 옆으로 옮길 뿐 건너편으로 밀어 주지 않아요. // Which velocity sets the crossing time? | only the northward one :: The river moves you sideways, not across.
? 떠내려간 거리는? | 동쪽 속도 × 그 시간 :: 두 방향을 따로 셈하고 시간으로 이어요. // How far downstream? | eastward speed × that time :: Treat the two directions separately, joined by time.
#a3
? 날던 드론에서 놓은 물건은 곧장 아래로 떨어질까요? | 앞으로 가면서 떨어져요 :: 드론과 같은 빠르기로 날고 있었으니까요. // Does a package dropped from a moving drone fall straight down? | no, it keeps moving forward :: It was already moving with the drone.
? 떨어지는 시간은 앞으로 가는 빠르기에 따라 다를까요? | 같아요 :: 높이만 정해 줘요. 가만히 놓은 돌과 함께 땅에 닿아요. // Does the forward speed change the fall time? | no :: Only the height matters. It lands with a stone dropped from rest.
? 높이에서 시간을 구하는 식은? | h = ½gt² → t = √(2h ÷ g) :: 이 시간에 앞으로 가는 빠르기를 곱하면 거리예요. // How do you get time from height? | h = ½gt² → t = √(2h ÷ g) :: Multiply by the forward speed for the distance.
#d1
? 브레이크를 밟기 전까지 차는? | 처음 빠르기로 계속 가요 :: 사람이 반응하는 0.80초 동안에는 느려지지 않아요. // Before the brake is pressed, the car | keeps its speed :: It does not slow during the 0.80 s of reaction.
? 그래서 거리를 몇 부분으로 나눌까요? | 두 부분 :: 반응하는 동안(빠르기 × 시간)과 느려지는 동안이에요. // So how many parts does the distance have? | two :: Reacting (speed × time) and braking.
? 느려지는 부분에서 마지막 속도는? | 0 :: v² = v₀² + 2ad에 v = 0, a = −6.0을 넣어요. 느려지니 음수예요. // In the braking part, the final velocity is | 0 :: Put v = 0 and a = −6.0 into v² = v₀² + 2ad. It is negative because it slows.
? 그래프에서 거리는 어디에 있을까요? | 선 아래의 넓이 :: 직사각형과 삼각형으로 나누어 확인해요. // Where is distance on the graph? | the area under the line :: Split it into a rectangle and a triangle to check.
#d2
? 비스듬히 던진 공의 속도는 어떻게 다룰까요? | 가로와 세로로 나누어요 :: 가로는 v cos θ, 세로는 v sin θ예요. // How do you handle a ball thrown at an angle? | split its velocity :: Horizontal is v cos θ and vertical is v sin θ.
? 가로 방향 속도는 날아가는 동안? | 그대로예요 :: 옆으로 미는 힘이 없어요. 그래서 담장까지의 시간 = 거리 ÷ 가로 속도예요. // The horizontal speed in flight | stays the same :: Nothing pushes sideways. So time to the fence = distance ÷ horizontal speed.
? 세로 방향은? | 중력 때문에 오르다가 내려와요 :: 높이 = 처음 높이 + 세로 속도 × t − ½gt²이에요. // And vertically? | gravity slows it, then pulls it down :: Height = start height + vertical speed × t − ½gt².
? 넘었는지는 무엇을 견줄까요? | 그때의 높이와 담장의 높이 :: 가로에서 구한 시간을 세로 식에 넣어요. // How do you know if it cleared the fence? | compare its height then with the fence :: Put the time from the horizontal part into the vertical one.
@sph3u-c
#a1
? 저울이 보여 주는 것은? | 저울이 몸을 받치는 힘 :: 중력은 늘 같지만 받치는 힘은 달라질 수 있어요. // What does a scale show? | how hard it pushes up on you :: Gravity stays the same, but this push can change.
? 몸에 작용하는 힘은 둘뿐이에요. 무엇일까요? | 아래로 중력, 위로 받치는 힘 N :: 그림에 화살표 두 개를 그려요. // Just two forces act on you. They are | gravity down and the scale's push N up :: Draw two arrows.
? 위로 빨라지려면 어느 쪽이 커야 할까요? | 위쪽 힘 N :: 알짜힘 = 질량 × 가속도예요. N − 중력 = ma로 써요. 아래로 빨라지면 a가 음수예요. // To speed up upward, which must be larger? | the upward push N :: Net force = mass × acceleration, so N − gravity = ma. For speeding up downward, a is negative.
#a2
? 평평한 길에서 마찰력은? | μ × 질량 × g :: 수직 항력이 무게 mg와 같기 때문이에요. // On a flat road, friction is | μ × mass × g :: The normal force equals the weight, mg.
? 가속도는 힘을 무엇으로 나눌까요? | 질량 :: μmg ÷ m이라 m이 지워져 μg만 남아요. // Acceleration is force divided by | mass :: μmg ÷ m leaves just μg.
? 느려지며 멈추는 거리는? | 속력² ÷ (2 × a) :: v² = v₀² + 2ad에서 나중 속도를 0으로 놓은 거예요. // The stopping distance is | speed² ÷ (2 × a) :: It comes from v² = v₀² + 2ad with a final speed of 0.
#a3
? 중력이 거리에 따라 약해지는 규칙은? | 거리의 제곱으로 나누어요 :: 2배 멀면 4분의 1, 3배 멀면 9분의 1이에요. // How does gravity weaken with distance? | divide by the distance squared :: Twice as far is one quarter. Three times is one ninth.
? 거리는 어디에서 재나요? | 지구의 중심 :: 땅에서가 아니에요. 땅 위의 사람도 이미 6370 km 떨어져 있어요. // Distance is measured from | Earth's centre :: Not from the ground. You are already 6370 km away.
? 400 km 더 올라가면 몇 배 멀어질까요? | (6370 + 400) ÷ 6370 :: 1보다 아주 조금 커요. 제곱해서 9.8을 나누어 보세요. // Going 400 km higher makes the distance how many times larger? | (6370 + 400) ÷ 6370 :: It is just over 1. Square it and divide 9.8 by it.
#d1
? 줄로 이어진 두 상자의 가속도는? | 같아요 :: 줄이 늘어나지 않으니 함께 움직여요. // Two boxes joined by a string accelerate | equally :: The string does not stretch, so they move together.
? 둘을 한 덩어리로 보면 끄는 힘은? | 매달린 상자의 무게 :: 막는 힘은 책상 위 상자의 마찰이에요. 줄의 힘은 덩어리 안쪽의 힘이라 빼요. // Treat both as one object. What drives it? | the hanging box's weight :: Friction on the table box resists. The tension is inside the system, so leave it out.
? 가속도는? | (끄는 힘 − 마찰) ÷ 두 질량의 합 :: 두 상자를 모두 움직여야 하니까요. // The acceleration is | (drive − friction) ÷ total mass :: Both boxes must be moved.
? 줄의 장력은 어떻게 알아낼까요? | 상자 하나만 따로 봐요 :: 책상 위 상자에서는 장력 − 마찰 = 그 상자의 질량 × 가속도예요. // How do you find the tension? | look at one box alone :: For the table box, tension − friction = its mass × acceleration.
#d2
? 질량과 무게는 무엇이 다를까요? | 질량은 어디서나 같고, 무게는 곳마다 달라요 :: 무게 = 질량 × 그곳의 중력장 g예요. // How do mass and weight differ? | mass is the same everywhere, weight changes :: Weight = mass × the local g.
? 행성의 g는 무엇으로 구할까요? | GM ÷ r² :: 질량이 크면 세지고 반지름이 크면 약해져요. 반지름은 꼭 제곱해요. // How do you find g on a planet? | GM ÷ r² :: More mass makes it stronger and a larger radius weaker. Remember to square r.
? 10^23 ÷ 10^12는? | 10^11 :: 거듭제곱끼리는 지수를 빼요. (3 × 10^6)²은 9 × 10^12예요. // 10^23 ÷ 10^12 is | 10^11 :: Subtract exponents. (3 × 10^6)² is 9 × 10^12.
? 로켓이 떠오르려면? | 엔진의 힘이 그곳의 무게보다 커야 해요 :: 남는 힘을 질량으로 나누면 가속도예요. // To lift off, a rocket needs | more thrust than its weight there :: The extra force ÷ mass is the acceleration.
@sph3u-d
#a1
? 물체를 일정한 빠르기로 올리는 일은? | 질량 × g × 높이 :: 빠르기가 그대로면 에너지가 모두 높이로 가요. // The work to raise something at steady speed is | mass × g × height :: With no change in speed, all the energy goes into height.
? 일률은? | 일 ÷ 시간 :: 1초에 몇 J인지예요. 분은 초로 바꿔요. // What is power? | work ÷ time :: It is joules each second. Change minutes to seconds.
? 효율 50%로 100 J의 일을 했다면 넣은 에너지는? | 200 J :: 쓸모 있는 일 ÷ 효율이에요. 넣은 것이 더 커야 하니 나누어요. // If useful work is 100 J at 50% efficiency, the input was | 200 J :: Useful work ÷ efficiency. Input must be larger, so divide.
#a2
? 언덕 위에 멈춰 있을 때의 에너지는? | 위치 에너지 mgh :: 내려오면 운동 에너지 ½mv²으로 바뀌어요. // Standing still on top of a hill you have | potential energy, mgh :: On the way down it becomes kinetic energy, ½mv².
? 마찰이 없으면 mgh와 ½mv²은? | 같아요 :: 양쪽에서 m을 지우면 v = √(2gh)예요. // With no friction, mgh and ½mv² are | equal :: Cancel m on both sides: v = √(2gh).
? 실제로는 더 느리다면 나머지 에너지는? | 마찰로 열이 됐어요 :: 처음 에너지에서 나중 에너지를 빼면 그 양이에요. // If you are actually slower, where is the rest? | friction turned it into heat :: Subtract the final energy from the initial.
#a3
? 물을 식힐 때 나오는 열은? | 질량 × 비열 × 온도 변화 :: 비열은 1 kg을 1 °C 바꾸는 열이에요. 물은 4180 J이에요. // Heat given off when water cools is | mass × specific heat × temperature change :: Specific heat is for 1 kg and 1 °C. Water's is 4180 J.
? 0 °C 얼음이 0 °C 물이 될 때도 열이 들까요? | 많이 들어요 :: 온도는 안 변해도 입자 사이의 힘을 풀어야 해요. 녹음열은 1 kg에 334 000 J이에요. // Does ice at 0 °C need heat to become water at 0 °C? | a lot :: The temperature stays but the particles must be freed: 334 000 J per kg.
? 그 다음 녹은 물은 5 °C까지? | 또 데워져야 해요 :: 그래서 얼음 1 kg이 받는 열은 녹음열 + 4180 × 5예요. 내놓은 열을 이것으로 나누어요. // Then the melted water up to 5 °C | needs more heat :: So 1 kg of ice takes the melting heat + 4180 × 5. Divide the heat given off by this.
#d1
? 위로 올려 둔 물에 저장된 에너지는? | 질량 × g × 높이 :: 물을 배터리처럼 쓰는 거예요. // Energy stored in raised water is | mass × g × height :: The water works as a battery.
? 다시 내려보낼 때 효율이 90%면 얻는 전기는? | 저장된 에너지 × 0.90 :: 올릴 때의 효율 88%는 넣은 전기를 구할 때 써요. 어느 단계인지 가려요. // Coming down at 90% efficiency, the electricity you get is | stored energy × 0.90 :: The 88% is for pumping up. Check which step you are on.
? 1000 J을 100 W로 쓰면 몇 초? | 10초 :: 에너지 ÷ 일률이에요. 400 MW는 4.0 × 10⁸ W이고, 3600초가 1시간이에요. // 1000 J at 100 W lasts | 10 s :: Energy ÷ power. 400 MW is 4.0 × 10⁸ W, and 3600 s is an hour.
#d2
? 2000 W의 5%는? | 100 W :: 0.05를 곱해요. 열 가운데 전기가 되는 몫이에요. // 5% of 2000 W is | 100 W :: Multiply by 0.05. This is the share of heat that becomes electricity.
? 한 달에 100만 원을 벌고 130만 원을 쓰면 저금에서는? | 30만 원이 나가요 :: 달릴 때도 전지가 만드는 만큼을 빼고 모자란 만큼만 배터리에서 나가요. // Earn 100 and spend 130. From savings you take | 30 :: While driving too, the battery supplies only what the generator cannot.
? 배터리에서 나간 에너지는? | 모자란 일률 × 시간(초) :: 30분은 1800초예요. // The energy taken from the battery is | the missing power × time in seconds :: 30 min is 1800 s.
? 다시 채우는 시간은? | 나간 에너지 ÷ 남는 일률 :: 멈춰 있을 때 만드는 것에서 다른 장치가 쓰는 50 W를 먼저 빼요. // The time to recharge is | energy used ÷ spare power :: When parked, first subtract the 50 W other devices use.
@sph3u-e
#a1
? 메아리가 돌아온 시간에 소리는 얼마나 갔을까요? | 거리의 두 배 :: 가고 오고 했으니 마지막에 반으로 나누어요. // In the time of an echo, sound travels | twice the distance :: There and back, so halve it at the end.
? 물속에서 소리의 빠르기는 공기와 같을까요? | 더 빨라요 :: 문제에 있는 값 가운데 지금 소리가 지나가는 곳의 것을 골라요. // Is sound in water the same speed as in air? | faster :: Pick the value for the material the sound is in.
? 파장은? | 빠르기 ÷ 진동수 :: v = fλ예요. 50 kHz는 50 000 Hz예요. // Wavelength is | speed ÷ frequency :: v = fλ. 50 kHz is 50 000 Hz.
#a2
? 양 끝이 묶인 줄이 가장 단순하게 떨리면 줄의 길이는? | 파장의 절반 :: 그림에서 봉우리가 하나뿐이에요. 파장은 봉우리와 골을 합친 길이예요. // A string fixed at both ends in its simplest vibration has a length of | half a wavelength :: There is only one hump. A wavelength is a hump and a dip.
? 줄을 누르면 무엇이 바뀌고 무엇이 그대로일까요? | 길이는 짧아지고 파동의 빠르기는 그대로 :: 빠르기는 줄의 굵기와 당긴 세기가 정해요. // Press a string. What changes and what does not? | length shortens, wave speed stays :: Speed depends on the string's thickness and tension.
? 빠르기가 같은데 파장이 짧아지면 진동수는? | 높아져요 :: f = v ÷ λ예요. 원하는 진동수에서 파장을 구하고, 반으로 나누면 길이예요. // Same speed, shorter wavelength. The frequency | rises :: f = v ÷ λ. From the wanted frequency find λ, then halve it for the length.
#a3
? 1초에 100번 떨리면 한 번에 걸리는 시간은? | 0.01초 :: 주기 = 1 ÷ 진동수예요. // 100 vibrations a second. One takes | 0.01 s :: Period = 1 ÷ frequency.
? 두 파동이 만나면 그 자리의 값은? | 둘을 더해요 :: +3과 +2면 +5, +3과 −3이면 0이에요. 중첩의 원리예요. // When two waves meet, the value there is | their sum :: +3 and +2 make +5. +3 and −3 make 0. This is superposition.
? 늘 0이 되게 하려면 어떤 파동을 더할까요? | 크기가 같고 반대로 움직이는 파동 :: 반 주기 늦은 같은 파동이 꼭 그래요. // To get 0 all the time, add | an equal wave moving the opposite way :: The same wave delayed by half a period does this.
#d1
? 정상파의 마디란? | 늘 가만히 있는 곳 :: 이웃한 마디 사이는 반 파장이에요. // What is a node in a standing wave? | a spot that never moves :: Neighbouring nodes are half a wavelength apart.
? 막힌 관의 길이를 늘리다가 소리가 커졌다면, 다시 커질 때까지 늘어난 길이는? | 반 파장 :: 첫 번째 길이는 관 끝의 영향이 섞여 있어서, 두 길이의 차이를 써요. // A closed tube gets loud, then loud again when longer by | half a wavelength :: The first length has an error from the open end, so use the difference.
? 반 파장을 알면 소리의 빠르기는? | 진동수 × (반 파장 × 2) :: v = fλ예요. // From half a wavelength, the speed is | frequency × (twice that) :: v = fλ.
? 빠르기에서 온도를 구하려면? | v = 331 + 0.61T를 T에 대해 풀어요 :: 331을 빼고 0.61로 나누어요. // To get temperature from speed? | solve v = 331 + 0.61T for T :: Subtract 331 and divide by 0.61.
#d2
? 번개와 천둥의 시간 차로 무엇을 알 수 있을까요? | 떨어진 거리 :: 빠른 것과 느린 것이 함께 떠나면 멀수록 차이가 벌어져요. P파와 S파도 그래요. // What does the gap between lightning and thunder tell you? | the distance :: If a fast and a slow signal start together, the gap grows with distance. P and S waves do the same.
? 거리 d를 3.5 km/s로 가는 시간은? | d ÷ 3.5 :: 거리를 아직 몰라도 글자로 두고 쓸 수 있어요. // The time to cover d at 3.5 km/s is | d ÷ 3.5 :: You can write it with a letter before you know d.
? 두 시간의 차이가 30초라는 식은? | d/3.5 − d/6.0 = 30 :: 느린 파가 더 오래 걸리니 느린 쪽에서 빼요. // Write that the two times differ by 30 s. | d/3.5 − d/6.0 = 30 :: The slower wave takes longer, so subtract from it.
? 어떻게 풀까요? | d를 묶어요: d × (1/3.5 − 1/6.0) = 30 :: 괄호 안을 계산하고 30을 나누어요. // How do you solve it? | take out d: d × (1/3.5 − 1/6.0) = 30 :: Work out the bracket, then divide 30 by it.
@sph3u-f
#a1
? 직렬에서 전체 저항은? | 모두 더해요 :: 전류가 하나씩 다 지나야 하니까요. 똑같은 것이 50개면 곱하면 돼요. // Total resistance in series is | the sum :: Current passes through every one. For 50 identical ones, multiply.
? 직렬에서 전류는 전구마다? | 같아요 :: 길이 하나뿐이에요. I = V ÷ R로 전체에서 한 번만 구해요. // Current in series is | the same in every bulb :: There is one path. Find it once from I = V ÷ R for the whole.
? 전구 하나의 전압은? | 전류 × 그 전구의 저항 :: 모두 더하면 다시 120 V가 되는지 확인해요. // The voltage on one bulb is | current × its own resistance :: Check that they add back to 120 V.
#a2
? P = IV에서 같은 전력을 높은 전압으로 보내면 전류는? | 작아져요 :: 전압이 10배면 전류는 10분의 1이에요. // From P = IV, sending the same power at higher voltage makes the current | smaller :: 10 times the voltage, one tenth the current.
? 전선에서 잃는 전력은? | I² × R :: 전류의 제곱이라 전류가 조금만 줄어도 크게 줄어요. // Power lost in the wires is | I² × R :: It goes as current squared, so a smaller current saves a lot.
? 전류가 반이 되면 손실은? | 4분의 1 :: 1/2 × 1/2이에요. 두 전압의 전류를 먼저 구해 보세요. // Halve the current and the loss is | one quarter :: 1/2 × 1/2. Find the current for both voltages first.
#a3
? 자석이 코일 옆에 가만히 있으면 전기가 생길까요? | 안 생겨요 :: 자기장이 바뀌어야 해요. 움직여야 생겨요. // Does a still magnet near a coil make electricity? | no :: The magnetic field must change, so it has to move.
? 규칙을 찾으려면 표에서 어떤 두 줄을 견줄까요? | 한 가지만 다른 두 줄 :: 감은 수만 다른 줄, 빠르기만 다른 줄을 골라요. // To find a rule, compare rows where | only one thing differs :: One pair for turns, one pair for speed.
? 하나가 3배, 다른 하나가 2배면 전체는? | 6배 :: 둘 다 비례하면 곱해요. // One factor is 3 times and the other 2 times. Overall? | 6 times :: If both are proportional, multiply.
#d1
? 멀티탭에 꽂은 기구들은 직렬일까요, 병렬일까요? | 병렬 :: 하나를 꺼도 다른 것이 켜져 있으니까요. 모두 120 V를 받아요. // Are things on a power bar in series or parallel? | parallel :: Turn one off and the rest stay on. Each gets 120 V.
? 전력에서 전류를 구하려면? | 전력 ÷ 전압 :: 600 W ÷ 120 V = 5 A예요. // How do you get current from power? | power ÷ voltage :: 600 W ÷ 120 V = 5 A.
? 코드에 흐르는 전류는? | 모든 기구의 전류를 더한 것 :: 작은 길들이 한 큰길로 모이는 것과 같아요. 15 A와 견주어요. // The current in the cord is | the sum of all of them :: Small roads meet on one highway. Compare with 15 A.
? 전선도 저항이 있어 열이 나요. 얼마일까요? | 전류² × 전선의 저항 :: 120 V를 쓰지 않아요. 120 V는 전선이 아니라 기구에 걸리는 전압이에요. // The cord has resistance and heats up by | current² × cord resistance :: Do not use 120 V. That is across the appliances, not the cord.
#d2
? 표에서 무엇부터 지울 수 있을까요? | 아무 영향이 없는 경우 :: 쇳조각이 구리관에서 빨리 떨어졌다면 마찰 때문이 아니에요. // What can you rule out first from the table? | causes that make no difference :: If plain metal falls fast in copper, friction is not the reason.
? 자석이 도체 곁을 지나가면 도체에는? | 전류가 생겨요 :: 자기장이 바뀌면 전류가 흐르는 전자기 유도예요. 플라스틱에는 흐를 수 없어요. // A moving magnet passes a conductor, and in it | a current flows :: A changing field makes a current: induction. Plastic cannot carry one.
? 그 전류는 자석을 도울까요, 방해할까요? | 방해해요 :: 렌츠의 법칙이에요. 도와준다면 공짜로 점점 빨라져 에너지가 저절로 생기는 셈이라 안 돼요. // Does that current help or oppose the magnet? | oppose :: This is Lenz's law. If it helped, energy would appear from nothing.
? 위로 미는 힘이 무게와 같아지면 자석은? | 같은 빠르기로 내려가요 :: 알짜힘이 0이면 멈추는 것이 아니라 속도가 그대로예요. // When the upward force equals its weight, the magnet | falls at a steady speed :: Zero net force means constant velocity, not stopping.
`);
