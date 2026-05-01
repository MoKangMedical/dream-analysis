// === 梦境词典数据 ===
const dreamSymbols = [
    { icon: '🦅', name: '飞翔', category: 'action', meaning: '象征自由、超越、对现状的突破渴望。梦见飞翔通常表示你希望摆脱束缚，追求更高的人生目标。也可能反映对控制感的追求——在梦中你能掌控自己的方向。', psychology: '弗洛伊德认为飞翔梦与性欲有关；荣格则视之为精神超越的象征。' },
    { icon: '💧', name: '水', category: 'nature', meaning: '水象征情绪和潜意识。平静的湖面代表内心平和；汹涌的海浪暗示情绪波动；浑浊的水可能表示困惑；清水则代表清晰的思维。', psychology: '荣格认为水是潜意识最常见的象征，深水代表集体无意识。' },
    { icon: '🐍', name: '蛇', category: 'animal', meaning: '蛇是复杂的梦境符号，既可象征危险和恐惧，也可代表治愈和转变。在不同文化中，蛇有智慧、诱惑、重生等多重含义。', psychology: '弗洛伊德视蛇为性象征；荣格认为蛇代表生命力（力比多）和转化过程。' },
    { icon: '🏃', name: '被追赶', category: 'action', meaning: '被追赶是最常见的噩梦主题之一。通常表示你在逃避某个问题或情绪。追赶者可能代表你不愿面对的现实、责任或内心的某个方面。', psychology: '从进化心理学角度，追赶梦可能是威胁模拟机制的体现。' },
    { icon: '🦷', name: '牙齿脱落', category: 'object', meaning: '牙齿脱落的梦非常普遍，通常与焦虑有关。可能反映对衰老的恐惧、对外貌的担忧、或在社交场合中感到无力。也与表达困难有关——"说不出口"。', psychology: '一些研究者认为这与睡眠中的牙齿磨合有关，也有心理学家认为是自我形象焦虑的投射。' },
    { icon: '🎓', name: '考试', category: 'action', meaning: '考试梦通常出现在面临评估或挑战时。即使已经毕业多年，人们仍会做考试梦，这反映了对"被评判"的焦虑和对自我能力的怀疑。', psychology: '考试梦是焦虑的典型表现，也可能反映完美主义倾向。' },
    { icon: '🌊', name: '大海', category: 'nature', meaning: '大海象征广阔无边的潜意识和情感世界。平静的海面代表内心的安宁；风暴中的大海暗示情感的剧烈波动；无边无际的大海可能表示对未知的恐惧或敬畏。', psychology: '大海常被视为集体无意识的象征，连接着所有人类共同的心理经验。' },
    { icon: '🔥', name: '火', category: 'nature', meaning: '火可以象征激情、愤怒、净化或毁灭。温暖的火焰代表热情和创造力；失控的大火暗示愤怒或危机；火也可以代表转变——旧事物的毁灭为新事物腾出空间。', psychology: '在炼金术心理学中，火代表转化过程（calcinatio）。' },
    { icon: '👤', name: '陌生人', category: 'people', meaning: '梦中的陌生人通常代表你自己未被认识的方面。男性梦中的女性陌生人可能代表阿尼玛，女性梦中的男性陌生人可能代表阿尼姆斯。', psychology: '荣格认为梦中的人物都是梦者心灵不同侧面的投射。' },
    { icon: '💀', name: '死亡', category: 'action', meaning: '梦见死亡几乎从不预示真实的死亡。它通常象征转变——旧的自我、习惯或生活方式的终结。死亡梦也可能代表对改变的恐惧或对结束某段关系的愿望。', psychology: '荣格将死亡梦视为个体化进程中的重要标志，象征心理的重生。' },
    { icon: '🏠', name: '房子', category: 'object', meaning: '房子象征自我和心灵空间。不同的房间代表人格的不同层面；地下室代表潜意识；阁楼代表更高的精神追求；房子的状态反映心理健康状况。', psychology: '房子是自我的经典隐喻，弗洛伊德和荣格都对其有深入分析。' },
    { icon: '🌧️', name: '下雨', category: 'nature', meaning: '下雨通常象征情绪的释放。温和的细雨可能代表平静的忧郁；暴风雨暗示情感的爆发；被雨淋湿可能表示被情绪淹没。雨后天晴则预示困难过后的新开始。', psychology: '雨是情绪表达的自然隐喻，可能反映被压抑情感的释放需求。' },
    { icon: '🐱', name: '猫', category: 'animal', meaning: '猫象征独立、直觉和神秘。梦见猫可能表示你需要更多独立空间，或需要信任自己的直觉。友善的猫代表温柔的陪伴；攻击性的猫可能暗示某段关系中的冲突。', psychology: '猫常与女性特质、直觉和潜意识力量联系在一起。' },
    { icon: '🐕', name: '狗', category: 'animal', meaning: '狗象征忠诚、友谊和保护。梦见友好的狗代表可靠的朋友或忠诚的伴侣；凶恶的狗可能暗示背叛或内心的攻击性；流浪狗可能反映孤独感。', psychology: '狗通常代表社会化的人格面向和对归属感的需求。' },
    { icon: '✈️', name: '坠落', category: 'action', meaning: '坠落梦非常普遍，通常象征失控感。可能反映生活中感到失去控制、不安全或害怕失败。也有人认为坠落梦与入睡时的身体反应有关（入睡抽动）。', psychology: '弗洛伊德认为坠落与焦虑有关；进化理论认为这是古老的平衡感检测机制。' },
    { icon: '🌙', name: '月亮', category: 'nature', meaning: '月亮象征阴性力量、直觉、周期性变化和潜意识。满月代表情感的高潮；新月代表新的开始；月亮也与女性周期、生育和神秘力量有关。', psychology: '荣格视月亮为阿尼玛（男性心中的女性原型）的象征。' },
    { icon: '🌳', name: '树', category: 'nature', meaning: '树象征成长、生命力和连接。树根代表与过去的连接；树干代表当下的自我；树枝代表未来的可能性。枯树可能表示精神上的枯竭；茂盛的树代表健康和活力。', psychology: '荣格的树曼陀罗是自性（Self）的象征，代表心灵的完整性。' },
    { icon: '👶', name: '婴儿', category: 'people', meaning: '婴儿象征新的开始、创造力和潜能。梦见婴儿可能表示一个新的项目、想法或自我层面正在诞生。也可能是对责任的焦虑或对童年时期的怀念。', psychology: '婴儿在梦中常代表"内在小孩"或新的人格发展可能性。' },
    { icon: '✈️', name: '飞机', category: 'object', meaning: '飞机象征远大的目标和人生旅程。顺利的飞行代表对目标的信心；飞机故障可能暗示对计划的担忧；错过飞机可能反映害怕错失机会。', psychology: '交通工具在梦中通常象征人生方向和自我掌控感。' },
    { icon: '🎭', name: '面具', category: 'object', meaning: '面具象征社会角色和隐藏的真实自我。戴面具可能表示你在社交中的伪装；摘下面具代表追求真实；看到别人戴面具可能暗示你识破了某人的伪装。', psychology: '荣格的人格面具（Persona）理论：面具是我们展示给世界的公共面孔。' },
];

// === 初始化 ===
document.addEventListener('DOMContentLoaded', () => {
    renderDreamGrid(dreamSymbols);
    startQuoteRotation();
    initNavScroll();
});

// === 导航栏 ===
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

function initNavScroll() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.background = 'rgba(11, 13, 23, 0.95)';
        } else {
            navbar.style.padding = '16px 0';
            navbar.style.background = 'rgba(11, 13, 23, 0.85)';
        }
    });
}

// === 梦境词典 ===
function renderDreamGrid(symbols) {
    const grid = document.getElementById('dreamGrid');
    if (!grid) return;
    grid.innerHTML = symbols.map(s => `
        <div class="dream-card" data-category="${s.category}" onclick="showDreamDetail('${s.name}')">
            <div class="dream-icon">${s.icon}</div>
            <h4>${s.name}</h4>
            <p>${s.meaning.substring(0, 80)}...</p>
        </div>
    `).join('');
}

function searchDreams() {
    const query = document.getElementById('dreamSearch').value.toLowerCase();
    const filtered = dreamSymbols.filter(s => 
        s.name.includes(query) || 
        s.meaning.includes(query) || 
        s.category.includes(query)
    );
    renderDreamGrid(filtered);
}

function filterCategory(cat) {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    
    if (cat === 'all') {
        renderDreamGrid(dreamSymbols);
    } else {
        renderDreamGrid(dreamSymbols.filter(s => s.category === cat));
    }
}

function showDreamDetail(name) {
    const symbol = dreamSymbols.find(s => s.name === name);
    if (!symbol) return;
    
    // 创建模态框
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed; inset: 0; z-index: 2000;
        background: rgba(0,0,0,0.8); display: flex;
        align-items: center; justify-content: center;
        padding: 24px; animation: fadeIn 0.3s;
    `;
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    
    modal.innerHTML = `
        <div style="background: #151829; border: 1px solid #2A2D45; border-radius: 16px; padding: 40px; max-width: 560px; width: 100%; max-height: 80vh; overflow-y: auto;">
            <div style="font-size: 48px; margin-bottom: 16px;">${symbol.icon}</div>
            <h2 style="font-family: 'Noto Serif SC', serif; font-size: 28px; margin-bottom: 20px; color: #E8E8F0;">${symbol.name}</h2>
            <h4 style="color: #6C63FF; margin-bottom: 8px; font-size: 14px;">心理学含义</h4>
            <p style="color: #9A9AB0; font-size: 15px; line-height: 1.8; margin-bottom: 20px;">${symbol.meaning}</p>
            <h4 style="color: #FF6584; margin-bottom: 8px; font-size: 14px;">学术观点</h4>
            <p style="color: #9A9AB0; font-size: 14px; line-height: 1.7; margin-bottom: 24px;">${symbol.psychology}</p>
            <button onclick="this.closest('div[style]').parentElement.remove()" style="background: linear-gradient(135deg, #6C63FF, #FF6584); color: #fff; border: none; padding: 10px 24px; border-radius: 50px; cursor: pointer; font-size: 14px;">关闭</button>
        </div>
    `;
    document.body.appendChild(modal);
}

// === 名言轮播 ===
let quoteIndex = 0;
const quotes = document.querySelectorAll('.quote');

function showQuote(index) {
    quotes.forEach(q => q.classList.remove('active'));
    document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
    
    if (quotes[index]) {
        quotes[index].classList.add('active');
        document.querySelectorAll('.dot')[index]?.classList.add('active');
    }
    quoteIndex = index;
}

function startQuoteRotation() {
    setInterval(() => {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        showQuote(quoteIndex);
    }, 5000);
}

// === 平滑滚动 ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // 关闭移动端菜单
            document.querySelector('.nav-links')?.classList.remove('active');
        }
    });
});
