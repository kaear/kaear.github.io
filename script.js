/* THE ROBOT: reads words.js and builds the page. You never need to touch this. */

if (typeof me === "undefined") {
  document.body.innerHTML = "<h2 style='padding:40px;color:#fff'>Oops! words.js has a typo. Look for a missing comma or backtick near your last change.</h2>";
} else {
  const find = id => document.getElementById(id);

  // small makers: each turns a bit of words.js into a bit of page
  const picture = p => p ? `<img class="pic" src="pictures/${p}" alt="">` : "";
  const text  = t => t ? `<p>${t}</p>` : "";
  const tags  = t => t ? `<div class="row">${t.map(x => `<span class="tag">${x}</span>`).join("")}</div>` : "";
  const links = l => l ? `<div class="row">${Object.entries(l).map(([word, url]) => `<a class="link" href="${url}">${word}</a>`).join("")}</div>` : "";
  const tale  = c => ["once", "so", "end"].filter(k => c[k]).map(k => `<p><b>${{ once: "Once,", so: "So", end: "In the end," }[k]}</b> ${c[k]}</p>`).join("");
  const card  = c => `<article class="card">${picture(c.picture)}<h3>${c.title}</h3>${c.when ? `<p class="when">${c.when}</p>` : ""}${text(c.text)}${tale(c)}${tags(c.tags)}${links(c.links)}</article>`;

  // fill the page
  find("hello").innerHTML = me.hello;
  find("intro").innerHTML = me.intro;
  find("hint").innerHTML = me.hint || "";
  find("buttons").innerHTML = me.chapters.map((s, i) => `<a href="#chapter${i + 1}"><small>Chapter ${i + 1}</small>${s.name}</a>`).join("");
  find("chapters").innerHTML = me.chapters.map((s, i) => `
    <section id="chapter${i + 1}">
      <div class="top"><div><p class="chapter">Chapter ${i + 1}</p><h2>${s.title}</h2>${text(s.text)}${tags(s.tags)}${links(s.links)}</div>${picture(s.picture)}</div>
      ${s.cards ? `<div class="cards">${s.cards.map(card).join("")}</div>` : ""}
      ${s.next ? `<p class="next">${s.next}</p>` : ""}
    </section>`).join("");

  // tap the bunnies: next line of the story, plus a hop
  let turn = 0;
  find("bubble").textContent = me.bunnySays[0];
  find("bunnies").onclick = () => {
    turn = (turn + 1) % me.bunnySays.length;
    find("bubble").textContent = me.bunnySays[turn];
    find("hopping").classList.add("hop");
  };
  find("hopping").onanimationend = () => find("hopping").classList.remove("hop");

  // GLOW: when the mouse moves, move the light to the same spot
  onpointermove = mouse => {
    if (mouse.pointerType !== "mouse") return;   // fingers don't have a cursor, so skip phones
    find("glow").style.opacity = find("cover").contains(mouse.target) ? 0 : .7;   // no glow on the cover, so the photo keeps its real colors
    find("glow").style.transform = `translate(${mouse.clientX}px, ${mouse.clientY}px)`;
  };
  document.documentElement.onpointerleave = () => find("glow").style.opacity = 0;

  // PEEK: move the round hole to the cursor, and close it when the cursor leaves
  find("cover").onpointermove = find("cover").onpointerdown = mouse => {
    const box = find("cover").getBoundingClientRect();
    find("photo").style.setProperty("--x", mouse.clientX - box.left + "px");
    find("photo").style.setProperty("--y", mouse.clientY - box.top + "px");
    find("photo").classList.add("on");
  };
  find("cover").onpointerleave = () => find("photo").classList.remove("on");

  // scroll: the small bunny walks from the left side to the right side
  onscroll = () => {
    // FOLLOW: once your title is gone, send the buttons to the top right
    const title = document.querySelector(".hello"), buttons = find("buttons");
    const follow = scrollY > title.offsetTop + title.offsetHeight;
    if (follow && !buttons.classList.contains("follow")) find("spot").style.height = buttons.offsetHeight + "px";   // save their old seat
    if (!follow) find("spot").style.height = "";
    buttons.classList.toggle("follow", follow);
    [...buttons.children].forEach((a, i) => {   // color the chapter being read
      const box = find("chapter" + (i + 1)).getBoundingClientRect();
      a.classList.toggle("here", box.top < innerHeight * .6 && box.bottom >= innerHeight * .6);
    });

    const far = scrollY / (document.documentElement.scrollHeight - innerHeight);
    const hop = Math.abs(Math.sin(scrollY / 60)) * 12;
    find("walker").style.transform = `translate(${far * (document.documentElement.clientWidth - 62)}px, ${-hop}px)`;
  };
  onscroll();
}
