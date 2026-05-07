// ============ i18n + theme ============
const root = document.documentElement;
const LANG_KEY = "yrf-lang";
const THEME_KEY = "yrf-theme";

function applyLang(lang) {
  root.setAttribute("data-lang", lang);
  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.classList.toggle("active", b.dataset.langSet === lang);
  });
  document.querySelectorAll("[data-en-placeholder]").forEach(el => {
    el.placeholder = el.getAttribute(`data-${lang}-placeholder`) || el.placeholder;
  });
  try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
}
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  document.querySelectorAll(".theme-toggle button").forEach(b => {
    b.classList.toggle("active", b.dataset.themeSet === theme);
  });
  try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
}
const initLang = (() => {
  try { const s = localStorage.getItem(LANG_KEY); if (s) return s; } catch (_) {}
  return (navigator.language || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
})();
applyLang(initLang);
applyTheme(localStorage.getItem(THEME_KEY) || "light");

document.querySelectorAll(".lang-toggle button").forEach(btn =>
  btn.addEventListener("click", () => applyLang(btn.dataset.langSet)));
document.querySelectorAll(".theme-toggle button").forEach(btn =>
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeSet)));

// ============ Historian ============
const HISTORIAN = {
  "why-yellow": {
    q: { en: `Why is the Yellow River so unstable?`, zh: `为什么黄河如此不稳定？` },
    a: {
      en: [
        `<strong>Three coupled factors.</strong> Each by itself would be a normal river problem; together they make the Yellow River uniquely difficult.`,
        `<div class="quoted">First — the loess plateau. Wind-blown soil deposited over millennia, vertical and friable, erodes catastrophically when forested cover is lost. Almost all the river's sediment comes from a single ~640,000 km² zone.</div>`,
        `<div class="quoted">Second — the gradient profile. The river drops sharply from the loess plateau into the flat North China Plain. Sediment-rich water hits a near-zero slope; deposition is intense and continuous; the channel raises faster than the surrounding plain. The river becomes a "hanging river" — physically above its floodplain.</div>`,
        `<div class="quoted">Third — climate. The North China monsoon delivers most of the annual rainfall in a few summer months. A flood pulse on a hanging-river channel is the worst possible combination.</div>`,
        `<strong>The historical addition:</strong> deforestation of the loess plateau, accelerating from Han onward, dramatically increased sediment load over the 2000+ years that follow. Some of the river's modern instability is anthropogenic in origin.`
      ],
      zh: [
        `<strong>三个耦合因素。</strong>单看任何一个都只是常见的河流问题；合起来才使黄河格外难治。`,
        `<div class="quoted">第一 · 黄土高原。千万年沉积的风成黄土，垂直、易碎、一旦失去植被便剧烈侵蚀。几乎所有黄河泥沙都来自这一约 64 万平方公里的区域。</div>`,
        `<div class="quoted">第二 · 坡降剖面。河水从黄土高原骤降至平坦的华北平原。富沙水流遇到近乎零的坡度 —— 沉积猛烈而持续，河床抬升快于两岸地面。河流变成"<em>悬河</em>"，实际高出其泛滥平原。</div>`,
        `<div class="quoted">第三 · 气候。华北季风把全年大部分降水集中在夏季的几个月。一波洪峰落在已经"悬"起来的河道上 —— 是最糟的组合。</div>`,
        `<strong>历史叠加：</strong>自汉以降黄土高原的森林砍伐，使两千年来泥沙负荷大幅上升。当代黄河的部分不稳定，归根结底是<em>人为</em>的。`
      ]
    }
  },
  hydraulic: {
    q: { en: `Was Wittfogel right or wrong about the hydraulic state?`, zh: `魏复古的"水利—国家"论到底是对是错？` },
    a: {
      en: [
        `<strong>Both — at different scales.</strong> The honest answer is that Wittfogel got the structural intuition right and the deterministic conclusion wrong.`,
        `<div class="quoted">What he got right: large-scale hydraulic management does correlate with bureaucratic, centralizing tendencies. The grain-tax-canal-corvée complex really does become more elaborate where rivers are harder. The intuition is not absurd; it is a reasonable structural observation.</div>`,
        `<div class="quoted">What he got wrong: he treated correlation as causation, then over-extended the causation into a deterministic law of "Oriental despotism." Modern scholarship (Mark Elvin, Pierre-Étienne Will, Bin Wong) has shown that local hydraulic management often happened without strong central states; that strong central states often emerged for non-hydraulic reasons (frontier defense, war); and that some "hydraulic" empires were considerably less despotic than less-hydraulic ones in the same era.</div>`,
        `<div class="quoted">The reverse-causality problem: a state that exists for other reasons (war, conquest) <em>then</em> finds itself good at hydraulics. The bureaucratic apparatus enabled by frontier-defense taxation can be redeployed to dike-building. The "hydraulic empire" may be a side-effect of "frontier empire," not its cause.</div>`,
        `<strong>The platform's policy:</strong> we treat the hydraulic-state link as a real but probabilistic relationship — neither rejecting the structural argument nor endorsing the deterministic conclusion. See Module III for both sides side-by-side.`
      ],
      zh: [
        `<strong>都对，也都错 —— 在不同尺度上。</strong>诚实的回答是：魏复古结构性直觉对，决定性结论错。`,
        `<div class="quoted">对的部分：大规模水利管理确实与官僚化、集权化倾向相关。在河流更难治的地方，"<em>粮—税—运—役</em>"复合体确实更精细。这个直觉并不荒谬，是合理的结构观察。</div>`,
        `<div class="quoted">错的部分：他把相关性当成因果，又把这一因果扩大为"<em>东方专制</em>"的决定性规律。当代学界（Mark Elvin、Pierre-Étienne Will、王国斌）已显示：地方水利常常在不强的中央国家下进行；强中央国家常因非水利原因（边防、战争）出现；一些"水利"帝国比同时代低水利化的政体反而<em>不那么</em>专制。</div>`,
        `<div class="quoted">反向因果问题：因其他原因（战争、征服）已存在的国家，<em>之后</em>发现自己擅长水利。由边防赋税建立的官僚体系，可被调度来筑堤。所谓"水利帝国"，可能是"边疆帝国"的<em>副产品</em>，而非其原因。</div>`,
        `<strong>本平台的处理：</strong>把水利—国家关联当作<em>真实但概率性</em>的关系 —— 既不否定结构性论证，也不背书决定性结论。详见第 III 章并陈两面。`
      ]
    }
  },
  "why-walls": {
    q: { en: `Why did Chinese dynasties build so many walls?`, zh: `为什么中国王朝建了这么多道墙？` },
    a: {
      en: [
        `<strong>Wrong starting question.</strong> The interesting question is not "why did they build walls" but "<em>under what conditions was the wall the rational answer?</em>" Walls are expensive. They appeared when other answers were more expensive.`,
        `<div class="quoted">Three other answers existed. Aggressive expansion (Han, Tang) — push the frontier so far that no fortified line is needed. Cosmopolitan integration (Tang) — bring the steppe in by trade and intermarriage. Tribute payment (Song) — buy stability with annual silver and silk.</div>`,
        `<div class="quoted">When all three become too costly, walls become rational. Han and Sui built early systems precisely when expansion exceeded sustainable cost. Ming returned to walls (1450–1640) after diplomatic and military alternatives had failed.</div>`,
        `<div class="quoted">A wall is not a wall in isolation. The Ming "Great Wall" is actually a defense-in-depth system: garrison cities, signal towers, supply roads, prefecture-level rapid-response forces, and a militarized frontier civilian population. The visible bricks are the cheapest part.</div>`,
        `<strong>The Qing solution shows the alternative.</strong> The Manchu Qing — itself a frontier polity — solved the problem by <em>becoming</em> the frontier. They ruled Inner Asia and China simultaneously. After 1644, the wall stopped being maintained. The 2000-year wall question ended through political integration, not engineering.`
      ],
      zh: [
        `<strong>问错了起点。</strong>有趣的问题不是"<em>为什么建墙</em>"，而是"<em>在什么条件下，墙是理性的回答？</em>"墙很贵，它出现在<em>其他答案更贵</em>的时刻。`,
        `<div class="quoted">另外有三种答案。主动外扩（汉、唐） —— 把边境推得足够远，以至于无需筑线防御。世界主义整合（唐） —— 通过贸易与通婚把草原"带进来"。岁币（宋） —— 用年度银绢买稳定。</div>`,
        `<div class="quoted">当三种答案都变得过贵，墙才变得理性。汉与隋建造早期长城，正是在外扩开支超过可持续水平之时。明代回到长城（1450–1640），是在外交与军事的替代都失败之后。</div>`,
        `<div class="quoted">墙不是独立的墙。明代的"长城"实际上是一整套<em>纵深防御</em>系统：卫所、烽燧、补给驿道、府级快速反应、军籍化的边境平民。可见的砖体是其中最便宜的一部分。</div>`,
        `<strong>清的方案显示了另一种可能。</strong>满清本身是边疆政体 —— 它通过<em>成为</em>边境本身解决了问题：同时统治内亚与中国。1644 之后长城基本停止维护。两千年的"墙"问题，最终通过政治整合而非工程被终结。`
      ]
    }
  },
  "dynasty-cycle": {
    q: { en: `Is the dynastic cycle real or just narrative storytelling?`, zh: `王朝循环是真的，还是只是叙事？` },
    a: {
      en: [
        `<strong>Both, partially. The structural pattern is real; the narrative formula is exaggerated.</strong>`,
        `<div class="quoted">Real part: across Han, Tang, Song, Ming, Qing, you can document a genuine pattern of low-population founding → growth → demographic ceiling → fiscal stress → compound crisis → collapse. The pattern is not invented; it is visible in tax registers, household counts, granary records, and grain prices. Pre-modern Malthusian dynamics combined with extractive bureaucracy do produce something like this rhythm.</div>`,
        `<div class="quoted">Exaggerated part: traditional Chinese historiography fits the messy reality into a moralized template (虛實得失·治乱循环) that reads <em>backward</em> — every dynasty's collapse is retroactively narrated as moral failure of the late emperors. Modern scholarship is more skeptical of this moralized layer.</div>`,
        `<div class="quoted">The honest framing: cycles are visible <em>statistically</em> at the dynasty-scale level. The same data does not tell a clean moral story. Many dynastic ends are <em>contingent</em> on specific events (a flood, a frontier breach, a succession crisis) — the underlying stress is real but the timing is not deterministic.</div>`,
        `<strong>Compare carefully.</strong> Other agrarian civilizations (Roman empire, Byzantine, Mughal, Ottoman) show similar long-cycle patterns under similar Malthusian-extractive conditions. So the cycle is partly a feature of the political-ecological category, not unique to China — and not predictive of the future.`
      ],
      zh: [
        `<strong>都是 —— 部分如此。结构图案真实；叙事套语夸张。</strong>`,
        `<div class="quoted">真实的部分：从汉、唐、宋、明、清，确实可以记录出"<em>低人口立国 → 增长 → 人口上限 → 财政紧张 → 复合危机 → 崩溃</em>"的图案。它不是发明出来的；它在赋税册、户口、仓储、粮价里清晰可见。前现代的马尔萨斯动力学加上汲取性官僚制，确实会产生类似的节律。</div>`,
        `<div class="quoted">夸张的部分：传统中国史学把混沌现实塞进一个道德化模板（治乱循环）<em>倒着读</em> —— 每朝崩溃都被追溯地叙述为末代君主的德性败坏。当代学界对这一层"<em>道德化叙事</em>"持更怀疑的态度。</div>`,
        `<div class="quoted">诚实的表述：循环在<em>统计</em>层面、在王朝尺度上可见。同一组数据并不讲一个干净的道德故事。许多王朝的终局都<em>偶然</em>地系于具体事件（一次洪水、一次边境突破、一次继承危机） —— 底层压力真实，时间点并非决定。</div>`,
        `<strong>谨慎地比较。</strong>其他农耕文明（罗马、拜占庭、莫卧儿、奥斯曼）在相似的马尔萨斯—汲取条件下展示了相似的长周期。所以这个循环部分是<em>政治—生态类别</em>的特征，不是中国独有 —— 也不能用以预测未来。`
      ]
    }
  },
  "north-stereotype": {
    q: { en: `Why do Chinese stereotypes about "northerners" exist?`, zh: `为什么会有关于"北方人"的刻板印象？` },
    a: {
      en: [
        `<strong>Stereotypes are caricatures of structural differences.</strong> The differences they reference are sometimes real, but the caricature reads them backward — as character traits rather than as adaptations.`,
        `<div class="quoted">The structural differences are real. North China has been: more militarized (because of frontier proximity), more centralized (because of hydraulic and frontier coupling), more agrarian-monocultural (millet-wheat-sorghum, less diverse than southern rice-fish-mulberry-silk economies), and more politically central (capitals were here for most of imperial history).</div>`,
        `<div class="quoted">These structural facts produce <em>predictable</em> behavioral statistics — more household-level militarization, more lineage-level political ambition, less mercantile household economics — at the population level. They do <em>not</em> predict any individual northerner.</div>`,
        `<div class="quoted">The stereotype error is to read the population statistic as a personal character trait. "Northerners are blunt," "southerners are clever" — these abstractions strip away the institutional adaptations that produced the patterns and replace them with quasi-biological essentialism. It is the same error structure as European stereotypes about Mediterranean vs Northern peoples.</div>`,
        `<strong>The platform's stance:</strong> structural differences are studied; biological or character-essentialist conclusions are explicitly rejected (Guardrail 3). Differences in ecology and institution adapt the people who live there; the people remain individuals.`
      ],
      zh: [
        `<strong>刻板印象是结构差异的<em>漫画版本</em>。</strong>它所指的差异有时真实存在，但漫画把它<em>读反了</em> —— 把适应性当成了"性格"。`,
        `<div class="quoted">结构差异是真实的。北中国一直是：更军事化（因临边）、更集权化（因水利与边防耦合）、农业更单一（粟—麦—高粱，缺少南方"<em>稻—鱼—桑—丝</em>"那样的多样性）、政治上更中心（多数帝制时期首都在此）。</div>`,
        `<div class="quoted">这些结构事实，<em>在群体层面</em>产生可预测的行为统计 —— 户级军事化更多、宗族级政治野心更多、商业型家庭经济更少。它们<em>不</em>预测任何具体的北方人。</div>`,
        `<div class="quoted">刻板印象的错误，在于把<em>群体统计</em>读成<em>个人性格</em>。"北方人粗"、"南方人精"—— 这些抽象抹掉了产生这些模式的<em>制度性适应</em>，并以一种半生物本质论的东西替换之。这与欧洲对地中海人 vs 北方人的刻板印象，是同一种错误结构。</div>`,
        `<strong>本平台的立场：</strong>研究结构差异；明确拒绝生物或性格本质论的结论（边界条款第 3 条）。生态与制度的差异塑造了在其中生活的人；人本身仍是个体。`
      ]
    }
  }
};

const stream = document.getElementById("historian-stream");
function pushMsg(role, en, zh) {
  const msg = document.createElement("div");
  msg.className = "msg" + (role === "user" ? " user" : "");
  msg.innerHTML = `
    <div class="role">${role === "user"
      ? `<span lang="en">You</span><span lang="zh">你</span>`
      : `<span lang="en">Historian</span><span lang="zh">史家</span>`}</div>
    <div class="bubble">
      <div lang="en">${en}</div>
      <div lang="zh">${zh}</div>
    </div>
  `;
  stream.appendChild(msg);
  stream.scrollTo({ top: stream.scrollHeight, behavior: "smooth" });
}
function answer(key) {
  const item = HISTORIAN[key];
  if (!item) return;
  pushMsg("user", item.q.en, item.q.zh);
  setTimeout(() => {
    const wrap = arr => arr.map(p => p.startsWith("<div") ? p : `<p>${p}</p>`).join("");
    pushMsg("historian", wrap(item.a.en), wrap(item.a.zh));
  }, 320);
}
document.querySelectorAll(".historian-pill").forEach(p =>
  p.addEventListener("click", () => answer(p.dataset.q)));

document.getElementById("historian-send").addEventListener("click", sendCustom);
document.getElementById("historian-input").addEventListener("keydown", e => {
  if (e.key === "Enter") sendCustom();
});
function sendCustom() {
  const input = document.getElementById("historian-input");
  const text = input.value.trim();
  if (!text) return;
  pushMsg("user", text, text);
  input.value = "";
  const t = text.toLowerCase();
  let key = null;
  if (/(yellow river|sediment|loess|flood|hanging river|bed elevation)/.test(t) || /黄河|泥沙|黄土|洪|悬河|改道/.test(text)) key = "why-yellow";
  else if (/(wittfogel|hydraulic|despotism|centraliz|oriental)/.test(t) || /魏复古|水利|集权|专制|东方/.test(text)) key = "hydraulic";
  else if (/(wall|great wall|frontier|garrison|cavalry)/.test(t) || /长城|边疆|卫所|骑兵/.test(text)) key = "why-walls";
  else if (/(dynasty|dynastic cycle|mandate|cycle of history|peasant rebellion)/.test(t) || /王朝|循环|天命|起义|周期/.test(text)) key = "dynasty-cycle";
  else if (/(north.*stereotype|northerner|southerner|character|regional)/.test(t) || /北方人|南方人|刻板|地域|性格/.test(text)) key = "north-stereotype";

  if (key) {
    setTimeout(() => {
      const item = HISTORIAN[key];
      const wrap = arr => arr.map(p => p.startsWith("<div") ? p : `<p>${p}</p>`).join("");
      pushMsg("historian", wrap(item.a.en), wrap(item.a.zh));
    }, 320);
  } else {
    setTimeout(() => {
      pushMsg("historian",
        `<p>To give a useful answer rather than a generic one, tell me <strong>which variable</strong> (river · agriculture · state · frontier · cycle · culture) and <strong>which period</strong> you are asking about. Civilization-scale claims about North China require explicit guardrails — see Module IX.</p>`,
        `<p>为给出一个有用而非泛泛的回答，请告诉我你问的是<strong>哪一个变量</strong>（河 · 农业 · 国家 · 边疆 · 循环 · 文化）以及<strong>哪一段时期</strong>。关于北中国的文明尺度论断需要明示的边界条款 —— 详见第 IX 章。</p>`
      );
    }, 320);
  }
}

// ============ Reveal on scroll ============
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
}, { rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll(".section-head, .eco-feature, .crop, .state-list li, .dyn, .phase, .culture-cell, .compare-cell, .guardrails-list li, .link-feature").forEach(el => {
  el.classList.add("fade-in");
  io.observe(el);
});
