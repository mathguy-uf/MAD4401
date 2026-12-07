# MAD 4401 — Numerical Analysis

This repository contains student-facing course resources for **MAD 4401: Numerical Analysis** at the University of Florida.

The repository is organized as a guided set of modules rather than a file archive. Each module page walks through the material in order and links directly to executable notebooks.

## Course website

The primary student interface is the GitHub Pages course site:

**https://mathguy-uf.github.io/MAD4401/**

Students should normally begin there rather than browsing the repository file tree.

## Interactive numerical labs

[Open the browser-based numerical labs](https://mathguy-uf.github.io/MAD4401/labs/) to predict, experiment, inspect numerical tables, and explain results before opening Python. Each lab connects the Rule of Four representations.

## Active practice terminal

[Open the Practice Terminal](https://mathguy-uf.github.io/MAD4401/practice/) for phase-line classification, randomized hand calculations, error diagnosis and log-log convergence experiments. All activities are ungraded and run in the browser.

## Final exam review

[Open the cumulative final exam review](https://mathguy-uf.github.io/MAD4401/review/) for a topic map,
practice across all three modules, worked solutions, and links to the lecture
notebooks and Runge–Kutta notes. A [printable PDF](review/MAD4401_Final_Exam_Review.pdf) is also available.

## Start here

New to Git, GitHub, Jupyter, Colab, or Binder?

See **[START_HERE.md](START_HERE.md)** for the short course setup and **[GITHUB_GUIDE.md](GITHUB_GUIDE.md)** for the detailed student Git guide.

## Course modules

| Module | Topic | Status | Start |
|---|---|---|---|
| **Module 1** | Foundations, Error, and Root Finding | **Available** | **[Start Module 1](module_1/README.md)** |
| **Module 2** | Approximation, Interpolation, and Numerical Calculus | **Available** | **[Start Module 2](module_2/README.md)** |
| **Module 3** | Initial-Value Problems and Numerical ODEs | **Available** | **[Start Module 3](module_3/README.md)** |

## Three ways to use notebooks

Every module offers the same three options:

1. **View on GitHub** — read the notebook and saved output.
2. **Run in Colab** — execute one notebook in Google Colab.
3. **Launch Binder** — open the repository in a temporary JupyterLab environment.

For repeated local use, [clone the repository](GITHUB_GUIDE.md#step-c--clone-the-repository) once, then follow the [Python and JupyterLab setup](GITHUB_GUIDE.md#step-d--set-up-python-and-open-jupyterlab) for your operating system. Reuse the same course environment when you return.

For normal course use, the most important Git commands are:

```bash
git clone https://github.com/mathguy-uf/MAD4401.git
git pull
git status
```

Students normally need `git pull`, not `git push`.

## Current material

### Module 1

1. Taylor Series and Error
2. Numerical Error and Floating-Point Arithmetic
3. Bisection Method and Supporting Theorems
4. Fixed-Point Iteration and Cobweb Diagrams
5. Newton's Method
6. Big-O, Order, and Rate of Convergence

### Module 2

1. Lagrange Interpolation, Uniqueness, and Error
2. Degree-10 LIP vs. Degree-10 Taylor
3. Newton Divided Differences
4. Neville's Method
5. Least-Squares Best Fit and Normal Equations
6. Numerical Differentiation
7. Riemann Sums
8. Trapezoidal and Simpson's Rules
9. [Lagrange Interpolation at Chebyshev Roots](module_2/09_chebyshev_interpolation.ipynb) — interactive extension of Sara Pollock's examples; suggested after Sections 1–2.

### Module 3

0. IVP Foundations: Lipschitz, Existence/Uniqueness, and Well-Posedness
1. Direction Fields and Autonomous ODEs
2. Euler's Method
3. Error in Euler's Method
4. Taylor Methods of Orders 2, 3, and 4
5. Runge–Kutta Methods: RK2 and RK3
6. Classical RK4
7. Adaptive RK23 and Comparison of All Methods

The [geometric Runge–Kutta lecture notes](module_3/notes/README.md) are available
as PDF slides and editable LaTeX, with links from the RK2 and RK4 notebooks.

## References

The course notebooks use **Eric Sullivan's [_Numerical Methods: An Inquiry-Based Approach with Python_](https://numericalmethodssullivan.github.io/)**, **Leon Q. Brin's [_Tea Time Numerical Analysis_](https://lqbrin.github.io/tea-time-numerical/)**, and **Burden & Faires, _Numerical Analysis_** as references for computational presentation, notation, algorithms, and error analysis.

---

**Department of Mathematics — University of Florida**  
Course materials by Dr. Harrington.

