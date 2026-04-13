window.VAPITI_SPECIAL_RULES = [
  {
    id: "raze-jinggg",
    when: {
      favoriteAgent: "Raze"
    },
    vectorBoost: {
      aggression: 2
    },
    playerBoost: {
      jinggg: 4
    }
  },
  {
    id: "yoru-jawgemo",
    when: {
      favoriteAgent: "Yoru"
    },
    vectorBoost: {
      chaos: 2
    },
    conditionalPlayerBoost: {
      player: "jawgemo",
      dimension: "chaos",
      min: 4,
      amount: 5
    }
  },
  {
    id: "omen-tenz",
    when: {
      favoriteAgent: "Omen"
    },
    playerBoost: {
      tenz: 3
    }
  }
];
