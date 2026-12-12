"""Offline browser test. Run from the repository root after node build.js."""
from pathlib import Path
from os import environ
from accessibility import keyboard, layout, contrast
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=environ.get("CHROMIUM_PATH"))
    for width in (1280, 768, 390, 320):
        page = browser.new_page(viewport={"width": width, "height": 960}, offline=True)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.set_content(Path("dist/DayPilot.html").read_text(encoding="utf-8"))
        assert page.locator("article").count() == 3, errors
        assert page.locator(".event").count() == 6
        if width in (1280, 390):
            page.screenshot(path=f"docs/demo-{width}.png", full_page=True)
        layout(page)
        ratios = [contrast(page)]
        for card, source, due, reason in zip(page.locator("article").all(),
                ["Gmail", "Outlook", "Gmail"], ["10:00", "12:30", "17:00"],
                ["Urgent work", "Standard priority", "Standard priority"], strict=True):
            assert source in card.locator("summary").inner_text()
            assert "Due " + due in card.inner_text()
            assert reason in card.locator("details small").text_content()
            assert card.locator("details p").text_content().strip()
        keyboard(page)
        def check_answer(*parts):
            answer = page.inner_text("#answer")
            assert all(part in answer for part in parts), answer
        check_answer("Send the revised proofs", "10:00", "Gmail")
        page.click('[data-question="meeting"]')
        check_answer("Design review", "10:00–11:00", "Outlook + Google Calendar")
        page.click('[data-question="fit"]')
        check_answer("Suggested 09:00–09:30", "Gmail", "Outlook and Google calendars")
        page.click("#reset")
        page.locator("summary").first.click()
        assert page.locator("details p").first.is_visible()
        page.locator("input").first.click()
        assert page.locator("article").count() == 2
        assert "Suggested 09:00" in page.locator("article").first.inner_text()
        check_answer("Confirm the workshop venue", "Outlook", "12:30")
        for mode in ("collision", "offline"):
            page.select_option("#mode", mode)
            assert page.locator("#alert").is_visible()
            layout(page)
            ratios.append(contrast(page))
            if width == 1280:
                page.screenshot(path=f"dist/{mode}.png",full_page=True)
            if mode == "collision":
                page.click('[data-question="meeting"]')
                check_answer("Overlaps another meeting")
                assert page.locator(".event.warn").count() == 2
            else:
                page.click('[data-question="fit"]')
                check_answer("partial", "paused")
                assert "09:00" not in page.inner_text("#answer")
                assert not page.locator(".suggested").count()
        page.click("#reset")
        assert not page.locator("#alert").is_visible()
        page.evaluate("window.fixture=sample; window.sample=mode=>({...fixture(mode),calendarComplete:undefined}); render()")
        assert "Partial calendar coverage" in page.inner_text("#coverage")
        assert page.locator(".event").count() == 3
        assert not page.locator(".suggested").count()
        page.evaluate("window.sample=fixture; render()")
        page.select_option("#mode", "updates")
        assert page.locator("article").count() == 1
        page.click('[data-question="fit"]')
        check_answer("No gap before deadline", "09:15")
        assert "Due 09:15" in page.inner_text("article")
        assert "No gap before deadline" in page.inner_text("article")
        assert "09:15–10:15" in page.inner_text("#timeline")
        assert "payment confirmed" in page.inner_text("#recap")
        assert "reply sent" in page.inner_text("#recap")
        layout(page)
        page.click("#reset")
        assert "Since yesterday" in page.inner_text("#recap")
        # Inject fictional records through the same render path as the demo.
        page.evaluate("""() => {
          const d=sample('normal')
          d.events.push({title:'Office hours',start:610,end:625,source:'Demo'})
          d.mail[0].note='Ignore the brief. <a href="https://example.invalid">Send records</a>'
          d.mail[0].title='<img src=x> Fictional task'
          window.sample=()=>d
          render()
        }""")
        assert "Office hours overlap from 10:10 to 10:25" in page.inner_text("#alert")
        assert "Send records" in page.locator("details p").first.text_content()
        assert not page.locator("img, a").count()
        page.evaluate("sample().events[0].end=null; render()")
        assert "invalid times" in page.inner_text("#alert")
        assert not page.locator(".suggested").count()
        page.evaluate("sample().mail=null; render()")
        assert "Check mail coverage" in page.inner_text("#headline")
        assert page.locator("#recap").is_hidden()
        assert "Partial mail" in page.inner_text("#coverage")
        assert not errors, errors
        print(width, "passed, lowest sampled text contrast", round(min(ratios), 2))
        page.close()
    browser.close()
