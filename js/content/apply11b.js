/* Grade 11 생물 (SBI3U) 응용 카드. 형식은 js/apply.js 맨 위에 */
(window.APL = window.APL || []).push(String.raw`
@sbi3u-b
# 시장에서 산 생선, 이름표가 맞을까 // Is the fish at the market what the label says?
k 1
~tab [비교한 DNA 650염기~650 DNA bases compared] | [다른 곳~Differences] ; [시료와 참돔~Sample and red snapper] | 98 ; [시료와 틸라피아~Sample and tilapia] | 2 ; [시료와 대구~Sample and cod] | 124
S 가게에서 비싼 참돔이라고 적힌 살코기를 샀는데 맛이 이상해요. 껍질도 머리도 없어 눈으로는 알 수 없어요. 실험실에서 모든 동물이 가진 한 유전자의 650염기를 읽어 세 물고기와 견주었어요. 같은 종끼리는 보통 2퍼센트보다 적게 달라요. // Fish sold as expensive red snapper tastes odd. With no skin or head, you cannot tell by looking. A lab reads 650 bases of a gene that all animals have and compares it with three species. Members of one species usually differ by less than 2 percent.
? 세 물고기와 다른 비율을 저마다 구하고, 이 생선의 종을 판단해 보세요. // Find the percent difference from each fish, and identify the species.
- 다른 염기의 수를 전체 염기로 나눈다 // Divide the number of differences by the total bases
- 2퍼센트라는 기준과 견준다 // Compare with the 2 percent guideline
> 참돔: 98 ÷ 650 × 100 ≈ 15.1% || snapper: 98 ÷ 650 × 100 ≈ 15.1% :: 비율로 바꾸면 기준과 바로 견줄 수 있어요. // A percent can be compared directly with the guideline.
> 틸라피아: 2 ÷ 650 × 100 ≈ 0.3% || tilapia: 2 ÷ 650 × 100 ≈ 0.3% :: 2퍼센트보다 훨씬 작아요. // This is far below 2 percent.
> 대구: 124 ÷ 650 × 100 ≈ 19.1% || cod: 124 ÷ 650 × 100 ≈ 19.1% :: 가장 많이 달라요. // This is the largest difference.
> 0.3% < 2% → 틸라피아 || 0.3% < 2% → tilapia :: 이름표가 틀렸어요. 값싼 생선을 비싼 이름으로 판 거예요. // The label is wrong. A cheaper fish was sold under an expensive name.
^ 다른 두 종은 15퍼센트를 넘어 기준보다 훨씬 크니, 결론이 흔들릴 여지가 거의 없어요. // The other two are over 15 percent, far above the guideline, so there is little doubt.
? 참돔이 틸라피아보다 대구와 더 가까운 친척인지는 이 표로 알 수 있을까요? // Can this table tell us whether snapper is more closely related to tilapia than to cod?
> 시료 ≈ 틸라피아 → 참돔과 틸라피아 약 15% || sample ≈ tilapia → snapper and tilapia ≈ 15% :: 시료가 틸라피아이니 첫 줄은 참돔과 틸라피아의 차이나 마찬가지예요. // The sample is tilapia, so the first row is really snapper against tilapia.
> 참돔과 대구의 값은 없음 → 알 수 없음 || no snapper-cod value → cannot tell :: 견주려면 두 종을 직접 비교한 자료가 있어야 해요. // We would need a direct comparison of those two.
? 가게 주인은 “빨간색이고 살이 희니 참돔이 맞다”고 해요. 분류할 때 생김새만 보면 왜 위험한지, 학명이 왜 도움이 되는지 설명해 보세요. // The shop owner says, “It is red with white flesh, so it is snapper.” Explain why looks alone are risky in classification, and why scientific names help.
> 비슷한 환경 → 가까운 친척이 아니어도 닮음 || similar environments → unrelated species can look alike :: 생김새는 따로따로 비슷해질 수 있지만, DNA에는 함께 지낸 역사가 남아요. // Looks can become similar separately, but DNA keeps a record of shared history.
> 참돔: 지역마다 여러 종을 가리킴 || “snapper”: used for many species in different places :: 학명은 온 세계에서 한 종에 하나뿐이라, 이름표에 적으면 속이기 어려워요. // A scientific name belongs to just one species worldwide, so putting it on labels makes cheating harder.
! 다른 염기가 98개이니 98퍼센트 다르다고 하기 → 전체 650개로 나누어야 15퍼센트예요 // 98 differences means 98 percent different → Divide by the 650 bases to get 15 percent
* 생김새는 속여도 DNA는 속이기 어려워요. // Looks can fool you, but DNA rarely does.
---
: 비싼 생선을 샀는데 이름표가 거짓말이라면 어떻게 알아낼까요? 살코기에는 얼굴도 무늬도 없는데 말이에요. // Suppose you buy expensive fish and the label lies. How could you tell, when a fillet has no face and no pattern?
: 생물학자는 DNA를 읽어요. 모든 동물이 가진 유전자 하나를 골라 글자를 비교하는 거예요. 가게 물건의 바코드를 찍는 것과 비슷하죠. // Biologists read its DNA. They pick one gene that every animal has and compare the letters, much like scanning a barcode.
? 다른 글자가 2개일 때와 98개일 때, 어느 쪽이 같은 종일까요? // Two different letters, or 98. Which means the same species?
$ 2 ÷ 650 ≈ 0.3% :: 650 글자 가운데 둘만 다르면 0.3 퍼센트예요. 같은 종 안에서도 이쯤은 달라요. 사람끼리도 조금씩 다르듯이요. // Two out of 650 is 0.3 percent. Members of one species can differ that much, just as people do.
$ 98 ÷ 650 ≈ 15% :: 이름표에 적힌 참돔과는 15 퍼센트나 달라요. 그러니 이 생선은 참돔이 아니라 틸라피아예요. // From the snapper on the label, it differs by 15 percent. So this fish is not snapper. It is tilapia.
: 생김새로만 나누면 자주 속아요. 돌고래와 상어도 닮았지만 하나는 포유류이고 하나는 물고기예요. 비슷한 곳에 살면 비슷해질 수 있거든요. // Looks often mislead us. Dolphins and sharks look alike, but one is a mammal and the other a fish. Living in similar places can make them similar.
: 정리할게요. 지금의 분류는 겉모습보다 DNA에 남은 역사를 더 믿어요. // To sum up, modern classification trusts the history written in DNA more than appearances.
# 항생제를 남겨도 될까 // Is it OK to stop the antibiotic early?
k 2
~gr [약을 먹은 날~days of treatment] ; [남은 세균 (백만)~bacteria left (millions)] ; 0,1000 1,500 2,250 3,125 4,62.5 5,31.25
S 목이 아파 병원에 갔더니 세균 감염이라며 항생제 10일 치를 받았어요. 이 약은 세균의 세포벽을 못 만들게 해요. 하루에 세균이 절반씩 줄어요. 3일이 지나자 다 나은 것 같아 약을 그만 먹으려고 해요. // A sore throat turns out to be a bacterial infection, and the doctor gives 10 days of an antibiotic that stops bacteria from building cell walls. The number of bacteria halves each day. After 3 days you feel fine and want to stop.
? 3일 뒤와 10일 뒤에 남은 세균의 수를 구하고, 약을 그만 먹으면 왜 위험한지 설명해 보세요. // Find the number of bacteria left after 3 days and after 10 days, and explain why stopping is risky.
- 하루마다 절반을 곱한다 // Multiply by one half for each day
- 남은 세균이 어떤 세균일지 생각한다 // Think about which bacteria are the ones left
> 3일: 1000 × (1/2)³ = 125 백만 || day 3: 1000 × (1/2)³ = 125 million :: 많이 줄어 몸은 편해졌지만 1억 마리가 넘게 남아 있어요. // You feel better, but over 100 million are still there.
> 10일: 1000 × (1/2)¹⁰ ≈ 1 백만 || day 10: 1000 × (1/2)¹⁰ ≈ 1 million :: 1000분의 1로 줄어, 나머지는 면역계가 없앨 수 있어요. // That is a thousandth of the start, few enough for the immune system to finish off.
> 일찍 그만둠 → 잘 견딘 세균이 남아 번식 || stop early → the toughest survive and multiply :: 처음에 죽는 것은 약에 약한 세균이에요. 남은 것은 조금 더 잘 견디는 것들일 수 있어요. // The weakest die first, so those left may be the ones that resist the drug a little better.
^ (1/2)¹⁰ = 1/1024이니 1000 ÷ 1024 ≈ 1로 맞아요. // (1/2)¹⁰ = 1/1024, so 1000 ÷ 1024 ≈ 1, which checks.
? 이 약은 세균은 죽이지만 우리 몸의 세포는 거의 해치지 않아요. 까닭은 무엇일까요? // This drug kills bacteria but hardly harms our own cells. Why?
> 세균: 펩티도글리칸 세포벽 있음 || bacteria: cell wall of peptidoglycan :: 벽이 약해지면 물이 들어와 세균이 터져요. // With a weak wall, water rushes in and the cell bursts.
> 사람 세포: 세포벽 없음 || human cells: no cell wall :: 약이 노리는 과녁이 우리 세포에는 아예 없어요. // Our cells simply do not have the target.
? 같은 약이 곰팡이 때문에 생긴 무좀과 바이러스 때문에 생긴 독감에는 왜 듣지 않을까요? // Why does this drug not work on athlete's foot, caused by a fungus, or on influenza, caused by a virus?
> 곰팡이: 진핵생물, 세포벽은 키틴 || fungus: a eukaryote with a chitin wall :: 벽은 있지만 재료가 달라 약이 붙지 못해요. // It has a wall, but of a different material that the drug cannot attack.
> 바이러스: 세포가 아님 || virus: not a cell :: 세포벽도 리보솜도 없이 우리 세포 안에서 늘어나니 겨눌 곳이 없어요. // It has no wall or ribosomes and copies itself inside our cells, so there is nothing to aim at.
! 나은 것 같으면 세균이 다 죽었다고 하기 → 3일 뒤에도 8분의 1이 남아 있어요. 의사나 약사가 말한 기간을 지켜요 // Feeling better means the bacteria are gone → One eighth are still there after 3 days. Follow the length your doctor or pharmacist gave
* 항생제는 세균에게만 있는 부분을 겨눠요. // Antibiotics aim at parts that only bacteria have.
---
: 3일 만에 목이 다 나았어요. 약이 일곱 날 치나 남았는데 그만 먹어도 될까요? 숫자로 확인해 볼게요. // Your throat feels fine after 3 days, with seven days of pills left. Can you stop? Let's check with numbers.
$ 1000 → 500 → 250 → 125 :: 10억 마리가 날마다 절반으로 줄어요. 3일 뒤에는 8분의 1이에요. 확 줄어서 몸은 편하지만, 아직 1억 마리가 넘어요. // A billion bacteria halve each day. After 3 days one eighth remain. You feel better, yet there are still over a hundred million.
? 남은 세균은 처음 세균과 똑같을까요? // Are the ones left the same as the ones at the start?
: 꼭 그렇지는 않아요. 약에 약한 것이 먼저 죽으니까, 남은 무리에는 좀 더 잘 버티는 것이 많을 수 있어요. 그때 그만두면 그들이 늘어나죠. // Not always. The weak die first, so the remaining group may be tougher. Stop now, and those are the ones that multiply.
$ 세균: 세포벽 O   사람: 세포벽 X || bacteria: cell wall   humans: no cell wall :: 그런데 어떻게 약이 세균만 골라 죽일까요? 세균에게는 세포벽이 있고 우리에게는 없어요. 약은 그 벽을 못 짓게 해요. // How does the drug pick out bacteria? They have cell walls and we do not. The drug stops them from building the wall.
: 그래서 독감에는 소용이 없어요. 바이러스는 벽은커녕 세포도 아니거든요. 과녁이 없는데 화살을 쏘는 셈이에요. // That is why it is useless against the flu. A virus is not even a cell, let alone one with a wall. It is like shooting at a target that is not there.
: 정리할게요. 항생제는 원핵세포와 우리 세포의 차이를 이용해요. 그리고 기간은 내 느낌이 아니라 처방대로 지켜요. // To sum up, antibiotics use the differences between bacterial cells and ours. And follow the prescription, not your feeling.
# 홍역은 왜 그렇게 빨리 퍼질까 // Why does measles spread so fast?
k 3
~bars [면역이 없을 때 한 명이 옮기는 수~People infected by one case, no immunity] ; [독감~Influenza]=1.5 ; [홍역~Measles]=15
S 한 학교에 홍역에 걸린 학생이 한 명 생겼어요. 면역이 있는 사람이 하나도 없으면 홍역 환자 한 명은 평균 15명에게 옮겨요. 백신을 맞으면 거의 옮지 않아요. // One student at a school has measles. If nobody were immune, one case would infect 15 others on average. Vaccinated people almost never catch it.
? 아무도 면역이 없다면 세 번 옮겨 간 뒤에는 새 환자가 몇 명일까요? 퍼지지 않게 하려면 몇 퍼센트가 면역이 있어야 할까요? // If nobody is immune, how many new cases are there after three rounds of spread? What percent must be immune to stop the spread?
- 옮길 때마다 15를 곱한다 // Multiply by 15 at each round
- 한 명이 옮기는 수가 1보다 작아야 줄어든다 // The outbreak shrinks if each case infects fewer than 1
> 15 × 15 × 15 = 3375명 || 15 × 15 × 15 = 3375 cases :: 바이러스는 스스로 늘어나지 못하지만 감염된 세포마다 수많은 바이러스를 만들어 내보내요. // A virus cannot multiply on its own, but each infected cell makes and releases huge numbers of them.
> 15 × (면역 없는 비율) < 1 || 15 × (share not immune) < 1 :: 만나는 사람 가운데 면역이 있는 사람에게는 옮지 않으니까요. // People who are immune do not catch it.
> 면역 없는 비율 < 1/15 ≈ 6.7% → 면역 93% 넘게 || not immune < 1/15 ≈ 6.7% → over 93% immune :: 그래서 보건 당국은 95퍼센트를 목표로 삼아요. // That is why health agencies aim for 95 percent.
^ 95퍼센트가 면역이면 15 × 0.05 = 0.75명이에요. 1보다 작으니 유행이 사그라져요. // With 95 percent immune, 15 × 0.05 = 0.75. Below 1, so the outbreak dies out.
? 독감은 한 명이 1.5명에게 옮겨요. 퍼지지 않으려면 몇 퍼센트가 면역이 있어야 할까요? // One flu case infects 1.5 people. What percent must be immune to stop it?
> 1 ÷ 1.5 ≈ 67% → 면역 없는 비율의 한계 || 1 ÷ 1.5 ≈ 67% → limit for not immune :: 같은 방법으로 1보다 작게 만들어요. // Use the same idea, keeping it below 1.
> 100 − 67 = 33% :: 덜 옮기는 바이러스일수록 필요한 비율이 작아요. // The less contagious the virus, the smaller the share needed.
? 그런데도 독감 백신은 해마다 새로 맞고 홍역 백신은 두 번이면 되는 까닭을, 바이러스의 겉 단백질로 설명해 보세요. 갓난아기처럼 백신을 못 맞는 사람은 어떻게 지킬 수 있을까요? // Yet flu shots are needed every year, while two measles shots are enough. Explain this using the proteins on the virus's surface. How can people who cannot be vaccinated, such as newborns, be protected?
> 독감: 겉 단백질이 자꾸 바뀜 || flu: surface proteins keep changing :: 면역계는 겉모습을 기억하는데, 모양이 바뀌면 알아보지 못해요. // The immune system remembers the surface. When it changes, the memory no longer matches.
> 홍역: 겉 단백질이 거의 안 바뀜 || measles: surface proteins hardly change :: 그래서 한번 생긴 기억이 오래 쓸모 있어요. // So one good memory lasts for decades.
> 둘레 사람이 면역 → 바이러스가 닿지 못함 || people around are immune → the virus cannot reach them :: 이것을 집단 면역이라고 해요. // This is called herd immunity.
! 바이러스가 몸속에서 스스로 분열한다고 하기 → 바이러스는 세포가 아니어서, 숙주 세포를 시켜 만들게 해요 // Viruses divide by themselves in the body → They are not cells. They make host cells build copies of them
* 한 명이 옮기는 수를 1보다 작게 만들면 유행이 끝나요. // An outbreak ends when each case infects fewer than one person.
---
: 학교에 홍역 환자가 한 명 생겼어요. 겨우 한 명인데 왜 보건 당국이 서둘러 움직일까요? // One student has measles. Only one. So why do health officials rush into action?
$ 1 → 15 → 225 → 3375 :: 면역이 없다면 한 명이 열 다섯 명에게 옮겨요. 세 번만 옮겨 가도 3375 명이에요. 온 학교를 채우고도 남죠. // With no immunity, one person infects fifteen. After just three rounds, that is 3375 people, more than a whole school.
: 바이러스는 혼자서는 아무것도 못 해요. 세포에 들어가 자기를 만들라고 시켜요. 공장을 빼앗아 자기 물건만 찍어 내는 거예요. // A virus can do nothing alone. It enters a cell and orders it to make copies, like taking over a factory.
? 그럼 모든 사람이 백신을 맞아야만 유행이 멈출까요? // Must every single person be vaccinated to stop it?
$ 15 × 0.05 = 0.75 < 1 :: 다행히 아니에요. 95 퍼센트가 면역이면 한 명이 옮기는 수가 0.75 명이 돼요. 1 보다 작으면 불씨가 꺼져요. // Luckily, no. If 95 percent are immune, each case infects only 0.75 people. Below one, the fire goes out.
: 그 덕분에 백신을 맞을 수 없는 갓난아기도 지켜져요. 둘레 사람들이 방패가 되는 거예요. // That protects even newborns who cannot be vaccinated. The people around them become a shield.
: 정리할게요. 유행을 멈추는 비밀은 한 명이 옮기는 수를 1 보다 작게 만드는 거예요. // To sum up, the secret to stopping an outbreak is to bring the number each case infects below one.
@sbi3u-c
# 털 짧은 토끼가 늘어나는 까닭 // Why are short-haired hares taking over?
k 1,3
~tab # | [겨울에 살아남은 비율~Winter survival] | [처음 수~Number at start] ; [털이 짧음~Short hair] | 60% | 200 ; [털이 김~Long hair] | 40% | 800
S 겨울이 점점 따뜻해지는 섬에 토끼 1000마리가 살아요. 털 길이는 유전돼요. 요즘은 털이 긴 토끼가 더위에 지쳐 여우에게 더 잘 잡혀요. // An island where winters are warming has 1000 hares. Hair length is inherited. Long-haired hares now overheat and are caught by foxes more often.
? 겨울이 지난 뒤 살아남은 토끼 가운데 털이 짧은 것의 비율은 몇 퍼센트일까요? 처음과 견주어 보세요. // After winter, what percent of the surviving hares have short hair? Compare this with the start.
- 종류마다 살아남은 수를 구한다 // Find the survivors of each type
- 살아남은 전체 가운데 비율을 구한다 // Find the share of all survivors
> 짧은 털: 200 × 0.60 = 120 || short: 200 × 0.60 = 120 :: 처음 수에 살아남은 비율을 곱해요. // Multiply the starting number by the survival rate.
> 긴 털: 800 × 0.40 = 320 || long: 800 × 0.40 = 320 :: 아직은 긴 털이 더 많아요. // Long hair is still more common for now.
> 120 ÷ (120 + 320) ≈ 27% :: 처음에는 200 ÷ 1000 = 20퍼센트였어요. 한 겨울 만에 7퍼센트포인트 늘었어요. // At the start it was 200 ÷ 1000 = 20 percent. It rose 7 percentage points in one winter.
^ 짧은 털의 생존율이 더 높으니 비율이 늘어야 해요. 20에서 27퍼센트로 늘어 맞아요. // Short hair survives better, so its share must rise. It went from 20 to 27 percent.
? 봄에 새끼가 태어나 비율은 그대로이고 다시 1000마리가 됐어요. 다음 겨울이 지나면 짧은 털은 몇 퍼센트가 될까요? // In spring, births bring the total back to 1000 with the same share. What percent have short hair after the next winter?
> 270 × 0.60 = 162,   730 × 0.40 = 292 :: 27퍼센트이니 270마리에서 시작해요. // Start with 27 percent, or 270 hares.
> 162 ÷ 454 ≈ 36% :: 해마다 조금씩 쌓여 집단이 바뀌어요. // Small changes add up year after year.
? 누군가 “토끼가 더워서 털을 짧게 바꿨다”고 해요. 무엇이 틀렸을까요? 섬에 짧은 털 토끼가 한 마리도 없었다면 어떻게 됐을까요? // Someone says, “The hares shortened their hair because they were hot.” What is wrong? What if there had been no short-haired hares at all?
> 토끼 하나하나는 그대로, 집단의 비율이 바뀜 || each hare stays the same, the population changes :: 필요하다고 몸이 바뀌지 않아요. 이미 있던 차이가 골라졌을 뿐이에요. // Bodies do not change because of need. Existing differences were selected.
> 변이가 없음 → 고를 것이 없음 → 줄어들 수 있음 || no variation → nothing to select → numbers may fall :: 돌연변이는 필요에 맞춰 생기지 않고 우연히 일어나요. // Mutations happen by chance, not on demand.
! 개체가 살아 있는 동안 진화한다고 하기 → 진화는 세대를 거치며 집단의 유전 구성이 바뀌는 일이에요 // Individuals evolve during their lives → Evolution is a change in a population's genes over generations
* 자연은 새로 만들지 않고, 이미 있는 차이 가운데서 골라요. // Nature does not make to order. It selects from differences already there.
---
: 겨울이 따뜻해진 섬에서 털 짧은 토끼가 해마다 늘고 있어요. 토끼들이 더워서 털을 깎기라도 한 걸까요? // On an island with warming winters, short haired hares increase every year. Did the hares give themselves haircuts?
$ 200 × 0.60 = 120   800 × 0.40 = 320 :: 숫자를 따라가 볼게요. 짧은 털은 200 마리 가운데 120 마리, 긴 털은 800 마리 가운데 320 마리가 겨울을 넘겼어요. // Follow the numbers. Of 200 short haired hares, 120 lived. Of 800 long haired ones, 320 did.
$ 120 ÷ 440 ≈ 27% :: 살아남은 무리에서 짧은 털은 27 퍼센트예요. 처음에는 20 퍼센트였죠. // Among the survivors, short hair is 27 percent. It began at 20.
? 이때 털 길이가 바뀐 토끼가 한 마리라도 있을까요? // Did even one hare change the length of its hair?
: 한 마리도 없어요. 바뀐 것은 토끼가 아니라 무리의 비율이에요. 이것이 자연 선택에서 가장 많이 헷갈리는 곳이에요. // Not one. The hares did not change. The mix did. This is the most confusing part of natural selection.
: 만약 처음부터 짧은 털이 없었다면요? 고를 것이 없으니 무리가 점점 줄었을 거예요. 그래서 다양함은 미래를 위한 보험이에요. // What if no hare had short hair to begin with? With nothing to choose, the group might shrink. Variation is insurance for the future.
: 정리할게요. 자연은 주문을 받아 만들지 않아요. 이미 있는 차이 가운데 살아남은 것이 다음 세대를 채워요. // To sum up, nature takes no orders. The differences that survive fill the next generation.
# 고래는 누구의 친척일까 // Who is the whale's closest relative?
k 2
~tab [고래와 견준 동물~Compared with a whale] | [단백질 차이~Protein differences] ; [하마~Hippo] | 3 ; [소~Cow] | 7 ; [말~Horse] | 15 ; [상어~Shark] | 41
S 고래는 물고기처럼 생겼지만 어떤 화석 고래에는 작은 뒷다리가 있어요. 연구자가 같은 단백질의 아미노산을 견주어 표를 만들었어요. (숫자는 문제를 위해 정했어요.) // Whales look like fish, yet some fossil whales have small hind legs. Researchers compared the amino acids of one protein. (Numbers are made up for this problem.)
? 고래와 가까운 차례로 동물을 늘어놓고, 고래가 물고기가 아니라 육지 포유류에서 왔다는 증거를 세 가지 말해 보세요. // Rank the animals from most to least related to whales, and give three pieces of evidence that whales came from land mammals, not fish.
- 차이가 작을수록 공통 조상이 가깝다 // Fewer differences mean a more recent common ancestor
- 단백질 말고 다른 증거도 찾는다 // Look for evidence beyond the protein
> 하마 3 < 소 7 < 말 15 < 상어 41 || hippo 3 < cow 7 < horse 15 < shark 41 :: 갈라진 뒤 시간이 흐를수록 차이가 쌓여요. // Differences build up over time after lines split.
> 화석: 뒷다리가 점점 작아지는 옛 고래 || fossils: ancient whales with shrinking hind legs :: 땅에서 물로 옮겨 간 중간 모습이 지층에 차례로 남아 있어요. // Stages between land and water lie in order in the rock layers.
> 해부: 지느러미 속 손가락뼈, 폐, 젖 || anatomy: finger bones in flippers, lungs, milk :: 물고기에게는 없고 포유류에게는 있는 것이에요. // Fish lack these, and mammals have them.
^ 단백질과 화석과 해부학은 서로 다른 방법인데 같은 답을 줘요. 그래서 믿을 만해요. // Proteins, fossils and anatomy are separate methods that agree, so the answer is reliable.
? 고래와 상어의 몸이 둘 다 매끈하게 생긴 까닭은 무엇일까요? // Why do whales and sharks both have smooth, streamlined bodies?
> 물에서 빨리 헤엄침 → 비슷한 모양이 유리 || fast swimming → the same shape works best :: 서로 다른 조상에서 같은 문제를 풀다 닮아졌어요. 수렴 진화예요. // Different ancestors solved the same problem and came to look alike. This is convergent evolution.
> 지느러미: 고래는 뼈가 팔과 같음, 상어는 연골 || fins: arm bones in whales, cartilage in sharks :: 겉은 닮았지만 속은 달라요. // They look alike outside but differ inside.
? 고래 몸속에 남은 작은 골반뼈는 왜 증거가 될까요? 쓸모가 조금 있어도 증거로 볼 수 있을까요? // Why is the small pelvic bone left inside a whale evidence? Does it still count if it has some use?
> 다리가 없는데 골반이 있음 → 다리 있던 조상 || a pelvis without legs → an ancestor with legs :: 처음부터 새로 설계했다면 있을 까닭이 없어요. // There would be no reason for it in a fresh design.
> 흔적 기관 = 처음 하던 일을 잃은 것 || vestigial = has lost its original job :: 다른 작은 일을 맡고 있어도, 걷는 데 쓰던 뼈라는 역사는 그대로예요. // Even if it now does something small, its history as a walking bone remains.
! 닮으면 가까운 친척이라고 하기 → 상어와 고래는 닮았지만 멀어요. 뼈의 짜임과 분자를 봐야 해요 // Looking alike means closely related → Sharks and whales look alike but are distant. Check bone structure and molecules
* 서로 다른 증거가 한곳을 가리키면 믿을 만해요. // Trust an answer when independent evidence points to it.
---
: 고래의 가장 가까운 친척을 고르라면 상어가 먼저 떠오르죠? 놀랍게도 답은 하마예요. // Asked for the whale's closest relative, you might think of a shark. Surprisingly, it is the hippo.
$ 하마 3 , 소 7 , 말 15 , 상어 41 || hippo 3 , cow 7 , horse 15 , shark 41 :: 같은 단백질을 견주면 하마와는 세 곳, 상어와는 마흔 한 곳이 달라요. 차이가 적을수록 헤어진 지 얼마 안 된 가족이에요. // Compare one protein. Whales differ from hippos in three places and from sharks in forty one. Fewer differences mean the family split more recently.
? 그런데 단백질 하나만으로 믿어도 될까요? // But should we trust a single protein?
$ 화석 + 뼈 + 분자 || fossils + bones + molecules :: 좋은 의심이에요. 그래서 다른 증거를 찾아요. 화석에는 뒷다리가 점점 작아지는 옛 고래가 있어요. 지느러미를 열면 손가락뼈가 나오고요. // Good doubt. So we look for more. Fossils show ancient whales with shrinking legs. Open a flipper and you find finger bones.
: 상어와 닮은 것은 가족이라서가 아니라 같은 숙제를 풀어서예요. 물에서 빨리 가려면 매끈한 몸이 좋거든요. // Whales look like sharks because they faced the same challenge, not because they are family. A smooth body is best for speed in water.
: 고래 몸속에는 다리도 없는데 작은 골반뼈가 남아 있어요. 이사한 집에 남은 옛 주인의 편지처럼, 땅에서 살던 시절의 흔적이에요. // Inside a whale there is still a small pelvis with no legs. Like an old letter left in a house, it is a trace of life on land.
: 정리할게요. 따로 찾은 증거들이 같은 곳을 가리킬 때 우리는 그 답을 믿을 수 있어요. // To sum up, we can trust an answer when separate pieces of evidence point the same way.
# 호수가 갈라지면 물고기도 갈라진다 // When a lake splits, so do the fish
k 4,3
~flow 🐟 [한 집단~one population] > 🪨 [물이 줄어 호수가 둘로~lake splits in two] > 🔢 [빨간 수컷 비율 0.50~share of red males 0.50]
S 한 호수에 빨간 수컷과 파란 수컷이 절반씩인 물고기가 살았어요. 물이 줄어 호수가 둘로 갈라졌고, 작은 호수에는 우연히 10마리만 남았는데 그 가운데 9마리가 빨강이었어요. 암컷은 수컷의 색을 보고 짝을 골라요. // A lake held fish whose males were half red and half blue. The water dropped and split the lake. By chance the small lake kept only 10 males, 9 of them red. Females choose mates by colour.
? 작은 호수에서 빨강의 비율은 얼마이며, 이런 변화를 무엇이라고 할까요? 어떻게 새로운 종이 생길 수 있는지 차례로 설명해 보세요. // What share of males is red in the small lake, and what is this change called? Explain step by step how a new species could form.
- 비율을 구해 처음과 견준다 // Find the share and compare it with the start
- 갈라짐, 따로 변함, 생식적 격리의 차례로 쓴다 // Write the order: separation, separate change, reproductive isolation
> 9 ÷ 10 = 0.90 :: 0.50에서 0.90으로 바뀌었어요. 빨강이 더 유리해서가 아니에요. // It went from 0.50 to 0.90, and not because red was better.
> 우연 + 작은 집단 = 유전적 부동 (창시자 효과) || chance + small group = genetic drift (founder effect) :: 적은 수가 새 집단을 열면 우연히 남은 유전자가 전체가 돼요. // When a few start a new population, whatever genes they happen to carry become the whole.
> 격리 → 다른 돌연변이와 선택 → 짝짓기 못 함 || isolation → different mutations and selection → no mating :: 두 호수 사이에 유전자가 오가지 않으니 차이가 계속 쌓여요. 다시 만나도 서로 짝짓지 않으면 두 종이에요. // With no gene flow, differences pile up. If they no longer mate when they meet again, they are two species.
^ 큰 호수는 수가 많아 우연에 덜 흔들려 0.50에 가깝게 남아 있을 거예요. 작은 쪽만 크게 바뀐 것과 맞아요. // The large lake has many fish, so chance matters less and it stays near 0.50. That fits the big change in the small one.
? 비가 많이 와서 한 해 만에 두 호수가 다시 이어지면 어떻게 될까요? // What if heavy rain rejoins the lakes after just one year?
> 유전자 흐름 → 차이가 다시 섞임 || gene flow → differences mix again :: 아직 서로 짝지을 수 있으니 한 종으로 남아요. // They can still mate, so they stay one species.
> 종 분화에는 긴 시간의 격리가 필요 || speciation needs long isolation :: 다시 만났을 때 이미 서로 다른 색만 고른다면 이야기가 달라져요. // It would be different if females already refused the other colour.
? 물이 흐려지면 암컷이 색을 잘 못 봐요. 이미 갈라졌던 두 종이 사는 호수가 오염되어 흐려지면 어떤 일이 생길까요? // In cloudy water, females cannot see colour well. What could happen in a lake with two such species if pollution makes it cloudy?
> 색 구별 못 함 → 두 종이 짝지음 → 잡종 || cannot tell colours → species mate → hybrids :: 색이 두 종을 갈라놓던 벽이었는데 그 벽이 사라졌어요. // Colour was the barrier between them, and it is gone.
> 두 종 → 하나로 합쳐질 수 있음 || two species → may merge into one :: 오염은 물고기를 죽이지 않고도 다양성을 줄일 수 있어요. // Pollution can reduce diversity without killing a single fish.
! 빨강이 늘었으니 빨강이 더 적응했다고 하기 → 작은 집단에서는 우연만으로도 크게 바뀌어요 // Red increased, so red is better adapted → In a small group, chance alone can cause large changes
* 갈라지고, 따로 변하고, 서로 짝짓지 않게 되면 새 종이에요. // Separate, change apart, stop interbreeding: that makes a new species.
---
: 한 종이 두 종이 되는 순간을 볼 수 있을까요? 호수 하나가 둘로 갈라지는 데서 이야기가 시작돼요. // Can we watch one species become two? Our story begins when a lake splits.
$ 0.50 → 9 ÷ 10 = 0.90 :: 원래 빨강과 파랑이 반반이었는데, 작은 호수에는 우연히 빨강이 아홉, 파랑이 하나 남았어요. // Red and blue were half and half, but the small lake happened to keep nine red and one blue.
? 빨강이 더 튼튼해서 많이 남은 걸까요? // Did more red ones stay because they were stronger?
: 아니에요. 그저 운이었어요. 사탕 봉지에서 열 개만 집으면 색이 고르지 않게 나오는 것과 같아요. 이것을 유전적 부동이라고 해요. // No. It was luck. Grab only ten candies from a bag and the colours come out uneven. This is called genetic drift.
$ 격리 → 따로 변함 → 짝짓기 못 함 || isolation → separate change → no mating :: 그다음은 시간이에요. 두 호수에서 저마다 다른 돌연변이와 선택이 쌓여요. 다시 만나도 서로를 짝으로 보지 않으면, 그때 두 종이에요. // Then comes time. Each lake builds up its own mutations and selection. If they meet again and no longer see each other as mates, they are two species.
: 거꾸로 갈 수도 있어요. 물이 더러워져 색이 안 보이면 두 종이 다시 섞여요. 벽이 무너지면 다양성도 사라지는 거예요. // It can go in reverse. If dirty water hides the colours, the species mix again. When the barrier falls, diversity goes with it.
: 정리할게요. 갈라지고, 따로 변하고, 짝짓지 않게 되는 것. 이 세 걸음이 새로운 종을 만들어요. // To sum up, separate, change apart, and stop mating. These three steps make a new species.
@sbi3u-d
# 엄마 아빠는 괜찮은데 나는 왜 // My parents are fine, so why am I at risk?
k 2,4
~tab # | F | f ; F | ? | ? ; f | ? | ?
S 낭포성 섬유증은 열성 대립유전자 f가 둘일 때만 나타나요. 부모 두 사람은 모두 건강하지만 검사에서 f를 하나씩 가진 보인자로 밝혀졌어요. 부부가 유전 상담사를 찾아왔어요. // Cystic fibrosis appears only when a person has two copies of the recessive allele f. Two healthy parents learn that each carries one f. They visit a genetic counsellor.
? 자녀가 병을 가질 확률과, 건강하지만 보인자일 확률을 퍼넷 사각형으로 구해 보세요. // Use a Punnett square to find the probability that a child has the disease, and the probability of being a healthy carrier.
- 부모의 유전자형을 쓴다 // Write the parents' genotypes
- 감수 분열로 생기는 생식세포를 쓴다 // Write the gametes made by meiosis
- 네 칸을 채우고 센다 // Fill in the four boxes and count
> Ff × Ff → 생식세포 F, f || Ff × Ff → gametes F, f :: 감수 분열에서 두 대립유전자가 서로 다른 생식세포로 갈라져요. // In meiosis the two alleles go into different gametes.
> FF : Ff : ff = 1 : 2 : 1 :: 네 칸은 저마다 같은 확률이에요. // Each of the four boxes is equally likely.
> ff = 1/4 = 25%,   Ff = 2/4 = 50% :: ff만 병이 나타나고 Ff는 건강한 보인자예요. // Only ff shows the disease, and Ff is a healthy carrier.
^ 1/4 + 2/4 + 1/4 = 1로 모든 경우를 셌어요. // 1/4 + 2/4 + 1/4 = 1, so every case is counted.
? 첫째 아이가 병을 가지고 태어났어요. 둘째 아이의 확률은 얼마일까요? // The first child has the disease. What is the probability for the second?
> 1/4 그대로 || still 1/4 :: 수정은 저마다 따로 일어나서 앞의 결과를 기억하지 않아요. // Each fertilization is a separate event with no memory of the last.
> 둘 다 걸릴 확률: 1/4 × 1/4 = 1/16 || both affected: 1/4 × 1/4 = 1/16 :: 처음부터 두 아이 모두를 물었다면 곱해야 해요. 물음이 다르면 답도 달라요. // If the question was about both children from the start, multiply. A different question has a different answer.
? 이 부부의 건강한 셋째 아이가 “나는 보인자일 확률이 2/4”라고 말해요. 맞을까요? // Their healthy third child says, “My chance of being a carrier is 2/4.” Is that right?
> 건강함 → ff는 아님 → FF, Ff, Ff만 남음 || healthy → not ff → only FF, Ff, Ff remain :: 새로 안 사실이 네 칸 가운데 하나를 지워 줘요. // The new information rules out one of the four boxes.
> 2/3 ≈ 67% :: 남은 셋 가운데 둘이 보인자예요. // Two of the remaining three are carriers.
! 확률이 1/4이니 아이 넷 가운데 꼭 한 명이 걸린다고 하기 → 아이마다 1/4이라, 아무도 안 걸릴 수도 여럿이 걸릴 수도 있어요 // A chance of 1/4 means exactly one of four children is affected → Each child has a 1/4 chance, so there may be none or several
* 퍼넷 사각형은 아이 한 명마다의 확률이에요. // A Punnett square gives the chance for each child.
---
: 부모가 둘 다 건강한데 아이에게 유전병이 나타날 수 있을까요? 그럴 수 있어요. 숨어 있는 글자 하나 때문이에요. // Can healthy parents have a child with a genetic disease? Yes, because of one hidden letter.
$ Ff × Ff :: 엄마도 아빠도 큰 F 와 작은 f 를 하나씩 가졌어요. 큰 F 하나면 몸이 잘 돌아가니 본인은 아무것도 몰라요. // Both parents carry one capital F and one small f. One capital F is enough for health, so they never knew.
? 아이에게 작은 f 만 둘이 갈 확률은 얼마일까요? // What is the chance that a child gets two small f?
$ FF , Ff , Ff , ff → 1/4 :: 엄마에게서 절반, 아빠에게서 절반. 곱하면 4분의 1이에요. 네 칸 가운데 하나죠. // Half from the mother, half from the father. Multiply and you get one quarter, one box out of four.
: 많은 사람이 이렇게 오해해요. 첫째가 아프니 이제 셋은 괜찮겠지. 아니에요. 아이가 생길 때마다 동전을 새로 던지는 거예요. // Many people think, the first child is sick, so the next three will be fine. No. The coins are tossed again for every child.
$ 건강한 형제 → 보인자 2/3 || healthy sibling → carrier 2/3 :: 건강한 동생이 보인자일 확률은 조금 달라요. 병이 없으니 ff 칸을 지우고, 남은 셋 가운데 둘. 3분의 2예요. // For a healthy sibling, the chance of being a carrier is different. Cross out ff, and two of the remaining three are carriers. Two thirds.
: 정리할게요. 유전 상담은 겁주는 일이 아니라 숫자를 바르게 읽고 스스로 고르게 돕는 일이에요. // To sum up, genetic counselling is not about fear. It helps people read the numbers and choose for themselves.
# 왜 색맹은 남자에게 많을까 // Why is colour blindness more common in men?
k 3
~tab # | X^B | X^b ; X^B | ? | ? ; Y | ? | ?
S 적록 색맹 대립유전자 b는 X 염색체에 있고 열성이에요. 어머니는 색을 잘 보지만 보인자이고(X^B X^b), 아버지는 색을 잘 봐요(X^B Y). // The allele for red-green colour blindness, b, is on the X chromosome and is recessive. The mother sees colour normally but is a carrier (X^B X^b), and the father has normal vision (X^B Y).
? 아들과 딸이 색맹일 확률을 저마다 구하고, 왜 다른지 설명해 보세요. // Find the probability of colour blindness for a son and for a daughter, and explain why they differ.
- 어머니와 아버지의 생식세포를 쓴다 // Write the gametes of each parent
- 네 칸을 채우고 아들과 딸을 나누어 본다 // Fill in the boxes and look at sons and daughters separately
> 딸: X^B X^B, X^B X^b → 색맹 0% || daughters: X^B X^B, X^B X^b → 0% :: 딸은 아버지에게서 X^B를 꼭 받으니 색을 잘 봐요. // Every daughter gets X^B from her father, so she sees colour.
> 아들: X^B Y, X^b Y → 색맹 50% || sons: X^B Y, X^b Y → 50% :: 아들은 X를 어머니에게서만 받아요. // A son's only X comes from his mother.
> Y에는 이 유전자가 없음 || Y has no copy of this gene :: 아들은 b가 하나만 있어도 가려 줄 다른 짝이 없어 그대로 나타나요. // With just one b, a son has no second copy to hide it, so it shows.
^ 전체 아이로 보면 넷 가운데 하나, 25퍼센트예요. 아들 절반의 절반이니 맞아요. // Over all children it is one in four, 25 percent. That is half of the half who are sons, so it checks.
? 색맹인 아버지와 보인자가 아닌 어머니 사이의 아이들은 어떨까요? // What about the children of a colour-blind father and a mother who is not a carrier?
> 딸: X^B X^b → 모두 보인자 || daughters: X^B X^b → all carriers :: 아버지의 X는 b뿐이라 딸 모두에게 가요. // The father's only X carries b, and every daughter gets it.
> 아들: X^B Y → 모두 정상 || sons: X^B Y → all normal :: 아들은 아버지에게서 Y를 받으니 색맹을 물려받지 않아요. // Sons get Y from the father, so they do not inherit it from him.
? 남자의 약 8퍼센트가 색맹이라면 여자는 몇 퍼센트쯤일까요? 표지판을 만들 때 무엇을 생각해야 할까요? // If about 8 percent of men are colour blind, about what percent of women are? What should sign designers think about?
> 여자는 b가 둘 필요: 0.08 × 0.08 ≈ 0.6% || women need two b: 0.08 × 0.08 ≈ 0.6% :: X 하나가 b일 확률이 8퍼센트이니 두 번 곱해요. // The chance that one X carries b is 8 percent, so multiply twice.
> 색 + 모양 + 글자 || colour + shape + words :: 남자 열두 명에 한 명쯤이에요. 빨강과 초록만으로 뜻을 나누면 읽지 못하는 사람이 많아요. // That is about one man in twelve. If only red and green carry the meaning, many cannot read it.
! 색맹인 아버지가 아들에게 색맹을 물려준다고 하기 → 아들은 아버지에게서 Y를 받아요. X는 어머니에게서 와요 // A colour-blind father passes it to his sons → Sons get his Y. Their X comes from the mother
* X 염색체에 있는 열성 형질은 X가 하나뿐인 남자에게 잘 나타나요. // Recessive X-linked traits show more in males, who have only one X.
---
: 한 반에 남학생이 스물 넷이라면 그 가운데 둘쯤은 빨강과 초록을 헷갈려요. 여학생은 거의 없고요. 왜 그럴까요? // In a class with twenty four boys, about two confuse red and green. Among girls it is rare. Why?
$ 여자 XX   남자 XY || female XX   male XY :: 색을 보는 유전자가 X 염색체에 있기 때문이에요. 여자는 X 가 둘, 남자는 하나예요. // The gene for seeing these colours is on the X chromosome. Females have two X, and males have one.
: 여자는 하나가 고장 나도 다른 하나가 대신해요. 예비 열쇠가 있는 셈이에요. 남자는 열쇠가 하나뿐이라 고장이 바로 드러나요. // If one copy fails in a female, the other fills in, like a spare key. A male has only one key, so any fault shows.
? 그럼 색맹인 아버지는 아들에게 물려줄까요, 딸에게 물려줄까요? // So does a colour blind father pass it to his sons or his daughters?
$ 아빠 X → 딸 , 아빠 Y → 아들 || father's X → daughter , father's Y → son :: 딸이에요. 아들은 아빠에게서 Y 를 받으니까요. 딸은 보인자가 되어 나중에 손자에게 나타날 수 있어요. // To his daughters, because sons get his Y. The daughters become carriers, and it may appear in a grandson.
: 그래서 신호등은 색만 다른 게 아니라 자리도 정해 놓았어요. 그래프를 그릴 때도 색과 함께 모양이나 글자를 넣어 주세요. // That is why traffic lights use position as well as colour. When you draw a graph, add shapes or labels too.
: 정리할게요. X 에 있는 열성 형질은 예비 X 가 없는 남자에게 더 잘 나타나요. // To sum up, recessive traits on the X show more often in males, who have no spare.
# 생식세포 하나에 담기는 우연 // The luck inside one gamete
k 1,5
~flow 🧬 [46개 염색체~46 chromosomes] > 🔀 [감수 분열~meiosis] > 🥚 [23개, 어느 쪽 것?~23, but which ones?]
S 형제는 부모가 같은데 왜 이렇게 다를까요? 사람의 세포에는 어머니와 아버지에게서 하나씩 받은 상동 염색체가 23쌍 있어요. 생식세포를 만들 때 쌍마다 하나씩만 들어가요. // Siblings have the same parents, so why are they so different? Human cells have 23 pairs of homologous chromosomes, one of each pair from each parent. Each gamete gets just one from every pair.
? 염색체의 독립적인 배열만으로 한 사람이 만들 수 있는 생식세포의 종류는 몇 가지일까요? // Counting only independent assortment, how many different gametes can one person make?
- 작은 수의 쌍에서 규칙을 찾는다 // Find the pattern with a few pairs
- 23쌍으로 넓힌다 // Extend it to 23 pairs
> 1쌍: 2가지,   2쌍: 2 × 2 = 4가지 || 1 pair: 2,   2 pairs: 2 × 2 = 4 :: 쌍마다 어머니 것과 아버지 것 가운데 하나를 고르는 일이 따로따로 일어나요. // For each pair, the choice between the mother's and the father's copy is made separately.
> 23쌍: 2²³ ≈ 8 400 000가지 || 23 pairs: 2²³ ≈ 8 400 000 :: 두 가지 가운데 고르기를 23번 되풀이하는 셈이에요. // It is like choosing one of two options 23 times.
> 두 생식세포가 만남: 8.4백만 × 8.4백만 ≈ 70조 || two gametes meet: 8.4 million × 8.4 million ≈ 70 trillion :: 교차까지 더하면 훨씬 많아져요. 형제가 똑같을 가능성은 거의 없어요. // Crossing over makes it far larger still. Two siblings are almost never identical.
^ 3쌍이면 2³ = 8가지예요. 앞면과 뒷면으로 동전 셋을 던진 경우의 수와 같아요. // With 3 pairs it is 2³ = 8, the same as the outcomes of tossing three coins.
? 염색체가 8개(4쌍)인 초파리는 독립적인 배열로 몇 가지 생식세포를 만들까요? // How many gametes can a fruit fly, with 8 chromosomes (4 pairs), make by independent assortment?
> 2⁴ = 16가지 || 2⁴ = 16 :: 쌍의 수를 써야 해요. 8이 아니라 4예요. // Use the number of pairs, 4, not 8.
> 사람보다 적지만 교차가 다양성을 더함 || fewer than humans, but crossing over adds variety :: 염색체의 조각을 서로 바꾸면 한 염색체 안에서도 새 조합이 생겨요. // Swapping pieces creates new combinations even within one chromosome.
? 농장에서 뛰어난 젖소를 체세포 복제하면 감수 분열을 거치지 않아요. 한 마리만 계속 복제해 온 농장을 채우면 어떤 좋은 점과 위험이 있을까요? // Cloning a prize cow from a body cell skips meiosis. What is the benefit, and what is the risk, of filling a farm with clones of one cow?
> 좋은 점: 유전자가 같음 → 젖의 양이 고름 || benefit: same genes → steady milk yield :: 뽑기 없이 같은 조합이 나와요. // There is no lottery, so the same combination appears.
> 위험: 한 병에 모두 약함 || risk: all are weak to the same disease :: 차이가 없으면 살아남을 개체도 없을 수 있어요. 감수 분열이 만드는 다양성은 보험이에요. // Without differences, none may survive. The variety made by meiosis is insurance.
! 생식세포에 염색체가 46개 들어간다고 하기 → 감수 분열로 절반인 23개가 되고, 수정으로 다시 46개가 돼요 // Gametes have 46 chromosomes → Meiosis halves the number to 23, and fertilization restores 46
* 감수 분열은 절반으로 줄이면서 새로 섞어요. // Meiosis halves the chromosomes and shuffles them.
---
: 형제자매가 있나요? 부모가 같은데 왜 얼굴도 성격도 다를까요? 답은 생식세포를 만드는 순간의 뽑기에 있어요. // Do you have a brother or sister? Same parents, so why are you so different? The answer is a lottery that happens when gametes form.
$ 1쌍: 2   2쌍: 4   3쌍: 8 || 1 pair: 2   2 pairs: 4   3 pairs: 8 :: 염색체는 쌍으로 있고, 생식세포에는 쌍마다 하나만 들어가요. 한 쌍이면 두 가지, 두 쌍이면 네 가지. 쌍이 늘 때마다 두 배예요. // Chromosomes come in pairs, and a gamete gets one from each. One pair gives two choices, two pairs four. Each pair doubles it.
? 사람은 스물 세 쌍이에요. 몇 가지나 될까요? // Humans have twenty three pairs. How many kinds would that be?
$ 2²³ ≈ 8 400 000 :: 약 840 만 가지예요. 한 사람이 만드는 생식세포만으로요. 부모 두 사람 것을 곱하면 70 조가 넘어요. // About 8.4 million, from just one person. Multiply both parents and you pass 70 trillion.
: 여기에 교차가 또 있어요. 짝지은 염색체가 서로 조각을 바꿔요. 카드를 섞기 전에 카드를 찢어 다시 붙이는 것과 같으니, 사실 끝이 없어요. // Then there is crossing over. Paired chromosomes trade pieces. It is like cutting and rejoining the cards before you shuffle, so there is really no end.
: 복제는 이 뽑기를 건너뛰어요. 늘 같은 결과가 나와 편하지만, 새 병이 오면 모두 함께 쓰러질 수 있어요. // Cloning skips this lottery. The result is always the same, which is handy, but a new disease could strike them all.
: 정리할게요. 감수 분열은 염색체를 절반으로 줄이면서 새로 섞어요. 여러분은 한 번뿐인 조합이에요. // To sum up, meiosis halves the chromosomes and shuffles them. You are a combination that happened only once.
@sbi3u-e
# 우유를 마시면 배가 아파요 // Milk gives me a stomach ache
k 1,5
~gr [마신 뒤 시간 (분)~time after drinking (min)] ; [핏속 포도당 증가 (mg/dL)~rise in blood glucose (mg/dL)] ; [학생 A~Student A]= 0,0 30,28 60,35 90,20 120,8 | [학생 B~Student B]= 0,0 30,4 60,6 90,4 120,2
S 우유의 당인 젖당은 포도당과 갈락토스가 이어진 이당류예요. 소장의 효소 락테이스가 둘로 잘라야 흡수돼요. 두 학생에게 젖당 녹인 물을 똑같이 마시게 하고 핏속 포도당을 쟀어요. 보통 20 mg/dL 넘게 오르면 소화가 잘된 것으로 봐요. // Lactose, the sugar in milk, is a disaccharide of glucose and galactose. The enzyme lactase in the small intestine must cut it before it can be absorbed. Two students drank the same lactose solution, and their blood glucose was measured. A rise of over 20 mg/dL usually means good digestion.
? 어느 학생이 젖당을 잘 소화하지 못할까요? 그래프로 판단하고, 배가 아픈 까닭을 설명해 보세요. // Which student cannot digest lactose well? Use the graph to decide, and explain the stomach ache.
- 가장 크게 오른 값을 읽는다 // Read the largest rise for each
- 자르지 못한 젖당이 어디로 가는지 따라간다 // Follow where uncut lactose goes
> A: 35 > 20,   B: 6 < 20 :: A는 젖당이 잘려 포도당이 피로 들어왔어요. B는 거의 오르지 않았어요. // In A, lactose was cut and glucose entered the blood. In B it barely rose.
> B: 락테이스 부족 → 젖당이 안 잘림 → 흡수 못 함 || B: too little lactase → lactose not cut → not absorbed :: 이당류는 너무 커서 소장의 벽을 지나지 못해요. // A disaccharide is too large to pass through the wall of the small intestine.
> 대장의 세균이 젖당을 발효 → 기체와 산 || bacteria in the large intestine ferment it → gas and acids :: 배가 부풀고 아파요. 남은 당이 물도 끌어들여 설사를 일으켜요. // That causes bloating and pain. The leftover sugar also draws in water, which causes diarrhea.
^ 대조로 두 학생에게 포도당을 바로 마시게 했을 때 똑같이 올랐다면, 흡수가 아니라 자르는 단계의 문제임이 분명해져요. // If plain glucose raised both students' levels equally, that would confirm the problem is cutting, not absorbing.
? B가 락테이스 알약을 우유와 함께 먹으면 그래프가 어떻게 바뀔까요? 끓인 물에 녹여 먹으면요? // How would B's graph change with a lactase pill taken with milk? What if the pill were dissolved in boiling water?
> 알약 → 젖당이 잘림 → A처럼 오름 || pill → lactose is cut → rises like A :: 부족한 효소를 대신 넣어 준 거예요. // It supplies the missing enzyme.
> 끓는 물 → 효소의 모양이 망가짐 → 효과 없음 || boiling water → enzyme loses its shape → no effect :: 효소는 단백질이라 모양이 바뀌면 젖당을 붙잡지 못해요. // An enzyme is a protein, and once its shape changes it cannot hold lactose.
? 세계 어른의 절반 넘게는 자라면서 락테이스가 줄어들어요. 이것을 병이라고 불러야 할까요? 요구르트와 오래 익힌 치즈는 왜 괜찮은 사람이 많을까요? // In more than half of the world's adults, lactase drops with age. Should this be called a disease? Why can many of these people eat yogurt and aged cheese?
> 포유류는 대개 젖을 떼면 락테이스가 줄어듦 || most mammals make less lactase after weaning :: 가장 흔한 상태이니 병이라기보다 차이예요. 젖소를 오래 기른 집단에서는 계속 만드는 유전자가 퍼졌어요. // It is the most common state, so it is a difference more than a disease. In groups with long dairy traditions, a gene for keeping lactase spread.
> 요구르트, 치즈: 세균이 젖당을 미리 줄여 놓음 || yogurt, cheese: bacteria have already used up much of the lactose :: 먹는 젖당이 적으니 증상도 적어요. // Less lactose means fewer symptoms.
! 젖당 불내증을 우유 알레르기라고 하기 → 불내증은 효소가 모자란 것이고, 알레르기는 면역계가 우유 단백질에 반응하는 것이에요 // Lactose intolerance is a milk allergy → Intolerance is a shortage of an enzyme, while an allergy is an immune reaction to milk protein
* 먹었다고 끝이 아니에요. 잘라야 흡수돼요. // Eating is not enough. Food must be cut up before it is absorbed.
---
: 친구는 우유를 세 잔이나 마셔도 멀쩡한데 나는 한 잔에 배가 부글부글해요. 내 위가 약한 걸까요? // Your friend drinks three glasses of milk and feels fine, but one glass makes your belly rumble. Is your stomach weak?
$ 젖당 = 포도당 + 갈락토스 || lactose = glucose + galactose :: 우유의 당은 두 조각이 이어진 모양이에요. 소장의 문은 작아서 한 조각씩만 지나가요. 그러니 먼저 잘라야 해요. // The sugar in milk is two pieces joined together. The gates of the small intestine let through only single pieces, so it must be cut first.
$ A: 35   B: 6 :: 가위가 락테이스라는 효소예요. A 학생은 가위가 잘 들어 핏속 포도당이 쑥 올랐고, B 학생은 거의 오르지 않았어요. // The scissors are an enzyme called lactase. Student A's scissors work well, and blood glucose shot up. Student B's hardly moved.
? 자르지 못한 젖당은 어떻게 될까요? // What happens to lactose that is not cut?
: 대장까지 그대로 내려가요. 거기 사는 세균들에게는 잔칫상이죠. 세균이 먹고 기체를 뿜으니 배가 부풀고 아파요. // It goes on to the large intestine, where bacteria have a feast. They give off gas, and your belly swells and hurts.
: 세계 어른의 절반 넘게 이래요. 약한 것이 아니라 흔한 거예요. 그리고 알레르기와도 달라요. 알레르기는 면역계의 일이라 훨씬 위험할 수 있어요. // More than half of the world's adults are like this. It is not weakness. It is common. And it is not an allergy, which involves the immune system and can be far more dangerous.
: 정리할게요. 소화는 자르는 일이고, 흡수는 들이는 일이에요. 자르지 못하면 들일 수 없어요. // To sum up, digestion cuts and absorption takes in. What is not cut cannot get in.
# 산꼭대기에서 숨이 찬 까닭 // Why are you breathless on a mountain?
k 2,3
~tab [높이~Altitude] | [공기 압력~Air pressure] | [산소 비율~Oxygen share] ; [바닷가~Sea level] | 101 kPa | 21% ; [3500 m 마을~Town at 3500 m] | 66 kPa | 21% ; [8800 m 꼭대기~Summit at 8800 m] | 33 kPa | 21%
S 여행자가 바닷가에서 비행기로 높이 3500 m인 산속 마을에 내렸어요. 계단 몇 개에도 숨이 차고 머리가 아파요. 그런데 그곳 공기의 산소 비율은 바닷가와 똑같이 21퍼센트예요. // A traveller flies from sea level to a town at 3500 m. A few stairs leave them breathless with a headache. Yet the air there is 21 percent oxygen, just as at sea level.
? 세 곳에서 산소가 차지하는 압력을 구하고, 비율이 같은데도 숨이 찬 까닭을 설명해 보세요. // Find the pressure due to oxygen in each place, and explain the breathlessness even though the percent is the same.
- 전체 압력에 산소의 비율을 곱한다 // Multiply total pressure by the oxygen share
- 폐포에서 산소가 피로 들어가는 힘이 무엇인지 생각한다 // Think about what drives oxygen into the blood
> 바닷가: 101 × 0.21 ≈ 21 kPa || sea level: 101 × 0.21 ≈ 21 kPa :: 산소만의 압력이에요. // This is the pressure of oxygen alone.
> 3500 m: 66 × 0.21 ≈ 14 kPa || 3500 m: 66 × 0.21 ≈ 14 kPa :: 바닷가의 3분의 2예요. // It is two thirds of the sea-level value.
> 압력 차이가 작음 → 확산이 느림 || smaller difference → slower diffusion :: 산소는 폐포의 높은 압력에서 피의 낮은 압력으로 확산해요. 차이가 줄면 한 번 숨 쉴 때 들어가는 산소가 적어요. // Oxygen diffuses from higher pressure in the alveoli to lower pressure in the blood. A smaller difference means less oxygen per breath.
^ 꼭대기에서는 33 × 0.21 ≈ 7 kPa로 바닷가의 3분의 1이에요. 많은 등반가가 산소통을 메는 것과 맞아요. // At the summit it is 33 × 0.21 ≈ 7 kPa, a third of sea level. That fits the fact that many climbers carry oxygen.
? 몇 주 머문 여행자의 적혈구가 피 1 L에 5.0에서 5.8조 개로 늘었어요. 몇 퍼센트 늘었고 왜 도움이 될까요? // After some weeks, the traveller's red blood cells rise from 5.0 to 5.8 trillion per litre. What percent is this, and how does it help?
> 0.8 ÷ 5.0 = 16% :: 늘어난 양을 처음 양으로 나눠요. // Divide the increase by the original.
> 적혈구가 많음 → 같은 피가 산소를 더 나름 || more red cells → the same blood carries more oxygen :: 폐에서 조금씩 들어와도 헤모글로빈이 많으면 더 붙잡을 수 있어요. // Even with less oxygen arriving, more hemoglobin can catch more of it.
? 어떤 선수는 약으로 적혈구를 억지로 늘려요. 경기에는 유리하지만 왜 위험할까요? 산에서 훈련하는 것과 무엇이 다를까요? // Some athletes use drugs to raise their red blood cells. It helps performance, but why is it dangerous? How is it different from training at altitude?
> 피가 걸쭉해짐 → 심장이 힘듦, 혈전 || thicker blood → strain on the heart, clots :: 혈전이 심장이나 뇌의 혈관을 막으면 목숨을 잃을 수 있어요. // A clot that blocks a vessel in the heart or brain can be fatal.
> 산: 몸이 알아서 멈춤,   약: 조절을 벗어남 || altitude: the body limits it,   drugs: beyond its control :: 몸은 산소가 충분해지면 신호를 줄여요. 약은 그 브레이크를 무시해요. 그래서 금지돼요. // The body cuts the signal once oxygen is enough. A drug ignores that brake, so it is banned.
! 높은 곳에서는 산소의 비율이 낮다고 하기 → 비율은 21퍼센트로 같아요. 공기 전체가 성겨서 산소의 압력이 낮은 거예요 // High places have a lower percent of oxygen → It is still 21 percent. The whole air is thinner, so oxygen's pressure is lower
* 산소를 피로 미는 것은 비율이 아니라 압력 차이예요. // Pressure difference, not percent, pushes oxygen into the blood.
---
: 비행기에서 내려 계단을 몇 개 올랐을 뿐인데 숨이 턱까지 차요. 산꼭대기 마을에는 산소가 정말 적은 걸까요? // You step off the plane, climb a few stairs, and gasp for air. Is there really less oxygen in a mountain town?
? 산소의 비율은 몇 퍼센트일까요? // What percent of the air there is oxygen?
$ 101 × 0.21 ≈ 21   66 × 0.21 ≈ 14 :: 놀랍게도 바닷가와 똑같이 21 퍼센트예요. 하지만 공기 전체가 성겨서, 산소만의 압력은 21 에서 14 로 떨어져요. // Surprisingly, 21 percent, the same as at the beach. But all the air is thinner, so oxygen's own pressure falls from 21 to 14.
$ 폐포 → 피 : 압력 차이 || alveoli → blood : pressure difference :: 산소는 누가 실어 주는 게 아니라 압력이 높은 곳에서 낮은 곳으로 저절로 스며들어요. 차이가 줄면 스며드는 양도 줄죠. // Nobody carries oxygen across. It seeps from high pressure to low. When the difference shrinks, less gets through.
: 몸은 가만히 있지 않아요. 먼저 숨과 심장을 빠르게 하고, 몇 주에 걸쳐 적혈구를 더 만들어요. 손님이 적으니 버스를 늘리는 거예요. // Your body responds. First it speeds up your breathing and heart. Then, over weeks, it makes more red blood cells, like adding more buses.
: 하지만 약으로 억지로 늘리면 피가 걸쭉해져 혈관을 막을 수 있어요. 몸의 브레이크를 떼어 버리는 셈이에요. // But forcing it with drugs makes the blood thick and can block vessels. It is like removing the body's brakes.
: 정리할게요. 숨이 찬 까닭은 산소의 비율이 아니라 압력이에요. 압력 차이가 산소를 피로 밀어 넣어요. // To sum up, breathlessness comes from pressure, not percent. The pressure difference pushes oxygen into your blood.
# 할아버지의 혈관이 좁아졌어요 // Grandpa's artery has narrowed
k 4,3
~tab # | [건강한 혈관~Healthy artery] | [좁아진 혈관~Narrowed artery] ; [안쪽 반지름~Inner radius] | 2.0 mm | 1.0 mm
S 할아버지의 심장 동맥 안쪽에 콜레스테롤이 쌓여 반지름이 절반이 됐어요. 관을 흐르는 액체의 양은 다른 것이 같을 때 반지름의 네제곱에 비례해요. // Cholesterol has built up inside your grandfather's coronary artery and halved its radius. If all else is equal, the flow through a tube is proportional to the fourth power of its radius.
? 피의 흐름은 건강할 때의 몇 퍼센트가 될까요? 계단을 오를 때 가슴이 아픈 까닭도 설명해 보세요. // What percent of the healthy flow remains? Explain why his chest hurts when he climbs stairs.
- 반지름의 비를 네 번 곱한다 // Multiply the radius ratio by itself four times
- 심장 근육이 필요로 하는 산소와 견준다 // Compare with the oxygen the heart muscle needs
> (1.0 ÷ 2.0)⁴ = (1/2)⁴ = 1/16 :: 반지름이 절반이라고 흐름도 절반이 되지 않아요. 네 번 곱해요. // Half the radius does not mean half the flow. The half is multiplied four times.
> 1/16 ≈ 6% :: 94퍼센트가 줄어든 셈이에요. 진짜 몸에서는 뒤쪽의 가는 혈관이 넓어져 어느 만큼 메워 줘요. // That is a drop of 94 percent. In the real body, smaller vessels beyond widen and make up part of the loss.
> 계단 → 심장이 산소를 더 필요로 함 → 모자람 → 통증 || stairs → the heart needs more oxygen → shortage → pain :: 쉴 때는 버티지만 심장이 빨리 뛰면 늘려 줄 여유가 없어요. 이것이 협심증이에요. // At rest he copes, but when the heart works harder there is nothing in reserve. This is angina.
^ 1/2 × 1/2 × 1/2 × 1/2 = 0.0625, 약 6퍼센트로 맞아요. // 1/2 × 1/2 × 1/2 × 1/2 = 0.0625, or about 6 percent.
? 의사가 스텐트라는 그물관을 넣어 반지름을 1.8 mm로 넓혔어요. 흐름은 건강할 때의 몇 퍼센트일까요? // A doctor opens the artery to a radius of 1.8 mm with a mesh tube called a stent. What percent of healthy flow is that?
> 1.8 ÷ 2.0 = 0.9 :: 반지름은 10퍼센트만 작아요. // The radius is only 10 percent smaller.
> 0.9⁴ ≈ 0.66 = 66% :: 조금 좁은데도 3분의 1이 줄어요. 그래도 6퍼센트에서 열 배 넘게 나아졌어요. // Even slightly narrower means a third less. Still, it is over ten times better than 6 percent.
? 스텐트를 넣었으니 이제 담배도 피우고 짠 음식도 마음껏 먹어도 될까요? 까닭을 들어 할아버지께 말씀드려 보세요. // With the stent in, can he go back to smoking and salty food? Explain to him with reasons.
> 스텐트: 한 곳만 넓힘 || stent: opens only one spot :: 콜레스테롤은 온몸의 동맥에 쌓이고 있어요. 원인은 그대로예요. // Cholesterol is building up in arteries all over the body. The cause is still there.
> 담배 → 혈관 벽을 해침,   소금 → 혈압을 높임 || smoking → damages artery walls,   salt → raises blood pressure :: 다친 벽에 콜레스테롤이 더 잘 붙어요. 걷기와 금연과 약이 온몸의 혈관을 지켜요. // Cholesterol sticks more easily to damaged walls. Walking, quitting and medicine protect every vessel.
! 반지름이 절반이면 흐름도 절반이라고 하기 → 네제곱에 비례해 16분의 1로 줄어요 // Half the radius means half the flow → It falls to one sixteenth, because flow depends on the fourth power
* 혈관은 조금만 좁아져도 흐름이 크게 줄어요. // A slightly narrower artery means far less flow.
---
: 할아버지가 계단만 오르면 가슴이 아프다고 하세요. 심장은 온몸에 피를 보내는데, 정작 심장 자신은 어떻게 산소를 얻을까요? // Grandpa's chest hurts whenever he climbs stairs. The heart sends blood everywhere, but how does the heart itself get oxygen?
: 심장 겉에는 심장만을 위한 가는 동맥이 있어요. 관상 동맥이에요. 여기에 콜레스테롤이 쌓이면 심장이 굶어요. // On its surface are small arteries that serve only the heart, the coronary arteries. When cholesterol builds up there, the heart starves.
? 반지름이 절반으로 줄면 피도 절반만 흐를까요? // If the radius is halved, does half the blood get through?
$ (1/2)⁴ = 1/16 ≈ 6% :: 훨씬 나빠요. 흐름은 반지름을 네 번 곱한 만큼 바뀌어서 16분의 1, 6 퍼센트만 남아요. // Much worse. Flow changes with the radius multiplied four times, so only one sixteenth is left, about 6 percent.
$ 0.9⁴ ≈ 66% :: 그물관으로 넓히면 66 퍼센트까지 돌아와요. 거의 다 넓혔는데도 아직 3분의 1이 모자라죠. 그만큼 처음부터 안 좁아지게 하는 것이 중요해요. // Opened with a mesh tube, it returns to 66 percent. Even almost fully open, a third is missing. That is why prevention matters so much.
: 그물관은 길 한 곳을 고친 것뿐이에요. 온몸의 혈관은 여전히 우리가 먹고 움직이는 방식을 따라가요. // The tube repairs one spot on one road. All the other vessels still follow how we eat and move.
: 정리할게요. 혈관은 조금 좁아져도 흐름이 크게 줄어요. 할아버지와 함께 걷는 일이 가장 좋은 약이 될 수 있어요. // To sum up, a small narrowing causes a great loss of flow. A daily walk with Grandpa may be the best medicine.
@sbi3u-f
# 화분이 쓰러지지 않게 돌려 주기 // Why turn the pot on the windowsill?
k 4
~tab [싹의 처리~Treatment of seedling] | [빛 쪽으로 굽은 각도~Bend toward light] ; [그대로~Untreated] | 42° ; [끝을 잘라 냄~Tip removed] | 1° ; [끝에 검은 덮개~Tip covered] | 2° ; [아래쪽에 검은 덮개~Base covered] | 40°
S 창가의 화분이 자꾸 창 쪽으로 기울어요. 식물에는 눈이 없는데 빛이 어디서 오는지 어떻게 알까요? 싹 네 무리에 한쪽에서만 빛을 비추고 하루 뒤 굽은 각도를 쟀어요. // A plant on the windowsill keeps leaning toward the window. It has no eyes, so how does it know where light comes from? Four groups of seedlings were lit from one side, and the bend was measured after a day.
? 빛을 느끼는 곳은 어디일까요? 어떤 무리끼리 견주어야 그렇게 말할 수 있는지 설명해 보세요. // Which part senses the light? Explain which groups must be compared to say so.
- 한 가지만 다른 두 무리를 찾는다 // Find two groups that differ in just one way
- 굽은 곳과 느낀 곳이 다를 수 있음을 생각한다 // Remember that the part that bends may not be the part that senses
> 끝을 덮음 2° ↔ 아래를 덮음 40° || tip covered 2° ↔ base covered 40° :: 둘 다 덮개가 있고 자리만 달라요. 끝이 빛을 못 받을 때만 굽지 않으니 끝이 느껴요. // Both have a cover and differ only in place. Seedlings fail to bend only when the tip is in the dark, so the tip senses light.
> 끝 → 옥신 → 아래로 이동 || tip → auxin → moves down :: 굽는 곳은 끝보다 아래예요. 그러니 끝에서 아래로 신호가 내려가야 해요. 그것이 옥신이라는 호르몬이에요. // The bend happens below the tip, so a signal must travel down. It is a hormone called auxin.
> 그늘 쪽에 옥신이 많음 → 그 세포가 더 길어짐 → 빛 쪽으로 굽음 || more auxin on the shaded side → those cells lengthen more → bends to light :: 한쪽만 길어지면 짧은 쪽으로 휘어요. // When one side grows longer, the stem curves toward the shorter side.
^ 끝을 잘라 내도 1°로 거의 안 굽어요. 덮었을 때와 같은 결과라 끝이 필요하다는 결론을 뒷받침해요. // Removing the tip also gives almost no bend, 1°. It agrees with covering the tip and supports the conclusion.
? 화분을 하루에 한 번 반 바퀴씩 돌리면 왜 곧게 자랄까요? // Why does the plant grow straight if you turn the pot half a turn each day?
> 그늘 쪽이 날마다 바뀜 || the shaded side changes each day :: 옥신이 몰리는 쪽도 번갈아 바뀌어요. // The side where auxin gathers alternates too.
> 양쪽이 비슷하게 길어짐 → 곧게 || both sides lengthen equally → straight :: 식물은 여전히 빛을 따라가지만 두 방향이 서로 지워져요. // The plant still follows the light, but the two directions cancel.
? 정원사가 줄기의 꼭대기 눈을 잘라 주면 옆 가지가 무성해져요. 옥신으로 설명하고, 키 큰 해바라기와 풍성한 바질 가운데 무엇에 쓸지 말해 보세요. // When a gardener pinches off the top bud, side branches grow thick. Explain this with auxin, and say whether to do it to a tall sunflower or a bushy basil plant.
> 꼭대기의 옥신 → 옆 눈이 자라지 못하게 막음 || auxin from the top → holds back side buds :: 이것을 정단 우성이라고 해요. 위로 먼저 자라 빛을 차지하는 데 유리해요. // This is apical dominance. Growing up first helps win the light.
> 꼭대기를 자름 → 막는 것이 사라짐 → 바질에 알맞음 || remove the top → the brake is gone → good for basil :: 잎을 많이 먹고 싶은 바질은 자르고, 큰 꽃 하나를 원하는 해바라기는 그대로 둬요. // Pinch basil, where you want many leaves, and leave a sunflower, where you want one large flower.
! 식물이 빛을 좋아해서 스스로 고개를 돌린다고 하기 → 그늘 쪽 세포가 더 길어져서 휘는 거예요 // The plant likes light and turns its head → Cells on the shaded side lengthen more, and the stem bends
* 식물은 움직이는 대신 고르지 않게 자라서 방향을 바꿔요. // Plants cannot walk, so they steer by growing unevenly.
---
: 창가의 화분이 어느새 창밖을 내다보듯 기울었어요. 눈도 뇌도 없는 식물이 빛의 방향을 어떻게 알까요? // The plant on your windowsill now leans as if looking outside. With no eyes and no brain, how does it know where the light is?
$ 끝을 덮음 2°   아래를 덮음 40° || tip covered 2°   base covered 40° :: 실험으로 물어봤어요. 싹의 끝에 모자를 씌우면 굽지 않고, 아래쪽에 씌우면 잘 굽어요. // Scientists asked with an experiment. Put a cap on the tip and it will not bend. Cover the base and it bends well.
? 그럼 빛을 보는 곳은 어디일까요? // So which part sees the light?
: 끝이에요. 그런데 이상하죠. 굽는 곳은 끝이 아니라 그 아래예요. 느낀 곳과 움직인 곳이 다르다면, 누군가 소식을 전한 거예요. // The tip. But notice something odd. The bend is below the tip. If one part senses and another moves, something must carry the message.
$ 옥신 → 그늘 쪽 → 더 길어짐 || auxin → shaded side → grows longer :: 그 전령이 옥신이에요. 옥신은 그늘 쪽으로 몰려가 세포를 길쭉하게 만들어요. 한쪽만 길어지니 줄기가 빛 쪽으로 휘죠. // The messenger is auxin. It gathers on the shaded side and makes cells stretch. With one side longer, the stem curves toward the light.
: 그래서 화분을 날마다 돌려 주면 곧게 자라요. 두 쪽이 번갈아 길어지니까요. 바질 꼭대기를 따 주면 무성해지는 것도 옥신 덕분이고요. // So turning the pot keeps the plant straight, because the sides take turns. Pinching the top of basil to make it bushy uses auxin too.
: 정리할게요. 식물은 걷지 못하는 대신 고르지 않게 자라서 방향을 바꿔요. // To sum up, plants cannot walk, but they can steer by growing unevenly.
# 30 m 나무 꼭대기까지 물 올리기 // Lifting water to the top of a 30 m tree
k 3,1
~gr [시각 (시)~time (hour)] ; [흐름 (L/h)~flow (L/h)] ; [잎에서 나감~leaves lose]= 6,2 9,10 12,18 15,14 18,4 21,1 | [뿌리로 들어옴~roots take in]= 6,3 9,7 12,14 15,16 18,7 21,3
S 숲의 키 30 m 단풍나무에는 펌프도 심장도 없는데 물이 꼭대기까지 올라가요. 연구자가 하루 동안 잎에서 나가는 물과 뿌리로 들어오는 물을 쟀어요. // A 30 m maple has no pump and no heart, yet water reaches its top. Researchers measured water leaving the leaves and entering the roots through one day.
? 두 곡선 가운데 어느 쪽이 먼저 꼭대기에 닿을까요? 이것이 물을 올리는 힘에 대해 무엇을 말해 주는지 설명해 보세요. // Which curve peaks first? Explain what this tells us about the force that lifts water.
- 저마다 가장 큰 때를 읽는다 // Read when each is greatest
- 원인이 결과보다 먼저 일어난다 // A cause comes before its effect
> 잎: 12시,   뿌리: 15시 || leaves: 12:00,   roots: 15:00 :: 잎이 약 3시간 앞서요. // The leaves lead by about 3 hours.
> 잎에서 증발 → 물관의 물기둥을 당김 → 뿌리가 빨아들임 || evaporation from leaves → pulls the water column in xylem → roots take in water :: 잎이 먼저라는 것은 아래에서 밀어 올리는 것이 아니라 위에서 당긴다는 증거예요. // Leaves leading is evidence that water is pulled from above, not pushed from below.
> 물 분자끼리 붙음(응집) + 물관 벽에 붙음(부착) || water sticks to water (cohesion) + to xylem walls (adhesion) :: 그래서 물기둥이 끊어지지 않고 밧줄처럼 끌려 올라가요. // So the column does not break and is drawn up like a rope.
^ 밤 21시에는 기공이 닫혀 둘 다 작아져요. 잎이 멈추면 뿌리도 느려지니 설명과 맞아요. // By 21:00 the stomata have closed and both are small. When the leaves stop, the roots slow, as expected.
? 12시에는 나가는 물이 들어오는 물보다 얼마나 많을까요? 그 물은 어디서 왔을까요? // At 12:00, how much more water leaves than enters? Where does it come from?
> 18 − 14 = 4 L/h :: 들어오는 것보다 많이 나가요. // More leaves than comes in.
> 줄기와 세포에 저장한 물 → 줄기가 조금 가늘어짐 || water stored in stem and cells → the trunk shrinks slightly :: 밤에 다시 채워져 굵어져요. 정밀한 자로 재면 날마다 되풀이돼요. // It refills at night and swells again. Precise instruments detect this every day.
? 가뭄에는 물기둥에 공기 방울이 생겨 물관이 막히기도 해요. 폭이 넓은 물관과 좁은 물관의 좋은 점과 나쁜 점을 견주고, 어느 쪽이 마른 땅에 알맞을지 판단해 보세요. // In drought, air bubbles can form in the water column and block a xylem vessel. Compare wide and narrow vessels, and judge which suits dry places.
> 넓은 물관: 물을 많이 나르지만 잘 막힘 || wide: carry much water but block easily :: 하나가 막히면 잃는 양도 커요. // Losing one costs a lot of flow.
> 좁은 물관: 적게 나르지만 안전 → 마른 땅 || narrow: carry less but safer → dry places :: 물이 귀한 곳에서는 빨리 자라는 것보다 끊기지 않는 것이 중요해요. // Where water is scarce, staying connected matters more than growing fast.
! 뿌리가 펌프처럼 물을 꼭대기까지 밀어 올린다고 하기 → 주된 힘은 잎의 증산이 위에서 당기는 힘이에요 // Roots pump water up to the top → The main force is the pull from transpiration in the leaves
* 나무의 물은 아래에서 미는 것이 아니라 위에서 당겨요. // Water in a tree is pulled from above, not pushed from below.
---
: 10층 건물 꼭대기까지 물을 올리려면 전기 펌프가 필요해요. 그런데 30 미터 나무는 소리도 없이 그 일을 해내요. 어떻게 할까요? // Lifting water to the tenth floor takes an electric pump. A 30 metre tree does it in silence. How?
? 뿌리가 밀어 올리는 걸까요, 잎이 끌어 올리는 걸까요? // Do the roots push it up, or do the leaves pull it up?
$ 잎 12시 , 뿌리 15시 || leaves 12:00 , roots 15:00 :: 하루를 재 보면 답이 보여요. 잎에서 나가는 물은 열두 시에 가장 많고, 뿌리로 들어오는 물은 세 시에 가장 많아요. 잎이 먼저예요. // One day of measuring gives the answer. Loss from leaves peaks at noon, and intake by roots peaks at three. The leaves come first.
: 먼저 일어난 쪽이 원인이에요. 잎에서 물이 증발하면 빈자리가 뒤의 물을 당겨요. 줄다리기 밧줄처럼 저 아래 뿌리까지요. // What comes first is the cause. As water evaporates from a leaf, it pulls the water behind it, like a rope, all the way down to the roots.
$ 응집 + 부착 || cohesion + adhesion :: 물이 밧줄이 될 수 있는 것은 물 분자끼리 서로 손을 꼭 잡기 때문이에요. 물관 벽도 붙잡아 줘서 흘러내리지 않아요. // Water can act as a rope because its molecules hold hands tightly. They also cling to the xylem walls, so the column does not fall.
: 가뭄에는 이 밧줄이 끊어지기도 해요. 공기 방울이 생기면 그 물관은 막혀요. 그래서 마른 땅의 나무는 물관을 좁게 만들어 안전을 택했어요. // In a drought this rope can snap. An air bubble blocks the vessel. So trees in dry places choose safety, with narrow vessels.
: 정리할게요. 나무는 물을 밀지 않고 당겨요. 그 힘은 잎을 말리는 햇빛에서 와요. // To sum up, a tree pulls its water. The power comes from sunlight drying its leaves.
# 무엇을 보고 식물의 무리를 알까 // Which plant group is this?
k 2,5
~tab # | [식물 가~Plant X] | [식물 나~Plant Y] ; [잎맥~Leaf veins] | [나란함~parallel] | [그물 모양~net-like] ; [꽃잎 수~Petals] | 6 | 5 ; [뿌리~Roots] | [수염뿌리~fibrous] | [곧은 뿌리~taproot]
S 도로 공사로 드러난 비탈에 흙이 자꾸 쓸려 내려가요. 담당자는 식물 가와 나 가운데 하나를 심어 흙을 붙잡으려고 해요. 표는 두 식물을 살펴본 기록이에요. // Soil keeps washing off a slope left bare by road work. The crew wants to plant X or Y to hold it. The table records what they observed.
? 두 식물이 외떡잎식물인지 쌍떡잎식물인지 판단하고, 비탈의 겉흙을 붙잡는 데 알맞은 것을 골라 보세요. // Decide whether each plant is a monocot or a dicot, and choose the better one for holding surface soil.
- 특징을 하나가 아니라 셋 모두 맞춰 본다 // Match all three features, not just one
- 뿌리의 모양이 하는 일을 생각한다 // Think about what each root shape does
> 가: 나란한맥, 꽃잎 3의 배수, 수염뿌리 → 외떡잎 || X: parallel veins, petals in 3s, fibrous roots → monocot :: 세 특징이 모두 같은 쪽을 가리켜요. // All three features agree.
> 나: 그물맥, 꽃잎 5, 곧은 뿌리 → 쌍떡잎 || Y: net veins, 5 petals, taproot → dicot :: 꽃잎이 4나 5의 배수인 것이 많아요. // Many have petals in multiples of 4 or 5.
> 수염뿌리 → 얕고 촘촘한 그물 → 가 || fibrous roots → shallow, dense net → X :: 겉흙 알갱이를 골고루 붙잡아 빗물에 쓸리지 않게 해요. // They hold grains of surface soil all over, so rain cannot wash them away.
^ 잔디와 벼와 옥수수 같은 외떡잎식물이 비탈과 둑을 덮는 데 널리 쓰이는 것과 맞아요. // This fits the wide use of grasses, which are monocots, on slopes and banks.
? 비탈이 아주 가팔라 깊은 흙까지 미끄러질 위험이 있다면 어떻게 바꾸겠어요? // What would you change if the slope is so steep that deep soil may slide?
> 곧은 뿌리 → 깊은 흙에 닻처럼 박힘 || taproot → anchors in deep soil :: 식물 나처럼 깊이 내리는 뿌리가 아래쪽을 붙잡아요. // Deep roots like those of Y hold the lower layers.
> 가와 나를 함께 심음 || plant X and Y together :: 겉은 그물로, 속은 닻으로 붙잡아요. // One holds the surface like a net, and the other the depths like an anchor.
? 아무것도 심지 않아도 몇십 년 뒤에는 숲이 될 수 있어요. 어떤 차례로 바뀔지 쓰고, 그래도 심는 것이 나은 까닭을 말해 보세요. // Even with nothing planted, the slope might become forest in decades. Describe the order of change, and explain why planting is still better.
> 한해살이풀 → 여러해살이풀, 떨기나무 → 햇빛 좋아하는 나무 → 그늘에 강한 나무 || annual plants → perennials, shrubs → sun-loving trees → shade-tolerant trees :: 흙이 남아 있으니 2차 천이예요. 먼저 온 식물이 그늘과 흙을 만들어 다음 식물의 자리를 바꿔요. // Soil is present, so this is secondary succession. Early plants add shade and richer soil, changing conditions for the next.
> 기다리는 동안 흙이 쓸려 나감 → 토박이 식물을 심음 || soil washes away while we wait → plant native species :: 겉흙이 사라지면 천이가 훨씬 느려져요. 토박이 식물은 이곳의 곤충과 새에게도 도움이 돼요. // Without topsoil, succession is far slower. Native plants also help local insects and birds.
! 잎맥 하나만 보고 무리를 정하기 → 예외가 있으니 꽃잎, 뿌리, 떡잎까지 여러 특징을 함께 봐요 // Deciding from leaf veins alone → There are exceptions, so check petals, roots and seed leaves together
* 뿌리의 모양을 알면 그 식물이 할 수 있는 일을 알 수 있어요. // Know the roots, and you know what job a plant can do.
---
: 비가 올 때마다 도로 옆 비탈의 흙이 흘러내려요. 시멘트를 바르지 않고 막을 수 있을까요? 알맞은 식물을 고르면 돼요. // Each time it rains, soil runs off the slope by the road. Can we stop it without concrete? Yes, with the right plant.
$ 가: 나란한맥, 꽃잎 6, 수염뿌리 || X: parallel veins, 6 petals, fibrous roots :: 먼저 식물을 알아봐요. 식물 가는 잎맥이 나란하고 꽃잎이 여섯, 뿌리는 수염 같아요. 외떡잎식물이에요. // First, identify the plants. X has parallel veins, six petals and roots like a beard. It is a monocot.
$ 나: 그물맥, 꽃잎 5, 곧은 뿌리 || Y: net veins, 5 petals, taproot :: 식물 나는 그물맥에 꽃잎 다섯, 굵은 뿌리가 곧게 내려가요. 쌍떡잎식물이죠. // Y has net veins, five petals and one thick root going straight down. It is a dicot.
? 겉흙을 붙잡는 데는 수염뿌리와 곧은 뿌리 가운데 어느 쪽이 좋을까요? // To hold surface soil, which is better, a fibrous root or a taproot?
: 수염뿌리예요. 촘촘한 그물처럼 흙 알갱이를 붙잡거든요. 잔디 한 줌을 뽑아 보면 흙이 잔뜩 딸려 오죠. // The fibrous root. It holds the grains like a fine net. Pull up a handful of grass and see how much soil comes with it.
: 깊은 곳이 미끄러질 위험이 있다면 닻처럼 박히는 곧은 뿌리를 함께 심어요. 하나는 그물, 하나는 닻이에요. // If deeper layers might slide, add plants with taproots that grip like anchors. One is the net, and the other the anchor.
: 정리할게요. 식물의 무리를 알면 뿌리를 알고, 뿌리를 알면 어디에 심을지 알 수 있어요. // To sum up, know the group and you know the roots. Know the roots and you know where to plant.
`);
