window.COURSE_DATA = {
  version: "1.0.0",
  examDate: "2027-01-07",
  days: [
    {
      id: "day1", date: "12月26日", title: "额定电压、等值电路与标幺制", chapters: "第1–2章",
      goal: "把任何系统图翻译成同一基准下的电抗网络。",
      objectives: ["会选设备额定电压和变压器实际变比", "会写线路π型、变压器Γ型等值电路", "会把发电机、变压器、线路电抗统一成标幺值"],
      lessons: [
        { title: "先分清四种电压", body: "<p><strong>网络额定电压</strong>是电压等级名，如110kV；<strong>设备额定电压</strong>是铭牌设计值；<strong>分接电压</strong>是抽头对应的电压；<strong>实际运行电压</strong>还会随负荷变化。</p><p>向较长线路送电的绕组常取网络电压的1.10倍；受电绕组取网络电压；直接供近处负荷常取1.05倍；直连发电机的绕组跟发电机铭牌走。</p>", formula: "U<sub>tap</sub>=U<sub>N</sub>(1+t)，&nbsp; k=U<sub>高,tap</sub>/U<sub>低,tap</sub>", tip: "变比方向先写清：题目问高/低，就把高压侧放分子。" },
        { title: "架空线路四个参数", body: "<p><strong>r</strong>：导线电阻，产生有功损耗；<strong>x=ωL</strong>：磁场效应；<strong>g</strong>：泄漏与电晕损耗；<strong>b=ωC</strong>：电场效应和充电功率。</p><p>集中参数π型电路：串联支路为(r<sub>0</sub>+jx<sub>0</sub>)l，两端各并联总导纳的一半。</p>", formula: "Z=(r<sub>0</sub>+jx<sub>0</sub>)l，&nbsp; Y/2=(g<sub>0</sub>+jb<sub>0</sub>)l/2", tip: "短路实用计算常忽略r和b；节点导纳矩阵题不能随便忽略线路充电电纳。" },
        { title: "变压器五个参数", body: "<p>短路试验给串联支路：ΔP<sub>s</sub>决定R<sub>T</sub>，V<sub>s</sub>%决定X<sub>T</sub>。空载试验给并联支路：ΔP<sub>0</sub>决定G<sub>T</sub>，I<sub>0</sub>%决定B<sub>T</sub>。第五个是变比k。</p>", formula: "R<sub>T</sub>=ΔP<sub>s</sub>U<sub>N</sub>²/S<sub>N</sub>²，&nbsp; X<sub>T</sub>=(V<sub>s</sub>%/100)U<sub>N</sub>²/S<sub>N</sub><br>G<sub>T</sub>=ΔP<sub>0</sub>/U<sub>N</sub>²，&nbsp; B<sub>T</sub>=(I<sub>0</sub>%/100)S<sub>N</sub>/U<sub>N</sub>²", tip: "公式中ΔP用MW、U<sub>N</sub>用kV、S<sub>N</sub>用MVA；若损耗给kW，先换成MW。导纳写成G−jB。" },
        { title: "标幺制：一把统一的尺子", body: "<p>全网统一功率基准S<sub>B</sub>，每个电压等级用平均额定电压作U<sub>B</sub>：6→6.3，10→10.5，35→37，110→115，220→230kV。</p><p>平均电压法下理想变压器变比近似为1，图上可省去理想变压器，但漏抗必须保留。</p>", formula: "I<sub>B</sub>=S<sub>B</sub>/(√3U<sub>B</sub>)，&nbsp; Z<sub>B</sub>=U<sub>B</sub>²/S<sub>B</sub><br>精确：X<sub>*</sub>=x<sub>N</sub>(S<sub>B</sub>/S<sub>N</sub>)(U<sub>N</sub>/U<sub>B</sub>)²<br>平均电压法：X<sub>*</sub>≈x<sub>N</sub>S<sub>B</sub>/S<sub>N</sub>，&nbsp; X<sub>L*</sub>=xl·S<sub>B</sub>/U<sub>B</sub>²", tip: "百分数先除以100；线路欧姆值不能直接和设备标幺电抗相加。" }
      ],
      example: { title: "例题：三类元件一次换算", steps: ["取S<sub>B</sub>=100MVA，110kV段U<sub>B</sub>=115kV，则Z<sub>B</sub>=132.25Ω，I<sub>B</sub>=0.502kA。", "50MVA变压器V<sub>s</sub>%=10.5：X<sub>T*</sub>=0.105×100/50=0.21。", "100km线路x<sub>0</sub>=0.4Ω/km：X<sub>L*</sub>=40/132.25=0.302。", "现在0.21与0.302才能在同一张等值电路里串并联。"] },
      questions: [
        { id:"d1q1", type:"choice", tag:"额定电压", prompt:"110kV电压等级采用平均额定电压法时，基准线电压取多少？", options:["110kV","115kV","121kV","230kV"], answer:1, explanation:"平均额定电压约为网络额定电压的1.05倍，110kV段取115kV。" },
        { id:"d1q2", type:"choice", tag:"额定电压", prompt:"降压变压器二次绕组向10kV线路送电，其额定电压通常取多少？", options:["10kV","10.5kV","11kV","12.1kV"], answer:2, explanation:"向线路送电的绕组按1.10倍网络额定电压选取，10×1.10=11kV。" },
        { id:"d1q3", type:"numeric", tag:"变压器变比", prompt:"变压器额定电压121±2×2.5%/10.5kV，高压侧取+2.5%抽头。求高/低实际变比。", answer:11.8119, tolerance:0.01, unit:"", explanation:"高压分接电压=121×1.025=124.025kV，变比=124.025/10.5=11.8119。" },
        { id:"d1q4", type:"numeric", tag:"标幺制", prompt:"S<sub>B</sub>=100MVA，U<sub>B</sub>=115kV，求基准阻抗Z<sub>B</sub>（Ω）。", answer:132.25, tolerance:0.05, unit:"Ω", explanation:"Z<sub>B</sub>=U<sub>B</sub>²/S<sub>B</sub>=115²/100=132.25Ω。" },
        { id:"d1q5", type:"numeric", tag:"标幺制", prompt:"S<sub>B</sub>=100MVA，U<sub>B</sub>=115kV，求基准电流I<sub>B</sub>（kA）。", answer:0.5020, tolerance:0.002, unit:"kA", explanation:"I<sub>B</sub>=100/(√3×115)=0.5020kA。" },
        { id:"d1q6", type:"numeric", tag:"标幺制", prompt:"变压器S<sub>N</sub>=50MVA，V<sub>s</sub>%=10.5。取S<sub>B</sub>=100MVA，用平均电压法求X<sub>T*</sub>。", answer:0.21, tolerance:0.003, unit:"", explanation:"X<sub>T*</sub>=0.105×100/50=0.21。" },
        { id:"d1q7", type:"numeric", tag:"标幺制", prompt:"110kV线路长80km，x<sub>0</sub>=0.4Ω/km。取S<sub>B</sub>=100MVA、U<sub>B</sub>=115kV，求X<sub>L*</sub>。", answer:0.2420, tolerance:0.003, unit:"", explanation:"线路电抗=32Ω；X<sub>L*</sub>=32×100/115²=0.2420。" },
        { id:"d1q8", type:"choice", tag:"线路参数", prompt:"架空线路参数b主要反映什么？", options:["导线电阻损耗","磁场效应","电场效应与充电功率","电晕和泄漏损耗"], answer:2, explanation:"b=ωC，反映导线对地及相间电容的电场效应。" },
        { id:"d1q9", type:"numeric", tag:"线路参数", prompt:"线路b<sub>0</sub>=2.8×10<sup>−6</sup>S/km，长100km。S<sub>B</sub>=100MVA、U<sub>B</sub>=115kV。求π型电路每端电纳标幺值B<sub>*</sub>/2。", answer:0.0185, tolerance:0.0005, unit:"", explanation:"总B=2.8×10<sup>−4</sup>S；B<sub>*</sub>=B·U<sub>B</sub>²/S<sub>B</sub>=0.0370，每端一半为0.0185。" }
      ]
    },
    {
      id: "day2", date: "12月27日", title: "三绕组变压器与节点矩阵", chapters: "第2、4章",
      goal: "会拆三绕组参数，会按KCL填Y矩阵、按物理意义读Z矩阵。",
      objectives: ["用两两短路试验拆出三臂参数", "掌握Y矩阵自导纳、互导纳符号", "理解Z矩阵元素与故障后矩阵修改"],
      lessons: [
        { title: "三绕组：试验测到的是两臂之和", body: "<p>高—中试验测a<sub>1</sub>+a<sub>2</sub>，高—低测a<sub>1</sub>+a<sub>3</sub>，中—低测a<sub>2</sub>+a<sub>3</sub>。容量比相同时可直接拆；容量不同，先换算到同一容量。</p>", formula: "a<sub>i</sub>=(a<sub>ij</sub>+a<sub>ik</sub>−a<sub>jk</sub>)/2", tip: "拆出的某一臂电抗可以略为负数，这是星形等值参数，不要擅自改成0。" },
        { title: "Y矩阵就是KCL清单", body: "<p>节点i的自导纳Y<sub>ii</sub>等于所有与i相连支路导纳之和；互导纳Y<sub>ik</sub>等于i、k间直接支路导纳的负值；无直连支路则为0。</p>", formula: "<strong>I=YU</strong>，&nbsp; Y<sub>ii</sub>=Σy<sub>i·</sub>，&nbsp; Y<sub>ik</sub>=−y<sub>ik</sub>", tip: "电抗支路y=1/(jX)=−j/X；进入互导纳再取负，变成+j/X。符号最容易错。" },
        { title: "Z矩阵看注入电流", body: "<p><strong>U=ZI</strong>。只在节点i注入单位电流、其余节点不注入时，节点i电压就是自阻抗Z<sub>ii</sub>，节点k电压就是互阻抗Z<sub>ki</sub>。</p><p>“其余节点不注入”不等于电压为0；支路电流仍可流过。</p>", formula: "Z<sub>ii</sub>=U<sub>i</sub>|<sub>I<sub>i</sub>=1</sub>，&nbsp; Z<sub>ki</sub>=U<sub>k</sub>|<sub>I<sub>i</sub>=1</sub>", tip: "求Y时钳住电压，求Z时控制注入电流。两者实验条件正好相反。" },
        { title: "故障后怎样改矩阵", body: "<p>节点5金属性三相短路：U<sub>5</sub>=0，求其余节点电压时删去第5行、第5列；但通往节点5的支路仍计入邻居节点的自导纳。</p><p>线路中点短路：先把线路切成两半，中点接地；原两端互导纳变为0，两端各经半线接地，半线串联导纳变为原来的2倍。若保留π型充电电纳，每端仍保留全线总电纳的B/4。</p>", formula: "母线短路：取未故障节点子矩阵<br>中点短路：Y<sub>ik</sub>→0，半线y→2y", tip: "删的是未知电压，不是把通往故障点的导线剪掉。" }
      ],
      example: { title: "例题：三节点Y、Z矩阵", steps: ["z<sub>12</sub>=j0.1，z<sub>23</sub>=j0.2，z<sub>20</sub>=−j2，z<sub>30</sub>=−j1。", "支路导纳依次为−j10、−j5、j0.5、j1。", "Y=j[[-10,10,0],[10,-14.5,5],[0,5,-4]]。", "由注入电流法得Z=−j/70[[33,40,50],[40,40,50],[50,50,45]]，并可用YZ=I验算。"] },
      questions: [
        { id:"d2q1", type:"numeric", tag:"三绕组变压器", prompt:"三绕组短路电压u<sub>12</sub>=17%、u<sub>13</sub>=10.5%、u<sub>23</sub>=6%。求u<sub>1</sub>（%）。", answer:10.75, tolerance:0.05, unit:"%", explanation:"u<sub>1</sub>=(17+10.5−6)/2=10.75%。" },
        { id:"d2q2", type:"numeric", tag:"三绕组变压器", prompt:"承上题，求u<sub>3</sub>（%）。", answer:-0.25, tolerance:0.03, unit:"%", explanation:"u<sub>3</sub>=(10.5+6−17)/2=−0.25%。负值保留，它是等值星形臂参数。" },
        { id:"d2q3", type:"numeric", tag:"Y矩阵", prompt:"节点2连接三条支路，导纳分别为−j10、−j5、j0.5。Y<sub>22</sub>=j×？只填系数。", answer:-14.5, tolerance:0.05, unit:"", explanation:"自导纳为相连支路导纳之和：−j10−j5+j0.5=−j14.5。" },
        { id:"d2q4", type:"choice", tag:"Y矩阵", prompt:"节点i、k间支路阻抗z<sub>ik</sub>=j0.2，则互导纳Y<sub>ik</sub>为多少？", options:["−j5","j5","−j0.2","j0.2"], answer:1, explanation:"支路导纳y=1/(j0.2)=−j5，互导纳Y<sub>ik</sub>=−y=j5。" },
        { id:"d2q5", type:"choice", tag:"Z矩阵", prompt:"Z<sub>ki</sub>的物理意义是什么？", options:["节点k电压为1、其余为0时节点i的注入电流","只在节点i注入单位电流时节点k的电压","节点i、k间支路阻抗","节点k短路时节点i的电流"], answer:1, explanation:"U=ZI。只令I<sub>i</sub>=1，其余注入为0，则U<sub>k</sub>=Z<sub>ki</sub>。" },
        { id:"d2q6", type:"choice", tag:"矩阵修改", prompt:"节点5发生金属性三相短路，求其余节点电压时，Y矩阵应怎样处理？", options:["把第5行列全改成0","取1–4节点子矩阵，邻居自导纳保持原值","删去所有通往节点5的支路导纳","只删第5行不删第5列"], answer:1, explanation:"U<sub>5</sub>=0使第5列不起作用，第5个方程由故障电流决定；通往故障点的支路仍是邻居的对地通路。" },
        { id:"d2q7", type:"choice", tag:"矩阵修改", prompt:"线路4–5中点金属性短路后，Y<sub>45</sub>和半线串联导纳怎样变？", options:["Y<sub>45</sub>不变，半线导纳减半","Y<sub>45</sub>=0，半线导纳为原支路2倍","Y<sub>45</sub>=0，半线导纳为原支路一半","Y<sub>45</sub>加倍，半线导纳不变"], answer:1, explanation:"中点接地后4、5不再直接相连；半线阻抗减半，所以导纳加倍。" },
        { id:"d2q8", type:"numeric", tag:"Z矩阵", prompt:"例题中Z<sub>33</sub>=−j×？只填正系数。已知z<sub>30</sub>=−j1，z<sub>23</sub>=j0.2，z<sub>20</sub>=−j2。", answer:0.642857, tolerance:0.003, unit:"", explanation:"Z<sub>33</sub>=(−j1)∥(j0.2−j2)=−j0.642857。" }
      ]
    },
    {
      id: "day3", date: "12月28日", title: "同步发电机与dq0坐标", chapters: "第3章",
      goal: "理解为什么要换坐标，并能独立求E<sub>Q</sub>、δ、I<sub>d</sub>、E<sub>q</sub>。",
      objectives: ["知道凸极机定子电感为什么时变", "会用本课约定做abc→dq0变换", "会画稳态相量图并计算空载电势"],
      lessons: [
        { title: "凸极机为什么麻烦", body: "<p>凸极转子d、q轴磁路不同，定子绕组自感、互感随转子位置变化；隐极机d、q轴对称，定子自感、互感为常数。</p><p>定、转子绕组间互感在两种电机中都随相对运动变化。派克变换把观察者放到转子上，消去主要时变系数。</p>", formula: "凸极：x<sub>d</sub>≠x<sub>q</sub>；&nbsp; 隐极：x<sub>d</sub>=x<sub>q</sub>", tip: "简答题先答“磁路是否随转子位置变化”，再列电感系数特点。" },
        { title: "本课dq0约定", body: "<p>d轴沿转子磁极中心，q轴比d轴顺时针滞后90°；α为A相轴到d轴的逆时针夹角。零序是三相平均值。</p>", formula: "i<sub>d</sub>=2/3[i<sub>A</sub>cosα+i<sub>B</sub>cos(α−120°)+i<sub>C</sub>cos(α+120°)]<br>i<sub>q</sub>=2/3[i<sub>A</sub>sinα+i<sub>B</sub>sin(α−120°)+i<sub>C</sub>sin(α+120°)]<br>i<sub>0</sub>=(i<sub>A</sub>+i<sub>B</sub>+i<sub>C</sub>)/3", tip: "不同教材q轴方向可能相反；考试按老师PPT和作业约定写。" },
        { title: "频率变换的直觉", body: "<p>基频三相对称交流变到随转子旋转的dq坐标后成为直流；直流三相量变到dq后成为基频交流；倍频三相量变到dq后也出现基频分量。</p>", formula: "abc基频对称量 → dq直流量", tip: "这解释了短路时定子非周期分量会在转子绕组中感应基频电流。" },
        { title: "稳态相量图四步法", body: "<p>先取端电压为参考，滞后功率因数时电流角为−φ。先用x<sub>q</sub>构造辅助电势E<sub>Q</sub>找q轴，再投影求I<sub>d</sub>，最后修正到E<sub>q</sub>。</p>", formula: "E<sub>Q</sub>=U+jx<sub>q</sub>I，&nbsp; δ=arg(E<sub>Q</sub>)−arg(U)<br>I<sub>d</sub>=I sin(δ+φ)，&nbsp; E<sub>q</sub>=E<sub>Q</sub>+I<sub>d</sub>(x<sub>d</sub>−x<sub>q</sub>)", tip: "E<sub>Q</sub>是找轴的辅助电势，不是空载电势；E<sub>q</sub>与E<sub>Q</sub>同方向。" }
      ],
      example: { title: "例题：x<sub>d</sub>=1.1，x<sub>q</sub>=0.7，满载cosφ=0.8", steps: ["U=1∠0°，I=0.8−j0.6。", "E<sub>Q</sub>=1+j0.7(0.8−j0.6)=1.42+j0.56=1.5264∠21.523°。", "I<sub>d</sub>=sin(36.870°+21.523°)=0.8517。", "E<sub>q</sub>=1.5264+0.8517(1.1−0.7)=1.8671，方向仍为21.523°。"] },
      questions: [
        { id:"d3q1", type:"choice", tag:"同步电机结构", prompt:"凸极同步电机定子绕组自感系数为什么随时间变化？", options:["定子电阻变化","转子d、q轴磁路不对称，磁阻随转子位置变化","三相电流不平衡","励磁电流必然变化"], answer:1, explanation:"凸极转子使定子绕组看到的磁路随转子位置周期变化。" },
        { id:"d3q2", type:"choice", tag:"派克变换", prompt:"i<sub>A</sub>=1，i<sub>B</sub>=i<sub>C</sub>=−0.5。按本课约定，i<sub>d</sub>、i<sub>q</sub>分别是什么？", options:["cosα，sinα","sinα，cosα","cosα，−sinα","1，0"], answer:0, explanation:"合成电流沿A轴；向d、q轴投影得i<sub>d</sub>=cosα，i<sub>q</sub>=sinα。" },
        { id:"d3q3", type:"numeric", tag:"派克变换", prompt:"承上题，i<sub>0</sub>等于多少？", answer:0, tolerance:0.001, unit:"", explanation:"i<sub>0</sub>=(1−0.5−0.5)/3=0。" },
        { id:"d3q4", type:"numeric", tag:"发电机相量图", prompt:"x<sub>d</sub>=1.1、x<sub>q</sub>=0.7、U=1、I=1、cosφ=0.8滞后。求E<sub>Q</sub>幅值。", answer:1.5264, tolerance:0.005, unit:"", explanation:"E<sub>Q</sub>=1+j0.7(0.8−j0.6)=1.42+j0.56，幅值1.5264。" },
        { id:"d3q5", type:"numeric", tag:"发电机相量图", prompt:"承上题，求功角δ（度）。", answer:21.523, tolerance:0.08, unit:"°", explanation:"δ=arctan(0.56/1.42)=21.523°。" },
        { id:"d3q6", type:"numeric", tag:"发电机相量图", prompt:"承上题，求I<sub>d</sub>。", answer:0.8517, tolerance:0.004, unit:"", explanation:"I<sub>d</sub>=sin(36.870°+21.523°)=0.8517。" },
        { id:"d3q7", type:"numeric", tag:"发电机相量图", prompt:"承上题，求空载电势E<sub>q</sub>幅值。", answer:1.8671, tolerance:0.006, unit:"", explanation:"E<sub>q</sub>=1.5264+0.8517(1.1−0.7)=1.8671。" },
        { id:"d3q8", type:"choice", tag:"发电机相量图", prompt:"为什么凸极机要先算E<sub>Q</sub>，不能直接分解I<sub>d</sub>？", options:["E<sub>Q</sub>比E<sub>q</sub>更准确","起初不知道q轴方向，E<sub>Q</sub>的方向用来确定q轴","I<sub>d</sub>永远为0","x<sub>d</sub>不能用于相量计算"], answer:1, explanation:"只知端电压、电流时转子轴向未知；U+jx<sub>q</sub>I的方向位于q轴。" }
      ]
    },
    {
      id: "day4", date: "12月29日", title: "三相短路暂态与暂态电势", chapters: "第5章",
      goal: "分清周期分量、非周期分量、冲击电流，以及E′与E″。",
      objectives: ["会算冲击系数、冲击电流和最大有效值", "知道短路电流各分量及衰减", "会判断短路瞬间哪些电势不变"],
      lessons: [
        { title: "恒定电势源短路", body: "<p>短路电流由稳态周期分量和衰减非周期分量叠加。非周期分量初值由电感电流不能突变决定；电压过零附近短路时偏移通常最大。</p>", formula: "i=i<sub>p</sub>+i<sub>ap</sub>，&nbsp; i<sub>ap</sub>=C e<sup>−t/T<sub>a</sub></sup>，&nbsp; T<sub>a</sub>=L/R", tip: "非周期分量不是“直流电源产生的”，而是为满足初始电流连续出现的自由分量。" },
        { title: "冲击电流看峰值", body: "<p>冲击电流约在短路后半个周期出现。冲击系数k<sub>im</sub>在1到2之间；工程实用计算中发电机常按短路地点取1.8、1.85或1.9。</p>", formula: "k<sub>im</sub>=1+e<sup>−0.01/T<sub>a</sub></sup><br>i<sub>im</sub>=√2 k<sub>im</sub>I<sub>p</sub>（单源、I<sub>p</sub>为有效值）", tip: "I″是交流分量有效值，i<sub>im</sub>是瞬时峰值，不能只乘√2而漏掉k<sub>im</sub>。" },
        { title: "电抗越小，初始电流越大", body: "<p>有阻尼绕组时，短路最初由次暂态电抗x″决定，随后过渡到暂态电抗x′，最终到同步电抗x<sub>d</sub>。因此初始交流电流最大并逐步衰减。</p>", formula: "x<sub>d</sub>″&lt;x<sub>d</sub>′&lt;x<sub>d</sub>，&nbsp; I″&gt;I′&gt;I<sub>∞</sub>（典型情形）", tip: "E′、E″是等值电路中的计算电势，不等同于励磁电源电压。" },
        { title: "磁链不能突变", body: "<p>无阻尼机短路初瞬，暂态电势E′<sub>q</sub>由励磁绕组磁链决定，近似不变并按T′<sub>d</sub>衰减。有阻尼机最初由E″<sub>d</sub>、E″<sub>q</sub>两个分量决定，二者初瞬不变。</p><p>定子含稳态基频、衰减基频、非周期和倍频分量；转子含自由直流和基频分量。</p>", formula: "E″<sub>d,0+</sub>=E″<sub>d,0−</sub>，&nbsp; E″<sub>q,0+</sub>=E″<sub>q,0−</sub>", tip: "不要把“磁链不变”扩大成所有按不同电抗定义的计算电势都不变。" }
      ],
      example: { title: "例题：冲击电流", steps: ["设起始次暂态电流I″=10kA（有效值），k<sub>im</sub>=1.8。", "冲击峰值i<sub>im</sub>=√2×1.8×10=25.46kA。", "最大有效值约为I″√[1+2(k<sub>im</sub>−1)²]=15.10kA。", "三个数含义不同：10是初始交流有效值，25.46是瞬时峰值，15.10是含非周期分量的最大有效值。"] },
      questions: [
        { id:"d4q1", type:"choice", tag:"短路暂态", prompt:"恒定电势源RL电路三相短路，非周期分量通常在什么情况下最大？", options:["电压最大值附近短路","电压过零附近短路","功率因数为1时","电阻为无穷大时"], answer:1, explanation:"电感电流不能突变，电压过零附近合闸/短路会产生最大直流偏移。" },
        { id:"d4q2", type:"numeric", tag:"冲击电流", prompt:"T<sub>a</sub>=0.05s，求k<sub>im</sub>=1+e<sup>−0.01/T<sub>a</sub></sup>。", answer:1.8187, tolerance:0.005, unit:"", explanation:"k<sub>im</sub>=1+e<sup>−0.2</sup>=1.8187。" },
        { id:"d4q3", type:"numeric", tag:"冲击电流", prompt:"单源I″=10kA，k<sub>im</sub>=1.8，求冲击电流峰值（kA）。", answer:25.46, tolerance:0.08, unit:"kA", explanation:"i<sub>im</sub>=√2×1.8×10=25.46kA。" },
        { id:"d4q4", type:"choice", tag:"暂态电抗", prompt:"同步发电机电抗大小顺序通常是什么？", options:["x<sub>d</sub>&lt;x<sub>d</sub>′&lt;x<sub>d</sub>″","x<sub>d</sub>″&lt;x<sub>d</sub>′&lt;x<sub>d</sub>","x<sub>d</sub>′&lt;x<sub>d</sub>″&lt;x<sub>d</sub>","三者相等"], answer:1, explanation:"阻尼和励磁绕组屏蔽使初始等值电抗最小。" },
        { id:"d4q5", type:"choice", tag:"磁链守恒", prompt:"有阻尼绕组发电机机端三相短路初瞬，哪些量保持不变？", options:["端电压和E<sub>q</sub>","E″<sub>d</sub>和E″<sub>q</sub>","所有计算电势","定子电流瞬时值必须为0"], answer:1, explanation:"转子各绕组磁链不能突变，对应次暂态电势两个分量初瞬不变。" },
        { id:"d4q6", type:"choice", tag:"电流分量", prompt:"无阻尼同步电机突然三相短路，定子电流不包含哪一项？", options:["稳态基频分量","衰减基频自由分量","非周期分量","恒定直流励磁分量"], answer:3, explanation:"定子含基频、非周期和倍频分量；恒定励磁分量在转子侧。" },
        { id:"d4q7", type:"numeric", tag:"最大有效值", prompt:"I<sub>p</sub>=10kA，k<sub>im</sub>=1.8。按I<sub>im</sub>=I<sub>p</sub>√[1+2(k<sub>im</sub>−1)²]求最大有效值（kA）。", answer:15.10, tolerance:0.06, unit:"kA", explanation:"10×√(1+2×0.8²)=10×1.510=15.10kA。" },
        { id:"d4q8", type:"choice", tag:"暂态电势", prompt:"关于E′<sub>q</sub>与|E′|，哪句正确？", options:["永远相等","E′<sub>q</sub>是E′相量在q轴上的投影，|E′|是相量幅值","E′<sub>q</sub>在d轴上","E′只由端电压决定"], answer:1, explanation:"E′=U+jx′<sub>d</sub>I是相量；E′<sub>q</sub>是它沿q轴的分量。" }
      ]
    },
    {
      id: "day5", date: "12月30日", title: "三相短路实用计算", chapters: "第6章",
      goal: "会画次暂态等值电路，分源算I″和冲击电流。",
      objectives: ["掌握实用计算简化假设", "会用Z<sub>ff</sub>和转移阻抗", "会用短路容量估算系统电抗"],
      lessons: [
        { title: "实用计算先简化", body: "<p>起始次暂态计算常忽略电阻和线路电纳，变压器只保留漏抗，各电势源近似同相。发电机、调相机、电动机和综合负荷都可等值为E″串联x″。</p>", formula: "发电机E″≈1.05，综合负荷E″≈0.8（本课算例常用）", tip: "简化不是乱删：负荷是否回馈，要看故障后残余电压。" },
        { title: "节点阻抗法", body: "<p>故障前电压V<sub>f(0)</sub>、输入阻抗Z<sub>ff</sub>和故障阻抗z<sub>f</sub>决定故障电流；其他节点电压会被故障电流拉低。</p>", formula: "I<sub>f</sub>=V<sub>f(0)</sub>/(Z<sub>ff</sub>+z<sub>f</sub>)<br>V<sub>i</sub>=V<sub>i(0)</sub>−Z<sub>if</sub>I<sub>f</sub>", tip: "金属性短路z<sub>f</sub>=0。公式中的量必须是相量或统一标幺值。" },
        { title: "转移阻抗分源", body: "<p>多个电源共同供短路点时，先求每个电源对故障点的转移阻抗，再分别算贡献。冲击系数不同，尤其负荷与发电机不同，不能把总I″统一乘一个系数。</p>", formula: "I″<sub>j</sub>=E″<sub>j</sub>/X<sub>jf</sub><br>i<sub>im</sub>=√2Σk<sub>im,j</sub>I″<sub>j</sub>（有名值）", tip: "共用一段线路时不能给每个电源各串一条完整线路；要用星—三角变换或等值化简求转移阻抗。" },
        { title: "短路容量", body: "<p>短路容量越大，系统越强，等值内电抗越小。断路器开断容量给出的是母线短路容量的上限约束，不等于实际短路容量。</p>", formula: "S<sub>k</sub>=√3V<sub>av</sub>I<sub>k</sub>，&nbsp; X<sub>S*</sub>=S<sub>B</sub>/S<sub>k</sub>（E=1）", tip: "最后换算kA时，用故障点所在电压等级的I<sub>B</sub>。" }
      ],
      example: { title: "例题：三源分开算冲击电流（对应6.5题型）", steps: ["G1贡献I″<sub>G1*</sub>=3.8889，G2贡献I″<sub>G2*</sub>=3.5122，两台发电机k<sub>im</sub>=1.8。", "负荷贡献I″<sub>LD*</sub>=2.4466，k<sub>im</sub>=1.0。", "若I<sub>B</sub>=0.3012kA，总I″=(3.8889+3.5122+2.4466)×0.3012=2.966kA。", "冲击峰值=√2×0.3012×[1.8×(3.8889+3.5122)+1.0×2.4466]=6.717kA。"] },
      questions: [
        { id:"d5q1", type:"choice", tag:"实用计算", prompt:"起始次暂态电流实用计算通常采用哪组简化？", options:["保留所有电阻和电纳，电势任意相位","忽略电阻与线路电纳，各电势近似同相","忽略发电机内电抗","把负荷全部删掉"], answer:1, explanation:"工程实用计算把网络化为电势源加电抗，满足短路电流估算精度。" },
        { id:"d5q2", type:"numeric", tag:"节点阻抗法", prompt:"V<sub>f(0)</sub>=1，Z<sub>ff</sub>=j0.25，金属性短路。求|I<sub>f</sub>|标幺值。", answer:4, tolerance:0.02, unit:"", explanation:"|I<sub>f</sub>|=1/0.25=4。" },
        { id:"d5q3", type:"choice", tag:"节点阻抗法", prompt:"故障后节点i电压公式是什么？", options:["V<sub>i</sub>=V<sub>i(0)</sub>+Z<sub>if</sub>I<sub>f</sub>","V<sub>i</sub>=V<sub>i(0)</sub>−Z<sub>if</sub>I<sub>f</sub>","V<sub>i</sub>=Z<sub>ii</sub>I<sub>f</sub>","V<sub>i</sub>=V<sub>f(0)</sub>−Z<sub>ff</sub>I<sub>f</sub>"], answer:1, explanation:"故障电流注入等值为负注入，节点电压变化为−Z<sub>if</sub>I<sub>f</sub>。" },
        { id:"d5q4", type:"choice", tag:"转移阻抗", prompt:"电源j对故障点f的转移阻抗X<sub>jf</sub>主要用来做什么？", options:["计算变压器变比","由E″<sub>j</sub>求该电源单独贡献的短路电流","计算线路充电功率","替代节点导纳矩阵"], answer:1, explanation:"I″<sub>j</sub>=E″<sub>j</sub>/X<sub>jf</sub>，便于分源并分别取冲击系数。" },
        { id:"d5q5", type:"numeric", tag:"分源计算", prompt:"G1、G2、负荷贡献标幺值分别为3.8889、3.5122、2.4466，I<sub>B</sub>=0.3012kA。求总I″（kA）。", answer:2.966, tolerance:0.01, unit:"kA", explanation:"(3.8889+3.5122+2.4466)×0.3012=2.966kA。" },
        { id:"d5q6", type:"numeric", tag:"冲击电流", prompt:"承上题，G1、G2的k<sub>im</sub>=1.8，负荷k<sub>im</sub>=1.0。求冲击电流峰值（kA）。", answer:6.717, tolerance:0.03, unit:"kA", explanation:"√2×0.3012×[1.8×(3.8889+3.5122)+2.4466]=6.717kA。" },
        { id:"d5q7", type:"numeric", tag:"短路容量", prompt:"S<sub>B</sub>=100MVA，系统等值电抗X<sub>S*</sub>=0.2，E=1。求短路容量S<sub>k</sub>（MVA）。", answer:500, tolerance:2, unit:"MVA", explanation:"S<sub>k</sub>=S<sub>B</sub>/X<sub>S*</sub>=100/0.2=500MVA。" },
        { id:"d5q8", type:"numeric", tag:"短路容量", prompt:"母线短路容量上限400MVA，取S<sub>B</sub>=100MVA。系统最小等值电抗X<sub>S*</sub>是多少？", answer:0.25, tolerance:0.005, unit:"", explanation:"X<sub>S*</sub>=100/400=0.25；容量越大，电抗越小。" },
        { id:"d5q9", type:"choice", tag:"负荷回馈", prompt:"综合负荷等值电势E″<sub>LD</sub>=0.8。故障后负荷母线残余电压为0.55，负荷通常怎样？", options:["继续只吸收电流","向故障点回馈电流","与故障无关","变成开路"], answer:1, explanation:"残余电压低于负荷内电势，电动机类负荷会向故障点送出电流。" }
      ]
    },
    {
      id: "day6", date: "12月31日", title: "对称分量与序网络", chapters: "第7章",
      goal: "会分解三相量，并判断零序电流到底有没有回路。",
      objectives: ["默写对称分量正反变换", "掌握线路、变压器序阻抗", "会画正、负、零序网络"],
      lessons: [
        { title: "不对称量拆成三组对称量", body: "<p>正序是正常ABC相序，负序是反向相序，零序三相同相。令a=e<sup>j120°</sup>，以a相序分量为参考。</p>", formula: "I<sub>a</sub>=I<sub>a1</sub>+I<sub>a2</sub>+I<sub>a0</sub><br>I<sub>b</sub>=a²I<sub>a1</sub>+aI<sub>a2</sub>+I<sub>a0</sub><br>I<sub>c</sub>=aI<sub>a1</sub>+a²I<sub>a2</sub>+I<sub>a0</sub>", tip: "入地电流是三相电流之和，正、负序相消，只剩3I<sub>0</sub>。" },
        { title: "序网方程", body: "<p>三相参数对称时，各序网络彼此独立。正常电势只出现在正序；负序、零序只有阻抗压降。</p>", formula: "V<sub>f1</sub>=E<sub>eq</sub>−Z<sub>ff1</sub>I<sub>f1</sub><br>V<sub>f2</sub>=−Z<sub>ff2</sub>I<sub>f2</sub>，&nbsp; V<sub>f0</sub>=−Z<sub>ff0</sub>I<sub>f0</sub>", tip: "先分别画三张序网，再用故障边界条件把它们连接起来。" },
        { title: "线路序阻抗", body: "<p>设每相自阻抗z<sub>s</sub>、相间互阻抗z<sub>m</sub>。正、负序电流三相相消一部分，零序电流同相叠加，所以零序阻抗明显更大。</p>", formula: "z<sub>(1)</sub>=z<sub>(2)</sub>=z<sub>s</sub>−z<sub>m</sub><br>z<sub>(0)</sub>=z<sub>s</sub>+2z<sub>m</sub>", tip: "平行双回线零序还有回线间互阻抗，不能简单当两条独立线路并联。" },
        { title: "变压器零序看接线和接地", body: "<p>Y侧中性点不接地：零序开路；Y<sub>N</sub>侧：零序可进入；Δ侧：外部线电流无零序，但绕组内部可环流。</p><p>中性点阻抗Z<sub>n</sub>流过3I<sub>0</sub>，所以单相零序等值电路中写3Z<sub>n</sub>。</p>", formula: "中性线电流=3I<sub>0</sub>，&nbsp; 零序等值阻抗=3Z<sub>n</sub>", tip: "画零序网先找接地星形，再追回路；不要把三角形外侧发电机直接串进零序网。" }
      ],
      example: { title: "例题：Y<sub>N</sub>/Δ变压器零序", steps: ["故障在Y<sub>N</sub>侧：零序电流可经星形绕组和中性点返回。", "Δ侧外部线电流没有零序，发电机不出现在高压侧零序回路中。", "若中性点经Z<sub>n</sub>接地，零序电路串入3Z<sub>n</sub>。", "正、负序则可经变压器漏抗连到发电机，正序保留电势，负序去掉电势。"] },
      questions: [
        { id:"d6q1", type:"choice", tag:"对称分量", prompt:"a=e<sup>j120°</sup>时，I<sub>a1</sub>的表达式是什么？", options:["(I<sub>a</sub>+I<sub>b</sub>+I<sub>c</sub>)/3","(I<sub>a</sub>+aI<sub>b</sub>+a²I<sub>c</sub>)/3","(I<sub>a</sub>+a²I<sub>b</sub>+aI<sub>c</sub>)/3","I<sub>a</sub>+I<sub>b</sub>+I<sub>c</sub>"], answer:1, explanation:"正序分量I<sub>a1</sub>=(I<sub>a</sub>+aI<sub>b</sub>+a²I<sub>c</sub>)/3。" },
        { id:"d6q2", type:"numeric", tag:"线路序阻抗", prompt:"线路z<sub>s</sub>=j0.5，z<sub>m</sub>=j0.2。z<sub>(0)</sub>=j×？只填系数。", answer:0.9, tolerance:0.02, unit:"", explanation:"z<sub>(0)</sub>=z<sub>s</sub>+2z<sub>m</sub>=j(0.5+0.4)=j0.9。" },
        { id:"d6q3", type:"numeric", tag:"中性点阻抗", prompt:"中性点电抗Z<sub>n</sub>=j10Ω，S<sub>B</sub>=30MVA，U<sub>B</sub>=115kV。零序电路中3Z<sub>n*</sub>=j×？只填系数。", answer:0.06805, tolerance:0.001, unit:"", explanation:"3×10×30/115²=0.06805。" },
        { id:"d6q4", type:"choice", tag:"变压器零序", prompt:"Y/Δ变压器Y侧中性点不接地，从Y侧看零序等值通常怎样？", options:["直接短路","开路","只剩发电机电抗","等于正序电抗"], answer:1, explanation:"没有中性线回路，零序线电流不能进入Y侧。" },
        { id:"d6q5", type:"choice", tag:"变压器零序", prompt:"关于Δ绕组零序电流，哪句正确？", options:["外部线电流含大量零序","外部线电流无零序，绕组内部可有环流","内部和外部都绝无电流","只在正序有环流"], answer:1, explanation:"三条外部线电流是绕组电流之差，同相零序部分相消；内部可形成环流。" },
        { id:"d6q6", type:"choice", tag:"序网络", prompt:"正常运行电势源出现在哪一序网络？", options:["正序","负序","零序","三序都有"], answer:0, explanation:"故障前三相对称运行，只有正序电势。" },
        { id:"d6q7", type:"choice", tag:"元件序阻抗", prompt:"本课综合负荷序电抗近似值通常怎样取？", options:["正序0.35、负序1.2","正序1.2、负序0.35","正负序都为0","正负序都为1.2"], answer:1, explanation:"综合负荷正序约1.2，负序约0.35（自身基准）。" },
        { id:"d6q8", type:"choice", tag:"序网络", prompt:"画零序网络时，第一步最应该做什么？", options:["把正序图复制三遍","找接地星形和零序返回回路","先删掉所有变压器","先求故障电流"], answer:1, explanation:"零序能否流通取决于接线与接地回路，必须先追通路。" }
      ]
    },
    {
      id: "day7", date: "1月1日", title: "不对称短路与断线", chapters: "第8章",
      goal: "用边界条件连接序网，独立完成典型不对称故障计算。",
      objectives: ["默写f(1)、f(2)、f(1,1)复合序网", "会用正序等效定则", "会处理Y/Δ相位变换和单相断线"],
      lessons: [
        { title: "边界条件决定连接方式", body: "<p>单相接地：非故障相电流为0，故障相电压为0，得到I<sub>1</sub>=I<sub>2</sub>=I<sub>0</sub>，三序串联。</p><p>两相短路：I<sub>0</sub>=0，I<sub>1</sub>=−I<sub>2</sub>，正负序串联。</p><p>两相接地：三序电压相等，负序与零序并联后再与正序串联。</p>", formula: "f(1)：串联；&nbsp; f(2)：正负序串联；&nbsp; f(1,1)：负零序并联", tip: "先写故障相的电流、电压条件，不要只背图。" },
        { title: "正序等效定则", body: "<p>不对称短路可看成正序网络中串入附加电抗X<sub>Δ</sub>。先求正序电流，再由复合序网求负序、零序。</p>", formula: "I<sub>1</sub>=V<sub>f(0)</sub>/[j(X<sub>(1)</sub>+X<sub>Δ</sub>)]<br>f(1):X<sub>Δ</sub>=X<sub>(2)</sub>+X<sub>(0)</sub>； f(2):X<sub>Δ</sub>=X<sub>(2)</sub>； f(1,1):X<sub>Δ</sub>=X<sub>(2)</sub>∥X<sub>(0)</sub>", tip: "故障相电流常要乘3或√3，别把序电流直接当相电流。" },
        { title: "经变压器后的相位变换", body: "<p>正序和负序经过Y/Δ变压器时旋转方向相反。以本课Y,d11算例的参考方向为例，低压侧正序量相对高压侧超前30°，负序量滞后30°；零序不能穿过Δ侧外部线电流。</p>", formula: "正序：+30°；&nbsp; 负序：−30°；&nbsp; 零序：外部为0", tip: "相位变换方向依赖绕组标号和参考侧，答题必须先声明从哪一侧换到哪一侧。" },
        { title: "单相断线是纵向故障", body: "<p>a相断开：I<sub>a</sub>=0；b、c相未断，断口两侧电压差为0。变换后得到I<sub>1</sub>+I<sub>2</sub>+I<sub>0</sub>=0，ΔU<sub>1</sub>=ΔU<sub>2</sub>=ΔU<sub>0</sub>，三序网络在断口处并联。</p>", formula: "单相断线：三序端口并联", tip: "ΔU是断口左右电压差，不是相对地电压。" }
      ],
      example: { title: "例题：判断程序结果是否正确", steps: ["A相金属性接地，程序给出V<sub>1</sub>=0.70、V<sub>2</sub>=−0.25、V<sub>0</sub>=−0.45。", "三者之和为0，满足故障相电压为0。", "但正、负序阻抗相同且电势为1时，应有V<sub>1</sub>=1+V<sub>2</sub>=0.75。", "程序给出0.70，所以结果不正确。只验一个边界条件不够。"] },
      questions: [
        { id:"d7q1", type:"numeric", tag:"单相接地", prompt:"V<sub>f(0)</sub>=1，X<sub>(1)</sub>=X<sub>(2)</sub>=0.3，X<sub>(0)</sub>=0.3。单相接地求|I<sub>1</sub>|。", answer:1.1111, tolerance:0.01, unit:"", explanation:"|I<sub>1</sub>|=1/(0.3+0.3+0.3)=1.1111。" },
        { id:"d7q2", type:"numeric", tag:"单相接地", prompt:"承上题，求故障相电流幅值|I<sub>fa</sub>|。", answer:3.3333, tolerance:0.03, unit:"", explanation:"I<sub>fa</sub>=3I<sub>1</sub>，幅值为3.3333。" },
        { id:"d7q3", type:"numeric", tag:"两相短路", prompt:"V<sub>f(0)</sub>=1，X<sub>(1)</sub>=X<sub>(2)</sub>=0.3。两相短路求故障相电流幅值。", answer:2.8868, tolerance:0.03, unit:"", explanation:"|I<sub>1</sub>|=1/0.6=1.6667，故障相电流幅值=√3|I<sub>1</sub>|=2.8868。" },
        { id:"d7q4", type:"numeric", tag:"两相接地", prompt:"V<sub>f(0)</sub>=1，X<sub>(1)</sub>=0.3，X<sub>(2)</sub>=0.3，X<sub>(0)</sub>=0.6。两相接地求|I<sub>1</sub>|。", answer:2, tolerance:0.02, unit:"", explanation:"X<sub>Δ</sub>=0.3∥0.6=0.2，|I<sub>1</sub>|=1/(0.3+0.2)=2。" },
        { id:"d7q5", type:"numeric", tag:"两相接地", prompt:"承上题，求入地电流幅值|3I<sub>0</sub>|。", answer:2, tolerance:0.03, unit:"", explanation:"I<sub>0</sub>=−I<sub>1</sub>X<sub>(2)</sub>/(X<sub>(2)</sub>+X<sub>(0)</sub>)=−2×0.3/0.9=−0.6667，入地电流幅值2。" },
        { id:"d7q6", type:"choice", tag:"正序等效定则", prompt:"两相接地短路的附加电抗X<sub>Δ</sub>是什么？", options:["X<sub>(2)</sub>+X<sub>(0)</sub>","X<sub>(2)</sub>","X<sub>(2)</sub>∥X<sub>(0)</sub>","0"], answer:2, explanation:"负序与零序并联，X<sub>Δ</sub>=X<sub>(2)</sub>∥X<sub>(0)</sub>。" },
        { id:"d7q7", type:"choice", tag:"相位变换", prompt:"按本课Y,d11算例参考方向，高压侧序量换到低压侧时，正、负序怎样旋转？", options:["都超前30°","正序超前30°，负序滞后30°","正序滞后30°，负序超前30°","都不旋转"], answer:1, explanation:"正、负序相序相反，经Y/Δ变压器后的相位旋转方向也相反。" },
        { id:"d7q8", type:"choice", tag:"单相断线", prompt:"a相单相断线时，三序网络在断口处怎样连接？", options:["三序串联","三序并联","只有正序","负序与零序串联"], answer:1, explanation:"ΔU<sub>1</sub>=ΔU<sub>2</sub>=ΔU<sub>0</sub>且三序电流和为0，对应三序端口并联。" },
        { id:"d7q9", type:"choice", tag:"结果校验", prompt:"A相接地，X<sub>(1)</sub>=X<sub>(2)</sub>，E=1。程序给出V<sub>1</sub>=0.70、V<sub>2</sub>=−0.25、V<sub>0</sub>=−0.45。结果怎样？", options:["正确，因为三序电压和为0","不正确，因为应有V<sub>1</sub>=1+V<sub>2</sub>=0.75","不正确，因为V<sub>0</sub>必须为0","无法判断"], answer:1, explanation:"还要满足序网方程；正负序阻抗相同时V<sub>1</sub>=1+V<sub>2</sub>。" }
      ]
    }
  ]
};
