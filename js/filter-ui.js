/**
 * 筛选器UI - 三级联动（学期→章节→知识点）
 */
(function() {
  'use strict';

  function FilterUI(dataLoader) {
    this.dataLoader = dataLoader;
    this.selectedSemesters = [];
    this.selectedChapters = [];  // stores section IDs
    this.selectedKps = [];

    this.semesterEl = document.getElementById('semesterFilter');
    this.chapterEl = document.getElementById('chapterFilter');
    this.kpEl = document.getElementById('kpFilter');
    this.countEl = document.getElementById('cardCount');
    this.startBtn = document.getElementById('btnStartStudy');

    this.onStartStudy = null; // callback

    this._init();
  }

  FilterUI.prototype._init = function() {
    this._renderSemesters();
    this._bindSelectAll();
    this._bindStartButton();
  };

  FilterUI.prototype._renderSemesters = function() {
    var self = this;
    var semesters = this.dataLoader.getSemesters();
    var html = '';

    semesters.forEach(function(sem) {
      html += self._renderFilterItem(sem.id, sem.name, 'semester');
    });

    this.semesterEl.innerHTML = html;
    this._bindFilterClicks(this.semesterEl, 'semester');
  };

  FilterUI.prototype._renderChapters = function() {
    var self = this;

    if (this.selectedSemesters.length === 0) {
      this.chapterEl.innerHTML = '<div class="filter-placeholder">请先选择学期</div>';
      this.selectedChapters = [];
      this._renderKps();
      return;
    }

    var chapters = this.dataLoader.getChaptersAndSectionsBySemesterIds(this.selectedSemesters);
    var html = '';

    chapters.forEach(function(ch) {
      var book = self.dataLoader.getBookById(ch.bookId);
      var bookLabel = book ? book.shortName : '';

      // Chapter as a group header
      html += '<div class="filter-section-label">' + bookLabel + ' · ' + ch.name + '</div>';

      // Sections as selectable items
      (ch.sections || []).forEach(function(sec) {
        var kps = self.dataLoader.getKpsBySectionIds([sec.id]);
        var count = kps.length;
        html += self._renderFilterItem(sec.id, sec.name, 'chapter', count > 0 ? count : null);
      });
    });

    this.chapterEl.innerHTML = html || '<div class="filter-placeholder">暂无章节数据</div>';
    this.selectedChapters = [];
    this._bindFilterClicks(this.chapterEl, 'chapter');
    this._renderKps();
  };

  FilterUI.prototype._renderKps = function() {
    var self = this;

    if (this.selectedChapters.length === 0) {
      this.kpEl.innerHTML = '<div class="filter-placeholder">请先选择章节</div>';
      this.selectedKps = [];
      this._updateCount();
      return;
    }

    var kps = this.dataLoader.getKpsBySectionIds(this.selectedChapters);
    var html = '';

    kps.forEach(function(kp) {
      var mastery = window.ChemFlash.Progress.getMasteryLevel(kp.id);
      var cardCount = self.dataLoader.getCardsForKp(kp.id).length;
      html += self._renderKpItem(kp.id, kp.name, mastery, cardCount);
    });

    this.kpEl.innerHTML = html || '<div class="filter-placeholder">暂无知识点数据</div>';
    this.selectedKps = [];
    this._bindFilterClicks(this.kpEl, 'kp');
    this._updateCount();
  };

  FilterUI.prototype._renderFilterItem = function(id, text, group, badge) {
    var html = '<div class="filter-item" data-id="' + id + '" data-group="' + group + '">';
    html += '<div class="filter-checkbox"></div>';
    html += '<span class="filter-item-text">' + text + '</span>';
    if (badge) {
      html += '<span class="filter-item-badge">' + badge + '</span>';
    }
    html += '</div>';
    return html;
  };

  FilterUI.prototype._renderKpItem = function(id, text, mastery, cardCount) {
    var html = '<div class="filter-item" data-id="' + id + '" data-group="kp">';
    html += '<div class="filter-checkbox"></div>';
    html += '<span class="mastery-dot mastery-' + mastery + '"></span>';
    html += '<span class="filter-item-text">' + text + '</span>';
    if (cardCount) {
      html += '<span class="filter-item-badge">' + cardCount + '</span>';
    }
    html += '</div>';
    return html;
  };

  FilterUI.prototype._bindFilterClicks = function(container, group) {
    var self = this;
    var items = container.querySelectorAll('.filter-item[data-group="' + group + '"]');

    items.forEach(function(item) {
      item.addEventListener('click', function() {
        item.classList.toggle('selected');
        self._syncSelection(group);
      });
    });
  };

  FilterUI.prototype._syncSelection = function(group) {
    var self = this;

    if (group === 'semester') {
      this.selectedSemesters = this._getSelectedIds(this.semesterEl, 'semester');
      this._renderChapters();
    } else if (group === 'chapter') {
      this.selectedChapters = this._getSelectedIds(this.chapterEl, 'chapter');
      this._renderKps();
    } else if (group === 'kp') {
      this.selectedKps = this._getSelectedIds(this.kpEl, 'kp');
      this._updateCount();
    }
  };

  FilterUI.prototype._getSelectedIds = function(container, group) {
    var ids = [];
    container.querySelectorAll('.filter-item.selected[data-group="' + group + '"]').forEach(function(el) {
      ids.push(el.dataset.id);
    });
    return ids;
  };

  FilterUI.prototype._updateCount = function() {
    var count = 0;
    if (this.selectedKps.length > 0) {
      count = this.dataLoader.getCardCountForKpIds(this.selectedKps);
    }

    var numberEl = this.countEl.querySelector('.count-number');
    if (numberEl) {
      numberEl.textContent = count;
    }

    this.startBtn.disabled = count === 0;
  };

  FilterUI.prototype._bindSelectAll = function() {
    var self = this;

    document.querySelectorAll('[data-action="select-all"]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var target = btn.dataset.target;
        var container, group;

        if (target === 'semester') {
          container = self.semesterEl;
          group = 'semester';
        } else if (target === 'chapter') {
          container = self.chapterEl;
          group = 'chapter';
        } else if (target === 'kp') {
          container = self.kpEl;
          group = 'kp';
        }

        if (!container) return;

        var items = container.querySelectorAll('.filter-item[data-group="' + group + '"]');
        var allSelected = true;
        items.forEach(function(item) {
          if (!item.classList.contains('selected')) allSelected = false;
        });

        items.forEach(function(item) {
          if (allSelected) {
            item.classList.remove('selected');
          } else {
            item.classList.add('selected');
          }
        });

        self._syncSelection(group);
      });
    });
  };

  FilterUI.prototype._bindStartButton = function() {
    var self = this;
    this.startBtn.addEventListener('click', function() {
      if (self.selectedKps.length === 0) return;
      var cards = self.dataLoader.getCardsByKpIds(self.selectedKps);
      if (cards.length === 0) return;
      if (self.onStartStudy) {
        self.onStartStudy(cards);
      }
    });
  };

  FilterUI.prototype.getSelectedCards = function() {
    if (this.selectedKps.length === 0) return [];
    return this.dataLoader.getCardsByKpIds(this.selectedKps);
  };

  // Reload kp mastery dots (after a study session)
  FilterUI.prototype.refreshMastery = function() {
    if (this.selectedChapters.length > 0) {
      // Re-render KP list to update mastery dots
      var kps = this.dataLoader.getKpsBySectionIds(this.selectedChapters);
      var self = this;
      var html = '';
      kps.forEach(function(kp) {
        var mastery = window.ChemFlash.Progress.getMasteryLevel(kp.id);
        var cardCount = self.dataLoader.getCardsForKp(kp.id).length;
        html += self._renderKpItem(kp.id, kp.name, mastery, cardCount);
      });
      this.kpEl.innerHTML = html || '<div class="filter-placeholder">暂无知识点数据</div>';

      // Re-select previously selected kps
      var prevKps = this.selectedKps.slice();
      this._bindFilterClicks(this.kpEl, 'kp');
      prevKps.forEach(function(kpId) {
        var item = self.kpEl.querySelector('[data-id="' + kpId + '"]');
        if (item) item.classList.add('selected');
      });
      this.selectedKps = prevKps;
      this._updateCount();
    }
  };

  window.ChemFlash = window.ChemFlash || {};
  window.ChemFlash.FilterUI = FilterUI;
})();
