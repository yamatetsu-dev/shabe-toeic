window.UNITS = [
  {
    id: 1,
    title: "会議の日程変更",
    scene: "予算会議の出席者に急な予定が入り、会議を別の日に移すことになった。チームに連絡して、空いている会議室と日程を調整する場面。",
    words: [
      { en: "reschedule", pos: "動", ja: "予定を変更する", ex: "Could we reschedule the meeting to Friday?", exJa: "会議を金曜日に変更できますか？" },
      { en: "postpone", pos: "動", ja: "延期する", ex: "The launch event was postponed until next month.", exJa: "発表イベントは来月まで延期された。" },
      { en: "conflict", pos: "名", ja: "（予定の）重なり、衝突", ex: "I have a scheduling conflict on Tuesday afternoon.", exJa: "火曜の午後は予定が重なっています。" },
      { en: "availability", pos: "名", ja: "都合、空き状況", ex: "Please tell me your availability for next week.", exJa: "来週のご都合を教えてください。" },
      { en: "accommodate", pos: "動", ja: "（要望・人数などに）対応する、収容する", ex: "This room can accommodate up to twenty people.", exJa: "この部屋は20人まで収容できます。" },
      { en: "attendee", pos: "名", ja: "出席者", ex: "All attendees will receive a copy of the slides.", exJa: "出席者全員にスライドの写しが配られます。" },
      { en: "agenda", pos: "名", ja: "議題、議事日程", ex: "The first item on the agenda is the budget.", exJa: "議題の最初の項目は予算です。" },
      { en: "confirm", pos: "動", ja: "確認する、確定する", ex: "I'm calling to confirm our appointment.", exJa: "お約束の確認でお電話しました。" },
      { en: "alternative", pos: "形", ja: "代わりの、別の", ex: "Do you have an alternative date in mind?", exJa: "代わりの日付のご希望はありますか？" },
      { en: "in advance", pos: "熟", ja: "前もって、事前に", ex: "Please let us know in advance if you can't come.", exJa: "来られない場合は事前にお知らせください。" },
      { en: "reserve", pos: "動", ja: "予約する、確保する", ex: "I reserved a table for six at noon.", exJa: "正午に6人分の席を予約しました。" },
      { en: "on short notice", pos: "熟", ja: "急な知らせで、直前に", ex: "Thank you for coming on such short notice.", exJa: "急なお願いにもかかわらず来てくれてありがとう。" }
    ],
    phrases: [
      { en: "I'm afraid I have to reschedule our meeting on Thursday.", ja: "申し訳ないのですが、木曜日の会議の日程を変更しなければなりません。", words: ["reschedule"] },
      { en: "Something came up, so we need to postpone the review.", ja: "急用ができたので、レビューを延期する必要があります。", words: ["postpone"] },
      { en: "I have a scheduling conflict with the client call at two.", ja: "2時の顧客との電話と予定が重なっています。", words: ["conflict"] },
      { en: "Could you let me know your availability for next week?", ja: "来週のご都合を教えていただけますか？", words: ["availability"] },
      { en: "Would Monday morning accommodate everyone on the team?", ja: "月曜の朝ならチーム全員の都合に合いますか？", words: ["accommodate"] },
      { en: "Sorry to ask you this on short notice, but can we move it?", ja: "急なお願いで申し訳ないのですが、日程をずらせますか？", words: ["on short notice"] },
      { en: "I'll send the updated agenda to all attendees by tonight.", ja: "今夜までに出席者全員へ更新した議題を送ります。", words: ["agenda", "attendee"] },
      { en: "Let me reserve a conference room and confirm the time in advance.", ja: "会議室を予約して、事前に時間を確定させておきますね。", words: ["reserve", "confirm", "in advance"] }
    ],
    passage: {
      docs: [
        {
          type: "Eメール",
          title: "E-mail: Change to Budget Meeting",
          lines: [
            "From: Laura Benson <lbenson@crestlinemedia.com>",
            "To: Marketing Team",
            "Subject: Change to Thursday's Budget Meeting",
            "Date: October 14",
            "",
            "Dear team,",
            "I'm writing to let you know that we need to reschedule Thursday's budget meeting.",
            "The finance director has a scheduling conflict and cannot attend on that day.",
            "Instead, we will meet next week on the day when Room B is open for the whole morning.",
            "Please check the attached room schedule and keep that morning free.",
            "If you cannot attend, please suggest an alternative time by Wednesday.",
            "I will send a revised agenda to all attendees in advance.",
            "Thank you for your flexibility.",
            "Laura Benson, Marketing Manager"
          ]
        },
        {
          type: "予定表",
          title: "Room Reservations: Week of October 20",
          lines: [
            "Crestline Media — Meeting Room Reservations",
            "Week of October 20",
            "",
            "Day | Room A | Room B",
            "Monday, Oct. 20 | Sales (9:00-11:00) | IT Training (9:00-12:00)",
            "Tuesday, Oct. 21 | HR Interviews (13:00-17:00) | Open",
            "Wednesday, Oct. 22 | HR Interviews (all day) | Product Team (10:00-11:00)",
            "Thursday, Oct. 23 | Open | Client Visit (9:00-12:00)",
            "Friday, Oct. 24 | Open | Board Meeting (8:00-10:00)",
            "",
            "Reservations can be made through the front desk.",
            "Please cancel unused rooms at least one day in advance."
          ]
        }
      ],
      questions: [
        {
          q: "What is the purpose of the e-mail?",
          choices: ["To request a budget report", "To announce that a meeting will be moved", "To invite staff to a training session", "To reserve a room for a client visit"],
          answer: 1,
          evidence: [{ doc: 0, line: 6 }],
          explain: "Eメールの最初の本文「we need to reschedule Thursday's budget meeting」で、会議の日程変更を知らせるのが目的だと分かるで。reschedule が move に言い換えられてるのがポイントや。"
        },
        {
          q: "Why is the meeting being changed?",
          choices: ["The meeting room is being repaired.", "The budget report is not ready.", "Some team members are on vacation.", "A director cannot attend on Thursday."],
          answer: 3,
          evidence: [{ doc: 0, line: 7 }],
          explain: "「The finance director has a scheduling conflict and cannot attend」とあるから、財務部長が木曜に出られへんのが理由やね。scheduling conflict＝予定の重なり、はよう出る表現やで。"
        },
        {
          q: "When will the meeting most likely be held?",
          choices: ["On October 21", "On October 22", "On October 23", "On October 24"],
          answer: 0,
          evidence: [{ doc: 0, line: 8 }, { doc: 1, line: 5 }],
          explain: "Eメールで「Room B が午前中ずっと空いている日」に開くと書いてあるで。予定表を見ると、Room B が午前中まるごと空いてるのは10月21日（火）だけや。2つの文書を組み合わせて解く問題やね。"
        }
      ]
    }
  },
  {
    id: 2,
    title: "注文の変更・返品",
    scene: "事務用品の注文が届いたが、不良品と数量不足があった。顧客がメールで交換と不足分の発送を依頼する場面。",
    words: [
      { en: "refund", pos: "名", ja: "返金", ex: "You can get a full refund within 30 days.", exJa: "30日以内なら全額返金を受けられます。" },
      { en: "replacement", pos: "名", ja: "交換品、代わりのもの", ex: "We will ship a replacement right away.", exJa: "すぐに交換品を発送いたします。" },
      { en: "defective", pos: "形", ja: "欠陥のある、不良の", ex: "The store accepts returns of defective items.", exJa: "その店は不良品の返品を受け付けている。" },
      { en: "invoice", pos: "名", ja: "請求書、送り状", ex: "The invoice is attached to this e-mail.", exJa: "このメールに請求書を添付しています。" },
      { en: "shipment", pos: "名", ja: "発送品、出荷", ex: "Your shipment should arrive by Friday.", exJa: "お荷物は金曜日までに届く予定です。" },
      { en: "quantity", pos: "名", ja: "数量", ex: "Discounts are available for large quantities.", exJa: "大量注文には割引があります。" },
      { en: "in stock", pos: "熟", ja: "在庫がある", ex: "Sorry, that model is not in stock at the moment.", exJa: "申し訳ありませんが、そのモデルは現在在庫がありません。" },
      { en: "exchange", pos: "動", ja: "交換する", ex: "Can I exchange this shirt for a smaller one?", exJa: "このシャツを小さいサイズに交換できますか？" },
      { en: "receipt", pos: "名", ja: "領収書、レシート", ex: "Please bring your receipt when you return an item.", exJa: "返品の際はレシートをお持ちください。" },
      { en: "charge", pos: "動", ja: "（料金を）請求する", ex: "We won't charge you for shipping.", exJa: "送料は請求いたしません。" },
      { en: "expedite", pos: "動", ja: "（手続き・配送を）早める", ex: "We can expedite your order for an extra fee.", exJa: "追加料金で注文の配送を早めることができます。" },
      { en: "place an order", pos: "熟", ja: "注文する", ex: "I'd like to place an order for twenty chairs.", exJa: "椅子を20脚注文したいのですが。" }
    ],
    phrases: [
      { en: "I'd like to change the quantity on my last order.", ja: "前回の注文の数量を変更したいのですが。", words: ["quantity"] },
      { en: "Is it too late to cancel the shipment?", ja: "発送をキャンセルするにはもう遅いですか？", words: ["shipment"] },
      { en: "The printer we received seems to be defective.", ja: "届いたプリンターが不良品のようです。", words: ["defective"] },
      { en: "Could you send a replacement instead of a refund?", ja: "返金ではなく交換品を送っていただけますか？", words: ["replacement", "refund"] },
      { en: "Do you have the blue model in stock right now?", ja: "今、青いモデルの在庫はありますか？", words: ["in stock"] },
      { en: "Can I exchange this for a larger size, please?", ja: "これを大きいサイズに交換してもらえますか？", words: ["exchange"] },
      { en: "Please keep your receipt in case you need to return it.", ja: "返品が必要になる場合に備えて、レシートを保管してください。", words: ["receipt"] },
      { en: "We were charged twice, so please check the invoice.", ja: "二重に請求されているので、請求書を確認してください。", words: ["charge", "invoice"] }
    ],
    passage: {
      docs: [
        {
          type: "Eメール",
          title: "E-mail: Problem with Order",
          lines: [
            "From: Daniel Ortiz <dortiz@brightpathdental.com>",
            "To: Customer Service, Halvorsen Office Supply",
            "Subject: Order #58217",
            "Date: March 3",
            "",
            "Hello,",
            "I placed an order with your company last week, and the shipment arrived yesterday.",
            "Unfortunately, one of the desk lamps was defective and does not turn on.",
            "I would prefer a replacement rather than a refund.",
            "Also, we received five boxes of copy paper, but I ordered ten.",
            "Please send the missing boxes together with the new lamp.",
            "Could you expedite the delivery, since our new clinic opens on March 10?",
            "Thank you,",
            "Daniel Ortiz"
          ]
        },
        {
          type: "請求書",
          title: "Invoice #58217",
          lines: [
            "Halvorsen Office Supply — Invoice",
            "Order Number: 58217",
            "Customer: Brightpath Dental Clinic",
            "",
            "Item | Quantity | Unit Price | Total",
            "Desk lamp (LED, white) | 2 | $45.00 | $90.00",
            "Copy paper (A4, box) | 10 | $28.00 | $280.00",
            "Ergonomic chair | 1 | $210.00 | $210.00",
            "Shipping | — | — | $15.00",
            "Amount Charged | | | $595.00",
            "",
            "Items may be exchanged or returned within 30 days with the receipt."
          ]
        }
      ],
      questions: [
        {
          q: "What problem does Mr. Ortiz report about the lamp?",
          choices: ["It is the wrong color.", "It arrived late.", "It does not work.", "It was not ordered."],
          answer: 2,
          evidence: [{ doc: 0, line: 7 }],
          explain: "「one of the desk lamps was defective and does not turn on」とあるで。電源が入らへん＝動かない、ということで正解は It does not work. やね。"
        },
        {
          q: "Why does Mr. Ortiz ask for fast delivery?",
          choices: ["He is leaving on a business trip.", "The store is closing soon.", "He needs the items for a sale.", "A new clinic will open soon."],
          answer: 3,
          evidence: [{ doc: 0, line: 11 }],
          explain: "配送を急いでほしい理由は「since our new clinic opens on March 10」や。expedite（早める）の後ろに since で理由が続いとるのを見逃さんようにな。"
        },
        {
          q: "What is the total value of the copy paper that Mr. Ortiz has not received?",
          choices: ["$28.00", "$140.00", "$280.00", "$595.00"],
          answer: 1,
          evidence: [{ doc: 0, line: 9 }, { doc: 1, line: 6 }],
          explain: "Eメールでは10箱頼んで5箱しか届いてへんと書いてあるで。請求書を見るとコピー用紙は1箱28ドルやから、届いてない5箱分は140ドルや。両方の文書を合わせて計算する問題やね。"
        }
      ]
    }
  },
  {
    id: 3,
    title: "出張の手配",
    scene: "シンガポールの見本市に行く社員のために、総務担当がフライトとホテルを手配した。旅程と経費のルールをメールで伝える場面。",
    words: [
      { en: "itinerary", pos: "名", ja: "旅程表", ex: "I'll send you the final itinerary tomorrow.", exJa: "明日、最終的な旅程表をお送りします。" },
      { en: "accommodation", pos: "名", ja: "宿泊施設、宿泊", ex: "The fee covers travel and accommodation.", exJa: "料金には交通費と宿泊費が含まれています。" },
      { en: "depart", pos: "動", ja: "出発する", ex: "The train departs from Platform 3 at 8:40.", exJa: "その電車は8時40分に3番線から出発する。" },
      { en: "round-trip", pos: "形", ja: "往復の", ex: "A round-trip ticket is cheaper than two one-way tickets.", exJa: "往復券は片道券2枚より安い。" },
      { en: "reimburse", pos: "動", ja: "（経費を）払い戻す、精算する", ex: "The company will reimburse your taxi fare.", exJa: "タクシー代は会社が精算します。" },
      { en: "expense", pos: "名", ja: "経費、費用", ex: "Please list all travel expenses on this form.", exJa: "この用紙に出張経費をすべて記入してください。" },
      { en: "layover", pos: "名", ja: "乗り継ぎ待ち、途中降機", ex: "We have a three-hour layover in Seoul.", exJa: "ソウルで3時間の乗り継ぎ待ちがあります。" },
      { en: "aisle seat", pos: "名", ja: "通路側の席", ex: "I always ask for an aisle seat on long flights.", exJa: "長距離便ではいつも通路側の席を頼みます。" },
      { en: "confirmation number", pos: "名", ja: "予約確認番号", ex: "Please have your confirmation number ready.", exJa: "予約確認番号をご用意ください。" },
      { en: "check in", pos: "熟", ja: "チェックインする、搭乗手続きをする", ex: "You can check in online 24 hours before departure.", exJa: "出発の24時間前からオンラインでチェックインできます。" },
      { en: "shuttle", pos: "名", ja: "送迎バス、シャトル便", ex: "A free shuttle runs between the hotel and the station.", exJa: "ホテルと駅の間を無料の送迎バスが走っている。" },
      { en: "make arrangements", pos: "熟", ja: "手配する、準備する", ex: "I'll make arrangements for the visitors' lunch.", exJa: "来客の昼食を手配しておきます。" }
    ],
    phrases: [
      { en: "Could you make arrangements for my trip to Singapore?", ja: "シンガポール出張の手配をお願いできますか？", words: ["make arrangements"] },
      { en: "I'd prefer an aisle seat on the round-trip flight.", ja: "往復便とも通路側の席がいいです。", words: ["aisle seat", "round-trip"] },
      { en: "What time does the flight depart from Narita?", ja: "その便は成田を何時に出発しますか？", words: ["depart"] },
      { en: "Please email me the itinerary once everything is booked.", ja: "すべて予約できたら、旅程表をメールで送ってください。", words: ["itinerary"] },
      { en: "Is there a long layover in Hong Kong?", ja: "香港で長い乗り継ぎ待ちはありますか？", words: ["layover"] },
      { en: "Does the hotel offer a shuttle to the airport?", ja: "そのホテルには空港への送迎バスがありますか？", words: ["shuttle"] },
      { en: "Keep your receipts so the company can reimburse your expenses.", ja: "会社が経費を精算できるよう、領収書は取っておいてください。", words: ["reimburse", "expense"] },
      { en: "Can I check in early if my flight arrives in the morning?", ja: "朝に到着する便なら、早めにチェックインできますか？", words: ["check in"] }
    ],
    passage: {
      docs: [
        {
          type: "Eメール",
          title: "E-mail: Your Trip to Singapore",
          lines: [
            "From: Mika Tanaka <mtanaka@norrisgroup.co.jp>",
            "To: Kevin Hall <khall@norrisgroup.co.jp>",
            "Subject: Travel Arrangements for the Trade Fair",
            "Date: May 8",
            "",
            "Hi Kevin,",
            "I've finished making arrangements for your trip to the Singapore trade fair.",
            "Your flight and hotel details are shown in the attached itinerary.",
            "As you requested, I booked an aisle seat on both flights.",
            "The hotel provides a free shuttle from the airport, which leaves every 30 minutes.",
            "Please note that your accommodation includes breakfast but not dinner.",
            "Meals not included in the booking will be reimbursed up to $40 per day.",
            "Submit your expense report within one week of your return to Tokyo.",
            "Best regards,",
            "Mika"
          ]
        },
        {
          type: "旅程表",
          title: "Travel Itinerary: Kevin Hall",
          lines: [
            "Norris Group — Business Travel Itinerary",
            "Traveler: Kevin Hall",
            "",
            "Date | Flight / Hotel | Details",
            "May 20 | Flight NG 512 | Depart Tokyo 10:15, arrive Singapore 16:30",
            "May 20-23 | Harbor View Hotel | 3 nights, breakfast included",
            "May 23 | Flight NG 517 | Depart Singapore 23:50, arrive Tokyo 07:55 (May 24)",
            "",
            "Hotel Confirmation Number: HV-30418",
            "Check-in from 15:00; check-out by 11:00.",
            "Seats: 34C (outbound), 29D (return)"
          ]
        }
      ],
      questions: [
        {
          q: "What is indicated about the hotel?",
          choices: ["It offers free transportation from the airport.", "It is located next to the trade fair venue.", "It serves dinner to all guests.", "It requires guests to check out early."],
          answer: 0,
          evidence: [{ doc: 0, line: 9 }],
          explain: "「The hotel provides a free shuttle from the airport」とあるで。shuttle が transportation に言い換えられとるね。夕食は含まれてへんから3番目は間違いや。"
        },
        {
          q: "By what date should Mr. Hall submit his expense report?",
          choices: ["May 23", "May 24", "May 30", "May 31"],
          answer: 3,
          evidence: [{ doc: 0, line: 12 }, { doc: 1, line: 6 }],
          explain: "Eメールでは「東京に戻ってから1週間以内」に経費報告を出すように言うてるで。旅程表を見ると帰りの便が東京に着くのは5月24日やから、その1週間後の5月31日が期限やね。出発日の5月23日に引っかからんように注意や。"
        },
        {
          q: "How much will the company pay for Mr. Hall's dinner each day?",
          choices: ["Nothing", "Up to $20", "Up to $40", "The full amount"],
          answer: 2,
          evidence: [{ doc: 0, line: 10 }, { doc: 0, line: 11 }],
          explain: "宿泊には朝食は付くけど夕食は付いてへん、と書いてあるで。その次の文で、予約に含まれへん食事は1日40ドルまで精算されるとあるから、夕食代は40ドルまでやね。"
        }
      ]
    }
  },
  {
    id: 4,
    title: "求人と応募",
    scene: "建築事務所がオフィスコーディネーターを募集している。応募者がメールで経歴を伝えて応募する場面。",
    words: [
      { en: "applicant", pos: "名", ja: "応募者、志願者", ex: "All applicants will be contacted by e-mail.", exJa: "応募者全員にメールで連絡します。" },
      { en: "qualification", pos: "名", ja: "資格、必要条件", ex: "What qualifications are needed for this job?", exJa: "この仕事にはどんな資格が必要ですか？" },
      { en: "position", pos: "名", ja: "職、ポスト", ex: "She was offered a position in the sales department.", exJa: "彼女は営業部での職を打診された。" },
      { en: "résumé", pos: "名", ja: "履歴書", ex: "Please update your résumé before the interview.", exJa: "面接の前に履歴書を更新してください。" },
      { en: "submit", pos: "動", ja: "提出する", ex: "Reports must be submitted by Friday.", exJa: "報告書は金曜日までに提出しなければならない。" },
      { en: "deadline", pos: "名", ja: "締め切り", ex: "We extended the deadline by two days.", exJa: "締め切りを2日延長しました。" },
      { en: "candidate", pos: "名", ja: "候補者", ex: "He is the strongest candidate for the job.", exJa: "彼がその仕事の最有力候補だ。" },
      { en: "preferred", pos: "形", ja: "望ましい、優遇される", ex: "Knowledge of Spanish is preferred.", exJa: "スペイン語の知識があれば尚可。" },
      { en: "be familiar with", pos: "熟", ja: "〜に精通している、〜をよく知っている", ex: "Are you familiar with this software?", exJa: "このソフトウェアには慣れていますか？" },
      { en: "reference", pos: "名", ja: "推薦状、照会先", ex: "Please provide two professional references.", exJa: "仕事上の推薦者を2名挙げてください。" },
      { en: "full-time", pos: "形", ja: "常勤の、フルタイムの", ex: "We are looking for a full-time accountant.", exJa: "常勤の経理担当者を募集しています。" },
      { en: "competitive", pos: "形", ja: "（給与・価格が）他に負けない", ex: "The company offers a competitive salary.", exJa: "その会社は他社に負けない給与を提示している。" }
    ],
    phrases: [
      { en: "I'm calling about the position you advertised online.", ja: "ネットで募集されていた職についてお電話しました。", words: ["position"] },
      { en: "When is the deadline for submitting applications?", ja: "応募書類の提出締め切りはいつですか？", words: ["deadline", "submit"] },
      { en: "I've attached my résumé and two letters of reference.", ja: "履歴書と推薦状2通を添付しました。", words: ["résumé", "reference"] },
      { en: "Is this a full-time job or a part-time one?", ja: "これはフルタイムの仕事ですか、それともパートタイムですか？", words: ["full-time"] },
      { en: "I'm very familiar with this accounting software.", ja: "この会計ソフトにはとても慣れています。", words: ["be familiar with"] },
      { en: "We had over fifty applicants for this role.", ja: "この職には50人以上の応募がありました。", words: ["applicant"] },
      { en: "She has all the qualifications we're looking for.", ja: "彼女は私たちが求める条件をすべて満たしています。", words: ["qualification"] },
      { en: "We'd like to invite three candidates for a second interview.", ja: "候補者3名を二次面接にお呼びしたいと思います。", words: ["candidate"] }
    ],
    passage: {
      docs: [
        {
          type: "求人広告",
          title: "Job Posting: Office Coordinator",
          lines: [
            "Wexford Architecture is hiring!",
            "Position: Office Coordinator (full-time)",
            "Location: Portland office",
            "",
            "Responsibilities include managing schedules, ordering supplies, and greeting visitors.",
            "Qualifications: At least two years of office experience.",
            "Applicants must be familiar with spreadsheet software.",
            "Experience with design software is preferred but not required.",
            "We offer a competitive salary and flexible working hours.",
            "To apply, submit a résumé and one reference to hr@wexfordarch.com.",
            "The application deadline is June 15."
          ]
        },
        {
          type: "Eメール",
          title: "E-mail: Application",
          lines: [
            "From: Grace Lin <glin@mailbox.net>",
            "To: hr@wexfordarch.com",
            "Subject: Application for Office Coordinator",
            "Date: June 12",
            "",
            "Dear Hiring Manager,",
            "I am writing to apply for the Office Coordinator position posted on your Web site.",
            "For the past three years, I have worked as an assistant at a law firm.",
            "In that role, I created reports and budgets using spreadsheet software every day.",
            "Although I have not used design software, I am a fast learner.",
            "My résumé and a letter of reference are attached.",
            "I look forward to hearing from you.",
            "Sincerely, Grace Lin"
          ]
        }
      ],
      questions: [
        {
          q: "What benefit does Wexford Architecture offer?",
          choices: ["Free lunches", "Paid travel", "Flexible working hours", "A company car"],
          answer: 2,
          evidence: [{ doc: 0, line: 8 }],
          explain: "求人広告に「We offer a competitive salary and flexible working hours」とあるで。福利厚生や待遇は We offer ... の文に出てくることが多いから、そこを探すとええよ。"
        },
        {
          q: "Which item mentioned in the job posting does Ms. Lin lack?",
          choices: ["Experience with design software", "Two years of office experience", "Knowledge of spreadsheets", "A letter of reference"],
          answer: 0,
          evidence: [{ doc: 0, line: 7 }, { doc: 1, line: 9 }],
          explain: "求人広告ではデザインソフトの経験が「あれば尚可」とされてるで。リンさんのメールには「デザインソフトは使ったことがない」とあるから、足りへんのはこれやね。事務経験3年や表計算ソフトの条件は満たしとるで。"
        },
        {
          q: "What is true about Ms. Lin's application?",
          choices: ["It was sent to the wrong address.", "It does not include a reference.", "It is for a part-time position.", "It was sent before the deadline."],
          answer: 3,
          evidence: [{ doc: 0, line: 10 }, { doc: 1, line: 3 }],
          explain: "締め切りは求人広告で6月15日、リンさんのメールの日付は6月12日やから、締め切り前に送られとるね。宛先も合うてるし推薦状も付いてるから、他の選択肢は間違いやで。"
        }
      ]
    }
  },
  {
    id: 5,
    title: "設備の故障と修理依頼",
    scene: "オフィスの給湯室で冷蔵庫とコーヒーマシンが故障した。社員が修理依頼フォームを出し、ビル管理部門から対応の連絡が来る場面。",
    words: [
      { en: "malfunction", pos: "動", ja: "（機械が）正常に動かない", ex: "The scanner malfunctioned during the meeting.", exJa: "会議中にスキャナーが故障した。" },
      { en: "out of order", pos: "熟", ja: "故障中で", ex: "The vending machine is out of order.", exJa: "その自動販売機は故障中だ。" },
      { en: "technician", pos: "名", ja: "技術者、修理担当者", ex: "A technician will visit your office this afternoon.", exJa: "今日の午後、技術者が御社に伺います。" },
      { en: "maintenance", pos: "名", ja: "保守、整備（部門）", ex: "The pool is closed for regular maintenance.", exJa: "プールは定期整備のため閉鎖中です。" },
      { en: "inspect", pos: "動", ja: "点検する、検査する", ex: "The fire alarms are inspected every year.", exJa: "火災報知器は毎年点検されている。" },
      { en: "replace", pos: "動", ja: "交換する、取り替える", ex: "We need to replace the batteries.", exJa: "電池を交換する必要があります。" },
      { en: "temporarily", pos: "副", ja: "一時的に", ex: "The parking lot is temporarily closed.", exJa: "駐車場は一時的に閉鎖されています。" },
      { en: "inconvenience", pos: "名", ja: "不便、迷惑", ex: "We are sorry for any inconvenience.", exJa: "ご不便をおかけして申し訳ありません。" },
      { en: "facility", pos: "名", ja: "施設、設備", ex: "The new facility has a large gym.", exJa: "新しい施設には大きなジムがある。" },
      { en: "estimate", pos: "名", ja: "見積もり", ex: "Could you give me an estimate for the repair?", exJa: "修理の見積もりをいただけますか？" },
      { en: "under warranty", pos: "熟", ja: "保証期間中で", ex: "The laptop is still under warranty.", exJa: "そのノートパソコンはまだ保証期間中だ。" },
      { en: "look into", pos: "熟", ja: "調べる、検討する", ex: "I'll look into the problem right away.", exJa: "すぐにその問題を調べます。" }
    ],
    phrases: [
      { en: "The copier on the third floor is out of order again.", ja: "3階のコピー機がまた故障しています。", words: ["out of order"] },
      { en: "Could you send a technician to look at it today?", ja: "今日、技術者に見に来てもらえますか？", words: ["technician"] },
      { en: "The air conditioner started to malfunction this morning.", ja: "今朝からエアコンの調子がおかしくなりました。", words: ["malfunction"] },
      { en: "I'll call maintenance and ask them to look into it.", ja: "保守担当に電話して、調べてもらうよう頼みます。", words: ["maintenance", "look into"] },
      { en: "They need to inspect the elevator before anyone uses it.", ja: "誰かが使う前に、エレベーターを点検する必要があります。", words: ["inspect"] },
      { en: "It might be cheaper to replace the whole unit.", ja: "本体ごと交換した方が安いかもしれません。", words: ["replace"] },
      { en: "Is the machine still under warranty?", ja: "その機械はまだ保証期間中ですか？", words: ["under warranty"] },
      { en: "We apologize for any inconvenience this may cause.", ja: "ご不便をおかけするかもしれず、申し訳ありません。", words: ["inconvenience"] }
    ],
    passage: {
      docs: [
        {
          type: "依頼フォーム",
          title: "Maintenance Request Form",
          lines: [
            "Kingsley Tower — Facility Maintenance Request",
            "Request No.: 2291",
            "Submitted by: Aaron Patel, Accounting Department",
            "Date Submitted: September 9",
            "Location: Floor 5, Kitchen",
            "",
            "Item | Problem",
            "Refrigerator | Not cooling; food is spoiling",
            "Coffee machine | Leaking water onto the floor",
            "",
            "Urgency: High",
            "Comments: The refrigerator was installed only eight months ago."
          ]
        },
        {
          type: "Eメール",
          title: "E-mail: Reply to Request",
          lines: [
            "From: Facilities Management <facilities@kingsleytower.com>",
            "To: Aaron Patel",
            "Subject: Re: Request No. 2291",
            "Date: September 10",
            "",
            "Dear Mr. Patel,",
            "Thank you for reporting the problems in the kitchen.",
            "A technician inspected both machines this morning.",
            "The refrigerator has a broken part, but it is still under warranty, so the repair will be free.",
            "The coffee machine is too old to fix, so we will replace it next week.",
            "We will send you a cost estimate for the new machine by Friday.",
            "Until then, the kitchen on Floor 4 is temporarily available to your department.",
            "We apologize for the inconvenience.",
            "Facilities Management"
          ]
        }
      ],
      questions: [
        {
          q: "Why will the refrigerator repair be free?",
          choices: ["The part was donated by a supplier.", "The refrigerator is covered by a warranty.", "The technician made an error.", "The Accounting Department will pay for it."],
          answer: 1,
          evidence: [{ doc: 1, line: 8 }],
          explain: "返信メールに「it is still under warranty, so the repair will be free」とあるで。保証期間中やから無料、という因果関係を so がつないどるね。"
        },
        {
          q: "What can employees of the Accounting Department do for the time being?",
          choices: ["Work from home", "Order lunch for free", "Use a new coffee machine", "Use the kitchen on Floor 4"],
          answer: 3,
          evidence: [{ doc: 0, line: 2 }, { doc: 1, line: 11 }],
          explain: "依頼フォームからパテルさんが経理部（Accounting Department）の人やと分かるで。返信メールの「the kitchen on Floor 4 is temporarily available to your department」の your department が経理部を指すから、4階の給湯室が使えるんやね。"
        },
        {
          q: "What will happen to the coffee machine?",
          choices: ["It will be replaced with a new one.", "It will be repaired for free.", "It will be moved to Floor 4.", "It will be inspected again on Friday."],
          answer: 0,
          evidence: [{ doc: 1, line: 9 }],
          explain: "「The coffee machine is too old to fix, so we will replace it next week」とあるから、新しいのに交換されるで。無料修理は冷蔵庫の話やから混同せんようにな。"
        }
      ]
    }
  }
];
