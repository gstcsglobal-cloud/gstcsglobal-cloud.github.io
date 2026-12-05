/* ============================================================================
   CS 현장 언어 부스터 — 기본 표현·용어·대화 상황 (v213)
   ⚠ 실데이터를 넣지 않는다(공개 저장소) — 고객사·사람·설비 이름 없이 현장 «말투»만 담는다.
   표현을 더하려면 아래 배열에 한 줄을 더한다. id 는 바꾸지 말 것 — 학습 기록(상자·복습일)이 id 로 매어 있다.
   zh = 대만 화어(번체) · zhp = 병음 · ja = 일본어 · jar = 로마자 · en = 영어
   ============================================================================ */
window.LINGO = {
  cats: [
    { id: 'greet', name: '인사·소개' },
    { id: 'alarm', name: '알람·고장 설명' },
    { id: 'ok',    name: '작업 승인·일정' },
    { id: 'safe',  name: '안전·출입' },
    { id: 'cause', name: '원인·조치 설명' },
    { id: 'done',  name: '결과 보고' },
    { id: 'part',  name: '부품·견적' },
    { id: 'sorry', name: '양해·되묻기' }
  ],
  phrases: [
    { id: 'g1', cat: 'greet', ko: '안녕하세요, GST 서비스 엔지니어입니다.', zh: '您好，我是GST的服務工程師。', zhp: 'Nín hǎo, wǒ shì GST de fúwù gōngchéngshī.', en: "Hello, I'm a service engineer from GST.", ja: 'こんにちは、GSTのサービスエンジニアです。', jar: 'Konnichiwa, GST no sābisu enjinia desu.' },
    { id: 'g2', cat: 'greet', ko: '오늘은 정기 점검(PM) 때문에 왔습니다.', zh: '我今天是來做定期保養的。', zhp: 'Wǒ jīntiān shì lái zuò dìngqí bǎoyǎng de.', en: "I'm here today for the scheduled PM.", ja: '本日は定期メンテナンスのために参りました。', jar: 'Honjitsu wa teiki mentenansu no tame ni mairimashita.' },
    { id: 'g3', cat: 'greet', ko: '담당 엔지니어분 계신가요?', zh: '請問負責的工程師在嗎？', zhp: 'Qǐngwèn fùzé de gōngchéngshī zài ma?', en: 'Is the engineer in charge available?', ja: '担当の方はいらっしゃいますか。', jar: 'Tantō no kata wa irasshaimasu ka.' },
    { id: 'g4', cat: 'greet', ko: '잘 부탁드립니다.', zh: '請多多指教。', zhp: 'Qǐng duōduō zhǐjiào.', en: 'Thank you for your support.', ja: 'よろしくお願いいたします。', jar: 'Yoroshiku onegai itashimasu.' },

    { id: 'a1', cat: 'alarm', ko: '메인 화염이 꺼졌습니다. 먼저 MFC 유량을 확인하겠습니다.', zh: '主火焰熄滅了，我們先檢查MFC流量。', zhp: 'Zhǔ huǒyàn xímiè le, wǒmen xiān jiǎnchá MFC liúliàng.', en: "The main flame went off. We'll check the MFC flow first.", ja: 'メインバーナーの火が消えました。まずMFCの流量を確認します。', jar: 'Mein bānā no hi ga kiemashita. Mazu MFC no ryūryō o kakunin shimasu.' },
    { id: 'a2', cat: 'alarm', ko: '어떤 알람이 떴는지 보여 주시겠어요?', zh: '可以讓我看一下是哪個警報嗎？', zhp: 'Kěyǐ ràng wǒ kàn yíxià shì nǎge jǐngbào ma?', en: 'Could you show me which alarm came up?', ja: 'どのアラームが出たか見せていただけますか。', jar: 'Dono arāmu ga deta ka misete itadakemasu ka.' },
    { id: 'a3', cat: 'alarm', ko: '알람이 언제부터 발생했나요?', zh: '這個警報是從什麼時候開始的？', zhp: 'Zhège jǐngbào shì cóng shénme shíhou kāishǐ de?', en: 'When did this alarm start?', ja: 'このアラームはいつから出ていますか。', jar: 'Kono arāmu wa itsu kara dete imasu ka.' },
    { id: 'a4', cat: 'alarm', ko: '같은 알람이 전에도 있었나요?', zh: '之前也發生過同樣的警報嗎？', zhp: 'Zhīqián yě fāshēng guò tóngyàng de jǐngbào ma?', en: 'Has the same alarm happened before?', ja: '以前にも同じアラームはありましたか。', jar: 'Izen ni mo onaji arāmu wa arimashita ka.' },
    { id: 'a5', cat: 'alarm', ko: '인렛 압력이 높습니다.', zh: '進氣口壓力偏高。', zhp: 'Jìnqìkǒu yālì piān gāo.', en: 'The inlet pressure is high.', ja: 'インレットの圧力が高いです。', jar: 'Inretto no atsuryoku ga takai desu.' },

    { id: 'w1', cat: 'ok', ko: '지금 설비를 세우고 작업해도 될까요? 약 2시간 걸립니다.', zh: '現在可以停機作業嗎？大約需要兩個小時。', zhp: 'Xiànzài kěyǐ tíngjī zuòyè ma? Dàyuē xūyào liǎng ge xiǎoshí.', en: 'May we shut the unit down now? It will take about two hours.', ja: '今から停止して作業してもよろしいでしょうか。約2時間かかります。', jar: 'Ima kara teishi shite sagyō shite mo yoroshii deshō ka. Yaku ni-jikan kakarimasu.' },
    { id: 'w2', cat: 'ok', ko: '먼저 바이패스로 전환해도 될까요?', zh: '可以先切換到旁通嗎？', zhp: 'Kěyǐ xiān qiēhuàn dào pángtōng ma?', en: 'May we switch to bypass first?', ja: '先にバイパスに切り替えてもよろしいですか。', jar: 'Saki ni baipasu ni kirikaete mo yoroshii desu ka.' },
    { id: 'w3', cat: 'ok', ko: '작업 가능한 시간을 알려 주세요.', zh: '請告訴我們可以作業的時間。', zhp: 'Qǐng gàosù wǒmen kěyǐ zuòyè de shíjiān.', en: 'Please let us know when we can work on it.', ja: '作業可能な時間を教えてください。', jar: 'Sagyō kanō na jikan o oshiete kudasai.' },
    { id: 'w4', cat: 'ok', ko: '내일 오전에 다시 와서 마무리하겠습니다.', zh: '我們明天上午會再來完成。', zhp: 'Wǒmen míngtiān shàngwǔ huì zài lái wánchéng.', en: "We'll come back tomorrow morning to finish it.", ja: '明日の午前中にまた来て仕上げます。', jar: 'Ashita no gozenchū ni mata kite shiagemasu.' },

    { id: 's1', cat: 'safe', ko: '가스 라인은 잠갔습니까?', zh: '氣體管路已經關閉了嗎？', zhp: 'Qìtǐ guǎnlù yǐjīng guānbì le ma?', en: 'Has the gas line been shut off?', ja: 'ガスラインは閉めましたか。', jar: 'Gasu rain wa shimemashita ka.' },
    { id: 's2', cat: 'safe', ko: '잠금·표지(LOTO) 확인 부탁드립니다.', zh: '請確認上鎖掛牌。', zhp: 'Qǐng quèrèn shàngsuǒ guàpái.', en: 'Please confirm the lockout/tagout.', ja: 'ロックアウト・タグアウトの確認をお願いします。', jar: 'Rokkuauto taguauto no kakunin o onegai shimasu.' },
    { id: 's3', cat: 'safe', ko: '설비가 충분히 식을 때까지 기다리겠습니다.', zh: '我們等設備完全冷卻後再作業。', zhp: 'Wǒmen děng shèbèi wánquán lěngquè hòu zài zuòyè.', en: "We'll wait until the unit has cooled down.", ja: '装置が十分に冷えるまで待ちます。', jar: 'Sōchi ga jūbun ni hieru made machimasu.' },
    { id: 's4', cat: 'safe', ko: '보호구를 착용하고 들어가겠습니다.', zh: '我們會穿戴好防護具再進去。', zhp: 'Wǒmen huì chuāndài hǎo fánghùjù zài jìnqù.', en: "We'll put on protective gear before going in.", ja: '保護具を着用してから入ります。', jar: 'Hogogu o chakuyō shite kara hairimasu.' },

    { id: 'c1', cat: 'cause', ko: '근본 원인은 인렛의 파우더 적체였습니다.', zh: '根本原因是進氣口的粉塵堆積。', zhp: 'Gēnběn yuányīn shì jìnqìkǒu de fěnchén duījī.', en: 'The root cause was powder build-up in the inlet.', ja: '根本原因はインレットの粉体堆積でした。', jar: 'Konpon gen\'in wa inretto no funtai taiseki deshita.' },
    { id: 'c2', cat: 'cause', ko: 'MFC 고장으로 연료가 제대로 공급되지 않았습니다.', zh: '因為MFC故障，燃料供應不正常。', zhp: 'Yīnwèi MFC gùzhàng, ránliào gōngyìng bú zhèngcháng.', en: "Fuel wasn't supplied properly because the MFC failed.", ja: 'MFCの故障で燃料が正しく供給されませんでした。', jar: 'MFC no koshō de nenryō ga tadashiku kyōkyū saremasen deshita.' },
    { id: 'c3', cat: 'cause', ko: '노즐 커버가 막혀 있었습니다.', zh: '噴嘴蓋被堵住了。', zhp: 'Pēnzuǐ gài bèi dǔzhù le.', en: 'The nozzle cover was clogged.', ja: 'ノズルカバーが詰まっていました。', jar: 'Nozuru kabā ga tsumatte imashita.' },
    { id: 'c4', cat: 'cause', ko: '재발 방지를 위해 점검 주기를 줄이겠습니다.', zh: '為了防止再發生，我們會縮短保養週期。', zhp: 'Wèile fángzhǐ zài fāshēng, wǒmen huì suōduǎn bǎoyǎng zhōuqí.', en: "To prevent recurrence, we'll shorten the maintenance interval.", ja: '再発防止のため、点検周期を短くします。', jar: 'Saihatsu bōshi no tame, tenken shūki o mijikaku shimasu.' },

    { id: 'r1', cat: 'done', ko: '노즐 커버 교체를 마쳤고, 정상 가동 중입니다.', zh: '噴嘴蓋已經更換完成，運轉正常。', zhp: 'Pēnzuǐ gài yǐjīng gēnghuàn wánchéng, yùnzhuǎn zhèngcháng.', en: 'The nozzle cover has been replaced and the unit is running normally.', ja: 'ノズルカバーの交換が完了し、正常に稼働しています。', jar: 'Nozuru kabā no kōkan ga kanryō shi, seijō ni kadō shite imasu.' },
    { id: 'r2', cat: 'done', ko: '한 시간 더 상태를 지켜보겠습니다.', zh: '我們會再觀察一個小時。', zhp: 'Wǒmen huì zài guānchá yí ge xiǎoshí.', en: "We'll monitor it for another hour.", ja: 'あと1時間様子を見ます。', jar: 'Ato ichi-jikan yōsu o mimasu.' },
    { id: 'r3', cat: 'done', ko: '알람은 해제했습니다.', zh: '警報已經解除了。', zhp: 'Jǐngbào yǐjīng jiěchú le.', en: 'The alarm has been cleared.', ja: 'アラームは解除しました。', jar: 'Arāmu wa kaijo shimashita.' },
    { id: 'r4', cat: 'done', ko: '보고서는 오늘 중으로 메일로 보내드리겠습니다.', zh: '報告今天之內會用email寄給您。', zhp: 'Bàogào jīntiān zhīnèi huì yòng email jì gěi nín.', en: "We'll email you the report by the end of today.", ja: '報告書は本日中にメールでお送りします。', jar: 'Hōkokusho wa honjitsuchū ni mēru de ookuri shimasu.' },

    { id: 'm1', cat: 'part', ko: '교체할 부품이 지금 재고에 없습니다.', zh: '要更換的零件目前沒有庫存。', zhp: 'Yào gēnghuàn de língjiàn mùqián méiyǒu kùcún.', en: 'The replacement part is out of stock right now.', ja: '交換部品が現在在庫切れです。', jar: 'Kōkan buhin ga genzai zaiko-gire desu.' },
    { id: 'm2', cat: 'part', ko: '부품은 다음 주 화요일에 도착할 예정입니다.', zh: '零件預計下週二到貨。', zhp: 'Língjiàn yùjì xià zhōu\'èr dàohuò.', en: 'The part is expected to arrive next Tuesday.', ja: '部品は来週火曜日に届く予定です。', jar: 'Buhin wa raishū kayōbi ni todoku yotei desu.' },
    { id: 'm3', cat: 'part', ko: '보증 기간이 끝나 이번 작업은 유상으로 진행됩니다.', zh: '保固期已過，這次需要付費處理。', zhp: 'Bǎogù qī yǐ guò, zhè cì xūyào fùfèi chǔlǐ.', en: 'The warranty has ended, so this will be a paid service.', ja: '保証期間が終了したため、今回は有償での対応になります。', jar: 'Hoshō kikan ga shūryō shita tame, konkai wa yūshō de no taiō ni narimasu.' },
    { id: 'm4', cat: 'part', ko: '견적서를 보내드리겠습니다.', zh: '我們會把報價單寄給您。', zhp: 'Wǒmen huì bǎ bàojiàdān jì gěi nín.', en: "We'll send you a quotation.", ja: 'お見積書をお送りします。', jar: 'Omitsumorisho o ookuri shimasu.' },

    { id: 'x1', cat: 'sorry', ko: '오래 기다리게 해서 죄송합니다.', zh: '不好意思，讓您久等了。', zhp: 'Bù hǎoyìsi, ràng nín jiǔ děng le.', en: 'Sorry to keep you waiting.', ja: 'お待たせして申し訳ありません。', jar: 'Omatase shite mōshiwake arimasen.' },
    { id: 'x2', cat: 'sorry', ko: '다시 한 번 말씀해 주시겠어요?', zh: '可以請您再說一次嗎？', zhp: 'Kěyǐ qǐng nín zài shuō yí cì ma?', en: 'Could you say that again, please?', ja: 'もう一度おっしゃっていただけますか。', jar: 'Mō ichido osshatte itadakemasu ka.' },
    { id: 'x3', cat: 'sorry', ko: '조금만 천천히 말씀해 주세요.', zh: '可以請您說慢一點嗎？', zhp: 'Kěyǐ qǐng nín shuō màn yìdiǎn ma?', en: 'Could you speak a little more slowly?', ja: 'もう少しゆっくり話していただけますか。', jar: 'Mō sukoshi yukkuri hanashite itadakemasu ka.' },
    { id: 'x4', cat: 'sorry', ko: '확인하고 바로 연락드리겠습니다.', zh: '我確認之後馬上跟您聯絡。', zhp: 'Wǒ quèrèn zhīhòu mǎshàng gēn nín liánluò.', en: "I'll check and get back to you right away.", ja: '確認してすぐにご連絡します。', jar: 'Kakunin shite sugu ni go-renraku shimasu.' }
  ],
  terms: [
    { id: 't01', ko: '스크러버', zh: '洗滌塔', zhp: 'xǐdí tǎ', en: 'Scrubber', ja: 'スクラバー', jar: 'sukurabā', tip: '현장에서는 세 나라 모두 그냥 «Scrubber»라고도 많이 부릅니다.' },
    { id: 't02', ko: '버너', zh: '燃燒器', zhp: 'ránshāoqì', en: 'Burner', ja: 'バーナー', jar: 'bānā' },
    { id: 't03', ko: '노즐 커버', zh: '噴嘴蓋', zhp: 'pēnzuǐ gài', en: 'Nozzle cover', ja: 'ノズルカバー', jar: 'nozuru kabā' },
    { id: 't04', ko: '유량 제어기(MFC)', zh: '質量流量控制器', zhp: 'zhìliàng liúliàng kòngzhìqì', en: 'Mass flow controller', ja: 'マスフローコントローラ', jar: 'masu furō kontorōra', tip: '대부분 «MFC»라고 줄여 부릅니다.' },
    { id: 't05', ko: '정기 점검(PM)', zh: '定期保養', zhp: 'dìngqí bǎoyǎng', en: 'Preventive maintenance', ja: '定期メンテナンス', jar: 'teiki mentenansu', tip: '대만은 「保養」, 일본은 「メンテ」로 줄여 말합니다.' },
    { id: 't06', ko: '고장 정비(BM)', zh: '故障維修', zhp: 'gùzhàng wéixiū', en: 'Breakdown maintenance', ja: '故障対応', jar: 'koshō taiō' },
    { id: 't07', ko: '바이패스', zh: '旁通', zhp: 'pángtōng', en: 'Bypass', ja: 'バイパス', jar: 'baipasu' },
    { id: 't08', ko: '알람', zh: '警報', zhp: 'jǐngbào', en: 'Alarm', ja: 'アラーム', jar: 'arāmu', tip: '영어로 알람은 «고친다(repair)»가 아니라 «해제한다(clear)»입니다.' },
    { id: 't09', ko: '누수', zh: '漏水', zhp: 'lòushuǐ', en: 'Water leakage', ja: '水漏れ', jar: 'mizumore', tip: '일본어 「漏水(ろうすい)」도 있지만 현장 말은 「水漏れ」가 자연스럽습니다.' },
    { id: 't10', ko: '화염', zh: '火焰', zhp: 'huǒyàn', en: 'Flame', ja: '火炎', jar: 'kaen' },
    { id: 't11', ko: '압력', zh: '壓力', zhp: 'yālì', en: 'Pressure', ja: '圧力', jar: 'atsuryoku' },
    { id: 't12', ko: '유량', zh: '流量', zhp: 'liúliàng', en: 'Flow rate', ja: '流量', jar: 'ryūryō' },
    { id: 't13', ko: '배관', zh: '管路', zhp: 'guǎnlù', en: 'Piping', ja: '配管', jar: 'haikan' },
    { id: 't14', ko: '밸브', zh: '閥門', zhp: 'fámén', en: 'Valve', ja: 'バルブ', jar: 'barubu' },
    { id: 't15', ko: '센서', zh: '感測器', zhp: 'gǎncèqì', en: 'Sensor', ja: 'センサー', jar: 'sensā', tip: '대만은 「感測器」, 중국 본토는 「传感器」 — 대만 현장에서는 앞의 말을 씁니다.' },
    { id: 't16', ko: '펌프', zh: '幫浦', zhp: 'bāngpǔ', en: 'Pump', ja: 'ポンプ', jar: 'ponpu', tip: '「幫浦」는 pump 를 소리로 옮긴 대만식 표현입니다(본토는 「泵」).' },
    { id: 't17', ko: '모터', zh: '馬達', zhp: 'mǎdá', en: 'Motor', ja: 'モーター', jar: 'mōtā' },
    { id: 't18', ko: '스크레이퍼', zh: '刮刀', zhp: 'guādāo', en: 'Scraper', ja: 'スクレーパー', jar: 'sukurēpā' },
    { id: 't19', ko: '파우더', zh: '粉塵', zhp: 'fěnchén', en: 'Powder', ja: '粉体', jar: 'funtai' },
    { id: 't20', ko: 'O링', zh: 'O型環', zhp: 'O xíng huán', en: 'O-ring', ja: 'Oリング', jar: 'ō ringu' },
    { id: 't21', ko: '교체', zh: '更換', zhp: 'gēnghuàn', en: 'Replace', ja: '交換', jar: 'kōkan' },
    { id: 't22', ko: '점검', zh: '檢查', zhp: 'jiǎnchá', en: 'Inspection', ja: '点検', jar: 'tenken' },
    { id: 't23', ko: '설비 정지', zh: '停機', zhp: 'tíngjī', en: 'Shutdown', ja: '停止', jar: 'teishi', tip: '「關機」는 «전원을 끄다»로 들립니다. 작업을 위한 정지는 「停機」.' },
    { id: 't24', ko: '재고', zh: '庫存', zhp: 'kùcún', en: 'Stock', ja: '在庫', jar: 'zaiko' },
    { id: 't25', ko: '견적', zh: '報價', zhp: 'bàojià', en: 'Quotation', ja: '見積もり', jar: 'mitsumori' },
    { id: 't26', ko: '보증', zh: '保固', zhp: 'bǎogù', en: 'Warranty', ja: '保証', jar: 'hoshō', tip: '대만은 「保固」, 본토는 「保修」.' },
    { id: 't27', ko: '유상', zh: '付費', zhp: 'fùfèi', en: 'Paid (chargeable)', ja: '有償', jar: 'yūshō' },
    { id: 't28', ko: '잠금·표지(LOTO)', zh: '上鎖掛牌', zhp: 'shàngsuǒ guàpái', en: 'Lockout/tagout', ja: 'ロックアウト・タグアウト', jar: 'rokkuauto taguauto' },
    { id: 't29', ko: '배기', zh: '排氣', zhp: 'páiqì', en: 'Exhaust', ja: '排気', jar: 'haiki' },
    { id: 't30', ko: '냉각수', zh: '冷卻水', zhp: 'lěngquè shuǐ', en: 'Cooling water', ja: '冷却水', jar: 'reikyakusui' }
  ],
  scenarios: [
    { id: 'approve', name: '알람 후 작업 승인 받기', desc: '알람이 떴고 설비를 세워야 합니다. 상대는 라인이 바빠 정지를 꺼립니다.', role: "The customer's equipment engineer on shift. The production line is busy, so you are reluctant to allow a shutdown and ask how long it takes and whether bypass is possible." },
    { id: 'cause', name: '원인과 조치 설명하기', desc: '같은 알람이 다시 났습니다. 상대가 왜 또 고장인지 따집니다.', role: "The customer's facility manager. The same alarm happened again this month. You are unhappy and ask what the root cause is and what will prevent it next time." },
    { id: 'delay', name: '부품 입고 지연 양해 구하기', desc: '교체 부품이 늦어집니다. 상대가 언제 오느냐고 재촉합니다.', role: "The customer's engineer waiting for a replacement part. You want a firm arrival date and ask what happens in the meantime." },
    { id: 'entry', name: '팹 출입·안전 절차', desc: '작업 전에 출입 담당자가 절차를 확인합니다.', role: "The customer's safety / access control staff. You check the visitor's work permit, protective equipment and lockout/tagout before letting them work." },
    { id: 'paid', name: '유상 작업 안내하기', desc: '보증이 끝난 설비의 부품 교체를 유상으로 안내합니다.', role: "The customer's purchasing contact. You ask why this is chargeable now, how much it costs roughly, and when you will receive the quotation. Do not invent prices." },
    { id: 'phone', name: '전화로 상황 보고하기', desc: '야간 당직 엔지니어에게 현재 상황을 전화로 보고합니다.', role: "The customer's night-shift engineer on the phone. You ask short questions about the current status, the expected finish time, and whether the unit is safe to run." }
  ]
};
