"""Execute the actual CSL workflow step against isolated repository fixtures."""

import os
import shutil
import subprocess
import sys
from pathlib import Path

import pytest
import yaml

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts" / "validate_docs.py"
BASH = shutil.which("bash")
pytestmark = pytest.mark.skipif(BASH is None, reason="The workflow uses Bash on Ubuntu")


def run_csl_step(tmp_path):
    assert BASH is not None
    workflow = yaml.safe_load((ROOT / ".github/workflows/docs-lint.yml").read_text(encoding="utf-8"))
    step = next(
        step for step in workflow["jobs"]["csl-validate"]["steps"] if step.get("name") == "Validate CSL-JSON files"
    )
    scripts = tmp_path / "scripts"
    scripts.mkdir(exist_ok=True)
    shutil.copyfile(SCRIPT, scripts / "validate_docs.py")
    env = dict(os.environ)
    env["PATH"] = str(Path(sys.executable).parent) + os.pathsep + env.get("PATH", "")
    return subprocess.run(
        [BASH, "-e", "-c", step["run"]],  # noqa: S603 - Checked-in workflow; fixture paths are never interpolated.
        cwd=tmp_path,
        env=env,
        text=True,
        capture_output=True,
        check=False,
    )


def test_csl_step_treats_spaces_and_quotes_as_literal_paths(tmp_path):
    directory = tmp_path / "CSL's examples with spaces"
    directory.mkdir()
    (directory / "paper's notes.csl.json").write_text(
        '{"references": [{"id": "example", "type": "article-journal"}]}', encoding="utf-8"
    )
    # CSL-only execution must not replace or weaken the separate full-docs gate.
    (tmp_path / "README.md").write_text("---\nunclosed frontmatter\n", encoding="utf-8")
    result = run_csl_step(tmp_path)
    assert result.returncode == 0, result.stdout + result.stderr
    assert "Checked 1 CSL-JSON files" in result.stdout

    full = subprocess.run(
        [sys.executable, str(SCRIPT)],  # noqa: S603 - Fixed interpreter/script; no fixture-derived arguments.
        cwd=tmp_path,
        text=True,
        capture_output=True,
        check=False,
    )
    assert full.returncode != 0
    assert "Frontmatter not properly closed" in full.stdout


@pytest.mark.parametrize(
    ("content", "message"),
    [
        ("{broken", "Invalid JSON"),
        ("{}", "Missing 'references' array"),
        ('{"references": "not an array"}', "'references' should be an array"),
        ('{"references": [{}]}', "Missing 'id' field"),
    ],
)
def test_csl_step_rejects_invalid_content(tmp_path, content, message):
    (tmp_path / "invalid ' reference.csl.json").write_text(content, encoding="utf-8")
    result = run_csl_step(tmp_path)
    assert result.returncode != 0
    assert message in result.stdout
    assert "invalid ' reference.csl.json" in result.stdout


def test_csl_step_accepts_repository_without_reference_files(tmp_path):
    result = run_csl_step(tmp_path)
    assert result.returncode == 0, result.stdout + result.stderr
    assert "Checked 0 CSL-JSON files" in result.stdout
