#!/usr/bin/env python3
"""Replicate the Design System space Code-dropdown generation
(pageScript.ts cssFor/jsFor + card/tile/swatch/type/space loops)
from the space source, and write each dropdown's exact code to
the GitHub repo src/component-code/<section>/<slug>/."""
import json, re, sys, pathlib, html as htmlmod
from html.parser import HTMLParser

SPACE = pathlib.Path.home() / "workspace/ts-spaces/design-system/client/src"
REPO = pathlib.Path.home() / "workspace/design-system-storybook"
OUT = REPO / "src/component-code"

markup_ts = (SPACE / "pageMarkup.ts").read_text()
markup = json.loads(markup_ts[markup_ts.index("=") + 1:].strip().rstrip(";"))
css_src = (SPACE / "theme.css").read_text()
script_src = (SPACE / "pageScript.ts").read_text()

# ---------- JS_BLOCKS ----------
i = script_src.index("var JS_BLOCKS = [") + len("var JS_BLOCKS = [")
JS_BLOCKS = []
dec = json.JSONDecoder()
while True:
    while script_src[i] in " \t\r\n,": i += 1
    if script_src[i] == "]": break
    val, j = dec.raw_decode(script_src, i)
    JS_BLOCKS.append(val); i = j

# ---------- CSS rules ----------
def strip_comments(css):
    return re.sub(r"/\*.*?\*/", "", css, flags=re.S)

def parse_css(css, media=None, rules=None):
    if rules is None: rules = []
    css = strip_comments(css)
    pos, n = 0, len(css)
    while pos < n:
        # prelude up to { or ;
        start = pos
        depth_paren = 0
        while pos < n:
            c = css[pos]
            if c == "(": depth_paren += 1
            elif c == ")": depth_paren -= 1
            elif depth_paren == 0 and c in "{;": break
            pos += 1
        prelude = css[start:pos].strip()
        if pos >= n: break
        if css[pos] == ";":
            pos += 1; continue
        # block
        pos += 1; bstart = pos; depth = 1
        while pos < n and depth:
            if css[pos] == "{": depth += 1
            elif css[pos] == "}": depth -= 1
            pos += 1
        body = css[bstart:pos - 1]
        if prelude.startswith(("@media", "@supports")):
            cond = re.sub(r"^@(media|supports)\s*", "", prelude)
            parse_css(body, cond, rules)
        elif prelude.startswith("@"):
            continue  # keyframes/font-face: cssFor skips these
        elif prelude:
            rules.append((media, prelude, body))
    return rules

RULES = parse_css(css_src)

def css_text(selector, body):
    body = re.sub(r"\s+", " ", body).strip()
    t = f"{selector} {{ {body} }}"
    return re.sub(r"\)(?=[a-z])", ") ", t)

def css_for(classes):
    out = []
    for media, selector, body in RULES:
        hit = any(re.search(r"\." + re.escape(c) + r"(?![\w-])", selector) for c in classes)
        if hit:
            t = css_text(selector, body)
            out.append(f"@media {media} {{ {t} }}" if media else t)
    return "\n".join(out)

def js_for(classes, attrs):
    containers = ["event-card","btn-card","tag-card","search-card","pattern-card",
                  "grad-card","bg-card","dark-theme-card","rules-card",
                  "version-tile","version-stage","code-details","token-label"]
    own = [c for c in classes if len(c) >= 6 and "-" in c and c not in containers]
    return "\n\n".join(b for b in JS_BLOCKS
        if any(re.search(r"\." + re.escape(c) + r"(?![\w-])", b) for c in own)
        or any(len(a) >= 9 and a in b for a in attrs))

def root_tokens_for(names):
    out = []
    for media, selector, body in RULES:
        if not re.search(r"(^|,)\s*:root\s*$", selector): continue
        decls = []
        for name in names:
            m = re.search(re.escape(name) + r"\s*:\s*([^;]+);", body)
            if m: decls.append(f"{name}: {m.group(1).strip()};")
        if decls:
            rule = ":root { " + " ".join(decls) + " }"
            out.append(f"@media {media} {{ {rule} }}" if media else rule)
    return "\n".join(out)

def type_tokens_for(token):
    return root_tokens_for(["--" + token, "--" + token + "-line-height"])

# ---------- DOM ----------
VOID = {"br","hr","img","input","meta","link","source","col","wbr","area","base","embed","track"}
ATTR_CASE = {"viewbox":"viewBox","preserveaspectratio":"preserveAspectRatio","gradientunits":"gradientUnits","gradienttransform":"gradientTransform","patternunits":"patternUnits","clippathunits":"clipPathUnits"}
class Node:
    __slots__ = ("tag","attrs","children","parent","text")
    def __init__(self, tag, attrs=None, text=None):
        self.tag = tag; self.attrs = attrs or []; self.children = []
        self.parent = None; self.text = text
    def attr(self, name):
        for k, v in self.attrs:
            if k == name: return v if v is not None else ""
        return None
    def classes(self):
        return (self.attr("class") or "").split()
    def text_content(self):
        if self.text is not None: return self.text
        return "".join(c.text_content() for c in self.children)
    def descendants(self):
        for c in self.children:
            if c.tag != "#text":
                yield c
                yield from c.descendants()
    def clone(self):
        n = Node(self.tag, list(self.attrs), self.text)
        for c in self.children:
            cc = c.clone(); cc.parent = n; n.children.append(cc)
        return n
    def remove(self):
        if self.parent: self.parent.children.remove(self); self.parent = None

class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root"); self.stack = [self.root]
    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs); n.parent = self.stack[-1]
        self.stack[-1].children.append(n)
        if tag not in VOID: self.stack.append(n)
    def handle_startendtag(self, tag, attrs):
        n = Node(tag, attrs); n.parent = self.stack[-1]
        self.stack[-1].children.append(n)
    def handle_endtag(self, tag):
        for k in range(len(self.stack) - 1, 0, -1):
            if self.stack[k].tag == tag:
                del self.stack[k:]; break
    def handle_data(self, data):
        n = Node("#text", text=data); n.parent = self.stack[-1]
        self.stack[-1].children.append(n)

p = Parser(); p.feed(markup); ROOT = p.root

def esc_text(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\xa0", "&nbsp;")
def esc_attr(t):
    return t.replace("&", "&amp;").replace('"', "&quot;")
def serialise(node):
    if node.tag == "#text": return esc_text(node.text)
    attrs = "".join(f' {ATTR_CASE.get(k,k)}="{esc_attr(v if v is not None else "")}"' for k, v in node.attrs)
    if node.tag in VOID: return f"<{node.tag}{attrs}>"
    inner = "".join(serialise(c) for c in node.children)
    return f"<{node.tag}{attrs}>{inner}</{node.tag}>"
def inner_html(node):
    return "".join(serialise(c) for c in node.children)

# selector matching: comma groups, descendant, >, tag, .class, [attr], [attr="v"], :scope
def match_simple(node, simple, scope=None):
    if node.tag in ("#text", "#root"): return False
    if simple == ":scope": return node is scope
    m = re.match(r"^([a-zA-Z][\w-]*)?", simple)
    rest = simple[m.end():] if m else simple
    if m and m.group(1) and node.tag != m.group(1): return False
    for cls in re.findall(r"\.([\w-]+)", rest):
        if cls not in node.classes(): return False
    for attr, val in re.findall(r"\[([\w-]+)(?:=\"([^\"]*)\")?\]", rest):
        if node.attr(attr) is None: return False
        if val and node.attr(attr) != val: return False
    return True

def query(root, selector, scope=None):
    out = []
    for group in selector.split(","):
        parts = re.split(r"\s*(>)\s*|\s+", group.strip())
        # rebuild token list
        tokens, combinators, buf = [], [], ""
        i = 0; g = group.strip()
        while i < len(g):
            if g[i] == ">":
                if buf.strip(): tokens.append(buf.strip()); buf = ""
                combinators.append(">"); i += 1
                while i < len(g) and g[i] == " ": i += 1
            elif g[i] == " ":
                if buf.strip():
                    tokens.append(buf.strip()); buf = ""
                    j = i
                    while j < len(g) and g[j] == " ": j += 1
                    if j < len(g) and g[j] != ">": combinators.append(" ")
                    i = j
                else: i += 1
            else:
                buf += g[i]; i += 1
        if buf.strip(): tokens.append(buf.strip())
        current = [root]
        for idx, tok in enumerate(tokens):
            comb = combinators[idx - 1] if idx > 0 else " "
            nxt = []
            for base in current:
                cands = [c for c in base.children if c.tag != "#text"] if comb == ">" else list(base.descendants())
                if tok == ":scope": cands = [base]
                for c in cands:
                    if match_simple(c, tok, scope if scope is not None else root) and c not in nxt:
                        nxt.append(c)
            current = nxt
        for c in current:
            if c not in out: out.append(c)
    return out

def closest(node, selector):
    n = node
    while n and n.tag != "#root":
        if any(match_simple(n, g.strip()) for g in selector.split(",")): return n
        n = n.parent
    return None

def section_of(node):
    s = closest(node, "section")
    return s.attr("id") if s else "page"

def snippet_for(el, html):
    classes = []
    for n in [el] + list(el.descendants()):
        for c in n.classes():
            if c not in classes: classes.append(c)
    attrs = []
    for n in el.descendants():
        for k, v in n.attrs:
            if k.startswith("data-"): attrs.append(k)
    code = "HTML\n" + html + "\n\nCSS\n" + css_for(classes)
    js = js_for(classes, attrs)
    if js: code += "\n\nJS\n" + js
    return code

entries = []  # dict(section, title, code, unit)
def add(section, title, code, unit):
    entries.append({"section": section, "title": title, "code": code, "unit": unit})

# card loop
seen = set()
for h in query(ROOT, "section h2.item-title"):
    if "sticky-title" in h.classes(): continue
    card = closest(h, ".event-card,.btn-card,.tag-card,.search-card,.pattern-card,.grad-card,.bg-card,.dark-theme-card,.rules-card")
    if not card or id(card) in seen: continue
    if query(card, ":scope > .version-grid", scope=card): continue
    seen.add(id(card))
    clone = card.clone()
    for n in query(clone, "details,.token-label"): n.remove()
    titles = query(clone, "h2.item-title")
    if titles: titles[0].remove()
    html = re.sub(r"\n\s*\n", "\n", inner_html(clone).strip())
    classes = []
    for n in clone.descendants():
        for c in n.classes():
            if c not in classes: classes.append(c)
    attrs = [k for n in clone.descendants() for k, v in n.attrs if k.startswith("data-")]
    code = "HTML\n" + html + "\n\nCSS\n" + css_for(classes)
    js = js_for(classes, attrs)
    if js: code += "\n\nJS\n" + js
    # Dropdown motion token in Code (pageScript): the Dropdown
    # and Select Dropdown specimens drop down on
    # --motion-dropdown-duration/-easing; Select Dropdown also
    # carries --radius-squarish for its trigger and panel.
    if query(clone, ".dropdown-specimen,.select-dropdown"):
        token_names = ["--motion-dropdown-duration",
                       "--motion-dropdown-easing"]
        if query(clone, ".select-dropdown"):
            token_names.append("--radius-squarish")
        motion_tokens = root_tokens_for(token_names)
        if motion_tokens: code = "Tokens\n" + motion_tokens + "\n\n" + code
    # Radius tokens in Code (pageScript): Gradient/Solid Outline
    # Buttons use radius-pill, Squarish the squarish pair.
    if query(clone, ".btn-gradient-outline,.btn-solid-outline,.btn-squarish"):
        radius_tokens = root_tokens_for(
            ["--radius-pill", "--radius-squarish",
             "--radius-squarish-container"])
        if radius_tokens: code = "Tokens\n" + radius_tokens + "\n\n" + code
    add(section_of(card), h.text_content().strip(), code, card)

# version tiles
for tile in query(ROOT, "section .version-tile"):
    caps = query(tile, "figcaption h2.item-title")
    if not caps: continue
    clone = tile.clone()
    for n in query(clone, "figcaption,details"): n.remove()
    html = re.sub(r"\n\s*\n", "\n", serialise(clone).strip())
    add(section_of(tile), caps[0].text_content().strip(), snippet_for(clone, html), tile)

# swatch grids
done = {}
for grid in query(ROOT, "section .swatch-grid"):
    heading_id = grid.attr("aria-labelledby") or ""
    if heading_id and done.get(heading_id): continue
    if heading_id: done[heading_id] = True
    lines, seen_line = [], set()
    grids = query(ROOT, f'section .swatch-grid[aria-labelledby="{heading_id}"]') if heading_id else [grid]
    for g in grids:
        for sw in query(g, ".swatch"):
            names = query(sw, ".name")
            hexv = sw.attr("data-hex")
            if names and hexv:
                line = "--" + names[0].text_content().strip() + ": " + hexv + ";"
                if line not in seen_line:
                    seen_line.add(line); lines.append(line)
    if not lines: continue
    heading = None
    if heading_id:
        for n in ROOT.descendants():
            if n.attr("id") == heading_id: heading = n; break
    title = heading.text_content().strip() if heading else "Colours"
    add(section_of(grid), title, "Tokens\n" + "\n".join(lines), None)

# type specimens
for row in query(ROOT, "section .type-specimen"):
    labels = query(row, ".type-specimen-label")
    specimen = row.children[-1] if row.children else None
    # lastElementChild: last element child
    elems = [c for c in row.children if c.tag != "#text"]
    specimen = elems[-1] if elems else None
    if not labels or not specimen or specimen is labels[0]: continue
    label = labels[0]
    token = label.text_content().strip().split()[0]
    tokens = type_tokens_for(token)
    code = label.text_content().strip() + "\n\n" + (("Tokens\n" + tokens + "\n\n") if tokens else "") + snippet_for(specimen, serialise(specimen).strip())
    add(section_of(row), token, code, row)

# space items
for item in query(ROOT, "section .space-item"):
    names = query(item, ".space-toggle-label")
    name = names[0].text_content().strip() if names else "Space"
    frame = (item.attr("style") or "").strip()
    code = "CSS\n.space-item {\n  " + (frame or "--space-frame: var(--main-gradient);") + "\n}"
    add(section_of(item), name, code, item)

# dedupe: exactly one Code per unit, keep first
unit_seen = set(); final = []
for e in entries:
    if e["unit"] is not None:
        if id(e["unit"]) in unit_seen: continue
        unit_seen.add(id(e["unit"]))
    final.append(e)

print(f"{len(final)} code dropdowns")
from collections import Counter
print(Counter(e["section"] for e in final))

def slugify(t):
    s = re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")
    return s or "item"

readme = (OUT / "README.md").read_text() if (OUT / "README.md").exists() else None
if OUT.exists():
    import shutil; shutil.rmtree(OUT)
manifest = []
used = set()
for e in final:
    slug = slugify(e["title"]); base = slug; k = 2
    while (e["section"], slug) in used:
        slug = f"{base}-{k}"; k += 1
    used.add((e["section"], slug))
    d = OUT / e["section"] / slug
    d.mkdir(parents=True, exist_ok=True)
    (d / "code.txt").write_text(e["code"] + "\n")
    # split HTML/CSS/JS/Tokens parts
    parts = {}
    chunks = re.split(r"\n\n(?=(?:HTML|CSS|JS|Tokens)\n)", e["code"])
    for chunk in chunks:
        head, _, rest = chunk.partition("\n")
        if head in ("HTML", "CSS", "JS", "Tokens"):
            parts[head] = rest.split("\n")
    files = ["code.txt"]
    ext = {"HTML": "html", "CSS": "css", "JS": "js", "Tokens": "tokens.css"}
    for name, lines in parts.items():
        body = "\n".join(lines).strip("\n")
        if not body.strip(): continue
        fn = f"{slug}.{ext[name]}" if name != "Tokens" else "tokens.css"
        (d / fn).write_text(body + "\n"); files.append(fn)
    manifest.append({"section": e["section"], "title": e["title"],
                     "path": f"src/component-code/{e['section']}/{slug}",
                     "files": files})
(OUT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
if readme is not None:
    (OUT / "README.md").write_text(readme)
print("wrote", OUT)
