export const domains=[["基础","计算的数学基础"],["范式","计算模型与范式"],["物理","计算与物理"],["复杂性","计算与复杂系统"],["生命","计算与生命"],["智能","计算与智能"],["意识","计算与意识"],["宇宙","计算与宇宙"]];
export const concepts=[
  {
    "id": "turing",
    "domain": 0,
    "name": "图灵机",
    "en": "Turing machine",
    "kind": "形式模型",
    "definition": "有限控制器根据状态和纸带符号执行读写、移动和状态转换。",
    "model": "δ(q,a)=(q′,b,d)",
    "example": "一元数加一：向右扫描 1，遇空白写入 1 并停机。",
    "limit": "无限纸带是数学理想化；有限模拟不能判定任意机器是否停机。",
    "related": [
      "universal",
      "halting",
      "lambda"
    ],
    "reference": "Turing, On Computable Numbers (1936)",
    "question": "在何种条件下，图灵机的解释或模型不再适用？"
  },
  {
    "id": "universal",
    "domain": 0,
    "name": "通用计算",
    "en": "Universal computation",
    "kind": "数学结果",
    "definition": "一台固定机器可根据编码模拟其他图灵机。",
    "model": "U(⟨M⟩,x) ≃ M(x)（允许不终止）",
    "example": "解释器把程序作为输入数据。",
    "limit": "普适性不保证高效率或物理可实现的无限资源。",
    "related": [
      "turing",
      "lambda",
      "ca"
    ],
    "reference": "Turing (1936)",
    "question": "在何种条件下，通用计算的解释或模型不再适用？"
  },
  {
    "id": "halting",
    "domain": 0,
    "name": "停机问题",
    "en": "Halting problem",
    "kind": "数学定理",
    "definition": "不存在判定所有图灵机及其输入是否终止的总算法。",
    "model": "假设 H(P,x) 判定停机，构造 D(P)：H(P,P) 为真则循环，否则停机。D(D) 导致矛盾。",
    "example": "某个具体程序仍可能通过证明判定停机。",
    "limit": "不可判定不等于每个实例都无法解决。",
    "related": [
      "turing",
      "universal"
    ],
    "reference": "Turing (1936)",
    "question": "在何种条件下，停机问题的解释或模型不再适用？"
  },
  {
    "id": "lambda",
    "domain": 0,
    "name": "Lambda 演算",
    "en": "Lambda calculus",
    "kind": "形式模型",
    "definition": "通过变量、抽象和应用描述函数计算。",
    "model": "(λx.M) N → M[x:=N]，须避免变量捕获。",
    "example": "(λx.x) a → a。",
    "limit": "无类型演算与图灵可计算性等价，不代表所有项有正规形。",
    "related": [
      "turing",
      "universal"
    ],
    "reference": "Church, An Unsolvable Problem of Elementary Number Theory (1936)",
    "question": "在何种条件下，Lambda 演算的解释或模型不再适用？"
  },
  {
    "id": "complexity",
    "domain": 0,
    "name": "计算复杂性",
    "en": "Computational complexity",
    "kind": "数学理论",
    "definition": "研究计算资源随输入规模的增长。",
    "model": "P = ⋃ₖ TIME(nᵏ)；NP 为多项式时间可验证的判定问题类。",
    "example": "排序算法的时间复杂度可不同。",
    "limit": "P 是否等于 NP 仍是开放问题。",
    "related": [
      "halting",
      "universal"
    ],
    "reference": "Cook, The Complexity of Theorem-Proving Procedures (1971)",
    "question": "在何种条件下，计算复杂性的解释或模型不再适用？"
  },
  {
    "id": "quantum",
    "domain": 1,
    "name": "量子计算",
    "en": "Quantum computation",
    "kind": "物理计算模型",
    "definition": "通过量子态、量子门和测量处理信息。",
    "model": "|ψ′⟩=U|ψ⟩，测量概率由 Born 规则给出。",
    "example": "Hadamard 门将 |0⟩ 变为等幅叠加。",
    "limit": "加速依赖问题和算法；并非超越图灵可计算性的一般证明。",
    "related": [
      "reversible",
      "entropy"
    ],
    "reference": "Feynman, Simulating Physics with Computers (1982)",
    "question": "在何种条件下，量子计算的解释或模型不再适用？"
  },
  {
    "id": "reversible",
    "domain": 1,
    "name": "可逆计算",
    "en": "Reversible computation",
    "kind": "形式模型",
    "definition": "状态转换为一一映射，因此可以从输出恢复输入。",
    "model": "Toffoli: (a,b,c) ↦ (a,b,c⊕ab)。",
    "example": "重复两次 Toffoli 门恢复原输入。",
    "limit": "逻辑可逆不等于实际硬件无能耗。",
    "related": [
      "landauer",
      "quantum"
    ],
    "reference": "Bennett, Logical Reversibility of Computation (1973)",
    "question": "在何种条件下，可逆计算的解释或模型不再适用？"
  },
  {
    "id": "entropy",
    "domain": 2,
    "name": "信息熵",
    "en": "Shannon entropy",
    "kind": "数学定义",
    "definition": "衡量离散随机变量的不确定性。",
    "model": "H(X) = −Σ p(x) log₂ p(x)。",
    "example": "公平硬币熵为 1 bit，确定结果为 0。",
    "limit": "信息熵与热力学熵的联系依赖具体物理建模。",
    "related": [
      "landauer",
      "reversible"
    ],
    "reference": "Shannon, A Mathematical Theory of Communication (1948)",
    "question": "在何种条件下，信息熵的解释或模型不再适用？"
  },
  {
    "id": "landauer",
    "domain": 2,
    "name": "Landauer 原理",
    "en": "Landauer principle",
    "kind": "物理原理",
    "definition": "在标准等温条件下，擦除未知等概率一比特有最低热耗。",
    "model": "Q ≥ kBT ln 2。",
    "example": "把随机 0/1 重置为 0。",
    "limit": "不是每次逻辑运算都必须耗散这一能量。",
    "related": [
      "entropy",
      "reversible"
    ],
    "reference": "Landauer, Irreversibility and Heat Generation in the Computing Process (1961)",
    "question": "在何种条件下，Landauer 原理的解释或模型不再适用？"
  },
  {
    "id": "ca",
    "domain": 3,
    "name": "元胞自动机",
    "en": "Cellular automata",
    "kind": "形式模型",
    "definition": "离散格点按局部规则同步更新。",
    "model": "sᵢ(t+1)=f(sᵢ₋₁(t),sᵢ(t),sᵢ₊₁(t))。",
    "example": "Rule 90 产生分形图样；Rule 110 在特定编码下具有普适性。",
    "limit": "有限周期网格不是无限自动机的普适性证明。",
    "related": [
      "life-game",
      "universal",
      "emergence"
    ],
    "reference": "Cook, Universality in Elementary Cellular Automata (2004)",
    "question": "在何种条件下，元胞自动机的解释或模型不再适用？"
  },
  {
    "id": "life-game",
    "domain": 3,
    "name": "生命游戏",
    "en": "Game of Life",
    "kind": "形式模型",
    "definition": "二维二值格点采用 B3/S23 更新规则。",
    "model": "死细胞恰有 3 个邻居诞生；活细胞有 2 或 3 个邻居存活。",
    "example": "滑翔机每四代沿对角线移动一个格点。",
    "limit": "名字中的生命不意味着生物代谢或开放式演化。",
    "related": [
      "ca",
      "emergence",
      "constructor"
    ],
    "reference": "Gardner, Mathematical Games, Scientific American (1970)",
    "question": "在何种条件下，生命游戏的解释或模型不再适用？"
  },
  {
    "id": "emergence",
    "domain": 3,
    "name": "涌现",
    "en": "Emergence",
    "kind": "跨学科概念",
    "definition": "宏观结构或行为由微观相互作用产生。",
    "model": "宏观观测量 M(s) 由微观状态 s 的演化决定。",
    "example": "滑翔机是局部规则形成的稳定运动模式。",
    "limit": "弱涌现与强涌现是不同主张，复杂图样本身不证明后者。",
    "related": [
      "ca",
      "life-game",
      "constructor"
    ],
    "reference": "Anderson, More Is Different (1972)",
    "question": "在何种条件下，涌现的解释或模型不再适用？"
  },
  {
    "id": "constructor",
    "domain": 4,
    "name": "通用构造器",
    "en": "Universal constructor",
    "kind": "形式模型",
    "definition": "根据描述构造对象，并通过独立复制描述实现自复制。",
    "model": "构造器 A、复制器 B、控制器 C、描述 I 组成自复制架构。",
    "example": "执行蓝图与复制蓝图是不同操作。",
    "limit": "自复制不充分解释代谢、遗传变异或生命起源。",
    "related": [
      "turing",
      "symbio",
      "life-game"
    ],
    "reference": "von Neumann, Theory of Self-Reproducing Automata (1966)",
    "question": "在何种条件下，通用构造器的解释或模型不再适用？"
  },
  {
    "id": "symbio",
    "domain": 4,
    "name": "共生发生",
    "en": "Symbiogenesis",
    "kind": "生物理论",
    "definition": "原本独立的生物谱系结合并形成新的演化单位。",
    "model": "形式化需指定个体边界、遗传及选择层级。",
    "example": "线粒体的细菌祖先提供内共生证据。",
    "limit": "内共生证据不等于所有复杂性均由共生解释。",
    "related": [
      "constructor",
      "autocatalysis"
    ],
    "reference": "Sagan, On the Origin of Mitosing Cells (1967)",
    "question": "在何种条件下，共生发生的解释或模型不再适用？"
  },
  {
    "id": "autocatalysis",
    "domain": 4,
    "name": "自催化网络",
    "en": "Autocatalytic networks",
    "kind": "科学模型",
    "definition": "反应网络中的产物促进网络内反应并依赖环境供给。",
    "model": "RAF 模型要求反身自催化及食物生成条件。",
    "example": "A 催化产生 B，B 催化产生 A，原料外部供应。",
    "limit": "抽象闭合不自动保证真实化学动力学可行。",
    "related": [
      "constructor",
      "symbio"
    ],
    "reference": "Hordijk & Steel, Detecting autocatalytic, self-sustaining sets in chemical reaction systems (2004)",
    "question": "在何种条件下，自催化网络的解释或模型不再适用？"
  },
  {
    "id": "computationalism",
    "domain": 5,
    "name": "计算心智理论",
    "en": "Computational theory of mind",
    "kind": "理论主张",
    "definition": "某些认知过程可理解为具有因果组织的计算。",
    "model": "需要明确表征、状态转换和实现关系。",
    "example": "用状态机描述一个决策过程。",
    "limit": "模型能预测行为不等于证明心智本质是计算。",
    "related": [
      "functionalism",
      "embodied"
    ],
    "reference": "Putnam, Minds and Machines (1960)",
    "question": "在何种条件下，计算心智理论的解释或模型不再适用？"
  },
  {
    "id": "embodied",
    "domain": 5,
    "name": "具身认知",
    "en": "Embodied cognition",
    "kind": "研究路线",
    "definition": "认知受到身体、行动和环境耦合的塑造。",
    "model": "感知—行动闭环：环境→感知→行动→环境。",
    "example": "机器人通过反馈调整抓取。",
    "limit": "具身路线内部存在不同强度的理论主张。",
    "related": [
      "computationalism",
      "functionalism"
    ],
    "reference": "Varela, Thompson & Rosch, The Embodied Mind (1991)",
    "question": "在何种条件下，具身认知的解释或模型不再适用？"
  },
  {
    "id": "functionalism",
    "domain": 6,
    "name": "功能主义",
    "en": "Functionalism",
    "kind": "哲学理论",
    "definition": "心理状态由其因果角色而非特定材料来刻画。",
    "model": "比较输入、内部状态与输出之间的因果关系。",
    "example": "忒修斯之脑：逐个替换功能等价神经元。",
    "limit": "行为等价不直接推出因果组织或主观体验等价。",
    "related": [
      "computationalism",
      "embodied"
    ],
    "reference": "Putnam, Psychological Predicates (1967)",
    "question": "在何种条件下，功能主义的解释或模型不再适用？"
  },
  {
    "id": "digital-physics",
    "domain": 7,
    "name": "数字物理学",
    "en": "Digital physics",
    "kind": "开放假说",
    "definition": "探讨物理实在是否具有底层离散计算结构。",
    "model": "模型需给出状态空间、更新规则与可检验预测。",
    "example": "用自动机模拟某种离散动力学。",
    "limit": "模拟成功并不证明宇宙本体是自动机。",
    "related": [
      "ca",
      "physical-ct"
    ],
    "reference": "Zuse, Rechnender Raum (1969)",
    "question": "在何种条件下，数字物理学的解释或模型不再适用？"
  },
  {
    "id": "physical-ct",
    "domain": 7,
    "name": "物理 Church–Turing 论题",
    "en": "Physical Church–Turing thesis",
    "kind": "开放论题",
    "definition": "不同版本主张物理可实现过程可被某种计算模型模拟。",
    "model": "须明确精确或近似模拟及资源开销。",
    "example": "以数字算法近似一个物理系统的动力学。",
    "limit": "与数学 Church–Turing 论题不同；物理假设和效率版本须分开。",
    "related": [
      "universal",
      "quantum",
      "digital-physics"
    ],
    "reference": "Deutsch, Quantum theory, the Church–Turing principle and the universal quantum computer (1985)",
    "question": "在何种条件下，物理 Church–Turing 论题的解释或模型不再适用？"
  },
{
  "id": "it-from-bit",
  "domain": 7,
  "name": "It from Bit",
  "en": "It from Bit",
  "kind": "研究纲领",
  "definition": "Wheeler 提出的纲领性表达，探讨物理实在与信息、观测及可回答问题的关系。",
  "model": "需区分信息作为描述、物理记录与本体论主张。",
  "example": "测量结果以可记录的经典信息呈现。",
  "limit": "不是已确立的物理定律，也未证明物质由比特构成。",
  "related": [
    "digital-physics",
    "quantum-spacetime"
  ],
  "reference": "Wheeler, Information, Physics, Quantum (1989)",
  "question": "信息在此是认识论工具还是物理本体？"
},
{
  "id": "computational-irreducibility",
  "domain": 7,
  "name": "计算不可约性",
  "en": "Computational irreducibility",
  "kind": "计算哲学主张",
  "definition": "某些系统的长期演化可能无法显著快于逐步执行规则来预测。",
  "model": "比较直接演化成本与预测算法成本。",
  "example": "元胞自动机长期状态预测。",
  "limit": "不等于数学不可判定性，也不是所有系统都不可预测。",
  "related": [
    "ca",
    "digital-physics"
  ],
  "reference": "Wolfram, A New Kind of Science (2002)",
  "question": "如何实证比较预测与逐步模拟的计算成本？"
},
{
  "id": "quantum-spacetime",
  "domain": 7,
  "name": "量子信息与时空",
  "en": "Quantum information and spacetime",
  "kind": "前沿研究方向",
  "definition": "研究量子纠缠结构与时空几何之间可能存在的关系。",
  "model": "在特定理论框架和极限下研究纠缠量与几何量的对应。",
  "example": "全息理论中的纠缠熵与几何面积关系。",
  "limit": "不能简化为时空就是量子比特；结论依赖具体理论框架。",
  "related": [
    "quantum",
    "it-from-bit"
  ],
  "reference": "Van Raamsdonk, Building up spacetime with quantum entanglement (2010)",
  "question": "哪些几何量可在何种条件下从纠缠结构恢复？"
},
{
  "id": "simulation-argument",
  "domain": 7,
  "name": "模拟论证",
  "en": "Simulation argument",
  "kind": "哲学论证",
  "definition": "依据文明存续、模拟数量和观察者选择等假设构造的概率论证。",
  "model": "结论依赖多个条件概率与人择假设。",
  "example": "分析后人类文明运行祖先模拟的可能性。",
  "limit": "不是我们生活在模拟中的经验性证据。",
  "related": [
    "digital-physics",
    "physical-ct"
  ],
  "reference": "Bostrom, Are You Living in a Computer Simulation? (2003)",
  "question": "哪些前提可由经验约束，哪些依赖先验假设？"
},
{
  "id": "causal-cone",
  "domain": 7,
  "name": "因果锥与局部性",
  "en": "Causal cone and locality",
  "kind": "模型性质",
  "definition": "局部更新规则限制扰动在每一步能影响的最大空间范围。",
  "model": "半径 r 的局部规则，t 步影响范围最多扩展 rt。",
  "example": "一维半径 1 元胞自动机形成三角形影响区域。",
  "limit": "格点模型的因果锥不等于相对论时空光锥。",
  "related": [
    "ca",
    "digital-physics",
    "physical-ct"
  ],
  "reference": "Toffoli & Margolus, Cellular Automata Machines (1987)",
  "question": "离散局部性如何在连续极限中恢复洛伦兹对称性？"
}
];
