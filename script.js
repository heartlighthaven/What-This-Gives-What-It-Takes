const patternData = {
  shut_down: {
    label: "I shut down",
    sentence: "shut down"
  },
  overthink: {
    label: "I overthink",
    sentence: "overthink"
  },
  people_please: {
    label: "I people please",
    sentence: "people please"
  },
  avoid: {
    label: "I avoid responding",
    sentence: "avoid responding"
  },
  control: {
    label: "I try to control everything",
    sentence: "try to control everything"
  },
  withdraw: {
    label: "I withdraw",
    sentence: "withdraw"
  },
  overexplain: {
    label: "I over explain",
    sentence: "over explain"
  },
  procrastinate: {
    label: "I procrastinate",
    sentence: "procrastinate"
  }
};

const givesData = {
  relief: {
    label: "Relief",
    phrase: "relief",
    line: "It can lower the intensity of what you are feeling in the moment."
  },
  control: {
    label: "Control",
    phrase: "a sense of control",
    line: "It can make things feel more manageable when uncertainty feels hard to hold."
  },
  safety: {
    label: "Safety",
    phrase: "a sense of safety",
    line: "It can help you feel less emotionally exposed."
  },
  distance: {
    label: "Distance",
    phrase: "distance",
    line: "It can create space between you and what feels overwhelming."
  },
  certainty: {
    label: "Certainty",
    phrase: "certainty",
    line: "It can make the unknown feel less threatening."
  },
  protection: {
    label: "Emotional protection",
    phrase: "emotional protection",
    line: "It can act like a shield when something feels too tender or risky."
  },
  avoidance: {
    label: "Avoiding discomfort",
    phrase: "a way to avoid discomfort",
    line: "It can help you move away from feelings you do not want to sit in."
  },
  space: {
    label: "Space",
    phrase: "space",
    line: "It can give you room when everything feels too close or too fast."
  }
};

const takesData = {
  connection: {
    label: "Connection",
    phrase: "connection"
  },
  growth: {
    label: "Growth",
    phrase: "growth"
  },
  honesty: {
    label: "Honesty",
    phrase: "honesty"
  },
  confidence: {
    label: "Confidence",
    phrase: "confidence"
  },
  opportunities: {
    label: "Opportunities",
    phrase: "opportunities"
  },
  understood: {
    label: "Being understood",
    phrase: "being understood"
  },
  closeness: {
    label: "Emotional closeness",
    phrase: "emotional closeness"
  },
  self_trust: {
    label: "Self trust",
    phrase: "self trust"
  }
};

let selectedPattern = null;
let selectedGives = [];
let selectedTakes = [];

const patternButtons = document.querySelectorAll(".pattern-btn");
const givesButtons = document.querySelectorAll(".gives-btn");
const takesButtons = document.querySelectorAll(".takes-btn");

const resultCard = document.getElementById("resultCard");
const patternText = document.getElementById("patternText");
const givesList = document.getElementById("givesList");
const takesList = document.getElementById("takesList");
const summaryText = document.getElementById("summaryText");

function formatList(items) {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function buildList(element, values, sourceData) {
  element.innerHTML = "";
  values.forEach((value) => {
    const li = document.createElement("li");
    li.textContent = sourceData[value].label;
    element.appendChild(li);
  });
}

function getSupportLine(values) {
  if (values.length === 0) return "";
  return givesData[values[0]].line;
}

function updateResult() {
  if (!selectedPattern || selectedGives.length === 0 || selectedTakes.length === 0) {
    resultCard.classList.add("hidden");
    return;
  }

  const pattern = patternData[selectedPattern];
  const givesPhrases = selectedGives.map((key) => givesData[key].phrase);
  const takesPhrases = selectedTakes.map((key) => takesData[key].phrase);

  patternText.textContent = pattern.label;
  buildList(givesList, selectedGives, givesData);
  buildList(takesList, selectedTakes, takesData);

  const givesSentence = formatList(givesPhrases);
  const takesSentence = formatList(takesPhrases);
  const supportLine = getSupportLine(selectedGives);

  summaryText.textContent =
    `When you ${pattern.sentence}, this pattern may give you ${givesSentence} in the moment. ` +
    `${supportLine} At the same time, it may be taking ${takesSentence}. ` +
    `Over time, this can create distance between you and what you need, want, or hope for.`;

  resultCard.classList.remove("hidden");
}

patternButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedPattern = button.dataset.pattern;

    patternButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    updateResult();
  });
});

givesButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (selectedGives.includes(value)) {
      selectedGives = selectedGives.filter((item) => item !== value);
      button.classList.remove("active");
    } else {
      selectedGives.push(value);
      button.classList.add("active");
    }

    updateResult();
  });
});

takesButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (selectedTakes.includes(value)) {
      selectedTakes = selectedTakes.filter((item) => item !== value);
      button.classList.remove("active");
    } else {
      selectedTakes.push(value);
      button.classList.add("active");
    }

    updateResult();
  });
});