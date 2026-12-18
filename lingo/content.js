/* ============================================================================
   CS 현장 언어 부스터 — 기본 표현·용어·대화 상황 (v213)
   ⚠ 실데이터를 넣지 않는다(공개 저장소) — 고객사·사람·설비 이름 없이 현장 «말투»만 담는다.
   표현을 더하려면 아래 배열에 한 줄을 더한다. id 는 바꾸지 말 것 — 학습 기록(상자·복습일)이 id 로 매어 있다.
   zh = 대만 화어(번체) · zhp = 병음 · ja = 일본어 · jar = 로마자 · en = 영어
   zs = 중국 본토 보통화(간체 · v220) · zsp = 본토 병음(zhp 와 다를 때만 — 없으면 zhp 를 쓴다) · tipzs = 본토용 도움말(없으면 tip)
     zs 는 OpenCC(대만→본토 낱말 변환)로 만든 뒤 사람이 본토 현장 말로 고쳤다(保養→维护 · 幫浦→泵 · 感測器→传感器 · 保固→保修 · 警報→报警 …).
   ============================================================================ */
window.LINGO = {
  cats: [
    { id: 'greet', name: '인사·소개' },
    { id: 'alarm', name: '알람·고장 설명' },
    { id: 'ok',    name: '작업 승인·일정' },
    { id: 'safe',  name: '안전·출입' },
    { id: 'cause', group: 'work', name: '원인·조치 설명' },
    { id: 'done',  name: '결과 보고' },
    { id: 'part',  name: '부품·견적' },
    { id: 'sorry', name: '양해·되묻기' },
    { id: 'daily', name: '일상 대화' },
    { id: 'opic',  name: 'OPIc 연결 표현' }
  ],
  phrases: [
    { id: 'g1', cat: 'greet', ko: '안녕하세요, GST 서비스 엔지니어입니다.', zh: '您好，我是GST的服務工程師。', zhp: 'Nín hǎo, wǒ shì GST de fúwù gōngchéngshī.', zs: '您好，我是GST的服务工程师。', en: "Hello, I'm a service engineer from GST.", ja: 'こんにちは、GSTのサービスエンジニアです。', jar: 'Konnichiwa, GST no sābisu enjinia desu.' },
    { id: 'g2', cat: 'greet', ko: '오늘은 정기 점검(PM) 때문에 왔습니다.', zh: '我今天是來做定期保養的。', zhp: 'Wǒ jīntiān shì lái zuò dìngqí bǎoyǎng de.', zs: '我今天是来做定期维护的。', zsp: 'Wǒ jīntiān shì lái zuò dìngqī wéihù de.', en: "I'm here today for the scheduled PM.", ja: '本日は定期メンテナンスのために参りました。', jar: 'Honjitsu wa teiki mentenansu no tame ni mairimashita.' },
    { id: 'g3', cat: 'greet', ko: '담당 엔지니어분 계신가요?', zh: '請問負責的工程師在嗎？', zhp: 'Qǐngwèn fùzé de gōngchéngshī zài ma?', zs: '请问负责的工程师在吗？', en: 'Is the engineer in charge available?', ja: '担当の方はいらっしゃいますか。', jar: 'Tantō no kata wa irasshaimasu ka.' },
    { id: 'g4', cat: 'greet', ko: '잘 부탁드립니다.', zh: '請多多指教。', zhp: 'Qǐng duōduō zhǐjiào.', zs: '请多多关照。', zsp: 'Qǐng duōduō guānzhào.', en: 'Thank you for your support.', ja: 'よろしくお願いいたします。', jar: 'Yoroshiku onegai itashimasu.' },

    { id: 'a1', cat: 'alarm', ko: '메인 화염이 꺼졌습니다. 먼저 MFC 유량을 확인하겠습니다.', zh: '主火焰熄滅了，我們先檢查MFC流量。', zhp: 'Zhǔ huǒyàn xímiè le, wǒmen xiān jiǎnchá MFC liúliàng.', zs: '主火焰熄灭了，我们先检查MFC流量。', zsp: 'Zhǔ huǒyàn xīmiè le, wǒmen xiān jiǎnchá MFC liúliàng.', en: "The main flame went off. We'll check the MFC flow first.", ja: 'メインバーナーの火が消えました。まずMFCの流量を確認します。', jar: 'Mein bānā no hi ga kiemashita. Mazu MFC no ryūryō o kakunin shimasu.' },
    { id: 'a2', cat: 'alarm', ko: '어떤 알람이 떴는지 보여 주시겠어요?', zh: '可以讓我看一下是哪個警報嗎？', zhp: 'Kěyǐ ràng wǒ kàn yíxià shì nǎge jǐngbào ma?', zs: '可以让我看一下是哪个报警吗？', zsp: 'Kěyǐ ràng wǒ kàn yíxià shì nǎge bàojǐng ma?', en: 'Could you show me which alarm came up?', ja: 'どのアラームが出たか見せていただけますか。', jar: 'Dono arāmu ga deta ka misete itadakemasu ka.' },
    { id: 'a3', cat: 'alarm', ko: '알람이 언제부터 발생했나요?', zh: '這個警報是從什麼時候開始的？', zhp: 'Zhège jǐngbào shì cóng shénme shíhou kāishǐ de?', zs: '这个报警是从什么时候开始的？', zsp: 'Zhège bàojǐng shì cóng shénme shíhou kāishǐ de?', en: 'When did this alarm start?', ja: 'このアラームはいつから出ていますか。', jar: 'Kono arāmu wa itsu kara dete imasu ka.' },
    { id: 'a4', cat: 'alarm', ko: '같은 알람이 전에도 있었나요?', zh: '之前也發生過同樣的警報嗎？', zhp: 'Zhīqián yě fāshēng guò tóngyàng de jǐngbào ma?', zs: '之前也出现过同样的报警吗？', zsp: 'Zhīqián yě chūxiàn guò tóngyàng de bàojǐng ma?', en: 'Has the same alarm happened before?', ja: '以前にも同じアラームはありましたか。', jar: 'Izen ni mo onaji arāmu wa arimashita ka.' },
    { id: 'a5', cat: 'alarm', ko: '인렛 압력이 높습니다.', zh: '進氣口壓力偏高。', zhp: 'Jìnqìkǒu yālì piān gāo.', zs: '进气口压力偏高。', en: 'The inlet pressure is high.', ja: 'インレットの圧力が高いです。', jar: 'Inretto no atsuryoku ga takai desu.' },

    { id: 'w1', cat: 'ok', ko: '지금 설비를 세우고 작업해도 될까요? 약 2시간 걸립니다.', zh: '現在可以停機作業嗎？大約需要兩個小時。', zhp: 'Xiànzài kěyǐ tíngjī zuòyè ma? Dàyuē xūyào liǎng ge xiǎoshí.', zs: '现在可以停机作业吗？大约需要两个小时。', en: 'May we shut the unit down now? It will take about two hours.', ja: '今から停止して作業してもよろしいでしょうか。約2時間かかります。', jar: 'Ima kara teishi shite sagyō shite mo yoroshii deshō ka. Yaku ni-jikan kakarimasu.' },
    { id: 'w2', cat: 'ok', ko: '먼저 바이패스로 전환해도 될까요?', zh: '可以先切換到旁通嗎？', zhp: 'Kěyǐ xiān qiēhuàn dào pángtōng ma?', zs: '可以先切换到旁路吗？', zsp: 'Kěyǐ xiān qiēhuàn dào pánglù ma?', en: 'May we switch to bypass first?', ja: '先にバイパスに切り替えてもよろしいですか。', jar: 'Saki ni baipasu ni kirikaete mo yoroshii desu ka.' },
    { id: 'w3', cat: 'ok', ko: '작업 가능한 시간을 알려 주세요.', zh: '請告訴我們可以作業的時間。', zhp: 'Qǐng gàosù wǒmen kěyǐ zuòyè de shíjiān.', zs: '请告诉我们可以作业的时间。', en: 'Please let us know when we can work on it.', ja: '作業可能な時間を教えてください。', jar: 'Sagyō kanō na jikan o oshiete kudasai.' },
    { id: 'w4', cat: 'ok', ko: '내일 오전에 다시 와서 마무리하겠습니다.', zh: '我們明天上午會再來完成。', zhp: 'Wǒmen míngtiān shàngwǔ huì zài lái wánchéng.', zs: '我们明天上午会再来完成。', en: "We'll come back tomorrow morning to finish it.", ja: '明日の午前中にまた来て仕上げます。', jar: 'Ashita no gozenchū ni mata kite shiagemasu.' },

    { id: 's1', cat: 'safe', ko: '가스 라인은 잠갔습니까?', zh: '氣體管路已經關閉了嗎？', zhp: 'Qìtǐ guǎnlù yǐjīng guānbì le ma?', zs: '气体管路已经关闭了吗？', en: 'Has the gas line been shut off?', ja: 'ガスラインは閉めましたか。', jar: 'Gasu rain wa shimemashita ka.' },
    { id: 's2', cat: 'safe', ko: '잠금·표지(LOTO) 확인 부탁드립니다.', zh: '請確認上鎖掛牌。', zhp: 'Qǐng quèrèn shàngsuǒ guàpái.', zs: '请确认上锁挂牌。', en: 'Please confirm the lockout/tagout.', ja: 'ロックアウト・タグアウトの確認をお願いします。', jar: 'Rokkuauto taguauto no kakunin o onegai shimasu.' },
    { id: 's3', cat: 'safe', ko: '설비가 충분히 식을 때까지 기다리겠습니다.', zh: '我們等設備完全冷卻後再作業。', zhp: 'Wǒmen děng shèbèi wánquán lěngquè hòu zài zuòyè.', zs: '我们等设备完全冷却后再作业。', en: "We'll wait until the unit has cooled down.", ja: '装置が十分に冷えるまで待ちます。', jar: 'Sōchi ga jūbun ni hieru made machimasu.' },
    { id: 's4', cat: 'safe', ko: '보호구를 착용하고 들어가겠습니다.', zh: '我們會穿戴好防護具再進去。', zhp: 'Wǒmen huì chuāndài hǎo fánghùjù zài jìnqù.', zs: '我们会穿戴好防护用品再进去。', zsp: 'Wǒmen huì chuāndài hǎo fánghù yòngpǐn zài jìnqù.', en: "We'll put on protective gear before going in.", ja: '保護具を着用してから入ります。', jar: 'Hogogu o chakuyō shite kara hairimasu.' },

    { id: 'c1', cat: 'cause', ko: '근본 원인은 인렛의 파우더 적체였습니다.', zh: '根本原因是進氣口的粉塵堆積。', zhp: 'Gēnběn yuányīn shì jìnqìkǒu de fěnchén duījī.', zs: '根本原因是进气口的粉尘堆积。', en: 'The root cause was powder build-up in the inlet.', ja: '根本原因はインレットの粉体堆積でした。', jar: 'Konpon gen\'in wa inretto no funtai taiseki deshita.' },
    { id: 'c2', cat: 'cause', ko: 'MFC 고장으로 연료가 제대로 공급되지 않았습니다.', zh: '因為MFC故障，燃料供應不正常。', zhp: 'Yīnwèi MFC gùzhàng, ránliào gōngyìng bú zhèngcháng.', zs: '因为MFC故障，燃料供应不正常。', en: "Fuel wasn't supplied properly because the MFC failed.", ja: 'MFCの故障で燃料が正しく供給されませんでした。', jar: 'MFC no koshō de nenryō ga tadashiku kyōkyū saremasen deshita.' },
    { id: 'c3', cat: 'cause', ko: '노즐 커버가 막혀 있었습니다.', zh: '噴嘴蓋被堵住了。', zhp: 'Pēnzuǐ gài bèi dǔzhù le.', zs: '喷嘴盖被堵住了。', en: 'The nozzle cover was clogged.', ja: 'ノズルカバーが詰まっていました。', jar: 'Nozuru kabā ga tsumatte imashita.' },
    { id: 'c4', cat: 'cause', ko: '재발 방지를 위해 점검 주기를 줄이겠습니다.', zh: '為了防止再發生，我們會縮短保養週期。', zhp: 'Wèile fángzhǐ zài fāshēng, wǒmen huì suōduǎn bǎoyǎng zhōuqí.', zs: '为了防止再次发生，我们会缩短维护周期。', zsp: 'Wèile fángzhǐ zàicì fāshēng, wǒmen huì suōduǎn wéihù zhōuqī.', en: "To prevent recurrence, we'll shorten the maintenance interval.", ja: '再発防止のため、点検周期を短くします。', jar: 'Saihatsu bōshi no tame, tenken shūki o mijikaku shimasu.' },

    { id: 'r1', cat: 'done', ko: '노즐 커버 교체를 마쳤고, 정상 가동 중입니다.', zh: '噴嘴蓋已經更換完成，運轉正常。', zhp: 'Pēnzuǐ gài yǐjīng gēnghuàn wánchéng, yùnzhuǎn zhèngcháng.', zs: '喷嘴盖已经更换完成，运转正常。', en: 'The nozzle cover has been replaced and the unit is running normally.', ja: 'ノズルカバーの交換が完了し、正常に稼働しています。', jar: 'Nozuru kabā no kōkan ga kanryō shi, seijō ni kadō shite imasu.' },
    { id: 'r2', cat: 'done', ko: '한 시간 더 상태를 지켜보겠습니다.', zh: '我們會再觀察一個小時。', zhp: 'Wǒmen huì zài guānchá yí ge xiǎoshí.', zs: '我们会再观察一个小时。', en: "We'll monitor it for another hour.", ja: 'あと1時間様子を見ます。', jar: 'Ato ichi-jikan yōsu o mimasu.' },
    { id: 'r3', cat: 'done', ko: '알람은 해제했습니다.', zh: '警報已經解除了。', zhp: 'Jǐngbào yǐjīng jiěchú le.', zs: '报警已经解除了。', zsp: 'Bàojǐng yǐjīng jiěchú le.', en: 'The alarm has been cleared.', ja: 'アラームは解除しました。', jar: 'Arāmu wa kaijo shimashita.' },
    { id: 'r4', cat: 'done', ko: '보고서는 오늘 중으로 메일로 보내드리겠습니다.', zh: '報告今天之內會用email寄給您。', zhp: 'Bàogào jīntiān zhīnèi huì yòng email jì gěi nín.', zs: '报告今天之内会用邮件发给您。', zsp: 'Bàogào jīntiān zhīnèi huì yòng yóujiàn fā gěi nín.', en: "We'll email you the report by the end of today.", ja: '報告書は本日中にメールでお送りします。', jar: 'Hōkokusho wa honjitsuchū ni mēru de ookuri shimasu.' },

    { id: 'm1', cat: 'part', ko: '교체할 부품이 지금 재고에 없습니다.', zh: '要更換的零件目前沒有庫存。', zhp: 'Yào gēnghuàn de língjiàn mùqián méiyǒu kùcún.', zs: '要更换的零件目前没有库存。', en: 'The replacement part is out of stock right now.', ja: '交換部品が現在在庫切れです。', jar: 'Kōkan buhin ga genzai zaiko-gire desu.' },
    { id: 'm2', cat: 'part', ko: '부품은 다음 주 화요일에 도착할 예정입니다.', zh: '零件預計下週二到貨。', zhp: 'Língjiàn yùjì xià zhōu\'èr dàohuò.', zs: '零件预计下周二到货。', en: 'The part is expected to arrive next Tuesday.', ja: '部品は来週火曜日に届く予定です。', jar: 'Buhin wa raishū kayōbi ni todoku yotei desu.' },
    { id: 'm3', cat: 'part', ko: '보증 기간이 끝나 이번 작업은 유상으로 진행됩니다.', zh: '保固期已過，這次需要付費處理。', zhp: 'Bǎogù qī yǐ guò, zhè cì xūyào fùfèi chǔlǐ.', zs: '已经过了保修期，这次需要付费维修。', zsp: 'Yǐjīng guò le bǎoxiūqī, zhè cì xūyào fùfèi wéixiū.', en: 'The warranty has ended, so this will be a paid service.', ja: '保証期間が終了したため、今回は有償での対応になります。', jar: 'Hoshō kikan ga shūryō shita tame, konkai wa yūshō de no taiō ni narimasu.' },
    { id: 'm4', cat: 'part', ko: '견적서를 보내드리겠습니다.', zh: '我們會把報價單寄給您。', zhp: 'Wǒmen huì bǎ bàojiàdān jì gěi nín.', zs: '我们会把报价单发给您。', zsp: 'Wǒmen huì bǎ bàojiàdān fā gěi nín.', en: "We'll send you a quotation.", ja: 'お見積書をお送りします。', jar: 'Omitsumorisho o ookuri shimasu.' },

    { id: 'x1', cat: 'sorry', ko: '오래 기다리게 해서 죄송합니다.', zh: '不好意思，讓您久等了。', zhp: 'Bù hǎoyìsi, ràng nín jiǔ děng le.', zs: '不好意思，让您久等了。', en: 'Sorry to keep you waiting.', ja: 'お待たせして申し訳ありません。', jar: 'Omatase shite mōshiwake arimasen.' },
    { id: 'x2', cat: 'sorry', ko: '다시 한 번 말씀해 주시겠어요?', zh: '可以請您再說一次嗎？', zhp: 'Kěyǐ qǐng nín zài shuō yí cì ma?', zs: '可以请您再说一次吗？', en: 'Could you say that again, please?', ja: 'もう一度おっしゃっていただけますか。', jar: 'Mō ichido osshatte itadakemasu ka.' },
    { id: 'x3', cat: 'sorry', ko: '조금만 천천히 말씀해 주세요.', zh: '可以請您說慢一點嗎？', zhp: 'Kěyǐ qǐng nín shuō màn yìdiǎn ma?', zs: '可以请您说慢一点吗？', en: 'Could you speak a little more slowly?', ja: 'もう少しゆっくり話していただけますか。', jar: 'Mō sukoshi yukkuri hanashite itadakemasu ka.' },
    { id: 'x4', cat: 'sorry', ko: '확인하고 바로 연락드리겠습니다.', zh: '我確認之後馬上跟您聯絡。', zhp: 'Wǒ quèrèn zhīhòu mǎshàng gēn nín liánluò.', zs: '我确认之后马上跟您联系。', zsp: 'Wǒ quèrèn zhīhòu mǎshàng gēn nín liánxì.', en: "I'll check and get back to you right away.", ja: '確認してすぐにご連絡します。', jar: 'Kakunin shite sugu ni go-renraku shimasu.' },

    { id: 'd1', cat: 'daily', ko: '처음 뵙겠습니다. 한국에서 왔습니다.', zh: '很高興認識你，我是從韓國來的。', zhp: 'Hěn gāoxìng rènshi nǐ, wǒ shì cóng Hánguó lái de.', zs: '很高兴认识你，我是从韩国来的。', en: "Nice to meet you. I'm from Korea.", ja: 'はじめまして。韓国から来ました。', jar: 'Hajimemashite. Kankoku kara kimashita.' },
    { id: 'd2', cat: 'daily', ko: '주말에는 보통 가족과 시간을 보냅니다.', zh: '我週末通常跟家人一起過。', zhp: 'Wǒ zhōumò tōngcháng gēn jiārén yìqǐ guò.', zs: '我周末通常跟家人一起过。', en: 'On weekends, I usually spend time with my family.', ja: '週末はたいてい家族と過ごします。', jar: 'Shūmatsu wa taitei kazoku to sugoshimasu.' },
    { id: 'd3', cat: 'daily', ko: '이거 하나 주세요.', zh: '請給我一個這個。', zhp: 'Qǐng gěi wǒ yí ge zhège.', zs: '请给我一个这个。', en: "I'll have one of these, please.", ja: 'これを一つください。', jar: 'Kore o hitotsu kudasai.' },
    { id: 'd4', cat: 'daily', ko: '매운 음식도 잘 먹어요.', zh: '我很能吃辣。', zhp: 'Wǒ hěn néng chī là.', zs: '我很能吃辣。', en: 'I can handle spicy food.', ja: '辛い物も大丈夫です。', jar: 'Karai mono mo daijōbu desu.' },
    { id: 'd5', cat: 'daily', ko: '이 근처에 맛있는 식당 있어요?', zh: '這附近有好吃的餐廳嗎？', zhp: 'Zhè fùjìn yǒu hǎochī de cāntīng ma?', zs: '这附近有好吃的餐厅吗？', en: 'Is there a good restaurant around here?', ja: 'この近くにおいしいお店はありますか。', jar: 'Kono chikaku ni oishii omise wa arimasu ka.' },
    { id: 'd6', cat: 'daily', ko: '역까지 어떻게 가요?', zh: '請問到車站怎麼走？', zhp: 'Qǐngwèn dào chēzhàn zěnme zǒu?', zs: '请问到车站怎么走？', en: 'How do I get to the station?', ja: '駅までどうやって行けばいいですか。', jar: 'Eki made dō yatte ikeba ii desu ka.' },
    { id: 'd7', cat: 'daily', ko: '카드로 계산해도 돼요?', zh: '可以刷卡嗎？', zhp: 'Kěyǐ shuākǎ ma?', zs: '可以刷卡吗？还是扫码？', zsp: 'Kěyǐ shuākǎ ma? Háishi sǎomǎ?', en: 'Can I pay by card?', ja: 'カードで払えますか。', jar: 'Kādo de haraemasu ka.' },
    { id: 'd8', cat: 'daily', ko: '요즘 날씨가 정말 덥네요.', zh: '最近天氣真的好熱喔。', zhp: 'Zuìjìn tiānqì zhēnde hǎo rè o.', zs: '最近天气真的好热啊。', zsp: 'Zuìjìn tiānqì zhēnde hǎo rè a.', en: "It's been really hot lately.", ja: '最近本当に暑いですね。', jar: 'Saikin hontō ni atsui desu ne.' },
    { id: 'd9', cat: 'daily', ko: '제 취미는 등산입니다.', zh: '我的興趣是爬山。', zhp: 'Wǒ de xìngqù shì pá shān.', zs: '我的爱好是爬山。', zsp: 'Wǒ de àihào shì pá shān.', en: 'My hobby is hiking.', ja: '趣味は登山です。', jar: 'Shumi wa tozan desu.' },
    { id: 'd10', cat: 'daily', ko: '다음에 같이 밥 먹어요.', zh: '下次一起吃飯吧。', zhp: 'Xià cì yìqǐ chīfàn ba.', zs: '下次一起吃饭吧。', en: "Let's grab a meal together next time.", ja: '今度一緒にご飯を食べましょう。', jar: 'Kondo issho ni gohan o tabemashō.' },

    { id: 'o1', cat: 'opic', ko: '음, 잠깐 생각해 볼게요.', zh: '嗯，讓我想一下。', zhp: 'Ēn, ràng wǒ xiǎng yíxià.', zs: '嗯，让我想一下。', en: 'Hmm, let me think for a second.', ja: 'えーと、ちょっと考えさせてください。', jar: 'Ēto, chotto kangaesasete kudasai.' },
    { id: 'o2', cat: 'opic', ko: '솔직히 말하면,', zh: '坦白說，', zhp: 'Tǎnbái shuō,', zs: '坦白说，', en: 'To be honest,', ja: '正直に言うと、', jar: 'Shōjiki ni iu to,' },
    { id: 'o3', cat: 'opic', ko: '그뿐만 아니라,', zh: '不只這樣，', zhp: 'Bù zhǐ zhèyàng,', zs: '不仅如此，', zsp: 'Bùjǐn rúcǐ,', en: 'On top of that,', ja: 'それだけでなく、', jar: 'Sore dake de naku,' },
    { id: 'o4', cat: 'opic', ko: '예를 들면,', zh: '舉例來說，', zhp: 'Jǔlì lái shuō,', zs: '举例来说，', en: 'For example,', ja: '例えば、', jar: 'Tatoeba,' },
    { id: 'o5', cat: 'opic', ko: '지금 생각해도 웃겨요.', zh: '現在想起來還是覺得很好笑。', zhp: 'Xiànzài xiǎng qǐlái háishi juéde hěn hǎoxiào.', zs: '现在想起来还是觉得很好笑。', en: 'Looking back, it still makes me laugh.', ja: '今思い出しても笑ってしまいます。', jar: 'Ima omoidashite mo waratte shimaimasu.' },
    { id: 'o6', cat: 'opic', ko: '결국 잘 해결됐어요.', zh: '最後問題順利解決了。', zhp: 'Zuìhòu wèntí shùnlì jiějué le.', zs: '最后问题顺利解决了。', en: 'In the end, everything worked out.', ja: '結局、うまく解決しました。', jar: 'Kekkyoku, umaku kaiketsu shimashita.' },
    { id: 'o7', cat: 'opic', ko: '예전과 비교하면 많이 달라졌어요.', zh: '跟以前比起來，改變很多。', zhp: 'Gēn yǐqián bǐ qǐlái, gǎibiàn hěn duō.', zs: '跟以前比起来，改变很多。', en: 'Compared to the past, things have changed a lot.', ja: '昔と比べると、ずいぶん変わりました。', jar: 'Mukashi to kuraberu to, zuibun kawarimashita.' },
    { id: 'o8', cat: 'opic', ko: '이상입니다.', zh: '就是這樣。', zhp: 'Jiù shì zhèyàng.', zs: '就是这样。', en: "That's about it.", ja: '以上です。', jar: 'Ijō desu.' }
  ],
  terms: [
    { id: 't01', ko: '스크러버', zh: '洗滌塔', zhp: 'xǐdí tǎ', zs: '洗涤塔', tipzs: '본토 현장에서도 그냥 «Scrubber» 또는 「尾气处理设备」(배기가스 처리 설비)라고 많이 부릅니다.', en: 'Scrubber', ja: 'スクラバー', jar: 'sukurabā', tip: '현장에서는 세 나라 모두 그냥 «Scrubber»라고도 많이 부릅니다.' },
    { id: 't02', ko: '버너', zh: '燃燒器', zhp: 'ránshāoqì', zs: '燃烧器', en: 'Burner', ja: 'バーナー', jar: 'bānā' },
    { id: 't03', ko: '노즐 커버', zh: '噴嘴蓋', zhp: 'pēnzuǐ gài', zs: '喷嘴盖', en: 'Nozzle cover', ja: 'ノズルカバー', jar: 'nozuru kabā' },
    { id: 't04', ko: '유량 제어기(MFC)', zh: '質量流量控制器', zhp: 'zhìliàng liúliàng kòngzhìqì', zs: '质量流量控制器', en: 'Mass flow controller', ja: 'マスフローコントローラ', jar: 'masu furō kontorōra', tip: '대부분 «MFC»라고 줄여 부릅니다.' },
    { id: 't05', ko: '정기 점검(PM)', zh: '定期保養', zhp: 'dìngqí bǎoyǎng', zs: '定期维护', zsp: 'dìngqī wéihù', tipzs: '본토는 「维护」·「保养」 둘 다 쓰고, 현장에서는 그냥 «PM»이라고도 합니다. 期는 본토에서 1성(qī).', en: 'Preventive maintenance', ja: '定期メンテナンス', jar: 'teiki mentenansu', tip: '대만은 「保養」, 일본은 「メンテ」로 줄여 말합니다.' },
    { id: 't06', ko: '고장 정비(BM)', zh: '故障維修', zhp: 'gùzhàng wéixiū', zs: '故障维修', en: 'Breakdown maintenance', ja: '故障対応', jar: 'koshō taiō' },
    { id: 't07', ko: '바이패스', zh: '旁通', zhp: 'pángtōng', zs: '旁路', zsp: 'pánglù', en: 'Bypass', ja: 'バイパス', jar: 'baipasu' },
    { id: 't08', ko: '알람', zh: '警報', zhp: 'jǐngbào', zs: '报警', zsp: 'bàojǐng', tipzs: '본토 설비 화면은 「报警」(또는 「告警」)가 많습니다. 알람을 «끄다»는 「消除报警」·「复位」.', en: 'Alarm', ja: 'アラーム', jar: 'arāmu', tip: '영어로 알람은 «고친다(repair)»가 아니라 «해제한다(clear)»입니다.' },
    { id: 't09', ko: '누수', zh: '漏水', zhp: 'lòushuǐ', zs: '漏水', en: 'Water leakage', ja: '水漏れ', jar: 'mizumore', tip: '일본어 「漏水(ろうすい)」도 있지만 현장 말은 「水漏れ」가 자연스럽습니다.' },
    { id: 't10', ko: '화염', zh: '火焰', zhp: 'huǒyàn', zs: '火焰', en: 'Flame', ja: '火炎', jar: 'kaen' },
    { id: 't11', ko: '압력', zh: '壓力', zhp: 'yālì', zs: '压力', en: 'Pressure', ja: '圧力', jar: 'atsuryoku' },
    { id: 't12', ko: '유량', zh: '流量', zhp: 'liúliàng', zs: '流量', en: 'Flow rate', ja: '流量', jar: 'ryūryō' },
    { id: 't13', ko: '배관', zh: '管路', zhp: 'guǎnlù', zs: '管路', en: 'Piping', ja: '配管', jar: 'haikan' },
    { id: 't14', ko: '밸브', zh: '閥門', zhp: 'fámén', zs: '阀门', en: 'Valve', ja: 'バルブ', jar: 'barubu' },
    { id: 't15', ko: '센서', zh: '感測器', zhp: 'gǎncèqì', zs: '传感器', zsp: 'chuángǎnqì', tipzs: '본토는 「传感器」, 대만은 「感測器」.', en: 'Sensor', ja: 'センサー', jar: 'sensā', tip: '대만은 「感測器」, 중국 본토는 「传感器」 — 대만 현장에서는 앞의 말을 씁니다.' },
    { id: 't16', ko: '펌프', zh: '幫浦', zhp: 'bāngpǔ', zs: '泵', zsp: 'bèng', tipzs: '본토는 「泵」(bèng) 한 글자, 대만은 「幫浦」.', en: 'Pump', ja: 'ポンプ', jar: 'ponpu', tip: '「幫浦」는 pump 를 소리로 옮긴 대만식 표현입니다(본토는 「泵」).' },
    { id: 't17', ko: '모터', zh: '馬達', zhp: 'mǎdá', zs: '电机', zsp: 'diànjī', tipzs: '「马达」도 통하지만 본토 현장에서는 「电机」를 많이 씁니다.', en: 'Motor', ja: 'モーター', jar: 'mōtā' },
    { id: 't18', ko: '스크레이퍼', zh: '刮刀', zhp: 'guādāo', zs: '刮刀', en: 'Scraper', ja: 'スクレーパー', jar: 'sukurēpā' },
    { id: 't19', ko: '파우더', zh: '粉塵', zhp: 'fěnchén', zs: '粉尘', en: 'Powder', ja: '粉体', jar: 'funtai' },
    { id: 't20', ko: 'O링', zh: 'O型環', zhp: 'O xíng huán', zs: 'O型圈', zsp: 'O xíng quān', en: 'O-ring', ja: 'Oリング', jar: 'ō ringu' },
    { id: 't21', ko: '교체', zh: '更換', zhp: 'gēnghuàn', zs: '更换', en: 'Replace', ja: '交換', jar: 'kōkan' },
    { id: 't22', ko: '점검', zh: '檢查', zhp: 'jiǎnchá', zs: '检查', en: 'Inspection', ja: '点検', jar: 'tenken' },
    { id: 't23', ko: '설비 정지', zh: '停機', zhp: 'tíngjī', zs: '停机', tipzs: '「关机」는 «전원을 끄다»로 들립니다. 작업을 위한 정지는 「停机」.', en: 'Shutdown', ja: '停止', jar: 'teishi', tip: '「關機」는 «전원을 끄다»로 들립니다. 작업을 위한 정지는 「停機」.' },
    { id: 't24', ko: '재고', zh: '庫存', zhp: 'kùcún', zs: '库存', en: 'Stock', ja: '在庫', jar: 'zaiko' },
    { id: 't25', ko: '견적', zh: '報價', zhp: 'bàojià', zs: '报价', en: 'Quotation', ja: '見積もり', jar: 'mitsumori' },
    { id: 't26', ko: '보증', zh: '保固', zhp: 'bǎogù', zs: '保修', zsp: 'bǎoxiū', tipzs: '본토는 「保修」, 대만은 「保固」.', en: 'Warranty', ja: '保証', jar: 'hoshō', tip: '대만은 「保固」, 본토는 「保修」.' },
    { id: 't27', ko: '유상', zh: '付費', zhp: 'fùfèi', zs: '付费', en: 'Paid (chargeable)', ja: '有償', jar: 'yūshō' },
    { id: 't28', ko: '잠금·표지(LOTO)', zh: '上鎖掛牌', zhp: 'shàngsuǒ guàpái', zs: '上锁挂牌', en: 'Lockout/tagout', ja: 'ロックアウト・タグアウト', jar: 'rokkuauto taguauto' },
    { id: 't29', ko: '배기', zh: '排氣', zhp: 'páiqì', zs: '排气', en: 'Exhaust', ja: '排気', jar: 'haiki' },
    { id: 't30', ko: '냉각수', zh: '冷卻水', zhp: 'lěngquè shuǐ', zs: '冷却水', en: 'Cooling water', ja: '冷却水', jar: 'reikyakusui' }
  ],
  scenarios: [
    { id: 'approve', group: 'work', name: '알람 후 작업 승인 받기', desc: '알람이 떴고 설비를 세워야 합니다. 상대는 라인이 바빠 정지를 꺼립니다.', role: "The customer's equipment engineer on shift. The production line is busy, so you are reluctant to allow a shutdown and ask how long it takes and whether bypass is possible." },
    { id: 'cause', group: 'work', name: '원인과 조치 설명하기', desc: '같은 알람이 다시 났습니다. 상대가 왜 또 고장인지 따집니다.', role: "The customer's facility manager. The same alarm happened again this month. You are unhappy and ask what the root cause is and what will prevent it next time." },
    { id: 'delay', group: 'work', name: '부품 입고 지연 양해 구하기', desc: '교체 부품이 늦어집니다. 상대가 언제 오느냐고 재촉합니다.', role: "The customer's engineer waiting for a replacement part. You want a firm arrival date and ask what happens in the meantime." },
    { id: 'entry', group: 'work', name: '팹 출입·안전 절차', desc: '작업 전에 출입 담당자가 절차를 확인합니다.', role: "The customer's safety / access control staff. You check the visitor's work permit, protective equipment and lockout/tagout before letting them work." },
    { id: 'paid', group: 'work', name: '유상 작업 안내하기', desc: '보증이 끝난 설비의 부품 교체를 유상으로 안내합니다.', role: "The customer's purchasing contact. You ask why this is chargeable now, how much it costs roughly, and when you will receive the quotation. Do not invent prices." },
    { id: 'phone', group: 'work', name: '전화로 상황 보고하기', desc: '야간 당직 엔지니어에게 현재 상황을 전화로 보고합니다.', role: "The customer's night-shift engineer on the phone. You ask short questions about the current status, the expected finish time, and whether the unit is safe to run." },
    { id: 'food', group: 'daily', name: '식당에서 주문하기', desc: '현지 식당에서 메뉴를 묻고 주문하고 계산합니다.', role: 'A friendly server at a local restaurant. Greet the customer, recommend a dish, ask about spice level and drinks, and later bring the bill.' },
    { id: 'taxi', group: 'daily', name: '택시 타기', desc: '숙소 주소를 말하고, 길이 막혀 시간을 묻습니다.', role: 'A taxi driver. Ask where the passenger is going, chat a little about traffic and the weather, and confirm how they will pay.' },
    { id: 'hotel', group: 'daily', name: '호텔 체크인·방 문제', desc: '체크인 뒤 방 에어컨이 고장 났습니다.', role: 'A hotel front desk clerk. Handle check-in, then a complaint that the air conditioner in the room is not working; offer options.' },
    { id: 'chat', group: 'daily', name: '현지 동료와 점심 수다', desc: '주말·가족·음식 이야기로 가볍게 대화합니다.', role: 'A friendly local colleague at lunch. Make small talk about the weekend, family, hobbies and local food; ask the learner questions back.' },
    { id: 'shop', group: 'daily', name: '가게에서 교환하기', desc: '산 옷의 치수가 맞지 않아 교환하려고 합니다.', role: 'A shop clerk. The customer wants to exchange clothes that do not fit; ask for the receipt and check sizes in stock.' },
    { id: 'opicx', group: 'opic', name: 'OPIc 면접관과 꼬리 질문', desc: '면접관이 일상 주제로 묻고 꼬리 질문을 이어 갑니다.', role: 'A friendly OPIc-style oral proficiency interviewer. Ask one everyday-life question at a time (home, hobbies, travel, work, past experiences) and follow up on what the learner says. Do not grade inside the reply.' }
  ],
  /* OPIc 형식(자기소개 · 묘사 · 습관 · 과거 경험 · 롤플레이 · 비교 · 이슈)을 따른 «연습용» 문제 — 실제 시험 문항이 아니다 */
  opicTypes: { intro:'자기소개', desc:'묘사', habit:'습관·취미', past:'과거 경험', rpask:'롤플레이 — 질문하기', rpfix:'롤플레이 — 문제 해결', comp:'비교·변화', issue:'의견·이슈' },
  opic: [
    { id: 'q01', type: 'intro', ko: '자기소개를 해 주세요.', en: "Let's start the interview. Please tell me a little about yourself.", zh: '我們開始吧。請簡單介紹一下你自己。', zs: '我们开始吧。请简单介绍一下你自己。', ja: 'それでは始めます。簡単に自己紹介をしてください。' },
    { id: 'q02', type: 'desc', ko: '사는 집을 묘사해 주세요. 가장 좋아하는 방은 어디인가요?', en: 'Describe your home. What does it look like, and what is your favorite room?', zh: '請描述一下你住的地方。你的家是什麼樣子？你最喜歡哪個房間？', zs: '请描述一下你住的地方。你的家是什么样子？你最喜欢哪个房间？', ja: 'あなたの住まいについて説明してください。どんな家で、一番好きな部屋はどこですか。' },
    { id: 'q03', type: 'desc', ko: '사는 동네를 소개해 주세요.', en: 'Tell me about your neighborhood. What is it like, and what do people usually do there?', zh: '請介紹一下你住的社區。那裡是什麼樣的地方？大家常在那裡做什麼？', zs: '请介绍一下你住的社区。那里是什么样的地方？大家常在那里做什么？', ja: 'あなたの住んでいる地域について話してください。どんな所で、人々はそこでよく何をしますか。' },
    { id: 'q04', type: 'habit', ko: '어떤 음악을 언제, 어디서 듣나요?', en: 'You said you like listening to music. What kind of music do you like, and when and where do you usually listen to it?', zh: '你說你喜歡聽音樂。你喜歡什麼類型的音樂？通常在什麼時候、什麼地方聽？', zs: '你说你喜欢听音乐。你喜欢什么类型的音乐？通常在什么时候、什么地方听？', ja: '音楽を聴くのが好きだそうですね。どんな音楽が好きで、いつ、どこでよく聴きますか。' },
    { id: 'q05', type: 'habit', ko: '자주 가는 공원에서 무엇을 하나요?', en: 'Tell me about a park you often go to. What do you usually do there, and who do you go with?', zh: '請說說你常去的公園。你通常在那裡做什麼？跟誰一起去？', zs: '请说说你常去的公园。你通常在那里做什么？跟谁一起去？', ja: 'よく行く公園について話してください。そこで普段何をして、誰と行きますか。' },
    { id: 'q06', type: 'habit', ko: '주말에 보통 무엇을 하나요? 지난 주말 이야기도.', en: 'What do you usually do on weekends? Tell me about last weekend in detail.', zh: '你週末通常做什麼？請詳細說說上個週末。', zs: '你周末通常做什么？请详细说说上个周末。', ja: '週末は普段何をしますか。先週末のことを詳しく話してください。' },
    { id: 'q07', type: 'past', ko: '기억에 남는 여행 이야기를 해 주세요.', en: 'Tell me about a memorable trip you took. Where did you go, who were you with, and what happened?', zh: '請說說一次讓你印象深刻的旅行。你去了哪裡？跟誰一起？發生了什麼事？', zs: '请说说一次让你印象深刻的旅行。你去了哪里？跟谁一起？发生了什么事？', ja: '印象に残っている旅行について話してください。どこへ、誰と行って、何がありましたか。' },
    { id: 'q08', type: 'past', ko: '여행 중 문제가 생겼던 경험과 해결 방법은?', en: 'Have you ever had a problem while traveling, like a delayed flight or a lost bag? Tell me what happened and how you dealt with it.', zh: '你旅行時遇過什麼問題嗎？像是班機延誤或行李遺失。請說說發生了什麼，你是怎麼處理的。', zs: '你旅行时遇过什么问题吗？像是班机延误或行李遗失。请说说发生了什么，你是怎么处理的。', ja: '旅行中に、飛行機の遅れや荷物の紛失などのトラブルにあったことはありますか。何があって、どう対処したか話してください。' },
    { id: 'q09', type: 'desc', ko: '회사에서 보내는 하루를 설명해 주세요.', en: 'Describe a typical day at your work. What do you usually do from morning to evening?', zh: '請描述你平常上班的一天。從早到晚你通常會做什麼？', zs: '请描述你平常上班的一天。从早到晚你通常会做什么？', ja: '仕事のある典型的な一日について説明してください。朝から夜まで普段何をしますか。' },
    { id: 'q10', type: 'desc', ko: '좋아하는 식당을 소개해 주세요.', en: 'Tell me about a restaurant you like. What kind of food do they serve, and why do you like it?', zh: '請介紹一家你喜歡的餐廳。那裡賣什麼樣的菜？你為什麼喜歡？', zs: '请介绍一家你喜欢的餐厅。那里卖什么样的菜？你为什么喜欢？', ja: '好きなレストランについて話してください。どんな料理があって、なぜ好きですか。' },
    { id: 'q11', type: 'rpask', ko: '(롤플레이) 집 근처 헬스장에 전화해 질문 서너 개 하기', en: "I'd like to give you a situation and ask you to act it out. You want to join a gym near your home. Call the gym and ask three or four questions about it.", zh: '我給你一個情境，請你演出來。你想參加家附近的健身房。請打電話過去，問三、四個問題。', zs: '我给你一个情景，请你演出来。你想办一张家附近健身房的会员卡。请打电话过去，问三、四个问题。', ja: 'ある状況を設定しますので、演じてください。家の近くのジムに入会したいと思っています。ジムに電話して、3つか4つ質問してください。' },
    { id: 'q12', type: 'rpfix', ko: '(롤플레이) 온라인으로 산 신발 치수가 잘못 왔다 — 전화해 해결책 제시', en: 'You bought a pair of shoes online, but the wrong size arrived. Call the store, explain the situation, and offer two or three solutions.', zh: '你在網路上買了一雙鞋，但寄來的尺寸不對。請打電話給店家說明情況，並提出兩三個解決方法。', zs: '你在网络上买了一双鞋，但寄来的尺寸不对。请打电话给店家说明情况，并提出两三个解决方法。', ja: 'ネットで靴を買いましたが、違うサイズが届きました。お店に電話して状況を説明し、解決策を2つか3つ提案してください。' },
    { id: 'q13', type: 'comp', ko: '10년 전과 비교해 스마트폰 쓰는 방식이 어떻게 변했나요?', en: 'How has the way people use smartphones changed compared to ten years ago? Give specific examples.', zh: '跟十年前比起來，大家使用手機的方式有什麼改變？請舉具體的例子。', zs: '跟十年前比起来，大家使用手机的方式有什么改变？请举具体的例子。', ja: '10年前と比べて、人々のスマートフォンの使い方はどう変わりましたか。具体的な例を挙げてください。' },
    { id: 'q14', type: 'issue', ko: '사람들은 스트레스를 어떻게 푸나요? 당신의 생각은?', en: 'Many people say they are too busy to rest. What do people in your country do to reduce stress, and what do you think about it?', zh: '很多人說自己忙到沒時間休息。在你的國家，大家怎麼紓解壓力？你對此有什麼看法？', zs: '很多人说自己忙到没时间休息。在你的国家，大家怎么缓解压力？你对此有什么看法？', ja: '多くの人が忙しくて休めないと言います。あなたの国の人たちはどうやってストレスを解消していますか。あなたはどう思いますか。' }
  ],
  /* 발음 기초 — 한국어 화자가 자주 틀리는 것만 */
  pronGuide: {
    zh: [
      { t: '성조 4개 + 경성', d: '같은 «마»도 높낮이로 뜻이 갈립니다. 1성 높고 평평 ˉ · 2성 아래에서 위로 ˊ · 3성 낮게 눌렀다 올림 ˇ · 4성 위에서 뚝 떨어짐 ˋ · 경성은 짧고 가볍게.', ex: '媽 麻 馬 罵', exp: 'mā má mǎ mà' },
      { t: '3성이 두 번 이어지면', d: '앞의 3성을 2성처럼 올려 읽습니다. 你好(nǐ hǎo)는 «니↗ 하오↘↗».', ex: '你好', exp: 'nǐ hǎo' },
      { t: '不·一 의 변신', d: '不 는 4성 앞에서 2성(bú shì), 一 는 4성 앞에서 2성(yí ge), 그 밖에서는 4성(yì qǐ).', ex: '不是 一個 一起', exp: 'bú shì yí ge yì qǐ' },
      { t: 'zh · ch · sh · r', d: '혀끝을 살짝 들어 입천장 쪽으로. 대만에서는 혀를 덜 말아 «즈·츠·스»에 가깝게 들립니다.', ex: '是 吃 日', exp: 'shì chī rì' },
      { t: 'z · c · s', d: '혀끝을 윗니 뒤에 대고 «쯔·츠·쓰». zh·ch·sh 와 헷갈리기 쉽습니다.', ex: '在 次 四', exp: 'zài cì sì' },
      { t: 'j · q · x 와 ü', d: 'j q x 뒤의 u 는 사실 ü(입술을 동그랗게 한 «위»). 「위」를 미끄러뜨리지 말고 한 번에.', ex: '去 學 女', exp: 'qù xué nǚ' },
      { t: '-n 과 -ng', d: '-n 은 혀끝이 윗잇몸에(안), -ng 는 혀 뒤가 올라감(앙). 뜻이 바뀝니다.', ex: '山 / 上', exp: 'shān / shàng' }
    ],
    zs: [
      { t: '성조 4개 + 경성', d: '같은 «마»도 높낮이로 뜻이 갈립니다. 1성 높고 평평 ˉ · 2성 아래에서 위로 ˊ · 3성 낮게 눌렀다 올림 ˇ · 4성 위에서 뚝 떨어짐 ˋ · 경성은 짧고 가볍게. 본토 말은 대만보다 경성(가볍게 읽는 글자)이 많습니다.', ex: '妈 麻 马 骂', exp: 'mā má mǎ mà' },
      { t: '3성이 두 번 이어지면', d: '앞의 3성을 2성처럼 올려 읽습니다. 你好(nǐ hǎo)는 «니↗ 하오↘↗».', ex: '你好', exp: 'nǐ hǎo' },
      { t: '不·一 의 변신', d: '不 는 4성 앞에서 2성(bú shì), 一 는 4성 앞에서 2성(yí ge), 그 밖에서는 4성(yì qǐ).', ex: '不是 一个 一起', exp: 'bú shì yí ge yì qǐ' },
      { t: 'zh · ch · sh · r', d: '혀끝을 들어 입천장 쪽으로 말아 올립니다. 본토 표준어는 대만보다 혀를 더 분명히 말아, z·c·s 와 확실히 다르게 들립니다.', ex: '是 吃 日', exp: 'shì chī rì' },
      { t: 'z · c · s', d: '혀끝을 윗니 뒤에 대고 «쯔·츠·쓰». zh·ch·sh 와 헷갈리기 쉽습니다.', ex: '在 次 四', exp: 'zài cì sì' },
      { t: 'j · q · x 와 ü', d: 'j q x 뒤의 u 는 사실 ü(입술을 동그랗게 한 «위»). 「위」를 미끄러뜨리지 말고 한 번에.', ex: '去 学 女', exp: 'qù xué nǚ' },
      { t: '儿化 — 말끝의 -r', d: '베이징 등 북방에서는 낱말 끝에 儿(-r)을 붙여 혀를 말며 읽습니다. 몰라도 통하지만 들을 때 알아 두면 좋습니다.', ex: '一点儿 哪儿', exp: 'yìdiǎnr nǎr' },
      { t: '대만과 읽는 법이 다른 글자', d: '같은 글자도 본토와 대만이 성조를 다르게 읽는 것이 있습니다. 星期 xīngqī(대만 xīngqí) · 垃圾 lājī(대만 lèsè) · 和 hé(대만 hàn 으로도). 본토 사람과는 본토 읽기로.', ex: '星期 垃圾', exp: 'xīngqī lājī' }
    ],
    ja: [
      { t: '모든 글자는 같은 길이(박자)', d: '일본어는 글자 하나가 한 박자입니다. 「ん」「っ」「ー」도 각각 한 박자를 차지합니다.', ex: 'にっぽん', exp: 'nippon' },
      { t: '장음 ー', d: '길게 끌지 않으면 다른 말이 됩니다. おばさん(아주머니) / おばあさん(할머니).', ex: 'おばさん おばあさん', exp: 'obasan / obāsan' },
      { t: '촉음 っ', d: '한 박자 멈췄다가 다음 소리를 냅니다. 받침 «ㅅ»처럼 보이지만 실제로는 «쉼»입니다.', ex: 'きって', exp: 'kitte' },
      { t: 'つ 와 ず', d: 'つ는 «쓰»와 «츠» 사이, ず는 «즈». «추»나 «주»로 읽지 않습니다.', ex: 'つくえ ちず', exp: 'tsukue chizu' },
      { t: 'か와 が', d: '말 앞의 か는 약한 «카»(한국어 ㄱ보다 숨이 섞임), が는 성대가 울리는 «가». 「金(きん)」과 「銀(ぎん)」이 갈립니다.', ex: 'きん ぎん', exp: 'kin / gin' },
      { t: '높낮이 억양', d: '세게가 아니라 높고 낮게. はし는 높낮이로 «다리/젓가락»이 갈립니다. 듣기로 익히세요.', ex: '橋 箸', exp: 'hashi' }
    ],
    en: [
      { t: '강세 — 어디를 세게', d: '영어는 강세가 틀리면 못 알아듣습니다. reˈplace · ˈrecord(명사)/reˈcord(동사). 강세 음절을 길고 크게.', ex: 'replace, record', exp: 're-PLACE / RE-cord · re-CORD' },
      { t: '끝자음에 «으»를 붙이지 않기', d: 'desk 는 «데스크»가 아니라 «데슥» 하고 닫듯이. 끝소리를 살리되 모음을 더하지 않습니다.', ex: 'desk, check, part', exp: '' },
      { t: '이어 읽기(연음)', d: '자음으로 끝나고 모음으로 시작하면 붙여 읽습니다. check it out → «체키라웃».', ex: 'check it out', exp: '' },
      { t: 'r 과 l', d: 'r 은 혀가 어디에도 닿지 않게 뒤로 말고, l 은 혀끝을 윗잇몸에 댑니다.', ex: 'light / right', exp: '' },
      { t: 'f · v · th', d: 'f·v 는 윗니로 아랫입술을 살짝 물고, th 는 혀끝을 이 사이로. «프/브/쓰»로 바꾸지 않습니다.', ex: 'five, very, three', exp: '' },
      { t: '짧은 모음 / 긴 모음', d: 'ship 과 sheep, full 과 fool. 길이와 입 모양이 다릅니다.', ex: 'ship / sheep', exp: '' }
    ]
  }
};
