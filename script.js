const PASSAGES = [
  {
    id: 1,
    title: "1. Mary and Lillian's Friendship",
    segments: [
      "Mary (0: ", { example: "and" }, ") Lillian are best friends. They met when they were 11 years old. They went ",
      { num: 21, answer: "to" },
      " the same elementary school in Philadelphia. Now Mary and Lilian ",
      { num: 22, answer: "are" },
      " adults and live in Chicago. Mary is ",
      { num: 23, answer: "a" },
      " nurse and Lillian works in marketing. Mary doesn't have any children. But Lillian ",
      { num: 24, answer: "has" },
      " one daughter and two sons. Mary is more active ",
      { num: 25, answer: "than" },
      " Lillian. Lillian doesn't like playing sports because she gets tired easily. Mary likes swimming ",
      { num: 26, answer: "and" },
      " doing yoga. Mary wants Lillian to try yoga. Lillian prefers to ",
      { num: 27, answer: ["watching", "watch"] },
      " television. She is lazy."
    ],
    vocab: [
      ["elementary school", "โรงเรียนประถม"],
      ["adults", "ผู้ใหญ่"],
      ["marketing", "การตลาด"],
      ["prefer", "ชอบมากกว่า, นิยมมากกว่า"],
      ["nurse", "พยาบาล"],
      ["active", "กระฉับกระเฉง"],
      ["lazy", "ขี้เกียจ"]
    ]
  },
  {
    id: 2,
    title: "2. My sister",
    segments: [
      "My sister is (0: ", { example: "a" }, ") very good artist. She began drawing when she ",
      { num: 21, answer: "was" },
      " a young girl. My son enjoys art, too, so she is teaching him how ",
      { num: 22, answer: "to" },
      " draw. He is learning a lot from her. For example, they often go to museums. They walk around and talk about what kinds ",
      { num: 23, answer: "of" },
      " paintings they like. Sometimes, they spend time in a park, where they sit quietly and draw. My sister teaches my son that it ",
      { num: 24, answer: "is good" },
      " to learn about nature. They often take long walks to look at trees ",
      { num: 25, answer: "and" },
      " flowers. Yesterday, my son showed me his picture of a tree. ",
      { num: 26, answer: "It" },
      " was very beautifull. ",
      { num: 27, answer: ["I am", "am"] },
      " so happy that my son can learn about art and nature from my sister"
    ],
    vocab: [
      ["artist", "ศิลปิน"],
      ["drawing", "การวาดภาพ"],
      ["museum", "พิพิธภัณฑ์"],
      ["nature", "ธรรมชาติ"],
      ["beautiful", "สวยงาม"],
      ["painting", "ภาพวาด (ใช้สีน้ำมัน, สีน้ำ ฯลฯ)"],
      ["quietly", "อย่างเงียบ ๆ"]
    ]
  },
  {
    id: 3,
    title: "3. Dear Tim",
    segments: [
      "Dear Tim,, How are you? (0: ", { example: "had" }, ") a bad cold last week. That's why I didn't call you. But I'm much better now. Can you come ",
      { num: 21, answer: "to" },
      " Lour house for lunch on Saturday at about 1 p.m.? We are going to cook some chicken. We will also have a salad. Sarah and John ",
      { num: 22, answer: "will be" },
      " there. It's John's birthday. My sister said that she will bake a cake ",
      { num: 23, answer: "for" },
      " him! Can you please bring a few bottles ",
      { num: 24, answer: "of" },
      " soda? Please get cold soda because Saturday will ",
      { num: 25, answer: "be" },
      " a very hot day. I really hope you can come! Oh, one more thing. ",
      { num: 26, answer: "How" },
      " will you get to my house - by car or by bus? Call me ",
      { num: 27, answer: "if" },
      " you need directions."
    ],
    vocab: [
      ["cold", "หวัด"],
      ["directions", "เส้นทาง / วิธีไปถึง"],
      ["bake", "อบ (อาหาร/เค้ก)"],
      ["soda", "น้ำอัดลม"],
      ["hope", "หวังว่า"]
    ]
  },
  {
    id: 4,
    title: "4. No more flies at home",
    segments: [
      "People (0: ", { example: "do" }, ") not want flies around their houses. Of course, the best way of reducing the fly population is ",
      { num: 21, answer: "to" },
      " find out where their food comes from ",
      { num: 22, answer: "and" },
      " remove it. However, ",
      { num: 23, answer: "when" },
      " this doesn't work, you can try hanging clear plastic bags ",
      { num: 24, answer: "that" },
      " are filled with water over the doer. People say this confuses flics, and they go away, although nobody knows exactly ",
      { num: 25, answer: "why" },
      " this works. One theory is that when the flies see a clear bag of water, they think. It's a lake ",
      { num: 26, answer: ["or a", "or"] },
      " pond Others say it's because light reflects on the water, and this makes the flies lose their way. But whatever the reason might ",
      { num: 27, answer: "be" },
      " lots of people are sure it works."
    ],
    vocab: [
      ["flies", "แมลงวัน (fly = แมลงวัน 1 ตัว, flies = พหูพจน์)"],
      ["population", "จำนวนประชากร"],
      ["confuse", "ทำให้สับสน"],
      ["theory", "ทฤษฎี"],
      ["reflect", "สะท้อน"]
    ]
  },
  {
    id: 5,
    title: "5. Teaching Children to Cook",
    segments: [
      "Do you enjoy cooking? Cooking is (0: ", { example: "a" }, ") fun and useful activity. Even young children can learn how ",
      { num: 21, answer: "to" },
      " make simple dishes. Kids just love working ",
      { num: 22, answer: "in" },
      " the kitchen, preparing healthy family meals with their parents. Of course, they also love eating the delicious food that they cook all ",
      { num: 23, answer: "by" },
      " themselves! By the time children are five or six years old, they can read simple recipes. Have them look at a cookbook and choose a dish. Then take them to the store to buy the ingredients. ",
      { num: 24, answer: "When" },
      " they get home, they can wash any fruits and vegetables. They can stir with a spoon, and break ",
      { num: 25, answer: "an" },
      " Legg into a bowl. You can also teach them to set the table before dinner, and to ",
      { num: 26, answer: "wash" },
      " the dishes after. They will ",
      { num: 27, answer: "be" },
      " Happy and proud, and they'll learn something, too."
    ],
    vocab: [
      ["activity", "กิจกรรม"],
      ["recipe", "สูตรอาหาร"],
      ["stir", "คน, กวน"],
      ["proud", "ภูมิใจ"],
      ["dish", "จานอาหาร / เมนู"],
      ["ingredients", "ส่วนผสม"],
      ["set the table", "จัดโต๊ะอาหาร"],
      ["useful", "มีประโยชน์"]
    ]
  },
  {
    id: 6,
    title: "6. Learning a new language",
    segments: [
      "There are many things to keep in mind when you learn a new language. ",
      { num: 21, answer: "For" },
      " example, you can repeat what you hear. When you listen ",
      { num: 22, answer: "to" },
      " CD's or watch a movie, don't just listen but try to repeat what people say. Also, try not to think ",
      { num: 23, answer: "about" },
      " the words in your own language. ",
      { num: 24, answer: "It" },
      " is always better to think in the foreign language first. If you do this many times, your language skills will soon improve. Last, don't worry when you ",
      { num: 25, answer: "make" },
      " a mistake. Mistakes ",
      { num: 26, answer: "are" },
      " absolutely normal as you learn a language, and in fact, you can even learn from them"
    ],
    vocab: [
      ["repeat", "พูดซ้ำ, พูดตาม"],
      ["improve", "พัฒนา, ทำให้ดีขึ้น"],
      ["mistake", "ความผิดพลาด"],
      ["normal", "ปกติ"],
      ["foreign language", "ภาษาต่างประเทศ"],
      ["skills", "ทักษะ"],
      ["absolutely", "อย่างแน่นอน"]
    ]
  },
  {
    id: 7,
    title: "7. Trash",
    segments: [
      "One man's trash is (0: ", { example: "another" }, ") man's treasure: that's ",
      { num: 21, answer: "what" },
      " Professor Elizabeth Phillips believes. Phillips is a professor at Torrance University's Rural Studio and runs the architecture and design program which teaches students sustainable design techniques ",
      { num: 22, answer: "such" },
      " as building real, livable homes out ",
      { num: 23, answer: "of" },
      " recycled garbage. ",
      { num: 24, answer: "Rather" },
      " than letting the materials go to waste, students learn to make them into something beautiful and functional. The program began only 17 years ago, but ",
      { num: 25, answer: "since" },
      " then, students have already built more than 100 spaces. Mary Smith is a second-year student ",
      { num: 26, answer: "who" },
      " used to study fashion. She changed her major after hearing about the program. \"I love doing something nice for someone else. People have told me that this has changed their\""
    ],
    vocab: [
      ["trash / garbage", "ขยะ"],
      ["sustainable design", "การออกแบบที่ยั่งยืน"],
      ["functional", "ใช้งานได้จริง"],
      ["major (v.)", "เลือกเรียนในสาขาวิชา (เช่น major in fashion)"],
      ["treasure", "สมบัติ ของมีค่า"],
      ["livable", "น่าอยู่ อยู่ได้จริง"],
      ["architecture", "สถาปัตยกรรม"],
      ["used to", "เคยทำในอดีตแต่ปัจจุบันไม่ได้ทำแล้ว"]
    ]
  },
  {
    id: 8,
    title: "8. United states",
    segments: [
      "Since the United States (0: ", { example: "is" }, ") trying to combat global warming and reduce its dependence ",
      { num: 21, answer: "on" },
      " fossil fuels, the United States is committed to identifying alternative sources of energy. Several attractive options have presented ",
      { num: 22, answer: "themselves" },
      " in the past few years. In ",
      { num: 23, answer: "spite" },
      " of the fact that there's still no clear frontrunner, \"clean\" sources ",
      { num: 24, answer: "like" },
      " solar, geothermal, and wind power are still some of the most attractive options. Natural gas has also been suggested as an alternative, but the environmental impact in extracting the gas is still unclear. Those ",
      { num: 25, answer: "who" },
      " advocate reduced consumption of disposable goods are also gaining influence. Americans consume close to 70 billion water bottles per year, which has ",
      { num: 26, answer: "resulted" },
      " in a serious waste disposal problem. It also threatens supplies of underground water that are needed ",
      { num: 27, answer: "for" },
      " the purposes of drinking and irrigating crops."
    ],
    vocab: [
      ["combat", "ต่อสู้ แก้ไข (เช่น combat global warming)"],
      ["alternative sources", "แหล่งพลังงานทางเลือก"],
      ["frontrunner", "ตัวเต็ง, ผู้มีโอกาสชนะมากที่สุด"],
      ["disposable goods", "สินค้าที่ใช้แล้วทิ้ง"],
      ["irrigating crops", "การชลประทานพืชผล"],
      ["dependence on", "การพึ่งพา"],
      ["geothermal", "พลังงานความร้อนใต้พิภพ"],
      ["advocate (v./n.)", "สนับสนุน / ผู้สนับสนุน"],
      ["waste disposal", "การกำจัดขยะ"]
    ]
  },
  {
    id: 9,
    title: "9. Anne of Green Gables",
    segments: [
      "Published (0: ", { example: "in" }, ") 1908, Anne of Green Gables is a book ",
      { num: 21, answer: "about" },
      " a brave red-haired girl. The story and its main character, Anne, ",
      { num: 22, answer: "are" },
      " famous around the world. One young girl growing ",
      { num: 23, answer: "up" },
      " in Argentina decided to read the book ",
      { num: 24, answer: "in" },
      " English. After finishing the first book, ",
      { num: 25, answer: "she" },
      " read all eight of the other \"Anne\" books. She loved the stories so much that she even colored ",
      { num: 26, answer: "her" },
      " hair red, like Anne's. Because of her love for the books, she decided to become an English teacher when she got older. Now she works at a university program for students who are learning English. She still reads Anne of Green Gables ",
      { num: 27, answer: "in" },
      " summer. Someday, she hopes to go to Prince Edward Island, Canada, with her young daughter to visit the imaginary home of Anne Shirley."
    ],
    vocab: [
      ["published", "ตีพิมพ์"],
      ["red-haired", "มีผมสีแดง"],
      ["grow up", "เติบโต, โตขึ้น"],
      ["imaginary", "ในจินตนาการ"],
      ["brave", "กล้าหาญ"],
      ["character", "ตัวละคร"],
      ["color one's hair", "ย้อมผม"]
    ]
  },
  {
    id: 10,
    title: "10. Travel Tips",
    segments: [
      "Have you always wanted (0: ", { example: "to" }, ") get away, but didn't think you could afford to ",
      { num: 21, answer: "do" },
      " so? There are many ways to travel for less money, as it ",
      { num: 22, answer: "turns" },
      " out, if you aren't afraid to take advantage ",
      { num: 23, answer: "of" },
      " unique deals. Many small airlines, for example, offer flights at ",
      { num: 24, answer: "really" },
      " low prices that they are called \"low-cost airlines\" Should you choose to use these airlines, however, ",
      { num: 25, answer: "it" },
      " is advised that you plan carefully. A complete trip may cost a little bit more than you expected. Also, you might have to ",
      { num: 26, answer: "pay" },
      " extra on a low-cost airline for services that are free on major airlines. Finally, many low-cost airlines don't fly into major cities, so figuring out how to reach certain destinations can take time. Still, for those ",
      { num: 27, answer: "who" },
      " don't mind some inconveniences low-cost airlines can make traveling a possibility."
    ],
    vocab: [
      ["get away", "ไปเที่ยว, หนีจากชีวิตประจำวัน"],
      ["take advantage of", "ใช้ประโยชน์จาก"],
      ["inconvenience", "ความไม่สะดวก"],
      ["afford", "สามารถจ่ายได้ / สามารถทำได้"],
      ["low-cost airline", "สายการบินต้นทุนต่ำ"],
      ["destination", "จุดหมายปลายทาง"]
    ]
  },
  {
    id: 11,
    title: "11. John Jones",
    segments: [
      "John Jones lives (0: ", { example: "in" }, ") the United States with ",
      { num: 21, answer: "his" },
      " wife, May. They ",
      { num: 22, answer: "have" },
      " two children, Saily ",
      { num: 23, answer: "and" },
      " Billy. Sally is ten years old, and Billy is five. The Jones family spends a lot ",
      { num: 24, answer: "of" },
      " time together on the weekends. The family often goes ",
      { num: 25, answer: "to" },
      " the park. There are so many things to do at the park. The children like to ride their bicycles. Their father, John, likes to take long walks. Their mother, Mary likes to sit ",
      { num: 26, answer: "on" },
      " a park bench and watch her husband and children enjoy themselves. Sometimes she ",
      { num: 27, answer: "brings" },
      " a piece of bread to give to the birds"
    ],
    vocab: []
  }
];

let currentPassageIndex = 0;
const userAnswers = {}; // key: `${passageId}-${num}` -> string
let checkedPassages = new Set();

const passageNavEl = document.getElementById("passageNav");
const quizAreaEl = document.getElementById("quizArea");
const answeredCountEl = document.getElementById("answeredCount");
const scoreCountEl = document.getElementById("scoreCount");
const totalBlanksEl = document.getElementById("totalBlanks");
const totalBlanksScoreEl = document.getElementById("totalBlanksScore");
const checkAllBtn = document.getElementById("checkAllBtn");
const resetPassageBtn = document.getElementById("resetPassageBtn");

function normalize(str) {
  return str.trim().toLowerCase().replace(/\s+/g, " ");
}

function isBlankCorrect(userVal, answer) {
  const cleanUser = normalize(userVal || "");
  if (!cleanUser) return false;
  const accepted = Array.isArray(answer) ? answer : [answer];
  return accepted.some((ans) => normalize(ans) === cleanUser);
}

function getBlanks(passage) {
  return passage.segments.filter((seg) => typeof seg === "object" && seg.num);
}

function updateStats() {
  const passage = PASSAGES[currentPassageIndex];
  const blanks = getBlanks(passage);
  let answered = 0;
  let score = 0;

  blanks.forEach((b) => {
    const val = userAnswers[`${passage.id}-${b.num}`] || "";
    if (val.trim() !== "") answered++;
    if (isBlankCorrect(val, b.answer)) score++;
  });

  answeredCountEl.textContent = answered;
  totalBlanksEl.textContent = blanks.length;
  scoreCountEl.textContent = checkedPassages.has(passage.id) ? score : 0;
  totalBlanksScoreEl.textContent = blanks.length;
}

function renderNav() {
  passageNavEl.innerHTML = "";
  PASSAGES.forEach((p, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `passage-tab ${idx === currentPassageIndex ? "active" : ""}`;
    btn.textContent = `บทที่ ${p.id}`;
    btn.addEventListener("click", () => {
      currentPassageIndex = idx;
      renderNav();
      renderQuiz();
      updateStats();
    });
    passageNavEl.appendChild(btn);
  });
}

function renderQuiz() {
  const passage = PASSAGES[currentPassageIndex];
  const isChecked = checkedPassages.has(passage.id);
  const blanks = getBlanks(passage);

  let score = 0;
  blanks.forEach((b) => {
    if (isBlankCorrect(userAnswers[`${passage.id}-${b.num}`], b.answer)) score++;
  });

  const titleEl = document.createElement("h2");
  titleEl.className = "passage-title";
  titleEl.textContent = passage.title;

  const textEl = document.createElement("div");
  textEl.className = "passage-text";

  passage.segments.forEach((seg) => {
    if (typeof seg === "string") {
      textEl.appendChild(document.createTextNode(seg));
    } else if (seg.example) {
      const ex = document.createElement("strong");
      ex.textContent = `${seg.example})`;
      textEl.appendChild(ex);
    } else if (seg.num) {
      const key = `${passage.id}-${seg.num}`;
      const currentVal = userAnswers[key] || "";

      const wrap = document.createElement("span");
      wrap.className = "blank-wrap";

      const numSpan = document.createElement("span");
      numSpan.className = "blank-num";
      numSpan.textContent = `(${seg.num})`;

      const input = document.createElement("input");
      input.type = "text";
      input.className = "blank-input";
      input.value = currentVal;
      input.setAttribute("aria-label", `ข้อ ${seg.num}`);

      if (isChecked) {
        input.classList.add(isBlankCorrect(currentVal, seg.answer) ? "correct" : "wrong");
      }

      input.addEventListener("input", (e) => {
        userAnswers[key] = e.target.value;
        if (checkedPassages.has(passage.id)) {
          checkedPassages.delete(passage.id);
          renderQuiz();
        }
        updateStats();
      });

      wrap.appendChild(numSpan);
      wrap.appendChild(input);

      if (isChecked) {
        const ansLabel = Array.isArray(seg.answer) ? seg.answer.join(" / ") : seg.answer;
        const hint = document.createElement("span");
        hint.className = "answer-hint";
        hint.textContent = `[เฉลย: ${ansLabel}]`;
        wrap.appendChild(hint);
      }

      textEl.appendChild(wrap);
    }
  });

  quizAreaEl.innerHTML = "";
  quizAreaEl.appendChild(titleEl);

  if (isChecked) {
    const box = document.createElement("div");
    box.className = "result-box";
    box.textContent = `ผลการตรวจ "${passage.title}": ได้ ${score} / ${blanks.length} คะแนน`;
    quizAreaEl.appendChild(box);
  }

  quizAreaEl.appendChild(textEl);

  if (passage.vocab && passage.vocab.length > 0) {
    const vocabSection = document.createElement("section");
    vocabSection.className = "vocab-section";

    const vTitle = document.createElement("h3");
    vTitle.textContent = "คำศัพท์น่ารู้ประจำบท";
    vocabSection.appendChild(vTitle);

    const ul = document.createElement("ul");
    ul.className = "vocab-grid";
    passage.vocab.forEach(([word, meaning]) => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${word}</strong> = ${meaning}`;
      ul.appendChild(li);
    });

    vocabSection.appendChild(ul);
    quizAreaEl.appendChild(vocabSection);
  }
}

checkAllBtn.addEventListener("click", () => {
  const passage = PASSAGES[currentPassageIndex];
  checkedPassages.add(passage.id);
  renderQuiz();
  updateStats();
});

resetPassageBtn.addEventListener("click", () => {
  const passage = PASSAGES[currentPassageIndex];
  const blanks = getBlanks(passage);
  blanks.forEach((b) => {
    delete userAnswers[`${passage.id}-${b.num}`];
  });
  checkedPassages.delete(passage.id);
  renderQuiz();
  updateStats();
});

renderNav();
renderQuiz();
updateStats();