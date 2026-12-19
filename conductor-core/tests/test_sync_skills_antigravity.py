import importlib
import sys
from pathlib import Path
from unittest.mock import patch


def _repo_root() -> Path:
    return Path(__file__).resolve().parents[2]


def test_sync_to_antigravity(tmp_path, monkeypatch):
    repo_root = _repo_root()
    monkeypatch.syspath_prepend(str(repo_root))
    for module_name in ("scripts", "scripts.skills_manifest", "scripts.sync_skills"):
        monkeypatch.delitem(sys.modules, module_name, raising=False)

    sync_skills_module = importlib.import_module("scripts.sync_skills")
    assert Path(sync_skills_module.__file__).resolve() == repo_root / "scripts" / "sync_skills.py"

    # Route every repository and user-directory path to the synthetic fixture.
    # Exercise actual file output, independently of the implementation's write API.
    for name, value in list(vars(sync_skills_module).items()):
        if isinstance(value, Path):
            monkeypatch.setattr(sync_skills_module, name, tmp_path / name.lower())
    monkeypatch.delenv("CONDUCTOR_SYNC_REPO_ONLY", raising=False)
    monkeypatch.delenv("CONDUCTOR_ANTIGRAVITY_SKILLS", raising=False)

    fake_skill = {"name": "conductor-test", "template": "test_template", "id": "test"}
    with (
        patch.object(sync_skills_module, "load_manifest", return_value={"manifest_version": 1}),
        patch.object(sync_skills_module, "iter_skills", return_value=[fake_skill]),
        patch.object(sync_skills_module, "render_skill_content", return_value="# Test Content\n"),
        patch.object(sync_skills_module, "render_antigravity_workflow_content", return_value="# Workflow Content\n"),
        patch.object(sync_skills_module, "validate_manifest"),
    ):
        sync_skills_module.sync_skills()

    expected_local_file = sync_skills_module.ANTIGRAVITY_DIR / "conductor-test" / "SKILL.md"
    expected_global_file = sync_skills_module.ANTIGRAVITY_GLOBAL_DIR / "conductor-test.md"
    assert expected_local_file.read_bytes() == b"# Test Content\n"
    assert expected_global_file.read_bytes() == b"# Workflow Content\n"
