/* Grade 11 생물 (SBI3U) 심화 카드(DEP)와 중간·기말 심화 문제(DXQ). 형식은 js/apply.js 맨 위에. 실험 숫자는 문제를 위해 만든 값 */
(window.DEP = window.DEP || []).push(String.raw`
@sbi3u-b
# 처음 보는 미생물에게 자리를 찾아 주기 // Finding a place for an unknown microbe
k 1,2,4
~tab [특징~Feature] | P | Q | R ; [핵막~Nuclear envelope] | [없음~no] | [없음~no] | [있음~yes] ; [세포벽의 펩티도글리칸~Peptidoglycan in wall] | [있음~yes] | [없음~no] | [없음~no] ; [사는 곳~Habitat] | [흙~soil] | [85 °C 온천~85 °C hot spring] | [연못~pond] ; [rRNA가 사람과 같은 비율~rRNA shared with humans] | 52% | 58% | 74%
S 탐사대가 단세포 생물 세 가지를 찾았어요. P와 Q는 현미경으로 보면 모양과 크기가 거의 같아요. // An expedition found three single-celled organisms. Under the microscope, P and Q look almost the same.
? 세 생물의 역과 계를 정하고, 겉모습이 닮은 P와 Q를 다른 역에 두어야 하는 까닭을 말해 보세요. // Assign each to a domain and a likely kingdom. Why do P and Q belong in different domains although they look alike?
- 핵막으로 원핵과 진핵을 가른다 // Use the nuclear envelope to separate prokaryotes from eukaryotes
- 원핵생물은 세포벽 성분과 rRNA로 다시 가른다 // Separate the prokaryotes by wall chemistry and rRNA
> R: 핵막 있음 → 진핵생물역, 원생생물계 || R: nucleus → Eukarya, Protista :: 연못에 사는 단세포 진핵생물이니 원생생물일 가능성이 가장 커요. // A single-celled eukaryote from a pond is most likely a protist.
> P: 펩티도글리칸 → 세균역 || P: peptidoglycan → Bacteria :: 펩티도글리칸은 세균 세포벽에만 있는 성분이에요. // Only bacteria build their walls from peptidoglycan.
> Q: 핵도 펩티도글리칸도 없음 → 고세균역 || Q: neither → Archaea :: 뜨거운 곳에 사는 것도 어울리지만, 결정적인 것은 화학 성분과 rRNA예요. // The hot habitat fits, but the chemistry and rRNA are what decide it.
^ rRNA는 Q가 58%로 P의 52%보다 진핵생물에 가까워요. 고세균이 세균보다 진핵생물과 더 가깝다는 계통수와 맞아요. // By rRNA, Q (58%) is closer to eukaryotes than P (52%), which matches the tree in which Archaea are nearer to Eukarya.
? Q가 사람 몸속에서도 발견되었어요. 그러면 고세균이 아닌 걸까요? // Later, Q is found inside the human gut as well. Does that mean it is not an archaeon?
> 사는 곳은 분류의 기준이 아님 || habitat does not decide classification :: 소의 위와 사람의 장에도 메테인을 만드는 고세균이 살아요. // Methane-making archaea live in cattle and in the human gut.
> 조상을 알려 주는 특징을 씀 || use features that show ancestry :: 분자 자료는 환경이 바뀌어도 그대로예요. // Molecular data stay the same when the habitat changes.
? P에 잘 듣는 페니실린은 펩티도글리칸을 만드는 일을 막아요. Q와 R에게는 어떨까요? // Penicillin kills P by blocking the making of peptidoglycan. What would it do to Q and R?
> 둘 다 듣지 않음 || no effect on either :: 공격할 목표가 없기 때문이에요. 사람 세포에 해가 적은 까닭도 같아요. // The target is missing. This is also why it does little harm to human cells.
> 분류가 치료를 알려 줌 || classification guides treatment :: 어느 무리인지 알면 어떤 약이 들을지 예측할 수 있어요. // Knowing the group lets you predict which drug will work.
! 모양이 같으면 같은 무리라고 하기 → 원핵생물은 화학 성분과 분자 자료로 갈라요 // Same shape, same group → Prokaryotes are separated by chemistry and molecular data
* 분류는 닮은 모습이 아니라 조상을 따라가요. // Classification follows ancestry, not looks.
---
: 현미경으로 보면 쌍둥이 같은 미생물 둘이 있어요. 그런데 이 둘은 사람과 버섯보다도 먼 사이예요. // Two microbes look like twins under the microscope. Yet they are more distantly related than you are to a mushroom.
: 먼저 핵막을 봐요. 둘 다 없으니 원핵생물이에요. 여기까지는 똑같죠. // First, look for a nucleus. Neither has one, so both are prokaryotes. So far they are the same.
? 그럼 무엇으로 둘을 가를까요? // So how can we tell them apart?
: 세포벽의 재료예요. 하나는 펩티도글리칸으로 벽을 쌓는 세균이고, 다른 하나는 그 재료가 없는 고세균이에요. // Look at what their walls are made of. One uses peptidoglycan, so it is a bacterium. The other has none, so it is an archaeon.
$ 58% > 52% :: 리보솜 알엔에이를 견주면 고세균이 오히려 우리 쪽에 더 가까워요. // Compare their ribosomal R N A, and the archaeon turns out to be closer to us.
: 페니실린은 펩티도글리칸을 노리니 세균만 잡아요. 분류가 곧 치료의 길잡이가 되는 거예요. // Penicillin attacks peptidoglycan, so it kills only the bacterium. Classification guides treatment.
: 정리할게요. 생김새에 속지 말고, 조상을 알려 주는 증거로 자리를 찾아 주세요. // To sum up, do not be fooled by looks. Use evidence of ancestry to find where an organism belongs.
# 백신을 해마다 새로 맞는 까닭 // Why some vaccines must be updated every year
k 3,1
~tab # | [바이러스 M~Virus M] | [바이러스 N~Virus N] ; [유전 물질~Genetic material] | DNA | RNA ; [유전체의 길이 (염기)~Genome length (bases)] | 200 000 | 13 500 ; [복제 때 틀리는 비율 (염기마다)~Copying errors per base] | 1 × 10^-8 | 1 × 10^-5 ; [백신~Vaccine] | [평생 효과~lasts for life] | [해마다 새로~new every year]
S 두 바이러스가 있어요. 세포 하나가 감염되면 새 바이러스가 1000개쯤 나온다고 해요. // Consider two viruses. Say that each infected cell releases about 1000 new viruses.
? 복제 한 번에 생기는 돌연변이의 평균 수를 견주고, 백신의 차이를 설명해 보세요. // Compare the average number of mutations per copy, and explain why the vaccines differ.
- 유전체 길이에 틀리는 비율을 곱한다 // Multiply genome length by error rate
- 세포 하나에서 나오는 변이의 수로 바꾼다 // Convert to mutant viruses per cell
> M: 200 000 × 10^-8 = 0.002 :: 500번 복제해야 한 번 틀리는 셈이에요. // That is about one error in 500 copies.
> N: 13 500 × 10^-5 = 0.135 :: 유전체는 훨씬 짧은데 돌연변이는 거의 70배 많아요. RNA를 복사하는 효소는 틀린 곳을 고치지 않아요. // Its genome is much shorter, yet it has almost 70 times as many mutations, because the enzyme that copies RNA does not proofread.
> 세포 하나에서 M 2개, N 135개의 변이 || per cell: 2 mutants of M, 135 of N :: 그 가운데 겉의 단백질이 바뀐 것은 항체를 피해 살아남아요. // Those with altered surface proteins can escape antibodies and survive.
> N의 백신은 해마다 바꿈 || update the N vaccine yearly :: 작년에 만든 항체가 올해의 겉모습을 알아보지 못해요. // Last year's antibodies do not recognize this year's surface.
^ 0.135 ÷ 0.002 = 67.5배예요. 틀리는 비율은 1000배지만 길이가 15분의 1쯤이라 줄어든 것이니 맞아요. // 0.135 ÷ 0.002 = 67.5. The error rate is 1000 times higher, but the genome is about 15 times shorter, so this fits.
? N에게 항생제를 쓰면 왜 소용이 없을까요? // Why are antibiotics useless against N?
> 바이러스에는 세포벽도 리보솜도 없음 || no cell wall, no ribosomes :: 항생제의 목표가 되는 구조가 하나도 없어요. // None of the structures that antibiotics attack are there.
> 몸속 이로운 세균만 죽음 || only helpful bacteria die :: 내성균을 키우는 부작용도 있어요. // It also favours resistant bacteria.
? 바이러스를 여섯 계 어디에도 넣지 않는 까닭을 이 자료와 이어 설명해 보세요. // Use these ideas to explain why viruses are not placed in any of the six kingdoms.
> 세포가 아니고 스스로 복제하지 못함 || not cells, cannot copy themselves :: 숙주의 리보솜과 에너지를 빌려야 해요. // They must borrow the host's ribosomes and energy.
> 그래도 진화는 함 || yet they do evolve :: 돌연변이와 선택이 있으니, 살아 있다는 말의 경계에 있어요. // They mutate and are selected, so they sit on the border of what we call alive.
! 바이러스가 백신에 맞추어 일부러 모습을 바꾼다고 하기 → 무작위 변이 가운데 항체를 피한 것이 남은 거예요 // Viruses change on purpose to beat vaccines → Random mutants that escape antibodies are the ones left
* 빨리 틀리는 복제가 빨리 바뀌는 바이러스를 만들어요. // Fast, careless copying makes a fast-changing virus.
---
: 어떤 백신은 평생 한 번이면 되는데, 독감 백신은 왜 해마다 맞을까요? // One shot of some vaccines lasts a lifetime. So why do we need a flu shot every year?
: 비밀은 바이러스가 자기 유전 물질을 얼마나 꼼꼼하게 베끼는가에 있어요. // The secret is how carefully a virus copies its genetic material.
$ 200 000 × 10^-8 = 0.002 :: 디엔에이 바이러스는 오백 번 베껴야 한 번 틀려요. // The D N A virus makes one mistake in about 500 copies.
? 고쳐 쓰지 않고 베끼는 알엔에이 바이러스는 어떨까요? // What about the R N A virus, which never checks its work?
$ 13 500 × 10^-5 = 0.135 :: 칠십 배 가까이 많이 틀려요. 세포 하나에서 백 개가 넘는 변이가 쏟아져 나와요. // It makes nearly 70 times as many mistakes. Over a hundred mutants pour out of a single cell.
: 그 가운데 겉모습이 바뀐 것은 우리 항체가 알아보지 못해요. 그래서 백신도 새로 만들어요. // Our antibodies cannot recognize the ones whose surface has changed. So the vaccine must be remade.
: 정리할게요. 바이러스는 꾀를 내는 것이 아니에요. 우연한 실수와 선택이 만든 결과예요. // To sum up, viruses are not clever. This is the result of random mistakes and selection.
@sbi3u-c
# 낫 모양 유전자가 사라지지 않는 까닭 // Why the sickle cell allele does not disappear
k 1,3
~tab [유전자형~Genotype] | [말라리아가 많은 곳에서 살아남는 비율~Survival where malaria is common] | [말라리아가 없는 곳~Where there is no malaria] ; AA | 80% | 100% ; AS | 100% | 100% ; SS | 20% | 20%
S S 대립유전자를 둘 가지면 심한 빈혈이 생기지만, 하나만 가지면 말라리아에 잘 견뎌요. 어느 마을 아기 1000명의 유전자형이 AA 640명, AS 320명, SS 40명이에요. // Two S alleles cause severe anemia, but one S gives protection against malaria. Among 1000 babies in a village there are 640 AA, 320 AS and 40 SS.
? 말라리아가 많은 곳에서 어른이 될 때 S의 빈도가 어떻게 바뀌는지 구하고, 해로운 S가 남는 까닭을 설명해 보세요. // Find how the frequency of S changes from babies to adults where malaria is common, and explain why a harmful allele persists.
- 아기의 S 빈도를 센다 // Count the S alleles in the babies
- 살아남은 사람의 수로 다시 센다 // Count again among the survivors
> 아기: (320 + 2 × 40) ÷ 2000 = 0.20 || babies: (320 + 2 × 40) ÷ 2000 = 0.20 :: 한 사람이 대립유전자를 둘씩 가지니 모두 2000개예요. // Each person has two alleles, so there are 2000.
> 어른: AA 640 × 0.80 = 512, AS 320, SS 40 × 0.20 = 8 || adults: AA 640 × 0.80 = 512, AS 320, SS 40 × 0.20 = 8 :: 모두 840명이 살아남아요. // In total 840 people survive.
> S = (320 + 16) ÷ 1680 = 0.20 :: SS가 죽어 줄어든 S를, AS가 AA보다 많이 살아남아 채워서 그대로예요. // S is lost with SS but gained because AS survives better than AA, so it stays the same.
^ A도 (1024 + 320) ÷ 1680 = 0.80이라 둘을 더하면 1이에요. // For A, (1024 + 320) ÷ 1680 = 0.80, and the two add to 1.
? 이 마을 사람들이 말라리아가 없는 캐나다로 옮겨 오면 S의 빈도는 어떻게 될까요? // What happens to the frequency of S if this population moves to Canada, where there is no malaria?
> AA 640, AS 320, SS 8 → S = 336 ÷ 1936 ≈ 0.17 :: AS의 이득이 없어지고 SS의 손해만 남아 줄어들어요. // AS no longer has an advantage, and only the cost of SS remains, so S falls.
> 줄지만 천천히 || falls, but slowly :: S의 대부분은 건강한 AS 안에 숨어 있어요. // Most S alleles are hidden in healthy AS carriers.
? "자연 선택은 나쁜 유전자를 없앤다"는 말은 이 예로 어떻게 고쳐야 할까요? // How should this example change the statement "natural selection removes bad genes"?
> 좋고 나쁨은 환경이 정함 || the environment decides what is good :: 같은 S가 한곳에서는 이롭고 다른 곳에서는 해로워요. // The same S helps in one place and harms in another.
> 이형 접합이 유리하면 다양성이 남음 || if heterozygotes do best, variety stays :: 선택이 언제나 한 가지만 남기는 것은 아니에요. // Selection does not always leave only one type.
! 해로운 유전자니 곧 사라진다고 하기 → 이형 접합이 유리하면 두 대립유전자가 모두 남아요 // A harmful allele will soon vanish → If heterozygotes have an advantage, both alleles remain
* 자연 선택의 점수판은 환경이 바뀌면 함께 바뀌어요. // When the environment changes, so do the rules of natural selection.
---
: 둘을 물려받으면 목숨이 위험한 유전자가 있어요. 그런데 왜 사라지지 않을까요? // There is an allele that is life-threatening if you inherit two copies. So why has it not disappeared?
: 하나만 가진 사람은 말라리아에 잘 걸리지 않거든요. 한 장은 방패, 두 장은 병이 돼요. // Because people with just one copy are protected from malaria. One copy is a shield, and two are a disease.
$ 0.20 → 0.20 :: 말라리아가 많은 마을에서 아기와 어른의 빈도를 세어 보면 똑같이 영 점 이예요. // In a village with malaria, count the allele in babies and in adults. It is 0.2 both times.
? 줄어든 만큼 누가 채웠을까요? // Something must have made up for the loss. What was it?
: 방패를 가진 사람들이에요. 평범한 사람보다 더 많이 살아남아 에스를 다음 세대로 넘겨요. // It was the people with the shield. They survive better than people without it and pass S on.
: 말라리아가 없는 나라로 오면 방패가 필요 없으니, 에스는 천천히 줄어들어요. // In a country without malaria the shield is not needed, so S slowly declines.
: 정리할게요. 유전자에 좋다 나쁘다를 붙이기 전에, 어떤 환경인지 먼저 물어보세요. // To sum up, before calling a gene good or bad, ask what the environment is.
# 두 섬의 도마뱀은 같은 종일까 // Are the lizards of two islands one species?
k 2,3,4
~tab # | [섬 1~Island 1] | [섬 2~Island 2] | [본토~Mainland] ; [본토와 다른 DNA (%)~DNA difference from mainland (%)] | 1.2 | 4.0 | 0 ; [처음 온 개체 수 (추정)~Founders (estimated)] | 6 | 40 | - ; [유전적 다양성~Genetic diversity] | 0.05 | 0.21 | 0.30 ; [본토와 교배한 새끼~Offspring with mainland] | [생식 가능~fertile] | [태어나지 않음~none] | -
S 두 섬의 도마뱀은 모두 본토에서 왔어요. DNA는 100만 년에 2%쯤 달라진다고 해요. 섬 1의 도마뱀은 본토와 겉모습이 많이 다르고, 섬 2의 도마뱀은 본토와 거의 똑같이 생겼어요. // Lizards on both islands came from the mainland. DNA differs by about 2% per million years. Island 1 lizards look very different from mainland ones, while island 2 lizards look almost the same.
? 두 섬의 도마뱀이 저마다 언제 갈라졌고 새로운 종인지 판단해 보세요. // When did each population split off, and is each a new species?
- DNA 차이를 시간으로 바꾼다 // Convert DNA difference to time
- 종의 기준인 생식 격리를 확인한다 // Check for reproductive isolation, which defines a species
> 섬 1: 1.2 ÷ 2 = 0.6 → 60만 년, 섬 2: 4.0 ÷ 2 = 2.0 → 200만 년 || island 1: 1.2 ÷ 2 = 0.6 million years; island 2: 4.0 ÷ 2 = 2.0 million :: 섬 2가 훨씬 먼저 갈라졌어요. // Island 2 separated much earlier.
> 섬 1: 새끼가 생식 가능 → 아직 같은 종 || island 1: fertile offspring → same species still :: 겉모습이 달라도 유전자를 섞을 수 있어요. // They look different but can still exchange genes.
> 섬 2: 새끼 없음 → 다른 종 || island 2: no offspring → separate species :: 닮았지만 오래 떨어져 있는 동안 생식 격리가 생겼어요. // They look alike, but isolation has built up over a long separation.
^ 갈라진 지 오래될수록 교배가 어려워지는 것은 자연스러워요. 겉모습만 시간과 어긋나요. // It makes sense that longer separation means harder interbreeding. Only appearance does not follow time.
? 섬 1의 도마뱀은 짧은 시간에 왜 그렇게 모습이 많이 바뀌었을까요? // Why did island 1 lizards change so much in a short time?
> 처음 온 6마리 → 창시자 효과 || 6 founders → founder effect :: 적은 수가 가져온 유전자가 우연히 본토와 달랐어요. 다양성 0.05가 증거예요. // The few alleles they brought happened to differ from the mainland mix. The low diversity, 0.05, is evidence.
> 작은 집단 → 유전적 부동과 새 환경의 선택 || small population → drift, plus selection :: 우연의 힘이 크고 새 환경의 선택도 더해져요. // Chance has a strong effect, and the new environment adds selection.
? 섬 1에 새 전염병이 들어오면 섬 2보다 위험한 까닭은 무엇일까요? // Why would a new disease be more dangerous on island 1 than on island 2?
> 다양성 0.05 < 0.21 || diversity 0.05 < 0.21 :: 병에 견디는 유전자를 가진 개체가 있을 가능성이 낮아요. // It is less likely that some individuals carry resistance.
> 모두 비슷하면 모두 걸림 || if all are alike, all can fall ill :: 멸종 위기 동물을 지킬 때 수와 함께 다양성을 보는 까닭이에요. // That is why conservation looks at diversity as well as numbers.
! 겉모습이 다르면 다른 종, 같으면 같은 종이라고 하기 → 생식할 수 있는 새끼를 낳는지로 판단해요 // Different looks mean different species → Judge by whether they can produce fertile offspring
* 모습, 시간, 생식 격리는 따로 움직일 수 있어요. // Appearance, time and reproductive isolation can change at different rates.
---
: 두 섬의 도마뱀이 있어요. 하나는 본토와 전혀 다르게 생겼고, 하나는 똑같이 생겼어요. 어느 쪽이 새로운 종일까요? // On one island the lizards look nothing like those on the mainland. On another they look the same. Which is the new species?
$ 1.2 ÷ 2 = 0.6 :: 먼저 디엔에이 시계를 봐요. 모습이 다른 쪽은 겨우 육십만 년 전에 갈라졌어요. // First read the D N A clock. The odd-looking ones split off only 0.6 million years ago.
$ 4.0 ÷ 2 = 2.0 :: 닮은 쪽은 이백만 년이나 떨어져 있었어요. // The look-alikes have been apart for 2 million years.
? 그럼 무엇으로 종을 정할까요? // So what decides whether they are a new species?
: 새끼를 낳을 수 있는지예요. 모습이 다른 쪽은 아직 새끼를 낳으니 같은 종이고, 닮은 쪽은 낳지 못하니 다른 종이에요. // Whether they can have fertile young. The odd-looking ones still can, so they are the same species. The look-alikes cannot, so they are different.
: 겨우 여섯 마리가 건너온 섬에서는 우연이 큰 힘을 써서 모습이 빨리 바뀌었어요. // On the island reached by only 6 lizards, chance had a strong effect, so their looks changed fast.
: 정리할게요. 겉모습을 믿지 말고, 유전자를 섞을 수 있는지 물어보세요. // To sum up, do not trust appearances. Ask whether they can still share genes.
@sbi3u-d
# 두 유전자를 한꺼번에 따라가기 // Tracking two genes at once
k 1,2
~tab [새끼의 모습~Offspring] | [센 수~Observed] ; [검고 짧은 털~Black, short] | 91 ; [검고 긴 털~Black, long] | 29 ; [갈색 짧은 털~Brown, short] | 31 ; [갈색 긴 털~Brown, long] | 9
S 검고 짧은 털을 가진 토끼끼리 여러 번 교배해 새끼 160마리를 얻었어요. 검은색(B)과 짧은 털(S)이 우성이에요. // Black, short-haired rabbits were crossed many times, giving 160 young. Black (B) and short hair (S) are dominant.
? 부모의 유전자형을 추리하고, 두 유전자가 서로 다른 염색체에 있다는 증거를 찾아보세요. // Infer the parents' genotypes, and find evidence that the two genes are on different chromosomes.
- 형질을 하나씩 떼어 비를 본다 // Look at the ratio for each trait separately
- 네 무리의 비를 9:3:3:1과 견준다 // Compare the four groups with 9:3:3:1
> 색: 120 : 40 = 3 : 1, 길이: 122 : 38 ≈ 3 : 1 || colour: 120 : 40 = 3 : 1; length: 122 : 38 ≈ 3 : 1 :: 형질마다 이형 접합끼리의 교배예요. 부모는 BbSs × BbSs예요. // Each trait fits a cross between two heterozygotes, so the parents are BbSs × BbSs.
> 기대값: 160 × 9/16 = 90, 30, 30, 10 || expected: 160 × 9/16 = 90, 30, 30, 10 :: 3:1과 3:1을 곱하면 9:3:3:1이 돼요. // Multiplying 3:1 by 3:1 gives 9:3:3:1.
> 91, 29, 31, 9 ≈ 90, 30, 30, 10 :: 두 유전자가 서로 상관없이 나뉘었다는 뜻이에요. 감수 분열에서 서로 다른 염색체 쌍이 따로 줄을 서기 때문이에요. // The genes were sorted independently, because different chromosome pairs line up separately in meiosis.
^ 갈색 긴 털의 확률은 1/4 × 1/4 = 1/16이고, 160 ÷ 16 = 10으로 센 9와 가까워요. // The chance of brown, long is 1/4 × 1/4 = 1/16, and 160 ÷ 16 = 10, close to 9.
? 검고 짧은 털 새끼 한 마리가 BBSS인지 알고 싶어요. 어떤 토끼와 교배하면 될까요? // How could you find out whether one black, short-haired rabbit is BBSS?
> 갈색 긴 털 bbss와 검정 교배 || test cross with brown, long bbss :: 열성만 주는 상대라 이 토끼의 대립유전자가 그대로 드러나요. // The partner gives only recessive alleles, so this rabbit's alleles all show.
> 갈색이나 긴 털이 하나라도 나오면 이형 접합 || any brown or long young → heterozygous :: 모두 검고 짧으면 BBSS일 가능성이 커지지만, 새끼가 많아야 믿을 수 있어요. // If all are black and short, BBSS is likely, but you need many offspring to be confident.
? 두 유전자가 같은 염색체에 붙어 있었다면 결과가 어떻게 달랐을까요? BS와 bs가 한 염색체에 있다고 해요. // How would the result differ if the genes were linked, with B and S on one chromosome and b and s on the other?
> 거의 3 검고 짧은 털 : 1 갈색 긴 털 || about 3 black, short : 1 brown, long :: 함께 다니니 섞인 조합이 드물어요. // They travel together, so the mixed combinations are rare.
> 드물게 나오는 섞인 것은 교차의 증거 || the few mixed ones show crossing over :: 감수 1분열 전기에 염색체가 조각을 바꾸기 때문이에요. // Chromosomes swap pieces in prophase I.
! 두 형질이 우성이면 늘 함께 유전된다고 하기 → 다른 염색체에 있으면 서로 상관없이 나뉘어요 // Dominant traits are inherited together → Genes on different chromosomes assort independently
* 복잡한 교배는 형질 하나씩 풀고 확률을 곱해요. // Solve one trait at a time, then multiply the probabilities.
---
: 토끼 백육십 마리의 털색과 길이가 뒤섞여 있어요. 이 속에서 부모의 유전자를 읽어 볼까요? // Colour and hair length are all mixed up in 160 rabbits. Can we read the parents' genes from them?
: 한꺼번에 보지 말고 하나씩 떼어 봐요. 먼저 색깔만 세는 거예요. // Do not look at everything at once. Count only the colours first.
$ 120 : 40 = 3 : 1 :: 삼 대 일이에요. 부모가 모두 검정과 갈색 유전자를 하나씩 가졌다는 뜻이죠. // It is 3 to 1. That means each parent carries one black allele and one brown one.
? 털 길이도 삼 대 일이라면, 두 형질을 함께 보면 어떤 비가 될까요? // If length is also 3 to 1, what ratio do we get for both together?
$ 9 : 3 : 3 : 1 :: 두 비를 곱하면 구 대 삼 대 삼 대 일이에요. 센 숫자와 거의 똑같아요. // Multiply the two and you get 9 to 3 to 3 to 1, almost exactly what was counted.
: 색깔과 길이가 서로 간섭하지 않고 나뉘었다는 증거예요. 서로 다른 염색체에 있는 거죠. // This shows that colour and length were sorted without affecting each other. The genes are on different chromosomes.
: 정리할게요. 복잡한 유전 문제는 형질 하나씩 풀고, 마지막에 곱하세요. // To sum up, solve complex crosses one trait at a time, and multiply at the end.
# 가계도 한 장으로 유전 방식 밝히기 // Reading a pedigree to find the pattern
k 2,3,4
~tab [사람~Person] | [관계~Relationship] | [병~Condition] ; 1 | [아버지~father] | [없음~unaffected] ; 2 | [어머니~mother] | [없음~unaffected] ; 3 | [아들~son] | [있음~affected] ; 4 | [딸~daughter] | [있음~affected] ; 5 | [3번의 아내 (집안에 병 없음)~wife of 3, no family history] | [없음~unaffected]
S 어느 집안의 희귀한 병을 조사했어요. 병이 X 염색체 유전인지, 상염색체 유전인지 아직 몰라요. // A rare condition runs in a family. It is not yet known whether the gene is on the X chromosome or on an autosome.
? 유전 방식을 밝히고, 4번 딸이 결정적인 증거가 되는 까닭을 설명해 보세요. // Work out the pattern of inheritance, and explain why daughter 4 is the key evidence.
- 병이 없는 부모에게서 병이 있는 아이가 나왔는지 본다 // Check whether unaffected parents have an affected child
- X 염색체 열성이라고 가정하고 모순을 찾는다 // Assume X-linked recessive and look for a contradiction
> 건강한 부모 → 병이 있는 아이: 열성 || healthy parents → affected child: recessive :: 부모가 숨은 대립유전자를 하나씩 가지고 있었어요. // Each parent carried a hidden allele.
> X 열성이라면 4번은 X^aX^a → 아버지가 X^aY || if X-linked, 4 is X^aX^a → father is X^aY :: 딸은 X 하나를 반드시 아버지에게서 받아요. 그러면 아버지도 병이 있어야 해요. // A daughter always gets one X from her father, so he would have the condition too.
> 아버지는 건강함 → 모순 → 상염색체 열성 || father is healthy → contradiction → autosomal recessive :: 부모는 둘 다 Aa예요. // Both parents are Aa.
^ Aa × Aa에서 병이 있는 아이는 4분의 1이에요. 아들과 딸에게 똑같이 나올 수 있으니 자료와 맞아요. // Aa × Aa gives one quarter affected, equally in sons and daughters, which fits.
? 3번과 5번의 아이가 병에 걸릴 확률은 얼마일까요? 5번은 AA라고 봐요. // What is the chance that a child of 3 and 5 is affected, taking 5 as AA?
> aa × AA → 모두 Aa || aa × AA → all Aa :: 아무도 병에 걸리지 않지만 모두 보인자예요. // None is affected, but all are carriers.
> 5번이 Aa라면 1/2 || if 5 is Aa: 1/2 :: 집안에 병이 없어도 보인자일 수 있으니 검사로 확인해요. // She could still be a carrier without knowing it, so a test can check.
? 병이 없는 셋째 아이가 보인자일 확률은 1/2일까요, 2/3일까요? // A third child is unaffected. Is the chance that this child is a carrier 1/2 or 2/3?
> AA 1 : Aa 2 : aa 1 → aa는 제외 || AA 1 : Aa 2 : aa 1 → remove aa :: 병이 없다는 것을 이미 아니까 셋 가운데서 골라요. // We already know this child is unaffected, so only three possibilities remain.
> 2/3 :: 아는 사실이 확률을 바꾸어요. // Knowing a fact changes the probability.
! 아들이 병에 걸렸으니 X 염색체 유전이라고 하기 → 병에 걸린 딸과 건강한 아버지가 있으면 X 열성이 아니에요 // An affected son means X-linked → An affected daughter with a healthy father rules out X-linked recessive
* 유전 방식은 가정을 세우고 모순을 찾아 하나씩 지워요. // Find the pattern by assuming one and looking for a contradiction.
---
: 건강한 부모에게서 병이 있는 아들과 딸이 태어났어요. 유전자는 어디에 숨어 있었을까요? // Healthy parents have a son and a daughter with the same condition. Where was the gene hiding?
: 부모는 멀쩡한데 아이에게 나타났으니, 숨을 수 있는 열성이에요. // The parents are fine but the children are not, so the allele can hide. It is recessive.
? 그럼 엑스 염색체에 있을까요, 보통 염색체에 있을까요? // Is it on the X chromosome or on an ordinary one?
: 엑스에 있다고 가정해 봐요. 병이 있는 딸은 아버지에게서도 병든 엑스를 받아야 해요. // Suppose it is on the X. An affected daughter would need a faulty X from her father too.
: 아버지는 엑스가 하나뿐이니 병이 드러나야 하는데, 건강해요. 앞뒤가 맞지 않죠. // He has only one X, so he would have the condition. But he is healthy. That does not fit.
$ Aa × Aa → 1/4 :: 그래서 보통 염색체의 열성이에요. 아이마다 병에 걸릴 확률은 사분의 일이에요. // So it is recessive on an ordinary chromosome, with a 1 in 4 chance for each child.
: 정리할게요. 딸이 병에 걸렸다면 꼭 아버지를 확인하세요. 가장 강한 단서예요. // To sum up, when a daughter is affected, always check the father. That is your strongest clue.
@sbi3u-e
# 산소는 어디서 붙고 어디서 떨어질까 // Where does oxygen load and unload?
k 2,3
~gr [산소의 압력 (kPa)~oxygen pressure (kPa)] ; [헤모글로빈의 산소 (%)~hemoglobin saturation (%)] ; [쉴 때~at rest]= 1,8 2,28 3,48 4,64 5,75 7,88 10,95 13,98 | [운동할 때~exercising]= 1,3 2,14 3,30 4,46 5,59 7,79 10,92 13,97
S 헤모글로빈이 산소를 붙드는 정도를 나타낸 그래프예요. 폐의 산소 압력은 13 kPa이고, 근육은 쉴 때 5 kPa, 운동할 때 2 kPa예요. 운동하는 근육은 뜨겁고 CO₂가 많아요. // The graph shows how strongly hemoglobin holds oxygen. Oxygen pressure is 13 kPa in the lungs. In muscle it is 5 kPa at rest and 2 kPa during exercise. Working muscle is warm and full of CO₂.
? 쉴 때와 운동할 때 근육에 내려놓는 산소의 비율을 구하고, 곡선이 오른쪽으로 옮겨 가는 것이 왜 이로운지 설명해 보세요. // Find the share of oxygen unloaded at rest and during exercise. Why is it helpful that the curve shifts to the right?
- 내려놓은 양 = 폐의 값 − 근육의 값 // Unloaded = value in lungs − value in muscle
- 운동할 때 곡선이 옮겨 가지 않았다면 얼마일지 견준다 // Compare with what would happen if the curve did not shift
> 쉴 때: 98 − 75 = 23% || rest: 98 − 75 = 23% :: 대부분은 피에 남아 있는 예비분이에요. // Most of it stays in the blood as a reserve.
> 운동: 97 − 14 = 83% || exercise: 97 − 14 = 83% :: 근육의 산소 압력이 낮고 곡선도 옮겨 가서 네 배 가까이 내려놓아요. // Low pressure in the muscle plus the shift unloads nearly four times as much.
> 옮겨 가지 않으면 98 − 28 = 70% || without the shift: 98 − 28 = 70% :: 뜨겁고 CO₂가 많은 곳에서 헤모글로빈이 산소를 더 쉽게 놓아, 13%를 덤으로 줘요. // Heat and CO₂ make hemoglobin let go more easily, giving an extra 13%.
^ 폐에서는 두 곡선이 98과 97로 거의 같아요. 싣는 데는 손해가 거의 없고 내리는 데만 이득이에요. // In the lungs the curves are nearly equal, 98 and 97, so loading hardly suffers while unloading gains.
? 산소 압력이 7 kPa인 높은 산에서 쉴 때, 내려놓는 산소는 얼마나 줄까요? 근육은 5 kPa예요. // On a high mountain the lungs are at 7 kPa. With muscle at 5 kPa, how much is unloaded at rest?
> 88 − 75 = 13% :: 23%에서 거의 반으로 줄어요. // This is little more than half of the usual 23%.
> 심장이 더 빨리 뜀 → 며칠 뒤 적혈구 증가 || heart beats faster → later, more red blood cells :: 한 번에 적게 나르니 자주, 또 많이 날라요. // Each trip carries less, so the body makes more trips and then more carriers.
? 일산화 탄소는 헤모글로빈에 산소보다 200배쯤 세게 붙어요. 피부는 붉은데 왜 위험할까요? // Carbon monoxide binds hemoglobin about 200 times more strongly than oxygen. Why is it deadly although the skin stays pink?
> 자리를 차지하고 놓지 않음 || it takes the place and stays :: 산소를 실을 자리가 없어요. CO와 붙은 헤모글로빈도 붉은색이라 속기 쉬워요. // No room is left for oxygen. Hemoglobin with CO is also red, so it is easy to miss.
> 순수한 산소로 밀어냄 || treat with pure oxygen :: 산소가 많으면 경쟁에서 이겨 CO를 떼어 낼 수 있어요. // With plenty of oxygen, it can compete and replace the CO.
! 헤모글로빈은 산소를 세게 붙들수록 좋다고 하기 → 필요한 곳에서 잘 놓아야 세포가 쓸 수 있어요 // The tighter hemoglobin holds oxygen, the better → It must let go where cells need it
* 좋은 운반차는 잘 싣고, 필요한 곳에서 잘 내려요. // A good carrier loads well and also unloads well.
---
: 적혈구는 산소를 나르는 트럭이에요. 그런데 도착해서 짐을 내리지 않으면 무슨 소용일까요? // Red blood cells are trucks for oxygen. But what good is a truck that never unloads?
$ 98 − 75 = 23% :: 쉬고 있을 때는 싣고 온 산소의 이십삼 퍼센트만 내려요. 나머지는 그대로 싣고 돌아가요. // At rest they drop off only 23 percent. The rest goes back on the truck.
? 달리기를 시작하면 어떻게 될까요? // What happens when you start to run?
$ 97 − 14 = 83% :: 팔십삼 퍼센트나 내려놓아요. 네 배 가까이 많은 양이에요. // They drop off 83 percent, nearly four times as much.
: 근육이 뜨거워지고 이산화 탄소가 많아지면, 헤모글로빈이 산소를 더 쉽게 놓아 주기 때문이에요. // When muscle is hot and full of carbon dioxide, hemoglobin lets go of oxygen more easily.
: 폐에서는 거의 그대로 가득 실어요. 싣는 곳에서는 꽉 잡고, 쓰는 곳에서는 놓는 똑똑한 트럭이죠. // In the lungs it still fills up almost completely. It holds tight where it loads, and lets go where oxygen is needed.
: 정리할게요. 폐의 값에서 근육의 값을 빼면, 세포가 실제로 받은 산소를 알 수 있어요. // To sum up, subtract the muscle value from the lung value to find what the cells really receive.
# 같은 밥을 먹어도 왜 다를까 // Why the same meal gives different results
k 1,4,5
~tab [사람~Person] | [소장 융털의 넓이~Villus surface area] | [락테이스~Lactase] | [흡수한 포도당~Glucose absorbed] | [장의 가스~Gas in gut] ; A | 250 m² | [있음~yes] | 96% | [적음~low] ; B | 250 m² | [없음~no] | 61% | [많음~high] ; C | 60 m² | [있음~yes] | 38% | [중간~medium]
S 세 사람이 우유와 빵을 똑같이 먹었어요. 한 사람은 건강하고, 한 사람은 젖당을 소화하지 못하고, 한 사람은 셀리악병으로 융털이 납작해졌어요. // Three people ate the same milk and bread. One is healthy, one cannot digest lactose, and one has celiac disease, which flattens the villi.
? 세 사람을 가려내고, B와 C가 흡수하지 못한 까닭이 어떻게 다른지 설명해 보세요. // Match each person to a condition, and explain how the reasons for poor absorption differ in B and C.
- 소화(잘게 자르기)와 흡수(들여오기)를 나누어 본다 // Separate digestion, breaking down, from absorption, taking in
- 어느 단계가 막혔는지 표에서 찾는다 // Find which step is blocked
> A = 건강, B = 젖당 소화 못 함, C = 셀리악병 || A = healthy, B = lactose intolerant, C = celiac :: 효소와 넓이 가운데 무엇이 모자란지로 갈려요. // They differ in whether the enzyme or the surface area is missing.
> B: 소화가 막힘 || B: digestion fails :: 젖당은 이당류라 잘라지지 않으면 융털을 지날 수 없어요. 대장의 세균이 이것을 먹고 가스를 내요. // Lactose is a disaccharide and cannot cross the villi uncut. Bacteria in the large intestine eat it and release gas.
> C: 흡수가 막힘, 60 ÷ 250 = 24% || C: absorption fails, 60 ÷ 250 = 24% :: 잘게 잘랐어도 들여올 넓이가 4분의 1뿐이에요. // The food is broken down, but only a quarter of the surface is left to absorb it.
^ C는 넓이가 24%인데 흡수는 38%예요. 남은 융털이 더 오래 흡수하기 때문으로, 넓이가 중요하지만 전부는 아니에요. // C has 24% of the area but 38% absorption, because the remaining surface keeps absorbing for longer. Area matters, but it is not everything.
? B와 C에게 저마다 어떤 식사를 권할까요? // What would you advise B and C to eat?
> B: 락테이스를 넣은 우유, 요구르트 || B: lactose-free milk, yogurt :: 모자란 효소를 밖에서 채워요. // This supplies the missing enzyme from outside.
> C: 글루텐 없는 식사 || C: gluten-free diet :: 면역계의 공격이 멈추면 융털이 다시 자라요. 효소를 먹어도 소용없어요. // When the immune attack stops, the villi grow back. Taking enzymes would not help.
? C가 치료받지 않으면 왜 빈혈과 뼈 문제까지 생길까요? // Why might untreated C develop anemia and weak bones as well?
> 철 흡수 부족 → 헤모글로빈 부족 || less iron → less hemoglobin :: 소화계의 문제가 순환계로 이어져요. // A digestive problem becomes a circulatory one.
> 칼슘과 비타민 D 부족 → 약한 뼈 || less calcium and vitamin D → weak bones :: 기관계는 서로 물질을 주고받아요. // Organ systems depend on one another.
! 소화가 안 된다는 말로 모두 설명하기 → 자르는 단계와 들여오는 단계 가운데 어디인지 밝혀요 // Calling everything "bad digestion" → Say whether breaking down or taking in has failed
* 먹은 것은 잘리고, 들어오고, 실려 가야 비로소 내 것이 돼요. // Food is yours only after it is broken down, absorbed and carried away.
---
: 세 사람이 똑같은 빵과 우유를 먹었는데, 한 사람만 편안해요. 다른 두 사람은 어디가 막혔을까요? // Three people had the same bread and milk, but only one feels fine. What went wrong for the other two?
: 음식은 두 문을 지나야 해요. 잘게 잘리는 문과, 몸속으로 들어오는 문이에요. // Food must pass two gates. First it is cut into small pieces, and then it is taken into the body.
? 가스가 많이 찬 사람은 어느 문에서 막혔을까요? // At which gate is the person with a lot of gas stuck?
: 자르는 문이에요. 락테이스가 없어 젖당이 그대로 내려가고, 대장의 세균이 잔치를 벌이며 가스를 만들어요. // The cutting gate. Without lactase, the milk sugar passes down whole, and gut bacteria feast on it and make gas.
$ 60 ÷ 250 = 24% :: 다른 사람은 들어오는 문이 좁아요. 융털이 납작해져 넓이가 사분의 일로 줄었어요. // The other person has a narrow entrance. The flattened villi leave only a quarter of the surface.
: 그래서 한 사람에게는 효소를, 다른 사람에게는 글루텐 없는 식사를 권해요. // So one needs the enzyme, and the other needs a gluten-free diet.
: 정리할게요. 증상이 비슷해도 어느 단계가 막혔는지 알아야 바르게 도울 수 있어요. // To sum up, symptoms may look alike, but you must find the blocked step to help.
@sbi3u-f
# 줄기 껍질을 고리 모양으로 벗기면 // Removing a ring of bark
k 1,3,4
~tab [날짜~Day] | [고리 위 줄기의 당~Sugar above ring] | [고리 아래 줄기의 당~Sugar below ring] | [뿌리의 녹말~Starch in roots] | [잎의 물~Water in leaves] ; 0 | 100 | 100 | 100 | 100 ; 10 | 180 | 45 | 82 | 99 ; 60 | 210 | 12 | 20 | 70
S 나무줄기의 껍질을 고리 모양으로 벗겼어요. 껍질에는 체관이 있고, 물관은 안쪽 목재에 있어요. 처음 값을 100으로 놓았어요. // A ring of bark was removed from a tree trunk. Phloem lies in the bark, while xylem is in the wood inside. Starting values are set to 100.
? 10일째의 변화로 체관과 물관의 일을 가려내고, 60일째에 물까지 줄어든 까닭을 설명해 보세요. // Use day 10 to tell apart the jobs of phloem and xylem. Then explain why water also dropped by day 60.
- 10일째에 바뀐 것과 그대로인 것을 나눈다 // Separate what changed by day 10 from what did not
- 뿌리가 일하려면 무엇이 필요한지 생각한다 // Think about what roots need in order to work
> 10일: 위 180, 아래 45 || day 10: 180 above, 45 below :: 잎에서 만든 당이 체관을 타고 내려오다 고리에서 막혔어요. // Sugar made in the leaves travels down the phloem and stops at the ring.
> 10일: 잎의 물 99 → 물관은 멀쩡함 || day 10: leaf water 99 → xylem intact :: 물은 안쪽 목재로 올라가니 껍질과 상관없어요. // Water rises through the wood, so losing bark does not matter.
> 60일: 녹말 20 → 뿌리털 죽음 → 물 70 || day 60: starch 20 → root hairs die → water 70 :: 뿌리는 스스로 당을 못 만들어요. 저장한 녹말이 떨어지면 새 뿌리털을 만들지 못해 물도 못 들여요. // Roots cannot make sugar. When their starch runs out, they cannot grow root hairs, so water uptake fails too.
^ 녹말이 82, 20으로 먼저 줄고 물이 그 뒤에 줄었어요. 원인이 결과보다 앞서니 설명이 맞아요. // Starch falls first, to 82 and then 20, and water falls later. The cause comes before the effect.
? 과수원에서는 가지 하나에만 얇은 고리를 내어 과일을 크게 만들어요. 왜 나무가 죽지 않을까요? // Fruit growers sometimes ring just one branch to get bigger fruit. Why does the tree survive?
> 그 가지의 당이 과일에 모임 || sugar in that branch stays with the fruit :: 뿌리로 내려가지 못해 과일이 달고 커져요. // It cannot leave for the roots, so the fruit grows larger and sweeter.
> 다른 가지가 뿌리를 먹임 || other branches feed the roots :: 얇은 고리는 형성층이 자라 몇 주 뒤에 아물어요. // A thin ring heals in a few weeks as the cambium grows.
? 외떡잎식물인 야자나무는 껍질을 벗겨도 왜 이 결과가 나오지 않을까요? // Why would the same experiment not work on a palm, which is a monocot?
> 관다발이 줄기 전체에 흩어짐 || vascular bundles are scattered :: 겉을 벗겨도 안쪽의 체관이 남아 있어요. // Phloem deeper inside still works after the outside is removed.
> 형성층이 없음 || no cambium ring :: 그래서 굵어지며 나이테를 만들지도 않아요. // That is also why it has no annual rings.
! 껍질을 벗기면 물이 안 올라가서 죽는다고 하기 → 먼저 당이 막혀 뿌리가 굶고, 그 뒤에 물이 모자라요 // The tree dies because water cannot rise → First sugar is blocked and the roots starve, and only later does water fail
* 물관은 위로 물을, 체관은 필요한 곳으로 당을 날라요. 둘은 서로에게 기대요. // Xylem carries water up, phloem carries sugar where it is needed, and each depends on the other.
---
: 나무의 껍질을 반지처럼 둥글게 벗겼어요. 잎은 며칠 동안 멀쩡해요. 그런데 두 달 뒤에 나무가 시들어요. // A ring of bark is removed from a tree. The leaves look fine for days. But two months later the tree wilts.
$ 180 | 45 :: 열흘 뒤 당을 재 보니 고리 위에는 쌓이고 아래에는 모자라요. 당이 내려가는 길이 끊긴 거예요. // After 10 days, sugar has piled up above the ring and run short below it. The road down has been cut.
? 그런데 잎의 물은 왜 그대로일까요? // But why is there still plenty of water in the leaves?
: 물이 올라가는 물관은 껍질이 아니라 안쪽 나무에 있기 때문이에요. // Because xylem, which carries water up, is in the wood inside, not in the bark.
: 하지만 뿌리는 당을 받지 못해 저장한 녹말을 다 써 버려요. // But the roots no longer receive sugar, and they use up all their stored starch.
: 굶은 뿌리는 뿌리털을 새로 만들지 못하고, 이제는 물도 들이지 못해요. 그래서 나무 전체가 시들어요. // Starving roots cannot grow new root hairs, so they can no longer take in water. Then the whole tree wilts.
: 정리할게요. 결과가 나타난 차례를 보면, 무엇이 원인인지 찾을 수 있어요. // To sum up, the order in which effects appear helps you find the cause.
# 식물 호르몬으로 화분의 모양 정하기 // Shaping a plant with hormones
k 1,4
~tab [처리~Treatment] | [곁가지의 수~Side branches] | [줄기의 높이 (cm)~Height (cm)] ; [그대로~Untreated] | 2 | 48 ; [끝눈 자름~Tip removed] | 9 | 26 ; [끝눈 자르고 옥신 바름~Tip removed, auxin applied] | 2 | 27 ; [끝눈 자르고 맹물 바름~Tip removed, water applied] | 9 | 26
S 원예사가 바질의 끝눈을 자르면 곁가지가 많이 나오는 것을 보고, 그 까닭을 실험했어요. 묶음마다 20그루씩 5주 동안 길렀어요. // A gardener noticed that cutting the tip of a basil plant makes many side branches, and tested why. Each group had 20 plants grown for 5 weeks.
? 끝눈이 곁눈을 누르는 방법에 대해 어떤 결론을 내릴 수 있나요? 맹물 묶음은 왜 필요할까요? // What can you conclude about how the tip holds back the side buds? Why was the water group needed?
- 한 가지만 다른 묶음끼리 견준다 // Compare groups that differ in only one way
- 옥신이 끝눈을 대신했는지 본다 // See whether auxin could stand in for the tip
> 2 → 9: 끝눈이 곁가지를 막고 있었음 || 2 → 9: the tip was holding branches back :: 끝눈이 있을 때만 곁눈이 잠들어 있어요. 이것을 끝눈 우세라고 해요. // Side buds stay dormant only while the tip is there. This is called apical dominance.
> 자르고 옥신: 2 || cut + auxin: 2 :: 끝눈이 없어도 옥신만 있으면 막히니, 끝눈이 보내는 신호가 옥신이에요. // Auxin alone holds them back, so the signal from the tip is auxin.
> 맹물: 9 || water: 9 :: 바르는 행동이나 물 때문이 아니라 옥신 때문임을 보여 줘요. // This shows that the effect is due to auxin, not to the water or the act of applying it.
^ 높이는 옥신을 발라도 27로 거의 그대로예요. 끝의 분열 조직이 없으면 위로 자라지 못한다는 것과 맞아요. // Height stays at 27 even with auxin, which fits: without the apical meristem, the stem cannot grow upward.
? 창가의 바질은 왜 창 쪽으로 굽을까요? 옥신으로 설명해 보세요. // Why does basil on a windowsill bend toward the window? Explain with auxin.
> 옥신이 그늘진 쪽으로 옮겨 감 || auxin moves to the shaded side :: 그쪽 세포가 더 길어져요. // The cells there grow longer.
> 그늘 쪽이 길어짐 → 빛 쪽으로 굽음 || shaded side longer → bends to light :: 같은 호르몬이 곳에 따라 다른 일을 해요. // The same hormone does different jobs in different places.
? 키가 크고 곧은 목재용 소나무와 빽빽한 울타리용 나무는 저마다 어떻게 가꾸어야 할까요? // How should you treat a pine grown for tall, straight timber, and a bush grown as a dense hedge?
> 소나무: 끝눈을 지킴 || pine: protect the tip :: 끝눈 우세가 곧은 줄기를 만들어요. // Apical dominance keeps one straight trunk.
> 울타리: 끝을 자주 자름 || hedge: trim the tips often :: 곁눈이 깨어나 빽빽해져요. // Side buds wake up and fill the hedge.
! 자른 상처가 곁가지를 만든다고 하기 → 옥신을 바르면 상처가 있어도 곁가지가 나지 않아요 // The wound itself causes branching → With auxin applied, the wounded plant does not branch
* 대조군이 있어야 "무엇 때문인지"를 말할 수 있어요. // Only with a control can you say what the cause is.
---
: 바질의 꼭대기를 똑 자르면, 신기하게도 옆에서 가지가 잔뜩 나와요. 왜 그럴까요? // Pinch off the top of a basil plant, and branches shoot out from the sides. Why?
$ 2 → 9 :: 곁가지가 둘에서 아홉으로 늘었어요. 꼭대기가 곁눈을 누르고 있었던 거예요. // Side branches went from 2 to 9. The tip had been holding the side buds back.
? 꼭대기는 멀리 있는 곁눈을 어떻게 누를까요? // How can the tip hold back buds that are far below it?
: 옥신이라는 신호를 아래로 보내요. 자른 자리에 옥신을 바르면 곁가지가 다시 둘로 줄어요. // It sends down a signal called auxin. Put auxin on the cut, and the branches drop back to 2.
: 맹물을 바른 묶음은 아홉 그대로였어요. 그래서 바르는 행동이 아니라 옥신 때문이라고 말할 수 있어요. // The group given plain water still had 9. So we know it was the auxin and not just the act of applying something.
: 울타리는 끝을 잘라 빽빽하게, 목재용 나무는 끝을 지켜 곧게 키워요. // For a thick hedge, trim the tips. For straight timber, protect them.
: 정리할게요. 신호를 없애 보고 다시 넣어 보면, 그 신호가 하는 일을 알 수 있어요. // To sum up, take a signal away and then put it back, and you learn what it does.
`);
(window.DXQ = window.DXQ || []).push(String.raw`
@sbi3u-b
T1,4 네 생물의 DNA에서 같은 유전자를 견주어 서로 다른 염기의 비율(%)을 구했어요. 이 자료로 계통수를 말로 묘사하고, 버섯을 식물과 같은 계에 두었던 옛 분류를 판단하세요. 유전자 하나만 쓴 것의 약점도 쓰세요. // The same gene was compared in four organisms. The table gives the percentage of bases that differ. Describe the evolutionary tree in words, evaluate the old classification that grouped mushrooms with plants, and give a weakness of using only one gene.
~tab # | [버섯~Mushroom] | [개~Dog] | [장미~Rose] | [대장균~E. coli] ; [버섯~Mushroom] | 0 | 14 | 21 | 46 ; [개~Dog] | 14 | 0 | 22 | 47 ; [장미~Rose] | 21 | 22 | 0 | 45
+ 버섯과 개가 14%로 가장 가깝다고 읽는다 // Reads that mushroom and dog are closest, at 14%
+ 장미가 그다음, 대장균이 가장 먼저 갈라졌다고 묘사한다 // Describes the rose branching off earlier and E. coli earliest
+ 버섯을 식물에 넣은 분류가 자료와 맞지 않는다고 판단한다 // Judges that grouping mushrooms with plants does not fit
+ 유전자마다 바뀌는 빠르기가 달라 여럿이 필요하다고 말한다 // States that genes change at different rates, so several are needed
= 버섯과 개의 차이가 14%로 가장 작으므로 가장 늦게 갈라졌다. 장미는 버섯과 21%, 개와 22%로 두 생물에서 비슷하게 멀어, 둘이 갈라지기 전에 먼저 떨어져 나갔다. 대장균은 셋 모두와 45~47% 달라 가장 먼저 갈라진 다른 역이다. 옛 분류는 버섯이 움직이지 않고 세포벽이 있다는 겉모습을 썼지만, 이 자료로는 식물보다 동물에 가깝다. 게다가 벽의 성분도 셀룰로스가 아니라 키틴이다. 다만 유전자 하나만 견주면 우연이나 유난히 빨리 바뀐 유전자에 속을 수 있으므로, 여러 유전자를 함께 견주어야 한다. // The mushroom and the dog differ least, by 14%, so they split most recently. The rose differs from the mushroom by 21% and from the dog by 22%, almost equally, so its line branched off before those two separated. E. coli differs from all three by 45 to 47%, so it split first and belongs to another domain. The old system used the fact that mushrooms do not move and have cell walls. But these data place them closer to animals than to plants, and their walls contain chitin rather than cellulose. Comparing just one gene can mislead us, by chance or because that gene changed unusually fast, so several genes should be used.
T2,3 원인을 모르는 병에 걸린 환자의 시료를 세 가지로 시험했어요. 병원체가 세균인지 바이러스인지 판단하고 근거를 두 개 넘게 쓰세요. 환자가 항생제를 달라고 할 때 어떻게 답할지도 쓰세요. // Samples from a patient with an unknown illness were tested. Decide whether the pathogen is a bacterium or a virus, with at least two pieces of evidence, and state how you would respond if the patient asked for antibiotics.
~tab [시험~Test] | [결과~Result] ; [0.2 µm 거르개를 지난 액체~Fluid passed through a 0.2 µm filter] | [여전히 병을 일으킴~still infectious] ; [영양 배지에서 기르기~Grown on nutrient agar] | [자라지 않음~no growth] ; [살아 있는 세포에 넣기~Added to living cells] | [늘어나며 세포가 터짐~multiplies, cells burst] ; [페니실린 넣기~Penicillin added] | [변화 없음~no effect]
+ 바이러스라고 판단한다 // Decides that it is a virus
+ 거르개를 지날 만큼 작다는 근거를 쓴다 // Uses its small size, passing the filter
+ 살아 있는 세포에서만 늘어난다는 근거를 쓴다 // Uses the fact that it multiplies only in living cells
+ 항생제는 세포벽 같은 세균의 구조를 노리므로 소용없다고 답한다 // Explains that antibiotics target bacterial structures and will not work
= 병원체는 바이러스이다. 세균은 보통 1 µm쯤이라 0.2 µm 거르개에 걸리는데, 거른 액체가 여전히 병을 일으켰다. 영양이 있는 배지에서 자라지 않고 살아 있는 세포에서만 늘어나며 세포를 터뜨린 것은, 숙주의 리보솜과 효소를 빌려 복제하는 용균 주기와 맞는다. 페니실린이 듣지 않은 것도 세포벽이 없기 때문이다. 환자에게는 항생제가 세균의 세포벽이나 리보솜을 노리는 약이라 이 병에는 듣지 않고, 이로운 장 세균을 죽이며 내성균을 키울 수 있다고 말하겠다. 대신 쉬면서 지켜보고, 알맞은 항바이러스제가 있는지 알아보자고 하겠다. // The pathogen is a virus. Bacteria are usually about 1 µm across and would be caught by a 0.2 µm filter, but the filtered fluid was still infectious. It did not grow on nutrient agar and multiplied only in living cells, bursting them, which fits a lytic cycle that borrows the host's ribosomes and enzymes. Penicillin had no effect because there is no cell wall to attack. I would tell the patient that antibiotics target bacterial walls or ribosomes, so they cannot treat this illness. They would kill helpful gut bacteria and favour resistant ones. I would suggest rest and monitoring, and check whether a suitable antiviral drug exists.
C1,2 "미토콘드리아는 아주 먼 옛날에 살던 세균의 후손"이라는 주장을 처음 듣는 9학년 학생에게 설명하는 글을 쓰세요. 서로 다른 증거 세 가지를 쓰고, 이 일이 분류에서 원핵생물과 진핵생물의 관계를 어떻게 보게 하는지도 담으세요. // Write an explanation for a Grade 9 student of the claim that "mitochondria are descended from bacteria that lived long ago." Use three separate pieces of evidence, and include what this means for how we see the relationship between prokaryotes and eukaryotes.
+ 큰 세포가 세균을 삼켜 함께 살게 되었다고 설명한다 // Explains that a larger cell engulfed a bacterium and they lived together
+ 증거를 셋 바르게 든다 // Gives three correct pieces of evidence
+ 두 쪽이 얻은 이득을 말한다 // States how both partners benefited
+ 진핵세포가 두 계통이 합쳐진 것이라고 잇는다 // Links this to eukaryotic cells being a merger of two lineages
= 네 세포 속의 미토콘드리아는 한때 혼자 살던 세균이었을 거야. 약 20억 년 전, 큰 세포가 산소를 쓰는 세균을 삼켰는데 소화하지 않았어. 세균은 안전한 집과 먹이를 얻고, 큰 세포는 많은 에너지를 얻었지. 증거는 여럿이야. 첫째, 미토콘드리아는 핵과 따로 세균처럼 고리 모양의 DNA를 가져. 둘째, 리보솜의 크기도 세균과 비슷해. 셋째, 막이 두 겹이고 세균처럼 둘로 나뉘어 늘어나. 그러니 진핵세포는 원핵생물과 아주 다른 것이 아니라, 두 원핵생물의 계통이 합쳐져 생긴 셈이야. 생명의 나무에는 갈라지는 가지만이 아니라 다시 만나는 가지도 있어. // The mitochondria in your cells were probably once free-living bacteria. About two billion years ago, a larger cell engulfed a bacterium that used oxygen but did not digest it. The bacterium gained a safe home and food, and the larger cell gained plenty of energy. There are several kinds of evidence. First, mitochondria have their own circular DNA, like bacteria. Second, their ribosomes are similar in size to bacterial ones. Third, they have two membranes and multiply by splitting in two, as bacteria do. So eukaryotic cells are not completely separate from prokaryotes. They come from two prokaryotic lines that joined. The tree of life has branches that split, and also some that meet again.
A2,3 한 병원에서 항생제 내성균에 감염된 환자가 1년에 40명에서 25명으로 줄기를 바라요. 의사들에게 세균끼리 유전자를 주고받는 방법을 설명하고, 이것을 바탕으로 병원이 할 일 두 가지를 제안하세요. 세균만 공격하는 바이러스를 쓰는 방법의 좋은 점과 걱정도 하나씩 쓰세요. // A hospital wants to cut infections by antibiotic-resistant bacteria from 40 to 25 patients a year. Explain to the staff how bacteria can pass genes to one another, and use this to propose two actions. Also give one advantage and one concern about using viruses that attack only bacteria.
+ 접합으로 플라스미드를 다른 세균에 준다고 설명한다 // Explains that conjugation passes plasmids to other bacteria
+ 항생제 쓰기를 줄이면 선택이 약해진다고 잇는다 // Links less antibiotic use to weaker selection
+ 손 씻기나 격리 같은 둘째 방법을 까닭과 함께 쓴다 // Gives a second action, such as hand washing or isolation, with a reason
+ 파지의 좋은 점과 걱정을 하나씩 쓴다 // Gives one advantage and one concern about phages
= 세균은 나뉠 때만 유전자를 물려주지 않는다. 접합이라는 방법으로 가는 다리를 놓아 내성 유전자가 든 플라스미드를 다른 세균에게, 때로는 다른 종에게도 준다. 그래서 내성은 한 환자 안에서도 빠르게 번진다. 첫째, 꼭 필요한 때만 맞는 항생제를 골라 쓰자. 쓸데없는 항생제는 약한 세균만 없애 내성균이 차지할 자리를 만든다. 둘째, 환자를 만날 때마다 손을 씻고 감염된 환자를 따로 돌보아, 내성균이 다른 세균을 만날 기회를 줄이자. 세균을 공격하는 파지는 목표 세균만 죽여 이로운 세균을 지키지만, 균주마다 맞는 파지를 찾아야 하고 세균이 파지에도 내성을 얻을 수 있다. // Bacteria do not pass on genes only when they divide. In conjugation, one builds a thin bridge and gives another a plasmid carrying resistance genes, sometimes even to a different species. That lets resistance spread quickly, even within one patient. First, we should use antibiotics only when they are needed and choose the right one. Unnecessary use kills only the weak bacteria and leaves room for resistant ones. Second, we should wash our hands between patients and isolate infected ones, so that resistant bacteria have fewer chances to meet others. Phages kill only their target and spare helpful bacteria. However, a matching phage must be found for each strain, and bacteria can become resistant to phages too.
A1,4 온타리오의 한 숲에 고속도로를 놓기 전, 6주 동안 생물을 조사하려고 해요. 이분 검색표와 DNA 바코드를 함께 쓰는 계획을 세우고, 여섯 계 가운데 놓치기 쉬운 무리 두 가지와 찾는 방법을 쓰세요. "큰 동물만 세면 된다"는 회사의 말에도 답하세요. // Before a highway is built through an Ontario forest, you have six weeks to survey its organisms. Plan how to combine a dichotomous key with DNA barcoding. Name two groups from the six kingdoms that are easily missed and how to find them. Also respond to the company's claim that "counting the large animals is enough."
+ 검색표와 DNA 바코드의 쓰임을 나누어 말한다 // States what the key and the barcode are each used for
+ 세균, 고세균, 균류, 원생생물 가운데 둘을 든다 // Names two of bacteria, archaea, fungi and protists
+ 흙이나 물에서 찾는 방법을 쓴다 // Describes a method for finding them in soil or water
+ 분해자나 생산자의 역할로 회사의 말을 반박한다 // Rebuts the claim using the roles of decomposers or producers
= 눈에 보이는 식물과 곤충은 현장에서 이분 검색표로 빨리 가려낸다. 애벌레나 깃털 조각처럼 검색표로 알 수 없는 것은 시료를 조금 떼어 DNA 바코드를 자료와 견준다. 놓치기 쉬운 무리는 세균과 균류이다. 여러 곳의 흙을 떠서 그 속의 DNA를 한꺼번에 읽으면 땅속 균사와 세균까지 알 수 있고, 연못물에서는 원생생물도 찾는다. 큰 동물만 세자는 말에는 반대한다. 분해자인 균류와 세균이 없으면 낙엽의 양분이 흙으로 돌아가지 못하고, 많은 나무는 뿌리에 사는 균류의 도움으로 물을 얻는다. 큰 동물은 이 작은 생물들 위에 서 있다. // Plants and insects that we can see can be identified quickly in the field with a dichotomous key. For things a key cannot settle, such as larvae or pieces of feather, I would take a small sample and match its DNA barcode to a database. Bacteria and fungi are easily missed. Reading all the DNA in soil samples from many spots would reveal underground hyphae and bacteria, and pond water would show protists. I disagree that large animals are enough. Without fungi and bacteria as decomposers, nutrients in dead leaves would not return to the soil, and many trees depend on root fungi to get water. The large animals stand on top of all this small life.
C3,1 "홍역 백신은 두 번이면 되는데, 독감 백신은 왜 해마다 맞으라고 하나요?" 약국에 온 손님의 물음에 답하는 안내문을 쓰세요. 바이러스가 세포 안에서 늘어나는 과정과 돌연변이를 설명하고, 독감 바이러스를 H3N2처럼 부르는 방법이 이명법과 어떻게 다른지, 바이러스가 여섯 계에 들지 않는 까닭도 담으세요. // A customer at a pharmacy asks, "Two measles shots are enough, so why do I need a flu shot every year?" Write an information sheet. Explain how viruses multiply inside cells and how they mutate, how a name such as H3N2 differs from a two-part scientific name, and why viruses are not in any of the six kingdoms.
+ 바이러스가 숙주 세포의 기구를 빌려 복제된다고 설명한다 // Explains that viruses use the host cell's machinery to copy themselves
+ 복제 때의 돌연변이로 표면 단백질이 바뀌어 항체가 잘 붙지 못한다고 설명한다 // Explains that mutations change surface proteins so antibodies fit poorly
+ H3N2는 표면 단백질의 종류이고 이명법은 속과 종이라고 구별한다 // Distinguishes H3N2, types of surface protein, from genus and species
+ 세포가 없고 스스로 늘지 못해 여섯 계에 들지 않는다고 쓴다 // States that viruses have no cells and cannot reproduce alone, so they fit no kingdom
= 독감 백신을 해마다 맞는 까닭은 바이러스가 옷을 갈아입기 때문입니다. 바이러스는 우리 세포에 유전 물질을 넣고, 세포의 기구를 빌려 자신을 수천 개 베낍니다. 독감 바이러스는 베낄 때 실수가 잦아 표면 단백질의 모양이 조금씩 바뀝니다. 그러면 작년에 만든 항체가 잘 붙지 못합니다. 홍역 바이러스는 표면 단백질이 거의 바뀌지 않아 두 번으로 오래 지켜집니다. H3N2라는 이름은 표면 단백질 H와 N이 몇 번째 종류인지 알려 주는 번호입니다. 속과 종을 쓰는 사람의 학명 Homo sapiens와는 다릅니다. 이명법은 생물의 가족 관계를 보여 주지만, 바이러스는 세포가 없고 스스로 늘지 못해 여섯 계 어디에도 넣지 않습니다. 올해 유행할 종류에 맞춘 백신을 가을에 맞으세요. // You need a flu shot every year because the virus keeps changing its coat. A virus puts its genetic material into one of our cells and uses the cell's machinery to make thousands of copies. The flu virus makes many copying mistakes, so the shape of its surface proteins slowly changes, and last year's antibodies no longer fit well. The surface proteins of the measles virus hardly change, so two shots protect you for a long time. The name H3N2 is a set of numbers telling which types of the surface proteins H and N the virus has. It is not like our own scientific name, Homo sapiens, which gives a genus and a species. Two-part names show family relationships among living things. Viruses have no cells and cannot reproduce alone, so they are not placed in any of the six kingdoms. Get this year's vaccine, matched to the expected types, in the fall.
@sbi3u-c
T1,3 들쥐의 털색을 조사했어요. 어두운 바위 땅과 밝은 모래땅 사이는 50 km이고, 10년 전 산사태로 두 땅이 막혔어요. 어두운색 대립유전자 D의 빈도 변화를 설명하고, 자연 선택과 유전자 흐름이 저마다 어떤 일을 했는지 밝히세요. // Coat colour was studied in mice on dark rock and on light sand, 50 km apart. A landslide cut off the two areas 10 years ago. Explain the changes in the frequency of the dark allele D, and identify what natural selection and gene flow each did.
~tab [때~Time] | [바위 땅의 D~D on dark rock] | [모래땅의 D~D on light sand] ; [산사태 전~Before landslide] | 0.80 | 0.30 ; [10년 뒤~10 years after] | 0.94 | 0.08
+ 바위에서는 D가 늘고 모래에서는 줄었다고 숫자로 말한다 // Uses numbers to state that D rose on rock and fell on sand
+ 눈에 띄는 쥐가 잡아먹히는 자연 선택으로 설명한다 // Explains with selection by predators against visible mice
+ 전에는 유전자 흐름이 두 곳을 비슷하게 했다고 말한다 // States that gene flow used to keep the areas more alike
+ 막히자 선택의 힘만 남아 차이가 커졌다고 잇는다 // Links the wider gap to selection acting without gene flow
= 바위 땅에서는 D가 0.80에서 0.94로 늘고, 모래땅에서는 0.30에서 0.08로 줄었다. 어두운 바위에서는 밝은 쥐가, 밝은 모래에서는 어두운 쥐가 포식자의 눈에 잘 띄어 새끼를 적게 남긴다. 이것이 자연 선택이다. 산사태 전에도 선택은 있었지만, 두 곳을 오가는 쥐가 D와 d를 계속 섞어 모래땅에도 D가 0.30이나 남아 있었다. 이것이 유전자 흐름이다. 길이 막히자 섞는 힘은 사라지고 선택만 남아 두 집단의 차이가 0.50에서 0.86으로 벌어졌다. 이대로 오래 떨어지면 새로운 종으로 갈라질 수도 있다. // On rock, D rose from 0.80 to 0.94, and on sand it fell from 0.30 to 0.08. Light mice stand out on dark rock and dark mice on light sand, so predators catch them and they leave fewer offspring. This is natural selection. Selection was also at work before the landslide, but mice moving between the areas kept mixing D and d, so D stayed as high as 0.30 on the sand. This is gene flow. Once the route was cut, the mixing stopped and only selection was left, so the gap grew from 0.50 to 0.86. If the separation lasts long enough, the populations could become separate species.
T2,4 섬 세 곳의 핀치새를 조사했어요. 계통과 부리를 견주어, B섬과 C섬의 새가 부리가 비슷한 까닭으로 "가까운 친척이라서"와 "먹이가 같아서" 가운데 무엇이 맞는지 판단하세요. 그렇게 판단한 근거와 이런 진화를 부르는 이름도 쓰세요. // Finches were studied on three islands. Compare ancestry and beaks to decide whether the birds on islands B and C have similar beaks because they are close relatives or because they eat the same food. Give your evidence and the name for this kind of evolution.
~tab [섬~Island] | [부리 두께 (mm)~Beak depth (mm)] | [먹이~Food] | [A섬 새와의 DNA 차이~DNA difference from A] | [B섬 새와의 DNA 차이~DNA difference from B] ; A | 6 | [곤충~insects] | 0 | 0.4% ; B | 13 | [딱딱한 씨~hard seeds] | 0.4% | 0 ; C | 13 | [딱딱한 씨~hard seeds] | 2.6% | 2.5%
+ B는 A와 0.4%로 가장 가깝다고 읽는다 // Reads that B is closest to A, at 0.4%
+ C는 B와 2.5% 달라 먼 친척이라고 말한다 // States that C differs from B by 2.5%, so it is a distant relative
+ 같은 먹이가 비슷한 부리를 선택했다고 판단한다 // Judges that the same food selected for similar beaks
+ 수렴 진화라고 부른다 // Names it convergent evolution
= "먹이가 같아서"가 맞다. DNA로 보면 B섬의 새는 부리가 전혀 다른 A섬의 새와 0.4%만 달라 최근에 갈라진 친척이다. 부리가 똑같은 C섬의 새와는 2.5%나 달라 훨씬 먼저 갈라졌다. 만약 부리가 닮은 것이 조상 때문이라면 B와 C의 차이가 가장 작아야 한다. 두 섬에는 모두 딱딱한 씨가 있어, 두꺼운 부리를 가진 새가 더 잘 먹고 살아남는 선택이 따로따로 일어났다. 계통이 먼 생물이 비슷한 환경에서 비슷해지는 것을 수렴 진화라고 한다. 거꾸로 A와 B처럼 가까운 친척이 달라지는 것은 발산 진화이다. // The similar food is the reason. By DNA, the birds on island B differ by only 0.4% from those on A, whose beaks are quite different, so A and B are relatives that split recently. They differ by 2.5% from the birds on C, whose beaks are the same, so that split was much earlier. If shared ancestry explained the beaks, B and C would differ least. Both islands have hard seeds, so birds with thick beaks fed better and survived, and this selection happened separately in each place. When distant relatives become alike in similar environments, it is called convergent evolution. The opposite, close relatives such as A and B becoming different, is divergent evolution.
C2,3 "사람은 침팬지에서 진화했다"와 "눈처럼 복잡한 기관은 우연만으로 생길 수 없으니 진화는 틀렸다"라는 두 말이 토론에서 나왔어요. 두 말에 든 오해를 저마다 바로잡는 답을, 공통 조상과 자연 선택이라는 말을 써서 쓰세요. // Two claims came up in a debate: "Humans evolved from chimpanzees" and "Something as complex as an eye cannot arise by chance alone, so evolution is wrong." Write a reply that corrects the misunderstanding in each, using the ideas of common ancestor and natural selection.
+ 사람과 침팬지는 공통 조상에서 갈라졌다고 바로잡는다 // Corrects that humans and chimpanzees share a common ancestor
+ 돌연변이는 우연이지만 선택은 우연이 아니라고 구별한다 // Distinguishes random mutation from non-random selection
+ 작은 단계마다 이로웠다고 눈의 예로 설명한다 // Uses the eye to explain that each small step was useful
+ 화석이나 DNA 같은 증거를 하나 든다 // Gives one piece of evidence, such as fossils or DNA
= 첫째 말은 사촌을 할머니라고 부르는 것과 같습니다. 사람과 침팬지는 600만~700만 년쯤 전에 살던 공통 조상에서 갈라졌고, 그 뒤로 두 계통이 저마다 바뀌어 왔습니다. DNA가 매우 비슷한 것이 가까운 친척이라는 증거입니다. 둘째 말에는 반만 맞는 부분이 있습니다. 돌연변이는 우연히 생깁니다. 하지만 자연 선택은 우연이 아니라, 그 환경에서 쓸모 있는 것을 꾸준히 남깁니다. 빛만 느끼는 점도 없는 것보다 낫고, 오목하면 방향을 알 수 있고, 렌즈가 있으면 또렷합니다. 이런 중간 단계의 눈은 지금도 편형동물과 조개, 앵무조개에게서 볼 수 있습니다. // The first claim is like calling your cousin your grandmother. Humans and chimpanzees split from a common ancestor that lived about 6 to 7 million years ago, and both lines have changed since. Their very similar DNA is evidence that they are close relatives. The second claim is half right, because mutations do arise by chance. But natural selection is not chance. It keeps whatever works in that environment. A patch that only senses light is better than nothing, a cup shape shows direction, and a lens gives a sharp image. We can still see such in-between eyes today in flatworms, clams and the nautilus.
A1,3 한 농부가 해마다 같은 살충제를 뿌렸더니 5년 만에 벌레가 90% 죽던 것이 30%만 죽어요. 농부는 약을 두 배로 뿌리려고 해요. 내성이 늘어난 까닭을 자연 선택으로 설명하고, 이 계획이 왜 나쁜지와 더 나은 방법 두 가지를 쓰세요. // A farmer has used the same insecticide every year. It used to kill 90% of the pests, but after five years it kills only 30%. The farmer plans to double the dose. Explain the change using natural selection, say why the plan is poor, and suggest two better approaches.
+ 처음부터 내성 변이를 가진 벌레가 조금 있었다고 말한다 // States that a few pests already had resistance
+ 살아남은 벌레가 내성을 물려주었다고 설명한다 // Explains that survivors passed resistance on
+ 양을 늘리면 선택이 더 세진다고 말한다 // States that a higher dose makes selection stronger
+ 약 바꾸기, 천적, 쉬는 땅 같은 방법을 둘 쓴다 // Gives two approaches, such as rotating chemicals, natural enemies or untreated refuges
= 살충제가 벌레를 내성으로 바꾼 것이 아니다. 처음부터 우연한 돌연변이로 약에 견디는 벌레가 조금 있었다. 해마다 약에 약한 벌레는 죽고 견딘 벌레만 새끼를 낳아 내성 유전자를 물려주니, 그 빈도가 늘어 이제 70%가 살아남는다. 양을 두 배로 늘리면 잠깐은 듣겠지만, 더 강한 내성을 가진 것만 남기는 센 선택이 된다. 벌이나 천적까지 죽고 물도 더러워진다. 그보다 작용이 다른 약을 해마다 돌려 쓰고, 밭의 일부는 약을 치지 않아 약한 벌레가 내성 벌레와 짝짓게 하자. 무당벌레 같은 천적을 들이거나 심는 작물을 바꾸는 것도 좋다. // The insecticide did not turn the pests resistant. A few already had random mutations that let them survive it. Every year the others died, and only the survivors reproduced and passed on resistance, so its frequency rose until now 70% survive. Doubling the dose might work briefly, but it would select even more strongly for the most resistant pests. It would also kill bees and natural enemies and pollute the water. It would be better to rotate chemicals that act in different ways, and to leave part of the field untreated so that non-resistant pests can mate with resistant ones. Bringing in natural enemies such as ladybugs or rotating crops would also help.
A3,4 멸종 위기의 두꺼비가 두 연못에 저마다 25마리, 30마리 남았어요. 두 연못은 고속도로로 나뉘어 있어요. 두 무리를 섞을지, 따로 둘지 결정해야 해요. 유전적 부동과 근친 교배, 그리고 두 무리가 다른 종으로 갈라지고 있을 가능성까지 따져 계획을 쓰세요. // An endangered toad survives in two ponds, with 25 and 30 animals, separated by a highway. Should the groups be mixed or kept apart? Write a plan that considers genetic drift, inbreeding and the chance that they are becoming separate species.
+ 작은 집단에서는 부동으로 다양성이 빨리 준다고 설명한다 // Explains that drift quickly removes diversity in small groups
+ 근친 교배로 열성 질환이 드러난다고 말한다 // States that inbreeding exposes harmful recessive alleles
+ 섞기 전에 DNA나 교배로 종이 같은지 확인한다 // Checks DNA or breeding before mixing
+ 분명한 결정과 실천 방법을 쓴다 // Gives a clear decision with a practical method
= 나는 먼저 확인하고 조금씩 섞는 계획을 권한다. 25마리와 30마리처럼 작은 집단에서는 우연히 몇 마리가 새끼를 못 낳는 것만으로도 대립유전자가 사라지는 유전적 부동이 크다. 친척끼리 짝짓게 되어 해로운 열성 형질도 드러난다. 섞으면 다양성이 늘어난다. 하지만 두 무리가 오래 떨어져 다른 종으로 갈라지고 있다면, 잡종이 약하거나 저마다의 적응을 잃을 수 있다. 그래서 DNA의 차이를 재고, 보호소에서 몇 쌍을 교배해 새끼가 건강하고 생식할 수 있는지 본다. 괜찮으면 해마다 몇 마리씩 옮기고, 도로 밑에 두꺼비 굴을 만들어 스스로 오가게 한다. // I recommend checking first and then mixing gradually. In groups as small as 25 and 30, alleles can be lost by genetic drift just because a few animals happen not to breed. Relatives also end up mating, which exposes harmful recessive traits. Mixing would raise diversity. But if the groups have been apart long enough to be splitting into separate species, hybrids could be weak or lose local adaptations. So I would measure the DNA difference and breed a few pairs in captivity to see whether the young are healthy and fertile. If so, I would move a few animals each year and build toad tunnels under the highway so that they can travel on their own.
C1,3 우리가 먹는 바나나는 거의 모두 캐번디시라는 한 품종이고, 씨 없이 포기를 나누어 심어 유전자가 거의 같아요. 1950년대에는 그로 미셸이라는 품종이 곰팡이병으로 거의 사라졌어요. "맛있는 품종 하나만 심으면 된다"는 말에 답하는 칼럼을 쓰세요. 변이, 자연 선택, 돌연변이라는 말을 넣고 해결책 두 가지를 제안하세요. // Almost all the bananas in our stores are one variety, the Cavendish. They have no seeds and are grown from cuttings, so their genes are nearly identical. In the 1950s, a variety called Gros Michel was almost wiped out by a fungal disease. Write a column answering the claim, "We should just grow the one variety that tastes best." Use the terms variation, natural selection and mutation, and suggest two solutions.
+ 유전자가 같으면 한 병에 모두 약하다고 설명한다 // Explains that identical plants are all vulnerable to the same disease
+ 자연 선택은 있는 변이에서만 고를 수 있다고 설명한다 // Explains that natural selection can only act on existing variation
+ 곰팡이는 돌연변이로 바뀌는데 바나나는 거의 바뀌지 않는다고 견준다 // Contrasts the changing fungus with the almost unchanging banana
+ 여러 품종 심기, 야생종의 유전자 지키기 같은 해결책 두 가지를 쓴다 // Gives two solutions, such as growing several varieties and saving wild relatives
= 가게의 바나나는 모두 쌍둥이다. 씨가 아니라 포기를 나누어 심기 때문이다. 맛이 같아 편하지만, 한 그루를 죽이는 병은 모두를 죽일 수 있다. 1950년대의 그로 미셸이 그랬다. 야생의 식물이라면 저마다 조금씩 다르다. 병이 돌아도 견디는 몇 그루가 살아남아 씨를 퍼뜨린다. 이것이 자연 선택이다. 그러나 자연 선택은 이미 있는 변이 가운데서 고를 뿐, 필요한 것을 만들어 주지 않는다. 변이가 없으면 고를 것도 없다. 그동안 곰팡이는 셀 수 없이 많은 포자를 만들고, 돌연변이로 새 종류가 나온다. 이제 캐번디시를 죽이는 곰팡이도 퍼지고 있다. 한 밭에 여러 품종을 섞어 심고, 야생 바나나의 씨를 모아 병에 강한 품종을 길러야 한다. 조금 다른 맛은 우리가 내는 보험료이다. // Store bananas are all twins, because they are grown from cuttings and not from seeds. The same taste every time is convenient, but a disease that kills one plant can kill them all. That is what happened to Gros Michel in the 1950s. Wild plants all differ a little. When a disease strikes, the few that can resist it survive and spread their seeds. This is natural selection. But natural selection only chooses from variation that already exists. It does not create what is needed, and without variation there is nothing to choose. Meanwhile, the fungus makes countless spores, and mutation produces new types. A fungus that kills the Cavendish is now spreading. We should mix several varieties in the same field, and collect seeds of wild bananas to breed plants that resist disease. A slightly different taste is the price of our insurance.
@sbi3u-d
T1,3,4 한 부부의 첫아이가 다운 증후군(21번 염색체 3개)이에요. 표는 염색체를 조사한 결과예요. 비분리가 어느 부모의 감수 1분열과 2분열 가운데 어디에서 일어났는지 추리하고, 그렇게 말할 수 있는 근거를 설명하세요. // A couple's first child has Down syndrome, with three copies of chromosome 21. The table labels each copy by its DNA. Infer in which parent, and in which division of meiosis, nondisjunction occurred, and justify your answer.
~tab [사람~Person] | [21번 염색체의 종류~Types of chromosome 21] ; [아버지~Father] | a, b ; [어머니~Mother] | c, d ; [아이~Child] | a, c, d
+ 아이가 어머니에게서 둘을 받았다고 읽는다 // Reads that the child received two copies from the mother
+ 서로 다른 c와 d임을 지적한다 // Points out that they are different, c and d
+ 상동 염색체가 갈라지지 않은 1분열이라고 추리한다 // Infers meiosis I, in which homologous chromosomes failed to separate
+ 2분열이라면 cc나 dd여야 한다고 견준다 // Compares with meiosis II, which would give cc or dd
= 아이의 21번 염색체는 a, c, d이다. a는 아버지에게서 하나 온 정상이고, c와 d는 모두 어머니에게서 왔으므로 난자에 둘이 들어 있었다. c와 d는 어머니의 서로 다른 상동 염색체이다. 상동 염색체는 감수 1분열에서 갈라져야 하므로, 이것이 함께 남았다는 것은 1분열에서 비분리가 일어났다는 뜻이다. 만약 2분열에서 염색 분체가 갈라지지 않았다면 똑같은 것 두 개, 곧 c, c나 d, d를 받았을 것이다. 교차로 조각이 바뀔 수 있으므로 염색체의 가운데 가까운 표지를 여러 개 확인하면 더 확실하다. // The child has a, c and d. One copy, a, came normally from the father, while c and d both came from the mother, so the egg carried two copies. Chromosomes c and d are the mother's two different homologues. Homologous chromosomes should separate in meiosis I, so finding both together means that nondisjunction happened in meiosis I. If sister chromatids had failed to separate in meiosis II, the child would have received two identical copies, c and c or d and d. Crossing over can swap pieces, so checking several markers near the centromere would make this more certain.
C2,5 유전자를 고쳐 병을 없앤 배아를 만들 수 있게 되었어요. 부모가 모두 어떤 열성 유전병의 보인자일 때 아이가 병에 걸릴 확률을 설명하고, 배아의 유전자를 고치는 일에 대한 찬성과 반대의 근거를 하나씩 든 뒤 자신의 생각을 쓰세요. // It is becoming possible to edit embryos to remove a disease. Explain the chance that two carriers of a recessive disorder will have an affected child. Then give one argument for and one against editing embryos, and state your own position.
+ Aa × Aa에서 1/4을 설명한다 // Explains the 1/4 chance from Aa × Aa
+ 찬성의 근거를 알맞게 쓴다 // Gives a sound argument in favour
+ 반대의 근거를 알맞게 쓴다 // Gives a sound argument against
+ 까닭이 있는 자기 생각을 분명히 쓴다 // States a clear, reasoned position
= 보인자 부모는 저마다 Aa이고, 아이에게 A나 a를 절반의 확률로 준다. 병은 aa일 때만 생기므로 확률은 1/2 × 1/2 = 1/4이고, 이 확률은 아이마다 새로 적용된다. 찬성하는 사람은 평생의 고통을 막고 다음 세대에도 병이 이어지지 않는다고 말한다. 반대하는 사람은 엉뚱한 곳이 잘리면 그 실수까지 후손에게 물려지고, 아이의 동의를 얻을 수 없으며, 병이 아닌 키나 재능까지 고르게 될 수 있다고 걱정한다. 나는 지금은 반대한다. 배아를 고치지 않고 건강한 배아를 고르는 검사가 이미 있기 때문이다. 다만 안전이 확인되고 다른 방법이 없는 심한 병이라면 엄격한 규칙 아래 허용할 수 있다고 본다. // Each carrier parent is Aa and passes on A or a with equal chance. The disease appears only in aa, so the chance is 1/2 × 1/2 = 1/4, and it applies afresh to every child. Supporters say that editing could prevent a lifetime of suffering and stop the disease in later generations. Opponents worry that a cut in the wrong place would also be inherited, that the child cannot consent, and that parents might begin choosing height or talent. At present I am against it, because embryos can already be tested and healthy ones chosen without editing. If it were proven safe, I could accept it under strict rules for severe diseases with no alternative.
A2,3 혈액형 때문에 병원에서 아기가 바뀌었는지 확인해야 해요. 부부 1은 A형과 B형, 부부 2는 O형과 AB형이고, 아기 X는 O형, 아기 Y는 A형이에요. 저마다 누구의 아기인지 유전자형으로 밝히고, 혈액형만으로 모든 경우를 정할 수는 없는 까닭과 더 확실한 방법을 쓰세요. // A hospital must check whether two babies were switched. Couple 1 has types A and B. Couple 2 has types O and AB. Baby X is type O and baby Y is type A. Use genotypes to match the babies to their parents. Explain why blood type cannot settle every case, and name a more certain method.
+ 부부 2에게서는 O형이 나올 수 없다고 보인다 // Shows that couple 2 cannot have a type O child
+ 부부 1이 I^A i × I^B i라면 O형이 나온다고 보인다 // Shows that couple 1 can have type O if they are I^A i × I^B i
+ X는 부부 1, Y는 부부 2라고 정한다 // Assigns X to couple 1 and Y to couple 2
+ DNA 검사를 까닭과 함께 제안한다 // Suggests DNA testing with a reason
= 부부 2는 ii와 I^A I^B이다. 아이는 I^A i나 I^B i만 될 수 있어 A형이나 B형이고, O형은 나올 수 없다. 그러므로 O형인 아기 X는 부부 2의 아이가 아니다. 부부 1이 I^A i와 I^B i라면 아이는 AB형, A형, B형, O형이 모두 될 수 있으므로 X는 부부 1의 아이이고, 남은 Y가 부부 2의 아이이다. Y만 보면 부부 1의 아이일 수도 있어서, X가 있어야 답이 정해졌다. 이처럼 혈액형은 "아니다"는 밝혀도 "맞다"를 증명하지는 못한다. 같은 혈액형인 사람이 많기 때문이다. DNA의 여러 자리를 견주면 거의 확실하게 확인할 수 있다. // Couple 2 has genotypes ii and I^A I^B. Their children can only be I^A i or I^B i, type A or B, never type O, so baby X is not theirs. If couple 1 has genotypes I^A i and I^B i, their children could be AB, A, B or O, so X belongs to couple 1, and Y, the remaining baby, belongs to couple 2. Looking at Y alone would not settle it, because couple 1 could also have a type A child. Blood type can rule a parent out, but it cannot prove parentage, since many people share the same type. Comparing many sites in the DNA would confirm the match almost with certainty.
@sbi3u-e
T2,3,4 세 사람이 같은 자전거를 탈 때의 자료예요. 심장이 1분에 보내는 피의 양을 구하고, 훈련한 사람의 심장이 어떻게 다른지, 그리고 환자의 문제가 무엇인지 판단하세요. // Three people rode the same exercise bike. Find how much blood each heart pumps per minute. Then judge how the trained person's heart differs and what the patient's problem is.
~tab [사람~Person] | [심박수 (회/분)~Heart rate (beats/min)] | [1회 박출량 (mL)~Stroke volume (mL)] | [피의 산소 (%)~Blood oxygen (%)] ; [훈련한 사람~Trained] | 120 | 125 | 97 ; [보통 사람~Untrained] | 160 | 94 | 97 ; [환자~Patient] | 175 | 45 | 96
+ 15.0, 약 15.0, 약 7.9 L/분을 구한다 // Finds 15.0, about 15.0 and about 7.9 L/min
+ 훈련한 심장은 적게 뛰고 한 번에 많이 보낸다고 말한다 // States that the trained heart beats less often but pumps more each time
+ 환자는 폐가 아니라 심장의 문제라고 판단한다 // Judges that the patient's problem is the heart, not the lungs
+ 피의 산소 96%를 근거로 쓴다 // Uses the 96% oxygen as evidence
= 1분에 보내는 피는 심박수에 1회 박출량을 곱한다. 훈련한 사람은 120 × 0.125 = 15.0 L, 보통 사람은 160 × 0.094 = 15.0 L, 환자는 175 × 0.045 = 7.9 L이다. 앞의 두 사람은 같은 일을 하니 필요한 피의 양도 같다. 하지만 훈련한 심장은 근육이 튼튼해 한 번에 많이 보내므로 40번이나 덜 뛰고도 같은 양을 보낸다. 더 힘든 운동을 할 여유도 남는다. 환자는 피의 산소가 96%로 거의 정상이니 폐는 제 일을 한다. 심장이 빨리 뛰어도 한 번에 45 mL만 보내므로, 심장 근육이나 판막의 문제일 가능성이 크다. // Output per minute is heart rate times stroke volume. The trained person pumps 120 × 0.125 = 15.0 L, the untrained person 160 × 0.094 = 15.0 L and the patient 175 × 0.045 = 7.9 L. The first two do the same work, so they need the same flow. But the trained heart has stronger muscle and pumps more with each beat, so it delivers the same amount with 40 fewer beats a minute and has more in reserve. The patient's blood oxygen is almost normal at 96%, so the lungs are working. The heart beats fast but moves only 45 mL each time, so the problem is probably in the heart muscle or a valve.
C1,5 "소장은 왜 그렇게 길고 주름이 많아요?"라고 묻는 어린이에게, 접은 수건의 비유를 써서 소화와 흡수를 설명하는 글을 쓰세요. 탄수화물, 단백질, 지방이 저마다 무엇으로 잘리고 어디로 흡수되는지도 정확히 담으세요. // A child asks, "Why is the small intestine so long and wrinkled?" Write an explanation of digestion and absorption that uses the comparison of a folded towel. Include, correctly, what carbohydrates, proteins and fats are broken into and where each is absorbed.
+ 주름이 넓이를 키운다고 비유로 설명한다 // Uses the comparison to explain that folds add surface area
+ 세 영양소가 잘린 결과를 바르게 쓴다 // Correctly states what the three nutrients become
+ 포도당과 아미노산은 모세 혈관으로 간다고 말한다 // States that glucose and amino acids enter blood capillaries
+ 지방은 암죽관(림프)으로 간다고 말한다 // States that fats enter the lacteals of the lymph system
= 작은 상자에 커다란 수건을 넣으려면 접어야 하지? 소장도 똑같아. 배 속에 6 m가 넘는 관을 접어 넣고, 안쪽에는 주름과 융털이라는 작은 털까지 있어서 방 한 칸만큼 넓은 면이 생겨. 넓을수록 음식이 닿는 곳이 많아 더 빨리 흡수돼. 하지만 먼저 잘게 잘라야 해. 밥의 탄수화물은 포도당으로, 고기의 단백질은 아미노산으로, 버터의 지방은 지방산과 글리세롤 같은 조각이 되지. 포도당과 아미노산은 융털 속의 가는 핏줄로 들어가 간으로 가. 지방은 물과 섞이기 어려워 융털 가운데의 암죽관이라는 다른 길로 들어갔다가 나중에 피와 만난단다. // To fit a big towel in a small box, you have to fold it, right? The small intestine is the same. More than 6 m of tube is folded into your belly, and inside there are wrinkles and tiny finger-like villi. Together they make a surface as large as the floor of a room. The larger the surface, the more places food can touch and the faster it is absorbed. But first it has to be cut up. The carbohydrates in rice become glucose, the protein in meat becomes amino acids, and the fat in butter becomes fatty acids and glycerol. Glucose and amino acids enter tiny blood vessels in the villi and go to the liver. Fat does not mix well with water, so it takes another path, the lacteal in the middle of each villus, and joins the blood later.
A3,4 한 회사의 직원 200명 가운데 70명이 고혈압이에요. 회사는 해마다 1만 달러를 써서 건강 사업을 하려고 해요. 동맥 경화가 심장 마비로 이어지는 길을 설명하고, 짠 음식 줄이기, 걷기 모임, 혈압 재기 가운데 돈을 어떻게 나눌지 까닭과 함께 제안하세요. // At a company, 70 of 200 workers have high blood pressure. It will spend $10 000 a year on health. Explain how narrowed arteries can lead to a heart attack. Then propose, with reasons, how to divide the money among lower-salt meals, a walking group and blood pressure checks.
+ 플라크가 쌓여 관상 동맥이 좁아진다고 설명한다 // Explains that plaque narrows the coronary arteries
+ 막히면 심장 근육이 산소를 못 받아 죽는다고 말한다 // States that a blockage starves heart muscle of oxygen
+ 세 사업에 돈을 나누고 합이 1만 달러이다 // Divides the money so that it totals $10 000
+ 저마다의 효과나 한계를 까닭으로 쓴다 // Gives an effect or limit as the reason for each share
= 혈압이 높으면 동맥의 안쪽 벽이 상하고, 그 자리에 콜레스테롤이 쌓여 플라크가 된다. 심장 근육에 피를 보내는 관상 동맥이 이렇게 좁아졌다가 플라크가 터져 핏덩이가 막으면, 그 뒤의 근육은 산소를 받지 못해 몇 분 안에 죽기 시작한다. 이것이 심장 마비이다. 직원의 35%가 고혈압이니, 혈압계와 석 달마다의 검사에 3000달러를 쓰겠다. 증상이 없어 모르는 사람이 많기 때문이다. 5000달러는 구내식당의 소금을 줄이는 데 쓴다. 200명이 날마다 먹으니 가장 많은 사람에게 닿는다. 남은 2000달러는 걷기 모임에 쓴다. 싸고 심장을 튼튼하게 하지만, 스스로 나오는 사람만 돕는다는 한계가 있다. // High pressure damages the inner wall of arteries, and cholesterol collects there to form plaque. If a coronary artery, which feeds the heart muscle, is narrowed in this way and the plaque bursts, a clot can block it. The muscle beyond gets no oxygen and starts to die within minutes. This is a heart attack. Since 35% of the workers have high blood pressure, I would spend $3000 on monitors and checks every three months, because many people have no symptoms and do not know. I would spend $5000 on lowering salt in the cafeteria, since 200 people eat there daily and it reaches the most people. The last $2000 would go to the walking group. It is cheap and strengthens the heart, but it only helps those who choose to come.
@sbi3u-f
T1,3 같은 식물의 잎 넷을 한 시간씩 다른 조건에 두고 잃은 물을 쟀어요. 큐티클과 기공 가운데 어디로 물이 더 많이 나가는지 자료로 밝히고, D의 결과로 기공을 여닫는 까닭을 설명하세요. // Four similar leaves were kept for one hour under different conditions and their water loss was measured. Use the data to show whether more water leaves through the cuticle or the stomata, and use leaf D to explain why plants open and close their stomata.
~tab [잎~Leaf] | [처리~Treatment] | [잃은 물 (mg)~Water lost (mg)] ; A | [그대로, 밝음~untreated, light] | 240 ; B | [아랫면에 바셀린, 밝음~petroleum jelly on lower side, light] | 35 ; C | [윗면에 바셀린, 밝음~petroleum jelly on upper side, light] | 210 ; D | [그대로, 어두움~untreated, dark] | 40
+ 아랫면으로 약 205 mg이 나간다고 구한다 // Finds that about 205 mg leaves through the lower side
+ 기공이 아랫면에 많다고 잇는다 // Links this to most stomata being on the lower side
+ 어두우면 기공이 닫혀 물이 덜 나간다고 설명한다 // Explains that stomata close in the dark, so less water is lost
+ 빛이 있을 때만 CO₂가 필요하다고 잇는다 // Links this to CO₂ being needed only in the light
= 아랫면을 막으면 240 mg에서 35 mg으로 205 mg이 줄고, 윗면을 막으면 30 mg만 준다. 잃는 물의 약 85%가 아랫면으로 나간다는 뜻이고, 이 식물의 기공이 주로 아랫면에 있는 것과 맞는다. 막힌 B에서도 조금 나간 물은 윗면의 큐티클과 적은 기공으로 빠져나간 것이다. 어두운 곳의 D는 바셀린을 바르지 않았는데도 40 mg뿐이다. 빛이 없으면 광합성을 하지 않아 CO₂가 필요 없으므로 공변세포가 물렁해져 기공이 닫혔기 때문이다. 이렇게 하면 이득이 없을 때 물을 아낄 수 있다. // Sealing the lower side cut the loss from 240 mg to 35 mg, a drop of 205 mg, while sealing the upper side cut it by only 30 mg. About 85% of the water leaves through the lower side, which fits stomata being mainly there. The little water that leaf B still lost came through the cuticle and the few stomata on top. Leaf D had no petroleum jelly, yet it lost only 40 mg. Without light there is no photosynthesis, so CO₂ is not needed. The guard cells went limp and the stomata closed. In this way the plant saves water when there is nothing to gain by losing it.
C4,5 산불로 모두 탄 소나무 숲이 60년에 걸쳐 어떻게 되살아나는지 공원 안내판에 쓸 글을 쓰세요. 천이의 차례, 먼저 오는 식물의 특징, 뜨거워야 씨를 내놓는 솔방울의 적응을 담고, 이것이 1차 천이가 아닌 까닭도 쓰세요. // Write a park sign that explains how a burned pine forest recovers over 60 years. Include the order of succession, features of the first plants to arrive and the adaptation of cones that release seeds only when heated. Also explain why this is not primary succession.
+ 풀, 떨기나무, 나무로 이어지는 차례를 쓴다 // Gives the order from grasses to shrubs to trees
+ 먼저 오는 식물이 햇빛을 좋아하고 씨가 멀리 퍼진다고 말한다 // States that pioneers like sun and spread seeds widely
+ 열에 열리는 솔방울이 빈 땅과 햇빛을 얻는 적응이라고 설명한다 // Explains that heat-opened cones let seedlings use open, sunny ground
+ 흙이 남아 있어 2차 천이라고 말한다 // States that it is secondary succession because soil remains
= 이곳은 불에 탔지만 죽은 땅이 아닙니다. 첫해에는 분홍바늘꽃 같은 풀이 옵니다. 씨가 가벼워 바람을 타고 멀리 오고, 그늘 없는 햇빛에서 빨리 자랍니다. 몇 해 뒤에는 산딸기 같은 떨기나무와 사시나무가 그늘을 만듭니다. 방크스소나무의 솔방울은 송진으로 닫혀 있다가 불의 열기에 열립니다. 그래서 어린 소나무는 경쟁자가 사라지고 햇빛이 가득하며 재의 양분이 있는 땅에서 자랍니다. 60년이 지나면 소나무가 다시 숲을 이룹니다. 이것은 2차 천이입니다. 맨 바위에서 흙부터 만들어야 하는 1차 천이와 달리, 흙과 그 속의 씨와 뿌리가 남아 있어 훨씬 빨리 되살아납니다. // This place burned, but it is not dead. In the first year, plants such as fireweed arrive. Their light seeds travel far on the wind, and they grow quickly in full sun. A few years later, shrubs such as raspberries, and then aspens, begin to make shade. The cones of the jack pine are sealed with resin until the heat of a fire opens them. Their seedlings then start on open, sunny ground, fed by the ash. After 60 years, pines form a forest once more. This is secondary succession. In primary succession, life starts on bare rock and must first build soil. Here the soil, with its seeds and roots, survived, so recovery is much faster.
A2,3,4 가뭄이 잦아진 농장에서 옥수수(외떡잎)와 콩(쌍떡잎)을 함께 길러요. 뿌리와 잎의 구조를 견주어 어느 쪽이 표면에 조금 오는 비를, 어느 쪽이 깊은 물을 더 잘 쓰는지 판단하세요. 잡초만 없애려고 쌍떡잎식물만 죽이는 약을 쓰자는 의견에 답하고, 물을 아끼는 방법도 하나 제안하세요. // A farm with more frequent droughts grows corn, a monocot, and beans, a dicot. Compare their roots and leaves to judge which makes better use of light rain near the surface and which reaches deep water. Respond to the idea of using a weed killer that kills only dicots, and suggest one way to save water.
+ 옥수수의 수염뿌리는 겉의 물을 넓게 쓴다고 말한다 // States that fibrous corn roots use surface water widely
+ 콩의 원뿌리는 깊은 물에 닿는다고 말한다 // States that the bean's taproot reaches deeper water
+ 이 약은 콩도 죽인다고 지적한다 // Points out that the weed killer would also kill the beans
+ 기공과 증산을 이용한 알맞은 절수 방법을 쓴다 // Suggests a water-saving method linked to stomata or transpiration
= 옥수수는 외떡잎식물이라 가는 수염뿌리가 얕고 넓게 퍼져, 조금 오는 비를 겉흙에서 빨리 받아들인다. 콩은 쌍떡잎식물이라 굵은 원뿌리가 아래로 뻗어 깊은 곳의 물에 닿으므로 긴 가뭄에 더 유리하다. 둘을 함께 심으면 서로 다른 깊이의 물을 나누어 쓴다. 쌍떡잎만 죽이는 약은 잡초뿐 아니라 콩도 죽이므로 이 밭에서는 쓸 수 없다. 대신 줄 사이를 짚으로 덮어 잡초를 막겠다. 짚은 흙의 증발도 줄인다. 물은 새벽에 뿌리 가까이 천천히 주면 좋다. 서늘해서 증산과 증발이 적고, 낮에 기공이 열려 광합성을 할 물이 뿌리에 남는다. // Corn is a monocot with thin, fibrous roots that spread widely near the surface, so it quickly takes up light rain. The bean is a dicot whose thicker taproot grows downward to deeper water, which helps in a long drought. Planted together, they share water from different depths. A weed killer that kills only dicots would kill the beans as well as the weeds, so it cannot be used here. Instead I would cover the ground between the rows with straw, which blocks weeds and also cuts evaporation. Water should be given slowly near the roots at dawn. It is cool then, so less is lost, and enough remains in the soil for the stomata to stay open for photosynthesis during the day.
`);
