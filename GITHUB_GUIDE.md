# Student Guide to Git and GitHub for MAD 4401

[← Back to the MAD 4401 home page](README.md)

This course repository is designed so that you can either **read/run notebooks in your browser** or keep a local copy on your own computer.

You do **not** need to become a Git expert for MAD 4401. For normal course use, the three most important commands are:

```bash
git clone <repository-url>
git pull
git status
```

## 1. Git, GitHub, and Jupyter are different things

- **Git** tracks changes to files on your computer.
- **GitHub** stores a copy of a Git repository online.
- **JupyterLab** opens and runs the `.ipynb` notebooks.
- **Google Colab** and **Binder** can run course notebooks in a browser without a local Python setup.

The MAD 4401 repository lives on GitHub. When you **clone** it, Git makes a local copy on your computer. Later, **pull** gets new material from the instructor repository.

## 2. First-time setup

### Step A — Make sure Git is installed

Open a terminal and type:

```bash
git --version
```

If you see a version number, Git is installed.

### Step B — Choose a folder for the course

For example:

```bash
cd Documents
```

Useful navigation commands are:

```bash
pwd
ls
cd folder_name
cd ..
```

- `pwd` shows your current location.
- `ls` lists files and folders.
- `cd folder_name` moves into a folder.
- `cd ..` moves up one folder.

### Step C — Clone the repository

Do this **once**:

```bash
git clone https://github.com/mathguy-uf/MAD4401.git
cd MAD4401
```

You now have a local folder named `MAD4401` containing the course files.

### Step D — Set up Python and open JupyterLab

If you have not cloned the course yet, start with [Step C](#step-c--clone-the-repository).
From the `MAD4401` folder containing `requirements.txt`, **choose one** of the
three options below.

If you use Conda, skip ahead to [Anaconda or Miniconda](#anaconda-or-miniconda).
If you need to install Python, choose 3.12 to match the course notebook checks.
The macOS, Linux and Windows commands use the Python inside `.venv` directly,
so you can skip activation.

#### macOS or Linux

```bash
python3 -m venv .venv
./.venv/bin/python -m pip install -r requirements.txt
./.venv/bin/python -m jupyterlab
```

#### Windows PowerShell

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m jupyterlab
```

If Windows does not recognize `py`, use `python -m venv .venv` instead.
In either case, check `py --version` or `python --version` before creating the
environment if you have more than one version installed.

#### Anaconda or Miniconda

Use an activated course environment instead of creating a `.venv`. Run this
from the course folder in an Anaconda Prompt or a terminal where Conda works:

```bash
conda create -n mad4401 python=3.12 pip
conda activate mad4401
python -m pip install -r requirements.txt
python -m jupyterlab
```

#### Check your setup

In JupyterLab, open `module_1/01_taylor_series.ipynb` and choose its local
Python kernel. Run this in a temporary cell to check which Python it uses.

```python
import sys
print(sys.executable)
```

The path should point to the course’s `.venv` or the `mad4401` Conda environment
where you installed the packages. To stop JupyterLab, return to the terminal and
press `Ctrl+C`.

## 3. What to do on a normal class day

Return to your existing `MAD4401` folder and run `git pull`. If `requirements.txt`
changed, repeat the install command from Step D before launching JupyterLab.
Conda users should activate `mad4401` before installing packages.

Use the launch command for your environment.

- macOS/Linux: `./.venv/bin/python -m jupyterlab`.
- Windows PowerShell: `.\.venv\Scripts\python.exe -m jupyterlab`.
- Conda: run `conda activate mad4401`, then `python -m jupyterlab`.

If an operating system or Python upgrade removes the interpreter your `.venv`
used, stop JupyterLab and move the old `.venv` folder outside the repository.
Repeat Step D with the new interpreter. Keep the course folder and your notebooks.

### What does `git pull` do?

`git pull` asks GitHub for changes made since the last time you updated your local copy and brings those changes onto your computer.

It does **not** upload your work to the instructor repository.

## 4. Check the state of your local copy

At any time, type:

```bash
git status
```

If you have not edited any course files, Git will usually report that your working tree is clean.

If you have run or edited a notebook, Git may report that the `.ipynb` file has been modified. That is normal.

## 5. Protect your own notebook work

The safest habit is to make a copy before experimenting with a course notebook.

For example, instead of editing:

```text
04_fixed_point_cobwebs.ipynb
```

make a copy such as:

```text
04_fixed_point_cobwebs_jane.ipynb
```

Git can then update the original course notebook while your personal copy remains separate.

## 6. What if `git pull` says you have local changes?

Git may refuse to update a file that you have edited because it does not want to erase your work.

### Safest beginner method

1. Make a copy of any notebook containing work you want to keep.
2. Check the changed files:

```bash
git status
```

3. Restore the instructor version of a particular course file:

```bash
git restore path/to/notebook.ipynb
```

4. Then update:

```bash
git pull
```

Do **not** use `git restore` on a file containing work you have not copied elsewhere. `git restore` discards your local changes to that file.

### Another useful option: stash

If you understand what Git is doing, you can temporarily set your changes aside:

```bash
git stash
git pull
git stash pop
```

For this course, making a personal notebook copy is usually simpler.

## 7. You normally do not need `git push`

For MAD 4401, students mainly **receive** material from this repository.

- `git pull` downloads instructor updates.
- `git push` uploads commits to a remote repository.

You normally do **not** need `git push`, and students do not have permission to modify the instructor repository simply by cloning it.

## 8. Browser-only option: Google Colab

Each module page has a **Run in Colab** link.

Use this if you want to run a notebook without installing Python or Jupyter locally.

Important: running the notebook in Colab does not alter the instructor repository. If you want to keep your changes, save your own copy from Colab.

## 9. Browser-only option: Binder / JupyterLab

Each module page also has a **Launch Binder** link.

Binder creates a temporary Jupyter environment from this GitHub repository. It is useful for experimenting without installing anything.

Binder sessions are temporary. Download any work you want to keep before closing the session.

## 10. A five-minute Git practice exercise

After cloning the repository, try these commands:

```bash
cd MAD4401
git status
ls
cd module_1
ls
cd ..
git pull
```

You have now practiced the Git commands you will use most often in this course.

## 11. Vocabulary

| Term | Meaning |
|---|---|
| **repository** | A folder whose files are tracked by Git |
| **GitHub repository** | The online copy of a Git repository |
| **clone** | Make your first local copy of a repository |
| **pull** | Bring new changes from GitHub to your local copy |
| **status** | Show which local files have changed |
| **commit** | A recorded snapshot of changes in Git |
| **push** | Send local commits to a remote repository |
| **branch** | A separate line of development in Git |
| **working tree** | The files currently present in your local repository folder |

For ordinary MAD 4401 use, you mostly need **clone**, **pull**, and **status**.

## 12. Quick troubleshooting

### `git: command not found`
Git is not installed or is not available in your terminal.

### `python: command not found`
Try `python3` or `py` depending on your operating system.

### JupyterLab does not launch or a package is missing

Use the install and launch commands in [Step D](#step-d--set-up-python-and-open-jupyterlab).
Use the same environment for both commands.

### `git pull` refuses because files were modified
Use `git status`, copy any work you want to preserve, restore the instructor version of the affected course file, and then pull again.

### I only want to read or run one notebook
Use the **View notebook**, **Run in Colab**, or **Launch Binder** links on the module page. You do not need to clone the repository.

---

[← Back to the MAD 4401 home page](README.md)
