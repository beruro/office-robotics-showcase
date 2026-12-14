window.SHOWCASE_DATA = {
  title: "Office Robotics Sim · 双臂桌面精细操作基准展示",
  subtitle: "MuJoCo 3.9.0 · 50 Hz 纯电机闭环控制 · 物理接触与流体守恒判分",
  stats: [
    { label: "任务套件", value: "3 组" },
    { label: "实渲视频", value: "8 段" },
    { label: "反事实全拒", value: "62 组" },
    { label: "正例通过率", value: "100%" },
  ],
  suites: [
    {
      id: "drybox",
      index: "01",
      name: "相机防潮箱开扣取相机",
      slug: "office-camera-drybox",
      tagline: "双臂协同扶箱、过死点双卡扣解锁、106° 掀盖与微单相机零碰提取",
      description:
        "1:1 物理还原 272 × 204 × 148 mm 气密相机防潮箱（56 个零反转程序化网格），配置透明聚碳酸酯箱体、硅胶密封圈铰链上盖、机械指针湿度计、双红色 0.085 N·m 过死点偏心卡扣及双槽 EVA 泡棉内胆。双台 Franka Emika Panda 机械臂在 50 Hz 纯电机闭环控制下依次完成扶箱抵持、双卡扣翻转解锁、单臂稳固掀盖、52 mm 镜头环夹取垂直提出与接收垫正立放置，并在选择性取件变体中保持旁侧 50mm f/1.8 备用镜头零触碰、位移 < 0.5 mm。",
      refImage: "media/refs/ref_drybox.jpg",
      refCaption: "原始需求实拍参考图 · 打开相机防潮箱并取出相机",
      heroImage: "media/images/drybox_camera_detail.jpg",
      heroCaption: "MuJoCo 3.9.0 1:1 物理仿真还原 · 透明箱体、微单与 50mm 镜头内腔",
      highlights: [
        "双红色过死点卡扣（0.085 N·m 凸轮阻力）：必须逐一翻转 > 38° 解锁（实测 68.0°），暴力拉盖自动判零",
        "强制双臂扶箱抵持判分：左臂对下箱体施加 ≥ 1.5 N 支撑力（峰值 11.47 N）协同右臂掀盖至 106.0° 后限位",
        "高细节微单相机（0.420 kg，24-70mm f/2.8 刻度）与 50mm 备用镜头干扰项：全程 0 手臂碰撞，稳态驻留 56 帧（阈值 25 帧）",
        "离线 Harbor 验分全过：重置穿透仅 0.003 mm、比特级复现及 16/16 反事实负例全拒",
      ],
      metrics: [
        { label: "正例 / 反事实", value: "2/2 · 16/16 全拒" },
        { label: "开盖 / 卡扣角", value: "106.0° · 68.0°" },
        { label: "扶箱峰值力", value: "11.47 N" },
        { label: "轨迹帧数 / 驻留", value: "1447 帧 · 56 帧" },
        { label: "手臂碰撞 / 穿透", value: "0 次 · 0.003 mm" },
      ],
      gallery: [
        {
          src: "media/images/drybox_camera_detail.jpg",
          title: "微单相机、50mm 备用镜头与电子吸湿盒内腔",
          caption:
            "透明聚碳酸酯箱体配压花 EVA 双槽泡棉、24-70mm f/2.8 微单机身、50mm f/1.8 干扰镜头与可重复使用电子除湿盒。",
        },
        {
          src: "media/images/drybox_latch.jpg",
          title: "双红色过死点卡扣与前部密封结构",
          caption:
            "左扣闭合锁紧与右扣翻转解锁细节特写，内置 0.085 N·m 过死点凸轮阻力与箱内指南贴纸。",
        },
        {
          src: "media/images/drybox_hygrometer.jpg",
          title: "上盖机械指针湿度计与提手特写",
          caption:
            "顶盖内嵌 DRY / WET 分区 %RH 湿度表盘与可折叠红色提手，四周压铸加强筋忠实还原实拍结构。",
        },
        {
          src: "media/images/drybox_overview.jpg",
          title: "双变体任务总览与验收摘要",
          caption:
            "横向展示 open-retrieve 与 open-selective 两套任务的场景布局、动作阶段与 25 帧稳态判分指标。",
        },
        {
          src: "media/images/drybox_hero_selective.jpg",
          title: "选择性取相机（open-selective）关键帧全览",
          caption:
            "从扶箱开双扣、掀盖至 106° 到绕开 50mm 备用镜头精准提出相机并正立归垫的全流程关键帧。",
        },
      ],
      videos: [
        {
          id: "01_drybox_open_retrieve",
          code: "01",
          caseName: "open-retrieve",
          title: "标准开双扣掀盖取相机",
          summary:
            "左臂抵持 1.216 kg 相机防潮箱，右臂依次拨开左右两枚红色偏心卡扣至 68.0°；左臂稳固扶箱（峰值 11.47 N）协同右臂掀盖至 106.0°，夹持 52 mm 镜头环垂直取出微单相机并正立放于接收垫，双臂撤离静置 56 帧通过验收。",
          src: "media/videos/01_drybox_open_retrieve.mp4",
          poster: "media/posters/01_drybox_open_retrieve.jpg",
          durationSec: 31.56,
          sizeMB: 9.06,
          resolution: "1920×1080",
          badges: ["Reward 1/1", "Lid 106.0°", "28.94 s 轨迹", "0 Collisions"],
        },
        {
          id: "02_drybox_open_selective",
          code: "02",
          caseName: "open-selective",
          title: "含 50mm 备用镜头干扰的选择性取相机",
          summary:
            "箱内右槽新增 0.210 kg 50mm f/1.8 备用镜头干扰项（箱体总重 1.256 kg）。双臂完成全套开扣、扶箱掀盖（106.0°）与微单相机垂直提取放置，全程备用镜头零触碰，位移仅 0.49 mm（限值 5 mm）。",
          src: "media/videos/02_drybox_open_selective.mp4",
          poster: "media/posters/02_drybox_open_selective.jpg",
          durationSec: 31.56,
          sizeMB: 9.19,
          resolution: "1920×1080",
          badges: ["Reward 1/1", "镜头偏移 0.49 mm", "零误触干扰", "0 Collisions"],
        },
      ],
    },
    {
      id: "basket",
      index: "02",
      name: "双臂收纳篮精准叠放",
      slug: "office-basket-stack",
      tagline: "空篮对准、7 件满载零倾洒、跨桌 38° 旋转换位与铰链支撑杆翻转锁止",
      description:
        "1:1 复刻办公桌开口式可叠放塑料收纳篮（172 × 216 × 132 mm，单篮 240 g，9 mm 嵌套承重沿与弧形侧窗），覆盖空篮标准叠放、含 65W 氮化镓充电器/卷绕数据线/酒精消毒棉片等 7 件满载叠放（总载荷 383 g）、左右跨位 +38° 偏航大角度重定向，以及含被动铰链翻转支撑杆（146° 翻折入槽承重 0.63 N）四套高难变体。全套任务实现亚毫米级 XY 对齐（≤ 1.03 mm）与微米级落座高度误差（≤ 4.1 μm）。",
      refImage: "media/refs/ref_basket.jpg",
      refCaption: "原始需求实拍参考图 · 将蓝色与绿色桌面收纳篮叠放",
      heroImage: "media/images/basket_loaded_detail.jpg",
      heroCaption: "MuJoCo 3.9.0 1:1 物理仿真还原 · 7 件满载收纳篮与叠放稳态",
      highlights: [
        "亚毫米嵌套落座：4 组变体 XY 对齐误差仅 0.95–1.03 mm（阈值 12 mm）、偏航误差 ≤ 0.07°、落座高度 Δz = 123.00 mm（误差 ≤ 4.1 μm）",
        "7 件真实桌面满载零外溢：绿篮 260 g（双充电器、卷绕 USB-C 线、扩展坞）+ 蓝篮 123 g（酒精棉片盒、两袋锯齿铝箔湿巾），搬运峰值倾角仅 1.33°",
        "纯物理接触翻转支撑杆（stack-flip-bar）：左臂将 26 g 铰链横杆从 2.55 rad（~146°）拨入 0.00° 止动槽，实际承重 0.63 N（≥ 25% 蓝篮重力），未翻杆直接叠放立即塌陷判零",
        "29/29 反事实全拒：拦截未翻杆、侧放、悬边、反置 180°、撞移底座、未松爪与满载倾洒等全部作弊与失效模式",
      ],
      metrics: [
        { label: "正例 / 反事实", value: "4/4 · 29/29 全拒" },
        { label: "XY 对齐误差", value: "0.95–1.03 mm" },
        { label: "落座高度 Δz 误差", value: "1.7–4.1 μm" },
        { label: "满载搬运倾角", value: "1.33° (限 22°)" },
        { label: "翻转杆承重", value: "0.63 N (≥ 25%)" },
      ],
      gallery: [
        {
          src: "media/images/basket_loaded_detail.jpg",
          title: "满载实物还原：65W 氮化镓充电器、数据线与酒精棉片",
          caption:
            "初始分离态 vs 8.46 s 稳态叠放对比：7/7 载荷件完好居腔、底座承重 8.47 N、上篮支撑 3.56 N，零外溢零跨篮碰撞。",
        },
        {
          src: "media/images/basket_flip_bar_closeup.jpg",
          title: "铰链翻转支撑杆三阶段微距",
          caption:
            "展示铰链横杆从初始外翻 147°、左臂纯接触拨入 0.6° 止动槽，到最终稳固托举蓝色收纳篮（0.63 N 支反力）全过程。",
        },
        {
          src: "media/images/basket_seam_closeup.jpg",
          title: "9 mm 嵌套承重沿与弧形侧窗接缝微距",
          caption:
            "空篮与满载嵌套接缝特写：上篮 5 mm 底部支脚严丝合缝落入 z = 123 mm 承重凸缘与前横杆卡槽，零穿模零悬空。",
        },
        {
          src: "media/images/basket_overview.jpg",
          title: "四组变体任务总览与物理验收卡片",
          caption:
            "一览 Empty、Loaded、Rotated Swap 与 Flip Bar 四套案例的初始布局、叠放终态及关键力学验收指标。",
        },
        {
          src: "media/images/basket_flip_bar_hero.jpg",
          title: "翻转杆叠放（stack-flip-bar）六阶段关键帧",
          caption:
            "完整拆解翻杆入槽、双臂夹持蓝篮、抬升过障、精准落座与撤离静置 34 帧的闭环执行轨迹。",
        },
      ],
      videos: [
        {
          id: "03_basket_blue_on_green",
          code: "03",
          caseName: "stack-blue-on-green",
          title: "空篮标准双臂对齐叠放",
          summary:
            "双臂对称夹持初始偏角 +16° 的 240 g 蓝色收纳篮，平稳抬升（搬运峰值倾角 0.62°）并旋正至 0° 后落座于绿色底篮 9 mm 嵌套凸缘，最终 XY 误差 0.95 mm、偏航误差 0.01°、支撑力 2.35 N，34 帧稳态验收通过。",
          src: "media/videos/03_basket_blue_on_green.mp4",
          poster: "media/posters/03_basket_blue_on_green.jpg",
          durationSec: 9.48,
          sizeMB: 1.45,
          resolution: "1280×800",
          badges: ["Reward 1/1", "XY 0.95 mm", "Yaw 0.01°", "0 Collisions"],
        },
        {
          id: "04_basket_loaded",
          code: "04",
          caseName: "stack-loaded",
          title: "7 件办公满载收纳篮平稳叠放",
          summary:
            "绿篮内置白色双口充电器、65W 黑色氮化镓充电头、卷绕数据线与扩展坞（260 g），蓝篮满载酒精棉片盒与两袋湿巾（123 g）。双臂全程以 ≤ 1.33° 倾角将满载蓝篮平稳叠放至绿篮上方，7/7 物品全部稳留腔内，总叠放支撑 3.56 N。",
          src: "media/videos/04_basket_loaded.mp4",
          poster: "media/posters/04_basket_loaded.jpg",
          durationSec: 9.48,
          sizeMB: 1.48,
          resolution: "1280×800",
          badges: ["Reward 1/1", "7/7 物品完好", "倾角 1.33°", "支撑 3.56 N"],
        },
        {
          id: "05_basket_rotated_swap",
          code: "05",
          caseName: "stack-rotated-swap",
          title: "左右镜像跨位与 +38° 旋转换位叠放",
          summary:
            "蓝绿篮左右位置互换且初始大偏角错位（蓝篮在左 -26°、绿篮在右 +12°）。双臂协调完成左至右跨桌搬运与 +38° 偏航大角度重定向，以 1.03 mm XY 误差和 0.03° 偏航精度严密咬合落座。",
          src: "media/videos/05_basket_rotated_swap.mp4",
          poster: "media/posters/05_basket_rotated_swap.jpg",
          durationSec: 9.48,
          sizeMB: 1.52,
          resolution: "1280×800",
          badges: ["Reward 1/1", "ΔYaw +38°", "XY 1.03 mm", "Yaw 0.03°"],
        },
        {
          id: "06_basket_flip_bar",
          code: "06",
          caseName: "stack-flip-bar",
          title: "铰链翻转支撑杆解锁落位再叠放",
          summary:
            "绿篮配备外翻 2.55 rad（~146°）的 26 g 活动前支撑杆，未翻入止动槽则上篮塌陷。左臂先以纯接触方式将支撑杆准确拨入 0.00° 止动槽，双臂再抬起带阶梯嵌套领口的蓝篮平稳落座，支撑杆实测承重 0.63 N（满足 ≥ 25% 蓝篮重力），XY 误差 0.97 mm。",
          src: "media/videos/06_basket_flip_bar.mp4",
          poster: "media/posters/06_basket_flip_bar.jpg",
          durationSec: 14.72,
          sizeMB: 2.23,
          resolution: "1280×800",
          badges: ["Reward 1/1", "翻杆 146°→0°", "杆承重 0.63 N", "XY 0.97 mm"],
        },
      ],
    },
    {
      id: "oil",
      index: "03",
      name: "双臂精准定量倒橄榄油",
      slug: "office-oil-pour",
      tagline: "掀盖、D 型把手双指捏持、射线追踪粘性油柱定量倾倒、零滴漏归位与合盖闭环",
      description:
        "1:1 建模 750 mL 橄榄油透明瓶（0.620 kg，含防滴漏内嘴、+X 凹槽 D 型把手与阻尼铰链翻盖，初始注油 450.0 mL）及旁侧 0.320 kg 玻璃调味罐干扰项。MuJoCo 3.9.0 内置质量守恒粘性流体与 mj_ray 射线遮挡判分模型，支持陶瓷量碗 50 mL 定量倾倒（D16-A）与迷你不粘煎锅 30 mL 精准倾倒兼合盖归位（D16-B）双变体，实测两案滴漏量均为 0.0 mL、旁侧调味罐零扰动。",
      refImage: "media/refs/ref_oil.jpg",
      refCaption: "原始需求实拍参考图 · 橄榄油 D 型把手油瓶与旁侧调味罐",
      heroImage: "media/images/oil_bowl_pouring.jpg",
      heroCaption: "MuJoCo 3.9.0 1:1 物理仿真还原 · 黄金粘性油柱倾倒与液面上升",
      highlights: [
        "质量守恒粘性流体 + 射线追踪捕获：倾角过阈值（77.6°）方才出流，每帧以 mj_ray 校验无遮挡落入容器口，剩余油量 + 容器捕获 + 外溢严密守恒",
        "双任务精准定量且 0.0 mL 零滴漏：D16-A 陶瓷碗实测注入 49.39 mL（目标 50 ± 8 mL），D16-B 迷你煎锅实测注入 29.86 mL（目标 30 ± 6 mL）并复盖至 -0.01°",
        "真实多阶段精细接触：左臂拨开翻盖至 95.9° → 右臂高摩擦弹性指垫双指捏持 D 型把手提瓶倾倒 → 放回油垫（误差 ≤ 4.8 mm）→ D16-B 闭盖收尾",
        "17/17 反事实负例全拒：严苛拦截闭盖倒油、容器外洒、欠量、过量、碰倒旁侧调味罐、未放回油垫、未松爪与 D16-B 漏合盖等违规轨迹",
      ],
      metrics: [
        { label: "正例 / 反事实", value: "2/2 · 17/17 全拒" },
        { label: "D16-A 陶瓷碗注入", value: "49.39 / 50.0 mL" },
        { label: "D16-B 煎锅注入", value: "29.86 / 30.0 mL" },
        { label: "全程外溢 / 碰撞", value: "0.0 mL · 0 次" },
        { label: "油瓶归垫 / 罐偏移", value: "≤ 4.8 mm · 0.0 mm" },
      ],
      gallery: [
        {
          src: "media/images/oil_bowl_pouring.jpg",
          title: "D16-A 陶瓷量碗 50 mL 黄金油柱倾倒特写",
          caption:
            "油瓶倾角 94.0° 倾倒瞬间：瓶内倾斜液面、防滴漏导流嘴、28 段粘性抛物油柱与碗内上升弯液面清晰可见，旁侧调味罐零位移。",
        },
        {
          src: "media/images/oil_skillet_pouring.jpg",
          title: "D16-B 迷你煎锅 30 mL 精准定量倾倒特写",
          caption:
            "针对 Ø88 mm 浅口黑锅精准控量，黄金油柱居中落入锅心，外溢 0.0 mL，倾倒后自动放回油垫并完成铰链翻盖合盖。",
        },
        {
          src: "media/images/oil_overview.jpg",
          title: "双变体全流程四阶段对比总览",
          caption:
            "横向呈现初始重置、开盖抓把、黄金油柱倾倒与 Reward 1/1 稳态四列对比，覆盖 D16-A 与 D16-B 全部验收节点。",
        },
        {
          src: "media/images/oil_bowl_hero.jpg",
          title: "D16-A 陶瓷碗倾倒多视角关键帧",
          caption:
            "从初始态到 49.39 mL 注入完成、油瓶垂直归垫与双臂撤离 131 帧稳态的完整多视角验证图板。",
        },
        {
          src: "media/images/oil_skillet_hero.jpg",
          title: "D16-B 煎锅倾倒兼合盖多视角关键帧",
          caption:
            "完整记录 29.86 mL 精准注油、稳妥归垫、左臂精细压合铰链翻盖（-0.01°）与 102 帧稳态验收。",
        },
      ],
      videos: [
        {
          id: "07_oil_pour_bowl",
          code: "07",
          caseName: "pour-oil-bowl",
          title: "D16-A 陶瓷量碗 50 mL 精准倒油",
          summary:
            "左臂先拨开橄榄油瓶铰链翻盖至 95.9°，右臂双指捏持 D 型把手平稳提瓶移至 Ø112 mm 陶瓷量碗上方并倾倒至最大 94.7°，精准注入 49.39 mL（目标 42–58 mL，外溢 0.0 mL），随后直立放回油垫（偏差 4.67 mm），旁侧调味罐 0.0 mm 零扰动。",
          src: "media/videos/07_oil_pour_bowl.mp4",
          poster: "media/posters/07_oil_pour_bowl.jpg",
          durationSec: 19.88,
          sizeMB: 3.4,
          resolution: "1280×800",
          badges: ["Reward 1/1", "49.39 / 50 mL", "Spill 0.0 mL", "0 Collisions"],
        },
        {
          id: "08_oil_pour_skillet",
          code: "08",
          caseName: "pour-oil-skillet",
          title: "D16-B 迷你煎锅 30 mL 倒油并合盖",
          summary:
            "面对更窄更浅的 Ø88 × 36 mm 迷你不粘煎锅，完成掀盖、提瓶、最大 94.6° 倾斜注入 29.86 mL（目标 24–36 mL，外溢 0.0 mL）并直立归垫（偏差 4.81 mm），最后左臂精细下压将铰链翻盖严密合回至 -0.01°（限值 ≤ 0.18 rad），102 帧稳态验收通过。",
          src: "media/videos/08_oil_pour_skillet.mp4",
          poster: "media/posters/08_oil_pour_skillet.jpg",
          durationSec: 23.04,
          sizeMB: 4.51,
          resolution: "1280×800",
          badges: ["Reward 1/1", "29.86 / 30 mL", "Spill 0.0 mL", "Recap -0.01°"],
        },
      ],
    },
  ],
};
