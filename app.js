(function () {
  const DIMENSIONS = ["aggression", "risk", "efficiency", "stability", "teamplay", "chaos"];

  const state = {
    stage1Index: 0,
    stage2Index: 0,
    stage1Totals: createEmptyTotals(),
    stage2Totals: createEmptyTotals(),
    playerBonuses: {},
    categoryKey: null,
    favoriteAgent: null
  };

  const stage1Bounds = computeBounds(window.VAPITI_STAGE1_QUESTIONS);
  const stage2Bounds = Object.keys(window.VAPITI_STAGE2_QUESTIONS).reduce(function (accumulator, key) {
    accumulator[key] = computeBounds(window.VAPITI_STAGE2_QUESTIONS[key]);
    return accumulator;
  }, {});

  const screens = {
    start: document.getElementById("start-screen"),
    quiz: document.getElementById("quiz-screen"),
    result: document.getElementById("result-screen")
  };

  const startButton = document.getElementById("start-button");
  const restartButton = document.getElementById("restart-button");
  const stageLabel = document.getElementById("stage-label");
  const progressLabel = document.getElementById("progress-label");
  const progressFill = document.getElementById("progress-fill");
  const categoryLock = document.getElementById("category-lock");
  const questionText = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const resultPlayer = document.getElementById("result-player");
  const resultImage = document.getElementById("result-image");
  const resultTitle = document.getElementById("result-title");
  const resultCategory = document.getElementById("result-category");
  const resultDescription = document.getElementById("result-description");
  const resultKeywords = document.getElementById("result-keywords");
  const resultHero = resultImage ? resultImage.parentElement : null;

  startButton.addEventListener("click", startQuiz);
  restartButton.addEventListener("click", resetQuiz);

  function createEmptyTotals() {
    return DIMENSIONS.reduce(function (accumulator, key) {
      accumulator[key] = 0;
      return accumulator;
    }, {});
  }

  function resetState() {
    state.stage1Index = 0;
    state.stage2Index = 0;
    state.stage1Totals = createEmptyTotals();
    state.stage2Totals = createEmptyTotals();
    state.playerBonuses = {};
    state.categoryKey = null;
    state.favoriteAgent = null;
  }

  function showScreen(target) {
    Object.values(screens).forEach(function (screen) {
      screen.classList.remove("active");
    });
    target.classList.add("active");
  }

  function startQuiz() {
    resetState();
    showScreen(screens.quiz);
    renderStage1Question();
  }

  function resetQuiz() {
    resetState();
    showScreen(screens.start);
  }

  function renderStage1Question() {
    const question = window.VAPITI_STAGE1_QUESTIONS[state.stage1Index];
    renderQuestion({
      stage: "第一阶段",
      current: state.stage1Index + 1,
      total: window.VAPITI_STAGE1_QUESTIONS.length,
      question: question,
      lockedCategory: null,
      onSelect: function (option) {
        applyOption(state.stage1Totals, option);

        if (state.stage1Index < window.VAPITI_STAGE1_QUESTIONS.length - 1) {
          state.stage1Index += 1;
          renderStage1Question();
          return;
        }

        state.categoryKey = determineCategoryKey();
        state.stage2Index = 0;
        renderStage2Question();
      }
    });
  }

  function renderStage2Question() {
    const questionSet = window.VAPITI_STAGE2_QUESTIONS[state.categoryKey];
    if (!questionSet || !questionSet.length) {
      renderResult(calculateFinalMatch());
      showScreen(screens.result);
      return;
    }

    const question = questionSet[state.stage2Index];
    const category = getCategory(state.categoryKey);

    renderQuestion({
      stage: "第二阶段",
      current: state.stage2Index + 1,
      total: questionSet.length,
      question: question,
      lockedCategory: category.name,
      onSelect: function (option) {
        applyOption(state.stage2Totals, option);

        if (option.favoriteAgent) {
          state.favoriteAgent = option.favoriteAgent;
        }

        if (option.playerBoost) {
          applyPlayerBoosts(state.playerBonuses, option.playerBoost);
        }

        if (state.stage2Index < questionSet.length - 1) {
          state.stage2Index += 1;
          renderStage2Question();
          return;
        }

        renderResult(calculateFinalMatch());
        showScreen(screens.result);
      }
    });
  }

  function renderQuestion(config) {
    const progress = (config.current / config.total) * 100;
    const shuffledOptions = shuffleArray(config.question.options);

    stageLabel.textContent = config.stage;
    progressLabel.textContent = "第 " + config.current + " / " + config.total + " 题";
    progressFill.style.width = progress + "%";
    questionText.textContent = config.question.text;
    optionsContainer.innerHTML = "";

    if (config.lockedCategory) {
      categoryLock.textContent = "已锁定定位：" + config.lockedCategory;
      categoryLock.classList.add("active");
    } else {
      categoryLock.textContent = "";
      categoryLock.classList.remove("active");
    }

    shuffledOptions.forEach(function (option, index) {
      const button = document.createElement("button");
      button.className = "option-button";
      button.type = "button";
      button.innerHTML =
        '<span class="option-tag">选项 ' + String.fromCharCode(65 + index) + "</span>" +
        '<span class="option-copy">' + option.text + "</span>";
      button.addEventListener("click", function () {
        config.onSelect(option);
      });
      optionsContainer.appendChild(button);
    });
  }

  function applyOption(targetTotals, option) {
    Object.keys(option.score).forEach(function (key) {
      targetTotals[key] += option.score[key];
    });
  }

  function applyPlayerBoosts(targetBonuses, boosts) {
    Object.keys(boosts).forEach(function (playerId) {
      targetBonuses[playerId] = (targetBonuses[playerId] || 0) + boosts[playerId];
    });
  }

  function computeBounds(questionSet) {
    return DIMENSIONS.reduce(function (accumulator, dimension) {
      accumulator[dimension] = questionSet.reduce(function (memo, question) {
        const values = question.options.map(function (option) {
          return option.score[dimension] || 0;
        });
        memo.min += Math.min.apply(null, values);
        memo.max += Math.max.apply(null, values);
        return memo;
      }, { min: 0, max: 0 });
      return accumulator;
    }, {});
  }

  function normalizeVector(totals, bounds) {
    return DIMENSIONS.reduce(function (accumulator, key) {
      const min = bounds[key].min;
      const max = bounds[key].max;
      const ratio = max === min ? 0.5 : (totals[key] - min) / (max - min);
      accumulator[key] = clamp(roundToTenth(1 + ratio * 4), 1, 5);
      return accumulator;
    }, {});
  }

  function determineCategoryKey() {
    const normalized = normalizeVector(state.stage1Totals, stage1Bounds);
    const ranked = window.VAPITI_ARCHETYPES.map(function (category) {
      return {
        key: category.key,
        distance: getDistance(normalized, category.traits)
      };
    }).sort(function (a, b) {
      return a.distance - b.distance;
    });

    return ranked[0].key;
  }

  function calculateFinalMatch() {
    const category = getCategory(state.categoryKey);
    const categoryPlayers = window.VAPITI_PLAYERS.filter(function (player) {
      return player.categoryKey === state.categoryKey;
    });

    const combinedTotals = DIMENSIONS.reduce(function (accumulator, key) {
      accumulator[key] = state.stage1Totals[key] + state.stage2Totals[key];
      return accumulator;
    }, {});

    const combinedBounds = DIMENSIONS.reduce(function (accumulator, key) {
      accumulator[key] = {
        min: stage1Bounds[key].min + stage2Bounds[state.categoryKey][key].min,
        max: stage1Bounds[key].max + stage2Bounds[state.categoryKey][key].max
      };
      return accumulator;
    }, {});

    const finalVector = normalizeVector(combinedTotals, combinedBounds);
    const finalBonuses = Object.assign({}, state.playerBonuses);

    applySpecialRules(finalVector, finalBonuses, {
      favoriteAgent: state.favoriteAgent
    });

    const rankedPlayers = categoryPlayers.map(function (player) {
      const distance = getDistance(finalVector, player.traits);
      const bonus = finalBonuses[player.id] || 0;
      return {
        player: player,
        score: 30 - distance + bonus
      };
    }).sort(function (a, b) {
      return b.score - a.score;
    });

    if (!rankedPlayers.length) {
      return {
        category: category,
        player: {
          name: "暂无匹配",
          image: "./assets/images/zmjjkk.png",
          titleCn: "结果生成失败",
          descriptionCn: "当前分类下没有可用的选手模板。",
          keywordsCn: ["缺失", "占位", "回退"]
        }
      };
    }

    return {
      category: category,
      player: rankedPlayers[0].player
    };
  }

  function applySpecialRules(vector, playerBonuses, context) {
    window.VAPITI_SPECIAL_RULES.forEach(function (rule) {
      if (context.favoriteAgent !== rule.when.favoriteAgent) {
        return;
      }

      if (rule.vectorBoost) {
        Object.keys(rule.vectorBoost).forEach(function (key) {
          vector[key] = clamp(vector[key] + rule.vectorBoost[key], 1, 5);
        });
      }

      if (rule.playerBoost) {
        applyPlayerBoosts(playerBonuses, rule.playerBoost);
      }

      if (rule.conditionalPlayerBoost) {
        const conditional = rule.conditionalPlayerBoost;
        if (vector[conditional.dimension] >= conditional.min) {
          playerBonuses[conditional.player] = (playerBonuses[conditional.player] || 0) + conditional.amount;
        }
      }
    });
  }

  function getDistance(source, target) {
    return DIMENSIONS.reduce(function (total, key) {
      return total + Math.abs(source[key] - target[key]);
    }, 0);
  }

  function getCategory(key) {
    return window.VAPITI_ARCHETYPES.find(function (category) {
      return category.key === key;
    }) || {
      key: key,
      name: "未知分类"
    };
  }

  function renderResult(result) {
    resultPlayer.textContent = result.player.name;
    if (resultImage) {
      resultImage.onerror = function () {
        resultImage.onerror = null;
        resultImage.removeAttribute("src");
        resultImage.alt = result.player.name || "";

        if (resultHero) {
          resultHero.style.display = "none";
        }
      };

      if (resultHero) {
        resultHero.style.display = "";
      }

      resultImage.src = result.player.image || "";
      resultImage.alt = result.player.name;
    }
    resultTitle.textContent = result.player.titleCn || (result.player.name + " 型选手");
    resultCategory.textContent = result.category.name;
    resultDescription.textContent = result.player.descriptionCn || "";
    resultKeywords.innerHTML = "";

    (result.player.keywordsCn || []).forEach(function (keyword) {
      const pill = document.createElement("span");
      pill.className = "keyword-pill";
      pill.textContent = keyword;
      resultKeywords.appendChild(pill);
    });
  }

  function roundToTenth(value) {
    return Math.round(value * 10) / 10;
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function shuffleArray(list) {
    const result = list.slice();

    for (let index = result.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      const temp = result[index];
      result[index] = result[swapIndex];
      result[swapIndex] = temp;
    }

    return result;
  }
})();
