"""Writes script/script.json for video 15 from timing/words.json (one beat per spoken sentence)
plus the hand-placed elements below. Cues are "bNN:word" = that word of sentence NN.
The voice reads script/direction.md, so cue words are spelled as spoken ("nineteen", "thirty-four")."""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
W = json.loads((ROOT / "timing/words.json").read_text())["words"]
S, cur = [], []
for w in W:
    cur.append(w["text"])
    # a sentence ends at . ? ! unless the token is an initial like "U." or "S."
    if re.search(r'[.?!…]["”]?$', w["text"]) and not re.fullmatch(r"([A-Z]\.)+", w["text"]):
        S.append(" ".join(cur)); cur = []
if cur: S.append(" ".join(cur))
B = lambda i: {"id": f"b{i:02d}", "say": S[i]}
R = lambda a, b: [B(i) for i in range(a, b + 1)]
M = 600

def T(id, text, x, y, size, frm, at, out=None, **k):
    e = {"t": "text", "id": id, "text": text, "x": x, "y": y, "size": size, "from": frm, "at": at}
    if out: e["out"] = out
    e.update(k); return e
def I(id, name, x, y, size, frm, at, out=None, **k):
    e = {"t": "icon", "id": id, "name": name, "x": x, "y": y, "size": size, "from": frm, "at": at}
    if out: e["out"] = out
    e.update(k); return e
def K(id, x, y, w, at, out=None, **k):
    e = {"t": "strike", "id": id, "x": x, "y": y, "w": w, "at": at}
    if out: e["out"] = out
    e.update(k); return e
def ST(id, x, y, frm, at, poses, mouth, out=None, **k):
    e = {"t": "stick", "id": id, "x": x, "y": y, "from": frm, "at": at, "poses": poses, "mouth": mouth}
    if out: e["out"] = out
    e.update(k); return e
def CH(num, text, at, out, frm="left"):
    return {"t": "chapter", "id": "ch", "num": num, "text": text, "x": 960, "y": 540, "from": frm, "at": at, "out": out}
def CARD(id, kicker, text, sub, x, y, at, out=None, **k):
    e = {"t": "card", "id": id, "kicker": kicker, "text": text, "sub": sub, "x": x, "y": y, "from": "top", "at": at}
    if out: e["out"] = out
    e.update(k); return e
def BAR(id, x, h, label, color, at, out=None, y=860, w=170):
    e = {"t": "bar", "id": id, "x": x, "y": y, "w": w, "h": h, "color": color, "label": label, "from": "draw", "at": at}
    if out: e["out"] = out
    return e
def BUB(id, text, x, y, size, at, out=None, fontSize=70):
    e = {"t": "bubble", "id": id, "text": text, "x": x, "y": y, "size": size, "from": "pop", "at": at, "fontSize": fontSize}
    if out: e["out"] = out
    return e

def STAMP(id, text, x, y, size, at, out=None):
    e = {"t": "stamp", "id": id, "text": text, "x": x, "y": y, "size": size, "from": "slam", "at": at}
    if out: e["out"] = out
    return e
def SLOT(id, n, text, x, y, at, fill, out=None):
    e = {"t": "slot", "id": id, "n": n, "text": text, "x": x, "y": y, "from": "draw", "at": at, "fill": fill}
    if out: e["out"] = out
    return e

scenes = []
def couple(prefix, at, out, poses_a=None, poses_b=None, y=655, xa=820, xb=1100, scale=0.75):
    pa = poses_a or [["idle", at]]; pb = poses_b or [["idle", at]]
    return [ST(prefix + "a", xa, y, "bottom", at, pa, [["smile", at]], out=out, scale=scale, sit=True),
            ST(prefix + "b", xb, y, "bottom", at, pb, [["smile", at]], out=out, scale=scale, sit=True, flip=True, variant="bow"),
            I(prefix + "t", "table", 960, 720, 420, "bottom", at, out)]
def pair(prefix, at, out, pa, pb, xa=600, xb=1320, y=660, phones=True, ma=None, mb=None):
    """two standing friends, each looking at a phone"""
    els = [ST(prefix + "a", xa, y, "left", at, pa, ma or [["neutral", at]], out=out),
           ST(prefix + "b", xb, y, "right", at, pb, mb or [["neutral", at]], out=out, flip=True, variant="bow")]
    if phones:
        els += [I(prefix + "pa", "phone", xa + 190, 560, 150, "pop", at, out), I(prefix + "pb", "phone", xb - 190, 560, 150, "pop", at, out)]
    return els
# One text zone only: short phrases near the top (y 170). The stage below is for stickmen and drawings.
TY = 170
def TOP(id, text, at, out=None, size=64, frm="top", **k): return T(id, text, 960, TY, size, frm, at, out, **k)
def HERO(id, text, at, out=None, size=110, y=480, **k): return T(id, text, 960, y, size, "slam", at, out, hero=True, **k)
GY = 690  # where stickmen stand

# ---------------------------------------------------------------------------------------------
# Video 15 · performance direction (STYLE.md, from video 13)
# The HOST talks to the viewer (mouth on every word) and performs the line with its posture.
# Story figures act out the studies. Every chapter happens somewhere. Calm and warm, nothing dramatic:
# the shock study is told with a raised eyebrow, no flashes. Running image: the kettle.
# ---------------------------------------------------------------------------------------------
HX = 400
def BG(id, name, at, out=None):
    return I(id, name, 960, 560, 1920, "blur", at, out, color="muted", opacity=0.42, z=1)
def HOST(id, at, out, poses, mouths, talk=False, x=HX, frm=None, **k):
    return ST(id, x, GY, frm or ("none" if at == "b00:you're" else "left"), at, poses, mouths, out=out, talk=talk, **k)
def TAG(id, txt, x, y, at, out, size=38, color="muted"):
    return T(id, txt, x, y, size, "bottom", at, out, color=color)
def CLOUD(id, at, out, inner=None, at2=None, size=66):
    els = [I(id, "thought", 660, 330, 160, "pop", at, out)]
    if inner: els.append(I(id + "i", inner, 662, 322, size, "pop", at2 or at, out))
    return els

# Literal storytelling (STYLE.md, Dec 2026): people in costume, real places, actions acted out.
FLOORY = 920
def SEAT(id, x, at, out, poses, mouth, sc=0.85, frm="bottom", chair=True, hip=None, **k):
    if hip is not None: top = hip - 300 * sc; chair = False
    else: top = 905 - 424 * sc
    y = top + 260 * sc; hip = top + 300 * sc
    cs = (FLOORY - hip) * 200 / 76; cy = FLOORY - 186 / 200 * cs + cs / 2
    els = [I(id + "ch", "chair", x - 8 * sc / 0.85, cy, cs, "pop", at, out, z=2)] if chair else []
    return els + [ST(id, x, y, frm, at, poses, mouth, out=out, scale=sc, sit=True, z=3, **k)]
RESEARCHER = dict(look=["labcoat", "glasses", "short"])
STUDENT = dict(look=["cap"])
WOMAN = dict(look=["long", "dress"])
OLDER = dict(look=["grey", "glasses", "coat"])

# 1 · the kettle, the promise, then the "just sit and think" experiment, acted out ----------------------
scenes.append({"id": "hook", "beats": R(0, 26), "elements": [
    BG("bg", "bgKitchen", "b00:you're", "b09:let's"),
    BG("bg2", "bgPlainRoom", "b09:let's", "b23:home"),
    BG("bg3", "bgLiving", "b23:home", "b27"),
    # the host waits by the kettle; the hand drifts to the phone; then he turns to us
    ST("h", 700, GY, "none", "b00:you're", [["armsCrossed", "b00:kettle"], ["chin", "b01:two"], ["search", "b02:hand"]],
       [["neutral", "b00:you're"], ["tight", "b01:minutes"]], out="b02:reaching", exit="cut"),
    ST("h2", 700, GY, "none", "b02:reaching", [["count", "b02:reaching"], ["count", "b03:weren't"], ["shrug", "b04:stand"]],
       [["neutral", "b02:reaching"], ["o", "b03:message"], ["grin", "b04:stand"]], out="b05", exit="cut", prop="phone"),
    HOST("h3", "b05", "b09:let's", [["happy", "b05:sounds"], ["present", "b06:so"], ["count", "b07:you'll"], ["present", "b08:by"]],
         [["smile", "b05"], ["grin", "b07:shock"], ["smile", "b08:by"]], frm="none", x=700, move=[[HX, GY, "b05:sounds", 1.0]]),
    I("kt", "kettle", 1000, 640, 190, "pop", "b00:kettle", "b05"),
    I("ck", "clock", 1300, 330, 130, "pop", "b01:two", "b05", sway=4, period=1.0),
    T("ckt", "2:00", 1300, 450, 46, "bottom", "b01:minutes", "b02:thirty", weight=800, color="muted"),
    T("ck30", "0:30", 1300, 450, 46, "slam", "b02:thirty", "b05", weight=800, color="accent"),
    T("nm", "no new messages", 860, 430, 34, "pop", "b03:message", "b05", color="muted", weight=M),
    TOP("t0", "waiting for the *kettle*", "b00:waiting", "b02"),
    TOP("t1", "…and the hand goes for the *phone*", "b02:hand", "b03"),
    TOP("t2", "no message… just *nothing* to do", "b03:weren't", "b05"),
    TOP("t3", "you're not *alone*", "b05:sounds", "b06"),
    # the promise, as three tiny scenes
    *SEAT("pv1", 1060, "b06:sitting", "b09", [["chin", "b06:sitting"]], [["frown", "b06:hard"]], sc=0.5),
    I("pv1t", "thought", 1130, 520, 110, "pop", "b06:thoughts", "b09"),
    I("pv2", "button", 1390, 700, 150, "pop", "b07:electric", "b09"),
    I("pv2b", "bolt", 1440, 560, 110, "pop", "b07:shock", "b09", color="accent"),
    ST("pv3", 1720, GY, "bottom", "b08:boredom", [["give", "b08:boredom"]], [["smile", "b08:best"]], out="b09", scale=0.5),
    I("pv3s", "sink", 1790, 760, 150, "pop", "b08:boredom", "b09"),
    I("pv3b", "bulb", 1720, 560, 90, "pop", "b08:brain", "b09", pulse=1.08, beat=0.9),
    TOP("t4", "in this video", "b06:so", "b09", color="muted"),
    # the experiment: a researcher, a participant, a plain room
    ST("rs", 1500, GY, "right", "b10:twenty", [["give", "b10:asked"], ["present", "b11:sit"], ["give", "b12:phone"], ["give", "b13:book"],
                                               ["give", "b14:write"], ["wave", "b15:just"]],
       [["smile", "b10:twenty"]], out="b15:thoughts", exit=None, flip=True, prop="clipboard", move=[[2200, GY, "b15:just", 1.6]], **RESEARCHER),
    ST("pt", 1100, GY, "left", "b10:people", [["happy", "b10:easy"], ["give", "b12:phone"], ["give", "b13:book"], ["give", "b14:write"]],
       [["smile", "b10:people"], ["neutral", "b12:phone"]], out="b11:sit", exit="cut", **STUDENT),
    *SEAT("ps", 1100, "b11:sit", "b20", [["idle", "b11:sit"], ["give", "b12:phone"], ["give", "b13:book"], ["give", "b14:write"], ["idle", "b15:just"],
                                          ["lean", "b16:awake"], ["headDown", "b18:enjoyable"], ["chin", "b19:hard"]],
          [["smile", "b11:sit"], ["neutral", "b12:phone"], ["o", "b16:awake"], ["tight", "b18:enjoyable"], ["frown", "b19:concentrate"]],
          frm="none", **STUDENT),
    I("pb", "box", 1310, 840, 120, "pop", "b12:no", "b15:thoughts"),
    I("pb1", "phone", 1280, 770, 50, "pop", "b12:phone", "b15:thoughts"),
    I("pb2", "book", 1320, 770, 55, "pop", "b13:book", "b15:thoughts"),
    I("pb3", "pen", 1350, 770, 50, "pop", "b14:write", "b15:thoughts"),
    I("wc", "clock", 1450, 300, 120, "pop", "b11:minutes", "b20", sway=4, period=1.0),
    T("wct", "6–15 min", 1450, 400, 40, "bottom", "b11:fifteen", "b15", weight=800, color="muted"),
    TOP("t5", "a simple *experiment*", "b09:let's", "b10"),
    TOP("t6", "alone in a plain *room*", "b11:alone", "b12"),
    TOP("t7", "no phone, no book, *nothing*", "b12:no", "b15"),
    I("th", "thought", 1230, 470, 140, "pop", "b15:thoughts", "b20"),
    TOP("t8", "just their *thoughts*", "b15:just", "b16"),
    TOP("t9", "stay seated, stay *awake*", "b16:seat", "b17"),
    TOP("t10", "relaxing… *right*?", "b17:relaxing", "b18"),
    TOP("t11", "not very *enjoyable*", "b18:enjoyable", "b19"),
    *[I(f"wd{i}", n, 1230 + dx, 470 + dy, 50, "pop", f"b19:{w}", "b20") for i, (n, dx, dy, w) in enumerate(
        [("phone", -40, -10, "hard"), ("heart", 30, 10, "concentrate"), ("keys", -10, 20, "minds"), ("clock", 40, -20, "wandering")])],
    TOP("t12", "minds kept *wandering*", "b19:wandering", "b20"),
    # students, then people of all ages: three people in three rooms, all restless
    *[e for i, (x, kw, w) in enumerate([(960, STUDENT, "college"), (1340, WOMAN, "ages"), (1720, OLDER, "ages")])
      for e in [I(f"rf{i}", "roomframe", x, 740, 360, "pop", f"b{20 if i == 0 else 21}:{w}", "b23:home", z=1)]
      + SEAT(f"r{i}", x, f"b{20 if i == 0 else 21}:{w}", "b23:home",
             [["chin", f"b{20 if i == 0 else 21}:{w}"], ["headDown", "b22:same"]], [["tight", f"b{20 if i == 0 else 21}:{w}"], ["frown", "b22:same"]],
             sc=0.6, **kw)],
    TOP("t13", "students… then *all ages*", "b20:college", "b22"),
    TOP("t14", "much the *same*", "b22:same", "b23"),
    # at home, nobody watching: three people on their sofas, one quietly cheats
    *[e for i, x in enumerate([1180, 1480, 1780]) for e in SEAT(f"hm{i}", x, "b23:home", "b26",
        [["idle", "b23:home"]] + ([["give", "b24:cheated"]] if i == 2 else [["chin", "b24:third"]]),
        [["neutral", "b23:home"]] + ([["grin", "b24:cheated"]] if i == 2 else []), sc=0.6, hip=745,
        **({"prop": "phone", "look": ["headphones", "short"]} if i == 2 else (WOMAN if i == 1 else STUDENT)))],
    TOP("t15", "at home, nobody *watching*", "b23:home", "b24"),
    T("ch", "1 in 3 cheated", 1480, 400, 52, "slam", "b24:third", "b26", color="accent", weight=800),
    TOP("t16", "phones… *music*", "b25:checked", "b26"),
    HOST("h4", "b26:have", None, [["lean", "b26:have"], ["shrug", "b26:nothing"]], [["smile", "b26:have"]]),
    TOP("t17", "could *you* just sit?", "b26:have", None),
]})

# 2 · the experiment room: the shock and the button, acted out ------------------------------------------
scenes.append({"id": "shock", "beats": R(27, 42), "elements": [
    BG("bg", "bgPlainRoom", "b27:here's", "b43"),
    HOST("h", "b27:here's", "b28:another", [["lean", "b27:strange"]], [["smile", "b27:here's"]], move=[[-300, GY, "b27:strange", 1.0]]),
    TOP("t0", "here's where it gets *strange*", "b27:here's", "b28"),
    # the researcher gives a mild shock first
    ST("rs", 1550, GY, "right", "b28:team", [["give", "b28:shock"], ["shrug", "b30:almost"], ["give", "b31:then"], ["wave", "b31:button"]],
       [["neutral", "b28:team"], ["smile", "b30:almost"]], out="b31:alone", flip=True, prop="clipboard",
       move=[[2200, GY, "b31:alone", 1.4]], **RESEARCHER),
    *SEAT("p", 1150, "b28:gave", "b35", [["idle", "b28:gave"], ["holdHead", "b29:zap"], ["give", "b30:pay"], ["idle", "b31:left"],
                                         ["chin", "b33:nobody"], ["idle", "b34:sit"]],
          [["neutral", "b28:gave"], ["o", "b29:zap"], ["frown", "b30:pay"], ["neutral", "b31:left"], ["tight", "b33:press"]], **STUDENT),
    I("sb", "shockbox", 1360, 760, 150, "pop", "b28:shock", "b35"),
    I("z1", "bolt", 1060, 860, 90, "slam", "b29:zap", "b30", color="accent"),
    TOP("t1", "a mild electric *shock* first", "b28:mild", "b29"),
    TOP("t2", "like a strong static *zap*", "b29:static", "b30"),
    I("my", "money", 1300, 560, 90, "pop", "b30:pay", "b31"),
    BUB("pay", "I'd pay to never feel that again.", 1050, 360, 200, "b30:pay", "b31", fontSize=28),
    I("bt", "button", 1380, 640, 110, "pop", "b31:button", "b35"),
    I("ck", "clock", 1600, 330, 120, "pop", "b31:fifteen", "b35", sway=4, period=1.0),
    TOP("t3", "15 minutes, alone, with a *button*", "b31:left", "b32"),
    T("eqz", "= zap", 1380, 520, 44, "pop", "b32:shock", "b35", weight=800, color="accent"),
    TOP("t4", "nobody *had* to press it", "b33:nobody", "b35"),
    I("th", "thought", 1260, 470, 130, "pop", "b34:think", "b35"),
    # three men in three rooms: two press; four women: one presses
    *[e for i, x in enumerate([940, 1320, 1700]) for e in
      [I(f"mf{i}", "roomframe", x, 740, 360, "pop", "b35:two", "b36", z=1), I(f"mb{i}", "button", x + 110, 800, 70, "pop", "b35:two", "b36", z=4)]
      + SEAT(f"m{i}", x, "b35:two", "b36", [["idle", "b35:two"]] + ([["point", "b35:pressed"]] if i < 2 else [["chin", "b35:pressed"]]),
             [["neutral", "b35:two"]] + ([["o", "b35:pressed"]] if i < 2 else [["smile", "b35:once"]]), sc=0.6, look=["short"])
      + ([I(f"mz{i}", "bolt", x + 60, 640, 70, "slam", "b35:pressed", "b36", color="accent")] if i < 2 else [])],
    T("men", "2 in 3 men", 1320, 400, 54, "slam", "b35:three", "b36", color="accent", weight=800),
    *[e for i, x in enumerate([900, 1200, 1500, 1800]) for e in
      [I(f"wb{i}", "button", x + 90, 810, 60, "pop", "b36:women", "b37", z=4)]
      + SEAT(f"w{i}", x, "b36:women", "b37", [["idle", "b36:women"]] + ([["point", "b36:four"]] if i == 1 else []),
             [["neutral", "b36:women"]] + ([["o", "b36:four"]] if i == 1 else []), sc=0.55, **WOMAN)
      + ([I(f"wz{i}", "bolt", x + 50, 660, 60, "slam", "b36:four", "b37", color="accent")] if i == 1 else [])],
    T("wom", "1 in 4 women", 1350, 400, 54, "slam", "b36:four", "b37", weight=800),
    TOP("t5", "pressed it at least *once*", "b35:pressed", "b36"),
    # new sensations? then the man who pressed 190 times
    *SEAT("one", 1250, "b37:researchers", "b41", [["chin", "b37:wondered"], ["point", "b38:shocked"], ["point", "b39:roughly"], ["give", "b40:pay"]],
          [["smile", "b37:sensations"], ["o", "b38:shocked"], ["grin", "b39:roughly"], ["frown", "b40:pay"]], look=["short"]),
    I("obt", "button", 1460, 700, 120, "pop", "b37:researchers", "b41"),
    I("oz", "bolt", 1150, 560, 110, "pop", "b38:shocked", "b40", color="accent", pulse=1.15, beat=0.25),
    TOP("t6", "drawn to new *sensations*?", "b37:sensations", "b38"),
    T("n190", "190", 1650, 470, 150, "slam", "b38:ninety", "b41", color="accent", weight=800),
    TOP("t7", "one man: *190* times", "b38:one", "b39"),
    I("swt", "stopwatch", 1650, 650, 110, "pop", "b39:five", "b41"),
    T("e5", "every 5 seconds", 1650, 760, 40, "bottom", "b39:roughly", "b41", weight=800),
    BUB("pay2", "I'd pay to never feel that again.", 1000, 360, 200, "b40:said", "b41", fontSize=28),
    TOP("t8", "…the same people who'd *pay* to avoid it", "b40:these", "b41", size=56),
    HOST("h2", "b41:so", None, [["chin", "b41:why"], ["shrug", "b42:maybe"], ["explain", "b42:zap"]], [["neutral", "b41:so"], ["smile", "b42:maybe"]]),
    TOP("t9", "pain over your own *thoughts*?", "b41:pain", "b42"),
    I("zz", "bolt", 1250, 540, 160, "pop", "b42:zap", None, color="accent"),
    T("gt", ">", 1400, 540, 90, "pop", "b42:better", None, weight=800),
    I("nn", "thought", 1560, 540, 160, "pop", "b42:nothing", None),
    TOP("t10", "a zap beats *nothing*?", "b42:maybe", None),
]})

WORKER = dict(look=["tie", "short"])
TEACHER = dict(look=["glasses", "short", "coat"])

# 3 · what boredom is: researchers at a whiteboard, a worker, hunger, the sofa, the phone ---------------
scenes.append({"id": "signal", "beats": R(43, 61), "elements": [
    BG("bg", "bgStudy", "b43:to", "b51:hunger"),
    BG("bg2", "bgKitchen", "b51:hunger", "b52:boredom"),
    BG("bg3", "bgLiving", "b52:boredom", "b62"),
    HOST("h", "b43:to", "b44:twenty", [["explain", "b43:understand"]], [["smile", "b43:to"]], move=[[-300, GY, "b43:actually", 1.0]]),
    TOP("t0", "what *is* boredom?", "b43:understand", "b44"),
    I("wb", "whiteboard", 1350, 560, 420, "pop", "b44:twenty", "b47:first"),
    ST("r1", 1100, GY, "left", "b44:twenty", [["point", "b44:simple"], ["explain", "b46:two"]], [["smile", "b44:twenty"]], out="b47:first", scale=0.85, **WOMAN),
    ST("r2", 1620, GY, "right", "b44:twenty", [["chin", "b44:simple"], ["wave", "b45:yes"], ["count", "b46:two"]],
       [["neutral", "b44:twenty"], ["grin", "b45:yes"]], out="b47:first", scale=0.85, flip=True, prop="clipboard", **RESEARCHER),
    I("r2b", "button", 1720, 380, 70, "pop", "b45:yes", "b46"),
    T("wb1", "boredom = ?", 1350, 500, 52, "pop", "b44:idea", "b46", weight=800),
    T("wb2", "2 reasons", 1350, 500, 60, "pop", "b46:two", "b47:first", weight=800, color="accent"),
    TOP("t1", "the same *researcher*", "b45:yes", "b46"),
    # reason one: a task that's too easy, then too hard
    *SEAT("wk", 1250, "b47:first", "b50", [["idle", "b47:first"], ["headDown", "b48:easy"], ["holdHead", "b48:hard"], ["give", "b49:second"], ["shrug", "b49:meaningful"]],
          [["neutral", "b47:first"], ["o", "b48:easy"], ["frown", "b48:hard"], ["tight", "b49:second"], ["neutral", "b49:meaningful"]], **WORKER),
    I("wt", "table", 1420, 840, 220, "pop", "b47:first", "b50", z=2),
    I("wd", "thought", 1370, 470, 130, "pop", "b47:grip", "b48:mind"),
    I("e1", "box", 1440, 700, 50, "pop", "b48:easy", "b48:hard"),
    T("e1t", "too easy", 1440, 600, 40, "bottom", "b48:easy", "b48:hard", color="accent", weight=800),
    *[I(f"e2{i}", "paper", 1440 + (i % 2) * 20, 700 - i * 34, 110, "pop", "b48:hard", "b49") for i in range(6)],
    T("e2t", "too hard", 1440, 430, 40, "bottom", "b48:hard", "b49", color="accent", weight=800),
    I("dr", "thought", 1550, 380, 110, "pop", "b48:drifts", "b49", sway=20, period=2.0),
    TOP("t2", "1: your attention can't get a *grip*", "b47:first", "b49", size=58),
    I("fm", "paper", 1440, 740, 120, "pop", "b49:doing", "b50"),
    BUB("why", "Why am I doing this?", 1250, 380, 180, "b49:meaningful", "b50", fontSize=28),
    TOP("t3", "2: it doesn't feel *meaningful*", "b49:second", "b50"),
    HOST("h2", "b50:think", "b51:hunger", [["explain", "b50:hunger"]], [["smile", "b50:think"]]),
    TOP("t4", "think of it like *hunger*", "b50:hunger", "b51"),
    # hunger: a rumbling stomach, then food
    ST("hg", 1250, GY, "left", "b51:hunger", [["strain", "b51:hunger"], ["happy", "b51:food"]], [["frown", "b51:hunger"], ["grin", "b51:food"]],
       out="b52:boredom", exit="cut", **STUDENT),
    T("rm", "grrr…", 1250, 560, 44, "pop", "b51:hunger", "b51:food", color="muted", weight=800),
    I("fd", "plate", 1480, 720, 150, "pop", "b51:food", "b52:boredom"),
    TOP("t5", "hunger → *food*", "b51:hunger", "b52"),
    # boredom: the sofa, the nudge, then doing something about it
    *SEAT("sf", 1350, "b52:boredom", "b55", [["headDown", "b52:boredom"], ["chin", "b53:saying"]], [["neutral", "b52:boredom"], ["tight", "b53:working"]],
          frm="none", hip=745, **STUDENT),
    I("sfc", "cloud", 1350, 470, 140, "pop", "b52:mind", "b55", color="muted"),
    TOP("t6", "boredom → *change*", "b52:boredom", "b53"),
    BUB("try", "This isn't working. Let's try something else.", 1350, 330, 240, "b53:saying", "b55", fontSize=28),
    ST("up", 1350, GY, "none", "b55:and", [["happy", "b55:uncomfortable"], ["give", "b55:something"]], [["smile", "b55:and"], ["grin", "b55:something"]],
       out="b56", exit="cut", prop="book", **STUDENT),
    TOP("t7", "a little uncomfortable… on *purpose*", "b55:uncomfortable", "b56", size=58),
    HOST("h3", "b56:here's", "b57", [["chin", "b56:problem"]], [["neutral", "b56:here's"]]),
    TOP("t8", "here's the *problem*", "b56:problem", "b57"),
    # the phone switches the signal off
    *SEAT("sf2", 1350, "b57:today", "b59:unlock", [["headDown", "b57:today"]], [["neutral", "b57:today"]], frm="none", hip=745, **STUDENT),
    I("sfc2", "cloud", 1350, 470, 140, "pop", "b57:feeling", "b59:unlock", color="muted"),
    *SEAT("sf3", 1350, "b59:unlock", "b60", [["count", "b59:unlock"]], [["smile", "b59:unlock"]], frm="none", hip=745, prop="phone", **STUDENT),
    TOP("t9", "gone in two *seconds*", "b57:disappear", "b59"),
    TOP("t10", "you just *unlock* your phone", "b59:unlock", "b60"),
    *[e for i, (x, kw) in enumerate([(1050, WORKER), (1380, WOMAN), (1710, OLDER)]) for e in
      [ST(f"lp{i}", x, GY, "bottom", "b60:signal", [["count", "b60:signal"]], [["neutral", "b60:signal"]], out="b62", scale=0.6, prop="phone", **kw)]],
    I("lpl", "loop", 1380, 400, 120, "pop", "b60:over", "b62", color="accent"),
    TOP("t11", "over and over, all day *long*", "b60:over", "b61"),
    HOST("h4", "b61:how", None, [["lean", "b61:how"], ["search", "b61:reach"]], [["smile", "b61:how"], ["grin", "b61:deciding"]]),
    TOP("t12", "without even *deciding* to?", "b61:how", None),
]})

# 4 · the campus hallway and the exam room: phantom buzzes, and the phone on the desk -------------------
scenes.append({"id": "phone", "beats": R(62, 78), "elements": [
    BG("bg", "bgCampus", "b62:your", "b70:twenty"),
    BG("bg2", "bgExam", "b70:twenty", "b79"),
    HOST("h", "b62:your", "b63:twenty", [["chin", "b62:noticed"]], [["smile", "b62:your"]], move=[[-300, GY, "b62:way", 1.0]]),
    TOP("t0", "your brain has *noticed*", "b62:noticed", "b63"),
    ST("q", 1120, GY, "left", "b63:twenty", [["give", "b63:asked"], ["chin", "b64:have"]], [["smile", "b63:twenty"]], out="b65:eighty-nine",
       prop="clipboard", **WOMAN),
    ST("st", 1550, GY, "right", "b63:college", [["idle", "b63:college"], ["search", "b64:vibrate"], ["shrug", "b64:hadn't"]],
       [["neutral", "b63:college"], ["o", "b64:vibrate"], ["neutral", "b64:hadn't"]], out="b65:eighty-nine", flip=True, **STUDENT),
    T("bz", "bzz?", 1430, 640, 50, "pop", "b64:vibrate", "b65", color="accent", weight=800),
    TOP("t1", "felt a buzz that *wasn't* there?", "b64:have", "b65"),
    *[ST(f"c{i}", 900 + i * 110, GY, "bottom", "b65:eighty-nine", [["idle", "b65:eighty-nine"]] + ([["wave", "b65:yes"]] if i != 4 else []) + [["happy", "b66:most"]],
         [["neutral", "b65:eighty-nine"], ["smile", "b66:most"]], out="b68", scale=0.45, **(WOMAN if i % 3 == 1 else STUDENT)) for i in range(9)],
    T("p89", "89%", 1340, 380, 120, "slam", "b65:eighty-nine", "b68", color="accent", weight=800),
    TOP("t2", "nearly all of them said *yes*", "b65:yes", "b66"),
    TOP("t3", "…and most shrugged it *off*", "b66:most", "b68"),
    ST("st2", 1350, GY, "bottom", "b68:brain", [["search", "b68:buzz"]], [["o", "b68:invents"]], out="b69", **STUDENT),
    I("st2c", "thought", 1440, 470, 150, "pop", "b68:waiting", "b69"),
    I("st2p", "phone", 1442, 462, 60, "pop", "b68:buzz", "b69", sway=10, period=0.2),
    TOP("t4", "your brain *invents* a buzz", "b68:invents", "b69"),
    HOST("h2", "b69:if", "b70:twenty", [["search", "b69:patted"], ["happy", "b69:now"]], [["o", "b69:patted"], ["grin", "b69:now"]]),
    TOP("t5", "now you know *why*", "b69:now", "b70"),
    # the exam room: one phone in the next room, one face down on the desk
    I("dw", "doorway", 960, 640, 300, "pop", "b72:another", "b76", z=1),
    I("dwp", "phone", 1000, 640, 70, "pop", "b72:phones", "b76", z=2),
    *SEAT("ea", 1260, "b70:twenty", "b76", [["headDown", "b71:tests"], ["proud", "b74:better"]], [["neutral", "b70:twenty"], ["grin", "b74:better"]], **STUDENT),
    *SEAT("eb", 1660, "b70:twenty", "b76", [["headDown", "b71:tests"], ["tiltL", "b75:quiet"]], [["neutral", "b70:twenty"], ["tight", "b75:pull"]], **WOMAN),
    I("pa", "paper", 1380, 700, 90, "pop", "b71:tests", "b76"),
    I("pb", "paper", 1780, 700, 90, "pop", "b71:tests", "b76"),
    I("pbp", "phone", 1840, 770, 60, "pop", "b73:desk", "b76", pulse=1.1, beat=0.8),
    T("pbt", "face down", 1840, 860, 32, "bottom", "b73:face", "b76", weight=800, color="muted"),
    TOP("t6", "tests of memory and *focus*", "b71:tests", "b72"),
    TOP("t7", "phone in *another room*", "b72:another", "b73"),
    TOP("t8", "…or face down on the *desk*", "b73:others", "b74"),
    I("ok", "check", 1260, 470, 110, "pop", "b74:better", "b76", color="accent"),
    TOP("t9", "the other room did *better*", "b74:other", "b75"),
    TOP("t10", "even a quiet phone *pulls* at you", "b75:quiet", "b76"),
    CARD("c3", "TO BE FAIR", "Later studies vary", "not always this strong", 1350, 220, "b76:fair", "b77"),
    HOST("h3", "b77:so", None, [["explain", "b77:careful"], ["present", "b78:having"]], [["smile", "b77:so"]]),
    I("ph", "phone", 1350, 600, 180, "pop", "b78:phone", None),
    TOP("t11", "close by = harder to *focus*", "b78:close", None),
]})

# 5 · the office: constant email versus three times a day --------------------------------------------------
scenes.append({"id": "batch", "beats": R(79, 92), "elements": [
    BG("bg", "bgDesk", "b79:so", "b93"),
    HOST("h", "b79:so", "b80:twenty", [["chin", "b79:check"]], [["neutral", "b79:so"]], move=[[-300, GY, "b79:often", 1.0]]),
    TOP("t0", "what if you check *less*?", "b79:check", "b80"),
    CARD("c1", "THE EMAIL STUDY", "One week each way", "office workers", 1350, 220, "b80:twenty", "b81"),
    *SEAT("a", 1100, "b80:email", "b89", [["count", "b81:often"], ["holdHead", "b81:liked"], ["happy", "b83:swapped"], ["proud", "b84:fewer"]],
          [["neutral", "b80:email"], ["frown", "b81:liked"], ["smile", "b83:swapped"], ["grin", "b84:fewer"]], prop="phone", **WORKER),
    *[I(f"am{i}", "letter", 1000 + (i % 3) * 90, 420 - (i // 3) * 70, 60, "pop", f"b81:{w}", "b83:swapped")
      for i, w in enumerate(["one", "week", "some", "checked", "email", "often"])],
    TAG("at", "any time", 1100, 960, "b81:often", "b89", size=34),
    *SEAT("b", 1650, "b82:others", "b89", [["happy", "b82:three"], ["holdHead", "b83:swapped"], ["happy", "b84:fewer"], ["proud", "b86:batches"]],
          [["smile", "b82:three"], ["frown", "b83:swapped"], ["smile", "b84:fewer"], ["grin", "b86:batches"]], **WOMAN),
    *[I(f"bc{i}", "clock", 1560 + i * 90, 420, 60, "pop", "b82:three", "b89") for i in range(3)],
    TAG("bt", "3 times a day", 1650, 960, "b82:three", "b89", size=34, color="accent"),
    TOP("t1", "as often as they *liked*", "b81:often", "b82"),
    TOP("t2", "…or just *three times* a day", "b82:others", "b83"),
    TOP("t3", "then they *swapped*", "b83:swapped", "b84"),
    TOP("t4", "fewer checks, less *stress*", "b84:fewer", "b85"),
    *[I(f"bs{i}", "letter", 1780, 720 - i * 40, 70, "pop", "b85:still", f"b86:{w}") for i, w in enumerate(["they", "just", "did", "batches"])],
    I("bk", "check", 1780, 620, 100, "pop", "b86:batches", "b89", color="accent"),
    TOP("t5", "same emails, in *batches*", "b85:still", "b87"),
    TOP("t6", "no more *interruptions*", "b87:nobody", "b89"),
    HOST("h2", "b89:here's", None, [["lean", "b89:irony"], ["embarrassed", "b90:anxious"], ["shrug", "b91:opposite"], ["idle", "b92:but"]],
         [["neutral", "b89:here's"], ["tight", "b90:anxious"], ["smile", "b91:opposite"], ["neutral", "b92:but"]]),
    ST("ax", 1400, GY, "bottom", "b90:many", [["count", "b90:check"], ["holdHead", "b91:opposite"]], [["neutral", "b90:many"], ["frown", "b91:opposite"]],
       out="b92", prop="phone", **STUDENT),
    I("axc", "cloud", 1400, 440, 110, "pop", "b90:anxious", "b91:checking", color="muted"),
    I("axc2", "rain", 1400, 430, 200, "pop", "b91:checking", "b92", color="muted"),
    TOP("t7", "we check to feel *less* anxious", "b90:many", "b91"),
    TOP("t8", "…and it does the *opposite*", "b91:checking", "b92"),
    HERO("hero", "But it wasn't over yet.", "b92:but", None, size=90, y=300),
]})

# 6 · the good side: the phone book and the cups, ideas in odd places, the park bench, the guess ------------
scenes.append({"id": "good", "beats": R(93, 113), "elements": [
    BG("bg", "bgPlainRoom", "b93:because", "b100"),
    BG("bg2", "bgOutdoor", "b100:think", "b109:twenty"),
    BG("bg3", "bgPlainRoom", "b109:twenty", "b114"),
    HOST("h", "b93:because", "b94:twenty", [["explain", "b93:good"]], [["smile", "b93:because"]], move=[[-300, GY, "b93:you", 1.0]]),
    TOP("t0", "boredom might be *good* for you", "b93:because", "b94"),
    *SEAT("pa", 1150, "b94:twenty", "b98", [["headDown", "b95:copied"], ["chin", "b96:think"], ["victory", "b97:more"]],
          [["neutral", "b94:twenty"], ["o", "b95:phone"], ["neutral", "b96:think"], ["grin", "b97:more"]], prop="book", **STUDENT),
    *SEAT("pb", 1650, "b94:twenty", "b98", [["headDown", "b95:copied"], ["chin", "b96:think"], ["chin", "b97:hadn't"]],
          [["neutral", "b94:twenty"], ["o", "b95:phone"], ["neutral", "b97:hadn't"]], prop="book", **WOMAN),
    TOP("t1", "15 minutes copying *phone numbers*", "b95:fifteen", "b96", size=58),
    T("yw", "zzz", 1250, 560, 44, "pop", "b95:numbers", "b96", color="muted", weight=800),
    I("cu1", "pcup", 1320, 720, 80, "pop", "b96:plastic", "b98"),
    I("cu2", "pcup", 1820, 720, 80, "pop", "b96:cups", "b98"),
    TOP("t2", "uses for two plastic *cups*?", "b96:think", "b97"),
    *[I(f"ia{i}", "bulb", 1080 + i * 70, 460 - (i % 2) * 40, 60, "pop", f"b97:{w}", "b98") for i, w in enumerate(["bored", "group", "came", "more"])],
    I("ib", "bulb", 1650, 460, 60, "pop", "b97:hadn't", "b98"),
    TAG("ta", "bored first", 1150, 960, "b97:bored", "b98", size=34, color="accent"),
    TOP("t3", "bored first → *more* ideas", "b97:bored", "b98"),
    *SEAT("wd", 1350, "b98:when", "b100", [["chin", "b98:wander"], ["happy", "b99:new"]], [["neutral", "b98:when"], ["grin", "b99:new"]], **STUDENT),
    I("wdc", "thought", 1450, 460, 150, "pop", "b98:wander", "b100", sway=12, period=2.4),
    I("wdb", "bulb", 1452, 452, 70, "pop", "b99:ideas", "b100"),
    TOP("t4", "a wandering mind finds *ideas*", "b98:wander", "b100"),
    TOP("t5", "where do your best ideas *arrive*?", "b100:think", "b101"),
    I("sh", "shower", 1050, 600, 230, "pop", "b101:shower", "b103"),
    ST("shp", 1080, GY, "bottom", "b101:shower", [["happy", "b101:shower"]], [["smile", "b101:shower"]], out="b103", scale=0.6, **STUDENT),
    ST("wk", 1300, GY, "left", "b101:walk", [["happy", "b101:walk"]], [["smile", "b101:walk"]], out="b103", scale=0.6, move=[[1450, GY, "b101:walk", 2.0]], **WOMAN),
    I("bd", "bed", 1720, 800, 230, "pop", "b101:asleep", "b103"),
    *[I(f"ib{i}", "bulb", x, 520, 70, "pop", w, "b103") for i, (x, w) in enumerate([(1080, "b101:shower"), (1450, "b101:walk"), (1720, "b101:asleep")])],
    TOP("t6", "when nothing asks for your *attention*", "b102:those", "b103", size=58),
    TOP("t7", "a *calmer* benefit, too", "b103:calmer", "b104"),
    I("bn", "bench", 1350, 830, 330, "pop", "b104:twenty", "b109:twenty"),
    *SEAT("cm", 1350, "b104:twenty", "b109:twenty", [["headDown", "b104:sit"], ["idle", "b105:no"], ["happy", "b106:calmer"]],
          [["tight", "b104:sit"], ["neutral", "b105:no"], ["smile", "b106:calmer"]], hip=780, **STUDENT),
    I("st", "rain", 1350, 430, 200, "pop", "b104:sit", "b106:calmer", color="muted"),
    I("cl", "calm", 1350, 450, 150, "pop", "b106:calmer", "b109:twenty"),
    I("np", "phone", 1050, 500, 70, "pop", "b105:phone", "b106"),
    K("npk", 1050, 500, 100, "b105:phone", "b106"),
    I("nm", "wave", 1650, 500, 70, "pop", "b105:music", "b106"),
    K("nmk", 1650, 500, 100, "b105:music", "b106"),
    TOP("t8", "15 minutes alone: no phone, no *music*", "b104:alone", "b106", size=56),
    TOP("t9", "calmer and more *relaxed*", "b106:calmer", "b107"),
    TOP("t10", "strong feelings *settled*", "b107:strong", "b108"),
    HOST("h2", "b108:and", "b109:twenty", [["lean", "b108:favourite"]], [["grin", "b108:favourite"]]),
    TOP("t11", "my *favourite* part", "b108:favourite", "b109"),
    *SEAT("gs", 1350, "b109:twenty", "b113", [["chin", "b110:guessed"], ["idle", "b111:did"], ["happy", "b112:enjoyed"]],
          [["frown", "b110:guessed"], ["neutral", "b111:did"], ["grin", "b112:enjoyed"]], **STUDENT),
    I("gsc", "thought", 1460, 460, 160, "pop", "b110:guessed", "b111"),
    T("gst", "boring…", 1462, 452, 30, "pop", "b110:enjoy", "b111", weight=800),
    I("gck", "clock", 1650, 330, 110, "pop", "b110:twenty", "b113", sway=4, period=1.0),
    I("gsh", "heart", 1460, 460, 90, "pop", "b112:enjoyed", "b113", color="accent", pulse=1.1, beat=0.9),
    TOP("t12", "how much would you *enjoy* it?", "b110:guessed", "b111"),
    TOP("t13", "then they actually *did* it", "b111:then", "b112"),
    TOP("t14", "more than they *expected*", "b112:enjoyed", "b113"),
    HOST("h3", "b113:so", None, [["explain", "b113:hardest"]], [["smile", "b113:so"]]),
    TOP("t15", "the hardest part: *starting*", "b113:hardest", None),
]})

# 7 · five rules, acted out by the host himself ------------------------------------------------------------
scenes.append({"id": "rules", "beats": R(114, 138), "elements": [
    BG("bg", "bgLiving", "b114:so", "b116:rule"),
    BG("bg2", "bgKitchen", "b116:rule", "b121:rule"),
    BG("bg3", "bgStudy", "b121:rule", "b128:rule"),
    BG("bg4", "bgOutdoor", "b128:rule", "b131:wash"),
    BG("bg5", "bgKitchen", "b131:wash", "b135:rule"),
    BG("bg6", "bgLiving", "b135:rule", "b139"),
    HOST("h0", "b114:so", "b116:rule", [["explain", "b114:how"], ["count", "b115:five"]], [["smile", "b114:so"]]),
    TOP("t0", "five simple *rules*", "b115:five", "b116"),
    # rule 1: let the kettle boil
    HOST("h1", "b116:rule", "b121:rule", [["count", "b116:rule"], ["armsCrossed", "b117:kettle"], ["search", "b118:pocket"], ["happy", "b118:pocket"], ["chin", "b119:notice"], ["happy", "b120:only"]],
         [["smile", "b116:rule"], ["neutral", "b118:pocket"], ["smile", "b119:notice"], ["grin", "b120:only"]], frm="none", x=700),
    I("kt", "kettle", 1000, 640, 190, "pop", "b117:kettle", "b121"),
    I("kc", "thought", 820, 420, 150, "pop", "b119:mind", "b121", sway=10, period=2.4),
    TOP("r1", "rule 1: let the *kettle* boil", "b116:rule", "b121"),
    TAG("r1t", "phone stays in your pocket", 1300, 760, "b118:pocket", "b120", size=40),
    TAG("r1u", "just two minutes", 1300, 760, "b120:two", "b121", size=40, color="accent"),
    # rule 2: phone in another room
    ST("h2a", 700, GY, "none", "b121:rule", [["count", "b121:rule"], ["give", "b122:put"]], [["smile", "b121:rule"]], out="b123:not", exit="cut",
       prop="phone", move=[[1500, GY, "b122:put", 1.4]]),
    I("dw", "doorway", 1700, 640, 300, "pop", "b122:another", "b125", z=1),
    I("dwp", "phone", 1730, 640, 70, "pop", "b123:not", "b125", z=2),
    *SEAT("h2b", 1100, "b123:not", "b125", [["shrug", "b123:not"], ["point", "b124:another"]], [["neutral", "b123:not"], ["grin", "b124:another"]],
          frm="none"),
    I("dp", "phone", 1260, 760, 60, "pop", "b123:desk", "b124"),
    K("dpk", 1260, 760, 90, "b123:face", "b124"),
    TOP("r2", "rule 2: phone in *another room*", "b121:rule", "b125"),
    # rule 3: batches
    *SEAT("h3", 1100, "b125:rule", "b128:rule", [["count", "b125:rule"], ["happy", "b127:pick"]], [["smile", "b125:rule"]], frm="none", prop="phone"),
    *[I(f"bc{i}", "clock", 1350 + i * 180, 420, 100, "pop", "b127:set", "b128") for i in range(3)],
    *[I(f"bl{i}", "letter", 1350 + i * 180, 560, 70, "pop", "b127:email", "b128") for i in range(3)],
    TOP("r3", "rule 3: check in *batches*", "b125:rule", "b128"),
    # rule 4: stuck? do something boring
    HOST("h4a", "b128:rule", "b131:wash", [["count", "b128:rule"], ["chin", "b129:stuck"], ["happy", "b130:walk"]], [["smile", "b128:rule"], ["frown", "b129:stuck"], ["smile", "b130:walk"]],
         frm="none", move=[[1300, GY, "b130:walk", 2.5]]),
    I("sq", "question", 600, 380, 90, "pop", "b129:stuck", "b130"),
    TOP("r4", "rule 4: do something *boring*", "b128:rule", "b135"),
    HOST("h4b", "b131:wash", "b135:rule", [["give", "b131:dishes"], ["give", "b132:fold"], ["happy", "b134:plenty"]], [["neutral", "b131:wash"], ["grin", "b134:plenty"]],
         frm="none", x=1050, prop="dish"),
    I("sk", "sink", 1250, 760, 220, "pop", "b131:dishes", "b135"),
    I("ld", "shirt", 1550, 700, 140, "pop", "b132:laundry", "b135"),
    I("db", "bulb", 1050, 420, 110, "pop", "b134:ideas", "b135", pulse=1.08, beat=0.9),
    TAG("dbt", "room to wander", 1400, 520, "b133:give", "b134", size=40),
    # rule 5: ask what it's telling you
    *SEAT("h5", 1150, "b135:rule", "b138:then", [["count", "b135:rule"], ["chin", "b136:bored"], ["count", "b137:easy"]],
          [["smile", "b135:rule"], ["neutral", "b136:bored"]], frm="none", hip=745),
    I("q0", "thought", 1350, 470, 340, "pop", "b136:bored", "b138:then"),
    TAG("q1", "too easy?", 1350, 420, "b137:easy", "b138", size=30),
    TAG("q2", "too hard?", 1350, 465, "b137:hard", "b138", size=30),
    TAG("q3", "does it matter?", 1350, 510, "b137:matter", "b138", size=30, color="accent"),
    ST("h5b", 1150, GY, "none", "b138:then", [["happy", "b138:change"]], [["grin", "b138:change"]], out="b139", prop="book"),
    TOP("r5", "rule 5: ask what it's *telling* you", "b135:rule", "b139", size=58),
]})

# 8 · the twist, a classroom, learning to sit still, and the kettle again ------------------------------------
scenes.append({"id": "end", "tail": 2.6, "beats": R(139, 158), "elements": [
    BG("bg", "bgPlainRoom", "b139:so", "b141:most"),
    BG("bg2", "bgCampus", "b141:most", "b142:and"),
    BG("bg3", "bgLiving", "b142:and", "b147:so"),
    BG("bg4", "bgKitchen", "b147:so", None),
    HOST("h", "b139:so", "b140:those", [["explain", "b139:twist"]], [["smile", "b139:so"]], move=[[-300, GY, "b139:twist", 1.0]]),
    TOP("t0", "so here's the *twist*", "b139:twist", "b140"),
    *[e for i, x in enumerate([940, 1320, 1700]) for e in
      [I(f"mf{i}", "roomframe", x, 740, 360, "pop", "b140:those", "b141", z=1)]
      + SEAT(f"m{i}", x, "b140:those", "b141", [["wave", "b140:strange"]], [["smile", "b140:those"], ["grin", "b140:broken"]], sc=0.6, look=["short"])],
    TOP("t1", "not strange, not *broken*", "b140:strange", "b141"),
    ST("tc", 860, GY, "left", "b141:most", [["point", "b141:taught"]], [["smile", "b141:most"]], out="b142", prop="clipboard", **TEACHER),
    I("bd", "whiteboard", 1110, 440, 260, "pop", "b141:most", "b142"),
    T("bdt", "A B C   1 + 1", 1110, 415, 34, "pop", "b141:simply", "b142", weight=800),
    *[e for i, x in enumerate([1350, 1550, 1750]) for e in SEAT(f"k{i}", x, "b141:most", "b142", [["idle", "b141:most"]], [["smile", "b141:most"]], sc=0.5,
        **(WOMAN if i == 1 else STUDENT))],
    TOP("t2", "nobody taught us to be alone with our *minds*", "b141:never", "b142", size=56),
    *SEAT("hp", 1300, "b142:and", "b145:when", [["shrug", "b142:skill"], ["search", "b143:restless"], ["holdHead", "b143:minutes"], ["idle", "b144:slowly"], ["happy", "b144:settle"]],
          [["smile", "b142:and"], ["tight", "b143:restless"], ["neutral", "b144:slowly"], ["smile", "b144:settle"]], frm="left"),
    I("rs", "scribble", 1300, 400, 150, "pop", "b143:restless", "b144:slowly"),
    I("cl", "calm", 1300, 400, 150, "pop", "b144:settle", "b145"),
    TOP("t3", "like any skill: *practice*", "b142:practice", "b143"),
    TOP("t4", "restless… then it *settles*", "b143:first", "b145"),
    ST("hs", 1300, GY, "none", "b145:when", [["give", "b145:stop"], ["happy", "b146:room"]], [["neutral", "b145:when"], ["grin", "b146:room"]], out="b147:so", prop="phone"),
    I("tb", "table", 1500, 840, 220, "pop", "b145:stop", "b147"),
    I("hb", "bulb", 1300, 420, 110, "pop", "b146:room", "b147", pulse=1.08, beat=0.9),
    TOP("t5", "put the phone down… room to *work*", "b145:scrolling", "b147", size=58),
    HOST("hk", "b147:so", None, [["armsCrossed", "b147:kettle"], ["happy", "b147:boil"], ["chin", "b148:stay"], ["happy", "b149:like"], ["explain", "b150:challenge"],
                                  ["count", "b151:ten"], ["explainR", "b152:sit"], ["chin", "b153:notice"], ["lean", "b154:love"], ["search", "b155:reach"],
                                  ["happy", "b156:let"], ["wave", "b157:which"]],
         [["smile", "b147:so"], ["grin", "b149:like"], ["smile", "b150:challenge"], ["smile", "b154:love"], ["grin", "b157:which"]],
         frm="left", x=700, move=[[HX, GY, "b150:challenge", 1.2]]),
    I("kt", "kettle", 1000, 640, 190, "pop", "b147:kettle", "b150"),
    I("kc", "thought", 820, 420, 150, "pop", "b148:thoughts", "b150", sway=10, period=2.4),
    I("kh", "heart", 822, 412, 60, "pop", "b149:like", "b150", color="accent"),
    TOP("t6", "let it *boil*", "b147:boil", "b149"),
    TOP("t7", "you might like where they *go*", "b149:like", "b150"),
    TOP("t8", "your *challenge* this week", "b150:challenge", "b151"),
    T("ch1", "10 minutes", 1350, 480, 96, "pop", "b151:ten", "b154", weight=800),
    TAG("ch2", "no phone · no music · no screen", 1350, 620, "b151:phone", "b154", size=40, color="accent"),
    TOP("t9", "sit or walk… let it *wander*", "b152:just", "b153"),
    TOP("t10", "notice how you *feel*", "b153:notice", "b154"),
    I("eq", "phone", 1350, 520, 200, "pop", "b155:reach", "b157"),
    T("eq2", "?", 1480, 400, 110, "pop", "b155:bored", "b157", color="accent", weight=800),
    TOP("t11", "what do *you* reach for?", "b155:what's", "b157"),
    I("end", "heart", 1350, 540, 200, "pop", "b157:habit", None, color="accent", pulse=1.08, beat=1.2),
    TOP("t12", "which habit *next*?", "b157:habit", hero=True, size=80),
    T("t13", "@darealwhy", 1350, 820, 44, "bottom", "b158:comments", weight=M, color="muted"),
]})

(ROOT / "script").mkdir(exist_ok=True)
(ROOT / "script/script.json").write_text(json.dumps({"title": "The Psychology of People Who Can't Stand Being Bored", "scenes": scenes}, indent=1, ensure_ascii=False))
print(sum(len(s["elements"]) for s in scenes), "elements,", len(S), "sentences")
