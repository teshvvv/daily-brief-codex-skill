"""Keyboard and contrast checks for DayPilot's opaque, solid backgrounds."""
import re


def luminance(rgb):
    def linear(channel):
        v = int(channel) / 255
        return v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    assert rgb.startswith("rgb("), rgb
    return sum(w * linear(c) for w, c in zip((.2126, .7152, .0722), re.findall(r'\d+', rgb)))


def contrast(page):
    pairs = page.evaluate("""() => {
      const pairs = []
      for (const el of document.querySelectorAll('main, main *')) {
        if (!el.getClientRects().length) continue
        const style = getComputedStyle(el)
        let parent = el
        while (getComputedStyle(parent).backgroundColor === 'rgba(0, 0, 0, 0)')
          parent = parent.parentElement
        const bg = getComputedStyle(parent).backgroundColor
        if (el.matches('select,button') || [...el.childNodes].some(n=>n.nodeType===3 && n.textContent.trim()))
          pairs.push([el.tagName, style.color, bg, 4.5])
        if (el.matches('button,select')) pairs.push(['control border',style.borderTopColor,bg,3])
        if (el.matches(':focus-visible')) pairs.push(['focus',style.outlineColor,bg,3])
      }
      return pairs
    }""")
    assert pairs
    ratios = []
    for tag, fg, bg, minimum in pairs:
        low, high = sorted([luminance(fg), luminance(bg)])
        ratio = (high + .05) / (low + .05)
        assert ratio >= minimum, (tag, fg, bg, ratio)
        if minimum == 4.5:
            ratios.append(ratio)
    return min(ratios)


def layout(page):
    assert page.evaluate("""() => {
      const hero = document.querySelector('.hero')
      const sun = getComputedStyle(hero, '::after')
      const gap = hero.getBoundingClientRect().right - hero.firstElementChild.getBoundingClientRect().right
      return document.documentElement.scrollWidth <= innerWidth &&
        (sun.display === 'none' || gap >= parseFloat(sun.width) + parseFloat(sun.right))
    }""")


def keyboard(page):
    key = page.keyboard.press
    def focused(selector):
        assert page.evaluate("""selector => {
          const el = document.activeElement
          const style = getComputedStyle(el)
          return el.matches(selector) && style.outlineStyle === 'solid' &&
            parseFloat(style.outlineWidth) >= 2
        }""", selector), selector

    assert page.get_by_role("region", name="Top priorities").count() == 1
    assert page.get_by_role("region", name="Today’s plan").count() == 1
    assert page.get_by_role("combobox", name="Scenario").count() == 1
    assert len(set(page.locator("summary").evaluate_all("els => els.map(e=>e.ariaLabel)"))) == 3
    key("Tab")
    focused("#mode")
    key("ArrowDown")
    assert "overlap" in page.inner_text("#alert")
    assert page.locator('[aria-live="polite"] #alert').is_visible()
    key("ArrowDown")
    assert "unavailable" in page.inner_text("#alert")
    key("Tab")
    focused("#reset")
    key("Enter")
    assert page.input_value("#mode") == "normal"
    key("Tab")
    focused("input")
    assert "Due 10:00" in page.locator("article").first.aria_snapshot()
    assert page.get_by_role("checkbox", name="Send the revised proofs").get_attribute("aria-describedby") == "timing-0"
    key("Tab")
    focused("summary")
    key("Enter")
    assert page.locator("details p").first.is_visible()
    contrast(page)
    key("Tab")
    focused("article:nth-child(2) input")
    key("Space")
    focused("article:nth-child(2) input")
    assert "printer invoice" in page.locator("input:focus").locator("..").inner_text()
    assert page.get_by_role("status").inner_text() == "1 of 3 complete"
    key("Space")
    focused("input")
    key("Space")
    focused("#reset")
    assert page.get_by_role("status").inner_text() == "3 of 3 complete"
    key("Enter")
    assert page.locator("article").count() == 3
