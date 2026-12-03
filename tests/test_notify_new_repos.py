import importlib.util
import io
import json
import os
import unittest
from pathlib import Path
from unittest import mock
from urllib.error import HTTPError


SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "notify-new-repos.py"
SPEC = importlib.util.spec_from_file_location("notify_new_repos", SCRIPT)
notify_new_repos = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(notify_new_repos)


class GhListReposTests(unittest.TestCase):
    def test_retries_with_github_token_if_notify_token_is_rejected(self):
        response = io.BytesIO(json.dumps([{"name": "public-repo"}]).encode())
        unauthorized = HTTPError(
            "https://api.github.com/users/hdmanoach/repos",
            401,
            "Unauthorized",
            {},
            None,
        )
        with (
            mock.patch.dict(
                os.environ,
                {"NOTIFY_TOKEN": "invalid", "GITHUB_TOKEN": "valid"},
            ),
            mock.patch.object(
                notify_new_repos.urllib.request,
                "urlopen",
                side_effect=[unauthorized, response],
            ) as urlopen,
            mock.patch("sys.stderr", new_callable=io.StringIO) as stderr,
        ):
            repos = notify_new_repos.gh_list_repos()

        self.assertEqual(repos, [{"name": "public-repo"}])
        self.assertEqual(
            urlopen.call_args_list[0].args[0].get_header("Authorization"),
            "Bearer invalid",
        )
        self.assertEqual(
            urlopen.call_args_list[1].args[0].get_header("Authorization"),
            "Bearer valid",
        )
        self.assertIn("Private repositories may not be included", stderr.getvalue())

    def test_reports_rejected_token_when_no_fallback_is_available(self):
        unauthorized = HTTPError(
            "https://api.github.com/users/hdmanoach/repos",
            401,
            "Unauthorized",
            {},
            None,
        )
        with (
            mock.patch.dict(os.environ, {"NOTIFY_TOKEN": "invalid"}, clear=True),
            mock.patch.object(
                notify_new_repos.urllib.request,
                "urlopen",
                side_effect=unauthorized,
            ),
        ):
            with self.assertRaisesRegex(RuntimeError, "Check or remove the NOTIFY_TOKEN"):
                notify_new_repos.gh_list_repos()


if __name__ == "__main__":
    unittest.main()
