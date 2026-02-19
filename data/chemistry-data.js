/**
 * 上海高中化学闪卡知识库
 * 数据结构：学期 → 教材 → 章节(含小节) → 知识点 → 卡片(≥3)
 *
 * 卡片类型 type:
 *   concept    - 概念理解
 *   equation   - 化学方程式
 *   calculation - 化学计算
 *   structure  - 结构分析
 *
 * 答案中可使用 HTML 标签：<sub> <sup> <br> <strong>
 * 使用 Unicode 化学符号：→ ↑ ↓ ⇌ △ 等
 */

var CHEMISTRY_DATA = {

  meta: {
    curriculum: "上海高中化学（沪科技版2020审定）",
    version: "1.0"
  },

  // ============ 学期定义 ============
  semesters: [
    { id: "g2-s1", name: "高二上学期", bookIds: ["bx1"] },
    { id: "g2-s2", name: "高二下学期", bookIds: ["bx2"] },
    { id: "g3-s1", name: "高三上学期", bookIds: ["xx1", "xx2"] },
    { id: "g3-s2", name: "高三下学期", bookIds: ["xx3"] }
  ],

  // ============ 教材定义 ============
  books: [
    { id: "bx1", name: "必修第一册", shortName: "必修1" },
    { id: "bx2", name: "必修第二册", shortName: "必修2" },
    { id: "xx1", name: "选择性必修第一册·化学反应原理", shortName: "选修1" },
    { id: "xx2", name: "选择性必修第二册·物质结构与性质", shortName: "选修2" },
    { id: "xx3", name: "选择性必修第三册·有机化学基础", shortName: "选修3" }
  ],

  // ============ 章节定义 ============
  chapters: [
    // ---- 必修第一册 ----
    {
      id: "bx1-ch1", bookId: "bx1",
      name: "第1章 化学研究的天地",
      sections: [
        { id: "bx1-1.1", name: "1.1 物质的分类" },
        { id: "bx1-1.2", name: "1.2 物质的量" },
        { id: "bx1-1.3", name: "1.3 化学中常用的实验方法" }
      ]
    },
    {
      id: "bx1-ch2", bookId: "bx1",
      name: "第2章 海洋中的卤素资源",
      sections: [
        { id: "bx1-2.1", name: "2.1 海水中的氯" },
        { id: "bx1-2.2", name: "2.2 氧化还原反应和离子反应" },
        { id: "bx1-2.3", name: "2.3 溴和碘的提取" }
      ]
    },
    {
      id: "bx1-ch3", bookId: "bx1",
      name: "第3章 硫、氮及其循环",
      sections: [
        { id: "bx1-3.1", name: "3.1 硫及其重要化合物" },
        { id: "bx1-3.2", name: "3.2 氮及其重要化合物" },
        { id: "bx1-3.3", name: "3.3 硫循环和氮循环" }
      ]
    },
    {
      id: "bx1-ch4", bookId: "bx1",
      name: "第4章 原子结构和化学键",
      sections: [
        { id: "bx1-4.1", name: "4.1 元素周期表和元素周期律" },
        { id: "bx1-4.2", name: "4.2 原子结构" },
        { id: "bx1-4.3", name: "4.3 核外电子排布" },
        { id: "bx1-4.4", name: "4.4 化学键" }
      ]
    },

    // ---- 必修第二册 ----
    {
      id: "bx2-ch5", bookId: "bx2",
      name: "第5章 金属及其化合物",
      sections: [
        { id: "bx2-5.1", name: "5.1 金属的性质" },
        { id: "bx2-5.2", name: "5.2 重要的金属化合物" },
        { id: "bx2-5.3", name: "5.3 化学变化中的能量变化" }
      ]
    },
    {
      id: "bx2-ch6", bookId: "bx2",
      name: "第6章 化学反应速率和化学平衡",
      sections: [
        { id: "bx2-6.1", name: "6.1 化学反应速率" },
        { id: "bx2-6.2", name: "6.2 化学平衡" },
        { id: "bx2-6.3", name: "6.3 化工生产中的重要问题" }
      ]
    },
    {
      id: "bx2-ch7", bookId: "bx2",
      name: "第7章 常见的有机化合物",
      sections: [
        { id: "bx2-7.1", name: "7.1 饱和烃" },
        { id: "bx2-7.2", name: "7.2 不饱和烃" },
        { id: "bx2-7.3", name: "7.3 醇和有机酸" },
        { id: "bx2-7.4", name: "7.4 糖类、脂肪和蛋白质" }
      ]
    },

    // ---- 选择性必修第一册 ----
    {
      id: "xx1-ch1", bookId: "xx1",
      name: "第1章 化学反应的热效应",
      sections: [
        { id: "xx1-1.1", name: "1.1 化学反应与能量变化" },
        { id: "xx1-1.2", name: "1.2 反应热的计算" }
      ]
    },
    {
      id: "xx1-ch2", bookId: "xx1",
      name: "第2章 化学反应的方向、限度和速率",
      sections: [
        { id: "xx1-2.1", name: "2.1 化学反应的方向" },
        { id: "xx1-2.2", name: "2.2 化学反应的限度" },
        { id: "xx1-2.3", name: "2.3 化学反应速率" }
      ]
    },
    {
      id: "xx1-ch3", bookId: "xx1",
      name: "第3章 水溶液中的离子反应与平衡",
      sections: [
        { id: "xx1-3.1", name: "3.1 弱电解质的电离平衡" },
        { id: "xx1-3.2", name: "3.2 水的电离和溶液的pH" },
        { id: "xx1-3.3", name: "3.3 盐类的水解" },
        { id: "xx1-3.4", name: "3.4 沉淀溶解平衡" }
      ]
    },
    {
      id: "xx1-ch4", bookId: "xx1",
      name: "第4章 氧化还原反应和电化学",
      sections: [
        { id: "xx1-4.1", name: "4.1 原电池" },
        { id: "xx1-4.2", name: "4.2 电解池" },
        { id: "xx1-4.3", name: "4.3 金属的腐蚀与防护" }
      ]
    },

    // ---- 选择性必修第二册 ----
    {
      id: "xx2-ch1", bookId: "xx2",
      name: "第1章 原子结构与性质",
      sections: [
        { id: "xx2-1.1", name: "1.1 原子结构模型" },
        { id: "xx2-1.2", name: "1.2 原子核外电子的运动" },
        { id: "xx2-1.3", name: "1.3 原子核外电子排布" }
      ]
    },
    {
      id: "xx2-ch2", bookId: "xx2",
      name: "第2章 分子结构与性质",
      sections: [
        { id: "xx2-2.1", name: "2.1 共价键" },
        { id: "xx2-2.2", name: "2.2 分子的空间结构" },
        { id: "xx2-2.3", name: "2.3 分子间作用力" }
      ]
    },
    {
      id: "xx2-ch3", bookId: "xx2",
      name: "第3章 晶体结构与性质",
      sections: [
        { id: "xx2-3.1", name: "3.1 晶体与非晶体" },
        { id: "xx2-3.2", name: "3.2 几种典型的晶体" }
      ]
    },

    // ---- 选择性必修第三册 ----
    {
      id: "xx3-ch1", bookId: "xx3",
      name: "第1章 认识有机化学",
      sections: [
        { id: "xx3-1.1", name: "1.1 有机化合物的分类" },
        { id: "xx3-1.2", name: "1.2 有机化合物的结构特点" },
        { id: "xx3-1.3", name: "1.3 有机化合物的命名" }
      ]
    },
    {
      id: "xx3-ch2", bookId: "xx3",
      name: "第2章 烃",
      sections: [
        { id: "xx3-2.1", name: "2.1 烷烃" },
        { id: "xx3-2.2", name: "2.2 烯烃和炔烃" },
        { id: "xx3-2.3", name: "2.3 芳香烃" }
      ]
    },
    {
      id: "xx3-ch3", bookId: "xx3",
      name: "第3章 烃的含氧衍生物",
      sections: [
        { id: "xx3-3.1", name: "3.1 醇和酚" },
        { id: "xx3-3.2", name: "3.2 醛和酮" },
        { id: "xx3-3.3", name: "3.3 羧酸和酯" }
      ]
    },
    {
      id: "xx3-ch4", bookId: "xx3",
      name: "第4章 生物大分子与合成高分子",
      sections: [
        { id: "xx3-4.1", name: "4.1 糖类" },
        { id: "xx3-4.2", name: "4.2 蛋白质和核酸" },
        { id: "xx3-4.3", name: "4.3 合成高分子" }
      ]
    },
    {
      id: "xx3-ch5", bookId: "xx3",
      name: "第5章 有机合成与有机化合物的研究",
      sections: [
        { id: "xx3-5.1", name: "5.1 有机合成" },
        { id: "xx3-5.2", name: "5.2 有机化合物的研究方法" }
      ]
    }
  ],

  // ============ 知识点定义 ============
  knowledgePoints: [
    // ---- 1.1 物质的分类 ----
    { id: "kp-1.1.01", sectionId: "bx1-1.1", name: "混合物与纯净物", difficulty: 1, tags: ["概念"] },
    { id: "kp-1.1.02", sectionId: "bx1-1.1", name: "酸碱盐氧化物分类", difficulty: 2, tags: ["概念", "分类"] },
    { id: "kp-1.1.03", sectionId: "bx1-1.1", name: "胶体及其性质", difficulty: 2, tags: ["概念", "实验"] },

    // ---- 1.2 物质的量 ----
    { id: "kp-1.2.01", sectionId: "bx1-1.2", name: "物质的量与摩尔", difficulty: 2, tags: ["概念", "计算"] },
    { id: "kp-1.2.02", sectionId: "bx1-1.2", name: "阿伏加德罗常数", difficulty: 3, tags: ["概念", "计算", "易错"] },
    { id: "kp-1.2.03", sectionId: "bx1-1.2", name: "摩尔质量", difficulty: 2, tags: ["概念", "计算"] },
    { id: "kp-1.2.04", sectionId: "bx1-1.2", name: "气体摩尔体积", difficulty: 3, tags: ["概念", "计算"] },
    { id: "kp-1.2.05", sectionId: "bx1-1.2", name: "物质的量浓度", difficulty: 3, tags: ["概念", "计算"] },

    // ---- 1.3 实验方法 ----
    { id: "kp-1.3.01", sectionId: "bx1-1.3", name: "蒸馏与蒸发", difficulty: 2, tags: ["实验"] },
    { id: "kp-1.3.02", sectionId: "bx1-1.3", name: "过滤与结晶", difficulty: 1, tags: ["实验"] },
    { id: "kp-1.3.03", sectionId: "bx1-1.3", name: "萃取与分液", difficulty: 2, tags: ["实验"] },
    { id: "kp-1.3.04", sectionId: "bx1-1.3", name: "配制一定物质的量浓度的溶液", difficulty: 3, tags: ["实验", "计算"] },

    // ---- 2.1 海水中的氯 ----
    { id: "kp-2.1.01", sectionId: "bx1-2.1", name: "氯气的性质", difficulty: 2, tags: ["概念", "方程式"] },
    { id: "kp-2.1.02", sectionId: "bx1-2.1", name: "氯水的成分与性质", difficulty: 3, tags: ["概念", "易错"] },
    { id: "kp-2.1.03", sectionId: "bx1-2.1", name: "次氯酸与漂白", difficulty: 2, tags: ["概念", "方程式"] },

    // ---- 2.2 氧化还原反应和离子反应 ----
    { id: "kp-2.2.01", sectionId: "bx1-2.2", name: "氧化还原反应基本概念", difficulty: 2, tags: ["概念"] },
    { id: "kp-2.2.02", sectionId: "bx1-2.2", name: "氧化剂与还原剂", difficulty: 2, tags: ["概念"] },
    { id: "kp-2.2.03", sectionId: "bx1-2.2", name: "离子反应与离子方程式", difficulty: 3, tags: ["概念", "方程式"] }
  ],

  // ============ 闪卡定义 ============
  cards: [
    // ======== kp-1.1.01 混合物与纯净物 ========
    {
      id: "c-1.1.01-a", knowledgePointId: "kp-1.1.01", type: "concept",
      front: {
        question: "什么是纯净物？什么是混合物？判断依据是什么？",
        hint: "从物质的组成角度思考"
      },
      back: {
        answer: "纯净物：由同种物质组成的物质，有固定的组成和性质。\n混合物：由两种或两种以上物质混合而成，没有固定的组成和性质。\n判断依据：是否由同种物质组成（不是看状态或外观）。",
        memoryTip: "口诀：\"一种纯，多种混\"。注意：冰水混合物是纯净物（都是H₂O），盐酸是混合物（HCl水溶液）。",
        keyFormula: null
      }
    },
    {
      id: "c-1.1.01-b", knowledgePointId: "kp-1.1.01", type: "concept",
      front: {
        question: "下列哪些是纯净物？\n①冰水混合物 ②矿泉水 ③液氧 ④空气 ⑤五水硫酸铜",
        hint: "纯净物由同种物质组成"
      },
      back: {
        answer: "纯净物：①冰水混合物（都是H₂O）、③液氧（都是O₂）、⑤五水硫酸铜（CuSO₄·5H₂O 是一种化合物）\n混合物：②矿泉水（含多种矿物质）、④空气（含N₂、O₂等多种气体）",
        memoryTip: "易错点：冰水混合物虽然\"混合\"但只含H₂O一种物质→纯净物；结晶水合物（如CuSO₄·5H₂O）是一种化合物→纯净物。",
        keyFormula: null
      }
    },
    {
      id: "c-1.1.01-c", knowledgePointId: "kp-1.1.01", type: "concept",
      front: {
        question: "纯净物分为哪两大类？请各举两个例子。",
        hint: "从元素种类角度进一步分类"
      },
      back: {
        answer: "纯净物分为：\n1. 单质——由同种元素组成。如 O₂（氧气）、Fe（铁）\n2. 化合物——由不同种元素组成。如 H₂O（水）、NaCl（氯化钠）",
        memoryTip: "单质=\"单种元素\"，化合物=\"化合了多种元素\"。注意：同素异形体（O₂和O₃）虽然都是氧元素，但混在一起是混合物。",
        keyFormula: null
      }
    },

    // ======== kp-1.1.02 酸碱盐氧化物分类 ========
    {
      id: "c-1.1.02-a", knowledgePointId: "kp-1.1.02", type: "concept",
      front: {
        question: "什么是氧化物？氧化物如何分类？",
        hint: "氧化物是一类特殊的化合物"
      },
      back: {
        answer: "氧化物：由两种元素组成，其中一种是氧元素的化合物。\n分类：\n1. 酸性氧化物——与碱反应生成盐和水（如CO₂、SO₃）\n2. 碱性氧化物——与酸反应生成盐和水（如CaO、Na₂O）\n3. 两性氧化物——既能与酸也能与碱反应（如Al₂O₃）\n4. 不成盐氧化物——不与酸碱反应生成盐（如CO、NO）",
        memoryTip: "记住典型代表：酸性→CO₂、SO₂、SO₃；碱性→Na₂O、CaO、Fe₂O₃；两性→Al₂O₃；不成盐→CO、NO",
        keyFormula: null
      }
    },
    {
      id: "c-1.1.02-b", knowledgePointId: "kp-1.1.02", type: "concept",
      front: {
        question: "如何区分酸、碱、盐？请写出各自的定义。",
        hint: "从电离角度思考"
      },
      back: {
        answer: "酸：电离时产生的阳离子全部是H⁺的化合物（如HCl、H₂SO₄）\n碱：电离时产生的阴离子全部是OH⁻的化合物（如NaOH、Ca(OH)₂）\n盐：由金属阳离子（或NH₄⁺）和酸根阴离子组成的化合物（如NaCl、Na₂CO₃）",
        memoryTip: "酸→出H⁺，碱→出OH⁻，盐→金属+酸根。注意：NaHSO₄电离出H⁺但它是盐（含Na⁺）。",
        keyFormula: null
      }
    },
    {
      id: "c-1.1.02-c", knowledgePointId: "kp-1.1.02", type: "concept",
      front: {
        question: "Na₂O、Na₂O₂都是钠的氧化物，但性质差别很大，为什么？",
        hint: "思考它们与水反应的产物有什么不同"
      },
      back: {
        answer: "Na₂O 是碱性氧化物（典型）：Na₂O + H₂O → 2NaOH\nNa₂O₂ 是过氧化物，不是碱性氧化物：2Na₂O₂ + 2H₂O → 4NaOH + O₂↑\n差别原因：Na₂O₂含有过氧根O₂²⁻，具有强氧化性，反应时氧元素发生歧化（既升高又降低）。",
        memoryTip: "Na₂O₂与水反应会放出O₂，这是碱性氧化物做不到的。判断碱性氧化物的标准：与水反应只生成碱。",
        keyFormula: "2Na₂O₂ + 2H₂O → 4NaOH + O₂↑"
      }
    },

    // ======== kp-1.1.03 胶体及其性质 ========
    {
      id: "c-1.1.03-a", knowledgePointId: "kp-1.1.03", type: "concept",
      front: {
        question: "什么是胶体？胶体与溶液、浊液的本质区别是什么？",
        hint: "从分散质粒子大小来区分"
      },
      back: {
        answer: "胶体：分散质粒子直径在 1~100 nm 之间的分散系。\n本质区别是分散质粒子的大小：\n• 溶液：< 1 nm（如NaCl溶液）\n• 胶体：1~100 nm（如Fe(OH)₃胶体）\n• 浊液：> 100 nm（如泥水）",
        memoryTip: "1→100→大：溶液→胶体→浊液。胶体是\"中间态\"。单位是纳米(nm)。",
        keyFormula: "溶液 < 1nm < 胶体 < 100nm < 浊液"
      }
    },
    {
      id: "c-1.1.03-b", knowledgePointId: "kp-1.1.03", type: "concept",
      front: {
        question: "什么是丁达尔效应？它能用来区分什么？",
        hint: "用一束光照射液体观察"
      },
      back: {
        answer: "丁达尔效应：当一束光通过胶体时，可以看到一条光亮的通路（光路）。\n原因：胶体粒子大小与可见光波长接近，能散射光线。\n用途：区分胶体和溶液（溶液没有丁达尔效应）。",
        memoryTip: "日常中的例子：清晨树林中的光柱（空气中的胶体粒子散射阳光）。记住：溶液无此效应，浊液不透明也看不到。只有胶体独有！",
        keyFormula: null
      }
    },
    {
      id: "c-1.1.03-c", knowledgePointId: "kp-1.1.03", type: "concept",
      front: {
        question: "如何在实验室制备Fe(OH)₃胶体？",
        hint: "需要用到FeCl₃和沸水"
      },
      back: {
        answer: "方法：向沸水中逐滴加入饱和FeCl₃溶液，继续煮沸至液体变为红褐色，即得Fe(OH)₃胶体。\n方程式：FeCl₃ + 3H₂O →(△) Fe(OH)₃(胶体) + 3HCl\n注意：不能用自来水（含电解质会使胶体聚沉），要用蒸馏水。",
        memoryTip: "关键操作：①用蒸馏水 ②先煮沸 ③逐滴加入 ④出现红褐色即停。不能加入NaOH（否则直接生成沉淀而非胶体）。",
        keyFormula: "FeCl₃ + 3H₂O →(△) Fe(OH)₃(胶体) + 3HCl"
      }
    },

    // ======== kp-1.2.01 物质的量与摩尔 ========
    {
      id: "c-1.2.01-a", knowledgePointId: "kp-1.2.01", type: "concept",
      front: {
        question: "什么是物质的量？它的单位是什么？使用时需要注意什么？",
        hint: "这是一个将宏观与微观联系起来的物理量"
      },
      back: {
        answer: "物质的量(n)是表示含有一定数目粒子的集合体的物理量，单位是摩尔(mol)。\n注意：使用时必须指明粒子的种类，如\"1 mol H₂O\"、\"1 mol Na⁺\"。不能说\"1 mol 氧\"（不知道是O₂还是O）。",
        memoryTip: "物质的量是\"桥梁\"——连接宏观质量与微观粒子数。\"摩尔\"就像\"打\"(dozen)——1打=12个，1mol=6.022×10²³个。记住必须说清粒子种类！",
        keyFormula: "n = N / N<sub>A</sub>"
      }
    },
    {
      id: "c-1.2.01-b", knowledgePointId: "kp-1.2.01", type: "calculation",
      front: {
        question: "0.5 mol H₂O 中含有多少个水分子？多少个氢原子？多少个电子？",
        hint: "注意区分分子数、原子数和电子数"
      },
      back: {
        answer: "水分子数 = 0.5 × 6.022×10²³ = 3.011×10²³ 个\n氢原子数 = 0.5 × 2 × 6.022×10²³ = 6.022×10²³ 个\n（H₂O中有2个H原子）\n电子数 = 0.5 × 10 × 6.022×10²³ = 3.011×10²⁴ 个\n（H₂O中共有10个电子：O有8个，2个H各1个）",
        memoryTip: "求原子数/电子数 = 物质的量 × 每个分子中对应粒子个数 × N<sub>A</sub>。先看清分子式中的下标和各原子的电子数。",
        keyFormula: "N = n × N<sub>A</sub>"
      }
    },
    {
      id: "c-1.2.01-c", knowledgePointId: "kp-1.2.01", type: "concept",
      front: {
        question: "\"1 mol 氧\"这种说法对吗？为什么？",
        hint: "思考物质的量使用时的基本规则"
      },
      back: {
        answer: "不对。使用摩尔时必须指明粒子种类：\n• 1 mol O₂ → 氧气分子\n• 1 mol O → 氧原子\n• 1 mol O²⁻ → 氧离子\n不同粒子对应完全不同的含义，不能笼统地说\"1 mol氧\"。",
        memoryTip: "就像不能说\"一打水果\"，要说\"一打苹果\"。摩尔必须配合具体粒子（分子、原子、离子、电子等）使用。",
        keyFormula: null
      }
    },

    // ======== kp-1.2.02 阿伏加德罗常数 ========
    {
      id: "c-1.2.02-a", knowledgePointId: "kp-1.2.02", type: "concept",
      front: {
        question: "阿伏加德罗常数的定义是什么？其数值约为多少？",
        hint: "它与12g ¹²C有关"
      },
      back: {
        answer: "定义：0.012 kg ¹²C中所含的碳原子数，即1 mol任何粒子所含的粒子数。\n数值：N<sub>A</sub> ≈ 6.022 × 10²³ mol⁻¹\n注意：N<sub>A</sub>是一个有单位的常数（mol⁻¹），不是一个纯数字。",
        memoryTip: "N<sub>A</sub>的\"标准\"来自12g碳-12。实际上它是一个精确定义的常数。高考中常用约数6.02×10²³。",
        keyFormula: "N<sub>A</sub> ≈ 6.022 × 10²³ mol⁻¹"
      }
    },
    {
      id: "c-1.2.02-b", knowledgePointId: "kp-1.2.02", type: "calculation",
      front: {
        question: "标准状况下，22.4 L CO₂含有多少个分子？多少个原子？多少摩尔共价键？",
        hint: "标况下气体摩尔体积为22.4 L/mol，CO₂的结构是O=C=O"
      },
      back: {
        answer: "n(CO₂) = 22.4/22.4 = 1 mol\n分子数 = 1 × N<sub>A</sub> = 6.022×10²³ 个\n原子数 = 1 × 3 × N<sub>A</sub> = 3 × 6.022×10²³ 个（每个CO₂含3个原子）\n共价键：O=C=O 中有2个C=O双键（4个共价键），所以共4N<sub>A</sub>个共价键 = 4 mol",
        memoryTip: "CO₂是直线形分子(O=C=O)，含2个碳氧双键。每个双键算2个共价键，所以每个CO₂分子有4个共价键。",
        keyFormula: "n = V / V<sub>m</sub> (标况下V<sub>m</sub>=22.4 L/mol)"
      }
    },
    {
      id: "c-1.2.02-c", knowledgePointId: "kp-1.2.02", type: "concept",
      front: {
        question: "判断对错：1 mol H₂O中含有的电子数是 8N<sub>A</sub>",
        hint: "数一数H和O各有多少电子"
      },
      back: {
        answer: "错误！1 mol H₂O的电子数是 10N<sub>A</sub>。\n计算：O有8个电子 + 2个H各有1个电子 = 10个电子/分子\n所以1 mol H₂O含10N<sub>A</sub>个电子。",
        memoryTip: "数电子方法：查原子序数。H=1, O=8, 所以H₂O电子总数=1×2+8=10。这是阿伏加德罗常数题目中的经典陷阱！",
        keyFormula: "电子总数 = 各原子电子数之和 × N<sub>A</sub>"
      }
    },

    // ======== kp-1.2.03 摩尔质量 ========
    {
      id: "c-1.2.03-a", knowledgePointId: "kp-1.2.03", type: "concept",
      front: {
        question: "什么是摩尔质量？它与相对分子质量有什么关系？",
        hint: "注意单位的区别"
      },
      back: {
        answer: "摩尔质量(M)：单位物质的量的物质所具有的质量，单位是 g/mol。\n关系：摩尔质量在数值上等于相对分子质量（或相对原子质量），但摩尔质量有单位(g/mol)，相对分子质量无单位。\n例：H₂O 相对分子质量=18，摩尔质量=18 g/mol",
        memoryTip: "\"数值相同，单位不同\"。相对分子质量是一个比值（无单位），摩尔质量有单位g/mol。考试中不要混淆！",
        keyFormula: "n = m / M"
      }
    },
    {
      id: "c-1.2.03-b", knowledgePointId: "kp-1.2.03", type: "calculation",
      front: {
        question: "9.8 g H₂SO₄ 的物质的量是多少？含有多少个氧原子？",
        hint: "H₂SO₄的摩尔质量为98 g/mol，含有4个氧原子"
      },
      back: {
        answer: "n(H₂SO₄) = m/M = 9.8/98 = 0.1 mol\n氧原子数 = 0.1 × 4 × N<sub>A</sub> = 0.4N<sub>A</sub> 个\n（每个H₂SO₄分子含4个O原子）",
        memoryTip: "解题三步走：①求摩尔质量M ②求物质的量n=m/M ③按分子式中原子个数求目标粒子数",
        keyFormula: "n = m / M = 9.8 / 98 = 0.1 mol"
      }
    },
    {
      id: "c-1.2.03-c", knowledgePointId: "kp-1.2.03", type: "calculation",
      front: {
        question: "等质量的 H₂O 和 H₂O₂，谁含有的氧原子数更多？",
        hint: "设质量都是m g，分别求氧原子的物质的量"
      },
      back: {
        answer: "设质量都为 m g\nH₂O (M=18): n(O) = m/18 × 1 = m/18 mol\nH₂O₂ (M=34): n(O) = m/34 × 2 = m/17 mol\n因为 m/17 > m/18\n所以等质量时 H₂O₂ 含有更多的氧原子。",
        memoryTip: "比较技巧：算出\"每克物质中某原子的物质的量\"。H₂O每克含氧1/18 mol，H₂O₂每克含氧2/34=1/17 mol。1/17 > 1/18，所以H₂O₂多。",
        keyFormula: "每克物质含某原子 = 原子个数 / 摩尔质量"
      }
    },

    // ======== kp-1.2.04 气体摩尔体积 ========
    {
      id: "c-1.2.04-a", knowledgePointId: "kp-1.2.04", type: "concept",
      front: {
        question: "什么是气体摩尔体积？使用时有什么重要条件？",
        hint: "注意适用条件和标准状况的定义"
      },
      back: {
        answer: "气体摩尔体积(V<sub>m</sub>)：在一定温度和压强下，1 mol气体所占的体积。\n标准状况（STP：0℃, 101.325 kPa）下：V<sub>m</sub> = 22.4 L/mol\n重要条件：①必须是气态物质 ②必须注意温度和压强",
        memoryTip: "最常见的陷阱：标况下H₂O不是气体（水在0℃是液体）！所以不能用22.4 L/mol来算标况下的水的体积。",
        keyFormula: "n = V / V<sub>m</sub> （标况下V<sub>m</sub> = 22.4 L/mol）"
      }
    },
    {
      id: "c-1.2.04-b", knowledgePointId: "kp-1.2.04", type: "calculation",
      front: {
        question: "标准状况下，4.48 L 某气体的质量为 5.5 g，求该气体的摩尔质量。",
        hint: "先求物质的量，再用 M = m/n"
      },
      back: {
        answer: "n = V/V<sub>m</sub> = 4.48/22.4 = 0.2 mol\nM = m/n = 5.5/0.2 = 27.5 g/mol",
        memoryTip: "已知体积求摩尔质量的套路：V → n → M。即 n=V/Vm，M=m/n。如果M=27.5不是整数，可能混合气体。",
        keyFormula: "M = m / n = m × V<sub>m</sub> / V"
      }
    },
    {
      id: "c-1.2.04-c", knowledgePointId: "kp-1.2.04", type: "concept",
      front: {
        question: "判断对错：标准状况下，22.4 L H₂O 的物质的量为 1 mol",
        hint: "标准状况是 0℃, 101.325 kPa"
      },
      back: {
        answer: "错误！标准状况(0℃)下水是液态，不能使用22.4 L/mol。\n22.4 L/mol只适用于气态物质。\n实际上 0℃ 时 22.4 L 水约为 22400 mL ÷ 18 g/mol × 1 g/mL ≈ 1244 mol",
        memoryTip: "经典陷阱！看到22.4L就想用V<sub>m</sub>之前，先问自己：\"这个物质在标况下是气体吗？\"水(100℃沸)、SO₃(45℃沸)、乙醇(78℃沸)标况下都不是气体！",
        keyFormula: null
      }
    },

    // ======== kp-1.2.05 物质的量浓度 ========
    {
      id: "c-1.2.05-a", knowledgePointId: "kp-1.2.05", type: "concept",
      front: {
        question: "什么是物质的量浓度？它与质量分数有什么区别？",
        hint: "一个用mol/L，一个用百分比"
      },
      back: {
        answer: "物质的量浓度(c)：单位体积溶液中所含溶质的物质的量，单位 mol/L。\nc = n/V（V为溶液体积，不是溶剂体积！）\n区别：质量分数 ω = 溶质质量/溶液质量 × 100%（无单位）\n物质的量浓度单位是mol/L，涉及体积和物质的量。",
        memoryTip: "关键：V是溶液总体积，不是水的体积。1 L 1 mol/L NaCl溶液 ≠ 58.5g NaCl + 1L 水！",
        keyFormula: "c = n / V (mol/L)"
      }
    },
    {
      id: "c-1.2.05-b", knowledgePointId: "kp-1.2.05", type: "calculation",
      front: {
        question: "将11.7 g NaCl溶于水配成500 mL溶液，求物质的量浓度。",
        hint: "NaCl的摩尔质量为58.5 g/mol"
      },
      back: {
        answer: "n(NaCl) = 11.7/58.5 = 0.2 mol\nc = n/V = 0.2/0.5 = 0.4 mol/L",
        memoryTip: "注意单位换算：500 mL = 0.5 L。计算公式 c = n/V，V的单位必须是L。",
        keyFormula: "c = n / V = 0.2 / 0.5 = 0.4 mol/L"
      }
    },
    {
      id: "c-1.2.05-c", knowledgePointId: "kp-1.2.05", type: "calculation",
      front: {
        question: "将 200 mL 0.5 mol/L NaCl 溶液稀释至 1 L，求稀释后的浓度。",
        hint: "稀释前后溶质的物质的量不变"
      },
      back: {
        answer: "稀释定律：c₁V₁ = c₂V₂\n0.5 × 0.2 = c₂ × 1\nc₂ = 0.1 mol/L",
        memoryTip: "稀释核心：溶质不变，只是加水增大体积。c₁V₁ = c₂V₂ 是最常用的稀释公式，适用于所有溶液稀释。",
        keyFormula: "c₁V₁ = c₂V₂"
      }
    },

    // ======== kp-2.1.01 氯气的性质 ========
    {
      id: "c-2.1.01-a", knowledgePointId: "kp-2.1.01", type: "concept",
      front: {
        question: "氯气(Cl₂)的物理性质有哪些？",
        hint: "从颜色、气味、密度、溶解性等角度描述"
      },
      back: {
        answer: "• 颜色：黄绿色气体\n• 气味：有刺激性气味\n• 密度：比空气大（M=71, 空气约29）\n• 溶解性：能溶于水（1:2体积比），易溶于有机溶剂\n• 毒性：有毒，吸入过多会导致中毒",
        memoryTip: "黄绿色+刺激性气味→氯气的标志性特征。密度大于空气→可以用向上排空气法收集。",
        keyFormula: null
      }
    },
    {
      id: "c-2.1.01-b", knowledgePointId: "kp-2.1.01", type: "equation",
      front: {
        question: "写出氯气与金属钠反应的化学方程式，并指出氧化剂和还原剂。",
        hint: "钠在氯气中燃烧生成白色固体"
      },
      back: {
        answer: "2Na + Cl₂ →(点燃) 2NaCl\n氧化剂：Cl₂（Cl从0价→-1价，得到电子）\n还原剂：Na（Na从0价→+1价，失去电子）",
        memoryTip: "氧化剂得电子被还原，还原剂失电子被氧化。口诀：\"升失氧（化价升高，失去电子，被氧化），降得还（化价降低，得到电子，被还原）\"",
        keyFormula: "2Na + Cl₂ →(点燃) 2NaCl"
      }
    },
    {
      id: "c-2.1.01-c", knowledgePointId: "kp-2.1.01", type: "equation",
      front: {
        question: "写出氯气与NaOH溶液反应的化学方程式（尾气处理）。",
        hint: "这是实验室处理多余氯气的方法"
      },
      back: {
        answer: "Cl₂ + 2NaOH → NaCl + NaClO + H₂O\n这是歧化反应：Cl₂中的氯元素(0价)同时升高(+1价，NaClO)和降低(-1价，NaCl)。",
        memoryTip: "氯气尾气处理用NaOH溶液！不能排到空气中（有毒）。Cl₂+碱→一氯一次氯（NaCl + NaClO），产物规律要记牢。",
        keyFormula: "Cl₂ + 2NaOH → NaCl + NaClO + H₂O"
      }
    },

    // ======== kp-2.2.01 氧化还原反应基本概念 ========
    {
      id: "c-2.2.01-a", knowledgePointId: "kp-2.2.01", type: "concept",
      front: {
        question: "什么是氧化还原反应？判断依据是什么？",
        hint: "不是只看有没有氧元素参与"
      },
      back: {
        answer: "氧化还原反应：有元素化合价发生变化的化学反应。\n判断依据：反应前后是否有元素化合价升降变化（而非看是否有氧参与）。\n例：2Na + Cl₂ → 2NaCl（无氧参与，但Na和Cl化合价变化→是氧化还原反应）",
        memoryTip: "本质：电子转移（得失或偏移）。特征：化合价变化。有化合价变化→一定是氧化还原反应。",
        keyFormula: null
      }
    },
    {
      id: "c-2.2.01-b", knowledgePointId: "kp-2.2.01", type: "concept",
      front: {
        question: "四种基本反应类型（化合、分解、置换、复分解）中，哪些一定是氧化还原反应？哪些一定不是？",
        hint: "看反应中是否涉及单质"
      },
      back: {
        answer: "• 置换反应——一定是氧化还原反应（有单质参与，必有化合价变化）\n• 复分解反应——一定不是氧化还原反应（离子交换，化合价不变）\n• 化合反应和分解反应——不一定（需要具体分析）",
        memoryTip: "\"置换必氧还，复分解必不氧还\"。化合和分解看具体情况：有单质参与的化合/分解→是，全是化合物的→不一定。",
        keyFormula: null
      }
    },
    {
      id: "c-2.2.01-c", knowledgePointId: "kp-2.2.01", type: "concept",
      front: {
        question: "解释\"氧化\"和\"还原\"的含义，以及它们与电子转移的关系。",
        hint: "升失氧，降得还"
      },
      back: {
        answer: "氧化：元素化合价升高的过程（失去电子）\n还原：元素化合价降低的过程（得到电子）\n氧化和还原同时发生，不可分割。\n发生氧化反应的物质是还原剂（提供电子）\n发生还原反应的物质是氧化剂（接受电子）",
        memoryTip: "经典口诀：\"升失氧化还原剂，降得还原氧化剂\"\n分解：升高→失电子→被氧化→该物质是还原剂\n降低→得电子→被还原→该物质是氧化剂",
        keyFormula: null
      }
    }
  ]
};
