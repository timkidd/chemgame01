/**
 * 数据加载器 - 建立索引，提供查询接口
 */
(function() {
  'use strict';

  var DataLoader = {
    _data: null,
    _index: {
      booksBySemester: {},    // semesterId -> [book]
      chaptersByBook: {},     // bookId -> [chapter]
      sectionsByChapter: {},  // chapterId -> [section]
      kpBySection: {},        // sectionId -> [kp]
      cardsByKp: {},          // kpId -> [card]
      kpById: {},             // kpId -> kp
      sectionById: {},        // sectionId -> section
      chapterById: {},        // chapterId -> chapter
      bookById: {}            // bookId -> book
    },

    init: function(data) {
      this._data = data;
      this._buildIndex();
      return this;
    },

    _buildIndex: function() {
      var d = this._data;
      var idx = this._index;

      // Index books by id
      d.books.forEach(function(b) {
        idx.bookById[b.id] = b;
      });

      // Index semesters -> books
      d.semesters.forEach(function(sem) {
        idx.booksBySemester[sem.id] = sem.bookIds.map(function(bid) {
          return idx.bookById[bid];
        });
      });

      // Index chapters by book, sections by chapter
      d.chapters.forEach(function(ch) {
        idx.chapterById[ch.id] = ch;
        if (!idx.chaptersByBook[ch.bookId]) {
          idx.chaptersByBook[ch.bookId] = [];
        }
        idx.chaptersByBook[ch.bookId].push(ch);

        (ch.sections || []).forEach(function(sec) {
          idx.sectionById[sec.id] = sec;
          sec._chapterId = ch.id;
          sec._bookId = ch.bookId;
          if (!idx.sectionsByChapter[ch.id]) {
            idx.sectionsByChapter[ch.id] = [];
          }
          idx.sectionsByChapter[ch.id].push(sec);
        });
      });

      // Index knowledge points by section
      d.knowledgePoints.forEach(function(kp) {
        idx.kpById[kp.id] = kp;
        if (!idx.kpBySection[kp.sectionId]) {
          idx.kpBySection[kp.sectionId] = [];
        }
        idx.kpBySection[kp.sectionId].push(kp);
      });

      // Index cards by knowledge point
      d.cards.forEach(function(card) {
        if (!idx.cardsByKp[card.knowledgePointId]) {
          idx.cardsByKp[card.knowledgePointId] = [];
        }
        idx.cardsByKp[card.knowledgePointId].push(card);
      });
    },

    // ---- Query Methods ----

    getSemesters: function() {
      return this._data.semesters;
    },

    getBooksBySemesterIds: function(semesterIds) {
      var idx = this._index;
      var books = [];
      var seen = {};
      semesterIds.forEach(function(sid) {
        (idx.booksBySemester[sid] || []).forEach(function(b) {
          if (!seen[b.id]) {
            seen[b.id] = true;
            books.push(b);
          }
        });
      });
      return books;
    },

    getChaptersByBookIds: function(bookIds) {
      var idx = this._index;
      var chapters = [];
      bookIds.forEach(function(bid) {
        (idx.chaptersByBook[bid] || []).forEach(function(ch) {
          chapters.push(ch);
        });
      });
      return chapters;
    },

    getChaptersAndSectionsBySemesterIds: function(semesterIds) {
      var books = this.getBooksBySemesterIds(semesterIds);
      var bookIds = books.map(function(b) { return b.id; });
      return this.getChaptersByBookIds(bookIds);
    },

    getKpsBySectionIds: function(sectionIds) {
      var idx = this._index;
      var kps = [];
      sectionIds.forEach(function(sid) {
        (idx.kpBySection[sid] || []).forEach(function(kp) {
          kps.push(kp);
        });
      });
      return kps;
    },

    getKpsByChapterIds: function(chapterIds) {
      var idx = this._index;
      var sectionIds = [];
      chapterIds.forEach(function(cid) {
        (idx.sectionsByChapter[cid] || []).forEach(function(sec) {
          sectionIds.push(sec.id);
        });
      });
      return this.getKpsBySectionIds(sectionIds);
    },

    getCardsByKpIds: function(kpIds) {
      var idx = this._index;
      var cards = [];
      kpIds.forEach(function(kpId) {
        (idx.cardsByKp[kpId] || []).forEach(function(card) {
          cards.push(card);
        });
      });
      return cards;
    },

    getCardCountForKpIds: function(kpIds) {
      var idx = this._index;
      var count = 0;
      kpIds.forEach(function(kpId) {
        count += (idx.cardsByKp[kpId] || []).length;
      });
      return count;
    },

    getKpById: function(kpId) {
      return this._index.kpById[kpId] || null;
    },

    getSectionById: function(sectionId) {
      return this._index.sectionById[sectionId] || null;
    },

    getChapterById: function(chapterId) {
      return this._index.chapterById[chapterId] || null;
    },

    getBookById: function(bookId) {
      return this._index.bookById[bookId] || null;
    },

    // Get card's full context path: "必修1 · 1.2 物质的量 · 物质的量与摩尔"
    getCardContext: function(card) {
      var kp = this._index.kpById[card.knowledgePointId];
      if (!kp) return '';
      var sec = this._index.sectionById[kp.sectionId];
      if (!sec) return kp.name;
      var book = this._index.bookById[sec._bookId];
      var bookName = book ? book.shortName : '';
      return bookName + ' · ' + sec.name + ' · ' + kp.name;
    },

    // Get all knowledge points (for stats)
    getAllKps: function() {
      return this._data.knowledgePoints;
    },

    // Get all cards for a single knowledge point
    getCardsForKp: function(kpId) {
      return this._index.cardsByKp[kpId] || [];
    },

    // Get total counts
    getTotalCounts: function() {
      return {
        semesters: this._data.semesters.length,
        books: this._data.books.length,
        chapters: this._data.chapters.length,
        knowledgePoints: this._data.knowledgePoints.length,
        cards: this._data.cards.length
      };
    }
  };

  window.ChemFlash = window.ChemFlash || {};
  window.ChemFlash.DataLoader = DataLoader;
})();
