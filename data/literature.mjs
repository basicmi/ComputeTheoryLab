// Bibliographic seed records, not a systematic literature review. Links are DOI identifiers; online availability has not been checked in this release.
export const literature=[
{id:'turing1936',author:'A. M. Turing',year:1936,title:'On Computable Numbers, with an Application to the Entscheidungsproblem',doi:'10.1112/plms/s2-42.1.230',concepts:['turing','halting','universal'],kind:'数学论文'},
{id:'shannon1948',author:'C. E. Shannon',year:1948,title:'A Mathematical Theory of Communication',doi:'10.1002/j.1538-7305.1948.tb01338.x',concepts:['entropy'],kind:'数学论文（第一部分）'},
{id:'landauer1961',author:'R. Landauer',year:1961,title:'Irreversibility and Heat Generation in the Computing Process',doi:'10.1147/rd.53.0183',concepts:['landauer','reversible'],kind:'理论论文'},
{id:'neumann1966',author:'J. von Neumann; edited by A. W. Burks',year:1966,title:'Theory of Self-Reproducing Automata',doi:'',concepts:['constructor'],kind:'学术专著'},
{id:'sagan1967',author:'L. Sagan',year:1967,title:'On the Origin of Mitosing Cells',doi:'10.1016/0022-5193(67)90079-3',concepts:['symbio'],kind:'理论论文'},
{id:'cook2004',author:'M. Cook',year:2004,title:'Universality in Elementary Cellular Automata',doi:'10.25088/ComplexSystems.15.1.1',concepts:['ca','universal'],kind:'数学论文'},
{id:'may1976',author:'R. M. May',year:1976,title:'Simple Mathematical Models with Very Complicated Dynamics',doi:'10.1038/261459a0',concepts:['emergence'],kind:'理论论文'},
{id:'turing1950',author:'A. M. Turing',year:1950,title:'Computing Machinery and Intelligence',doi:'10.1093/mind/LIX.236.433',concepts:['computationalism','functionalism'],kind:'理论论文'},
{id:'deutsch1985',author:'D. Deutsch',year:1985,title:'Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer',doi:'10.1098/rspa.1985.0070',concepts:['quantum','physical-ct'],kind:'理论论文'},
{id:'vanraamsdonk2010',author:'M. Van Raamsdonk',year:2010,title:'Building up Spacetime with Quantum Entanglement',doi:'10.1007/s10714-010-1034-0',concepts:['quantum-spacetime'],kind:'理论论文'}
];
export const evidenceKinds=['数学证明','理论模型','实证研究','计算实验','哲学论证','未核验材料'];
export const claimSeeds=[
{id:'halting',title:'不存在通用停机判定算法',source:'turing1936',concept:'halting',kind:'数学证明',scope:'经典图灵可计算模型；不是针对每个具体程序。'},
{id:'erasure',title:'标准条件下信息擦除存在最低散热',source:'landauer1961',concept:'landauer',kind:'理论模型',scope:'等温、独立均匀比特复位等限定条件。'},
{id:'rule110',title:'Rule 110 具有计算普适性',source:'cook2004',concept:'ca',kind:'数学证明',scope:'依赖特定编码和初始配置，不代表所有初态或所有规则。'},
{id:'brain',title:'行为测试可作为机器智能的操作化研究入口',source:'turing1950',concept:'computationalism',kind:'哲学论证',scope:'不能从行为测试直接推出主观体验。'}
];