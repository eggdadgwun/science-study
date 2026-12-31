/* 개념 더 깊이와 수식 완전 풀이: SBI3U. 쓰는 형식은 js/prove.js 첫머리 */
(globalThis.PROVE = globalThis.PROVE || []).push(String.raw`
@sbi3u-b
#1
? 왜 사는 곳이나 색깔로 나누지 않나요? :: 돌고래와 상어는 둘 다 바다에 살고 모양도 비슷하지만, 돌고래는 폐로 숨 쉬고 젖을 먹여요. 사는 곳은 바뀔 수 있어도 조상은 바뀌지 않아요. 그래서 얼마나 최근까지 같은 조상을 나눠 가졌는지로 묶어요. // Why not sort by habitat or colour? :: Dolphins and sharks both live in the sea and look alike, yet dolphins breathe with lungs and nurse their young. Habitat can change but ancestry cannot, so we group by how recently organisms shared an ancestor.
? 계통수는 어떻게 읽나요? :: 끝에 나란히 적힌 순서는 중요하지 않아요. 두 생물에서 가지를 거꾸로 따라가 만나는 점이 공통 조상이에요. 그 점이 끝에 가까울수록 가까운 친척이에요. 사람이 침팬지에서 나온 것이 아니라, 둘이 약 600만~700만 년 전 같은 조상에서 갈라졌어요. // How do I read a phylogenetic tree? :: The order of names along the tips does not matter. Trace two branches back until they meet: that point is their common ancestor. The closer it is to the tips, the closer the relatives. Humans did not come from chimpanzees; both split from a shared ancestor about 6–7 million years ago.
? 학명은 왜 라틴어식으로 쓰나요? :: 늑대를 나라마다 다르게 부르면 논문을 서로 찾을 수 없어요. 라틴어는 지금 일상에서 쓰는 나라가 없어 뜻이 변하지 않고 어느 나라 편도 아니에요. // Why Latin-style names? :: If each country used its own word for wolf, researchers could not find each other's work. Latin is no one's everyday language now, so meanings stay fixed and no country is favoured.
#2
? 세포는 왜 끝없이 커질 수 없나요? :: 필요한 것은 부피만큼 늘지만 드나드는 문은 겉넓이뿐이에요. 한 변이 1인 정육면체는 겉넓이 ÷ 부피가 6이지만, 한 변이 10이면 0.6이에요. 커질수록 속까지 먹이기 어려워요. 진핵세포는 안에 막을 접어 넣어 이 문제를 풀었어요. // Why can't cells grow forever? :: Needs grow with volume, but supplies enter only through the surface. A cube of side 1 has surface ÷ volume = 6; side 10 gives 0.6. Bigger cells struggle to feed their middle. Eukaryotic cells solved this by folding membranes inside.
? 세포 내 공생설의 증거를 하나씩 풀면? :: 미토콘드리아의 DNA는 세균처럼 고리 모양이에요. 리보솜의 크기도 세균 것과 같아요. 막이 두 겹인데 안쪽은 원래 세균의 막, 바깥쪽은 삼킬 때 감싼 막이에요. 게다가 스스로 둘로 나뉘어 늘어나요. 네 가지가 모두 '한때 세균이었다'로 설명돼요. // What are the clues for endosymbiosis? :: Mitochondrial DNA is circular, like bacterial DNA. Its ribosomes match bacterial size. Of the two membranes, the inner was the bacterium's own and the outer came from being engulfed. And mitochondria divide by themselves. "It was once a bacterium" explains all four.
? 핵이 없으면 뒤떨어진 생물인가요? :: 아니에요. 세균은 구조가 간단해 20분 만에 둘로 나뉠 수 있고, 뜨거운 온천부터 우리 창자까지 어디에나 살아요. 단순함이 빠른 적응이라는 장점이 돼요. // Are cells without a nucleus inferior? :: No. Simple bacteria can divide in as little as 20 minutes and live everywhere from hot springs to your gut. Simplicity allows fast adaptation.
#3
? 바이러스는 살아 있나요? :: 스스로 에너지를 만들지도, 혼자 늘어나지도 못해 대부분 생물로 치지 않아요. 하지만 유전 물질이 있고 진화해요. '생물'이라는 선을 사람이 어디에 긋느냐의 문제라서 과학자들도 이야기해요. // Are viruses alive? :: They make no energy and cannot multiply alone, so most scientists say no. Yet they have genetic material and evolve. It depends on where we draw the line, and scientists still discuss it.
? 독감 백신은 왜 해마다 맞나요? :: 독감 바이러스는 유전 물질이 RNA인데, 복사할 때 틀린 글자를 거의 고치지 않아요. 겉모습이 해마다 조금씩 달라져서 작년에 기억한 면역계가 알아보지 못해요. 홍역 바이러스는 겉모습이 거의 변하지 않아 어릴 때 맞은 백신이 오래가요. // Why a flu shot every year? :: Flu's genetic material is RNA, and copying errors are rarely fixed. Its surface changes each year, so your immune memory misses it. Measles hardly changes, so childhood shots last.
? 항생제는 왜 바이러스에 듣지 않나요? :: 항생제는 세균의 세포벽이나 세균의 리보솜처럼 '세균에게만 있는 부품'을 망가뜨려요. 바이러스에는 그런 부품이 아예 없어요. 쓸데없이 먹으면 몸속 세균 가운데 약에 견디는 것만 남겨 내성균을 키워요. // Why don't antibiotics work on viruses? :: They break parts only bacteria have, such as their cell walls or ribosomes. Viruses have none of these. Taking them needlessly leaves behind resistant bacteria.
#4
? 버섯은 왜 식물이 아닌가요? :: 식물은 빛으로 스스로 먹이를 만들지만 버섯은 엽록체가 없어요. 밖으로 효소를 내보내 죽은 나무를 녹인 뒤 흡수해요. 세포벽도 셀룰로스가 아니라 곤충 껍데기와 같은 키틴이에요. 유전자로는 식물보다 동물에 더 가까워요. // Why isn't a mushroom a plant? :: Plants make food from light; mushrooms have no chloroplasts. They release enzymes, dissolve dead wood and absorb it. Their walls are chitin, as in insect shells, not cellulose. Genetically they are closer to animals than to plants.
? 처음 보는 생물의 계를 찾는 순서는? :: ① 핵이 있나? 없으면 세균이나 고세균. ② 세포가 하나인가? 핵이 있고 하나면 대개 원생생물(효모는 균류). ③ 먹이를 만드나, 흡수하나, 먹나? 만들면 식물, 흡수하면 균류, 먹으면 동물. ④ 세포벽으로 확인. 순서대로 물으면 헷갈리지 않아요. // In what order do I identify a kingdom? :: 1) A nucleus? If not, bacteria or archaea. 2) One cell? With a nucleus, usually a protist (yeast is a fungus). 3) Makes, absorbs or eats food? Plant, fungus or animal. 4) Confirm with the cell wall.
? 원생생물은 왜 '잡동사니 상자'라고 하나요? :: 닮아서 묶은 것이 아니라 식물, 동물, 균류에 안 맞아서 모았기 때문이에요. 그 안에는 서로보다 식물이나 동물에 더 가까운 것도 있어요. 그래서 요즘은 DNA에 따라 여러 무리로 다시 나누고 있어요. // Why are protists called a grab bag? :: They were grouped not for likeness but for not fitting elsewhere. Some are closer to plants or animals than to each other, so DNA is now splitting them into several groups.

@sbi3u-c
#1
? 진화는 우연인가요, 아닌가요? :: 두 부분으로 나눠 봐요. 변이가 생기는 것은 우연이에요. 하지만 누가 더 많이 살아남는지는 환경이 정하니 우연이 아니에요. 카드를 섞는 것은 우연이지만 좋은 패가 이기는 것은 우연이 아닌 것과 같아요. // Is evolution random? :: Split it in two. New variation arises by chance. Which variants survive depends on the environment, not chance. Shuffling cards is random; the better hand winning is not.
? 기린의 목은 높은 잎을 먹으려고 길어졌나요? :: 한 마리가 애써서 늘인 목은 자손에게 가지 않아요. 원래 목 길이가 조금씩 달랐고, 긴 쪽이 더 먹거나 짝을 얻어 새끼를 더 남겼어요. 그 일이 수많은 세대 되풀이되어 평균이 길어졌어요. // Did giraffes grow long necks to reach leaves? :: Stretching during life is not inherited. Necks varied from the start; longer-necked ones ate or mated more and left more young. Over many generations the average lengthened.
? 적자생존은 '강한 것이 이긴다'는 뜻인가요? :: 아니에요. 그 환경에서 자손을 많이 남긴 쪽이 '적자'예요. 약하고 느려도 잘 숨거나 새끼를 잘 키우면 적자예요. 환경이 바뀌면 적자도 바뀌어요. // Does "survival of the fittest" mean the strongest win? :: No. The fittest are those that leave the most offspring in that environment. Weak and slow can be fit if they hide well or raise young well. Change the environment and the fittest change too.
#2
? 중간 화석이 없다는 말은 맞나요? :: 많이 있어요. 틱타알릭은 비늘과 아가미가 있는 물고기인데 목과 손목뼈가 있어요. 과학자들은 그런 동물이 있다면 3억 7500만 년 전 얕은 물의 지층일 거라 미리 짐작하고 캐나다 북극에서 찾아냈어요. 짐작이 맞은 것이 이론의 힘이에요. // Are there really no in-between fossils? :: There are many. Tiktaalik had scales and gills but also a neck and wrist bones. Scientists predicted it would lie in shallow-water rock about 375 million years old and found it in Canada's Arctic. Correct predictions are what make a theory strong.
? 흔적 기관은 무엇을 말해 주나요? :: 고래의 몸속에는 걷는 데 쓰지 않는 작은 골반뼈가 있어요. 처음부터 바다 동물로 만들어졌다면 골반 모양일 까닭이 없어요. 땅에서 걷던 조상에게서 물려받았다고 보면 자연스러워요. // What do vestigial structures show? :: Whales have small pelvic bones not used for walking. If they had always been sea animals, there would be no reason for a pelvis shape. Descent from walking ancestors explains it.
? DNA는 어떻게 시계처럼 쓰이나요? :: 갈라진 뒤 두 무리의 DNA에는 서로 다른 돌연변이가 비교적 고르게 쌓여요. 화석으로 나이를 아는 갈래에서 빠르기를 구해 두면, 다른 두 종은 차이의 개수로 언제 갈라졌는지 어림할 수 있어요. 빠르기가 늘 같지는 않아서 오차가 있어요. // How can DNA act as a clock? :: After a split, mutations pile up fairly steadily in each line. Calibrate the pace with a split dated by fossils, then use the number of differences to estimate other splits. The pace varies, so there is some error.
#3
? 열성 유전자는 왜 저절로 사라지지 않나요? :: 하디-바인베르크 식이 그 답이에요. 짝짓기로 섞이기만 해서는 비율이 변하지 않아요. '우성'은 겉으로 보인다는 뜻이지 더 많거나 더 좋다는 뜻이 아니에요. // Why don't recessive alleles vanish on their own? :: Hardy–Weinberg answers this: mixing through mating alone does not change the shares. "Dominant" means visible, not more common or better.
? 작은 집단은 왜 위험한가요? :: 동전을 4번 던지면 모두 앞면일 확률이 16분의 1이나 되지만 1000번이면 거의 0이에요. 몇 마리뿐이면 운만으로 유전자 하나가 통째로 사라질 수 있어요. 다양성이 줄면 새 병에 맞설 변이가 없어요. // Why are small populations at risk? :: Four coin tosses all land heads 1 time in 16, but 1000 tosses almost never. In a tiny group, luck alone can wipe out an allele, leaving no variation to meet a new disease.
= p^2 + 2pq + q^2 = 1 :: 하디-바인베르크 평형 // Hardy–Weinberg equilibrium
" 유전자의 비율 p, q에서 AA, Aa, aa인 개체의 비율을 구해요. // From the allele shares p and q, find the shares of AA, Aa and aa individuals.
~pf hardy
% p + q = 1 :: 대립유전자가 A와 a 두 가지뿐이면 비율의 합은 1이에요. A가 0.7이면 a는 0.3이에요. // With only alleles A and a, the shares add to 1. If A is 0.7, a is 0.3.
% AA = p × p = p^2 :: 난자가 A일 확률 p, 정자가 A일 확률 p예요. 서로 상관없는 두 일이 함께 일어날 확률은 곱해요. // The egg carries A with chance p, and so does the sperm. Independent chances multiply.
% Aa = p × q + q × p = 2pq :: 난자가 A이고 정자가 a인 길과, 거꾸로인 길이 있어 두 번 더해요. 2가 여기서 나와요. // Egg A with sperm a, or the reverse: two routes. That is where the 2 comes from.
% aa = q × q = q^2 :: 둘 다 a예요. // Both carry a.
% p^2 + 2pq + q^2 = (p + q)^2 = 1^2 = 1 :: 모든 경우를 더하면 1이 되어야 하고, 정말 그래요. // All cases must add to 1, and they do.
% p′ = p^2 + {2pq|2} = p(p + q) = p :: 다음 세대의 A 비율이에요. AA는 모두, Aa는 절반만 A를 내요. p로 묶으면 p + q = 1이라 다시 p예요. 섞이기만 해서는 비율이 변하지 않는다는 증명이에요. // The share of A in the next generation: all from AA, half from Aa. Factor out p; since p + q = 1 we get p again. Mixing alone changes nothing.
> 열성 형질이 100명 중 9명이면 q² = 0.09, q = 0.3, p = 0.7이에요. 겉은 정상인데 유전자를 가진 사람은 2 × 0.7 × 0.3 = 0.42, 42%나 돼요. // If 9 in 100 show the recessive trait, q² = 0.09, q = 0.3, p = 0.7. Carriers are 2 × 0.7 × 0.3 = 0.42, a full 42%.
! 집단이 크고, 짝짓기가 무작위이고, 돌연변이·이동·선택이 없을 때만 맞아요. 실제 값이 어긋나면 이 가운데 하나가 일어나고 있다는 신호예요. // It holds only for a large, randomly mating population with no mutation, migration or selection. If real numbers disagree, one of these is happening.
, p ; q ; pq ; 2pq ; p^2  q^2 ; p′ :: A의 비율, a의 비율, 그 곱, 이형의 비율, AA와 aa의 비율, 다음 세대의 A 비율 // share of A, share of a, their product, share of heterozygotes, shares of AA and aa, share of A in the next generation
, AA  Aa  aa  A  a :: 유전자 짝과 유전자 하나 // allele pairs and single alleles
#4
? 한 종이 둘로 갈라지는 일을 단계로 보면? :: ① 강이나 산, 섬이 무리를 나눠요. ② 두 쪽의 먹이, 날씨, 천적이 달라 선택이 다르고, 돌연변이와 우연도 따로 쌓여요. ③ 오래되면 짝짓기 때나 노래, 몸이 달라져요. ④ 다시 만나도 새끼를 못 낳으면 두 종이에요. // What are the steps of speciation? :: 1) A river, mountain or island divides the group. 2) Food, climate and predators differ, so selection differs, and mutations and chance pile up separately. 3) In time breeding season, songs or bodies differ. 4) If they meet and cannot produce fertile young, they are two species.
? 말과 당나귀는 노새를 낳는데 왜 다른 종인가요? :: 말은 염색체가 64개, 당나귀는 62개라 노새는 63개예요. 홀수라 감수 분열에서 짝을 맞출 수 없어 대개 새끼를 낳지 못해요. 유전자가 다음 세대로 이어지지 않으니 두 종은 섞이지 않아요. // Horses and donkeys make mules, so why are they separate species? :: Horses have 64 chromosomes and donkeys 62, so mules have 63. An odd number cannot pair in meiosis, so mules are almost always sterile and genes do not flow between the two.
? 진화는 천천히 일어나기만 하나요? :: 화석에는 오래 그대로이다가 짧은 동안 바뀐 것처럼 보이는 무리도, 조금씩 변한 무리도 있어요. '짧다'는 것도 지질학으로는 수만 년이에요. 세균은 며칠 만에도 약에 견디는 쪽으로 바뀌어요. 세대가 짧을수록 빨라요. // Is evolution always slow? :: Some fossils show long stillness then quick change, others gradual change. "Quick" can still mean tens of thousands of years. Bacteria can evolve resistance in days. Shorter generations mean faster change.

@sbi3u-d
#1
? 상동 염색체와 염색 분체는 어떻게 다른가요? :: 상동 염색체는 엄마 것과 아빠 것 한 쌍이에요. 같은 요리의 두 가지 레시피처럼 자리는 같고 내용이 조금 달라요. 염색 분체는 하나를 복사한 똑같은 두 장이에요. 1분열은 쌍을, 2분열은 복사본을 갈라요. // How do homologous chromosomes differ from sister chromatids? :: Homologues are a pair, one from each parent, like two recipes for the same dish. Sister chromatids are identical photocopies of one. Division 1 separates the pair; division 2 separates the copies.
= 2^n :: 생식세포의 가짓수 // Number of different gametes
" 쌍마다 엄마 것과 아빠 것 중 하나를 고르니, 고르는 방법을 곱해요. // Each pair offers a choice, mother's or father's, so multiply the choices.
% 1쌍 → 2 // 1 pair → 2 :: 엄마 것 또는 아빠 것, 두 가지예요. // Mother's or father's: 2 ways.
% 2쌍 → 2 × 2 = 4 // 2 pairs → 2 × 2 = 4 :: 첫 쌍을 어떻게 골라도 둘째 쌍을 또 두 가지로 골라요. 윗옷 2벌과 바지 2벌로 4가지를 입는 것과 같아요. // Whatever the first pair does, the second has 2 choices, as 2 shirts and 2 pants make 4 outfits.
% n쌍 → 2 × 2 × … × 2 = 2^n // n pairs → 2 × 2 × … × 2 = 2^n :: 쌍이 하나 늘 때마다 2배예요. // Every extra pair doubles it.
% n = 23 → 2^23 = 8 388 608 :: 사람은 23쌍이에요. // Humans have 23 pairs.
% 2^23 × 2^23 ≈ 7.0 × 10^13 :: 정자와 난자가 저마다 이만큼이라, 한 부부의 아이는 약 70조 가지예요. 교차까지 치면 훨씬 더 많아요. // Both sperm and egg have this many, so one couple could have about 70 trillion combinations, far more with crossing over.
> 초파리는 4쌍이라 2⁴ = 16가지예요. // Fruit flies have 4 pairs: 2⁴ = 16.
, n :: 염색체 쌍의 수 // number of chromosome pairs
#2
? 3 : 1인데 왜 실제 자손은 딱 맞지 않나요? :: 확률은 많이 모았을 때의 비율이에요. 동전을 4번 던지면 앞면이 꼭 2번은 아니에요. 멘델은 완두 수천 그루를 세었기 때문에 3 : 1을 볼 수 있었어요. // Why don't real families match 3 : 1 exactly? :: Probability describes large numbers. Four tosses do not always give 2 heads. Mendel saw 3 : 1 because he counted thousands of peas.
= 3 : 1 → 9 : 3 : 3 : 1 :: 한 형질에서 두 형질로 // From one trait to two
" 서로 상관없는 형질은 확률을 따로 구해 곱하면 돼요. // For independent traits, find each probability and multiply.
~draw punnett Aa ; Aa
% aa = {1|2} × {1|2} = {1|4} :: 부모 Aa는 A와 a를 절반씩 줘요. 둘 다 a를 줄 확률은 곱해요. // Each Aa parent gives A or a half the time. Multiply for both giving a.
% A– = 1 − {1|4} = {3|4} :: 나머지는 A가 하나라도 있어 우성으로 보여요. 그래서 3 : 1이에요. // The rest have at least one A and look dominant: 3 : 1.
% A–B– = {3|4} × {3|4} = {9|16} :: AaBb × AaBb에서 두 형질이 서로 상관없으면 저마다의 확률을 곱해요(독립의 법칙). // For AaBb × AaBb, multiply the separate chances (independent assortment).
% A–bb = {3|4} × {1|4} = {3|16}, aaB– = {1|4} × {3|4} = {3|16} :: 하나만 우성인 두 경우예요. // The two cases with one dominant trait.
% aabb = {1|4} × {1|4} = {1|16} :: 둘 다 열성이에요. // Both recessive.
> 9 + 3 + 3 + 1 = 16칸이 모두 나왔어요. 16칸짜리 표를 그리지 않아도 돼요. // 9 + 3 + 3 + 1 = 16, all boxes counted, with no 16-box table needed.
! 두 유전자가 같은 염색체에 가까이 있으면(연관) 함께 다녀서 이 비가 나오지 않아요. // If two genes sit close together on one chromosome (linked), they travel together and this ratio fails.
, A–  A–B–  A–bb  aaB– ; aabb  AaBb  B  Bb :: –는 어느 유전자가 와도 된다는 표시, 두 형질의 유전자 짝 // – means either allele will do, allele pairs for two traits
#3
? 불완전 우성과 공동 우성은 어떻게 다른가요? :: 불완전 우성은 섞여서 중간이 돼요. 빨간 꽃과 흰 꽃에서 분홍 꽃이 나와요. 공동 우성은 섞이지 않고 둘 다 나타나요. AB형 피에는 A 표지와 B 표지가 모두 있어요. 물감이냐 물방울무늬냐의 차이예요. // How do incomplete dominance and codominance differ? :: Incomplete dominance blends: red × white gives pink. Codominance shows both at once: AB blood carries A and B markers. Think mixed paint versus polka dots.
? 색각 이상은 왜 남자에게 많은가요? :: 남자는 X가 하나라 그 유전자 하나로 나타나요. 여자는 X 둘이 모두 그래야 해요. 남자의 비율이 8%면 유전자의 비율 q가 0.08이고, 여자는 q² = 0.0064, 0.6%쯤이에요. // Why is colour blindness commoner in males? :: Males have one X, so one allele is enough. Females need it on both. If 8% of males have it, the allele share is q = 0.08, and in females q² = 0.0064, about 0.6%.
? 키는 왜 두 가지로 나뉘지 않나요? :: 키에는 유전자가 수천 자리나 관여하고 먹는 것도 영향을 줘요. 동전 하나는 앞뒤 두 가지지만, 동전 100개의 앞면 수는 가운데가 볼록한 여러 값이 되는 것과 같아요. // Why isn't height just tall or short? :: Thousands of DNA sites and nutrition affect it. One coin has two outcomes; the number of heads among 100 coins spreads into a hill of values.
? 혈액형 문제는 어떻게 푸나요? :: O형은 반드시 ii예요. 그래서 A형과 B형 부모에게 O형 아이가 있으면 부모가 저마다 i를 하나씩 숨기고 있었어요(I^A i와 I^B i). 확실한 것부터 적고 거꾸로 따라가요. // How do I solve blood type problems? :: Type O must be ii. So if an A parent and a B parent have an O child, each hid one i (I^A i and I^B i). Start with what is certain and work backward.
, q  q² ; i  ii  I^A  I^B :: 유전자의 비율과 그 제곱, 혈액형 유전자들 // allele share and its square, blood type alleles
#4
? 가계도는 어디부터 보나요? :: ① 아픈 아이의 부모가 둘 다 정상인 곳을 찾아요. 있으면 열성이에요. ② 열성이면 아픈 사람(aa)부터 적고, 그 부모와 자녀에게 a를 하나씩 줘요. ③ 거의 남자에게만 나타나면 X 연관을 의심해요. 아픈 여자의 아버지가 정상이면 X 연관 열성은 아니에요. // Where do I start on a pedigree? :: 1) Find an affected child of two unaffected parents. If there is one, it is recessive. 2) Then write aa for affected people and give one a to each of their parents and children. 3) If mostly males have it, suspect X-linked. An affected daughter with an unaffected father rules out X-linked recessive.
= {2|3} :: 보인자일 확률 // Probability of being a carrier
" 형제가 열성 질환이고 나는 정상이라면, 내가 보인자일 확률은 ½이 아니라 ⅔예요. // If your sibling has a recessive disorder and you do not, your chance of being a carrier is ⅔, not ½.
% 부모 = Aa × Aa // parents = Aa × Aa :: 아픈 형제(aa)가 있으니 부모는 둘 다 a를 갖고 있어요. 부모가 정상이면 Aa예요. // An affected sibling (aa) means both parents carry a. Being unaffected, they are Aa.
% AA {1|4}, Aa {2|4}, aa {1|4} :: 아이의 유전자형은 네 칸이에요. // The child has four equal boxes.
% 정상 = {1|4} + {2|4} = {3|4} // unaffected = {1|4} + {2|4} = {3|4} :: 나는 정상이니 aa 칸은 지워요. 남은 것은 세 칸이에요. // You are unaffected, so cross out aa. Three boxes remain.
% {2|4} ÷ {3|4} = {2|3} :: 남은 세 칸 가운데 두 칸이 Aa예요. 새로 안 사실이 전체를 바꾼 거예요. // Two of the three are Aa. The new fact changed the whole you divide by.
> 상대가 보인자일 확률이 1/30이면 아이가 아플 확률은 2/3 × 1/30 × 1/4 = 1/180이에요. // If a partner's chance of being a carrier is 1/30, the child's risk is 2/3 × 1/30 × 1/4 = 1/180.
! 다운 증후군처럼 염색체 수가 달라 생기는 것은 우성·열성으로 계산하지 않아요. 21번 염색체가 안 갈라져 3개가 된 거예요. // Conditions from chromosome number, such as Down syndrome (three copies of chromosome 21), do not follow dominant and recessive rules.
, AA  Aa  aa :: 유전자 짝 // allele pairs
#5
? 돌리는 누구의 딸인가요? :: 젖샘 세포의 핵을 준 양과 유전자가 거의 같아 '딸'보다는 늦게 태어난 쌍둥이예요. 난자를 준 양은 미토콘드리아 DNA를, 배 속에서 키운 양은 아무 유전자도 주지 않았어요. // Whose daughter was Dolly? :: She had nearly the same DNA as the sheep that gave the udder-cell nucleus, so she was more a late-born twin. The egg donor gave mitochondrial DNA, and the surrogate gave none.
? 유전자를 어떻게 세균에 넣어 인슐린을 만드나요? :: ① 사람의 인슐린 유전자를 제한 효소로 잘라요. ② 세균의 작은 고리 DNA(플라스미드)를 같은 효소로 잘라요. ③ 같은 모양의 끝끼리 붙이고 리가아제로 이어요. ④ 세균에 넣으면 세균이 늘어나며 인슐린을 만들어요. 유전 암호가 모든 생물에서 거의 같아서 가능해요. // How do bacteria make human insulin? :: 1) Cut out the gene with a restriction enzyme. 2) Cut a bacterial ring of DNA (plasmid) with the same enzyme. 3) Matching ends join, sealed by ligase. 4) Put it into bacteria, which multiply and make insulin. It works because the genetic code is nearly the same in all life.
? 유전 공학을 따질 때는 무엇을 물어야 하나요? :: 이로움은 누구에게, 위험은 누구에게 가는지, 되돌릴 수 있는지, 다른 방법은 없는지를 물어요. 과학은 '무슨 일이 일어날지'를 알려 주고, '해도 되는지'는 사회가 함께 정해요. // What should I ask about genetic engineering? :: Who gains, who bears the risk, can it be undone, and is there another way? Science tells what will happen; society decides whether it should.

@sbi3u-e
#1
? 큰 덩어리보다 잘게 씹은 것이 왜 빨리 소화되나요? :: 효소는 겉에만 닿아요. 한 변이 2 cm인 정육면체의 겉넓이는 24 cm²인데, 1 cm짜리 8개로 자르면 48 cm²로 2배예요. 부피는 같아도 일할 자리가 늘어요. 쓸개즙이 기름을 흩는 것도 같은 까닭이에요. // Why does chewed food digest faster? :: Enzymes touch only surfaces. A 2 cm cube has 24 cm² of surface; cut into eight 1 cm cubes it has 48 cm², twice as much, for the same volume. Bile does the same to fat.
? 위는 왜 자기를 소화하지 않나요? :: 점액이 벽을 덮고, 펩신은 일하지 않는 모습(펩시노겐)으로 나와 산을 만나야 켜져요. 벽의 세포도 며칠마다 새로 바뀌어요. 헬리코박터균이 점액을 상하게 하면 위궤양이 생겨요. // Why doesn't the stomach digest itself? :: Mucus coats the wall, pepsin is released in an inactive form (pepsinogen) that acid switches on, and the lining is renewed every few days. Ulcers form when H. pylori bacteria damage the mucus.
? 효소마다 일하는 곳이 다른 까닭은? :: 효소는 모양이 맞는 pH에서만 일해요. 위(pH 2)의 펩신은 소장(pH 8)에서 멈추고, 이자가 탄산수소 이온으로 산을 없애 주면 트립신과 리페이스가 일해요. // Why do enzymes work in different places? :: Each keeps its shape only at a certain pH. Pepsin from the stomach (pH 2) stops in the small intestine (pH 8). There the pancreas neutralizes the acid with bicarbonate so trypsin and lipase can work.
#2
? 폐포는 왜 그렇게 작고 많은가요? :: 약 5억 개의 작은 주머니를 다 펴면 테니스장 절반이 넘는 넓이예요. 벽은 세포 한 겹이라 산소가 1000분의 1 mm쯤만 지나면 돼요. 넓고 얇을수록 확산이 빨라요. // Why are alveoli so small and numerous? :: About 500 million tiny sacs spread out would cover more than half a tennis court. Walls one cell thick leave oxygen only about a thousandth of a millimetre to cross. Large and thin means fast diffusion.
= P₁V₁ = P₂V₂ :: 숨쉬기와 보일 법칙 // Breathing and Boyle's law
" 폐가 공기를 빨아들이는 것이 아니라, 자리를 넓혀 압력을 낮추면 바깥 공기가 밀고 들어와요. // Lungs do not suck; they widen, the pressure drops and outside air pushes in.
% P × V = 일정 (T, 공기의 양이 같을 때) // P × V = constant (same T and amount of air) :: 주사기 끝을 막고 당기면 압력이 떨어져요. 부피가 2배면 분자가 벽을 때리는 일이 절반이에요. // Pull a blocked syringe and pressure drops. Twice the volume halves how often molecules hit the walls.
% P₂ = P₁ × {V₁|V₂} :: 양쪽을 V₂로 나눠요. // Divide both sides by V₂.
% V₂ > V₁ → P₂ < P₁ :: 가로막이 내려가 부피가 커지면 1보다 작은 수를 곱하는 셈이라 압력이 낮아져요. // The diaphragm drops, volume grows, and we multiply by less than 1, so pressure falls.
% 바깥 압력 > 폐 압력 → 공기가 들어옴 // outside pressure > lung pressure → air flows in :: 공기는 높은 쪽에서 낮은 쪽으로 흘러 압력이 같아질 때 멈춰요. // Air flows from high to low until the pressures match.
> 101.3 kPa에서 2.500 L이던 폐가 2.510 L가 되면 101.3 × 2.500 ÷ 2.510 = 100.9 kPa예요. 0.4 kPa 차이만으로 숨이 들어와요. // Lungs at 101.3 kPa growing from 2.500 L to 2.510 L drop to 101.3 × 2.500 ÷ 2.510 = 100.9 kPa. A 0.4 kPa difference is enough to breathe in.
, P ; V ; P₁  P₂  V₁  V₂ :: 압력, 부피, 처음과 나중의 압력과 부피 // pressure, volume, and their first and second values
#3
? 피는 왜 심장을 두 번 지나나요? :: 폐의 가는 핏줄을 지나면 압력이 확 떨어져요. 그대로 온몸에 가면 너무 느려요. 심장으로 돌아와 한 번 더 세게 밀어 주면 산소를 빨리 나를 수 있어요. 물고기는 한 번만 지나고, 체온을 지키느라 산소를 많이 쓰는 새와 포유류는 두 번 지나요. // Why does blood pass the heart twice? :: The lungs' fine vessels drop the pressure. Going straight on would be too slow, so blood returns for a second push. Fish have one pass; birds and mammals, which use much oxygen to stay warm, have two.
= 심박출량 = 심박수 × 1회 박출량 // cardiac output = heart rate × stroke volume :: 심박출량 // Cardiac output
" 한 번에 밀어내는 양에 1분 동안 뛴 횟수를 곱해요. // Volume per beat times beats per minute.
% {mL|번} × {번|분} // {mL|beat} × {beats|min} :: 단위를 분수로 적어 보면 곱해야 하는 까닭이 보여요. // Write the units as fractions to see why we multiply.
% = {mL|분} // = {mL|min} :: '번'이 위아래에서 지워지고 1분의 양이 남아요. // "Beats" cancels, leaving volume per minute.
% 심박수 = {심박출량|1회 박출량} // heart rate = {cardiac output|stroke volume} :: 하나를 모르면 나눠서 구해요. // Divide to find a missing one.
> 70 × 70 mL = 4900 mL/분, 약 4.9 L예요. 몸속 피가 5 L쯤이니 1분이면 거의 한 바퀴예요. // 70 × 70 mL = 4900 mL/min, about 4.9 L. You have about 5 L of blood, so it goes round about once a minute.
* 운동선수는 한 번에 100 mL를 보내 49번만 뛰어도 같은 양이에요. 쉴 때 맥박이 느린 까닭이에요. // An athlete pumping 100 mL a beat needs only 49 beats for the same output, hence the slow resting pulse.
#4
? 혈압이 높으면 왜 위험한가요? :: 핏줄 벽이 늘 세게 밀려 상처가 나고, 그 자리에 콜레스테롤이 쌓여 좁아져요. 좁아지면 심장이 더 세게 밀어야 하니 혈압이 또 올라요. 아프지 않아서 모르고 지나가는 것이 더 위험해요. // Why is high blood pressure dangerous? :: Constant pressure injures vessel walls, cholesterol builds up there and narrows them, and the heart must push harder still. It has no pain, so people miss it.
= 흐름 ∝ r^4 // flow ∝ r^4 :: 핏줄의 굵기와 흐름 // Vessel width and blood flow
" 길이 조금만 좁아져도 피가 크게 줄어드는 까닭이에요. // Why a slightly narrower vessel cuts flow so much.
% 단면의 넓이 = πr^2 // cross-section area = πr^2 :: 반지름이 절반이면 지나는 문의 넓이는 ¼이에요. // Halve the radius and the opening is ¼ as large.
% 속도 ∝ r^2 // speed ∝ r^2 :: 피는 벽에 닿은 곳에서 거의 멈춰 있고 가운데가 가장 빨라요. 좁은 관에서는 어디나 벽이 가까워 느려요. 가운데 속도가 r²에 비례한다는 것은 푸아죄유가 실험으로 찾았어요. // Blood nearly stops at the wall and moves fastest in the centre. In a narrow tube the wall is close everywhere, so it is slow. Poiseuille found by experiment that the speed goes as r².
% 흐름 = 넓이 × 속도 ∝ r^2 × r^2 = r^4 // flow = area × speed ∝ r^2 × r^2 = r^4 :: 1초에 지나는 부피는 문의 넓이 × 지나는 속도예요. // Volume per second is area × speed.
% ({1|2})^4 = {1|2} × {1|2} × {1|2} × {1|2} = {1|16} :: ½을 네 번 곱해요. // Multiply ½ four times.
> 반지름이 20%만 줄어도 0.8⁴ = 0.41, 흐름이 절반 아래로 떨어져요. // A radius only 20% smaller gives 0.8⁴ = 0.41, less than half the flow.
! 피를 미는 압력이 같을 때의 이야기예요. 몸은 혈압을 올려 메우려 하고, 그래서 심장이 지쳐요. // This assumes equal driving pressure. The body raises pressure to compensate, which strains the heart.
, r  πr^2  π :: 핏줄의 반지름, 단면의 넓이, 원주율(3.14) // vessel radius, cross-section area, pi (3.14)
#5
? 융털은 왜 필요한가요? :: 소장 안쪽을 주름, 융털, 미세 융털로 접고 또 접어 겉넓이를 수십 배로 늘렸어요. 수건의 보풀이 물을 잘 빨아들이는 것과 같아요. 셀리악병은 융털이 납작해져 잘 먹어도 영양이 모자라요. // Why have villi? :: Folds, villi and microvilli increase the small intestine's surface many times over, like loops on a towel. In celiac disease villi flatten, so even a good diet leaves you undernourished.
? 간은 어떤 일을 하나요? :: 창자에서 온 피가 가장 먼저 간을 지나요. 남는 포도당을 글리코젠으로 모아 두고, 알코올과 약 같은 독을 바꾸고, 쓸개즙을 만들고, 남는 아미노산의 암모니아를 덜 해로운 요소로 바꿔요. 먹은 것을 검사하는 세관 같은 곳이에요. // What does the liver do? :: Blood from the gut goes there first. It stores extra glucose as glycogen, changes toxins such as alcohol, makes bile, and turns ammonia into less harmful urea. It is like customs for what you eat.
? 큰창자까지 가면 무엇이 남나요? :: 소화하지 못하는 식이 섬유와 물이에요. 대장은 물을 되찾고, 그곳의 세균이 섬유 일부를 먹고 비타민 K 같은 것을 만들어 줘요. 너무 빨리 지나가면 물을 못 거둬 설사, 너무 느리면 변비예요. // What is left by the large intestine? :: Undigested fibre and water. The large intestine takes back the water, and its bacteria use some fibre and make things such as vitamin K. Too fast means diarrhea; too slow, constipation.

@sbi3u-f
#1
? 나무에 못을 박으면 몇 년 뒤 높이가 올라가나요? :: 그대로예요. 키는 가지와 줄기 끝에서만 자라고, 못이 박힌 자리는 굵어질 뿐이에요. 그래서 오래된 낙서도 같은 높이에 있어요. 식물은 '끝에서 길게, 옆에서 굵게' 자라요. // If you nail a tree, does the nail rise over the years? :: No. Height is added only at the tips; the trunk there just gets thicker. Plants lengthen at the ends and widen at the sides.
? 물관 세포는 왜 죽어서 일하나요? :: 속이 비어야 물이 막힘없이 지나가요. 물관 세포는 두꺼운 벽을 만든 뒤 죽어 빈 관이 돼요. 체관 세포는 살아 있어야 당을 싣고 내리는데, 핵이 없어 옆의 동반 세포가 도와줘요. // Why do xylem cells work dead? :: Water needs an empty pipe. Xylem cells build thick walls, then die and hollow out. Phloem cells must live to move sugar, but lack a nucleus, so companion cells help.
? 나무껍질을 빙 둘러 벗기면 왜 죽나요? :: 바로 안쪽에 체관이 있어요. 잎에서 만든 당이 뿌리로 내려가지 못해 뿌리가 굶고, 나중에는 물도 못 빨아올려요. 물관은 더 안쪽이라 처음 얼마 동안은 멀쩡해 보여요. // Why does removing a ring of bark kill a tree? :: Phloem lies just inside. Sugar cannot reach the roots, they starve, and later water uptake fails. Xylem is deeper, so the tree looks fine at first.
#2
? 떡잎 수 말고 무엇으로 구별하나요? :: 잎맥이 나란하면 외떡잎, 그물이면 쌍떡잎이에요. 꽃잎은 3의 배수와 4·5의 배수, 줄기의 관다발은 흩어짐과 고리 모양이에요. 씨를 보지 않아도 두세 가지를 함께 보면 알 수 있어요. // How else can I tell them apart? :: Parallel veins mean monocot, netted veins dicot. Petals come in 3s, or in 4s and 5s. Stem bundles are scattered or in a ring. Check two or three features together.
? 야자나무는 외떡잎인데 왜 굵은가요? :: 형성층으로 해마다 굵어지는 것이 아니에요. 어릴 때 꼭대기의 분열 조직이 먼저 넓게 자란 뒤 그 굵기로 위로 올라가요. 그래서 나이테가 없고 위아래 굵기가 비슷해요. // Palms are monocots, so why are they thick? :: They do not thicken yearly by cambium. The growing tip widens first while young, then grows up at that width, so there are no rings and the trunk is even.
? 두 뿌리는 어떤 점이 유리한가요? :: 곧은뿌리는 깊은 물을 찾고 양분을 저장해요(당근). 수염뿌리는 얕고 넓게 퍼져 빗물을 빨리 빨아들이고 흙을 꽉 붙잡아요. 그래서 비탈에 풀을 심어 흙이 쓸려 가는 것을 막아요. // What is each root good for? :: Taproots reach deep water and store food, as in carrots. Fibrous roots spread wide and shallow, catch rain fast and hold soil, so grass is planted on slopes to stop erosion.
#3
? 물은 어떻게 100 m나 올라가나요? :: 뿌리가 미는 힘만으로는 모자라요. 잎에서 물이 증발하면 그 자리를 채우려 옆의 물이 당겨지고, 물 분자끼리 수소 결합으로 이어져 있어 뿌리까지 한 줄로 끌려와요. 태양이 증발시키는 에너지가 펌프예요. // How does water rise 100 m? :: Root pressure alone is not enough. Evaporation at the leaf pulls in neighbouring water, and hydrogen bonds link molecules in a chain all the way to the roots. The Sun's energy is the pump.
? 기공은 언제 열지 어떻게 정하나요? :: 공변세포에 물이 차면 휘어지며 열리고, 빠지면 닫혀요. 빛이 있으면 K⁺를 끌어들여 삼투로 물이 들어오고, 가물면 앱시스산이 K⁺를 내보내 닫아요. CO₂를 얻는 일과 물을 아끼는 일 사이의 저울질이에요. // How do stomata decide when to open? :: Guard cells bend open when full of water and close when they lose it. Light brings in K⁺ and water follows by osmosis; in drought abscisic acid sends K⁺ out. It balances gaining CO₂ against losing water.
? 메이플 시럽은 어떻게 봄에 줄기에서 나오나요? :: 가을에 녹말로 저장한 양분을 이른 봄 당으로 바꿔 올려 보내요. 밤에 얼고 낮에 녹는 일이 되풀이되면 줄기 안의 압력이 오르내려 수액이 흘러나와요. 이때는 물관으로 당이 올라가요. '물관은 물만, 체관은 늘 아래로'가 아니에요. // How does maple syrup flow in spring? :: Starch stored in autumn becomes sugar in early spring. Freezing nights and thawing days swing the pressure in the trunk and sap flows, with sugar rising in the xylem. So xylem is not only water, and phloem does not always run down.
#4
? 줄기는 왜 빛 쪽으로 굽나요? :: 끝에서 빛을 느끼면 옥신이 어두운 쪽으로 옮겨 가요. 그쪽 세포가 더 길어지니 긴 쪽이 바깥이 되어 빛 쪽으로 휘어요. 다윈 부자는 끝에 뚜껑을 씌우면 굽지 않는 것을 보고 끝이 느낀다는 것을 알았어요. // Why do stems bend toward light? :: The tip senses light and auxin moves to the dark side. Cells there lengthen more, so the stem curves toward the light. Darwin and his son capped the tip, saw no bending, and concluded that the tip does the sensing.
? 바나나 옆의 과일은 왜 빨리 익나요? :: 익은 과일은 에틸렌 기체를 내고, 에틸렌은 옆 과일도 익게 하며 에틸렌을 더 내게 해요. 양성 되먹임이에요. 그래서 상한 사과 하나가 상자 전체를 망쳐요. // Why does fruit ripen faster beside bananas? :: Ripe fruit gives off ethylene, which ripens its neighbours and makes them release more: positive feedback. One bad apple really can spoil the box.
? 유성 생식과 무성 생식은 언제 유리한가요? :: 환경이 그대로면 잘 자란 부모와 똑같은 자손을 빨리 만드는 무성 생식이 유리해요. 환경이 바뀌거나 병이 돌면 서로 다른 자손 가운데 견디는 것이 있는 유성 생식이 유리해요. 딸기는 둘 다 해요. // When is each kind of reproduction better? :: In steady conditions, quick copies of a successful parent win (asexual). When conditions change or disease strikes, varied offspring may include survivors (sexual). Strawberries do both.
#5
? 씨앗은 포자보다 무엇이 나은가요? :: 포자는 세포 하나라 물기가 없으면 금방 말라요. 씨앗은 어린 식물에 도시락과 껍질을 함께 싸 준 것이라 몇 년도 기다릴 수 있어요. 꽃가루 덕분에 정자가 헤엄칠 물도 필요 없어졌어요. // Why are seeds better than spores? :: A spore is one cell and dries out quickly. A seed packs a baby plant with lunch and a coat, and can wait years. Pollen also freed plants from needing water for swimming sperm.
? 맨 바위에서 숲까지 어떻게 이어지나요? :: 지의류가 산을 내어 바위를 부수고, 죽어서 첫 흙이 돼요. 이끼와 풀이 흙을 두껍게 하면 떨기나무가 오고, 그 그늘에서 자랄 수 있는 나무가 마지막에 자리 잡아요. 앞선 생물이 자리를 바꿔 다음 생물을 부르는 셈이에요. // How does bare rock become forest? :: Lichens release acids that break rock, and die into the first soil. Mosses and grasses thicken it, shrubs arrive, and finally trees that can grow in shade. Each stage changes the place and makes room for the next.
? 산불은 나쁘기만 한가요? :: 뱅크스소나무는 솔방울이 송진으로 붙어 있다가 불의 열로 열려 씨를 뿌려요. 불은 빽빽한 숲에 빛을 들이고 재는 거름이 돼요. 작은 불을 모두 막으면 탈 것이 쌓여 오히려 큰불이 나기도 해요. // Is forest fire only bad? :: Jack pine cones are sealed with resin and open in the heat. Fire lets in light and its ash feeds the soil. Stopping every small fire lets fuel build up for a much larger one.
`);
