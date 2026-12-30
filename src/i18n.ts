export type Lang = 'zh' | 'en';

export interface Translations {
  liveBadge: string;
  labTag: string;
  title: string;
  subtitle: string;
  introPrefix: string;
  introHighlight: string;
  introSuffix: string;
  pause: string;
  resume: string;
  reset: string;
  presetsTitle: string;
  customTag: string;
  paramsTitle: string;
  arrivalLabel: string;
  arrivalUnit: string;
  arrivalTipTitle: string;
  arrivalTipText: string;
  riseLabel: string;
  riseUnit: string;
  riseTipTitle: string;
  riseTipText: string;
  riseMeta: (steps: number, sec: number) => string;
  riseMin: string;
  riseMax: string;
  walkLabel: string;
  walkTipTitle: string;
  walkTipText: string;
  walkEffective: (pct: number) => string;
  realisticTitle: string;
  trainSurgeBadge: string;
  trainBurstLabel: string;
  trainBurstTipTitle: string;
  trainBurstTipText: string;
  heightDecayLabel: string;
  heightDecayTipTitle: string;
  heightDecayTipText: string;
  impatienceLabel: string;
  impatienceOff: string;
  impatienceVal: (n: number) => string;
  impatienceTipTitle: string;
  impatienceTipText: string;
  bulkyLabel: string;
  bulkyTipTitle: string;
  bulkyTipText: string;
  verdictLeading: string;
  verdictWarmupPill: string;
  verdictWarmupTitle: string;
  verdictWarmupDesc: string;
  verdictStandFaster: (s: string) => string;
  verdictStandShorter: (n: number) => string;
  verdictStandTitle: string;
  verdictStandDesc: (qDiff: number, tDiff: string) => string;
  verdictWalkFaster: (s: string) => string;
  verdictWalkTitle: string;
  verdictWalkDesc: string;
  verdictTiePill: (s: string) => string;
  verdictTieTitle: string;
  verdictTieDesc: string;
  legendTitle: string;
  legendWalk: string;
  legendBulky: string;
  legendStandLeft: string;
  legendSwitched: string;
  legendStandRight: string;
  leftTitle: string;
  leftSubtitle: string;
  leftQueueSub: (w: number, s: number) => string;
  leftCapNote: string;
  rightTitle: string;
  rightSubtitle: string;
  rightQueueSub: (l: number, r: number) => string;
  rightCapNote: string;
  throughputLabel: string;
  throughputUnit: string;
  queueLabel: string;
  paxUnit: string;
  avgTimeLabel: string;
  secUnit: string;
  avgTimeSub: string;
  servedLabel: string;
  canvasWalk: string;
  canvasStand: string;
  canvasEntry: string;
  canvasWatermark: (rise: number, steps: number) => string;
  equityTitle: string;
  equityTipTitle: string;
  equityTipText: string;
  equitySub: string;
  eqWalkerTitle: string;
  eqWalkerSaved: (s: string) => string;
  eqWaitingSample: string;
  eqStanderTitle: string;
  eqSwitched: (n: number) => string;
  eqNoSwitch: string;
  eqP90LeftTitle: string;
  eqP90TipTitle: string;
  eqP90TipText: string;
  eqP90SubLeft: string;
  eqP90RightTitle: string;
  eqP90SubRight: string;
  chartTitle: string;
  chartSub: string;
  chartTabThroughput: string;
  chartTabQueue: string;
  chartTabAvgTime: string;
  chartSeriesLeft: string;
  chartSeriesRight: string;
  chartUnitThroughput: string;
  chartUnitQueue: string;
  chartUnitAvgTime: string;
  presets: Record<string, { label: string; shortName: string }>;
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  zh: {
    liveBadge: 'LIVE SIMULATION',
    labTag: 'HK TRANSIT FLOW LAB',
    title: '扶手電梯效率模擬器',
    subtitle: '左行右企 vs 左右企穩',
    introPrefix: '兩邊接收',
    introHighlight: '完全相同',
    introSuffix: '嘅乘客到達流量。拖動滑桿或切換情境，即時睇邊個模式喺不同人流、電梯長度同行梯意願下更有效率。',
    pause: '暫停',
    resume: '繼續',
    reset: '重設',
    presetsTitle: '場景 Presets',
    customTag: '自訂參數',
    paramsTitle: '參數調校',
    arrivalLabel: '人流密度 (到達率)',
    arrivalUnit: '人/分鐘',
    arrivalTipTitle: '人流密度',
    arrivalTipText: '平均每分鐘有幾多乘客行到電梯入口。單條企線上限約 56 人/分，兩條企線加埋上限約 113 人/分。',
    riseLabel: '電梯垂直高度',
    riseUnit: '米',
    riseTipTitle: '電梯垂直高度',
    riseTipText: '以標準 30° 傾角計算，高度越大代表電梯越長（例如 24 米約等於 8 層樓高、約 120 級）。',
    riseMeta: (steps, sec) => `約 ${steps} 級・企約 ${sec} 秒`,
    riseMin: '6m (短梯)',
    riseMax: '30m (長梯)',
    walkLabel: '願意行梯比例',
    walkTipTitle: '願意行梯比例',
    walkTipText: '乘客當中有幾多 % 願意行左線。若開啟下方「高度疲勞」，系統會再按電梯長度自動調低實際比例。',
    walkEffective: (pct) => `實際 ${pct}%`,
    realisticTitle: '真實港鐵變量',
    trainSurgeBadge: '列車開門湧入中',
    trainBurstLabel: '列車脈衝',
    trainBurstTipTitle: '列車脈衝（開門湧入）',
    trainBurstTipText: '真實地鐵唔係每秒均勻有人嚟，而係每班車開門突然湧出一大班人（模擬每 45 秒一次 2.4× 高峰），再接一段回落空檔；長期平均人流維持不變。',
    heightDecayLabel: '高度疲勞',
    heightDecayTipTitle: '高度疲勞效應',
    heightDecayTipText: '電梯越高，越少乘客願意行足全程。開啟後，拉高電梯會自動遞減實際行梯率（例如短梯約 70%+，24m 長梯跌至約 35%）。',
    impatienceLabel: '轉線容忍門檻 (左企塞線)',
    impatienceOff: '關閉',
    impatienceVal: (n) => `差 ${n} 人`,
    impatienceTipTitle: '唔耐煩轉線（塞住行梯）',
    impatienceTipText: '當「左行右企」嘅右線隊伍比左線多過呢個人數，企定客就會唔耐煩轉去左線「企喺度」，形成粉紅圈標示嘅乘客，直接塞住後面行梯客。',
    bulkyLabel: '大型行李 / 拖篋比例',
    bulkyTipTitle: '大型行李 / 拖篋',
    bulkyTipText: '帶大件行李或嬰兒車嘅乘客唔會行梯，而且前後需要多佔 1.5 級安全空間（畫面以靛藍色圓點加小行李箱標示）。',
    verdictLeading: '目前效率領先',
    verdictWarmupPill: '模擬熱身中',
    verdictWarmupTitle: '數據累積中，請稍候幾秒',
    verdictWarmupDesc: '乘客剛開始到頂離開，稍後即可見到排隊積壓同平均耗時差距。',
    verdictStandFaster: (s) => `快 ${s}s`,
    verdictStandShorter: (n) => `少排 ${n} 人`,
    verdictStandTitle: '左右企穩 明顯勝出',
    verdictStandDesc: (qDiff, tDiff) => `企線負載平均，大幅減少入口排隊時間（少排約 ${qDiff} 人），整體平均耗時比左行右企快 ${tDiff} 秒。`,
    verdictWalkFaster: (s) => `快 ${s}s`,
    verdictWalkTitle: '左行右企 佔優',
    verdictWalkDesc: '人流未逼爆而且願意行梯比例高，入口冇嚴重排隊，容許左邊行上反而令整體更快到頂！',
    verdictTiePill: (s) => `相差 ${s}s`,
    verdictTieTitle: '兩種策略表現相若',
    verdictTieDesc: '而家剛好喺效率交叉點附近！試下再推高人流密度或者拉長電梯，就會睇到左右企穩開始拉開差距。',
    legendTitle: '圖例',
    legendWalk: '行梯客 (+0.5 m/s)',
    legendBulky: '大型行李 / 拖篋',
    legendStandLeft: '左梯企定',
    legendSwitched: '唔耐煩轉左線',
    legendStandRight: '右梯企穩分流',
    leftTitle: '左行右企',
    leftSubtitle: '左線行上・右線企定',
    leftQueueSub: (w, s) => `行 ${w} / 企 ${s}`,
    leftCapNote: '企線上限 ~56',
    rightTitle: '左右企穩',
    rightSubtitle: '兩線企定・自動平衡隊伍',
    rightQueueSub: (l, r) => `左 ${l} / 右 ${r}`,
    rightCapNote: '理論上限 ~113',
    throughputLabel: '即時流量',
    throughputUnit: '人/分',
    queueLabel: '入口排隊',
    paxUnit: '人',
    avgTimeLabel: '平均總耗時',
    secUnit: '秒',
    avgTimeSub: '排隊＋乘搭',
    servedLabel: '已疏導',
    canvasWalk: '行 WALK',
    canvasStand: '企 STAND',
    canvasEntry: '入口排隊區 ENTRY',
    canvasWatermark: (rise, steps) => `${rise}m 高度 • ${steps} 級`,
    equityTitle: '個體視角與公平性對比',
    equityTipTitle: '點解唔只睇「平均時間」？',
    equityTipText: '好多人覺得「左行右企」快，係因為淨係睇行梯嗰班人；但同時會將排隊時間轉嫁俾企定客。呢度並列兩班人嘅實際耗時差距。',
    equitySub: '睇清楚「行快咗嗰班人」同「最慢 10% 乘客」嘅時間代價',
    eqWalkerTitle: '左行右企｜行梯者平均',
    eqWalkerSaved: (s) => `比企線快 ${s} 秒`,
    eqWaitingSample: '等待足夠樣本',
    eqStanderTitle: '左行右企｜企定者平均',
    eqSwitched: (n) => `已有 ${n} 人唔耐煩轉左線`,
    eqNoSwitch: '未有乘客轉線',
    eqP90LeftTitle: '最慢 10% (P90)｜左行右企',
    eqP90TipTitle: '咩係 P90？',
    eqP90TipText: '代表有 90% 乘客快過呢個時間，得最唔好彩嗰 10% 要等得更耐——用嚟衡量「塞車最慘情況」。',
    eqP90SubLeft: '最尾段乘客總耗時',
    eqP90RightTitle: '最慢 10% (P90)｜左右企穩',
    eqP90SubRight: '相比左行右企最慢 10%',
    chartTitle: '即時流量數據圖表',
    chartSub: '每模擬 1 秒更新一次，比較過去 90 秒兩邊表現',
    chartTabThroughput: '即時流量 (人/分)',
    chartTabQueue: '入口排隊人數',
    chartTabAvgTime: '平均總耗時 (秒)',
    chartSeriesLeft: '左行右企',
    chartSeriesRight: '左右企穩',
    chartUnitThroughput: '人/分',
    chartUnitQueue: '人',
    chartUnitAvgTime: '秒',
    presets: {
      admiralty: { label: '繁忙轉車站 (24m・爆人)', shortName: '繁忙轉車站' },
      deepSurge: { label: '超長梯塞車 (28m・低行梯率)', shortName: '超長梯塞車' },
      tipping: { label: '臨界點對決 (14m・一半人行)', shortName: '臨界點對決' },
      offpeak: { label: '短出口非繁忙 (8m・高行梯率)', shortName: '短出口非繁忙' },
    },
  },
  en: {
    liveBadge: 'LIVE SIMULATION',
    labTag: 'HK TRANSIT FLOW LAB',
    title: 'Escalator Efficiency Simulator',
    subtitle: 'Walk Left / Stand Right vs Stand Both Sides',
    introPrefix: 'Both escalators process the ',
    introHighlight: 'exact same',
    introSuffix: ' passenger arrival stream. Adjust sliders or switch scenarios to see which policy wins across crowd levels, length, and walking habits.',
    pause: 'Pause',
    resume: 'Resume',
    reset: 'Reset',
    presetsTitle: 'Presets',
    customTag: 'Custom',
    paramsTitle: 'Parameters',
    arrivalLabel: 'Arrival Rate (Crowd)',
    arrivalUnit: 'pax/min',
    arrivalTipTitle: 'Arrival Rate',
    arrivalTipText: 'Average number of passengers arriving per minute. A single standing lane caps at ~56 pax/min, while dual standing reaches ~113 pax/min.',
    riseLabel: 'Vertical Rise',
    riseUnit: 'm',
    riseTipTitle: 'Vertical Rise',
    riseTipText: 'Assuming a standard 30° incline, higher vertical rise means a much longer ride (24 m is roughly 8 storeys, ~120 steps).',
    riseMeta: (steps, sec) => `~${steps} steps • ~${sec}s ride`,
    riseMin: '6m (Short)',
    riseMax: '30m (Long)',
    walkLabel: 'Willing to Walk',
    walkTipTitle: 'Willing to Walk',
    walkTipText: 'Share of passengers who choose to walk up the left lane. If Height Fatigue is enabled, this scales down automatically for taller escalators.',
    walkEffective: (pct) => `Eff. ${pct}%`,
    realisticTitle: 'Realistic Factors',
    trainSurgeBadge: 'Train Door Surge',
    trainBurstLabel: 'Train Bursts',
    trainBurstTipTitle: 'Train Arrival Bursts',
    trainBurstTipText: 'Real metros arrive in waves rather than smoothly. Triggers a 2.4× surge every 45s followed by a lull, keeping the long-run average arrival rate identical.',
    heightDecayLabel: 'Height Fatigue',
    heightDecayTipTitle: 'Height Fatigue Decay',
    heightDecayTipText: 'Fewer riders walk up very tall escalators. When enabled, effective walking rate drops as vertical rise increases (~70%+ short vs ~35% at 24m).',
    impatienceLabel: 'Lane-Switch Threshold',
    impatienceOff: 'Off',
    impatienceVal: (n) => `+${n} pax`,
    impatienceTipTitle: 'Impatient Lane-Switching',
    impatienceTipText: 'When the right standing queue exceeds the left lane by this count, standers jump into the left lane and stand still (rose ring), blocking walkers behind.',
    bulkyLabel: 'Bulky Luggage / Strollers',
    bulkyTipTitle: 'Bulky Luggage Ratio',
    bulkyTipText: 'Riders with suitcases or strollers never walk and require +1.5 extra steps of headway (indigo dot with mini suitcase icon).',
    verdictLeading: 'Currently Leading',
    verdictWarmupPill: 'Warming up',
    verdictWarmupTitle: 'Gathering initial data…',
    verdictWarmupDesc: 'Riders are still reaching the top exit. Comparisons will stabilize in a few seconds.',
    verdictStandFaster: (s) => `${s}s faster`,
    verdictStandShorter: (n) => `${n} fewer waiting`,
    verdictStandTitle: 'Stand Both Sides Wins',
    verdictStandDesc: (qDiff, tDiff) => `Load-balancing both lanes shrinks the queue (${qDiff} fewer waiting) and cuts average total trip time by ${tDiff}s.`,
    verdictWalkFaster: (s) => `${s}s faster`,
    verdictWalkTitle: 'Walk Left / Stand Right Wins',
    verdictWalkDesc: 'Traffic is light enough and walking demand is high enough that the fast lane clears riders quicker without severe queue buildup.',
    verdictTiePill: (s) => `Within ${s}s`,
    verdictTieTitle: 'Near the Tipping Point',
    verdictTieDesc: 'Both strategies perform similarly right now. Try raising arrival rate or escalator height to watch Stand Both Sides pull ahead.',
    legendTitle: 'Legend',
    legendWalk: 'Walker (+0.5 m/s)',
    legendBulky: 'Bulky Luggage',
    legendStandLeft: 'Left-sim Stander',
    legendSwitched: 'Blocked Walk Lane',
    legendStandRight: 'Stand-Both Rider',
    leftTitle: 'Walk Left / Stand Right',
    leftSubtitle: 'Walk left lane • Stand right lane',
    leftQueueSub: (w, s) => `Walk ${w} / Stand ${s}`,
    leftCapNote: 'Stand cap ~56',
    rightTitle: 'Stand Both Sides',
    rightSubtitle: 'Stand both lanes • Auto load-balanced',
    rightQueueSub: (l, r) => `L ${l} / R ${r}`,
    rightCapNote: 'Theory cap ~113',
    throughputLabel: 'Throughput',
    throughputUnit: 'pax/min',
    queueLabel: 'Queue',
    paxUnit: 'pax',
    avgTimeLabel: 'Avg Trip Time',
    secUnit: 's',
    avgTimeSub: 'Wait + ride',
    servedLabel: 'Served',
    canvasWalk: 'WALK',
    canvasStand: 'STAND',
    canvasEntry: 'ENTRY QUEUE',
    canvasWatermark: (rise, steps) => `${rise}m RISE • ${steps} STEPS`,
    equityTitle: 'Individual Fairness & P90',
    equityTipTitle: 'Why not look only at the average?',
    equityTipText: 'Walk-left feels fast to walkers, yet shifts queue delays onto standers. These metrics reveal who saves time and who pays the wait cost.',
    equitySub: 'Compare time saved by walkers vs. the slowest 10% (P90) passengers',
    eqWalkerTitle: 'Walk/Stand | Walker Avg',
    eqWalkerSaved: (s) => `${s}s faster than standers`,
    eqWaitingSample: 'Collecting samples…',
    eqStanderTitle: 'Walk/Stand | Stander Avg',
    eqSwitched: (n) => `${n} switched to walk lane`,
    eqNoSwitch: 'No lane switches yet',
    eqP90LeftTitle: 'Slowest 10% (P90) | Walk/Stand',
    eqP90TipTitle: 'What is P90?',
    eqP90TipText: '90% of riders finish faster than this value, while the unluckiest 10% wait even longer—capturing worst-case congestion.',
    eqP90SubLeft: 'Worst-case total trip time',
    eqP90RightTitle: 'Slowest 10% (P90) | Stand Both',
    eqP90SubRight: 'vs. Walk Left / Stand Right P90',
    chartTitle: 'Live Flow Charts',
    chartSub: 'Updated every simulated second across the last 90 seconds',
    chartTabThroughput: 'Throughput (pax/min)',
    chartTabQueue: 'Queue Length',
    chartTabAvgTime: 'Avg Trip Time (s)',
    chartSeriesLeft: 'Walk Left / Stand Right',
    chartSeriesRight: 'Stand Both Sides',
    chartUnitThroughput: 'pax/min',
    chartUnitQueue: 'pax',
    chartUnitAvgTime: 's',
    presets: {
      admiralty: { label: 'Peak Interchange (24m)', shortName: 'Peak Interchange' },
      deepSurge: { label: 'Long Escalator Surge (28m)', shortName: 'Long Escalator Surge' },
      tipping: { label: 'Tipping Point (14m • 50% Walk)', shortName: 'Tipping Point' },
      offpeak: { label: 'Short Exit Off-Peak (8m)', shortName: 'Short Exit Off-Peak' },
    },
  },
};
