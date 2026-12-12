"""Optional smoke test. Run from the repository root after node build.js."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which("chromium"))
    for width in (1280, 390):
        page = browser.new_page(viewport={"width": width, "height": 960}, offline=True)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.set_content(Path("dist/DayPilot.html").read_text(encoding="utf-8"))
        assert page.locator("article").count() == 3, errors
        assert page.locator(".event").count() == 6
        page.screenshot(path=f"docs/demo-{width}.png", full_page=True)
        page.keyboard.press("Tab")
        assert page.locator("#mode").evaluate("e=>e===document.activeElement")
        page.locator("summary").first.click()
        assert page.locator("details p").first.is_visible()
        page.locator("input").first.click()
        assert page.locator("article").count() == 2
        assert "Suggested 09:00" in page.locator("article").first.inner_text()
        for mode in ("collision", "offline"):
            page.select_option("#mode", mode)
            assert page.locator("#alert").is_visible()
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            if width == 1280:
                page.screenshot(path=f"dist/{mode}.png",full_page=True)
            if mode == "collision":
                assert page.locator(".event.warn").count() == 2
            else:
                assert not page.locator(".suggested").count()
        page.click("#reset")
        assert not page.locator("#alert").is_visible()
        page.evaluate("add(document.querySelector('main'),'p','<img src=x onerror=alert(1)>')")
        assert not page.locator("img").count()
        assert not errors, errors
        print(width, "passed")
        page.close()
    browser.close()
