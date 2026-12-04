// Curated teaching links. A relationship is not evidence of equivalence or causation.
export const relations=[
['turing','lambda','computability','适当编码下刻画相同的部分可计算函数，不保证效率相同。'],
['turing','universal','foundation','通用图灵机能够模拟编码后的其他图灵机。'],
['universal','halting','boundary','通用计算不意味着存在通用停机判定器。'],
['ca','universal','computability','某些元胞自动机具有计算普适性，并非所有规则如此。'],
['entropy','landauer','physical','信息擦除的热力学成本依赖物理条件。'],
['reversible','landauer','physical','逻辑可逆性与信息擦除之间有理论联系，但不保证零耗散。'],
['quantum','reversible','foundation','封闭量子系统的幺正演化是可逆的；测量另需描述。'],
['ca','life-game','model','生命游戏是二维元胞自动机的一个具体实例。'],
['ca','emergence','model','局部规则提供研究宏观涌现的形式模型。'],
['life-game','constructor','analogy','两者都研究离散规则形成复杂结构；滑翔机并非通用构造器。'],
['constructor','autocatalysis','analogy','自构建与自催化涉及不同机制，不能相互替代。'],
['constructor','symbio','discussion','构造与复制模型可帮助提出关于演化层级的问题，不能证明共生发生。'],
['autocatalysis','symbio','discussion','反应网络合作与生物共生属于不同层次的研究问题。'],
['computationalism','functionalism','discussion','两种理论存在交集，但对心智的主张不同。'],
['computationalism','embodied','contrast','具身认知强调身体与环境，挑战某些脱离环境的计算主义解释。'],
['functionalism','embodied','discussion','身体是否属于必要的功能组织需要具体论证。'],
['physical-ct','universal','boundary','物理可模拟性论题不同于数学上的计算普适性定理。'],
['physical-ct','quantum','boundary','量子计算引出模拟效率与可计算性边界的不同问题。'],
['digital-physics','ca','model','元胞自动机是探索离散物理假说的模型之一，并非宇宙本体证据。'],
['causal-cone','ca','model','局部更新限制扰动的最大传播范围。'],
['computational-irreducibility','ca','discussion','部分规则的预测成本提供研究不可约性的候选问题。'],
['quantum-spacetime','quantum','foundation','量子信息工具用于特定时空理论框架。'],
['it-from-bit','quantum-spacetime','discussion','二者都涉及信息与物理实在，但不能视作同一理论。'],
['simulation-argument','digital-physics','contrast','模拟论证与数字物理学的本体论主张不同。'],
['entropy','emergence','discussion','统计信息量可用于描述某些宏观结构，不等同于算法复杂性。'],
['complexity','computational-irreducibility','discussion','预测成本可借助复杂度分析，但不可约性需要明确命题。']
].map(([source,target,type,note])=>({source,target,type,note}));
export const relationTypes={computability:'可计算性关系',foundation:'理论基础',boundary:'边界与限制',physical:'物理联系',model:'模型与实例',analogy:'类比（非等价）',discussion:'研究关联',contrast:'理论区别',related:'一般关联'};
export const experimentLinks={
turing:['turing-lab','图灵机实验'],universal:['turing-lab','图灵机实验'],halting:['turing-lab','图灵机实验'],lambda:['lambda-lab','Lambda 演算实验'],complexity:['complexity-lab','复杂性实验室'],quantum:['physics-lab','量子与物理实验'],reversible:['physics-lab','可逆计算实验'],entropy:['physics-lab','信息熵实验'],landauer:['physics-lab','Landauer 实验'],ca:['complexity-lab','元胞自动机实验'], 'life-game':['lab','生命游戏实验'],emergence:['complexity-lab','涌现实验'],constructor:['life-lab','计算与生命实验室'],symbio:['life-lab','数字演化实验'],autocatalysis:['life-lab','自催化网络实验'],computationalism:['mind-lab','心智模型实验'],embodied:['mind-lab','心智模型实验'],functionalism:['mind-lab','意识理论比较'],'digital-physics':['universe-lab','离散时空实验'],'physical-ct':['universe-lab','物理模拟实验'],'it-from-bit':['universe-lab','计算与宇宙实验室'],'computational-irreducibility':['complexity-lab','复杂性实验室'],'quantum-spacetime':['universe-lab','计算与宇宙实验室'],'simulation-argument':['universe-lab','模拟资源估算'],'causal-cone':['universe-lab','因果锥实验']};
