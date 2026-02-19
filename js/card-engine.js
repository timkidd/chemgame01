/**
 * 翻卡引擎 - 3D翻转控制、内容加载、动画管理
 */
(function() {
  'use strict';

  var TYPE_LABELS = {
    concept: '概念理解',
    equation: '化学方程式',
    calculation: '化学计算',
    structure: '结构分析'
  };

  function CardEngine(options) {
    this.scene = document.getElementById('cardScene');
    this.body = document.getElementById('cardBody');
    this.frontEl = document.getElementById('cardFront');
    this.backEl = document.getElementById('cardBack');
    this.actionsEl = document.getElementById('cardActions');
    this.isFlipped = false;
    this.isAnimating = false;
    this.onFlipCallback = options.onFlip || function() {};

    this._bindEvents();
  }

  CardEngine.prototype._bindEvents = function() {
    var self = this;

    // Click to flip
    this.body.addEventListener('click', function(e) {
      // Don't flip if clicking hint button
      if (e.target.closest('.hint-toggle') || e.target.closest('.hint-text')) return;
      if (!self.isFlipped) {
        self.flip();
      }
    });

    // Touch swipe to flip
    var startX = 0;
    var startY = 0;
    this.body.addEventListener('touchstart', function(e) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    this.body.addEventListener('touchend', function(e) {
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        if (!self.isFlipped) {
          self.flip();
        }
      }
    }, { passive: true });

    // Hint toggle
    document.addEventListener('click', function(e) {
      var toggle = e.target.closest('.hint-toggle');
      if (toggle) {
        e.stopPropagation();
        var hintText = document.getElementById('hintText');
        if (hintText) {
          hintText.classList.toggle('show');
        }
      }
    });
  };

  CardEngine.prototype.flip = function() {
    if (this.isAnimating) return;
    this.isFlipped = true;
    this.body.classList.add('is-flipped');
    this.onFlipCallback();
  };

  CardEngine.prototype.loadCard = function(cardData, context) {
    var self = this;
    if (this.isAnimating) return;
    this.isAnimating = true;

    // If currently flipped, exit then enter
    if (this.isFlipped) {
      this._exitThenLoad(cardData, context);
    } else {
      this._enterNewCard(cardData, context);
    }
  };

  CardEngine.prototype._exitThenLoad = function(cardData, context) {
    var self = this;
    // Don't animate exit for the very first card
    this.body.classList.add('exit-right');

    setTimeout(function() {
      self.body.classList.remove('exit-right', 'exit-left', 'is-flipped');
      self.isFlipped = false;
      self._updateContent(cardData, context);
      self._playEnterAnimation();
    }, 420);
  };

  CardEngine.prototype._enterNewCard = function(cardData, context) {
    var self = this;
    this.isFlipped = false;
    this.body.classList.remove('is-flipped');
    this._updateContent(cardData, context);
    this._playEnterAnimation();
  };

  CardEngine.prototype._playEnterAnimation = function() {
    var self = this;
    this.body.classList.add('card-enter');
    setTimeout(function() {
      self.body.classList.remove('card-enter');
      self.isAnimating = false;
    }, 460);
  };

  CardEngine.prototype.exitCard = function(direction, callback) {
    var self = this;
    if (this.isAnimating) return;
    this.isAnimating = true;

    // Flash effect
    this.scene.classList.add(direction === 'right' ? 'flash-green' : 'flash-red');

    var exitClass = direction === 'right' ? 'exit-right' : 'exit-left';
    this.body.classList.add(exitClass);

    setTimeout(function() {
      self.scene.classList.remove('flash-green', 'flash-red');
      self.body.classList.remove(exitClass, 'is-flipped');
      self.isFlipped = false;
      self.isAnimating = false;
      if (callback) callback();
    }, 450);
  };

  CardEngine.prototype.loadAndEnter = function(cardData, context) {
    var self = this;
    this._updateContent(cardData, context);
    this.isFlipped = false;
    this.body.classList.remove('is-flipped');
    this._playEnterAnimation();
  };

  CardEngine.prototype._updateContent = function(cardData, context) {
    // Front side
    var typeBadge = document.getElementById('cardTypeBadge');
    var question = document.getElementById('cardQuestion');
    var hintText = document.getElementById('hintText');
    var cardHint = document.getElementById('cardHint');

    typeBadge.textContent = TYPE_LABELS[cardData.type] || '知识卡';
    question.innerHTML = this._formatText(cardData.front.question);

    if (cardData.front.hint) {
      cardHint.style.display = '';
      hintText.innerHTML = this._formatText(cardData.front.hint);
      hintText.classList.remove('show');
    } else {
      cardHint.style.display = 'none';
    }

    // Back side
    var answer = document.getElementById('cardAnswer');
    var formula = document.getElementById('cardFormula');

    answer.innerHTML = this._formatText(cardData.back.answer);

    if (cardData.back.keyFormula) {
      formula.innerHTML = cardData.back.keyFormula;
      formula.style.display = '';
    } else {
      formula.innerHTML = '';
      formula.style.display = 'none';
    }

    // Update KP tag
    if (context) {
      document.getElementById('currentKpTag').textContent = context;
    }

    // Hide actions until flipped
    this.actionsEl.classList.remove('visible');
  };

  CardEngine.prototype.showActions = function() {
    this.actionsEl.classList.add('visible');
  };

  CardEngine.prototype.hideActions = function() {
    this.actionsEl.classList.remove('visible');
  };

  CardEngine.prototype._formatText = function(text) {
    if (!text) return '';
    // Convert newlines to <br>, preserve HTML tags
    return text
      .replace(/\n/g, '<br>')
      .replace(/([A-Z][a-z]?)(\d+)/g, function(_, el, num) {
        // Don't auto-format if already in HTML tag or if it's a standalone number pattern
        return el + '<sub>' + num + '</sub>';
      });
  };

  CardEngine.prototype.reset = function() {
    this.isFlipped = false;
    this.isAnimating = false;
    this.body.classList.remove('is-flipped', 'card-enter', 'exit-right', 'exit-left');
    this.actionsEl.classList.remove('visible');
  };

  window.ChemFlash = window.ChemFlash || {};
  window.ChemFlash.CardEngine = CardEngine;
})();
