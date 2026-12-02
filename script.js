const menuButton = document.getElementById('menuButton');
const siteNav = document.getElementById('siteNav');

if (menuButton && siteNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const courseModules = {
  module1Resources: [
    {
      number: '01',
      title: 'Taylor Series and Error',
      description: 'Taylor polynomials, Lagrange remainder, error bounds, and choosing a degree for a target tolerance.',
      path: 'module_1/01_taylor_series.ipynb',
    },
    {
      number: '02',
      title: 'Numerical Error and Floating-Point Arithmetic',
      description: 'Finite-digit arithmetic, fl notation, chopping, rounding, IEEE-754, ULPs, and cancellation.',
      path: 'module_1/02_floating_point_and_error.ipynb',
    },
    {
      number: '03',
      title: 'Bisection Method and Supporting Theorems',
      description: 'IVT, Rolle and uniqueness ideas, the bisection algorithm, error bounds, and iteration counts.',
      path: 'module_1/03_bisection_method.ipynb',
    },
    {
      number: '04',
      title: 'Fixed-Point Iteration and Cobweb Diagrams',
      description: 'Fixed-point iteration, convergence hypotheses, derivative bounds, and cobweb diagrams.',
      path: 'module_1/04_fixed_point_cobwebs.ipynb',
    },
    {
      number: '05',
      title: "Newton's Method",
      description: 'Tangent-line iteration plus divergence, cycling, and multiple-root convergence examples.',
      path: 'module_1/05_newton_method.ipynb',
    },
    {
      number: '06',
      title: 'Big-O, Order, and Rate of Convergence',
      description: 'Big-O notation, linear and quadratic convergence, asymptotic constants, and observed order.',
      path: 'module_1/06_order_of_convergence.ipynb',
    },
  ],

  module2Resources: [
    {
      number: '01',
      title: 'Lagrange Interpolation, Uniqueness, and Error',
      description: 'Lagrange basis polynomials, uniqueness, degree at most n, and interpolation error.',
      path: 'module_2/01_lagrange_interpolation.ipynb',
    },
    {
      number: '02',
      title: 'Degree-10 LIP vs. Degree-10 Taylor',
      description: 'Compare two degree-10 approximations of 1/(1+x²) on [-1, 1] and inspect their errors.',
      path: 'module_2/02_lip_vs_taylor.ipynb',
    },
    {
      number: '03',
      title: 'Newton Divided Differences',
      description: 'Build and evaluate Newton-form interpolation using a divided-difference table.',
      path: 'module_2/03_newton_divided_differences.ipynb',
    },
    {
      number: '04',
      title: "Neville's Method",
      description: 'Construct the recursive Neville table step by step and connect it to the unique interpolant.',
      path: 'module_2/04_neville_method.ipynb',
    },
    {
      number: '05',
      title: 'Least-Squares Best Fit and Normal Equations',
      description: 'Normal equations, constrained models, residual sums of squares, and R² model comparison.',
      path: 'module_2/05_least_squares_best_fit.ipynb',
    },
    {
      number: '06',
      title: 'Numerical Differentiation',
      description: 'Forward, backward, and centered differences plus differentiation of an interpolating polynomial.',
      path: 'module_2/06_numerical_differentiation.ipynb',
    },
    {
      number: '07',
      title: 'Riemann Sums',
      description: 'Left, right, and midpoint rules with geometric visualization and convergence behavior.',
      path: 'module_2/07_riemann_sums.ipynb',
    },
    {
      number: '08',
      title: "Trapezoidal and Simpson's Rules",
      description: 'Single and composite quadrature rules, error bounds, and choosing n for a target accuracy.',
      path: 'module_2/08_trapezoidal_simpson.ipynb',
    },
    {
      number: '09',
      title: 'Lagrange Interpolation at Chebyshev Roots',
      description: "Sara Pollock's examples in Python: compare equal, random, and Chebyshev nodes, explore Runge error, and see what the roots minimize. Suggested after Sections 1–2.",
      path: 'module_2/09_chebyshev_interpolation.ipynb',
    },
  ],

  module3Resources: [
    {
      number: '00',
      title: 'IVP Foundations: Lipschitz, Existence/Uniqueness, and Well-Posedness',
      description: 'Lipschitz conditions, existence and uniqueness, perturbations, and well-posedness.',
      path: 'module_3/00_ivp_foundations.ipynb',
    },
    {
      number: '01',
      title: 'Direction Fields and Autonomous ODEs',
      description: 'Direction fields, equilibria, stability, basins of attraction, and phase-line behavior.',
      path: 'module_3/01_direction_fields_autonomous_odes.ipynb',
    },
    {
      number: '02',
      title: "Euler's Method",
      description: 'Derive Euler geometrically, implement it, compare with exact solutions, and reuse Euler data.',
      path: 'module_3/02_euler_method.ipynb',
    },
    {
      number: '03',
      title: "Error in Euler's Method",
      description: 'One-step defect, local truncation error, global error, and first-order convergence.',
      path: 'module_3/03_euler_error.ipynb',
    },
    {
      number: '04',
      title: 'Taylor Methods of Orders 2, 3, and 4',
      description: 'Taylor methods of orders 2, 3, and 4 with local truncation error and convergence studies.',
      path: 'module_3/04_taylor_methods.ipynb',
    },
    {
      number: '05',
      title: 'Runge–Kutta Methods: RK2 and RK3',
      description: 'Improved Euler, midpoint RK2, Heun RK3, and numerical order comparisons.',
      path: 'module_3/05_rk2_rk3.ipynb',
    },
    {
      number: '06',
      title: 'Classical RK4',
      description: 'The four-stage RK4 method, a full worked step, and fourth-order convergence.',
      path: 'module_3/06_rk4.ipynb',
    },
    {
      number: '07',
      title: 'Adaptive RK23 and Comparison of All Methods',
      description: 'Brin-style adaptive RK23 plus a common-IVP comparison of all major methods in the course.',
      path: 'module_3/07_rk23_and_method_comparison.ipynb',
    },
  ],
};

function notebookLinks(path) {
  const encodedPath = path
    .split('/')
    .map(encodeURIComponent)
    .join('/');

  return {
    github: `https://github.com/mathguy-uf/MAD4401/blob/main/${encodedPath}`,
    colab: `https://colab.research.google.com/github/mathguy-uf/MAD4401/blob/main/${encodedPath}`,
    binder: `https://mybinder.org/v2/gh/mathguy-uf/MAD4401/main?urlpath=lab/tree/${encodedPath}`,
  };
}

const interactiveLabs = {
  'module_1/02_floating_point_and_error.ipynb': 'float',
  'module_3/00_ivp_foundations.ipynb': 'unique',
  'module_3/04_taylor_methods.ipynb': 'stages',
  'module_1/01_taylor_series.ipynb': 'taylor',
  'module_2/03_newton_divided_differences.ipynb': 'tables',
  'module_2/04_neville_method.ipynb': 'tables',
  'module_2/05_least_squares_best_fit.ipynb': 'least',
  'module_3/07_rk23_and_method_comparison.ipynb': 'adaptive',
  'module_1/03_bisection_method.ipynb': 'bisection',
  'module_1/04_fixed_point_cobwebs.ipynb': 'fixed',
  'module_1/05_newton_method.ipynb': 'newton',
  'module_1/06_order_of_convergence.ipynb': 'newton',
  'module_2/01_lagrange_interpolation.ipynb': 'interp',
  'module_2/02_lip_vs_taylor.ipynb': 'interp',
  'module_2/06_numerical_differentiation.ipynb': 'diff',
  'module_2/07_riemann_sums.ipynb': 'quad',
  'module_2/08_trapezoidal_simpson.ipynb': 'quad',
  'module_2/09_chebyshev_interpolation.ipynb': 'interp',
  'module_3/01_direction_fields_autonomous_odes.ipynb': 'slope',
  'module_3/02_euler_method.ipynb': 'euler',
  'module_3/03_euler_error.ipynb': 'euler',
  'module_3/05_rk2_rk3.ipynb': 'stages',
  'module_3/06_rk4.ipynb': 'stages',
};
const practiceLinks = {
  bisection: ['calculation','debug'], newton: ['calculation','debug'], fixed: ['calculation'], float: ['calculation'], tables: ['calculation','debug'], least: ['calculation'], diff: ['calculation','convergence'], quad: ['calculation','debug','convergence'], slope: ['phase'], unique: ['phase'], euler: ['calculation','debug','convergence'], stages: ['calculation','debug','convergence']
};
const practiceNames = {phase:'Classify equilibria',calculation:'Hand calculation',debug:'Find the mistake',convergence:'Measure convergence'};
const topicByNotebook = {
 'module_1/02_floating_point_and_error.ipynb':'errors','module_1/03_bisection_method.ipynb':'bisection','module_1/04_fixed_point_cobwebs.ipynb':'fixed','module_1/05_newton_method.ipynb':'newton',
 'module_2/03_newton_divided_differences.ipynb':'divided','module_2/04_neville_method.ipynb':'neville','module_2/05_least_squares_best_fit.ipynb':'least','module_2/06_numerical_differentiation.ipynb':'difference','module_2/08_trapezoidal_simpson.ipynb':'simpson',
 'module_3/02_euler_method.ipynb':'euler','module_3/03_euler_error.ipynb':'lte','module_3/04_taylor_methods.ipynb':'taylor','module_3/05_rk2_rk3.ipynb':'heun','module_3/06_rk4.ipynb':'rk4'
};
function practiceActions(resource) {
  const lab=interactiveLabs[resource.path],topic=topicByNotebook[resource.path];
  const modes=(practiceLinks[lab]||[]).filter(mode=>mode!=='calculation'||topic).filter(mode=>mode!=='debug'||['newton','bisection','divided','simpson','euler','heun','lte'].includes(topic)).filter(mode=>mode!=='convergence'||['difference','simpson','trap','euler','lte','heun','rk4'].includes(topic));
  return modes.map(mode=>'<a href="practice/'+(topic?'?topic='+topic:'')+'#'+mode+'">'+practiceNames[mode]+'</a>').join('');
}
function makeResourceCard(resource) {
  const links = notebookLinks(resource.path);
  const card = document.createElement('article');

  card.className = 'resource-card';
  card.innerHTML = `
    <div class="resource-top">
      <span class="chapter">${resource.number}</span>
      <span class="available-label">LESSON</span>
    </div>
    <h3>${resource.title}</h3>
    <p>${resource.description}</p>
    <div class="notebook-actions lesson-actions">
      ${interactiveLabs[resource.path] ? `<a class="lesson-primary" href="labs/#${interactiveLabs[resource.path]}">Explore &amp; check understanding →</a>` : ""}
      <a href="${links.github}">Read lesson &amp; code</a>
    </div>
    ${practiceActions(resource) ? `<details class="run-options"><summary>Practice independently</summary><div class="notebook-actions">${practiceActions(resource)}</div></details>` : ""}
    <details class="run-options"><summary>Run Python (optional)</summary>
      <div class="notebook-actions"><a href="${links.colab}">Google Colab</a>
      <a href="${links.binder}">Binder / JupyterLab</a></div>
    </details>
  `;

  return card;
}

Object.entries(courseModules).forEach(([containerId, resources]) => {
  const container = document.getElementById(containerId);

  if (!container) {
    return;
  }

  resources.forEach((resource) => {
    container.appendChild(makeResourceCard(resource));
  });
});


try {
  const state = JSON.parse(localStorage.getItem("mad4401-lab-progress-v1") || "{}");
  const valid = [...new Set(Object.values(interactiveLabs))];
  const done = Array.isArray(state.done) ? valid.filter(id => state.done.includes(id)) : [];
  const progress = document.getElementById("course-progress");
  const resume = document.getElementById("resume-lab");
  if (progress) progress.textContent = done.length + " of " + valid.length + " labs marked complete in this browser (optional, not graded).";
  if (resume && valid.includes(state.last)) {
    resume.href = "labs/#" + state.last;
    resume.textContent = "Resume last lab →";
  }
} catch (_) { /* Optional local storage is unavailable. */ }
