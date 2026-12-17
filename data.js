window.SHOWCASE_DATA = {
  "title": "Office Robotics · 双臂具身操作仿真展厅",
  "subtitle": "77 段物理闭环实渲 · 28 组任务模块 · 办公 / 茶水 / 机房 / 文印 / 双臂工具",
  "stats": [
    {
      "label": "实渲视频",
      "value": "77 段"
    },
    {
      "label": "任务模块",
      "value": "28 组"
    },
    {
      "label": "覆盖领域",
      "value": "5 大类"
    },
    {
      "label": "精选基准",
      "value": "6 组"
    }
  ],
  "domains": [
    {
      "id": "all",
      "label": "全部任务",
      "shortLabel": "全部",
      "icon": "grid"
    },
    {
      "id": "featured",
      "label": "精选实拍对照",
      "shortLabel": "精选对照",
      "icon": "spark",
      "isFeaturedFilter": true
    },
    {
      "id": "workstation",
      "label": "办公与文具",
      "shortLabel": "办公文具",
      "icon": "desk"
    },
    {
      "id": "pantry",
      "label": "茶水与厨房",
      "shortLabel": "茶水厨房",
      "icon": "cup"
    },
    {
      "id": "it",
      "label": "机房与硬件",
      "shortLabel": "机房硬件",
      "icon": "cpu"
    },
    {
      "id": "copyroom",
      "label": "打印与会议",
      "shortLabel": "打印会议",
      "icon": "printer"
    },
    {
      "id": "dexterous",
      "label": "通用双臂工具",
      "shortLabel": "通用双臂",
      "icon": "arm"
    }
  ],
  "featuredSuites": [
    {
      "id": "drybox",
      "index": "01",
      "moduleId": "office-camera-drybox",
      "name": "相机防潮箱开扣取相机",
      "slug": "office-camera-drybox",
      "tagline": "双臂协同扶箱、过死点双卡扣解锁、106° 掀盖与微单相机零碰提取",
      "description": "1:1 物理还原 272 × 204 × 148 mm 气密相机防潮箱（56 个零反转程序化网格），配置透明聚碳酸酯箱体、硅胶密封圈铰链上盖、机械指针湿度计、双红色 0.085 N·m 过死点偏心卡扣及双槽 EVA 泡棉内胆。双台 Franka Emika Panda 机械臂在 50 Hz 纯电机闭环控制下依次完成扶箱抵持、双卡扣翻转解锁、单臂稳固掀盖、52 mm 镜头环夹取垂直提出与接收垫正立放置，并在选择性取件变体中保持旁侧 50mm f/1.8 备用镜头零触碰、位移 < 0.5 mm。",
      "refImage": "media/refs/ref_drybox.jpg",
      "refCaption": "原始需求实拍参考图 · 打开相机防潮箱并取出相机",
      "heroImage": "media/images/drybox_camera_detail.jpg",
      "heroCaption": "MuJoCo 3.9.0 1:1 物理仿真还原 · 透明箱体、微单与 50mm 镜头内腔",
      "highlights": [
        "双红色过死点卡扣（0.085 N·m 凸轮阻力）：必须逐一翻转 > 38° 解锁（实测 68.0°），暴力拉盖自动判零",
        "强制双臂扶箱抵持判分：左臂对下箱体施加 ≥ 1.5 N 支撑力（峰值 11.47 N）协同右臂掀盖至 106.0° 后限位",
        "高细节微单相机（0.420 kg，24-70mm f/2.8 刻度）与 50mm 备用镜头干扰项：全程 0 手臂碰撞，稳态驻留 56 帧（阈值 25 帧）",
        "离线 Harbor 验分全过：重置穿透仅 0.003 mm、比特级复现及 16/16 反事实负例全拒"
      ],
      "metrics": [
        {
          "label": "正例 / 反事实",
          "value": "2/2 · 16/16 全拒"
        },
        {
          "label": "开盖 / 卡扣角",
          "value": "106.0° · 68.0°"
        },
        {
          "label": "扶箱峰值力",
          "value": "11.47 N"
        },
        {
          "label": "轨迹帧数 / 驻留",
          "value": "1447 帧 · 56 帧"
        },
        {
          "label": "手臂碰撞 / 穿透",
          "value": "0 次 · 0.003 mm"
        }
      ],
      "gallery": [
        {
          "src": "media/images/drybox_camera_detail.jpg",
          "title": "微单相机、50mm 备用镜头与电子吸湿盒内腔",
          "caption": "透明聚碳酸酯箱体配压花 EVA 双槽泡棉、24-70mm f/2.8 微单机身、50mm f/1.8 干扰镜头与可重复使用电子除湿盒。"
        },
        {
          "src": "media/images/drybox_latch.jpg",
          "title": "双红色过死点卡扣与前部密封结构",
          "caption": "左扣闭合锁紧与右扣翻转解锁细节特写，内置 0.085 N·m 过死点凸轮阻力与箱内指南贴纸。"
        },
        {
          "src": "media/images/drybox_hygrometer.jpg",
          "title": "上盖机械指针湿度计与提手特写",
          "caption": "顶盖内嵌 DRY / WET 分区 %RH 湿度表盘与可折叠红色提手，四周压铸加强筋忠实还原实拍结构。"
        },
        {
          "src": "media/images/drybox_overview.jpg",
          "title": "双变体任务总览与验收摘要",
          "caption": "横向展示 open-retrieve 与 open-selective 两套任务的场景布局、动作阶段与 25 帧稳态判分指标。"
        },
        {
          "src": "media/images/drybox_hero_selective.jpg",
          "title": "选择性取相机（open-selective）关键帧全览",
          "caption": "从扶箱开双扣、掀盖至 106° 到绕开 50mm 备用镜头精准提出相机并正立归垫的全流程关键帧。"
        }
      ],
      "videoIds": [
        "01_drybox_open_retrieve",
        "02_drybox_open_selective"
      ]
    },
    {
      "id": "basket",
      "index": "02",
      "moduleId": "office-basket-stack",
      "name": "双臂收纳篮精准叠放",
      "slug": "office-basket-stack",
      "tagline": "空篮对准、7 件满载零倾洒、跨桌 38° 旋转换位与铰链支撑杆翻转锁止",
      "description": "1:1 复刻办公桌开口式可叠放塑料收纳篮（172 × 216 × 132 mm，单篮 240 g，9 mm 嵌套承重沿与弧形侧窗），覆盖空篮标准叠放、含 65W 氮化镓充电器/卷绕数据线/酒精消毒棉片等 7 件满载叠放（总载荷 383 g）、左右跨位 +38° 偏航大角度重定向，以及含被动铰链翻转支撑杆（146° 翻折入槽承重 0.63 N）四套高难变体。全套任务实现亚毫米级 XY 对齐（≤ 1.03 mm）与微米级落座高度误差（≤ 4.1 μm）。",
      "refImage": "media/refs/ref_basket.jpg",
      "refCaption": "原始需求实拍参考图 · 将蓝色与绿色桌面收纳篮叠放",
      "heroImage": "media/images/basket_loaded_detail.jpg",
      "heroCaption": "MuJoCo 3.9.0 1:1 物理仿真还原 · 7 件满载收纳篮与叠放稳态",
      "highlights": [
        "亚毫米嵌套落座：4 组变体 XY 对齐误差仅 0.95–1.03 mm（阈值 12 mm）、偏航误差 ≤ 0.07°、落座高度 Δz = 123.00 mm（误差 ≤ 4.1 μm）",
        "7 件真实桌面满载零外溢：绿篮 260 g（双充电器、卷绕 USB-C 线、扩展坞）+ 蓝篮 123 g（酒精棉片盒、两袋锯齿铝箔湿巾），搬运峰值倾角仅 1.33°",
        "纯物理接触翻转支撑杆（stack-flip-bar）：左臂将 26 g 铰链横杆从 2.55 rad（~146°）拨入 0.00° 止动槽，实际承重 0.63 N（≥ 25% 蓝篮重力），未翻杆直接叠放立即塌陷判零",
        "29/29 反事实全拒：拦截未翻杆、侧放、悬边、反置 180°、撞移底座、未松爪与满载倾洒等全部作弊与失效模式"
      ],
      "metrics": [
        {
          "label": "正例 / 反事实",
          "value": "4/4 · 29/29 全拒"
        },
        {
          "label": "XY 对齐误差",
          "value": "0.95–1.03 mm"
        },
        {
          "label": "落座高度 Δz 误差",
          "value": "1.7–4.1 μm"
        },
        {
          "label": "满载搬运倾角",
          "value": "1.33° (限 22°)"
        },
        {
          "label": "翻转杆承重",
          "value": "0.63 N (≥ 25%)"
        }
      ],
      "gallery": [
        {
          "src": "media/images/basket_loaded_detail.jpg",
          "title": "满载实物还原：65W 氮化镓充电器、数据线与酒精棉片",
          "caption": "初始分离态 vs 8.46 s 稳态叠放对比：7/7 载荷件完好居腔、底座承重 8.47 N、上篮支撑 3.56 N，零外溢零跨篮碰撞。"
        },
        {
          "src": "media/images/basket_flip_bar_closeup.jpg",
          "title": "铰链翻转支撑杆三阶段微距",
          "caption": "展示铰链横杆从初始外翻 147°、左臂纯接触拨入 0.6° 止动槽，到最终稳固托举蓝色收纳篮（0.63 N 支反力）全过程。"
        },
        {
          "src": "media/images/basket_seam_closeup.jpg",
          "title": "9 mm 嵌套承重沿与弧形侧窗接缝微距",
          "caption": "空篮与满载嵌套接缝特写：上篮 5 mm 底部支脚严丝合缝落入 z = 123 mm 承重凸缘与前横杆卡槽，零穿模零悬空。"
        },
        {
          "src": "media/images/basket_overview.jpg",
          "title": "四组变体任务总览与物理验收卡片",
          "caption": "一览 Empty、Loaded、Rotated Swap 与 Flip Bar 四套案例的初始布局、叠放终态及关键力学验收指标。"
        },
        {
          "src": "media/images/basket_flip_bar_hero.jpg",
          "title": "翻转杆叠放（stack-flip-bar）六阶段关键帧",
          "caption": "完整拆解翻杆入槽、双臂夹持蓝篮、抬升过障、精准落座与撤离静置 34 帧的闭环执行轨迹。"
        }
      ],
      "videoIds": [
        "03_basket_blue_on_green",
        "04_basket_loaded",
        "05_basket_rotated_swap",
        "06_basket_flip_bar"
      ]
    },
    {
      "id": "oil",
      "index": "03",
      "moduleId": "office-oil-pour",
      "name": "双臂精准定量倒橄榄油",
      "slug": "office-oil-pour",
      "tagline": "掀盖、D 型把手双指捏持、射线追踪粘性油柱定量倾倒、零滴漏归位与合盖闭环",
      "description": "1:1 建模 750 mL 橄榄油透明瓶（0.620 kg，含防滴漏内嘴、+X 凹槽 D 型把手与阻尼铰链翻盖，初始注油 450.0 mL）及旁侧 0.320 kg 玻璃调味罐干扰项。MuJoCo 3.9.0 内置质量守恒粘性流体与 mj_ray 射线遮挡判分模型，支持陶瓷量碗 50 mL 定量倾倒（D16-A）与迷你不粘煎锅 30 mL 精准倾倒兼合盖归位（D16-B）双变体，实测两案滴漏量均为 0.0 mL、旁侧调味罐零扰动。",
      "refImage": "media/refs/ref_oil.jpg",
      "refCaption": "原始需求实拍参考图 · 橄榄油 D 型把手油瓶与旁侧调味罐",
      "heroImage": "media/images/oil_bowl_pouring.jpg",
      "heroCaption": "MuJoCo 3.9.0 1:1 物理仿真还原 · 黄金粘性油柱倾倒与液面上升",
      "highlights": [
        "质量守恒粘性流体 + 射线追踪捕获：倾角过阈值（77.6°）方才出流，每帧以 mj_ray 校验无遮挡落入容器口，剩余油量 + 容器捕获 + 外溢严密守恒",
        "双任务精准定量且 0.0 mL 零滴漏：D16-A 陶瓷碗实测注入 49.39 mL（目标 50 ± 8 mL），D16-B 迷你煎锅实测注入 29.86 mL（目标 30 ± 6 mL）并复盖至 -0.01°",
        "真实多阶段精细接触：左臂拨开翻盖至 95.9° → 右臂高摩擦弹性指垫双指捏持 D 型把手提瓶倾倒 → 放回油垫（误差 ≤ 4.8 mm）→ D16-B 闭盖收尾",
        "17/17 反事实负例全拒：严苛拦截闭盖倒油、容器外洒、欠量、过量、碰倒旁侧调味罐、未放回油垫、未松爪与 D16-B 漏合盖等违规轨迹"
      ],
      "metrics": [
        {
          "label": "正例 / 反事实",
          "value": "2/2 · 17/17 全拒"
        },
        {
          "label": "D16-A 陶瓷碗注入",
          "value": "49.39 / 50.0 mL"
        },
        {
          "label": "D16-B 煎锅注入",
          "value": "29.86 / 30.0 mL"
        },
        {
          "label": "全程外溢 / 碰撞",
          "value": "0.0 mL · 0 次"
        },
        {
          "label": "油瓶归垫 / 罐偏移",
          "value": "≤ 4.8 mm · 0.0 mm"
        }
      ],
      "gallery": [
        {
          "src": "media/images/oil_bowl_pouring.jpg",
          "title": "D16-A 陶瓷量碗 50 mL 黄金油柱倾倒特写",
          "caption": "油瓶倾角 94.0° 倾倒瞬间：瓶内倾斜液面、防滴漏导流嘴、28 段粘性抛物油柱与碗内上升弯液面清晰可见，旁侧调味罐零位移。"
        },
        {
          "src": "media/images/oil_skillet_pouring.jpg",
          "title": "D16-B 迷你煎锅 30 mL 精准定量倾倒特写",
          "caption": "针对 Ø88 mm 浅口黑锅精准控量，黄金油柱居中落入锅心，外溢 0.0 mL，倾倒后自动放回油垫并完成铰链翻盖合盖。"
        },
        {
          "src": "media/images/oil_overview.jpg",
          "title": "双变体全流程四阶段对比总览",
          "caption": "横向呈现初始重置、开盖抓把、黄金油柱倾倒与 Reward 1/1 稳态四列对比，覆盖 D16-A 与 D16-B 全部验收节点。"
        },
        {
          "src": "media/images/oil_bowl_hero.jpg",
          "title": "D16-A 陶瓷碗倾倒多视角关键帧",
          "caption": "从初始态到 49.39 mL 注入完成、油瓶垂直归垫与双臂撤离 131 帧稳态的完整多视角验证图板。"
        },
        {
          "src": "media/images/oil_skillet_hero.jpg",
          "title": "D16-B 煎锅倾倒兼合盖多视角关键帧",
          "caption": "完整记录 29.86 mL 精准注油、稳妥归垫、左臂精细压合铰链翻盖（-0.01°）与 102 帧稳态验收。"
        }
      ],
      "videoIds": [
        "07_oil_pour_bowl",
        "08_oil_pour_skillet"
      ]
    },
    {
      "id": "hammer",
      "index": "04",
      "moduleId": "carpenter-hammer-three-nails",
      "name": "双臂木工挥锤钉三钉",
      "slug": "carpenter-hammer-three-nails",
      "tagline": "左臂抵木稳固、三拍近端带动远端甩腕鞭打（+35.8° 蓄力 → 3.89 rad/s 甩腕）与三钉 0.00 mm 齐平",
      "description": "1:1 建模 16 oz（0.443 kg）锻钢羊角锤（减震双色橡胶手柄、北美山核桃木锤柄、Ø32 mm 锻打锤面与分叉羊角）、榉木双立柱托架，以及钢压板夹持的 240 × 110 × 52 mm 冷杉木块与三枚预钉镀锌网格平头圆钉（初始外露 24 / 27 / 30 mm，纯原生 MuJoCo 摩擦阻尼滑移关节）。100% 原厂未改装双台 Franka Panda 机械臂协同作业：左臂按压木块左侧安全区稳固并在末钉前并行避让，右臂按真人木工「水平悬停瞄准 → 轻敲定钉回弹 → +35.8° 高仰角蓄力 + 肘降腕滞后 + 3.89 rad/s 远端甩腕鞭打」三拍节律，将三枚圆钉全部打至 0.00 mm 齐平。",
      "refLabelZh": "10 帧甩腕生物力学频闪",
      "refLabelEn": "10-FRAME BIOMECHANICS",
      "connectorLabel": "动力学闭环",
      "refImage": "media/images/hammer_biomechanics_strobe.jpg",
      "refCaption": "真人木工三拍挥锤频闪分解 · 瞄准悬停 → 轻敲定钉 → +34.8° 高仰角蓄力 → 腕滞后 → 3.73 rad/s 鞭打 → +4.2° 水平齐平",
      "heroImage": "media/images/hammer_cock_vs_flush_macro.jpg",
      "heroCaption": "MuJoCo 3.9.0 1:1 物理仿真 · 原厂夹爪仅握橡胶手柄，三钉残余突出量 0.00 / 0.00 / 0.00 mm",
      "highlights": [
        "真人木工三拍甩腕动力学：实测握持锤柄上扬蓄力峰值 +35.81°（总挥弧 43.50°）、近端肘下沉带动远端手腕 3.886 rad/s 旋转鞭打，锤面下行峰值速度达 -0.989 m/s",
        "双臂协同扶木与零越界接触：左臂稳固木块并在敲击末钉前平滑撤离，500 Hz 子步级监控全程 0 手臂触钉、0 手指/手腕触碰锻钢锤头与羊角",
        "三枚圆钉 100% 动态冲量齐平：24 / 27 / 30 mm 三钉最终突出量均为 0.000 mm，有效动态冲击行程占比达 99.13% / 100.0% / 99.58%，触钉后立即弹性回弹零压木",
        "Harbor v1.0 全门控满贯（PR #30）：新增握持挥弧 ≥ 18° 与角速度 ≥ 2.0 rad/s 旋转门控，精准拦截零旋转垂直活塞压钉、慢速死压、握锤头等 10/10 反事实负例"
      ],
      "metrics": [
        {
          "label": "正例 / 反事实",
          "value": "1/1 · 10/10 全拒"
        },
        {
          "label": "蓄力仰角 / 挥弧",
          "value": "+35.81° · 43.50°"
        },
        {
          "label": "峰值甩腕 / 锤速",
          "value": "3.89 rad/s"
        },
        {
          "label": "三钉残余突出量",
          "value": "三钉 0.00 mm"
        },
        {
          "label": "动态冲量行程占比",
          "value": "99.1% – 100.0%"
        }
      ],
      "gallery": [
        {
          "src": "media/images/hammer_biomechanics_strobe.jpg",
          "title": "10 帧单次挥锤生物力学频闪分解（瞄准 → 轻敲定钉 → +34.8° 蓄力 → 腕滞后 → 3.73 rad/s 甩腕鞭打 → 0.0 mm 齐平）",
          "caption": "正交挥击平面逐阶段记录真人木工三拍节奏：水平悬停瞄准（+14.7 mm）、轻敲定钉与弹性回弹、+34.8° 高仰角蓄力上翘、近端肘下沉手腕滞后（Wrist Lag）、远端手腕释放鞭打（-0.83 m/s）与 +4.2° 水平锤面正拍齐平。"
        },
        {
          "src": "media/images/hammer_cock_vs_flush_macro.jpg",
          "title": "高仰角蓄力上翘（+34.8°）→ 水平正拍冲击（+4.2°）→ 三钉 0.00 mm 齐平三联特写",
          "caption": "原厂双指严格握持减震橡胶手柄（锻钢锤头、八角锤颈与分叉羊角全程零接触），左臂按压固定松木块安全端协同稳固，三枚镀锌圆钉残余突出量均达 0.00 mm。"
        },
        {
          "src": "media/images/hammer_macro_showcase.jpg",
          "title": "双臂扶板协同、多钉递进挥锤与终态微距六宫格总览",
          "caption": "完整呈现 1:1 羊角锤与榉木托架、24/27/30 mm 预钉冷杉木块、首钉高仰角蓄力、中钉水平冲击、末钉左臂并行撤离避让与三钉齐平验收。"
        },
        {
          "src": "media/images/hammer_cradle_and_nails_macro.jpg",
          "title": "1:1 16 oz 锻钢羊角锤、榉木双立柱托架与钢压板冷杉木块资产微距",
          "caption": "0.443 kg 自由刚体羊角锤（2K 程序化锻钢拉丝、北美山核桃木纹与双色防滑握柄贴图）及带端面年轮、镀锌网格平头钉的夹持木块特写。"
        },
        {
          "src": "media/images/hammer_locked_overview.jpg",
          "title": "固定双机位（主视角 + 顶视画中画）四阶段闭环验收总览",
          "caption": "20.0 mm 标准台面间隙固定机位下，从初始静置、提锤扶木、多钉旋转甩腕敲击到 949 帧（18.98 s）高举稳态收尾（Reward = 1）全流程。"
        }
      ],
      "videoIds": [
        "o_05_carpenter_hammer_three_nails_flush"
      ]
    },
    {
      "id": "realism-v2",
      "index": "05",
      "moduleId": "arx5-canonical-suite",
      "name": "两级写实化渲染架构（Realism V2 × Cycles 实拍光追）",
      "slug": "canonical-realism-v2",
      "tagline": "零物理回归、不动任何原任务物品：实时闭环三主题 / Filament PBR 与离线 Blender 4.2 Cycles 实拍级光追孪生",
      "description": "面向标准 20 mm 缝隙双臂工位打造的两级写实化升级：第一级为实时闭环渲染层（3 套真实化生活/办公/实验背景主题 + 4040 铝型材机架与急停开关 + ACES Filmic ISP + MuJoCo 4.2 Filament PBR / CC0 HDRI，100% 纯视觉零碰撞影响，6 大本体与 10 任务 G0–G6 零回归全通过）；第二级为离线影院级光追孪生层，原封不动导出 MuJoCo 3.9 验证轨迹并在 Blender 4.2 Cycles 中替换灰盒背景为 16 套 Poly Haven CC0 实扫家具、32-bit 室内 HDRI、物理折射玻璃（IOR 1.50）与 f/4.0 景深。",
      "refLabelZh": "第一级 · 实时三主题升级",
      "refLabelEn": "TIER 1 · REAL-TIME V2",
      "connectorLabel": "零物理回归升级",
      "refImage": "media/images/realism_v2_3themes_preview.jpg",
      "refCaption": "Realism V2 实时闭环对比 · 原灰盒工位 vs 茶水间 / 办公区 / 实验室三套实景主题 + 4040 机架 + ACES 电影级调色",
      "heroImage": "media/images/cycles_photoreal_3themes_showcase.jpg",
      "heroCaption": "Blender 4.2 Cycles GPU + OIDN 三主题实拍级光追 · 100% 原始 MuJoCo 3.9 轨迹与原厂双臂（PR #42）",
      "highlights": [
        "零物理回归保证：100% 纯视觉背景几何（contype=0 conaffinity=0），不改动任何原任务物品，6 大标准平台 verify_rig.py 6/6 与 10 任务 G0–G6 全量复测通过",
        "实时闭环 + Filament PBR 双版本引擎：修复 OpenGL 8 灯光上限与冰箱/橱柜子体聚光灯截断导致的死黑问题（暗区降至 0.00%），并支持 MuJoCo 4.2 Filament PBR + CC0 HDRI 实时渲染",
        "离线影院级 Cycles 物理材质精准分类：逐一校正松木钉板、山胡桃木锤柄、哑光橡胶握柄、镀锌钢夹具与三颗钢钉、正立 UV 哑光纸质标签、Panda/ARX5 机身漆面与 IOR 1.50 折射玻璃",
        "跨平台 GPU 加速：支持 NVIDIA OptiX / CUDA 与 Apple Silicon Metal + OpenImageDenoise 降噪，单张 1280×800 实拍级静帧 48–68 秒即可本地出图"
      ],
      "metrics": [
        {
          "label": "物理 / 门禁回归",
          "value": "6 平台 · 10/10 G0–G6"
        },
        {
          "label": "实时 OpenGL 黑区",
          "value": "33.9% → 0.00%"
        },
        {
          "label": "离线光追引擎",
          "value": "Cycles GPU + OIDN"
        },
        {
          "label": "CC0 实扫资产",
          "value": "16 套模型 + 32-bit HDRI"
        }
      ],
      "gallery": [
        {
          "src": "media/images/cycles_office_panda_memo.jpg",
          "title": "Cycles 办公主题 · 双 Panda 备忘录与档案分拣（Frame 93）",
          "caption": "修复 UV 翻转与纸张材质后，手持 02 · FINANCE 二维码便签、Q4 AUDIT 档案夹与分拣盒中英文标签全部正立锐利且呈自然哑光纸感"
        },
        {
          "src": "media/images/cycles_lab_panda_hammer.jpg",
          "title": "Cycles 实验主题 · 双 Panda 羊角锤钉三钉（Frame 273）",
          "caption": "松木钉板、山胡桃木锤柄与木托呈温润哑光木纹，黑橙橡胶握柄无金属反光，锻钢锤头、镀锌钢夹具与 3 枚钢钉呈现真实金属高光"
        },
        {
          "src": "media/images/cycles_pantry_arx5_pour.jpg",
          "title": "Cycles 茶水间主题 · 双 ARX5 100 mL 控量倒水（Frame 150）",
          "caption": "折射率 IOR 1.50 透明水瓶与厚底玻璃杯带透明焦散阴影，蓝色水流颗粒倾泻入杯，CNC 喷砂金属 ARX5 机身配实扫商用咖啡车背景"
        },
        {
          "src": "media/images/realism_v2_arx5_overview.jpg",
          "title": "Realism V2 · ARX5 茶水间三任务完整总览（A01X / D02X / D16X）",
          "caption": "修复 OpenGL 死黑并补全 3 任务总览，涵盖冰箱开门保持、500 mL 选瓶落垫与 Filament PBR 控量倒水全流程"
        },
        {
          "src": "media/images/realism_v2_6platforms.jpg",
          "title": "Realism V2 · 六大原厂标准工位本体全回归对比",
          "caption": "Dual Panda / Dual ARX5 / ALOHA 2 / ALOHA Mini / Single Panda / Single ARX5 六大平台 20 mm 缝隙与锁定相机误差均为 0.000"
        }
      ]
    },
    {
      "id": "realism_v2",
      "index": "06",
      "moduleId": "canonical-realism-v2",
      "name": "场景写实化双轨升级（Filament PBR + Cycles OptiX）",
      "slug": "canonical-realism-v2",
      "tagline": "同一冻结 MuJoCo 3.9 物理轨迹：原生灰盒 → 实时 Filament PBR → 实拍级 Cycles OptiX 光追孪生",
      "description": "在不修改任何原有任务物品与 MuJoCo 3.9.0 接触物理的前提下（Reward 1/1，bit-exact 零回归），构建“实时闭环 + 离线光追”双轨视觉架构：在线闭环评测接入 MuJoCo 4.2 官方 Google Filament PBR + CC0 HDRI 实时渲染（20–74 FPS）；离线高保真数据与演示通过轨迹解耦同步至 Blender 4.2 Cycles OptiX 路径追踪，剔除合成灰盒背景，替换为 16 套 Poly Haven CC0 实扫家具、原生 32-bit 室内采光 HDRI、物理折射玻璃（IOR 1.50）与 f/4.0 光学景深。",
      "refImage": "media/refs/ref_realism_before_39.jpg",
      "refCaption": "升级前 · MuJoCo 3.9 原生灰盒环境（OpenGL 1.5，同一 ARX5 倒水物理帧）",
      "heroImage": "media/images/realism_cycles_pantry_pour.jpg",
      "heroCaption": "升级后 · Blender Cycles OptiX 光追孪生（CC0 真实茶水间 + 32-bit HDRI + 物理折射）",
      "highlights": [
        "100% 物理与物品保真：原有水瓶、玻璃杯、软木垫与 ARX X5A 原厂臂轨迹一比特不改（Oracle Reward 1/1，0.000 mm 零回归）",
        "实时闭环轨（MuJoCo 4.2 Filament PBR）：原生支持 HDRI 环境反射、法线/粗糙度贴图与软阴影，本机实时跑策略，3.9 环境自动无缝回退",
        "离线实拍轨（Blender Cycles OptiX）：替换 16 套真实 CC0 高模家具 + 32-bit 室内 HDRI + IOR 1.50 折射玻璃与 f/4.0 真实镜头景深，零 AI 幻觉",
        "三套领域空间与工业机架：新增 4040 阳极氧化铝型材支架、急停盒、法兰螺栓及茶水间 / 办公区 / 实验室三套主题"
      ],
      "metrics": [
        {
          "label": "物理回归误差",
          "value": "0.000 mm"
        },
        {
          "label": "原物品改动",
          "value": "0 处（100% 保留）"
        },
        {
          "label": "实时 PBR 帧率",
          "value": "20–74 FPS"
        },
        {
          "label": "离线光追耗时",
          "value": "~16 s / 帧 (T4)"
        },
        {
          "label": "新增资产授权",
          "value": "100% CC0 开源"
        }
      ],
      "gallery": [
        {
          "src": "media/images/realism_4way_evolution.jpg",
          "title": "四代画质同框演进（3.9 灰盒 → 3.9 写实 → 4.2 实时 Filament → Cycles OptiX）",
          "caption": "同一条 ARX5 100 mL 控量倒水轨迹在四个视觉阶段下的同帧对比，物理位姿与任务物品完全一致。"
        },
        {
          "src": "media/images/realism_cycles_pantry_pour.jpg",
          "title": "茶水间主题 · ARX5 双臂控量倒水（Cycles OptiX 1280×800）",
          "caption": "真实 CC0 咖啡吧台、窗台绿植、混凝土与木质踢脚线建筑空间、折射玻璃水杯与 ARX5 拉丝铝材细节。"
        },
        {
          "src": "media/images/realism_cycles_lab_bowls.jpg",
          "title": "实验室主题 · ARX5 叠放三层釉面瓷碗（跨模块无侵入自动升级）",
          "caption": "直接复用 bimanual-arx5-canonical 原始冻结轨迹，自动替换为真实胡桃木钢架实验室背景与釉面陶瓷光追材质。"
        },
        {
          "src": "media/images/realism_v2_3themes.jpg",
          "title": "原生 MuJoCo 实时三套房间主题（茶水间 / 办公区 / 实验室）",
          "caption": "纯视觉层（contype=0 conaffinity=0）新增 4040 铝型材机架与三套领域房间，head_camera 100% 无遮挡。"
        }
      ]
    }
  ],
  "modules": [
    {
      "id": "canonical-realism-v2",
      "name": "场景写实化双轨渲染对比（Realism V2 + Cycles OptiX）",
      "tagline": "零物理回归、原任务物品 100% 不动：MuJoCo 3.9 灰盒 vs 实时 Filament PBR vs 实拍级 Cycles OptiX 光追对比",
      "domain": "pantry",
      "status": "pending",
      "prNumber": null,
      "prLabel": "分支 feat/canonical-realism-v2",
      "featured": true,
      "gallery": [
        {
          "src": "media/images/realism_4way_evolution.jpg",
          "title": "四代画质同框演进（3.9 灰盒 → 3.9 写实 → 4.2 实时 Filament → Cycles OptiX）",
          "caption": "同一条 ARX5 100 mL 控量倒水轨迹在四个视觉阶段下的同帧对比，物理位姿与任务物品完全一致。"
        },
        {
          "src": "media/images/realism_cycles_pantry_pour.jpg",
          "title": "茶水间主题 · ARX5 双臂控量倒水（Cycles OptiX 1280×800）",
          "caption": "真实 CC0 咖啡吧台、窗台绿植、混凝土与木质踢脚线建筑空间、折射玻璃水杯与 ARX5 拉丝铝材细节。"
        },
        {
          "src": "media/images/realism_cycles_lab_bowls.jpg",
          "title": "实验室主题 · ARX5 叠放三层釉面瓷碗（跨模块无侵入自动升级）",
          "caption": "直接复用 bimanual-arx5-canonical 原始冻结轨迹，自动替换为真实胡桃木钢架实验室背景与釉面陶瓷光追材质。"
        },
        {
          "src": "media/images/realism_v2_3themes.jpg",
          "title": "原生 MuJoCo 实时三套房间主题（茶水间 / 办公区 / 实验室）",
          "caption": "纯视觉层（contype=0 conaffinity=0）新增 4040 铝型材机架与三套领域房间，head_camera 100% 无遮挡。"
        }
      ]
    },
    {
      "id": "office-camera-drybox",
      "name": "相机防潮箱开扣取相机",
      "tagline": "双臂协同扶箱、过死点双卡扣解锁、106° 掀盖与微单相机零碰提取",
      "domain": "workstation",
      "status": "latest",
      "prNumber": null,
      "prLabel": "最新精选 · 1:1 实拍",
      "featured": true
    },
    {
      "id": "office-basket-stack",
      "name": "双臂收纳篮精准叠放",
      "tagline": "空篮对准、7 件满载零倾洒、跨桌 38° 旋转换位与铰链支撑杆翻转锁止",
      "domain": "workstation",
      "status": "latest",
      "prNumber": null,
      "prLabel": "最新精选 · 1:1 实拍",
      "featured": true
    },
    {
      "id": "office-oil-pour",
      "name": "双臂精准定量倒橄榄油",
      "tagline": "掀盖、D 型把手双指捏持、射线追踪粘性油柱定量倾倒、零滴漏归位与合盖闭环",
      "domain": "pantry",
      "status": "latest",
      "prNumber": null,
      "prLabel": "最新精选 · 1:1 实拍",
      "featured": true
    },
    {
      "id": "carpenter-hammer-three-nails",
      "name": "双臂木工挥锤钉三钉",
      "tagline": "左臂抵木稳固与右臂三拍甩腕动力学，驱动 16 oz 羊角锤将三枚圆钉敲平入木",
      "domain": "dexterous",
      "status": "latest",
      "prNumber": 30,
      "prLabel": "最新精选 · PR #30 已合并",
      "featured": true,
      "gallery": [
        {
          "src": "media/images/hammer_biomechanics_strobe.jpg",
          "title": "10 帧单次挥锤生物力学频闪分解（瞄准 → 轻敲定钉 → +34.8° 蓄力 → 腕滞后 → 3.73 rad/s 甩腕鞭打 → 0.0 mm 齐平）",
          "caption": "正交挥击平面逐阶段记录真人木工三拍节奏：水平悬停瞄准（+14.7 mm）、轻敲定钉与弹性回弹、+34.8° 高仰角蓄力上翘、近端肘下沉手腕滞后（Wrist Lag）、远端手腕释放鞭打（-0.83 m/s）与 +4.2° 水平锤面正拍齐平。"
        },
        {
          "src": "media/images/hammer_cock_vs_flush_macro.jpg",
          "title": "高仰角蓄力上翘（+34.8°）→ 水平正拍冲击（+4.2°）→ 三钉 0.00 mm 齐平三联特写",
          "caption": "原厂双指严格握持减震橡胶手柄（锻钢锤头、八角锤颈与分叉羊角全程零接触），左臂按压固定松木块安全端协同稳固，三枚镀锌圆钉残余突出量均达 0.00 mm。"
        },
        {
          "src": "media/images/hammer_macro_showcase.jpg",
          "title": "双臂扶板协同、多钉递进挥锤与终态微距六宫格总览",
          "caption": "完整呈现 1:1 羊角锤与榉木托架、24/27/30 mm 预钉冷杉木块、首钉高仰角蓄力、中钉水平冲击、末钉左臂并行撤离避让与三钉齐平验收。"
        },
        {
          "src": "media/images/hammer_cradle_and_nails_macro.jpg",
          "title": "1:1 16 oz 锻钢羊角锤、榉木双立柱托架与钢压板冷杉木块资产微距",
          "caption": "0.443 kg 自由刚体羊角锤（2K 程序化锻钢拉丝、北美山核桃木纹与双色防滑握柄贴图）及带端面年轮、镀锌网格平头钉的夹持木块特写。"
        },
        {
          "src": "media/images/hammer_locked_overview.jpg",
          "title": "固定双机位（主视角 + 顶视画中画）四阶段闭环验收总览",
          "caption": "20.0 mm 标准台面间隙固定机位下，从初始静置、提锤扶木、多钉旋转甩腕敲击到 949 帧（18.98 s）高举稳态收尾（Reward = 1）全流程。"
        }
      ]
    },
    {
      "id": "arx5-canonical-suite",
      "name": "原厂双臂 ARX5 标准工位基准集",
      "tagline": "20 mm 固定桌缝统一机位换装原厂 ARX X5A 双臂，覆盖叠瓷碗、镂空杯柄挂架、推 T 块、开冷柜、选水与 100 mL 控量倒水",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 39,
      "prLabel": "PR #39 · 已合并",
      "featured": false,
      "gallery": [
        {
          "src": "media/images/arx5_platforms_comparison.jpg",
          "title": "统一 20.0 mm 桌缝标准工位 6 本体同机位同镜头对比（Dual Panda / Dual ARX X5A / ALOHA 2 / ALOHA Mini / Single Panda / Single ARX X5A）",
          "caption": "六种上游原厂机械臂本体在同一 0.720 m 后侧底座台、20.0 mm 空气桌缝与比特级锁定双镜头（cam_diff = 0）下零穿透静置对齐。"
        },
        {
          "src": "media/images/arx5_bimanual_overview.jpg",
          "title": "原厂双臂 ARX X5A 桌面协同三任务四阶段闭环（叠三碗 / 挂双杯 / 推 T 块）",
          "caption": "50 Hz 纯平行滑块夹爪接触闭环下完成三层真中空瓷碗同心叠放（偏差 ≤ 0.69 mm）、镂空 D 柄双杯穿挂木架与枫木 T 块 1.02 mm / 0.02° 精准入模。"
        },
        {
          "src": "media/images/arx5_pantry_overview.jpg",
          "title": "原厂双臂 ARX X5A 茶水间冷柜拉门、500 mL 选水与 100 mL 定量倒水四阶段闭环",
          "caption": "双臂 ARX5 在统一标准工位上完成冷柜拉门 83.3° 稳态驻留、多规格饮品精准选瓶及 106.25 mL 零外溢定量倒水归垫。"
        },
        {
          "src": "media/images/collision_audit_repaired_after.jpg",
          "title": "全仓碰撞模型与中空空腔射线审计修复对照（25 组模块 158 → 0 实体缺陷清零 · PR #38）",
          "caption": "逐毫米六向正交射线与三维凸包复验：保温杯 140 mm 中空内胆、鼠标拇指凹翼、30 窗镂空档案架、无悬浮笼扫码枪、1:1 羊角锤握把、镂空杯柄与四柱开放试管架全部打通。"
        }
      ]
    },
    {
      "id": "bimanual-widefov-gen-pack",
      "name": "标准工位双臂泛化套件（W05–W08）",
      "tagline": "20 mm 固定缝隙统一标准工位双臂泛化：套娃尺寸排序、双片烤吐司、最大四位数排列与四物朝左装箱",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 35,
      "prLabel": "PR #35 · 标准工位",
      "featured": false
    },
    {
      "id": "bimanual-widefov-memory-pack",
      "name": "标准工位双臂记忆与时序套件（W09–W12）",
      "tagline": "20 mm 固定缝隙统一标准工位记忆与因果时序：扣罩红绿蓝揭盖、缓冲换块按确认钮、双 T 块互换与看卡按键",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 36,
      "prLabel": "PR #36 · 标准工位",
      "featured": false
    },
    {
      "id": "bimanual-widefov-precision-lh-pack",
      "name": "标准工位双臂精密与长程套件（W13–W16）",
      "tagline": "20 mm 固定缝隙统一标准工位高精接触与长程协同：扶罐投币、空中双臂交接插钥匙拧锁、彩虹木琴连敲与四蛋入托合盖",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 37,
      "prLabel": "PR #37 · 标准工位",
      "featured": false
    },
    {
      "id": "bimanual-widefov-sim",
      "name": "标准工位双臂桌面精细操作",
      "tagline": "20 mm 固定缝隙统一标准工位双臂五项精细技能：挂杯、试管入架、推 T 块、叠瓷碗与随机四杯倒扣",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 31,
      "prLabel": "PR #31 · 已合并",
      "featured": false
    },
    {
      "id": "office-canonical-rig",
      "name": "统一标准工位茶水间与文秘基准",
      "tagline": "固定 20 mm 缝隙多本体标准工位与 7 项高还原实景任务：冷柜、橱柜、控量倒水与按图选杯",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 29,
      "prLabel": "PR #29 · 已合并",
      "featured": false
    },
    {
      "id": "office-copyroom-assets",
      "name": "文印室商用设备 1:1 关节资产集",
      "tagline": "兄弟激光一体机、得力碎纸机、热敏面单机与热塑过胶机全可动空腔结构展示",
      "domain": "copyroom",
      "status": "merged",
      "prNumber": 20,
      "prLabel": "PR #20 · 已合并",
      "featured": false
    },
    {
      "id": "office-elevator-assets",
      "name": "商用办公电梯厅门与面板资产集",
      "tagline": "900 mm 联动不锈钢双开厅门、外呼面板与轿厢 10 键盲文刷卡操纵箱物理演示",
      "domain": "copyroom",
      "status": "merged",
      "prNumber": 19,
      "prLabel": "PR #19 · 已合并",
      "featured": false
    },
    {
      "id": "office-pantry-appliances",
      "name": "茶水间饮水与咖啡设备 1:1 资产集",
      "tagline": "米家即热饮水机 S1、美的下置饮水机配 12L 水桶与 Nespresso 胶囊机全机构展示",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 18,
      "prLabel": "PR #18 · 已合并",
      "featured": false
    },
    {
      "id": "office-deli-whiteboard-write",
      "name": "得力桌面白板书写与绘图",
      "tagline": "单臂夹取白板笔完成几何图形、乘法计算与看图写词，严控笔尖压力与禁区零污染",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 16,
      "prLabel": "PR #16 · 已合并",
      "featured": false
    },
    {
      "id": "office-parcel-unbox",
      "name": "双臂剪刀拆封快递箱取件",
      "tagline": "左臂稳固扶箱、右臂操作实体剪刀划开封箱胶带，翻折顶盖精准取出目标办公用品",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 13,
      "prLabel": "PR #13 · 已合并",
      "featured": false
    },
    {
      "id": "office-pantry-cup-recycle",
      "name": "茶水间旋盖摆杯与称重回收",
      "tagline": "集保温杯螺纹旋盖、防洒双杯对位与力矩称重空罐回收于一体的茶水间全套基准",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 12,
      "prLabel": "PR #12 · 已合并",
      "featured": false
    },
    {
      "id": "office-ikea-drawer-mouse",
      "name": "宜家抽屉收纳与桌面走线整理",
      "tagline": "钩拉 ELLOVEN 嵌入式抽屉归位鼠标、移置绿植清障走线槽及两项任务连续整理",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 11,
      "prLabel": "PR #11 · 已合并",
      "featured": false
    },
    {
      "id": "office-nespresso-pantry",
      "name": "胶囊咖啡萃取与饮品货架取放",
      "tagline": "涵盖 Nespresso 浓缩萃取防洒端杯、货架精准取饮、横罐立置与后排越障取茶",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 10,
      "prLabel": "PR #10 · 已合并",
      "featured": false
    },
    {
      "id": "office-cloth-wipe-erase",
      "name": "柔性抹布擦污与白板分栏擦除",
      "tagline": "20 mm 标准工位原厂单臂直接夹持无把手三层折叠超细纤维软布擦净咖啡环，及白板左栏精准擦除",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 9,
      "prLabel": "PR #9 / #40 · 已合并",
      "featured": false
    },
    {
      "id": "office-dc-monitor-repair",
      "name": "双显示器 DC 电源线检修插拔",
      "tagline": "围绕 5.5 × 2.1 mm 圆口电源针孔与弹簧触片，完成单屏通电、断电收纳及故障线替换",
      "domain": "it",
      "status": "merged",
      "prNumber": 8,
      "prLabel": "PR #8 · 已合并",
      "featured": false
    },
    {
      "id": "office-deli-badge-tray",
      "name": "前台工牌穿挂与 A4/A5 文档整理",
      "tagline": "读取工牌信息对号穿入细长直钩，并按尺寸朝向将 A4 与 A5 会议资料规整入盒",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 7,
      "prLabel": "PR #7 · 已合并",
      "featured": false
    },
    {
      "id": "office-usbc-dock-hdmi",
      "name": "USB-C 扩展坞与双端柔性 HDMI 接线",
      "tagline": "亚毫米偏心度对准扩展坞视频口，并完成迷你主机至切换器的柔性 HDMI 双端互联",
      "domain": "it",
      "status": "merged",
      "prNumber": 6,
      "prLabel": "PR #6 · 已合并",
      "featured": false
    },
    {
      "id": "office-xiaomi-backpack",
      "name": "小米双肩包双臂拉开拉链与装包",
      "tagline": "左臂按压柔性前袋、右臂牵引乌萨奇挂件弧形拉开 11 齿拉链，掀盖装入三类通勤物品",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 5,
      "prLabel": "PR #5 / #17 · 已合并",
      "featured": false
    },
    {
      "id": "office-deli-filing",
      "name": "档案夹识别归档与收纳盒验签上架",
      "tagline": "按书脊编号筛选归档文件夹，并实现带盖储物盒开盖验签、闭合与上架归位",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 4,
      "prLabel": "PR #4 · 已合并",
      "featured": false
    },
    {
      "id": "office-rj45-switch",
      "name": "交换机 RJ45 网线水晶头插拔与理线",
      "tagline": "20 mm 标准工位原厂单臂围绕 8 口千兆交换机弹片卡扣、同轴热缩套管网线与理线夹完成插拔理线",
      "domain": "it",
      "status": "merged",
      "prNumber": 3,
      "prLabel": "PR #3 / #40 · 已合并",
      "featured": false
    },
    {
      "id": "office-xiaomi-toolbox",
      "name": "米家工具箱双臂开扣取件与收纳锁闭",
      "tagline": "双臂扶箱克服过死点卡扣开启 2.46 kg 工具箱取电动螺丝刀，并完成定向归槽闭锁",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 2,
      "prLabel": "PR #2 · 已合并",
      "featured": false
    },
    {
      "id": "office-xiaomi-lamp-keychron",
      "name": "米家台灯展开调光与机械键盘操作",
      "tagline": "纯接触展开米家台灯 1S 并旋钮调至 2 档亮度，及 Keychron K2 键盘摆正与单键按压",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 1,
      "prLabel": "PR #1 · 已合并",
      "featured": false
    }
  ],
  "videos": [
    {
      "id": "realism_01_arx5_pour_before_vs_cycles",
      "moduleId": "canonical-realism-v2",
      "moduleName": "场景写实化双轨渲染对比（Realism V2 + Cycles OptiX）",
      "caseName": "arx5-pantry-bottle-pour-100ml-realism-ab",
      "title": "画质升级同步对照：MuJoCo 3.9 灰盒 vs Cycles OptiX 实拍级光追（ARX5 倒水）",
      "summary": "基于同一条冻结的 MuJoCo 3.9.0 物理轨迹（Reward 1/1，100% 原任务物品零改动）毫秒级同步对照：左侧为原版灰盒 OpenGL 1.5 渲染，右侧为离线 Blender 4.2 Cycles OptiX 路径追踪孪生（16 套 Poly Haven CC0 实扫家具 + 原生 32-bit 室内 HDRI + 折射玻璃 + f/4.0 景深）；在线实时闭环层同步支持 MuJoCo 4.2 官方 Filament PBR。",
      "domain": "pantry",
      "status": "pending",
      "prNumber": null,
      "prLabel": "最新精选 · 光追对照",
      "featured": true,
      "src": "media/videos/realism_01_arx5_pour_before_vs_cycles.mp4",
      "poster": "media/posters/realism_01_arx5_pour_before_vs_cycles.jpg",
      "durationSec": 13.33,
      "sizeMB": 1.31,
      "resolution": "1600×608",
      "badges": [
        "0ms 同步对照",
        "Cycles OptiX 光追",
        "零物理回归",
        "CC0 真实茶水间"
      ],
      "tags": [
        "写实化",
        "光追对比",
        "Cycles",
        "Filament PBR",
        "HDRI",
        "ARX5",
        "倒水",
        "Before/After",
        "canonical-realism-v2"
      ],
      "code": "RV"
    },
    {
      "id": "01_drybox_open_retrieve",
      "code": "01",
      "moduleId": "office-camera-drybox",
      "moduleName": "相机防潮箱开扣取相机",
      "caseName": "open-retrieve",
      "title": "标准开双扣掀盖取相机",
      "summary": "左臂抵持 1.216 kg 相机防潮箱，右臂依次拨开左右两枚红色偏心卡扣至 68.0°；左臂稳固扶箱（峰值 11.47 N）协同右臂掀盖至 106.0°，夹持 52 mm 镜头环垂直取出微单相机并正立放于接收垫，双臂撤离静置 56 帧通过验收。",
      "domain": "workstation",
      "status": "latest",
      "prNumber": null,
      "prLabel": "最新精选",
      "featured": true,
      "src": "media/videos/01_drybox_open_retrieve.mp4",
      "poster": "media/posters/01_drybox_open_retrieve.jpg",
      "durationSec": 31.56,
      "sizeMB": 9.06,
      "resolution": "1920×1080",
      "badges": [
        "Reward 1/1",
        "Lid 106.0°",
        "28.94 s 轨迹",
        "0 Collisions"
      ],
      "tags": [
        "相机防潮箱",
        "防潮箱",
        "相机",
        "微单",
        "卡扣",
        "过死点",
        "掀盖",
        "双臂",
        "实拍对照",
        "精选",
        "drybox",
        "camera",
        "latch",
        "sony",
        "lens",
        "open-retrieve",
        "office-camera-drybox"
      ]
    },
    {
      "id": "02_drybox_open_selective",
      "code": "02",
      "moduleId": "office-camera-drybox",
      "moduleName": "相机防潮箱开扣取相机",
      "caseName": "open-selective",
      "title": "含 50mm 备用镜头干扰的选择性取相机",
      "summary": "箱内右槽新增 0.210 kg 50mm f/1.8 备用镜头干扰项（箱体总重 1.256 kg）。双臂完成全套开扣、扶箱掀盖（106.0°）与微单相机垂直提取放置，全程备用镜头零触碰，位移仅 0.49 mm（限值 5 mm）。",
      "domain": "workstation",
      "status": "latest",
      "prNumber": null,
      "prLabel": "最新精选",
      "featured": true,
      "src": "media/videos/02_drybox_open_selective.mp4",
      "poster": "media/posters/02_drybox_open_selective.jpg",
      "durationSec": 31.56,
      "sizeMB": 9.19,
      "resolution": "1920×1080",
      "badges": [
        "Reward 1/1",
        "镜头偏移 0.49 mm",
        "零误触干扰",
        "0 Collisions"
      ],
      "tags": [
        "相机防潮箱",
        "防潮箱",
        "相机",
        "微单",
        "卡扣",
        "过死点",
        "掀盖",
        "双臂",
        "实拍对照",
        "精选",
        "drybox",
        "camera",
        "latch",
        "sony",
        "lens",
        "open-selective",
        "office-camera-drybox"
      ]
    },
    {
      "id": "03_basket_blue_on_green",
      "code": "03",
      "moduleId": "office-basket-stack",
      "moduleName": "双臂收纳篮精准叠放",
      "caseName": "stack-blue-on-green",
      "title": "空篮标准双臂对齐叠放",
      "summary": "双臂对称夹持初始偏角 +16° 的 240 g 蓝色收纳篮，平稳抬升（搬运峰值倾角 0.62°）并旋正至 0° 后落座于绿色底篮 9 mm 嵌套凸缘，最终 XY 误差 0.95 mm、偏航误差 0.01°、支撑力 2.35 N，34 帧稳态验收通过。",
      "domain": "workstation",
      "status": "latest",
      "prNumber": null,
      "prLabel": "最新精选",
      "featured": true,
      "src": "media/videos/03_basket_blue_on_green.mp4",
      "poster": "media/posters/03_basket_blue_on_green.jpg",
      "durationSec": 9.48,
      "sizeMB": 1.45,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "XY 0.95 mm",
        "Yaw 0.01°",
        "0 Collisions"
      ],
      "tags": [
        "收纳篮",
        "叠放",
        "蓝篮",
        "绿篮",
        "氮化镓",
        "酒精棉片",
        "翻转杆",
        "双臂",
        "实拍对照",
        "精选",
        "basket",
        "stack",
        "flip-bar",
        "loaded",
        "stack-blue-on-green",
        "office-basket-stack"
      ]
    },
    {
      "id": "04_basket_loaded",
      "code": "04",
      "moduleId": "office-basket-stack",
      "moduleName": "双臂收纳篮精准叠放",
      "caseName": "stack-loaded",
      "title": "7 件办公满载收纳篮平稳叠放",
      "summary": "绿篮内置白色双口充电器、65W 黑色氮化镓充电头、卷绕数据线与扩展坞（260 g），蓝篮满载酒精棉片盒与两袋湿巾（123 g）。双臂全程以 ≤ 1.33° 倾角将满载蓝篮平稳叠放至绿篮上方，7/7 物品全部稳留腔内，总叠放支撑 3.56 N。",
      "domain": "workstation",
      "status": "latest",
      "prNumber": null,
      "prLabel": "最新精选",
      "featured": true,
      "src": "media/videos/04_basket_loaded.mp4",
      "poster": "media/posters/04_basket_loaded.jpg",
      "durationSec": 9.48,
      "sizeMB": 1.48,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "7/7 物品完好",
        "倾角 1.33°",
        "支撑 3.56 N"
      ],
      "tags": [
        "收纳篮",
        "叠放",
        "蓝篮",
        "绿篮",
        "氮化镓",
        "酒精棉片",
        "翻转杆",
        "双臂",
        "实拍对照",
        "精选",
        "basket",
        "stack",
        "flip-bar",
        "loaded",
        "stack-loaded",
        "office-basket-stack"
      ]
    },
    {
      "id": "05_basket_rotated_swap",
      "code": "05",
      "moduleId": "office-basket-stack",
      "moduleName": "双臂收纳篮精准叠放",
      "caseName": "stack-rotated-swap",
      "title": "左右镜像跨位与 +38° 旋转换位叠放",
      "summary": "蓝绿篮左右位置互换且初始大偏角错位（蓝篮在左 -26°、绿篮在右 +12°）。双臂协调完成左至右跨桌搬运与 +38° 偏航大角度重定向，以 1.03 mm XY 误差和 0.03° 偏航精度严密咬合落座。",
      "domain": "workstation",
      "status": "latest",
      "prNumber": null,
      "prLabel": "最新精选",
      "featured": true,
      "src": "media/videos/05_basket_rotated_swap.mp4",
      "poster": "media/posters/05_basket_rotated_swap.jpg",
      "durationSec": 9.48,
      "sizeMB": 1.52,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "ΔYaw +38°",
        "XY 1.03 mm",
        "Yaw 0.03°"
      ],
      "tags": [
        "收纳篮",
        "叠放",
        "蓝篮",
        "绿篮",
        "氮化镓",
        "酒精棉片",
        "翻转杆",
        "双臂",
        "实拍对照",
        "精选",
        "basket",
        "stack",
        "flip-bar",
        "loaded",
        "stack-rotated-swap",
        "office-basket-stack"
      ]
    },
    {
      "id": "06_basket_flip_bar",
      "code": "06",
      "moduleId": "office-basket-stack",
      "moduleName": "双臂收纳篮精准叠放",
      "caseName": "stack-flip-bar",
      "title": "铰链翻转支撑杆解锁落位再叠放",
      "summary": "绿篮配备外翻 2.55 rad（~146°）的 26 g 活动前支撑杆，未翻入止动槽则上篮塌陷。左臂先以纯接触方式将支撑杆准确拨入 0.00° 止动槽，双臂再抬起带阶梯嵌套领口的蓝篮平稳落座，支撑杆实测承重 0.63 N（满足 ≥ 25% 蓝篮重力），XY 误差 0.97 mm。",
      "domain": "workstation",
      "status": "latest",
      "prNumber": null,
      "prLabel": "最新精选",
      "featured": true,
      "src": "media/videos/06_basket_flip_bar.mp4",
      "poster": "media/posters/06_basket_flip_bar.jpg",
      "durationSec": 14.72,
      "sizeMB": 2.23,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "翻杆 146°→0°",
        "杆承重 0.63 N",
        "XY 0.97 mm"
      ],
      "tags": [
        "收纳篮",
        "叠放",
        "蓝篮",
        "绿篮",
        "氮化镓",
        "酒精棉片",
        "翻转杆",
        "双臂",
        "实拍对照",
        "精选",
        "basket",
        "stack",
        "flip-bar",
        "loaded",
        "stack-flip-bar",
        "office-basket-stack"
      ]
    },
    {
      "id": "07_oil_pour_bowl",
      "code": "07",
      "moduleId": "office-oil-pour",
      "moduleName": "双臂精准定量倒橄榄油",
      "caseName": "pour-oil-bowl",
      "title": "D16-A 陶瓷量碗 50 mL 精准倒油",
      "summary": "左臂先拨开橄榄油瓶铰链翻盖至 95.9°，右臂双指捏持 D 型把手平稳提瓶移至 Ø112 mm 陶瓷量碗上方并倾倒至最大 94.7°，精准注入 49.39 mL（目标 42–58 mL，外溢 0.0 mL），随后直立放回油垫（偏差 4.67 mm），旁侧调味罐 0.0 mm 零扰动。",
      "domain": "pantry",
      "status": "latest",
      "prNumber": null,
      "prLabel": "最新精选",
      "featured": true,
      "src": "media/videos/07_oil_pour_bowl.mp4",
      "poster": "media/posters/07_oil_pour_bowl.jpg",
      "durationSec": 19.88,
      "sizeMB": 3.4,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "49.39 / 50 mL",
        "Spill 0.0 mL",
        "0 Collisions"
      ],
      "tags": [
        "倒油",
        "橄榄油",
        "食用油",
        "油瓶",
        "流体",
        "定量倾倒",
        "煎锅",
        "陶瓷碗",
        "合盖",
        "实拍对照",
        "精选",
        "oil",
        "pour",
        "kitchen",
        "skillet",
        "bowl",
        "pour-oil-bowl",
        "office-oil-pour"
      ]
    },
    {
      "id": "08_oil_pour_skillet",
      "code": "08",
      "moduleId": "office-oil-pour",
      "moduleName": "双臂精准定量倒橄榄油",
      "caseName": "pour-oil-skillet",
      "title": "D16-B 迷你煎锅 30 mL 倒油并合盖",
      "summary": "面对更窄更浅的 Ø88 × 36 mm 迷你不粘煎锅，完成掀盖、提瓶、最大 94.6° 倾斜注入 29.86 mL（目标 24–36 mL，外溢 0.0 mL）并直立归垫（偏差 4.81 mm），最后左臂精细下压将铰链翻盖严密合回至 -0.01°（限值 ≤ 0.18 rad），102 帧稳态验收通过。",
      "domain": "pantry",
      "status": "latest",
      "prNumber": null,
      "prLabel": "最新精选",
      "featured": true,
      "src": "media/videos/08_oil_pour_skillet.mp4",
      "poster": "media/posters/08_oil_pour_skillet.jpg",
      "durationSec": 23.04,
      "sizeMB": 4.51,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "29.86 / 30 mL",
        "Spill 0.0 mL",
        "Recap -0.01°"
      ],
      "tags": [
        "倒油",
        "橄榄油",
        "食用油",
        "油瓶",
        "流体",
        "定量倾倒",
        "煎锅",
        "陶瓷碗",
        "合盖",
        "实拍对照",
        "精选",
        "oil",
        "pour",
        "kitchen",
        "skillet",
        "bowl",
        "pour-oil-skillet",
        "office-oil-pour"
      ]
    },
    {
      "id": "o_05_carpenter_hammer_three_nails_flush",
      "moduleId": "carpenter-hammer-three-nails",
      "moduleName": "双臂木工挥锤钉三钉",
      "caseName": "carpenter-hammer-three-nails-flush",
      "title": "双臂抵木与羊角锤甩腕敲平三枚钉",
      "summary": "左臂抵紧夹持的冷杉木块安全端并在末钉前协同避让，右臂握持 16 oz 羊角锤橡胶手柄，以瞄准悬停、轻敲定钉、3.4–3.9 rad/s 甩腕重击三拍节律依次将三枚圆钉敲平入木。",
      "domain": "dexterous",
      "status": "latest",
      "prNumber": 30,
      "prLabel": "最新精选 · PR #30 已合并",
      "featured": true,
      "src": "media/videos/o_05_carpenter_hammer_three_nails_flush.mp4",
      "poster": "media/posters/o_05_carpenter_hammer_three_nails_flush.jpg",
      "durationSec": 19.8,
      "sizeMB": 1.73,
      "resolution": "1280×800",
      "badges": [
        "+35.8° 蓄力甩腕",
        "3.89 rad/s 鞭打",
        "0.00 mm 齐平",
        "10/10 反例全拒"
      ],
      "tags": [
        "双臂操作",
        "木工",
        "羊角锤",
        "钉钉子",
        "动态敲击",
        "甩腕",
        "频闪分解",
        "工具使用",
        "bimanual",
        "carpenter",
        "hammer",
        "nails",
        "tool use",
        "wrist whip",
        "biomechanics",
        "strobe",
        "#30",
        "锤子",
        "铁锤",
        "敲钉子",
        "nail"
      ],
      "code": "09"
    },
    {
      "id": "arx5_01_stack_three_ceramic_bowls",
      "moduleId": "arx5-canonical-suite",
      "moduleName": "原厂双臂 ARX5 标准工位基准集",
      "caseName": "arx5-stack-three-ceramic-bowls",
      "title": "ARX5 双臂同心叠放三层釉面瓷碗",
      "summary": "两台原厂 ARX X5A 6 轴机械臂协同操作大、中、小三只真中空分解釉面瓷碗，依次叠放于中央竹垫，最终同心偏差仅 0.33–0.69 mm，倾角 ≤ 0.001°。",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 39,
      "prLabel": "PR #39 · 已合并",
      "featured": false,
      "src": "media/videos/arx5_01_stack_three_ceramic_bowls.mp4",
      "poster": "media/posters/arx5_01_stack_three_ceramic_bowls.jpg",
      "durationSec": 26.13,
      "sizeMB": 1.48,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "ARX X5A 双臂",
        "同心 ≤0.69 mm",
        "7/7 反例全拒"
      ],
      "tags": [
        "ARX5",
        "ARX X5A",
        "双臂操作",
        "叠碗",
        "中空碰撞",
        "标准工位",
        "arx5-stack-three-ceramic-bowls"
      ],
      "code": "10"
    },
    {
      "id": "arx5_02_hang_two_mugs_on_tree",
      "moduleId": "arx5-canonical-suite",
      "moduleName": "原厂双臂 ARX5 标准工位基准集",
      "caseName": "arx5-hang-two-mugs-on-tree",
      "title": "ARX5 双臂将双色镂空杯柄马克杯挂上木架",
      "summary": "双臂 ARX X5A 利用 88.8 mm 原厂平行夹爪分别抓取陶土红与深海蓝马克杯，将真实三维镂空 D 型杯柄精准穿入 14° 上倾榉木挂杆并悬空稳态驻留。",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 39,
      "prLabel": "PR #39 · 已合并",
      "featured": false,
      "src": "media/videos/arx5_02_hang_two_mugs_on_tree.mp4",
      "poster": "media/posters/arx5_02_hang_two_mugs_on_tree.jpg",
      "durationSec": 15.4,
      "sizeMB": 0.89,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "ARX X5A 双臂",
        "3D 镂空穿柄",
        "7/7 反例全拒"
      ],
      "tags": [
        "ARX5",
        "ARX X5A",
        "双臂操作",
        "挂杯子",
        "马克杯",
        "镂空杯柄",
        "arx5-hang-two-mugs-on-tree"
      ],
      "code": "11"
    },
    {
      "id": "arx5_03_push_wooden_tee_to_stencil",
      "moduleId": "arx5-canonical-suite",
      "moduleName": "原厂双臂 ARX5 标准工位基准集",
      "caseName": "arx5-push-wooden-tee-to-stencil",
      "title": "ARX5 双臂协同推对齐枫木 T 块入模",
      "summary": "左右两台 ARX X5A 以纯物理接触双臂协同推转桌面枫木 T 字块（峰值接触力 25.87 N），对准绿色 T 型靶区，最终位置误差 1.02 mm、航向误差 0.02°。",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 39,
      "prLabel": "PR #39 · 已合并",
      "featured": false,
      "src": "media/videos/arx5_03_push_wooden_tee_to_stencil.mp4",
      "poster": "media/posters/arx5_03_push_wooden_tee_to_stencil.jpg",
      "durationSec": 14.17,
      "sizeMB": 1.01,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "ARX X5A 双臂",
        "1.02 mm · 0.02°",
        "8/8 反例全拒"
      ],
      "tags": [
        "ARX5",
        "ARX X5A",
        "双臂操作",
        "推T块",
        "非抓取操作",
        "arx5-push-wooden-tee-to-stencil"
      ],
      "code": "12"
    },
    {
      "id": "arx5_04_pantry_fridge_open_hold",
      "moduleId": "arx5-canonical-suite",
      "moduleName": "原厂双臂 ARX5 标准工位基准集",
      "caseName": "arx5-pantry-fridge-open-hold",
      "title": "ARX5 拉开茶水间迷你冷柜门并稳态保持",
      "summary": "原厂 ARX X5A 跨 20 mm 标准桌缝探入冷柜 D 型拉手，克服磁吸门封阻力拉门至 83.3°（> 71.6° 阈值），松手撤离后零回弹，柜体位移仅 3.11 mm。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 39,
      "prLabel": "PR #39 · 已合并",
      "featured": false,
      "src": "media/videos/arx5_04_pantry_fridge_open_hold.mp4?v=r2",
      "poster": "media/posters/arx5_04_pantry_fridge_open_hold.jpg?v=r2",
      "durationSec": 12.13,
      "sizeMB": 0.79,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "ARX X5A 双臂",
        "Realism V2"
      ],
      "tags": [
        "ARX5",
        "ARX X5A",
        "冷柜",
        "冰箱开门",
        "茶水间",
        "铰链机构",
        "arx5-pantry-fridge-open-hold"
      ],
      "code": "13"
    },
    {
      "id": "arx5_05_pantry_water_500ml_placement",
      "moduleId": "arx5-canonical-suite",
      "moduleName": "原厂双臂 ARX5 标准工位基准集",
      "caseName": "arx5-pantry-water-500ml-placement",
      "title": "ARX5 多规格饮品识别选取 500 mL 矿泉水",
      "summary": "面对 330 mL 小瓶水、500 mL 矿泉水、500 mL 茶饮与 250 mL 细长罐混排阵容，ARX X5A 精准抓取目标 500 mL 水瓶竖直放上杯垫（三件干扰瓶 0.0 mm 零触碰）。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 39,
      "prLabel": "PR #39 · 已合并",
      "featured": false,
      "src": "media/videos/arx5_05_pantry_water_500ml_placement.mp4?v=r2",
      "poster": "media/posters/arx5_05_pantry_water_500ml_placement.jpg?v=r2",
      "durationSec": 9.97,
      "sizeMB": 0.63,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "ARX X5A 双臂",
        "Realism V2"
      ],
      "tags": [
        "ARX5",
        "ARX X5A",
        "选水瓶",
        "500mL",
        "茶水间",
        "视觉辨识",
        "arx5-pantry-water-500ml-placement"
      ],
      "code": "14"
    },
    {
      "id": "arx5_06_pantry_bottle_pour_100ml",
      "moduleId": "arx5-canonical-suite",
      "moduleName": "原厂双臂 ARX5 标准工位基准集",
      "caseName": "arx5-pantry-bottle-pour-100ml",
      "title": "ARX5 定量倾倒 100 mL 饮用水并竖直归垫",
      "summary": "ARX X5A 抓取开盖水瓶向真实中空玻璃杯倾倒 17 颗标定水珠（106.25 mL，外溢 0 滴），随后将水瓶平稳扶正放回软木杯垫（归位倾角 0.001°）。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 39,
      "prLabel": "PR #39 · 已合并",
      "featured": false,
      "src": "media/videos/arx5_06_pantry_bottle_pour_100ml.mp4?v=r2",
      "poster": "media/posters/arx5_06_pantry_bottle_pour_100ml.jpg?v=r2",
      "durationSec": 13.33,
      "sizeMB": 0.9,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "ARX X5A 双臂",
        "Realism V2"
      ],
      "tags": [
        "ARX5",
        "ARX X5A",
        "倒水",
        "定量倾倒",
        "流体微粒",
        "茶水间",
        "arx5-pantry-bottle-pour-100ml"
      ],
      "code": "15"
    },
    {
      "id": "w05_tabletop_sort_nesting_dolls_by_size",
      "code": "16",
      "moduleId": "bimanual-widefov-gen-pack",
      "moduleName": "标准工位双臂泛化套件（W05–W08）",
      "caseName": "tabletop-sort-nesting-dolls-by-size",
      "title": "五只俄罗斯套娃按尺寸从左到右排序",
      "summary": "20 mm 固定缝隙标准工位双臂协同识别 5 只渐变尺寸手绘套娃，按从小到大顺序在橡木台对齐垫上从左到右整齐排成一线，全流程零碰撞、三本体兼容。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 35,
      "prLabel": "PR #35 · W05",
      "featured": false,
      "src": "media/videos/w05_tabletop_sort_nesting_dolls_by_size.mp4",
      "poster": "media/posters/w05_tabletop_sort_nesting_dolls_by_size.jpg",
      "durationSec": 32.23,
      "sizeMB": 2.5,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "5 娃尺寸排序"
      ],
      "tags": [
        "套娃",
        "俄罗斯套娃",
        "尺寸排序",
        "双臂",
        "标准工位",
        "W05",
        "#35",
        "nesting dolls"
      ]
    },
    {
      "id": "w06_tabletop_make_two_slices_toast",
      "code": "17",
      "moduleId": "bimanual-widefov-gen-pack",
      "moduleName": "标准工位双臂泛化套件（W05–W08）",
      "caseName": "tabletop-make-two-slices-toast",
      "title": "双臂装填两片吐司并下压烤面包机拉杆",
      "summary": "20 mm 标准工位双臂从托盘依次拾取两片吐司垂直装入双槽烤面包机并下压锁定拉杆点亮烘烤指示灯，9/9 负样本零误报。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 35,
      "prLabel": "PR #35 · W06",
      "featured": false,
      "src": "media/videos/w06_tabletop_make_two_slices_toast.mp4",
      "poster": "media/posters/w06_tabletop_make_two_slices_toast.jpg",
      "durationSec": 22.93,
      "sizeMB": 1.58,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "双片烤吐司"
      ],
      "tags": [
        "吐司",
        "烤面包机",
        "下压拉杆",
        "双臂",
        "标准工位",
        "W06",
        "#35",
        "toast"
      ]
    },
    {
      "id": "w07_tabletop_arrange_largest_number",
      "code": "18",
      "moduleId": "bimanual-widefov-gen-pack",
      "moduleName": "标准工位双臂泛化套件（W05–W08）",
      "caseName": "tabletop-arrange-largest-number",
      "title": "双臂将四枚木质数字牌排成最大四位数 9731",
      "summary": "20 mm 标准工位双臂识别 3/1/9/7 四枚枫木数字牌，跨区协作按从大到小精准排布为 9-7-3-1 至四槽基座，10/10 负样本零误报。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 35,
      "prLabel": "PR #35 · W07",
      "featured": false,
      "src": "media/videos/w07_tabletop_arrange_largest_number.mp4",
      "poster": "media/posters/w07_tabletop_arrange_largest_number.jpg",
      "durationSec": 25.63,
      "sizeMB": 2.31,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "最大四位数 9731"
      ],
      "tags": [
        "数字牌",
        "排序",
        "9731",
        "推理",
        "双臂",
        "标准工位",
        "W07",
        "#35",
        "largest number"
      ]
    },
    {
      "id": "w08_tabletop_pack_four_objects_facing_left",
      "code": "19",
      "moduleId": "bimanual-widefov-gen-pack",
      "moduleName": "标准工位双臂泛化套件（W05–W08）",
      "caseName": "tabletop-pack-four-objects-facing-left",
      "title": "双臂将四件物品统一调向朝左装入桦木收纳箱",
      "summary": "20 mm 标准工位双臂分别抓取玩具车、牙刷、木锤与运动鞋，完成偏航朝向校正使全部四物统一朝左稳妥装入桦木箱，10/10 负样本全拒。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 35,
      "prLabel": "PR #35 · W08",
      "featured": false,
      "src": "media/videos/w08_tabletop_pack_four_objects_facing_left.mp4",
      "poster": "media/posters/w08_tabletop_pack_four_objects_facing_left.jpg",
      "durationSec": 30.23,
      "sizeMB": 1.95,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "朝左装箱"
      ],
      "tags": [
        "装箱",
        "朝向调整",
        "桦木箱",
        "双臂",
        "标准工位",
        "W08",
        "#35",
        "pack objects"
      ]
    },
    {
      "id": "w09_tabletop_cover_and_uncover_colored_blocks",
      "code": "20",
      "moduleId": "bimanual-widefov-memory-pack",
      "moduleName": "标准工位双臂记忆与时序套件（W09–W12）",
      "caseName": "tabletop-cover-and-uncover-colored-blocks",
      "title": "双臂从左到右扣盖三色木块再按红绿蓝顺序揭盖",
      "summary": "20 mm 标准工位双臂记忆与因果评测：先从左到右依次将三只实木盖罩扣住三色木块，再严格按红→绿→蓝次序揭盖归位，11/11 时序负样本全拒。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 36,
      "prLabel": "PR #36 · W09",
      "featured": false,
      "src": "media/videos/w09_tabletop_cover_and_uncover_colored_blocks.mp4",
      "poster": "media/posters/w09_tabletop_cover_and_uncover_colored_blocks.jpg",
      "durationSec": 46.0,
      "sizeMB": 3.44,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "红绿蓝揭盖"
      ],
      "tags": [
        "扣盖",
        "揭盖",
        "记忆",
        "红绿蓝",
        "双臂",
        "标准工位",
        "W09",
        "#36",
        "cover uncover"
      ]
    },
    {
      "id": "w10_tabletop_swap_two_blocks_with_button",
      "code": "21",
      "moduleId": "bimanual-widefov-memory-pack",
      "moduleName": "标准工位双臂记忆与时序套件（W09–W12）",
      "caseName": "tabletop-swap-two-blocks-with-button",
      "title": "经中央缓冲垫三步互换双色方块并按确认钮",
      "summary": "20 mm 标准工位双臂借助中央缓冲垫完成蓝/橙方块三步换位，确认双方块落位后下压前方发光机械确认按钮完成闭环，10/10 负样本零误报。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 36,
      "prLabel": "PR #36 · W10",
      "featured": false,
      "src": "media/videos/w10_tabletop_swap_two_blocks_with_button.mp4",
      "poster": "media/posters/w10_tabletop_swap_two_blocks_with_button.jpg",
      "durationSec": 27.27,
      "sizeMB": 2.2,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "三步换位按键"
      ],
      "tags": [
        "方块互换",
        "缓冲垫",
        "机械按钮",
        "记忆",
        "双臂",
        "标准工位",
        "W10",
        "#36",
        "swap blocks"
      ]
    },
    {
      "id": "w11_tabletop_swap_two_wooden_tees",
      "code": "22",
      "moduleId": "bimanual-widefov-memory-pack",
      "moduleName": "标准工位双臂记忆与时序套件（W09–W12）",
      "caseName": "tabletop-swap-two-wooden-tees",
      "title": "双臂精准互换浅枫木与镶嵌黑胡桃木两块 T 形积木",
      "summary": "20 mm 标准工位无模板记忆互换：双臂协同抓取两块异色 T 形积木并精准互换至对方初始位姿（位置误差 ≤ 0.71 mm，偏航误差 ≤ 0.04°）。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 36,
      "prLabel": "PR #36 · W11",
      "featured": false,
      "src": "media/videos/w11_tabletop_swap_two_wooden_tees.mp4",
      "poster": "media/posters/w11_tabletop_swap_two_wooden_tees.jpg",
      "durationSec": 29.03,
      "sizeMB": 2.31,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "≤0.71mm 互换"
      ],
      "tags": [
        "T形积木",
        "木块互换",
        "位姿记忆",
        "双臂",
        "标准工位",
        "W11",
        "#36",
        "wooden tees"
      ]
    },
    {
      "id": "w12_tabletop_press_buttons_by_number_cards",
      "code": "23",
      "moduleId": "bimanual-widefov-memory-pack",
      "moduleName": "标准工位双臂记忆与时序套件（W09–W12）",
      "caseName": "tabletop-press-buttons-by-number-cards",
      "title": "读取画架数字卡片（2/3）并双臂按对应次数及确认钮",
      "summary": "20 mm 标准工位视觉计数任务：读取立式卡片「2」与「3」，左右臂分别下压对应机械计数按钮 2 次与 3 次后按中央蓝色确认键，11/11 负样本全拒。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 36,
      "prLabel": "PR #36 · W12",
      "featured": false,
      "src": "media/videos/w12_tabletop_press_buttons_by_number_cards.mp4",
      "poster": "media/posters/w12_tabletop_press_buttons_by_number_cards.jpg",
      "durationSec": 10.03,
      "sizeMB": 0.98,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "看卡按键 2/3"
      ],
      "tags": [
        "数字卡片",
        "按键计数",
        "视觉推理",
        "双臂",
        "标准工位",
        "W12",
        "#36",
        "number cards"
      ]
    },
    {
      "id": "w13_tabletop_deposit_coin_into_bank",
      "code": "24",
      "moduleId": "bimanual-widefov-precision-lh-pack",
      "moduleName": "标准工位双臂精密与长程套件（W13–W16）",
      "caseName": "tabletop-deposit-coin-into-bank",
      "title": "左臂扶稳木质存钱罐、右臂拾币精准投入顶槽",
      "summary": "20 mm 标准工位精密双臂协作：左臂稳固扶住亚克力视窗木质存钱罐（位移仅 1.35 mm），右臂精密捏取黄铜硬币对准窄槽垂直投入，10/10 负样本全拒。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 37,
      "prLabel": "PR #37 · W13",
      "featured": false,
      "src": "media/videos/w13_tabletop_deposit_coin_into_bank.mp4",
      "poster": "media/posters/w13_tabletop_deposit_coin_into_bank.jpg",
      "durationSec": 15.1,
      "sizeMB": 1.12,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "扶罐投币"
      ],
      "tags": [
        "投币",
        "存钱罐",
        "精密插入",
        "扶稳",
        "双臂",
        "标准工位",
        "W13",
        "#37",
        "coin bank"
      ]
    },
    {
      "id": "w14_tabletop_handover_insert_and_turn_key",
      "code": "25",
      "moduleId": "bimanual-widefov-precision-lh-pack",
      "moduleName": "标准工位双臂精密与长程套件（W13–W16）",
      "caseName": "tabletop-handover-insert-and-turn-key",
      "title": "双臂空中交接黄铜钥匙并插入锁芯旋拧 90°",
      "summary": "20 mm 标准工位高精长程协作：左臂拾取黄铜钥匙在空中与右臂稳妥双爪交接（30 帧同步持握），随后对准锁孔插入 31.6 mm 并顺时针旋转 89.6° 开锁。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 37,
      "prLabel": "PR #37 · W14",
      "featured": false,
      "src": "media/videos/w14_tabletop_handover_insert_and_turn_key.mp4",
      "poster": "media/posters/w14_tabletop_handover_insert_and_turn_key.jpg",
      "durationSec": 17.93,
      "sizeMB": 1.1,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "空中交接拧锁"
      ],
      "tags": [
        "钥匙",
        "空中交接",
        "插锁",
        "拧锁",
        "双臂",
        "标准工位",
        "W14",
        "#37",
        "key handover"
      ]
    },
    {
      "id": "w15_tabletop_play_xylophone_left_to_right",
      "code": "26",
      "moduleId": "bimanual-widefov-precision-lh-pack",
      "moduleName": "标准工位双臂精密与长程套件（W13–W16）",
      "caseName": "tabletop-play-xylophone-left-to-right",
      "title": "执木槌从左到右按序敲击七音彩虹木琴",
      "summary": "20 mm 标准工位时序敲击：拾取木槌自左向右按 C-D-E-F-G-A-B 严格单调顺序逐一敲响七根彩色音条并归位，琴架零滑动，10/10 负样本零误报。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 37,
      "prLabel": "PR #37 · W15",
      "featured": false,
      "src": "media/videos/w15_tabletop_play_xylophone_left_to_right.mp4",
      "poster": "media/posters/w15_tabletop_play_xylophone_left_to_right.jpg",
      "durationSec": 13.63,
      "sizeMB": 1.13,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "7 音连敲 C–B"
      ],
      "tags": [
        "木琴",
        "彩虹木琴",
        "敲击",
        "时序",
        "双臂",
        "标准工位",
        "W15",
        "#37",
        "xylophone"
      ]
    },
    {
      "id": "w16_tabletop_fill_egg_holder_and_close_lid",
      "code": "27",
      "moduleId": "bimanual-widefov-precision-lh-pack",
      "moduleName": "标准工位双臂精密与长程套件（W13–W16）",
      "caseName": "tabletop-fill-egg-holder-and-close-lid",
      "title": "双臂将四枚农场鸡蛋依次装入蛋托并扣合铰链盒盖",
      "summary": "20 mm 标准工位长程装填：双臂轻柔抓取编织篮内 4 枚褐/白鸡蛋分槽装入四格蛋托，随后平稳扣合铰链顶盖至 -0.14° 齐平，10/10 负样本全拒。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 37,
      "prLabel": "PR #37 · W16",
      "featured": false,
      "src": "media/videos/w16_tabletop_fill_egg_holder_and_close_lid.mp4",
      "poster": "media/posters/w16_tabletop_fill_egg_holder_and_close_lid.jpg",
      "durationSec": 34.87,
      "sizeMB": 3.06,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "4 蛋入托合盖"
      ],
      "tags": [
        "鸡蛋",
        "蛋托",
        "合盖",
        "长程协同",
        "双臂",
        "标准工位",
        "W16",
        "#37",
        "egg holder"
      ]
    },
    {
      "id": "w17_tabletop_invert_four_cups",
      "code": "28",
      "moduleId": "bimanual-widefov-sim",
      "moduleName": "标准工位双臂桌面精细操作",
      "caseName": "tabletop-invert-four-cups",
      "title": "双臂随机四杯逐一翻转倒扣（红酒杯/马克杯/威士忌杯）",
      "summary": "20 mm 标准工位随机化四杯倒扣任务：双臂纯电机并行抓取高脚红酒杯、带柄马克杯与刻面威士忌杯，避让杯柄提离后空中 180° 翻转稳立于杯口（倾角 ≤ 0.001°），36 混合与 81 独立布局全组合回放通过。",
      "domain": "dexterous",
      "status": "open",
      "prNumber": 41,
      "prLabel": "PR #41 · W17",
      "featured": false,
      "src": "media/videos/w17_tabletop_invert_four_cups.mp4?v=2",
      "poster": "media/posters/w17_tabletop_invert_four_cups.jpg?v=2",
      "durationSec": 32.33,
      "sizeMB": 2.99,
      "resolution": "1280×800",
      "badges": [
        "Reward 1/1",
        "20mm 标准工位",
        "81 布局全过"
      ],
      "tags": [
        "四杯倒扣",
        "倒扣",
        "红酒杯",
        "马克杯",
        "威士忌杯",
        "翻转",
        "双臂",
        "标准工位",
        "W17",
        "#41",
        "invert cups"
      ]
    },
    {
      "id": "o_01_tabletop_hang_two_mugs_on_tree",
      "moduleId": "bimanual-widefov-sim",
      "moduleName": "标准工位双臂桌面精细操作",
      "caseName": "tabletop-hang-two-mugs-on-tree",
      "title": "双臂协同挂置双色马克杯上木架",
      "summary": "在 79.6° 宽视场胡桃木桌面工位上，双臂分别拾起藏蓝与陶红两只陶瓷马克杯，精准调整姿态将三维镂空 D 形杯柄依次穿挂至中央榉木杯架 14° 斜向木钉并稳定松爪。",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 31,
      "prLabel": "PR #31 · 已合并",
      "featured": false,
      "src": "media/videos/o_01_tabletop_hang_two_mugs_on_tree.mp4",
      "poster": "media/posters/o_01_tabletop_hang_two_mugs_on_tree.jpg",
      "durationSec": 19.4,
      "sizeMB": 1.5,
      "resolution": "1280×800",
      "badges": [
        "双臂协同",
        "14° 斜钉穿挂",
        "宽视场 4:3"
      ],
      "tags": [
        "双臂操作",
        "马克杯",
        "木质杯架",
        "挂杯",
        "杯柄穿套",
        "宽视野",
        "胡桃木工台",
        "bimanual",
        "mug",
        "mug tree",
        "hang",
        "widefov",
        "#31"
      ],
      "code": "29"
    },
    {
      "id": "o_02_tabletop_insert_test_tubes_into_rack",
      "moduleId": "bimanual-widefov-sim",
      "moduleName": "标准工位双臂桌面精细操作",
      "caseName": "tabletop-insert-test-tubes-into-rack",
      "title": "双臂拾取玻璃试管翻转竖直入架",
      "summary": "双臂从双侧 V 形托架分别夹取红、蓝胶塞硼硅玻璃试管，在空中精准完成 90° 竖直翻正，再按色标对应垂直插入中央实验试管架孔位。",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 31,
      "prLabel": "PR #31 · 已合并",
      "featured": false,
      "src": "media/videos/o_02_tabletop_insert_test_tubes_into_rack.mp4",
      "poster": "media/posters/o_02_tabletop_insert_test_tubes_into_rack.jpg",
      "durationSec": 14.23,
      "sizeMB": 1.39,
      "resolution": "1280×800",
      "badges": [
        "90° 竖直翻正",
        "色标对孔",
        "双臂协同"
      ],
      "tags": [
        "双臂操作",
        "玻璃试管",
        "试管架",
        "颜色配对",
        "垂直插孔",
        "实验室",
        "精细装配",
        "bimanual",
        "test tube",
        "rack",
        "insertion",
        "widefov",
        "#31"
      ],
      "code": "30"
    },
    {
      "id": "o_03_tabletop_push_wooden_tee_to_stencil",
      "moduleId": "bimanual-widefov-sim",
      "moduleName": "标准工位双臂桌面精细操作",
      "caseName": "tabletop-push-wooden-tee-to-stencil",
      "title": "双臂协同推动枫木 T 块精准入模",
      "summary": "左右机械臂协同接触并推转 160 × 160 × 38 mm 欧洲枫木 T 形木块，将其平移旋转并精准对齐至桌面中央 T 形模板垫内（位移误差 ≤ 12 mm、偏航 ≤ 6°）。",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 31,
      "prLabel": "PR #31 · 已合并",
      "featured": false,
      "src": "media/videos/o_03_tabletop_push_wooden_tee_to_stencil.mp4",
      "poster": "media/posters/o_03_tabletop_push_wooden_tee_to_stencil.jpg",
      "durationSec": 12.63,
      "sizeMB": 1.16,
      "resolution": "1280×800",
      "badges": [
        "双臂推转",
        "SO(2) 对齐",
        "接触控制"
      ],
      "tags": [
        "双臂操作",
        "推 T 块",
        "木块对齐",
        "平面推操",
        "模板定位",
        "Push-T",
        "bimanual",
        "wooden tee",
        "stencil",
        "push",
        "widefov",
        "#31"
      ],
      "code": "31"
    },
    {
      "id": "o_04_tabletop_stack_three_ceramic_bowls",
      "moduleId": "bimanual-widefov-sim",
      "moduleName": "标准工位双臂桌面精细操作",
      "caseName": "tabletop-stack-three-ceramic-bowls",
      "title": "三规格釉面瓷碗同心叠放竹垫",
      "summary": "双臂依次拾起 Ø150 / Ø124 / Ø98 mm 三只梯度口径釉面炻瓷碗，在中央编织竹隔热垫上按由大到小顺序平稳正立、同心嵌套叠放。",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 31,
      "prLabel": "PR #31 · 已合并",
      "featured": false,
      "src": "media/videos/o_04_tabletop_stack_three_ceramic_bowls.mp4",
      "poster": "media/posters/o_04_tabletop_stack_three_ceramic_bowls.jpg",
      "durationSec": 25.77,
      "sizeMB": 1.73,
      "resolution": "1280×800",
      "badges": [
        "三碗同心嵌套",
        "双臂协同",
        "防倾倒"
      ],
      "tags": [
        "双臂操作",
        "陶瓷碗",
        "叠碗",
        "同心嵌套",
        "竹隔热垫",
        "桌面整理",
        "bimanual",
        "ceramic bowls",
        "stack",
        "nesting",
        "widefov",
        "#31"
      ],
      "code": "32"
    },
    {
      "id": "o_06_desk_memo_dispose_department_route",
      "moduleId": "office-canonical-rig",
      "moduleName": "统一标准工位茶水间与文秘基准",
      "caseName": "desk-memo-dispose-department-route",
      "title": "读条销毁流转单后归档财务卷宗",
      "summary": "机械臂先读取部门流转便签（FINANCE）并将其完整投入带罩保密回收箱，随后拾起精装海军蓝卷宗夹，竖直精准归入胡桃木三槽分拣架的 02 号财务格口。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 29,
      "prLabel": "PR #29 · 已合并",
      "featured": false,
      "src": "media/videos/o_06_desk_memo_dispose_department_route.mp4",
      "poster": "media/posters/o_06_desk_memo_dispose_department_route.jpg",
      "durationSec": 16.73,
      "sizeMB": 4.33,
      "resolution": "1280×800",
      "badges": [
        "先毁单后归档",
        "因果时序",
        "文秘分拣"
      ],
      "tags": [
        "工位办公",
        "便签销毁",
        "保密回收箱",
        "财务卷宗",
        "部门分拣",
        "因果顺序",
        "workstation",
        "memo",
        "dispose",
        "finance",
        "dossier",
        "routing",
        "#29"
      ],
      "code": "33"
    },
    {
      "id": "o_07_pantry_bottle_pour_100ml",
      "moduleId": "office-canonical-rig",
      "moduleName": "统一标准工位茶水间与文秘基准",
      "caseName": "pantry-bottle-pour-100ml",
      "title": "矿泉水控量倾倒 100 mL 入杯",
      "summary": "机械臂稳握无盖 500 mL 矿泉水瓶向刻度光学玻璃杯精准倾倒 100 ± 25 mL 水流（溢洒 ≤ 2 滴），控流收口后将水瓶垂直放回软木杯垫。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 29,
      "prLabel": "PR #29 · 已合并",
      "featured": false,
      "src": "media/videos/o_07_pantry_bottle_pour_100ml.mp4",
      "poster": "media/posters/o_07_pantry_bottle_pour_100ml.jpg",
      "durationSec": 13.13,
      "sizeMB": 5,
      "resolution": "1280×800",
      "badges": [
        "100±25 mL 控量",
        "颗粒流体",
        "归垫正立"
      ],
      "tags": [
        "茶水间",
        "倒水",
        "控量倾倒",
        "矿泉水瓶",
        "刻度玻璃杯",
        "软木杯垫",
        "流体操作",
        "pantry",
        "pour",
        "100ml",
        "bottle",
        "tumbler",
        "#29"
      ],
      "code": "34"
    },
    {
      "id": "o_08_pantry_cabinet_spare_cups_open",
      "moduleId": "office-canonical-rig",
      "moduleName": "统一标准工位茶水间与文秘基准",
      "caseName": "pantry-cabinet-spare-cups-open",
      "title": "双门吊柜定向开启右侧备用杯柜门",
      "summary": "面对标有清洁用品与备用茶杯的双门茶水间吊柜，机械臂仅拉动右侧备用杯柜门开启超过 70° 露出炻瓷茶杯，同时保持左侧清洁柜门紧闭（≤ 2.3°）。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 29,
      "prLabel": "PR #29 · 已合并",
      "featured": false,
      "src": "media/videos/o_08_pantry_cabinet_spare_cups_open.mp4",
      "poster": "media/posters/o_08_pantry_cabinet_spare_cups_open.jpg",
      "durationSec": 10.93,
      "sizeMB": 2.54,
      "resolution": "1280×800",
      "badges": [
        "定向开门 >70°",
        "防误开左门",
        "铰链操控"
      ],
      "tags": [
        "茶水间",
        "双门橱柜",
        "备用杯",
        "开柜门",
        "语义识别",
        "铰链门",
        "pantry",
        "cabinet",
        "spare cups",
        "door open",
        "#29"
      ],
      "code": "35"
    },
    {
      "id": "o_09_pantry_card_match_mug_handle",
      "moduleId": "office-canonical-rig",
      "moduleName": "统一标准工位茶水间与文秘基准",
      "caseName": "pantry-card-match-mug-handle",
      "title": "按图卡几何匹配方形柄炻瓷杯上托盘",
      "summary": "参照桌面立牌上的杯柄剖面图（方形 D-Loop），从三只同色系但杯柄形状各异（C 弧、方 D 环、三角耳）的手工粗陶马克杯中精准辨识目标并正立置入黑胡桃木托盘。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 29,
      "prLabel": "PR #29 · 已合并",
      "featured": false,
      "src": "media/videos/o_09_pantry_card_match_mug_handle.mp4",
      "poster": "media/posters/o_09_pantry_card_match_mug_handle.jpg",
      "durationSec": 8.67,
      "sizeMB": 2.6,
      "resolution": "1280×800",
      "badges": [
        "3D 几何匹配",
        "同色防干扰",
        "胡桃木托盘"
      ],
      "tags": [
        "茶水间",
        "按图选物",
        "马克杯",
        "杯柄形状",
        "几何识别",
        "粗陶杯",
        "托盘",
        "pantry",
        "card match",
        "mug handle",
        "square d-loop",
        "#29"
      ],
      "code": "36"
    },
    {
      "id": "o_10_pantry_fridge_door_rack_load",
      "moduleId": "office-canonical-rig",
      "moduleName": "统一标准工位茶水间与文秘基准",
      "caseName": "pantry-fridge-door-rack-load",
      "title": "开冷柜门放 350 mL 水瓶并关门",
      "summary": "机械臂先拉开办公室迷你不锈钢冷柜门，再夹取 350 mL 瓶装水竖直放入下层门体瓶架护栏内，最后将冰箱门平稳推合至 ≤ 4.6° 密封关闭。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 29,
      "prLabel": "PR #29 · 已合并",
      "featured": false,
      "src": "media/videos/o_10_pantry_fridge_door_rack_load.mp4",
      "poster": "media/posters/o_10_pantry_fridge_door_rack_load.jpg",
      "durationSec": 44.9,
      "sizeMB": 2.12,
      "resolution": "1280×800",
      "badges": [
        "开门-装瓶-关门",
        "门架收纳",
        "连贯长程"
      ],
      "tags": [
        "茶水间",
        "迷你冰箱",
        "冷藏柜",
        "门架放水",
        "关冰箱门",
        "长程操作",
        "pantry",
        "fridge",
        "door rack",
        "load",
        "bottle",
        "#29"
      ],
      "code": "37"
    },
    {
      "id": "o_11_pantry_fridge_open_hold",
      "moduleId": "office-canonical-rig",
      "moduleName": "统一标准工位茶水间与文秘基准",
      "caseName": "pantry-fridge-open-hold",
      "title": "拉开办公室迷你冷柜门并稳态保持",
      "summary": "机械臂勾握迷你冷柜不锈钢 D 形立柱拉手，克服门封磁吸阻力将冷柜门平稳拉开超过 71.6°，松手撤离后门体无回弹保持开启状态。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 29,
      "prLabel": "PR #29 · 已合并",
      "featured": false,
      "src": "media/videos/o_11_pantry_fridge_open_hold.mp4",
      "poster": "media/posters/o_11_pantry_fridge_open_hold.jpg",
      "durationSec": 12.33,
      "sizeMB": 3.17,
      "resolution": "1280×800",
      "badges": [
        "开门 >71.6°",
        "无回弹驻留",
        "拉手勾拉"
      ],
      "tags": [
        "茶水间",
        "迷你冰箱",
        "开冰箱门",
        "拉手操作",
        "铰链门",
        "稳态保持",
        "pantry",
        "fridge",
        "open hold",
        "handle",
        "#29"
      ],
      "code": "38"
    },
    {
      "id": "o_12_pantry_water_500ml_placement",
      "moduleId": "office-canonical-rig",
      "moduleName": "统一标准工位茶水间与文秘基准",
      "caseName": "pantry-water-500ml-placement",
      "title": "四饮品甄选 500 mL 矿泉水归垫",
      "summary": "在 500 mL 矿泉水、330 mL 小瓶水、500 mL 乌龙茶与 250 mL 细长易拉罐四款饮品中精准挑选 500 mL 矿泉水，平稳移放至对应标识石板杯垫。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 29,
      "prLabel": "PR #29 · 已合并",
      "featured": false,
      "src": "media/videos/o_12_pantry_water_500ml_placement.mp4",
      "poster": "media/posters/o_12_pantry_water_500ml_placement.jpg",
      "durationSec": 10.2,
      "sizeMB": 3.5,
      "resolution": "1280×800",
      "badges": [
        "4 选 1 甄别",
        "抗干扰抓取",
        "精准落垫"
      ],
      "tags": [
        "茶水间",
        "矿泉水",
        "500mL",
        "饮品甄别",
        "易拉罐干扰",
        "杯垫定位",
        "pantry",
        "water",
        "500ml",
        "placement",
        "beverage",
        "#29"
      ],
      "code": "39"
    },
    {
      "id": "o_28_copyroom_appliances_showcase",
      "moduleId": "office-copyroom-assets",
      "moduleName": "文印室商用设备 1:1 关节资产集",
      "caseName": "copyroom-appliances-showcase",
      "title": "文印室四款商用办公设备可动资产总览",
      "summary": "全景展示 1:1 物理还原的兄弟 DCP-L2535DW 激光一体机、得力 E9939 碎纸机、DL-888B 热敏面单机与 E3894 过胶机，演示扫描盖、纸匣、碎纸口、翻盖及过胶通道等全关节空腔机构。",
      "domain": "copyroom",
      "status": "merged",
      "prNumber": 20,
      "prLabel": "PR #20 · 已合并",
      "featured": false,
      "src": "media/videos/o_28_copyroom_appliances_showcase.mp4",
      "poster": "media/posters/o_28_copyroom_appliances_showcase.jpg",
      "durationSec": 12,
      "sizeMB": 1.77,
      "resolution": "1280×800",
      "badges": [
        "4 款 1:1 商用设备",
        "全关节可动",
        "零封闭空腔"
      ],
      "tags": [
        "文印室",
        "资产展示",
        "兄弟一体机",
        "得力碎纸机",
        "面单机",
        "过胶机",
        "物理空腔",
        "copyroom",
        "assets",
        "showcase",
        "brother",
        "deli",
        "#20"
      ],
      "code": "40"
    },
    {
      "id": "o_29_elevator_door_buttons_showcase",
      "moduleId": "office-elevator-assets",
      "moduleName": "商用办公电梯厅门与面板资产集",
      "caseName": "elevator-door-buttons-showcase",
      "title": "办公楼电梯厅双开联动门与操纵面板总览",
      "summary": "展示 900 × 2100 mm 304 拉丝不锈钢同步双开电梯厅门、外呼面板 LED 箭头及 10 键盲文轿厢操纵箱，验证 1.80 mm 微动按键回弹与联动门体顺畅启闭。",
      "domain": "copyroom",
      "status": "merged",
      "prNumber": 19,
      "prLabel": "PR #19 · 已合并",
      "featured": false,
      "src": "media/videos/o_29_elevator_door_buttons_showcase.mp4",
      "poster": "media/posters/o_29_elevator_door_buttons_showcase.jpg",
      "durationSec": 12,
      "sizeMB": 1.95,
      "resolution": "1280×800",
      "badges": [
        "900 mm 联动双门",
        "16/16 按键回弹",
        "盲文刷卡面板"
      ],
      "tags": [
        "办公建筑",
        "电梯",
        "资产展示",
        "联动厅门",
        "外呼面板",
        "轿厢操纵箱",
        "盲文按键",
        "copyroom",
        "elevator",
        "door",
        "buttons",
        "lop",
        "cop",
        "showcase",
        "#19"
      ],
      "code": "41"
    },
    {
      "id": "o_30_pantry_appliances_showcase",
      "moduleId": "office-pantry-appliances",
      "moduleName": "茶水间饮水与咖啡设备 1:1 资产集",
      "caseName": "pantry-appliances-showcase",
      "title": "茶水间饮水机与胶囊咖啡机可动资产总览",
      "summary": "展示米家即热饮水机 S1、美的下置式饮水机配 12L 桶装水与 Nespresso C30 胶囊咖啡机三套 1:1 可动资产，演示水箱提拉、下柜装桶、压杆投囊与废囊抽屉机构。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 18,
      "prLabel": "PR #18 · 已合并",
      "featured": false,
      "src": "media/videos/o_30_pantry_appliances_showcase.mp4",
      "poster": "media/posters/o_30_pantry_appliances_showcase.jpg",
      "durationSec": 11.8,
      "sizeMB": 1.6,
      "resolution": "1280×800",
      "badges": [
        "3 款茶水间设备",
        "全可动空腔",
        "胶囊投递机构"
      ],
      "tags": [
        "茶水间",
        "资产展示",
        "米家S1",
        "美的饮水机",
        "农夫山泉12L",
        "Nespresso",
        "胶囊咖啡机",
        "pantry",
        "appliances",
        "showcase",
        "mijia",
        "midea",
        "nespresso",
        "#18"
      ],
      "code": "42"
    },
    {
      "id": "m_01_board_draw_left_triangle",
      "moduleId": "office-deli-whiteboard-write",
      "moduleName": "得力桌面白板书写与绘图",
      "caseName": "board-draw-left-triangle",
      "title": "左框闭环三角形绘制与禁区保护",
      "summary": "单臂从 V 型笔槽夹取 1.8 mm 粗细的得力 E6817 白板笔，以 0.4–12 N 真实笔尖接触力在 450 × 300 mm 得力 7851 白板左侧方框内绘制闭合三角形，保持右侧方框及周边空白区零污染并将白板笔归槽松爪。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 16,
      "prLabel": "PR #16",
      "featured": false,
      "src": "media/videos/m_01_board_draw_left_triangle.mp4",
      "poster": "media/posters/m_01_board_draw_left_triangle.jpg",
      "durationSec": 20.28,
      "sizeMB": 1.59,
      "resolution": "1280×800",
      "badges": [
        "白板绘图",
        "力控落笔",
        "已合并"
      ],
      "tags": [
        "白板",
        "得力",
        "白板笔",
        "三角形",
        "绘图",
        "单臂",
        "whiteboard",
        "deli",
        "triangle",
        "draw",
        "#16"
      ],
      "code": "43"
    },
    {
      "id": "m_02_board_solve_multiplication",
      "moduleId": "office-deli-whiteboard-write",
      "moduleName": "得力桌面白板书写与绘图",
      "caseName": "board-solve-multiplication",
      "title": "乘法算式心算求解与双格手写",
      "summary": "机械臂拾取白板笔读取白板上的印刷算式“4 × 7 =”，通过弹簧缓冲笔尖在指定双格内依次清晰手写数字“2”与“8”，确保题干印刷区零涂污并平稳放回笔槽。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 16,
      "prLabel": "PR #16",
      "featured": false,
      "src": "media/videos/m_02_board_solve_multiplication.mp4",
      "poster": "media/posters/m_02_board_solve_multiplication.jpg",
      "durationSec": 21.4,
      "sizeMB": 1.97,
      "resolution": "1280×800",
      "badges": [
        "算式作答",
        "双格书写",
        "已合并"
      ],
      "tags": [
        "白板",
        "得力",
        "乘法",
        "算式",
        "书写",
        "数字",
        "whiteboard",
        "multiplication",
        "math",
        "#16"
      ],
      "code": "44"
    },
    {
      "id": "m_03_board_write_animal_word",
      "moduleId": "office-deli-whiteboard-write",
      "moduleName": "得力桌面白板书写与绘图",
      "caseName": "board-write-animal-word",
      "title": "看图识别动物并逐格手写单词",
      "summary": "识别白板上的小狗插画后，机械臂夹持白板笔在三个书写格内逐格写入小写字母“dog”，全程控制笔杆倾角与连续出墨接触，保护插画区洁净并将笔归回笔槽。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 16,
      "prLabel": "PR #16",
      "featured": false,
      "src": "media/videos/m_03_board_write_animal_word.mp4",
      "poster": "media/posters/m_03_board_write_animal_word.jpg",
      "durationSec": 27.6,
      "sizeMB": 2.74,
      "resolution": "1280×800",
      "badges": [
        "看图写词",
        "笔尖力控",
        "已合并"
      ],
      "tags": [
        "白板",
        "得力",
        "单词",
        "手写",
        "小狗",
        "识图",
        "whiteboard",
        "word",
        "animal",
        "dog",
        "#16"
      ],
      "code": "45"
    },
    {
      "id": "m_04_unbox_mouse",
      "moduleId": "office-parcel-unbox",
      "moduleName": "双臂剪刀拆封快递箱取件",
      "caseName": "unbox-mouse",
      "title": "双臂剪开封箱胶带取出无线鼠标",
      "summary": "左臂以 ≥ 2 N 稳固抵持快递纸箱，右臂翻转剪刀将下刃探入 5 mm 顶缝连续剪切六段胶带阻力带；随后停放剪刀、向两侧翻折箱盖，精准取出小米无线鼠标 3 并平稳送达接收台。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 13,
      "prLabel": "PR #13",
      "featured": false,
      "src": "media/videos/m_04_unbox_mouse.mp4",
      "poster": "media/posters/m_04_unbox_mouse.jpg",
      "durationSec": 47.88,
      "sizeMB": 5.09,
      "resolution": "1280×800",
      "badges": [
        "双臂协同",
        "剪刀拆封",
        "已合并"
      ],
      "tags": [
        "快递",
        "拆箱",
        "剪刀",
        "胶带",
        "无线鼠标",
        "小米",
        "双臂",
        "parcel",
        "unbox",
        "scissors",
        "mouse",
        "#13"
      ],
      "code": "46"
    },
    {
      "id": "m_05_unbox_selective",
      "moduleId": "office-parcel-unbox",
      "moduleName": "双臂剪刀拆封快递箱取件",
      "caseName": "unbox-selective",
      "title": "双物件快递箱选择性精准取鼠标",
      "summary": "面对同时装有鼠标与订书机的 248 × 166 × 114 mm 双格快递箱，双臂协同完成剪刀破胶、归位剪刀与外翻双翼后，仅精准提取小米无线鼠标交付，并使同箱得力订书机稳留原格零扰动。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 13,
      "prLabel": "PR #13",
      "featured": false,
      "src": "media/videos/m_05_unbox_selective.mp4",
      "poster": "media/posters/m_05_unbox_selective.jpg",
      "durationSec": 47.76,
      "sizeMB": 5.12,
      "resolution": "1280×800",
      "badges": [
        "选择性取件",
        "干扰零扰动",
        "已合并"
      ],
      "tags": [
        "快递",
        "拆箱",
        "选择性取件",
        "无线鼠标",
        "订书机",
        "双臂",
        "parcel",
        "unbox",
        "selective",
        "mouse",
        "#13"
      ],
      "code": "47"
    },
    {
      "id": "m_06_unbox_stapler",
      "moduleId": "office-parcel-unbox",
      "moduleName": "双臂剪刀拆封快递箱取件",
      "caseName": "unbox-stapler",
      "title": "双臂剪断封箱胶带取出订书机",
      "summary": "双臂协同扶箱并操作真实铰链弹簧剪刀逐段切开快递纸箱顶缝胶带，停放工具并向外翻折阻尼纸箱顶盖，从定制内衬中稳妥夹出得力 E0371 订书机交付验收区。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 13,
      "prLabel": "PR #13",
      "featured": false,
      "src": "media/videos/m_06_unbox_stapler.mp4",
      "poster": "media/posters/m_06_unbox_stapler.jpg",
      "durationSec": 47.76,
      "sizeMB": 5.15,
      "resolution": "1280×800",
      "badges": [
        "双臂拆封",
        "铰链剪刀",
        "已合并"
      ],
      "tags": [
        "快递",
        "拆箱",
        "剪刀",
        "订书机",
        "得力",
        "胶带",
        "parcel",
        "unbox",
        "stapler",
        "deli",
        "#13"
      ],
      "code": "48"
    },
    {
      "id": "m_07_pantry_cup_recycle",
      "moduleId": "office-pantry-cup-recycle",
      "moduleName": "茶水间旋盖摆杯与称重回收",
      "caseName": "pantry-cup-recycle",
      "title": "保温杯旋盖、双马克杯摆位与称重回收",
      "summary": "单臂连续完成四段茶水间操作：逆时针旋开保温杯螺纹杯盖置于陶瓷碟；捏持把手将咖啡杯与茶杯防洒（倾角 < 22°）旋正入槽；并通过 15 mm 探提关节力矩称重识别两只未知铝罐轻重（含左右互换布局），将轻空罐投入圆口回收桶、重罐放回保留垫。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 12,
      "prLabel": "PR #12",
      "featured": false,
      "src": "media/videos/m_07_pantry_cup_recycle.mp4",
      "poster": "media/posters/m_07_pantry_cup_recycle.jpg",
      "durationSec": 94.88,
      "sizeMB": 4.16,
      "resolution": "1280×720",
      "badges": [
        "力矩称重",
        "螺纹旋盖",
        "四合一回放"
      ],
      "tags": [
        "茶水间",
        "保温杯",
        "旋盖",
        "马克杯",
        "易拉罐",
        "称重",
        "回收",
        "pantry",
        "thermos",
        "mug",
        "recycle",
        "#12"
      ],
      "code": "49"
    },
    {
      "id": "m_08_cable_plant",
      "moduleId": "office-ikea-drawer-mouse",
      "moduleName": "宜家抽屉收纳与桌面走线整理",
      "caseName": "cable-plant",
      "title": "避障移置绿植清空桌面走线通道",
      "summary": "单臂夹持宜家 FEJKA 仿真盆栽腰部，在倾角不超过 25° 的前提下将其移至窗侧定位垫凹槽内，完整清空三维走线走廊，同时确保桌面双端 HDMI 线缆插头保持插紧零松动。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 11,
      "prLabel": "PR #11",
      "featured": false,
      "src": "media/videos/m_08_cable_plant.mp4",
      "poster": "media/posters/m_08_cable_plant.jpg",
      "durationSec": 17.4,
      "sizeMB": 3.95,
      "resolution": "1440×960",
      "badges": [
        "走线清障",
        "防倾移物",
        "已合并"
      ],
      "tags": [
        "宜家",
        "绿植",
        "盆栽",
        "走线",
        "桌面整理",
        "HDMI",
        "ikea",
        "plant",
        "cable",
        "workstation",
        "#11"
      ],
      "code": "50"
    },
    {
      "id": "m_09_drawer_mouse",
      "moduleId": "office-ikea-drawer-mouse",
      "moduleName": "宜家抽屉收纳与桌面走线整理",
      "caseName": "drawer-mouse",
      "title": "开抽屉收纳小米鼠标并推合归位",
      "summary": "机械臂指尖钩入宜家 ELLOVEN 显示器支架的隐藏式凹槽拉手拉开抽屉，精准拾起小米鼠标放入右侧格仓，再将抽屉推合至 6 mm 以内并松爪撤离，同时保持罗技鼠标稳留原垫。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 11,
      "prLabel": "PR #11",
      "featured": false,
      "src": "media/videos/m_09_drawer_mouse.mp4",
      "poster": "media/posters/m_09_drawer_mouse.jpg",
      "durationSec": 37.28,
      "sizeMB": 2.47,
      "resolution": "1280×854",
      "badges": [
        "隐形拉手",
        "抽屉收纳",
        "已合并"
      ],
      "tags": [
        "宜家",
        "抽屉",
        "鼠标",
        "小米",
        "罗技",
        "收纳",
        "ikea",
        "drawer",
        "mouse",
        "elloven",
        "#11"
      ],
      "code": "51"
    },
    {
      "id": "m_10_workstation_tidy",
      "moduleId": "office-ikea-drawer-mouse",
      "moduleName": "宜家抽屉收纳与桌面走线整理",
      "caseName": "workstation-tidy",
      "title": "抽屉收纳鼠标与移置绿植连续整理",
      "summary": "单条连续控制轨迹一气呵成完成两项工位整理：先拉开 ELLOVEN 抽屉收入小米鼠标并推合关闭，随后转场夹持 FEJKA 盆栽平稳移至窗侧定垫、清空走线通道且全程不碰松线缆与旁侧鼠标。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 11,
      "prLabel": "PR #11",
      "featured": false,
      "src": "media/videos/m_10_workstation_tidy.mp4",
      "poster": "media/posters/m_10_workstation_tidy.jpg",
      "durationSec": 53.52,
      "sizeMB": 4.04,
      "resolution": "1280×854",
      "badges": [
        "多阶段串联",
        "工位整理",
        "已合并"
      ],
      "tags": [
        "工位",
        "整理",
        "宜家",
        "抽屉",
        "鼠标",
        "盆栽",
        "连续任务",
        "workstation",
        "tidy",
        "ikea",
        "#11"
      ],
      "code": "52"
    },
    {
      "id": "m_11_nespresso_brew_espresso",
      "moduleId": "office-nespresso-pantry",
      "moduleName": "胶囊咖啡萃取与饮品货架取放",
      "caseName": "nespresso-brew-espresso",
      "title": "Nespresso 咖啡机选杯萃取与端杯",
      "summary": "从高矮两只马克杯中选出适配 91 mm 出液净空的 80 mm 矮杯置于 Nespresso Essenza Mini 接水盘，精准按压 Espresso 按键（行程 ≥ 2.2 mm）萃取 40 mL 浓缩咖啡，最后以 < 18° 倾角零洒漏端至杯垫。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 10,
      "prLabel": "PR #10",
      "featured": false,
      "src": "media/videos/m_11_nespresso_brew_espresso.mp4",
      "poster": "media/posters/m_11_nespresso_brew_espresso.jpg",
      "durationSec": 26.84,
      "sizeMB": 2.99,
      "resolution": "1280×800",
      "badges": [
        "胶囊咖啡",
        "按键萃取",
        "防洒端杯"
      ],
      "tags": [
        "咖啡机",
        "胶囊咖啡",
        "浓缩",
        "马克杯",
        "按键",
        "茶水间",
        "nespresso",
        "espresso",
        "coffee",
        "brew",
        "#10"
      ],
      "code": "53"
    },
    {
      "id": "m_12_pantry_sparkling_slot",
      "moduleId": "office-nespresso-pantry",
      "moduleName": "胶囊咖啡萃取与饮品货架取放",
      "caseName": "pantry-sparkling-slot",
      "title": "货架识别取出无糖气泡水直立入槽",
      "summary": "机械臂从含同尺寸苏打水与细长罐干扰项的饮品货架中精准选出 330 mL 无糖气泡水罐，平稳取出并直立放置到双槽托盘左侧卡位，保持相邻饮品原地不动。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 10,
      "prLabel": "PR #10",
      "featured": false,
      "src": "media/videos/m_12_pantry_sparkling_slot.mp4",
      "poster": "media/posters/m_12_pantry_sparkling_slot.jpg",
      "durationSec": 12.12,
      "sizeMB": 1.81,
      "resolution": "1280×800",
      "badges": [
        "货架取饮",
        "零触干扰",
        "已合并"
      ],
      "tags": [
        "茶水间",
        "气泡水",
        "易拉罐",
        "货架",
        "托盘",
        "pantry",
        "sparkling",
        "can",
        "shelf",
        "#10"
      ],
      "code": "54"
    },
    {
      "id": "m_13_pantry_upright_slim_can",
      "moduleId": "office-nespresso-pantry",
      "moduleName": "胶囊咖啡萃取与饮品货架取放",
      "caseName": "pantry-upright-slim-can",
      "title": "横放细长罐 90° 扶正越边立置",
      "summary": "单臂拾起横躺状态的 250 mL 细长铝罐，在空中完成 90° 姿态翻转扶正，越过 22 mm 货架前挡边后直立稳放于前排槽位，并保持旁侧饮品零位移。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 10,
      "prLabel": "PR #10",
      "featured": false,
      "src": "media/videos/m_13_pantry_upright_slim_can.mp4",
      "poster": "media/posters/m_13_pantry_upright_slim_can.jpg",
      "durationSec": 13.52,
      "sizeMB": 2.1,
      "resolution": "1280×800",
      "badges": [
        "90° 扶正",
        "越边落槽",
        "已合并"
      ],
      "tags": [
        "茶水间",
        "细长罐",
        "易拉罐",
        "旋转扶正",
        "货架",
        "pantry",
        "slim-can",
        "upright",
        "#10"
      ],
      "code": "55"
    },
    {
      "id": "m_14_shelf_rear_tea_extract",
      "moduleId": "office-nespresso-pantry",
      "moduleName": "胶囊咖啡萃取与饮品货架取放",
      "caseName": "shelf-rear-tea-extract",
      "title": "越过前排饮品精准提取后排乌龙茶",
      "summary": "在两只前排易拉罐与同规格茉莉花茶瓶的紧密遮挡下，机械臂精准抓取后排 500 mL 乌龙茶方瓶，抬升越过前排罐体与 22 mm 挡边，直立平稳放置在交付杯垫上。",
      "domain": "pantry",
      "status": "merged",
      "prNumber": 10,
      "prLabel": "PR #10",
      "featured": false,
      "src": "media/videos/m_14_shelf_rear_tea_extract.mp4",
      "poster": "media/posters/m_14_shelf_rear_tea_extract.jpg",
      "durationSec": 13.72,
      "sizeMB": 1.96,
      "resolution": "1280×800",
      "badges": [
        "后排越障",
        "狭窄抓取",
        "已合并"
      ],
      "tags": [
        "茶水间",
        "乌龙茶",
        "饮品架",
        "后排抓取",
        "越障",
        "pantry",
        "tea",
        "oolong",
        "shelf",
        "#10"
      ],
      "code": "56"
    },
    {
      "id": "m_15_erase_left_column",
      "moduleId": "office-cloth-wipe-erase",
      "moduleName": "柔性抹布擦污与白板分栏擦除",
      "caseName": "erase-left-column",
      "title": "白板擦精准擦净左栏笔迹保护右栏",
      "summary": "20 mm 标准固定机位下，原厂单臂 Panda 夹取磁吸白板擦，基于法向接触力与切向滑移将白板左栏字迹 100.0% 擦除，右栏保留字迹 0 误伤。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 9,
      "prLabel": "PR #9 / #40 · 已合并",
      "featured": false,
      "src": "media/videos/m_15_erase_left_column.mp4",
      "poster": "media/posters/m_15_erase_left_column.jpg",
      "durationSec": 38.57,
      "sizeMB": 2.39,
      "resolution": "1280×800",
      "badges": [
        "分栏擦除",
        "滑移剂量",
        "已合并"
      ],
      "tags": [
        "白板擦",
        "擦白板",
        "白板",
        "左栏",
        "接触力",
        "whiteboard",
        "eraser",
        "erase",
        "#9"
      ],
      "code": "57"
    },
    {
      "id": "m_16_wipe_coffee",
      "moduleId": "office-cloth-wipe-erase",
      "moduleName": "柔性抹布擦污与白板分栏擦除",
      "caseName": "wipe-coffee",
      "title": "超纤抹布双向擦净咖啡渍不碰文件",
      "summary": "原厂单臂 Panda 直接夹持无把手三层折叠超细纤维软布两侧（手指悬空零触桌），以下层柔性微纤维织物往复擦除桌面干涸咖啡环（100.0% 擦净，旁侧 A4 报表 0.0 mm 位移）。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 9,
      "prLabel": "PR #9 / #40 · 已合并",
      "featured": false,
      "src": "media/videos/m_16_wipe_coffee.mp4",
      "poster": "media/posters/m_16_wipe_coffee.jpg",
      "durationSec": 31.5,
      "sizeMB": 1.99,
      "resolution": "1280×800",
      "badges": [
        "柔性抹布",
        "双向擦拭",
        "已合并"
      ],
      "tags": [
        "抹布",
        "咖啡渍",
        "擦桌子",
        "清洁",
        "宜家",
        "cloth",
        "wipe",
        "coffee",
        "cleaning",
        "#9"
      ],
      "code": "58"
    },
    {
      "id": "m_17_dc_plug_monitor_a",
      "moduleId": "office-dc-monitor-repair",
      "moduleName": "双显示器 DC 电源线检修插拔",
      "caseName": "dc-plug-monitor-a",
      "title": "插入完好 DC 电源线点亮显示器 A",
      "summary": "机械臂夹持 5.5 × 2.1 mm 完好 DC 电源插头精准对准显示器 A 电源孔倒角与中心针，推入至弹簧触片完全导通并点亮诊断桌面，同时保持显示器 B 原有供电不受干扰。",
      "domain": "it",
      "status": "merged",
      "prNumber": 8,
      "prLabel": "PR #8",
      "featured": false,
      "src": "media/videos/m_17_dc_plug_monitor_a.mp4",
      "poster": "media/posters/m_17_dc_plug_monitor_a.jpg",
      "durationSec": 17.92,
      "sizeMB": 0.73,
      "resolution": "960×600",
      "badges": [
        "DC 插拔",
        "倒角对孔",
        "已合并"
      ],
      "tags": [
        "显示器",
        "电源线",
        "DC接口",
        "插线",
        "IT运维",
        "monitor",
        "dc",
        "plug",
        "repair",
        "#8"
      ],
      "code": "59"
    },
    {
      "id": "m_18_dc_replace_faulty_a",
      "moduleId": "office-dc-monitor-repair",
      "moduleName": "双显示器 DC 电源线检修插拔",
      "caseName": "dc-replace-faulty-a",
      "title": "拔除故障 DC 线入盘并换插新线通电",
      "summary": "先从显示器 A 拔下带黄色标识签的故障 DC 电源线并完整放入检修托盘，再取完好新线对准插孔推入锁合使显示器 A 重启亮屏，全程维持显示器 B 持续在线供电。",
      "domain": "it",
      "status": "merged",
      "prNumber": 8,
      "prLabel": "PR #8",
      "featured": false,
      "src": "media/videos/m_18_dc_replace_faulty_a.mp4",
      "poster": "media/posters/m_18_dc_replace_faulty_a.jpg",
      "durationSec": 35.84,
      "sizeMB": 1.71,
      "resolution": "960×600",
      "badges": [
        "故障替换",
        "双屏运维",
        "已合并"
      ],
      "tags": [
        "显示器",
        "故障线",
        "替换电源",
        "DC接口",
        "IT运维",
        "monitor",
        "dc",
        "replace",
        "repair",
        "#8"
      ],
      "code": "60"
    },
    {
      "id": "m_19_dc_unplug_monitor_b",
      "moduleId": "office-dc-monitor-repair",
      "moduleName": "双显示器 DC 电源线检修插拔",
      "caseName": "dc-unplug-monitor-b",
      "title": "拔除显示器 B 电源线并安放理线座",
      "summary": "机械臂平稳夹持显示器 B 后部 DC 插头沿轴向拔出断电熄屏，将插头妥善安放于桌面理线支架上松爪撤离，同时确保相邻显示器 A 的供电与画面全程保持正常。",
      "domain": "it",
      "status": "merged",
      "prNumber": 8,
      "prLabel": "PR #8",
      "featured": false,
      "src": "media/videos/m_19_dc_unplug_monitor_b.mp4",
      "poster": "media/posters/m_19_dc_unplug_monitor_b.jpg",
      "durationSec": 23.04,
      "sizeMB": 0.98,
      "resolution": "960×600",
      "badges": [
        "安全断电",
        "插头归座",
        "已合并"
      ],
      "tags": [
        "显示器",
        "拔线",
        "断电",
        "DC接口",
        "IT运维",
        "monitor",
        "dc",
        "unplug",
        "repair",
        "#8"
      ],
      "code": "61"
    },
    {
      "id": "m_20_deli_badge_tray",
      "moduleId": "office-deli-badge-tray",
      "moduleName": "前台工牌穿挂与 A4/A5 文档整理",
      "caseName": "deli-badge-tray",
      "title": "识名穿挂前台工牌与 A4/A5 资料归格",
      "summary": "单臂依次演示三段前台整理任务：识别陈姓与赵姓访客工牌姓名后，将工牌扁孔精准穿挂至对应铭牌下方直钩实现纯接触悬吊；再将 A4 与 A5 会议纸张按标题朝后、偏航 ≤ 6° 分别整齐码入得力双格文档托盘左右槽。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 7,
      "prLabel": "PR #7",
      "featured": false,
      "src": "media/videos/m_20_deli_badge_tray.mp4",
      "poster": "media/posters/m_20_deli_badge_tray.jpg",
      "durationSec": 88.2,
      "sizeMB": 3.82,
      "resolution": "1280×720",
      "badges": [
        "工牌穿钩",
        "文档归格",
        "三合一回放"
      ],
      "tags": [
        "工牌",
        "挂钩",
        "得力",
        "文件盘",
        "A4",
        "A5",
        "前台",
        "badge",
        "tray",
        "deli",
        "paper",
        "#7"
      ],
      "code": "62"
    },
    {
      "id": "m_21_hdmi_pc_to_switcher",
      "moduleId": "office-usbc-dock-hdmi",
      "moduleName": "USB-C 扩展坞与双端柔性 HDMI 接线",
      "caseName": "hdmi-pc-to-switcher",
      "title": "双端柔性 HDMI 线互联主机与切换器",
      "summary": "单臂操控含八段双轴关节的柔性 HDMI 线缆，依次将两端插头以 ≥ 8.0 mm 插入深度对接小米迷你主机输出口与绿联 CM217 切换器激活输入口，成功点亮绿灯与显示器画面。",
      "domain": "it",
      "status": "merged",
      "prNumber": 6,
      "prLabel": "PR #6",
      "featured": false,
      "src": "media/videos/m_21_hdmi_pc_to_switcher.mp4",
      "poster": "media/posters/m_21_hdmi_pc_to_switcher.jpg",
      "durationSec": 28.64,
      "sizeMB": 2.31,
      "resolution": "1280×720",
      "badges": [
        "柔性线缆",
        "双端对接",
        "已合并"
      ],
      "tags": [
        "HDMI",
        "切换器",
        "绿联",
        "迷你主机",
        "柔性线缆",
        "IT接线",
        "hdmi",
        "switcher",
        "ugreen",
        "cable",
        "#6"
      ],
      "code": "63"
    },
    {
      "id": "m_22_usbc_dock_video_port",
      "moduleId": "office-usbc-dock-hdmi",
      "moduleName": "USB-C 扩展坞与双端柔性 HDMI 接线",
      "caseName": "usbc-dock-video-port",
      "title": "精准对准插入扩展坞 USB-C 视频口",
      "summary": "机械臂识别绿联扩展坞视频输出标识，将 USB-C 显示线以偏心误差 < 0.45 mm、插入深度 ≥ 5.4 mm 精准插入带中心舌片的母座，成功触发显示器信号激活。",
      "domain": "it",
      "status": "merged",
      "prNumber": 6,
      "prLabel": "PR #6",
      "featured": false,
      "src": "media/videos/m_22_usbc_dock_video_port.mp4",
      "poster": "media/posters/m_22_usbc_dock_video_port.jpg",
      "durationSec": 15.76,
      "sizeMB": 1.29,
      "resolution": "1280×720",
      "badges": [
        "USB-C 插拔",
        "亚毫米对准",
        "已合并"
      ],
      "tags": [
        "USB-C",
        "Type-C",
        "扩展坞",
        "绿联",
        "视频口",
        "IT接线",
        "usbc",
        "dock",
        "ugreen",
        "video",
        "#6"
      ],
      "code": "64"
    },
    {
      "id": "m_23_pack_powerbank",
      "moduleId": "office-xiaomi-backpack",
      "moduleName": "小米双肩包双臂拉开拉链与装包",
      "caseName": "pack-powerbank",
      "title": "双臂拉链开包并装入小米充电宝",
      "summary": "左臂稳按小米 10L 休闲双肩包柔性前袋防止整包滑移，右臂夹持拉链头上的乌萨奇（Usagi）挂件沿弧形轨道解锁 11 个拉链齿锁，随后左臂掀开柔性包盖、右臂精准装入小米自带线充电宝并撤离。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 5,
      "prLabel": "PR #5 · #17",
      "featured": false,
      "src": "media/videos/m_23_pack_powerbank.mp4",
      "poster": "media/posters/m_23_pack_powerbank.jpg",
      "durationSec": 40.32,
      "sizeMB": 4.18,
      "resolution": "1280×800",
      "badges": [
        "柔性包体",
        "乌萨奇拉链",
        "已合并"
      ],
      "tags": [
        "双肩包",
        "小米",
        "拉链",
        "乌萨奇",
        "挂件",
        "充电宝",
        "装包",
        "双臂",
        "backpack",
        "xiaomi",
        "usagi",
        "zipper",
        "powerbank",
        "#5",
        "#17",
        "背包"
      ],
      "code": "65"
    },
    {
      "id": "m_24_pack_stationery",
      "moduleId": "office-xiaomi-backpack",
      "moduleName": "小米双肩包双臂拉开拉链与装包",
      "caseName": "pack-stationery",
      "title": "双臂拉开拉链装入得力中性笔盒",
      "summary": "双臂协同抵持 170 g 柔性双肩包并牵引乌萨奇挂件沿 YKK #5 弧形拉链轨顺畅开包，左臂托起柔性顶盖充分敞开主仓，右臂拾起 12 支装得力 S01 中性笔盒稳妥放入包内后合盖撤离。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 5,
      "prLabel": "PR #5 · #17",
      "featured": false,
      "src": "media/videos/m_24_pack_stationery.mp4",
      "poster": "media/posters/m_24_pack_stationery.jpg",
      "durationSec": 47.08,
      "sizeMB": 5.01,
      "resolution": "1280×800",
      "badges": [
        "双臂开拉链",
        "乌萨奇挂件",
        "已合并"
      ],
      "tags": [
        "双肩包",
        "小米",
        "拉链",
        "乌萨奇",
        "文具",
        "中性笔",
        "得力",
        "装包",
        "backpack",
        "usagi",
        "stationery",
        "deli",
        "#5",
        "#17",
        "背包",
        "挂件"
      ],
      "code": "66"
    },
    {
      "id": "m_25_pack_thermos",
      "moduleId": "office-xiaomi-backpack",
      "moduleName": "小米双肩包双臂拉开拉链与装包",
      "caseName": "pack-thermos",
      "title": "双臂拉链开包并装入米家保温杯",
      "summary": "左臂稳固按压 600D 织物前袋克服 2.82 N 拉链阻力，右臂拉动乌萨奇挂件逐一释放 11 处齿锁并由左臂掀盖，随后右臂将 350 mL 米家保温杯竖直稳妥装入主仓。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 5,
      "prLabel": "PR #5 · #17",
      "featured": false,
      "src": "media/videos/m_25_pack_thermos.mp4",
      "poster": "media/posters/m_25_pack_thermos.jpg",
      "durationSec": 42.84,
      "sizeMB": 4.62,
      "resolution": "1280×800",
      "badges": [
        "11齿解锁",
        "双臂装包",
        "已合并"
      ],
      "tags": [
        "双肩包",
        "小米",
        "拉链",
        "乌萨奇",
        "保温杯",
        "米家",
        "装包",
        "backpack",
        "usagi",
        "thermos",
        "xiaomi",
        "#5",
        "#17",
        "背包",
        "挂件"
      ],
      "code": "67"
    },
    {
      "id": "m_26_deli_filing",
      "moduleId": "office-deli-filing",
      "moduleName": "档案夹识别归档与收纳盒验签上架",
      "caseName": "deli-filing",
      "title": "文件夹辨号归档与储物盒开盖验签上架",
      "summary": "单臂连续完成三段文档档案操作：从同色干扰项中辨识脊标 A17 文件夹直立插入 2 号槽；掀开绿色宜家 GLIS 储物盒盖至 105°–112° 完整显露盒内红签；并在长程任务中依次完成开盖识签、合盖至 2° 内与推入指定货架槽。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 4,
      "prLabel": "PR #4",
      "featured": false,
      "src": "media/videos/m_26_deli_filing.mp4",
      "poster": "media/posters/m_26_deli_filing.jpg",
      "durationSec": 51.29,
      "sizeMB": 1.91,
      "resolution": "1280×720",
      "badges": [
        "脊标归档",
        "开盖验签",
        "三合一回放"
      ],
      "tags": [
        "文件夹",
        "归档",
        "得力",
        "储物盒",
        "标签",
        "宜家",
        "上架",
        "filing",
        "binder",
        "glis",
        "shelf",
        "#4"
      ],
      "code": "68"
    },
    {
      "id": "m_27_rj45_c05",
      "moduleId": "office-rj45-switch",
      "moduleName": "交换机 RJ45 网线水晶头插拔与理线",
      "caseName": "rj45-c05",
      "title": "C05 网线水晶头精准插入 03 号口锁紧",
      "summary": "原厂单臂 Panda 夹持同轴热缩套管 Cat6 网线水晶头护套，精准对准 8 口千兆交换机 03 号口推入直至弹片卡扣锁紧并点亮绿灯，通过 0.75 N 轴向防拉脱检验。",
      "domain": "it",
      "status": "merged",
      "prNumber": 3,
      "prLabel": "PR #3 / #40 · 已合并",
      "featured": false,
      "src": "media/videos/m_27_rj45_c05.mp4",
      "poster": "media/posters/m_27_rj45_c05.jpg",
      "durationSec": 11.03,
      "sizeMB": 0.86,
      "resolution": "1280×800",
      "badges": [
        "RJ45 锁扣",
        "防拉脱检验",
        "已合并"
      ],
      "tags": [
        "交换机",
        "网线",
        "RJ45",
        "水晶头",
        "C05",
        "IT运维",
        "switch",
        "rj45",
        "ethernet",
        "cat6",
        "#3",
        "网口"
      ],
      "code": "69"
    },
    {
      "id": "m_28_rj45_c06",
      "moduleId": "office-rj45-switch",
      "moduleName": "交换机 RJ45 网线水晶头插拔与理线",
      "caseName": "rj45-c06",
      "title": "C06 按压弹片解锁 07 号口网线入盘",
      "summary": "原厂单臂 Panda 上下双指协同按压 07 号口水晶头解锁弹片至锁肩下方（零硬拉阻滞），平顺拔出网线水晶头并放入金属检修零件盘。",
      "domain": "it",
      "status": "merged",
      "prNumber": 3,
      "prLabel": "PR #3 / #40 · 已合并",
      "featured": false,
      "src": "media/videos/m_28_rj45_c06.mp4",
      "poster": "media/posters/m_28_rj45_c06.jpg",
      "durationSec": 8.97,
      "sizeMB": 0.83,
      "resolution": "1280×800",
      "badges": [
        "压舌解锁",
        "精准拔线",
        "已合并"
      ],
      "tags": [
        "交换机",
        "网线",
        "RJ45",
        "水晶头",
        "解锁拔线",
        "C06",
        "switch",
        "rj45",
        "release",
        "#3",
        "网口"
      ],
      "code": "70"
    },
    {
      "id": "m_29_rj45_c10",
      "moduleId": "office-rj45-switch",
      "moduleName": "交换机 RJ45 网线水晶头插拔与理线",
      "caseName": "rj45-c10",
      "title": "C10 网线依次卡入双弹力理线夹",
      "summary": "两端水晶头锁紧通电状态下，原厂单臂 Panda 按 1 → 2 顺序将 Cat6 柔性网线依次压入两枚桌面弹簧理线卡扣并通过 0.22 N 提拉保持测试。",
      "domain": "it",
      "status": "merged",
      "prNumber": 3,
      "prLabel": "PR #3 / #40 · 已合并",
      "featured": false,
      "src": "media/videos/m_29_rj45_c10.mp4",
      "poster": "media/posters/m_29_rj45_c10.jpg",
      "durationSec": 7.57,
      "sizeMB": 0.6,
      "resolution": "1280×800",
      "badges": [
        "柔性理线",
        "双夹扣紧",
        "已合并"
      ],
      "tags": [
        "交换机",
        "网线",
        "理线夹",
        "RJ45",
        "走线",
        "C10",
        "switch",
        "rj45",
        "routing",
        "clip",
        "#3",
        "网口"
      ],
      "code": "71"
    },
    {
      "id": "m_30_toolbox_open_retrieve",
      "moduleId": "office-xiaomi-toolbox",
      "moduleName": "米家工具箱双臂开扣取件与收纳锁闭",
      "caseName": "toolbox-open-retrieve",
      "title": "双臂扶箱扳扣掀盖取出电动螺丝刀",
      "summary": "左臂稳固抵持 2.46 kg 米家工具箱防滑移，右臂扳开过死点前锁扣并掀开箱盖至限位，在存在相似蓝色螺丝刀干扰的情况下精准取出黑色电动螺丝刀平放于绿色工作垫。",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 2,
      "prLabel": "PR #2",
      "featured": false,
      "src": "media/videos/m_30_toolbox_open_retrieve.mp4",
      "poster": "media/posters/m_30_toolbox_open_retrieve.jpg",
      "durationSec": 45.84,
      "sizeMB": 2.32,
      "resolution": "1280×720",
      "badges": [
        "双臂扶箱",
        "过死点卡扣",
        "已合并"
      ],
      "tags": [
        "工具箱",
        "米家",
        "小米",
        "卡扣",
        "电动螺丝刀",
        "双臂",
        "toolbox",
        "xiaomi",
        "mijia",
        "screwdriver",
        "#2"
      ],
      "code": "72"
    },
    {
      "id": "m_31_toolbox_stow_lock",
      "moduleId": "office-xiaomi-toolbox",
      "moduleName": "米家工具箱双臂开扣取件与收纳锁闭",
      "caseName": "toolbox-stow-lock",
      "title": "电动螺丝刀定向归槽并合盖锁紧卡扣",
      "summary": "机械臂拾取黑色电动螺丝刀按金属批头朝右的方向精准嵌回定制异形槽，随后双臂协同按接触方式平稳合拢箱盖，并将前锁扣拨过死点完全扣紧锁闭。",
      "domain": "dexterous",
      "status": "merged",
      "prNumber": 2,
      "prLabel": "PR #2",
      "featured": false,
      "src": "media/videos/m_31_toolbox_stow_lock.mp4",
      "poster": "media/posters/m_31_toolbox_stow_lock.jpg",
      "durationSec": 33.32,
      "sizeMB": 1.62,
      "resolution": "1280×720",
      "badges": [
        "定向嵌槽",
        "闭盖锁扣",
        "已合并"
      ],
      "tags": [
        "工具箱",
        "米家",
        "小米",
        "收纳",
        "锁扣",
        "电动螺丝刀",
        "toolbox",
        "stow",
        "lock",
        "#2"
      ],
      "code": "73"
    },
    {
      "id": "m_32_o02_keyboard_align_mat",
      "moduleId": "office-xiaomi-lamp-keychron",
      "moduleName": "米家台灯展开调光与机械键盘操作",
      "caseName": "o02-keyboard-align-mat",
      "title": "双指抬移机械键盘精准对齐桌垫中心",
      "summary": "机械臂双指平稳抬起 663 g Keychron K2 无线机械键盘，调整朝向使空格键对准座椅方向（偏角 ≤ 10°）并轻放于 600 × 350 mm 桌垫中心 22 mm 误差内，四角全落垫稳固静置。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 1,
      "prLabel": "PR #1",
      "featured": false,
      "src": "media/videos/m_32_o02_keyboard_align_mat.mp4",
      "poster": "media/posters/m_32_o02_keyboard_align_mat.jpg",
      "durationSec": 15.6,
      "sizeMB": 1.5,
      "resolution": "1280×768",
      "badges": [
        "键盘对齐",
        "偏角控制",
        "已合并"
      ],
      "tags": [
        "键盘",
        "机械键盘",
        "Keychron",
        "桌垫",
        "对齐",
        "keyboard",
        "keychron",
        "mat",
        "align",
        "#1"
      ],
      "code": "74"
    },
    {
      "id": "m_33_p02_lamp_unfold_detent2",
      "moduleId": "office-xiaomi-lamp-keychron",
      "moduleName": "米家台灯展开调光与机械键盘操作",
      "caseName": "p02-lamp-unfold-detent2",
      "title": "纯接触展开米家台灯并旋至二档亮度",
      "summary": "机械臂先以纯接触方式将折叠态米家 LED 台灯 1S 灯臂展开至 90° ± 10° 工作角度，再捏持底座调光旋钮精准转至第 2 档棘轮定位点亮并稳定维持照明。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 1,
      "prLabel": "PR #1",
      "featured": false,
      "src": "media/videos/m_33_p02_lamp_unfold_detent2.mp4",
      "poster": "media/posters/m_33_p02_lamp_unfold_detent2.jpg",
      "durationSec": 26.04,
      "sizeMB": 2.43,
      "resolution": "1280×768",
      "badges": [
        "展开灯臂",
        "旋钮调光",
        "已合并"
      ],
      "tags": [
        "台灯",
        "米家",
        "小米",
        "展开",
        "旋钮",
        "调光",
        "lamp",
        "xiaomi",
        "detent",
        "unfold",
        "#1"
      ],
      "code": "75"
    },
    {
      "id": "m_34_p03_keyboard_press_esc",
      "moduleId": "office-xiaomi-lamp-keychron",
      "moduleName": "米家台灯展开调光与机械键盘操作",
      "caseName": "p03-keyboard-press-esc",
      "title": "窄指端精准点按机械键盘 Esc 键",
      "summary": "采用窄指端施力对准 Keychron K2 机械键盘左上角红轴 Esc 键，按压超过 2 mm 触发行程后平稳松开回弹至 0.4 mm 以内，全程相邻 F1、反引号与数字 1 键零误触。",
      "domain": "workstation",
      "status": "merged",
      "prNumber": 1,
      "prLabel": "PR #1",
      "featured": false,
      "src": "media/videos/m_34_p03_keyboard_press_esc.mp4",
      "poster": "media/posters/m_34_p03_keyboard_press_esc.jpg",
      "durationSec": 6.12,
      "sizeMB": 0.35,
      "resolution": "1280×768",
      "badges": [
        "单键触发",
        "零误触邻键",
        "已合并"
      ],
      "tags": [
        "键盘",
        "机械键盘",
        "Keychron",
        "Esc键",
        "按键",
        "红轴",
        "keyboard",
        "keychron",
        "esc",
        "press",
        "#1"
      ],
      "code": "76"
    }
  ]
};
