/**
 * 复习逻辑 - 学习会话管理、记住/没记住流程、进度持久化
 */
(function() {
  'use strict';

  var STORAGE_KEY = 'chem_flashcard_progress';

  // ---- ReviewSession: manages a single study session ----
  function ReviewSession(cards, dataLoader) {
    this.dataLoader = dataLoader;
    this.originalCards = cards;
    this.queue = this._shuffle(cards.slice());
    this.currentIndex = 0;
    this.currentCard = null;
    this.totalOriginal = cards.length;
    this.completed = 0;

    // Track results per card attempt
    this.results = {
      remembered: [],   // [{cardId, kpId, timestamp}]
      forgotten: []     // [{cardId, kpId, timestamp}]
    };

    // Track per-kp forgotten count for weak point detection
    this.kpForgottenCount = {};
  }

  ReviewSession.prototype._shuffle = function(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  };

  ReviewSession.prototype.getCurrentCard = function() {
    if (this.currentIndex >= this.queue.length) return null;
    this.currentCard = this.queue[this.currentIndex];
    return this.currentCard;
  };

  ReviewSession.prototype.hasNext = function() {
    return this.currentIndex < this.queue.length;
  };

  ReviewSession.prototype.getProgress = function() {
    return {
      current: this.completed + 1,
      total: this.totalOriginal,
      percent: Math.round((this.completed / this.totalOriginal) * 100)
    };
  };

  ReviewSession.prototype.handleRemembered = function(card) {
    this.results.remembered.push({
      cardId: card.id,
      kpId: card.knowledgePointId,
      timestamp: Date.now()
    });
    this.completed++;
    this.currentIndex++;
  };

  ReviewSession.prototype.handleForgotten = function(card) {
    this.results.forgotten.push({
      cardId: card.id,
      kpId: card.knowledgePointId,
      timestamp: Date.now()
    });

    // Track per-kp forgotten count
    if (!this.kpForgottenCount[card.knowledgePointId]) {
      this.kpForgottenCount[card.knowledgePointId] = 0;
    }
    this.kpForgottenCount[card.knowledgePointId]++;

    this.completed++;
    this.currentIndex++;

    // Insert a reinforcement card from the same KP further in the queue
    var sameKpCards = this.dataLoader.getCardsForKp(card.knowledgePointId);
    var candidates = sameKpCards.filter(function(c) { return c.id !== card.id; });

    if (candidates.length > 0) {
      var reinforceCard = candidates[Math.floor(Math.random() * candidates.length)];
      // Insert 2-4 cards ahead in the queue
      var gap = Math.min(2 + Math.floor(Math.random() * 3), this.queue.length - this.currentIndex);
      var insertPos = this.currentIndex + gap;
      this.queue.splice(insertPos, 0, reinforceCard);
      // Increase total so progress still makes sense
      this.totalOriginal++;
    }
  };

  ReviewSession.prototype.getMemoryTip = function(card) {
    return {
      tip: card.back.memoryTip || '仔细回顾答案要点，加深印象。',
      formula: card.back.keyFormula || null
    };
  };

  ReviewSession.prototype.getReport = function() {
    var rememberedCount = this.results.remembered.length;
    var forgottenCount = this.results.forgotten.length;
    var total = rememberedCount + forgottenCount;
    var accuracy = total > 0 ? Math.round((rememberedCount / total) * 100) : 0;

    // Find weak knowledge points (forgotten >= 1)
    var weakKps = [];
    var self = this;
    Object.keys(this.kpForgottenCount).forEach(function(kpId) {
      var kp = self.dataLoader.getKpById(kpId);
      if (kp) {
        weakKps.push({
          id: kpId,
          name: kp.name,
          forgotCount: self.kpForgottenCount[kpId]
        });
      }
    });

    weakKps.sort(function(a, b) { return b.forgotCount - a.forgotCount; });

    return {
      total: total,
      remembered: rememberedCount,
      forgotten: forgottenCount,
      accuracy: accuracy,
      weakKps: weakKps
    };
  };

  ReviewSession.prototype.getWeakKpIds = function() {
    return Object.keys(this.kpForgottenCount);
  };

  // ---- Progress: persistent storage ----
  var Progress = {
    _load: function() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      } catch (e) {
        return {};
      }
    },

    _save: function(data) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {
        // localStorage full or disabled
      }
    },

    saveSessionResults: function(results) {
      var data = this._load();

      results.remembered.forEach(function(item) {
        if (!data[item.kpId]) {
          data[item.kpId] = { totalAttempts: 0, forgotCount: 0, lastReview: null };
        }
        data[item.kpId].totalAttempts++;
        data[item.kpId].lastReview = item.timestamp;
      });

      results.forgotten.forEach(function(item) {
        if (!data[item.kpId]) {
          data[item.kpId] = { totalAttempts: 0, forgotCount: 0, lastReview: null };
        }
        data[item.kpId].totalAttempts++;
        data[item.kpId].forgotCount++;
        data[item.kpId].lastReview = item.timestamp;
      });

      this._save(data);
    },

    getMastery: function(kpId) {
      var data = this._load();
      var kp = data[kpId];
      if (!kp || kp.totalAttempts === 0) return -1; // never studied
      return Math.round(((kp.totalAttempts - kp.forgotCount) / kp.totalAttempts) * 100);
    },

    // 0=never studied, 1=weak(<50%), 2=medium(50-80%), 3=strong(>80%)
    getMasteryLevel: function(kpId) {
      var m = this.getMastery(kpId);
      if (m < 0) return 0;
      if (m < 50) return 1;
      if (m <= 80) return 2;
      return 3;
    },

    getAllProgress: function() {
      return this._load();
    },

    clearAll: function() {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  window.ChemFlash = window.ChemFlash || {};
  window.ChemFlash.ReviewSession = ReviewSession;
  window.ChemFlash.Progress = Progress;
})();
