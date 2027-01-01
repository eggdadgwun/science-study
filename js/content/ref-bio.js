/* 자료실: 생물. 형식은 js/ref.js 맨 위에 */
(globalThis.REF = globalThis.REF || []).push(String.raw`
@codon | 🧬 | 코돈 표 // Codon table
= sbi4u-d:2,3
> mRNA에서 세 글자씩 끊어 읽어요. 왼쪽에서 첫째, 위에서 둘째, 오른쪽에서 셋째 글자를 찾아 만나는 칸의 아미노산을 읽어요. // Read mRNA three letters at a time. Find the first letter on the left, the second on top and the third on the right, then read the amino acid.
> AUG는 시작이면서 메싸이오닌이고, UAA, UAG, UGA는 멈춤이에요. // AUG means start and also methionine. UAA, UAG and UGA mean stop.
* codon

@amino | 🧱 | 아미노산 20가지 // The 20 amino acids
= sbi4u-b:1,2 sbi4u-d:2,3
> 곁가지(R기)의 성질이 단백질이 접히는 모양을 정해요. 소수성은 물을 피해 안쪽으로, 전하를 띤 것은 바깥으로 가는 때가 많아요. // The side chain (R group) decides how a protein folds. Water-hating ones tend to sit inside, charged ones outside.
| 아미노산~Amino acid | 세 글자~3 letters | 한 글자~1 letter | 곁가지~Side chain
- 글라이신~glycine | Gly | G | 무극성, 아주 작음~nonpolar, tiny
- 알라닌~alanine | Ala | A | 무극성~nonpolar
- 발린~valine | Val | V | 무극성~nonpolar
- 류신~leucine | Leu | L | 무극성~nonpolar
- 아이소류신~isoleucine | Ile | I | 무극성~nonpolar
- 메싸이오닌~methionine | Met | M | 무극성, 시작 코돈~nonpolar, start codon
- 프롤린~proline | Pro | P | 무극성, 사슬을 꺾음~nonpolar, bends the chain
- 페닐알라닌~phenylalanine | Phe | F | 무극성, 고리~nonpolar, ring
- 트립토판~tryptophan | Trp | W | 무극성, 고리~nonpolar, ring
- 세린~serine | Ser | S | 극성~polar
- 트레오닌~threonine | Thr | T | 극성~polar
- 시스테인~cysteine | Cys | C | 극성, S−S 다리를 만듦~polar, makes S−S bridges
- 타이로신~tyrosine | Tyr | Y | 극성, 고리~polar, ring
- 아스파라진~asparagine | Asn | N | 극성~polar
- 글루타민~glutamine | Gln | Q | 극성~polar
- 아스파트산~aspartic acid | Asp | D | 산성 (−)~acidic (−)
- 글루탐산~glutamic acid | Glu | E | 산성 (−)~acidic (−)
- 라이신~lysine | Lys | K | 염기성 (+)~basic (+)
- 아르지닌~arginine | Arg | R | 염기성 (+)~basic (+)
- 히스티딘~histidine | His | H | 약한 염기성~weakly basic

@macro | 🍞 | 생체 고분자 한눈에 보기 // Biological macromolecules
= sbi4u-b:1 sbi3u-e:5
| 종류~Type | 단위체~Building block | 결합~Bond | 예~Examples | 찾는 시약~Test
- 탄수화물~carbohydrate | 단당류~simple sugar | 글리코사이드~glycosidic | 녹말, 글리코젠, 셀룰로스~starch, glycogen, cellulose | 아이오딘 (녹말 → 청람색), 베네딕트 (당 → 주황)~iodine (starch → blue-black), Benedict's (sugar → orange)
- 지질~lipid | 글리세롤과 지방산~glycerol and fatty acids | 에스터~ester | 지방, 인지질~fats, phospholipids | 수단 III (빨강), 갈색 종이 얼룩~Sudan III (red), spot on brown paper
- 단백질~protein | 아미노산~amino acid | 펩타이드~peptide | 효소, 헤모글로빈~enzymes, hemoglobin | 뷰렛 (보라)~biuret (violet)
- 핵산~nucleic acid | 뉴클레오타이드~nucleotide | 인산다이에스터~phosphodiester | DNA, RNA | —
# 1 g에서 나오는 에너지 // Energy from 1 g
| 영양소~Nutrient | kJ/g | kcal/g
- 탄수화물~carbohydrate | 17 | 4
- 단백질~protein | 17 | 4
- 지방~fat | 37 | 9

@organelle | 🔬 | 세포 소기관과 크기 // Organelles and sizes
= g8-b:1,2,4 sbi4u-b:5 sbi3u-b:2
| 소기관~Organelle | 하는 일~Job | 동물~Animal | 식물~Plant | 세균~Bacteria
- 세포막~cell membrane | 드나드는 것을 고름~controls what passes | ✓ | ✓ | ✓
- 세포벽~cell wall | 모양을 받침~supports the shape | — | ✓ | ✓
- 핵~nucleus | 유전 정보를 담음~holds the DNA | ✓ | ✓ | —
- 리보솜~ribosome | 단백질을 만듦~makes proteins | ✓ | ✓ | ✓
- 거친 소포체~rough ER | 단백질을 접고 옮김~folds and moves proteins | ✓ | ✓ | —
- 매끈한 소포체~smooth ER | 지질을 만들고 해독~makes lipids, detoxifies | ✓ | ✓ | —
- 골지체~Golgi apparatus | 다듬고 포장함~finishes and packages | ✓ | ✓ | —
- 리소좀~lysosome | 낡은 것을 분해~digests old parts | ✓ | 드묾~rare | —
- 미토콘드리아~mitochondrion | 양분에서 ATP를 만듦~makes ATP from food | ✓ | ✓ | —
- 엽록체~chloroplast | 빛으로 당을 만듦~makes sugar with light | — | ✓ | —
- 액포~vacuole | 물과 물질을 저장~stores water and materials | 작음~small | 큼~large | —
# 크기 견주기 // Comparing sizes
| 무엇~What | 크기~Size | 무엇으로 보나~Seen with
- 사람의 난자~human egg cell | 0.1 mm = 100 μm | 맨눈으로 겨우~just by eye
- 식물 세포~plant cell | 10~100 μm | 광학 현미경~light microscope
- 동물 세포~animal cell | 10~30 μm | 광학 현미경~light microscope
- 적혈구~red blood cell | 7~8 μm | 광학 현미경~light microscope
- 세균~bacterium | 1~5 μm | 광학 현미경~light microscope
- 바이러스~virus | 20~300 nm | 전자 현미경~electron microscope
- 세포막의 두께~cell membrane thickness | 7~8 nm | 전자 현미경~electron microscope
- DNA의 너비~width of DNA | 2 nm | 전자 현미경~electron microscope
! 1 mm = 1000 μm, 1 μm = 1000 nm

@classify | 🐺 | 분류표: 사람, 늑대, 단풍나무 // Classifying a human, a wolf and a maple
= sbi3u-b:1,4
> 위에서 아래로 내려가며 어디까지 같은지 보세요. 오래 함께 갈수록 가까운 친척이에요. // Go down and see how far two organisms share the same names. The longer they stay together, the closer they are.
| 단계~Level | 사람~Human | 늑대~Grey wolf | 설탕단풍~Sugar maple
- 역~Domain | Eukarya | Eukarya | Eukarya
- 계~Kingdom | Animalia | Animalia | Plantae
- 문~Phylum | Chordata | Chordata | Tracheophyta
- 강~Class | Mammalia | Mammalia | Magnoliopsida
- 목~Order | Primates | Carnivora | Sapindales
- 과~Family | Hominidae | Canidae | Sapindaceae
- 속~Genus | Homo | Canis | Acer
- 종~Species | Homo sapiens | Canis lupus | Acer saccharum
# 여섯 계를 가르는 법 // Telling the six kingdoms apart
| 계~Kingdom | 세포~Cells | 세포벽~Cell wall | 양분~Food | 예~Examples
- 고세균~Archaea | 원핵, 단세포~prokaryotic, single | 펩티도글리칸 없음~no peptidoglycan | 여러 가지~varied | 온천 미생물~hot spring microbes
- 세균~Bacteria | 원핵, 단세포~prokaryotic, single | 펩티도글리칸~peptidoglycan | 여러 가지~varied | 대장균, 유산균~E. coli, Lactobacillus
- 원생생물~Protista | 진핵, 대부분 단세포~eukaryotic, mostly single | 있거나 없음~some | 여러 가지~varied | 아메바, 짚신벌레, 다시마~amoeba, paramecium, kelp
- 균류~Fungi | 진핵, 대부분 다세포~eukaryotic, mostly many-celled | 키틴~chitin | 흡수~absorb | 버섯, 효모~mushrooms, yeast
- 식물~Plantae | 진핵, 다세포~eukaryotic, many-celled | 셀룰로스~cellulose | 광합성~photosynthesis | 이끼, 소나무~moss, pine
- 동물~Animalia | 진핵, 다세포~eukaryotic, many-celled | 없음~none | 먹음~eat | 해파리, 사람~jellyfish, human
# 척추동물의 다섯 무리 // Five vertebrate groups
| 무리~Group | 겉~Skin | 호흡~Breathing | 체온~Body heat | 새끼~Young
- 어류~fish | 비늘~scales | 아가미~gills | 변온~cold-blooded | 물속의 알~eggs in water
- 양서류~amphibians | 축축한 살갗~moist skin | 아가미 → 허파와 살갗~gills → lungs and skin | 변온~cold-blooded | 물속의 알~eggs in water
- 파충류~reptiles | 마른 비늘~dry scales | 허파~lungs | 변온~cold-blooded | 가죽 같은 알~leathery eggs
- 조류~birds | 깃털~feathers | 허파~lungs | 정온~warm-blooded | 단단한 알~hard eggs
- 포유류~mammals | 털~hair | 허파~lungs | 정온~warm-blooded | 대부분 새끼를 낳고 젖을 먹임~mostly live young, fed milk

@organs | 🫁 | 사람의 기관계 // Human organ systems
= g8-b:4 snc2d-b:3 sbi3u-e:1,2,3
| 기관계~System | 주요 기관~Main organs | 하는 일~Job
- 소화계~digestive | 입, 위, 창자, 간, 이자~mouth, stomach, intestines, liver, pancreas | 음식을 잘라 흡수~breaks down and absorbs food
- 호흡계~respiratory | 코, 기관, 허파, 가로막~nose, trachea, lungs, diaphragm | 산소를 받고 CO₂를 내보냄~takes in oxygen, gives out CO₂
- 순환계~circulatory | 심장, 혈관, 피~heart, vessels, blood | 물질을 나름~carries materials
- 배설계~excretory | 콩팥, 방광~kidneys, bladder | 노폐물과 남는 물을 내보냄~removes wastes and extra water
- 신경계~nervous | 뇌, 척수, 신경~brain, spinal cord, nerves | 빠른 신호~fast signals
- 내분비계~endocrine | 갑상샘, 이자, 부신~thyroid, pancreas, adrenals | 호르몬으로 느린 신호~slow signals by hormones
- 근육계~muscular | 뼈대근, 민무늬근, 심장근~skeletal, smooth, cardiac muscle | 움직임과 열~movement and heat
- 골격계~skeletal | 뼈, 관절~bones, joints | 지지와 보호, 피를 만듦~supports, protects, makes blood cells
- 면역계~immune | 백혈구, 림프절, 지라~white blood cells, lymph nodes, spleen | 병원체와 싸움~fights germs
- 피부계~integumentary | 피부, 털, 손톱~skin, hair, nails | 겉을 지킴~protects the surface
- 생식계~reproductive | 난소, 자궁, 정소~ovaries, uterus, testes | 자손을 남김~makes offspring

@enzymes | ✂️ | 소화 효소 // Digestive enzymes
= sbi3u-e:1,5 sbi4u-b:3
> 효소마다 자르는 것과 일하기 좋은 pH가 정해져 있어요. // Each enzyme cuts one kind of food and works best at its own pH.
| 효소~Enzyme | 만드는 곳~Made in | 일하는 곳~Works in | 알맞은 pH~Best pH | 자르는 일~What it does
- 침 아밀레이스~salivary amylase | 침샘~salivary glands | 입~mouth | 7 | 녹말 → 엿당~starch → maltose
- 펩신~pepsin | 위~stomach | 위~stomach | 2 | 단백질 → 짧은 사슬~protein → shorter chains
- 이자 아밀레이스~pancreatic amylase | 이자~pancreas | 작은창자~small intestine | 7~8 | 녹말 → 엿당~starch → maltose
- 트립신~trypsin | 이자~pancreas | 작은창자~small intestine | 8 | 단백질 → 짧은 사슬~protein → shorter chains
- 라이페이스~lipase | 이자~pancreas | 작은창자~small intestine | 8 | 지방 → 지방산과 모노글리세리드~fat → fatty acids and monoglycerides
- 말테이스~maltase | 작은창자 벽~wall of small intestine | 작은창자~small intestine | 7~8 | 엿당 → 포도당~maltose → glucose
- 락테이스~lactase | 작은창자 벽~wall of small intestine | 작은창자~small intestine | 6~7 | 젖당 → 포도당 + 갈락토스~lactose → glucose + galactose
- 수크레이스~sucrase | 작은창자 벽~wall of small intestine | 작은창자~small intestine | 6~7 | 설탕 → 포도당 + 과당~sucrose → glucose + fructose
- 펩티데이스~peptidases | 작은창자 벽~wall of small intestine | 작은창자~small intestine | 7~8 | 짧은 사슬 → 아미노산~short chains → amino acids
! 쓸개즙은 간이 만들지만 효소가 아니에요. 지방을 작은 방울로 흩어 줘요. // Bile is made by the liver but is not an enzyme. It breaks fat into small drops.

@bloodtype | 🩸 | 혈액형과 수혈 // Blood types and transfusion
= sbi3u-d:3 sbi3u-e:3
> I^A와 I^B는 공동 우성, i는 열성이에요. // I^A and I^B are codominant, and i is recessive.
| 혈액형~Type | 유전자형~Genotypes | 적혈구의 항원~Antigens | 혈장의 항체~Antibodies | 받을 수 있는 적혈구~Can receive
- A | I^A I^A, I^A i | A | 항 B~anti-B | A, O
- B | I^B I^B, I^B i | B | 항 A~anti-A | B, O
- AB | I^A I^B | A, B | 없음~none | A, B, AB, O
- O | ii | 없음~none | 항 A, 항 B~anti-A and anti-B | O

@vitals | 🩺 | 건강한 어른의 몸 수치 // Normal values for a healthy adult
= sbi3u-e:2,3,4 sbi4u-e:1,3,4,5
| 무엇~What | 정상 범위 (쉴 때)~Normal range (at rest)
- 심박수~heart rate | 1분에 60~100번~60 to 100 per minute
- 1회 박출량~stroke volume | 약 70 mL~about 70 mL
- 심박출량~cardiac output | 1분에 약 5 L~about 5 L per minute
- 혈압~blood pressure | 120/80 mmHg 아래~below 120/80 mmHg
- 호흡수~breathing rate | 1분에 12~20번~12 to 20 per minute
- 한 번 쉬는 숨~tidal volume | 약 0.5 L~about 0.5 L
- 허파 용량~total lung capacity | 약 6 L~about 6 L
- 체온~body temperature | 36.5~37.5 °C
- 피의 pH~blood pH | 7.35~7.45
- 핏속 HCO₃⁻~blood HCO₃⁻ | 22~26 mmol/L
- 굶었을 때 혈당~fasting blood glucose | 3.9~5.5 mmol/L
- 식후 2시간 혈당~glucose 2 h after eating | 7.8 mmol/L 아래~below 7.8 mmol/L
- 하루 오줌~urine per day | 0.8~2 L
- 신경 안정막 전위~resting membrane potential | −70 mV
! 공부를 위한 어림값이에요. 몸이 걱정되면 의사에게 물어보세요. // These are study values. Ask a doctor about your own health.

@hormones | 📨 | 사람의 호르몬 // Human hormones
= sbi4u-e:1,3,4,5
| 호르몬~Hormone | 나오는 곳~Gland | 하는 일~Effect
- 성장 호르몬 (hGH)~growth hormone (hGH) | 뇌하수체 앞엽~anterior pituitary | 뼈와 근육을 자라게 함~grows bones and muscles
- TSH | 뇌하수체 앞엽~anterior pituitary | 갑상샘을 자극~stimulates the thyroid
- ACTH | 뇌하수체 앞엽~anterior pituitary | 부신 겉질을 자극~stimulates the adrenal cortex
- FSH | 뇌하수체 앞엽~anterior pituitary | 난포와 정자를 자라게 함~matures follicles and sperm
- LH | 뇌하수체 앞엽~anterior pituitary | 배란, 테스토스테론 분비~ovulation, testosterone release
- 프로락틴~prolactin | 뇌하수체 앞엽~anterior pituitary | 젖을 만듦~makes milk
- ADH | 시상하부에서 만들어 뇌하수체 뒤엽에서 분비~made in the hypothalamus, released by the posterior pituitary | 콩팥의 물 재흡수 증가~kidneys keep more water
- 옥시토신~oxytocin | 시상하부에서 만들어 뇌하수체 뒤엽에서 분비~made in the hypothalamus, released by the posterior pituitary | 자궁 수축, 젖 내보내기~contracts the uterus, releases milk
- 티록신~thyroxine | 갑상샘~thyroid | 대사를 빠르게 함~speeds metabolism
- 칼시토닌~calcitonin | 갑상샘~thyroid | 핏속 칼슘을 낮춤~lowers blood calcium
- PTH | 부갑상샘~parathyroids | 핏속 칼슘을 높임~raises blood calcium
- 인슐린~insulin | 이자 베타 세포~beta cells of pancreas | 혈당을 낮춤~lowers blood glucose
- 글루카곤~glucagon | 이자 알파 세포~alpha cells of pancreas | 혈당을 높임~raises blood glucose
- 에피네프린~epinephrine | 부신 속질~adrenal medulla | 심장이 빨리 뛰고 혈당이 오름~faster heart, more glucose
- 코르티솔~cortisol | 부신 겉질~adrenal cortex | 긴 스트레스에 대응, 혈당을 높임~long-term stress, raises glucose
- 알도스테론~aldosterone | 부신 겉질~adrenal cortex | 콩팥의 Na⁺ 재흡수 증가~kidneys keep more Na⁺
- 에스트로젠~estrogen | 난소~ovaries | 자궁 벽을 두껍게 함~thickens the uterine lining
- 프로게스테론~progesterone | 난소 (황체)~ovaries (corpus luteum) | 자궁 벽을 유지~maintains the lining
- 테스토스테론~testosterone | 정소~testes | 정자를 만들고 이차 성징~sperm and male traits

@planth | 🌱 | 식물 호르몬 // Plant hormones
= sbi3u-f:4
| 호르몬~Hormone | 만드는 곳~Made in | 하는 일~Effect | 쓰임~Use
- 옥신~auxin | 줄기 끝, 어린 잎~shoot tips, young leaves | 세포를 길게 함, 곁눈을 억제~lengthens cells, holds back side buds | 꺾꽂이 뿌리내리기~rooting cuttings
- 지베렐린~gibberellin | 어린 잎, 씨앗~young leaves, seeds | 줄기 생장, 발아~stem growth, germination | 씨 없는 포도를 크게~larger seedless grapes
- 사이토키닌~cytokinin | 뿌리~roots | 세포 분열, 늙기를 늦춤~cell division, slows ageing | 조직 배양~tissue culture
- 에틸렌~ethylene | 익는 열매~ripening fruit | 열매 익기, 잎 떨어지기~ripening, leaf drop | 바나나 익히기~ripening bananas
- 앱시스산~abscisic acid | 잎, 뿌리~leaves, roots | 기공 닫기, 휴면~closes stomata, dormancy | 가뭄 연구~drought research

@popdata | 👥 | 세계 인구와 여러 동물의 번식 // World population and animal life histories
= sbi4u-f:2,3,4,5
# 세계 인구가 10억씩 늘어난 해 // Years the world reached each billion
| 인구~Population | 해 (약)~Year (about) | 걸린 시간~Time taken
- 10억~1 billion | 1804 | —
- 20억~2 billion | 1927 | 123년~123 years
- 30억~3 billion | 1960 | 33년~33 years
- 40억~4 billion | 1974 | 14년~14 years
- 50억~5 billion | 1987 | 13년~13 years
- 60억~6 billion | 1999 | 12년~12 years
- 70억~7 billion | 2011 | 12년~12 years
- 80억~8 billion | 2022 | 11년~11 years
# r 전략과 K 전략 // r- and K-strategists
| 생물~Organism | 한 번에 낳는 수~Young at a time | 수명~Lifespan | 가까운 전략~Closer to
- 굴~oyster | 수백만 개의 알~millions of eggs | 약 20년~about 20 years | r
- 집쥐~house mouse | 5~8 | 1~2년~1 to 2 years | r
- 눈덧신토끼~snowshoe hare | 2~4 | 1~5년~1 to 5 years | r
- 흑곰~black bear | 2~3 | 약 20년~about 20 years | K
- 아프리카코끼리~African elephant | 1 | 약 60~70년~about 60 to 70 years | K

@succession | 🌲 | 천이의 단계와 걸리는 시간 // Stages of succession
= g7-b:4 sbi3u-f:5
| 단계~Stage | 1차 천이 (맨 바위)~Primary (bare rock) | 2차 천이 (흙이 남음)~Secondary (soil remains)
- 처음~start | 이끼와 지의류~mosses and lichens | 한해살이풀, 불탄초~annual plants, fireweed
- 다음~next | 풀, 고사리~grasses, ferns | 여러해살이풀, 관목~perennials, shrubs
- 중간~middle | 관목, 자작나무와 사시나무~shrubs, birch and aspen | 자작나무와 사시나무~birch and aspen
- 나중~later | 그늘에 강한 나무 (단풍나무, 너도밤나무)~shade-tolerant trees (maple, beech) | 그늘에 강한 나무~shade-tolerant trees
- 걸리는 시간~time | 수백~수천 년~hundreds to thousands of years | 수십~200년쯤~decades to about 200 years
`);
