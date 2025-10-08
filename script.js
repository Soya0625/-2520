// 英単語クイズのデータ
const quizData = [
  { word: "follow", choices: ["続く", "つかう", "繋ぐ", "考える"], answer: "続く" },
  { word: "consider", choices: ["従う", "考える", "増加する", "予期する"], answer: "考える" },
  { word: "increase", choices: ["増加する", "従う", "予期する", "考える"], answer: "増加する" },
  { word: "expect", choices: ["従う", "考える", "増加する", "予期する"], answer: "予期する" },
  { word: "decide", choices: ["発達させる", "与える", "決意する", "含んでいる"], answer: "決意する" },
  { word: "develop", choices: ["発達させる", "決意する", "続ける", "与える"], answer: "発達させる" },
  { word: "provide", choices: ["含んでいる", "決意する", "続ける", "与える"], answer: "与える" },
  { word: "continue", choices: ["与える", "発達させる", "続ける", "含んでいる"], answer: "続ける" },
  { word: "include", choices: ["決意する", "含んでいる", "発達させる", "続ける"], answer: "含んでいる" },
  { word: "remain", choices: ["ままでいる", "申し出る", "達する", "許可する"], answer: "ままでいる" },
  { word: "reach", choices: ["強制する", "許可する", "達する", "申し出る"], answer: "達する" },
  { word: "allow", choices: ["ままでいる", "許可する", "強制する", "達する"], answer: "許可する" },
  { word: "force", choices: ["申し出る", "許可する", "達する", "強制する"], answer: "強制する" },
  { word: "offer", choices: ["強制する", "申し出る", "許可する", "ままでいる"], answer: "申し出る" },
  { word: "realize", choices: ["悟る", "提案する", "必要とする", "心配する"], answer: "悟る" },
  { word: "suggest", choices: ["悟る", "提案する", "かと思う", "心配する"], answer: "提案する" },
  { word: "require", choices: ["かと思う", "を必要とする", "悟る", "心配する"], answer: "を必要とする" },
  { word: "worry", choices: ["提案する", "を必要とする", "心配する", "かと思う"], answer: "心配する" },
  { word: "wonder", choices: ["かと思う", "悟る", "提案する", "心配する"], answer: "かと思う" },
  { word: "cost", choices: ["要する", "しがちである", "依存する", "共有する"], answer: "要する" },
  { word: "tend", choices: ["依存する", "要求する", "しがちである", "要する"], answer: "しがちである" },
  { word: "depend", choices: ["要する", "依存する", "共有する", "要求する"], answer: "依存する" },
  { word: "share", choices: ["共有する", "要求する", "しがちである", "要する"], answer: "共有する" },
  { word: "demand", choices: ["しがちである", "共有する", "依存する", "要求する"], answer: "要求する" },
  { word: "support", choices: ["支持する", "雇う", "みなす", "基づいている"], answer: "支持する" },
  { word: "hire", choices: ["向上させる", "認める", "支持する", "雇う"], answer: "雇う" },
  { word: "regard", choices: ["基づいている", "みなす", "向上させる", "支持する"], answer: "みなす" },
  { word: "base", choices: ["認める", "雇う", "基づいている", "向上させる"], answer: "基づいている" },
  { word: "improve", choices: ["向上させる", "認める", "基づいている", "みなす"], answer: "向上させる" },
  { word: "recognize", choices: ["みなす", "認める", "向上させる", "支持する"], answer: "認める" },
  { word: "notice", choices: ["思う", "好む", "上げる", "気づく"], answer: "気づく" },
    { word: "suppose", choices: ["好む", "励ます", "思う", "上げる"], answer: "思う" },
    { word: "raise", choices: ["上げる", "増やす", "育てる", "呼び起こす"], answer: "上げる" },
    { word: "prefer", choices: ["好む", "提案する", "避ける", "選択する"], answer: "好む" },
    { word: "cheer", choices: ["選択する", "励ます", "喜ばせる", "慰める"], answer: "励ます" },
    { word: "suffer", choices: ["苦しむ", "耐える", "許可する", "病気になる"], answer: "苦しむ" },
    { word: "describe", choices: ["減らす", "描写する", "定義する", "分類する"], answer: "描写する" },
    { word: "prevent", choices: ["防ぐ", "減らす", "描写する", "定義する"], answer: "防ぐ" },
    { word: "reduce", choices: ["減らす", "間違える", "妨げる", "苦しむ"], answer: "減らす" },
    { word: "mistake", choices: ["間違い", "減らす", "描写する", "耐える"], answer: "間違い" },
    { word: "prepare", choices: ["準備する", "設立する", "進める", "整える"], answer: "準備する" },
    { word: "encourage", choices: ["励ます", "準備する", "試す", "間違える"], answer: "励ます" },
    { word: "prove", choices: ["証明する", "準備する", "ごちそうする", "試す"], answer: "証明する" },
    { word: "treat", choices: ["扱う", "比較する", "ごちそうする", "考える"], answer: "扱う" },
    { word: "establish", choices: ["設立する", "確立する", "広げる", "支持する"], answer: "設立する" },
    { word: "relate", choices: ["関連させる", "比較する", "述べる", "語る"], answer: "関連させる" },
    { word: "compare", choices: ["比較する", "広げる", "匹敵する", "関係がある"], answer: "比較する" },
    { word: "spread", choices: ["広がる", "指示する", "比較する", "支持する"], answer: "広がる" },
    { word: "refer", choices: ["参照する", "支持する", "委ねる", "関係がある"], answer: "参照する" },
    { word: "supply", choices: ["供給する", "当てはめる", "設ける", "満たす"], answer: "供給する" },
    { word: "gain", choices: ["得る", "申し込む", "求める", "到達する"], answer: "得る" },
    { word: "destroy", choices: ["破壊する", "求める", "主張する", "探す"], answer: "破壊する" },
    { word: "apply", choices: ["適用する", "求める", "主張する", "破壊する"], answer: "適用する" },
    { word: "seek", choices: ["適用する", "探す", "主張する", "引っ張る"], answer: "探す" },
    { word: "search", choices: ["適用する", "検索する", "引っ張る", "主張する"], answer: "検索する" },
    { word: "claim", choices: ["求める", "主張する", "引っ張る", "断る"], answer: "主張する" },
    { word: "draw", choices: ["比較する", "描く", "確立する", "断る"], answer: "描く" },
    { word: "refuse", choices: ["供給する", "拒否する", "引っ張る", "支持する"], answer: "拒否する" },
    { word: "respond", choices: ["確立する", "応答する", "断る", "主張する"], answer: "応答する" },
    { word: "mention", choices: ["破壊する", "言及する", "広げる", "主張する"], answer: "言及する" },
    { word: "judge", choices: ["描く", "主張する", "判断する", "断る"], answer: "判断する" },
    { word: "approach", choices: ["認める", "拒否する", "近づく", "申し出る"], answer: "近づく" },
    { word: "admit", choices: ["申し込む", "拒否する", "認める", "申し出る"], answer: "認める" },
    { word: "reflect", choices: ["うんざりさせる", "拒否する", "反映する", "表す"], answer: "反映する" },
    { word: "perform", choices: ["確立する", "拒否する", "実行する", "うんざりさせる"], answer: "実行する" },
    { word: "bore", choices: ["生き残る", "拒否する", "退屈させる", "掘る"], answer: "退屈させる" },
    { word: "survive", choices: ["代表する", "表す", "生き残る", "掘る"], answer: "生き残る" },
    { word: "represent", choices: ["議論する", "認める", "代表する", "取得する"], answer: "代表する" },
    { word: "argue", choices: ["所属する", "指し示す", "議論する", "同意する"], answer: "議論する" },
    { word: "grant", choices: ["代表する", "指し示す", "ふさわしい", "与える"], answer: "与える" },
    { word: "indicate", choices: ["属する", "認める", "入手する", "示す"], answer: "示す" },
    { word: "belong", choices: ["獲得する", "答える", "交換する", "属する"], answer: "属する" },
    { word: "acquire", choices: ["返信する", "養う", "代表する", "獲得する"], answer: "獲得する" },
    { word: "reply", choices: ["食べ物を与える", "脱出する", "包囲する", "返信する"], answer: "返信する" },
    { word: "feed", choices: ["逃げる", "似合う", "都合がいい", "食べ物を与える"], answer: "食べ物を与える" },
    { word: "escape", choices: ["取り替える", "暴露する", "評価する", "逃げる"], answer: "逃げる" },
    { word: "replace", choices: ["取り囲む", "明らかにする", "意図する", "取り替える"], answer: "取り替える" },
    { word: "reveal", choices: ["明らかにする", "逃げる", "包囲する", "都合がいい"], answer: "明らかにする" },
    { word: "surround", choices: ["見積もる", "似合う", "都合がいい", "囲む"], answer: "囲む" },
    { word: "suit", choices: ["見積もる", "断る", "与える", "適している"], answer: "適している" },
    { word: "estimate", choices: ["稼ぐ", "断る", "意図する", "見積もる"], answer: "見積もる" },
    { word: "aim", choices: ["余裕がある", "困惑させる", "卒業する", "目指す"], answer: "目指す" },
    { word: "earn", choices: ["学位をとる", "多様である", "衰退する", "稼ぐ"], answer: "稼ぐ" },
    { word: "decline", choices: ["取り除く", "混乱させる", "提供する", "減少する"], answer: "減少する" },
    { word: "afford", choices: ["余裕がある", "混乱させる", "学位をとる", "脱ぐ"], answer: "余裕がある" },
    { word: "confuse", choices: ["困惑させる", "除去する", "多様である", "段階的に進む"], answer: "困惑させる" },
    { word: "graduate", choices: ["卒業する", "変化する", "説得する", "変動する"], answer: "卒業する" },
    { word: "vary", choices: ["異なる", "注意する", "要求する", "脱ぐ"], answer: "異なる" },
    { word: "remove", choices: ["取り除く", "混乱させる", "意図する", "養う"], answer: "取り除く" },
    { word: "insist", choices: ["主張する", "検査する", "断る", "卒業する"], answer: "主張する" },
    { word: "examine", choices: ["思い出させる", "調べる", "注意する", "確信させる"], answer: "調べる" },
    { word: "remind", choices: ["貢献する", "思い出させる", "注意を促す", "提供する"], answer: "思い出させる" },
    { word: "contribute", choices: ["警告する", "貢献する", "匹敵する", "脱ぐ"], answer: "貢献する" },
    { word: "warn", choices: ["混乱させる", "警告する", "衰退する", "組み合わせる"], answer: "警告する" },
    { word: "match", choices: ["警告する", "合う", "焦点を合わせる", "特化する"], answer: "合う" },
    { word: "focus", choices: ["拒否する", "集中する", "卒業する", "はねつける"], answer: "集中する" },
    { word: "reject", choices: ["納得させる", "拒否する", "混乱させる", "養う"], answer: "拒否する" },
    { word: "convince", choices: ["関連付ける", "納得させる", "意図する", "要求する"], answer: "納得させる" },
    { word: "associate", choices: ["困惑させる", "関連付ける", "除去する", "似合う"], answer: "関連づける" },
    //100
     //200
   [
[
  [
  { word: "sight", choices: ["音", "光景", "匂い", "味"], answer: "光景" },
  { word: "taste", choices: ["触覚", "聴覚", "味", "視覚"], answer: "味" },
  { word: "range", choices: ["点", "範囲", "線", "面"], answer: "範囲" },
  { word: "appointment", choices: ["休憩", "予約", "会議", "食事"], answer: "予約" },
  { word: "patient", choices: ["看護師", "医者", "患者", "薬剤師"], answer: "患者" },
  { word: "project", choices: ["作業", "遊び", "企画", "休息"], answer: "企画" },
  { word: "favor", choices: ["無関心", "拒否", "親切", "敵意"], answer: "親切" },
  { word: "appearance", choices: ["外見", "感情", "性格", "内面"], answer: "外見" },
  { word: "risk", choices: ["確実", "安全", "危険", "保証"], answer: "危険" },
  { word: "benefit", choices: ["利益", "負担", "損失", "費用"], answer: "利益" },
  { word: "resident", choices: ["居住者", "観光客", "訪問者", "旅行者"], answer: "居住者" },
  { word: "relative", choices: ["友人", "知人", "親戚", "他人"], answer: "親戚" },
  { word: "region", choices: ["面", "地域", "線", "点"], answer: "地域" },
  { word: "characteristic", choices: ["特徴", "偶然", "例外", "欠点"], answer: "特徴" },
  { word: "pain", choices: ["快感", "喜び", "痛み", "安堵"], answer: "痛み" },
  { word: "twin", choices: ["兄弟", "一人っ子", "双子", "姉妹"], answer: "双子" },
  { word: "occasion", choices: ["障害", "問題", "機会", "解決"], answer: "機会" },
  { word: "principle", choices: ["詳細", "原則", "例外", "結果"], answer: "原則" },
  { word: "department", choices: ["部署", "工場", "会社", "店舗"], answer: "部署" },
  { word: "duty", choices: ["趣味", "権利", "義務", "自由"], answer: "義務" },
  { word: "scene", choices: ["味", "場面", "音", "匂い"], answer: "場面" },
  { word: "jam", choices: ["渋滞", "出発", "流れ", "停止"], answer: "渋滞" },
  { word: "spirit", choices: ["物質", "肉体", "精神", "物体"], answer: "精神" },
  { word: "medium", choices: ["大きい", "最高", "中間", "小さい"], answer: "中間" },
  { word: "mass", choices: ["大衆", "一部", "少数", "個人"], answer: "大衆" },
  { word: "audience", choices: ["演者", "聴衆", "監督", "作者"], answer: "聴衆" },
  { word: "element", choices: ["原因", "要素", "全体", "結果"], answer: "要素" },
  { word: "climate", choices: ["温度", "気候", "季節", "天気"], answer: "気候" },
  { word: "revolution", choices: ["進化", "革命", "停滞", "後退"], answer: "革命" },
  { word: "quarter", choices: ["一部", "全体", "四半期", "半分"], answer: "四半期" },
  { word: "furniture", choices: ["家電", "家具", "食料", "衣料"], answer: "家具" },
  { word: "brain", choices: ["心臓", "脳", "肺", "胃"], answer: "脳" },
  { word: "atmosphere", choices: ["空間", "時間", "雰囲気", "距離"], answer: "雰囲気" },
  { word: "property", choices: ["支出", "財産", "収入", "負債"], answer: "財産" },
  { word: "reward", choices: ["罰", "費用", "報酬", "損失"], answer: "報酬" },
  { word: "security", choices: ["不安", "安全", "脅威", "危険"], answer: "安全" },
  { word: "delight", choices: ["喜び", "恐れ", "悲しみ", "怒り"], answer: "喜び" },
  { word: "desert", choices: ["海洋", "砂漠", "森林", "山脈"], answer: "砂漠" },
  { word: "background", choices: ["前景", "側面", "背景", "中心"], answer: "背景" },
  { word: "trend", choices: ["減少", "増加", "傾向", "固定"], answer: "傾向" }
]
]
]
 
];

// HTML要素の取得
const optionsDiv = document.getElementById("options");
const treeImg = document.getElementById("tree-img");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const questionText = document.getElementById("question-text");
const resetButton = document.getElementById("reset-button"); // reset-buttonも取得

// 画像パスの配列
const treeImages = [
    'images/tree1.png',
    'images/tree2.png',
    'images/tree3.png',
    'images/tree4.png',
    'images/tree5.png',
    'images/tree6.png' // 必要に応じて追加
];

// グローバル変数
let currentQuestionIndex = 0; // currentQuestionからcurrentQuestionIndexに名称変更
let score = 0;
let missCount = 0;
let timerId = null; // timerからtimerIdに名称変更、nullで初期化
let timeLeft = 10;
const quizDuration = 10; // 1問あたりの時間
let selectedQuizData = []; // 新しく選択されたクイズデータを保持する配列

// --- 関数定義 ---

// 配列をシャッフルする関数
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// クイズを初期化し、30個の単語を選択して開始する関数
function initializeQuiz() {
    clearInterval(timerId); // 既存のタイマーがあれば停止
    currentQuestionIndex = 0;
    score = 0;
    missCount = 0;
    scoreDisplay.textContent = score;
    treeImg.src = treeImages[0]; // 木の画像を初期状態に戻す
    resetButton.style.display = 'none'; // リセットボタンを非表示に

    // quizDataをシャッフルしてから、最初の30個を選択
    // quizDataの数が30未満の場合を考慮して、Math.minを使用
    const numToSelect = Math.min(30, quizData.length);
    const shuffledAllQuizData = shuffleArray([...quizData]); // quizDataのコピーをシャッフル
    selectedQuizData = shuffledAllQuizData.slice(0, numToSelect); // 最初のnumToSelect個を選択

    showQuestion(); // 最初の問題を表示
}

// 問題を表示する関数
function showQuestion() {
    // 全ての問題が終了したら
    if (currentQuestionIndex >= selectedQuizData.length) {
        endGame();
        return;
    }

    clearInterval(timerId); // 前のタイマーを停止
    timeLeft = quizDuration; // 時間をリセット
    timerDisplay.textContent = `残り時間: ${timeLeft}秒`;
    startTimer(); // 新しいタイマーを開始

    // selectedQuizDataから現在の質問を取得
    const q = selectedQuizData[currentQuestionIndex];
    questionText.textContent = `"${q.word}" の意味は？`;

    optionsDiv.innerHTML = ""; // 選択肢をクリア

    // 選択肢をシャッフルして表示
    shuffleArray(q.choices).forEach(choice => {
        const btn = document.createElement("button");
        btn.textContent = choice;
        btn.classList.add("option-button"); // CSSスタイルのためのクラスを追加
        btn.onclick = () => {
            clearInterval(timerId); // 回答したらタイマーを停止
            checkAnswer(choice);
        };
        optionsDiv.appendChild(btn);
    });
}

// 回答をチェックする関数
function checkAnswer(selected) {
    // selectedQuizDataから正解を取得
    const correct = selectedQuizData[currentQuestionIndex].answer;

    if (selected === correct) {
        score++;
        scoreDisplay.textContent = score;
        updateTreeImage(); // 正解したら木を成長させる
        setTimeout(nextQuestion, 500); // 少し間を置いて次の問題へ
    } else {
        missCount++;
        showCorrectAnswer("不正解！"); // 不正解メッセージと正解を表示
    }
}

// 正解を表示し、次の問題へ進むボタンを表示する関数
function showCorrectAnswer(message) {
    clearInterval(timerId); // タイマー停止
    const correctAnswer = selectedQuizData[currentQuestionIndex].answer;
    questionText.textContent = `${message} 正解は「${correctAnswer}」でした。`;
    optionsDiv.innerHTML = "";

    const nextBtn = document.createElement("button");
    nextBtn.textContent = "次へ";
    nextBtn.classList.add("option-button"); // CSSスタイルのためのクラスを追加
    nextBtn.onclick = nextQuestion;
    optionsDiv.appendChild(nextBtn);
}

// 次の問題へ進む関数
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < selectedQuizData.length) {
        showQuestion();
    } else {
        endGame(); // 全ての問題が終了したらゲーム終了
    }
}

// タイマーを開始する関数
function startTimer() {
    timerId = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `残り時間: ${timeLeft}秒`;
        if (timeLeft <= 0) {
            clearInterval(timerId);
            // 時間切れの場合も不正解として扱い、正解を表示
            showCorrectAnswer("時間切れです！");
        }
    }, 1000);
}

// 木の画像を更新する関数
function updateTreeImage() {
    // スコアに応じて木の画像を変更
    // 例えば、selectedQuizDataの長さが30なら、5段階成長させるために 30 / 5 = 6点ごとに画像を切り替える
    const growthInterval = Math.ceil(selectedQuizData.length / (treeImages.length - 1)); // -1は初期画像を考慮
    const treeStage = Math.min(Math.floor(score / growthInterval), treeImages.length - 1);
    treeImg.src = treeImages[treeStage];
}

// ゲーム終了時の処理
function endGame() {
    clearInterval(timerId); // タイマー停止
    questionText.textContent = "🎉 お疲れさまでした！クイズ終了 🎉";
    optionsDiv.innerHTML = `
        <p>正解数: ${score}問</p>
        <p>ミス数: ${missCount}問</p>
    `;
    timerDisplay.textContent = "";
    scoreDisplay.textContent = score;
    resetButton.style.display = 'block'; // リセットボタンを表示
}

// --- イベントリスナー ---
resetButton.addEventListener('click', initializeQuiz); // 「もう一度プレイ」ボタンにイベントリスナーを設定

// アプリケーション起動時にクイズを開始
initializeQuiz();