/**
 * 应用主控制器 - 视图切换、模块协调、事件绑定
 */
(function() {
  'use strict';

  var App = {
    dataLoader: null,
    filterUI: null,
    cardEngine: null,
    session: null,

    // ---- Init ----
    init: function() {
      // Initialize data
      this.dataLoader = window.ChemFlash.DataLoader.init(CHEMISTRY_DATA);

      // Initialize filter UI
      this.filterUI = new window.ChemFlash.FilterUI(this.dataLoader);
      this.filterUI.onStartStudy = this._startStudy.bind(this);

      // Initialize card engine
      this.cardEngine = new window.ChemFlash.CardEngine({
        onFlip: this._onCardFlipped.bind(this)
      });

      // Bind global events
      this._bindEvents();

      // Show welcome info
      this._showWelcomeInfo();
    },

    // ---- View Management ----
    _showView: function(viewId) {
      document.querySelectorAll('.view').forEach(function(v) {
        v.classList.remove('active');
      });
      var view = document.getElementById(viewId);
      if (view) {
        view.classList.add('active');
        // Scroll to top
        window.scrollTo(0, 0);
      }
    },

    // ---- Events ----
    _bindEvents: function() {
      var self = this;

      // Remember / Forget buttons
      document.getElementById('btnRemembered').addEventListener('click', function() {
        self._handleRemembered();
      });

      document.getElementById('btnForgotten').addEventListener('click', function() {
        self._handleForgotten();
      });

      // Continue practice (from tip view)
      document.getElementById('btnContinuePractice').addEventListener('click', function() {
        self._showView('cardView');
        self._showNextCard();
      });

      // Exit study
      document.getElementById('btnExitStudy').addEventListener('click', function() {
        self._endStudy();
      });

      // Back to home from report
      document.getElementById('btnBackHome').addEventListener('click', function() {
        self.filterUI.refreshMastery();
        self._showView('filterView');
      });

      // Review weak points
      document.getElementById('btnReviewWeak').addEventListener('click', function() {
        self._reviewWeakPoints();
      });

      // Stats modal
      document.getElementById('btnStats').addEventListener('click', function() {
        self._showStats();
      });

      document.getElementById('btnCloseStats').addEventListener('click', function() {
        document.getElementById('statsModal').classList.remove('active');
      });

      document.getElementById('statsModal').addEventListener('click', function(e) {
        if (e.target === this) {
          this.classList.remove('active');
        }
      });

      // Dark mode toggle
      document.getElementById('btnDarkMode').addEventListener('click', function() {
        document.body.classList.toggle('dark');
        try {
          localStorage.setItem('chem_dark_mode', document.body.classList.contains('dark') ? '1' : '0');
        } catch (e) {}
      });

      // Restore dark mode preference
      try {
        if (localStorage.getItem('chem_dark_mode') === '1') {
          document.body.classList.add('dark');
        }
      } catch (e) {}

      // Keyboard shortcuts
      document.addEventListener('keydown', function(e) {
        if (!self.session) return;
        var cardView = document.getElementById('cardView');
        if (!cardView.classList.contains('active')) return;

        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          if (!self.cardEngine.isFlipped) {
            self.cardEngine.flip();
          }
        } else if (e.key === 'ArrowRight' || e.key === 'j') {
          if (self.cardEngine.isFlipped) {
            self._handleRemembered();
          }
        } else if (e.key === 'ArrowLeft' || e.key === 'k') {
          if (self.cardEngine.isFlipped) {
            self._handleForgotten();
          }
        }
      });
    },

    // ---- Study Flow ----
    _startStudy: function(cards) {
      this.session = new window.ChemFlash.ReviewSession(cards, this.dataLoader);
      this._showView('cardView');
      this._showNextCard();
    },

    _showNextCard: function() {
      if (!this.session || !this.session.hasNext()) {
        this._endStudy();
        return;
      }

      var card = this.session.getCurrentCard();
      if (!card) {
        this._endStudy();
        return;
      }

      var context = this.dataLoader.getCardContext(card);
      var kp = this.dataLoader.getKpById(card.knowledgePointId);
      document.getElementById('currentKpTag').textContent = kp ? kp.name : '';

      // Update progress
      var progress = this.session.getProgress();
      document.getElementById('cardCounter').textContent = progress.current + ' / ' + progress.total;
      document.getElementById('progressFill').style.width = progress.percent + '%';

      // Load card
      this.cardEngine.loadAndEnter(card, context);
    },

    _onCardFlipped: function() {
      // Show action buttons after flip
      this.cardEngine.showActions();
    },

    _handleRemembered: function() {
      if (!this.session || !this.session.currentCard) return;
      var card = this.session.currentCard;

      this.session.handleRemembered(card);
      this.cardEngine.hideActions();

      var self = this;
      this.cardEngine.exitCard('right', function() {
        self._showNextCard();
      });
    },

    _handleForgotten: function() {
      if (!this.session || !this.session.currentCard) return;
      var card = this.session.currentCard;

      this.session.handleForgotten(card);
      this.cardEngine.hideActions();

      // Show memory tip
      var tip = this.session.getMemoryTip(card);
      document.getElementById('tipContent').innerHTML = this._formatTipText(tip.tip);
      var formulaEl = document.getElementById('tipFormula');
      if (tip.formula) {
        formulaEl.innerHTML = tip.formula;
        formulaEl.style.display = '';
      } else {
        formulaEl.innerHTML = '';
        formulaEl.style.display = 'none';
      }

      var self = this;
      this.cardEngine.exitCard('left', function() {
        self._showView('tipView');
      });
    },

    _endStudy: function() {
      if (!this.session) {
        this._showView('filterView');
        return;
      }

      // Save progress
      var results = this.session.results;
      window.ChemFlash.Progress.saveSessionResults(results);

      // Show report
      var report = this.session.getReport();
      document.getElementById('statTotal').textContent = report.total;
      document.getElementById('statRemembered').textContent = report.remembered;
      document.getElementById('statForgotten').textContent = report.forgotten;
      document.getElementById('statAccuracy').textContent = report.accuracy + '%';

      // Weak points
      var weakSection = document.getElementById('reportWeak');
      var weakList = document.getElementById('weakList');
      var reviewBtn = document.getElementById('btnReviewWeak');

      if (report.weakKps.length > 0) {
        weakSection.style.display = '';
        reviewBtn.style.display = '';
        var html = '';
        report.weakKps.forEach(function(kp) {
          html += '<li><span>' + kp.name + '</span><span style="color:var(--danger)">错 ' + kp.forgotCount + ' 次</span></li>';
        });
        weakList.innerHTML = html;
      } else {
        weakSection.style.display = 'none';
        reviewBtn.style.display = 'none';
      }

      this.cardEngine.reset();
      this._showView('reportView');
    },

    _reviewWeakPoints: function() {
      if (!this.session) return;
      var weakKpIds = this.session.getWeakKpIds();
      if (weakKpIds.length === 0) return;

      var cards = this.dataLoader.getCardsByKpIds(weakKpIds);
      if (cards.length === 0) return;

      this.session = new window.ChemFlash.ReviewSession(cards, this.dataLoader);
      this._showView('cardView');
      this._showNextCard();
    },

    // ---- Stats ----
    _showStats: function() {
      var allKps = this.dataLoader.getAllKps();
      var progress = window.ChemFlash.Progress.getAllProgress();
      var content = document.getElementById('statsContent');

      // Check if any progress exists
      if (Object.keys(progress).length === 0) {
        content.innerHTML = '<div class="stats-empty">暂无学习记录，开始学习后这里会显示你的进度。</div>';
        document.getElementById('statsModal').classList.add('active');
        return;
      }

      var html = '<ul class="stats-kp-list">';
      var studied = [];
      var notStudied = [];

      allKps.forEach(function(kp) {
        var p = progress[kp.id];
        if (p) {
          var mastery = Math.round(((p.totalAttempts - p.forgotCount) / p.totalAttempts) * 100);
          studied.push({ kp: kp, mastery: mastery, data: p });
        } else {
          notStudied.push(kp);
        }
      });

      // Sort studied by mastery (lowest first)
      studied.sort(function(a, b) { return a.mastery - b.mastery; });

      studied.forEach(function(item) {
        var color = item.mastery < 50 ? 'var(--danger)' : item.mastery <= 80 ? 'var(--warning)' : 'var(--accent)';
        html += '<li class="stats-kp-item">';
        html += '<span class="stats-kp-name">' + item.kp.name + '</span>';
        html += '<div class="stats-mastery-bar"><div class="stats-mastery-fill" style="width:' + item.mastery + '%;background:' + color + '"></div></div>';
        html += '<span class="stats-mastery-pct">' + item.mastery + '%</span>';
        html += '</li>';
      });

      if (notStudied.length > 0) {
        html += '<li class="stats-kp-item" style="color:var(--text-muted);font-size:12px;justify-content:center;padding:12px 0;">还有 ' + notStudied.length + ' 个知识点未学习</li>';
      }

      html += '</ul>';

      // Summary at top
      var totalStudied = studied.length;
      var totalKps = allKps.length;
      var avgMastery = studied.length > 0
        ? Math.round(studied.reduce(function(s, i) { return s + i.mastery; }, 0) / studied.length)
        : 0;

      var summary = '<div style="text-align:center;margin-bottom:16px;padding-bottom:16px;border-bottom:1px solid var(--border);">';
      summary += '<div style="font-size:13px;color:var(--text-muted);margin-bottom:4px;">已学习 ' + totalStudied + '/' + totalKps + ' 个知识点</div>';
      summary += '<div style="font-size:24px;font-weight:700;color:var(--primary);">平均掌握度 ' + avgMastery + '%</div>';
      summary += '</div>';

      content.innerHTML = summary + html;
      document.getElementById('statsModal').classList.add('active');
    },

    // ---- Helpers ----
    _formatTipText: function(text) {
      if (!text) return '';
      return text.replace(/\n/g, '<br>');
    },

    _showWelcomeInfo: function() {
      var counts = this.dataLoader.getTotalCounts();
      var subtitle = document.querySelector('.view-header .subtitle');
      if (subtitle) {
        subtitle.textContent = '共 ' + counts.knowledgePoints + ' 个知识点，' + counts.cards + ' 张卡片 | 按学期、章节或知识点筛选';
      }
    }
  };

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { App.init(); });
  } else {
    App.init();
  }

  window.ChemFlash = window.ChemFlash || {};
  window.ChemFlash.App = App;
})();
