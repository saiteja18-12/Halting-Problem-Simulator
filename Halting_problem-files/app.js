/* ===========================
   Halting Problem Simulator
   app.js — All logic & animations
=========================== */

// ─── Theme Toggle ───────────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
let isDark = true;
themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeIcon.textContent = isDark ? '🌙' : '☀️';
});

// ─── Particles ──────────────────────────────────────────────
(function spawnParticles() {
  const container = document.getElementById('particles');
  const colors = ['#7c3aed','#06b6d4','#10b981','#f59e0b','#8b5cf6'];
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${Math.random()*18+10}s;
      animation-delay:${Math.random()*12}s;
    `;
    container.appendChild(p);
  }
})();

// ─── Turing Machine Hero Tape ────────────────────────────────
(function buildTape() {
  const tape = document.getElementById('heroTape');
  const symbols = ['0','1','B','0','1','1','0','B','1','0','B','0','1'];
  symbols.forEach((s, i) => {
    const cell = document.createElement('div');
    cell.className = 'tape-cell' + (i === 2 ? ' active' : '');
    cell.textContent = s;
    tape.appendChild(cell);
  });
  let idx = 2;
  setInterval(() => {
    document.querySelectorAll('.tape-cell').forEach((c,i) => c.classList.toggle('active', i===idx));
    idx = (idx + 1) % symbols.length;
  }, 600);
})();

// ─── Editor Line Numbers ─────────────────────────────────────
const codeEditor = document.getElementById('codeEditor');
const editorGutter = document.getElementById('editorGutter');
const lineCount = document.getElementById('lineCount');

function updateGutter() {
  const lines = codeEditor.value.split('\n').length;
  let html = '';
  for (let i = 1; i <= lines; i++) html += `${i}\n`;
  editorGutter.textContent = html;
  lineCount.textContent = `${lines} line${lines !== 1 ? 's' : ''}`;
  editorGutter.scrollTop = codeEditor.scrollTop;
}
codeEditor.addEventListener('input', updateGutter);
codeEditor.addEventListener('scroll', () => { editorGutter.scrollTop = codeEditor.scrollTop; });
codeEditor.addEventListener('keydown', e => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const s = codeEditor.selectionStart;
    const v = codeEditor.value;
    codeEditor.value = v.substring(0,s) + '  ' + v.substring(s);
    codeEditor.selectionStart = codeEditor.selectionEnd = s + 2;
    updateGutter();
  }
});
updateGutter();
document.getElementById('clearBtn').addEventListener('click', () => {
  codeEditor.value = '';
  updateGutter();
  resetOutput();
  document.querySelectorAll('.example-btn').forEach(b => b.classList.remove('active'));
});

// ─── Preloaded Examples ──────────────────────────────────────
const EXAMPLES = {

  // ── ❌ Infinite (Never Halt) ───────────────────────────────
  'infinite-while': `// ❌ Infinite Loop — will NEVER halt
// while(true) loops forever with no exit condition
while (true) {
  print("looping forever...");
}`,

  'infinite-goto': `// ❌ Goto Infinite Loop — will NEVER halt
// An unconditional goto creates an infinite cycle
start:
  x = x + 1;
  print("x = " + x);
  goto start;   // jumps back forever`,

  'mutual-infinite': `// ❌ Mutual Infinite Recursion — will NEVER halt
// A() calls B(), B() calls A() — no base case!
function A() {
  print("in A");
  B();
}

function B() {
  print("in B");
  A();
}

A();   // starts the infinite cycle`,

  // ── ✅ Halts (Finite / Decidable) ─────────────────────────
  'finite-for': `// ✅ Finite Loop — halts after exactly 10 iterations
// The bound i < 10 is a fixed constant → always terminates
for (i = 0; i < 10; i++) {
  print("iteration " + i);
}
print("done!");`,

  'nested-loops': `// ✅ Nested Loops — halts after 25 iterations total
// Both loops have fixed numeric bounds → always terminates
for (i = 0; i < 5; i++) {
  for (j = 0; j < 5; j++) {
    print("[" + i + "," + j + "]");
  }
}
print("All done!");`,

  'countdown': `// ✅ Countdown — halts when n reaches 0
// n starts at 10 and strictly decreases each step
n = 10;
while (n > 0) {
  print("Countdown: " + n);
  n = n - 1;
}
print("Liftoff!");`,

  'bubble-sort': `// ✅ Bubble Sort — ALWAYS halts in exactly 15 comparisons
// Outer loop: 6 iterations (literal). Inner loop: 5 iterations (literal).
// Fixed bounds → total steps never change regardless of array content.
array = [5, 3, 8, 1, 9, 2];
for (i = 0; i < 6; i++) {
  for (j = 0; j < 5; j++) {
    if (array[j] > array[j + 1]) {
      temp         = array[j];
      array[j]     = array[j + 1];
      array[j + 1] = temp;
    }
  }
}
print(array);   // always reached — program halts`,

  // ── ⚠️ Undecidable (Cannot Determine) ────────────────────
  'recursive': `// ⚠️ Recursive Factorial — undecidable in general
// Halts for n >= 0, but a static analyzer cannot always verify this
function factorial(n) {
  if (n <= 1) {
    return 1;
  }
  return n * factorial(n - 1);
}
result = factorial(5);
print(result);`,

  'collatz': `// ⚠️ Collatz Conjecture — undecidable!
// Believed to always reach 1, but NEVER mathematically proven
// This is a genuine open problem in mathematics
x = readInput();
while (x != 1) {
  if (x % 2 == 0) {
    x = x / 2;
  } else {
    x = 3 * x + 1;
  }
}
print("Reached 1!");`,

  'ackermann': `// ⚠️ Ackermann Function — grows astronomically fast
// Terminates for all non-negative integers, but
// its depth of recursion is not primitive recursive
function ackermann(m, n) {
  if (m == 0) {
    return n + 1;
  } else if (n == 0) {
    return ackermann(m - 1, 1);
  } else {
    return ackermann(m - 1, ackermann(m, n - 1));
  }
}
result = ackermann(3, 4);
print(result);`,

  'input-loop': `// ⚠️ Input-Dependent Loop — undecidable without knowing input
// Termination depends entirely on the value the user provides
x = readInput();
if (x > 0) {
  while (x != 42) {
    x = readInput();
    print("Waiting for 42, got " + x);
  }
  print("Got 42 — halting!");
} else {
  while (true) {
    print("Negative input — infinite loop!");
  }
}`
};

document.querySelectorAll('.example-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-example');
    codeEditor.value = EXAMPLES[key] || '';
    updateGutter();
    resetOutput();
    document.querySelectorAll('.example-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ─── Halting Analyzer ───────────────────────────────────────
const RESULT = { HALTS: 'halts', NO_HALT: 'no-halt', UNDECIDABLE: 'undecidable' };

function analyzeCode(code) {
  const lines = code.split('\n');
  const highlights = [];
  const traceSteps = [];
  let result, explanation;
  const metrics = {};

  const stripped = code.replace(/\/\/[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();

  // ── Pattern: Detect obvious infinite loops ──
  const infinitePatterns = [
    /while\s*\(\s*true\s*\)/i,
    /while\s*\(\s*1\s*\)/i,
    /for\s*\(\s*;+\s*\)/,
    /loop\s*forever/i,
    /repeat\s*forever/i,
    /goto\s+\w+/i,         // goto label → treated as infinite
    /while\s*\(\s*\)\s*\{/,// while() {} with empty condition
  ];
  // Matches: for(init; var < NUMBER, for(init; var < NUMBER - var, for(init; var < NUMBER + var, etc.
  const finiteForPattern = /for\s*\([^;]+;\s*[a-z_]\w*\s*[<>!=]=?\s*[\d][\d\s\-\+\*\/\w]*;[^)]+\)/i;
  const whileCondPattern  = /while\s*\(([^)]+)\)/g;
  const functionPattern   = /function\s+(\w+)\s*\(([^)]*)\)/g;
  const recursionPattern  = /(\w+)\s*\([^)]*\)\s*{[\s\S]*?\1\s*\(/g;
  const readInputPattern  = /readInput|getInput|input\(\)|scanf|cin|readline/i;

  traceSteps.push({ type:'info', msg:'Starting static analysis...' });
  traceSteps.push({ type:'info', msg:`Parsed <strong>${lines.length}</strong> lines of code` });

  // Check empty
  if (!stripped) {
    return {
      result: RESULT.HALTS,
      explanation: 'The program is empty. An empty program trivially halts immediately — there is nothing to execute.',
      highlights: [],
      traceSteps: [{ type:'ok', msg:'Empty program detected — <strong>halts immediately</strong>' }],
      metrics: { complexity: 'O(1)', loops: 0, functions: 0 }
    };
  }

  let loopCount = 0;
  let funcCount = 0;
  let infiniteFound = false;
  let finiteForFound = false;
  let hasUnboundedWhile = false;
  let hasRecursion = false;
  let hasReadInput = false;

  // Check for reading external input
  if (readInputPattern.test(stripped)) {
    hasReadInput = true;
    traceSteps.push({ type:'warn', msg:'Detected <strong>external input</strong> — behavior depends on runtime values' });
  }

  // Scan for infinite patterns
  infinitePatterns.forEach(pat => {
    const m = stripped.match(pat);
    if (m) {
      infiniteFound = true;
      loopCount++;
      const lineIdx = lines.findIndex(l => pat.test(l));
      highlights.push({ tag:'loop', label: m[0].substring(0,28), line: lineIdx >= 0 ? lineIdx+1 : '?' });
      traceSteps.push({ type:'error', msg:`Found obvious <strong>infinite loop</strong>: <code>${m[0]}</code>` });
    }
  });

  // Scan for finite for-loops
  const forMatches = [...stripped.matchAll(/for\s*\(([^)]+)\)/gi)];
  forMatches.forEach(m => {
    loopCount++;
    const lineIdx = lines.findIndex(l => /for\s*\(/.test(l));
    highlights.push({ tag: 'loop', label: `for(${m[1].substring(0,20)}...)`, line: lineIdx >= 0 ? lineIdx+1 : '?' });
    if (finiteForPattern.test(m[0])) {
      finiteForFound = true;
      traceSteps.push({ type:'ok', msg:`Found bounded <strong>for-loop</strong>: <code>${m[0].substring(0,40)}</code>` });
    } else {
      hasUnboundedWhile = true;
      traceSteps.push({ type:'warn', msg:`Found potentially unbounded <strong>for-loop</strong>` });
    }
  });

  // Scan for while loops (non-infinite)
  let wm;
  whileCondPattern.lastIndex = 0;
  while ((wm = whileCondPattern.exec(stripped)) !== null) {
    const cond = wm[1].trim();
    if (!/^(true|1)$/i.test(cond)) {
      loopCount++;
      const lineIdx = lines.findIndex(l => /while\s*\(/.test(l));
      highlights.push({ tag:'condition', label:`while(${cond.substring(0,20)})`, line: lineIdx >= 0 ? lineIdx+1 : '?' });
      if (hasReadInput || /readInput|input/.test(cond)) {
        hasUnboundedWhile = true;
        traceSteps.push({ type:'warn', msg:`While condition <code>${cond}</code> depends on <strong>external input</strong>` });
      } else {
        hasUnboundedWhile = true;
        traceSteps.push({ type:'warn', msg:`While condition <code>${cond}</code> — termination <strong>uncertain</strong>` });
      }
    }
  }

  // Scan for functions
  let fm;
  functionPattern.lastIndex = 0;
  while ((fm = functionPattern.exec(stripped)) !== null) {
    funcCount++;
    highlights.push({ tag:'function', label:`function ${fm[1]}()`, line: lines.findIndex(l => l.includes(`function ${fm[1]}`)) + 1 });
    traceSteps.push({ type:'info', msg:`Found function declaration: <strong>${fm[1]}(${fm[2]})</strong>` });
  }

  // Check recursion (simple: function calls itself)
  const funcNames = [...stripped.matchAll(/function\s+(\w+)/gi)].map(m => m[1]);
  let hasMutualInfinite = false;

  // Build a call-graph for each function
  const callGraph = {};
  funcNames.forEach(fn => {
    const fnMatch = stripped.match(new RegExp(`function\\s+${fn}\\s*\\([^)]*\\)\\s*\\{([\\s\\S]*?)\\}`, ''));
    const body = fnMatch ? fnMatch[1] : '';
    callGraph[fn] = funcNames.filter(other => other !== fn && new RegExp(`\\b${other}\\s*\\(`).test(body));
  });

  funcNames.forEach(fn => {
    const body = stripped.split(new RegExp(`function\\s+${fn}`))[1] || '';
    const callCount = (body.match(new RegExp(`\\b${fn}\\s*\\(`, 'g')) || []).length;
    if (callCount > 0) {
      hasRecursion = true;
      highlights.push({ tag:'loop', label:`${fn}() — recursive`, line: lines.findIndex(l => l.includes(`function ${fn}`)) + 1 || '?' });
      traceSteps.push({ type:'warn', msg:`Detected <strong>recursive call</strong> inside <code>${fn}</code>` });
    }
  });

  // Detect mutual infinite recursion: A→B and B→A, and neither has a guard/base-case
  // Simple heuristic: two functions each calling the other, no `if` in either body, no `return <literal>`
  funcNames.forEach(fn => {
    (callGraph[fn] || []).forEach(callee => {
      if ((callGraph[callee] || []).includes(fn)) {
        // fn and callee are mutually recursive
        const fnMatch = stripped.match(new RegExp(`function\\s+${fn}\\s*\\([^)]*\\)\\s*\\{([\\s\\S]*?)\\}`));
        const calleeMatch = stripped.match(new RegExp(`function\\s+${callee}\\s*\\([^)]*\\)\\s*\\{([\\s\\S]*?)\\}`));
        const fnBody = fnMatch ? fnMatch[1] : '';
        const calleeBody = calleeMatch ? calleeMatch[1] : '';
        const hasBaseCase = /if\s*\(|return\s+\d|return\s+[a-z]/i.test(fnBody) || /if\s*\(|return\s+\d|return\s+[a-z]/i.test(calleeBody);
        if (!hasBaseCase) {
          hasMutualInfinite = true;
          infiniteFound = true;   // escalate to definite non-halt
          highlights.push({ tag:'loop', label:`${fn}() ↔ ${callee}() — mutual ∞`, line: '?' });
          traceSteps.push({ type:'error', msg:`Detected <strong>mutual infinite recursion</strong>: <code>${fn}</code> ↔ <code>${callee}</code> with no base case` });
        }
      }
    });
  });

  // Detect strictly-decreasing while loop (e.g. n = n - 1 inside while(n > 0))
  // This is a strong halting signal even without a for-loop
  let hasDecreasingWhile = false;
  const decreasingPattern = /while\s*\(([^)]+)\)[\s\S]*?(?:n|i|x|counter)\s*=\s*\1|while\s*\([^)]+>\s*0\)[\s\S]*?(?:n|i|x|counter)\s*[-+]=\s*1/;
  // Simpler: look for while(X > 0) or while(X > K) paired with X = X - 1
  const whileDecr = /while\s*\(\s*(\w+)\s*>\s*\d+\s*\)/g;
  let wdm;
  whileDecr.lastIndex = 0;
  while ((wdm = whileDecr.exec(stripped)) !== null) {
    const varName = wdm[1];
    // Check body contains varName = varName - 1  OR  varName--  OR  varName -= 1
    if (new RegExp(`${varName}\\s*=\\s*${varName}\\s*-\\s*1|${varName}--\\s|${varName}\\s*-=\\s*1`).test(stripped)) {
      hasDecreasingWhile = true;
      traceSteps.push({ type:'ok', msg:`Found <strong>strictly-decreasing while</strong>: <code>while(${varName} > ...) ${varName} = ${varName} - 1</code> — terminates` });
    }
  }

  metrics.loops = loopCount;
  metrics.functions = funcCount;

  // ── Decision Logic ──
  traceSteps.push({ type:'info', msg:'Running termination analysis...' });

  if (infiniteFound && !hasReadInput) {
    result = RESULT.NO_HALT;
    explanation = hasMutualInfinite
      ? 'The program contains mutual infinite recursion — two functions call each other with no base case or exit condition. This creates an infinite call chain and the program will never halt.'
      : /goto/i.test(stripped)
        ? 'The program uses an unconditional goto statement that jumps back to an earlier label. This creates an infinite loop with no way to exit — the program will never halt.'
        : 'The program contains an unconditional infinite loop (e.g., while(true) or while(1)). This pattern guarantees the program will never halt. The condition is always true with no way to break out, making termination impossible.';
    metrics.complexity = 'O(∞)';
    traceSteps.push({ type:'error', msg:'<strong>VERDICT:</strong> Infinite execution detected — program does NOT halt' });
  } else if (!infiniteFound && !hasUnboundedWhile && !hasRecursion && loopCount === 0) {
    result = RESULT.HALTS;
    explanation = 'The program contains no loops or recursion. It executes a fixed sequence of statements and will always terminate in finite time. This is a decidable case — a finite straight-line program always halts.';
    metrics.complexity = 'O(n)';
    traceSteps.push({ type:'ok', msg:'<strong>VERDICT:</strong> No loops or recursion — program <strong>halts</strong> in finite steps' });
  } else if (hasDecreasingWhile && !infiniteFound && !hasRecursion && !hasReadInput) {
    result = RESULT.HALTS;
    explanation = 'The program uses a while-loop with a strictly-decreasing variable (e.g., n = n - 1) against a positive bound. Each iteration brings the variable closer to the exit condition — the loop must terminate in a finite number of steps.';
    metrics.complexity = 'O(n)';
    traceSteps.push({ type:'ok', msg:'<strong>VERDICT:</strong> Strictly-decreasing loop — program <strong>halts</strong>' });
  } else if (finiteForFound && !infiniteFound && !hasUnboundedWhile && !hasRecursion && !hasReadInput) {
    result = RESULT.HALTS;
    explanation = 'The program contains only bounded for-loops with clear numeric limits. Each loop will execute a finite, deterministic number of times and terminate. This is a decidable case by simple bound analysis.';
    metrics.complexity = 'O(n²)';
    traceSteps.push({ type:'ok', msg:'<strong>VERDICT:</strong> Bounded loops found — program <strong>halts</strong>' });
  } else if (hasRecursion && !hasReadInput && !infiniteFound) {
    result = RESULT.UNDECIDABLE;
    explanation = 'The program uses recursion. While some recursive programs clearly terminate (e.g., factorial with a shrinking argument), general recursive programs cannot be fully analyzed statically. This is flagged as undecidable because termination depends on data values and call depth that a static analyzer cannot always verify.';
    metrics.complexity = 'Unknown';
    traceSteps.push({ type:'warn', msg:'<strong>VERDICT:</strong> Recursive program — <strong>undecidable</strong> in general' });
  } else if (hasReadInput || hasUnboundedWhile) {
    result = RESULT.UNDECIDABLE;
    explanation = 'The program\'s behavior depends on runtime input values or has while-loops with complex conditions. Without knowing the actual inputs, it is impossible to determine statically whether the program terminates. By Turing\'s theorem, no general algorithm can decide this — it is a true instance of undecidability.';
    metrics.complexity = 'Unknown';
    traceSteps.push({ type:'warn', msg:'<strong>VERDICT:</strong> Runtime-dependent — <strong>undecidable</strong> (Turing 1936)' });
  } else {
    result = RESULT.UNDECIDABLE;
    explanation = 'The analysis could not conclusively determine whether this program halts. The code contains patterns too complex for static heuristic analysis. Per the Halting Problem theorem, no general algorithm can solve this — the undecidable result is the correct and honest answer.';
    metrics.complexity = 'Unknown';
    traceSteps.push({ type:'warn', msg:'<strong>VERDICT:</strong> Cannot determine — <strong>undecidable</strong>' });
  }

  return { result, explanation, highlights, traceSteps, metrics };
}

// ─── UI Helpers ──────────────────────────────────────────────
function resetOutput() {
  document.getElementById('resultPlaceholder').classList.remove('hidden');
  document.getElementById('resultContent').classList.add('hidden');
  document.getElementById('traceSteps').innerHTML = '<div class="trace-empty">Run the simulation to see execution steps.</div>';
  document.getElementById('highlightsList').innerHTML = '<div class="trace-empty">Analysis highlights will appear here.</div>';
  document.getElementById('traceBadge').textContent = '';
  const rc = document.getElementById('resultCard');
  rc.style.borderColor = '';
}

function renderResult(analysis) {
  const { result, explanation, highlights, traceSteps, metrics } = analysis;

  const configs = {
    [RESULT.HALTS]: {
      emoji:'✅', status:'Program Halts', cssClass:'halts', borderColor:'rgba(16,185,129,0.4)'
    },
    [RESULT.NO_HALT]: {
      emoji:'❌', status:'Program Does Not Halt', cssClass:'no-halt', borderColor:'rgba(239,68,68,0.4)'
    },
    [RESULT.UNDECIDABLE]: {
      emoji:'⚠️', status:'Cannot Determine (Undecidable)', cssClass:'undecidable', borderColor:'rgba(245,158,11,0.4)'
    }
  };
  const cfg = configs[result];

  // Result badge
  document.getElementById('resultEmoji').textContent = cfg.emoji;
  document.getElementById('resultStatus').textContent = cfg.status;
  document.getElementById('resultBadge').className = `result-badge ${cfg.cssClass}`;
  document.getElementById('resultExplanation').textContent = explanation;

  // Metrics
  const metricsEl = document.getElementById('resultMetrics');
  metricsEl.innerHTML = `
    <div class="metric">Loops: <strong>${metrics.loops}</strong></div>
    <div class="metric">Functions: <strong>${metrics.functions}</strong></div>
    <div class="metric">Complexity: <strong>${metrics.complexity}</strong></div>
  `;

  // Show result content
  document.getElementById('resultPlaceholder').classList.add('hidden');
  document.getElementById('resultContent').classList.remove('hidden');
  const rc = document.getElementById('resultCard');
  rc.style.borderColor = cfg.borderColor;

  // Render trace steps with animation delay
  const traceEl = document.getElementById('traceSteps');
  traceEl.innerHTML = '';
  document.getElementById('traceBadge').textContent = `${traceSteps.length} steps`;
  traceSteps.forEach((step, i) => {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = `trace-step step-${step.type}`;
      const typeIcon = { info:'ℹ', warn:'⚠', error:'✗', ok:'✓' }[step.type] || 'ℹ';
      el.innerHTML = `<span class="step-num">${typeIcon}</span><span class="step-msg">${step.msg}</span>`;
      traceEl.appendChild(el);
      traceEl.scrollTop = traceEl.scrollHeight;
    }, i * 130);
  });

  // Render highlights
  const hlEl = document.getElementById('highlightsList');
  hlEl.innerHTML = '';
  if (highlights.length === 0) {
    hlEl.innerHTML = '<div class="trace-empty">No specific constructs highlighted.</div>';
  } else {
    highlights.forEach((h, i) => {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'highlight-item';
        el.innerHTML = `
          <span class="hi-tag ${h.tag}">${h.tag.toUpperCase()}</span>
          <span class="hi-code">${h.label}</span>
          <span class="hi-line">line ${h.line}</span>
        `;
        hlEl.appendChild(el);
      }, i * 100 + 200);
    });
  }
}

// ─── Run Button ───────────────────────────────────────────────
const runBtn = document.getElementById('runBtn');
runBtn.addEventListener('click', () => {
  const code = codeEditor.value.trim();
  if (!code) {
    codeEditor.focus();
    codeEditor.placeholder = '⚠️ Please enter some code first...';
    setTimeout(() => {
      codeEditor.placeholder = '// Enter your pseudo-code here...\n// Example:\nwhile (true) {\n    print(\'looping\');\n}';
    }, 2000);
    return;
  }

  // Button loading state
  runBtn.classList.add('running');
  runBtn.innerHTML = '<span class="run-icon">⏳</span><span>Analyzing...</span>';
  runBtn.disabled = true;

  setTimeout(() => {
    const analysis = analyzeCode(code);
    renderResult(analysis);

    runBtn.classList.remove('running');
    runBtn.innerHTML = '<span class="run-icon">▶</span><span>Run Simulation</span>';
    runBtn.disabled = false;
  }, 900);
});

// ─── Smooth scrolling for anchor links ───────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const el = document.querySelector(a.getAttribute('href'));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ─── Initial gutter update ────────────────────────────────────
updateGutter();
