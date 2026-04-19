# 🔁 Halting Problem Simulator

> An interactive, educational web application that simulates the **Halting Problem** — one of the most fundamental concepts in **Theory of Computation** and **Computer Science**.


---

## 📖 What Is the Halting Problem?

The **Halting Problem**, proven undecidable by **Alan Turing in 1936**, asks:

> *Given any program `P` and an input `I`, can we always determine whether `P` will eventually stop (halt) or run forever?*

Turing proved using a **proof by contradiction** that **no general algorithm can ever solve this** for all possible programs. This was the first mathematical proof of an **undecidable problem**, and it has profound implications for computer science, mathematics, and software engineering.

---

## 🎯 About This Project

This simulator is a **100% client-side** educational web app that uses **static analysis heuristics** to classify pseudo-code programs into one of three categories:

| Result | Meaning |
|--------|---------|
| ✅ **Program Halts** | The program is proven to terminate in finite steps |
| ❌ **Does Not Halt** | An obvious infinite loop or cycle is detected |
| ⚠️ **Cannot Determine** | The case is too complex — flagged as Undecidable |

> ⚠️ **Important:** This is a simulation using pattern matching, NOT a real halting problem solver. A real, general solver is mathematically proven to be impossible (Turing, 1936).

---

## ✨ Features

- 🖊️ **Code Editor** with line numbers and Tab-key support
- ▶️ **Run Simulation** button with animated loading state
- 🔍 **Step-by-Step Execution Trace** with animated steps
- 🎯 **Analysis Highlights** — detects loops, functions, and recursion
- 📚 **Theory Explanation Panel** — student-friendly explanations
- 🌙 **Dark / Light Mode** toggle
- 📱 **Responsive Design** — works on mobile and desktop
- ✨ **Floating particle animations** and Turing Machine visual

---

## 🧪 Preloaded Examples (11 Total)

Examples are organised into **3 categories**, each on its own row:

### ❌ Infinite (Never Halt)
| Example | Description |
|---------|-------------|
| `while(true)` | Unconditional infinite loop |
| `goto loop` | Unconditional goto — creates infinite cycle |
| `Mutual Recursion ∞` | A() calls B(), B() calls A() — no base case |

### ✅ Halts (Decidable)
| Example | Description |
|---------|-------------|
| `Finite for` | `for(i=0; i<10; i++)` — bounded, always terminates |
| `Nested Loops` | Two nested `for` loops with literal bounds |
| `Countdown` | `while(n > 0) { n = n - 1 }` — strictly decreasing |
| `Bubble Sort` | Two fixed-bound `for` loops — always terminates in O(n²) |

### ⚠️ Undecidable (Cannot Determine)
| Example | Description |
|---------|-------------|
| `Factorial` | Recursive — static analyzer cannot verify termination |
| `Collatz` | Open math problem — unproven whether it always reaches 1 |
| `Ackermann` | Terminates but recursion depth is not primitive recursive |
| `Input Loop` | Behavior depends entirely on runtime input |

---

## 🧠 Analyzer Logic

The simulator uses the following **heuristics** to classify code:

```
1. Infinite Patterns Detected → ❌ Does Not Halt
   - while(true), while(1), for(;;)
   - goto <label>  (unconditional jump)
   - Mutual recursion with NO base case (A→B→A)

2. Finite / Decidable → ✅ Halts
   - No loops, no recursion (straight-line code)
   - for-loops with numeric literal bounds (e.g. i < 10)
   - Strictly-decreasing while loops (n = n - 1, while n > 0)

3. Undecidable → ⚠️ Cannot Determine
   - Recursion (cannot statically verify depth)
   - Loops conditioned on external input (readInput())
   - While loops with non-trivial / non-decreasing conditions
```

---

## 🚀 Getting Started

### Run Locally (No install needed)

Simply open the `index.html` file in any modern browser:

```
halting-problem-simulator/
│
├── index.html      ← Open this in your browser
├── style.css       ← All styles (CSS variables, dark/light mode)
├── app.js          ← All logic (analyzer, animations, UI)
└── README.md       ← You are here
```

**Option 1 — Direct open:**
```
Double-click index.html
```

**Option 2 — With a local server (recommended):**
```bash
# Using Python
python -m http.server 5500

# Using Node.js
npx serve .
```
Then visit `http://localhost:5500`

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--accent` | `#7c3aed` (purple) | Primary brand color |
| `--accent2` | `#06b6d4` (cyan) | Secondary / code highlights |
| `--green` | `#10b981` | Halts result |
| `--red` | `#ef4444` | Does Not Halt result |
| `--yellow` | `#f59e0b` | Undecidable result |
| Font (UI) | Inter | Body text |
| Font (Code) | JetBrains Mono | Code editor, trace |

---

## 🏗️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic structure |
| **Vanilla CSS** | Styling, dark/light mode, animations |
| **Vanilla JavaScript** | Analyzer logic, UI updates, animations |
| **Google Fonts** | Inter + JetBrains Mono |

> No frameworks, no build tools, no backend — pure HTML/CSS/JS.

---

## 📐 Project Structure

```
app.js
├── Theme Toggle
├── Particle Animation
├── Turing Machine Tape (hero visual)
├── Code Editor (line numbers, Tab support)
├── EXAMPLES object (11 preloaded examples)
├── analyzeCode()
│   ├── Infinite pattern detection
│   ├── Finite for-loop detection
│   ├── Strictly-decreasing while detection
│   ├── Function & recursion detection
│   ├── Mutual infinite recursion detection
│   └── Decision logic → HALTS / NO_HALT / UNDECIDABLE
├── renderResult() — animates trace steps & highlights
└── Run button handler
```

---

## 🎓 Educational Context

This project is designed for students studying:

- **Theory of Computation** (CS/IT undergraduate courses)
- **Formal Languages and Automata**
- **Computability and Complexity**

### Key Concepts Demonstrated

| Concept | How It's Shown |
|---------|----------------|
| Halting Problem | Core simulator result |
| Turing's Proof | Theory panel explanation |
| Undecidability | ⚠️ result with detailed explanation |
| Real-world impact | Theory panel — antivirus, program verification |
| Gödel's Incompleteness | Mentioned in theory section |

---

## 📚 Further Reading

- [Halting Problem — Wikipedia](https://en.wikipedia.org/wiki/Halting_problem)
- [Alan Turing — On Computable Numbers (1936)](https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf)
- [Undecidable Problems — Stanford Encyclopedia](https://plato.stanford.edu/entries/computability/)
- [Collatz Conjecture](https://en.wikipedia.org/wiki/Collatz_conjecture)
- [Ackermann Function](https://en.wikipedia.org/wiki/Ackermann_function)

---

## 👨‍💻 Author

Built as an **educational project** exploring undecidability in Theory of Computation.  
Inspired by **Alan Turing's** landmark 1936 proof.

---

## 📄 License

This project is open for **educational use**.  
Feel free to use, modify, and share for learning purposes.

---

> *"The question of whether a program will halt is, in general, undecidable."*  
> — **Alan Turing, 1936**
