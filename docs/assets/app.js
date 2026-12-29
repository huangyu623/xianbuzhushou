/* 仙布助手官网：同步 GitHub 更新源、渲染更新记录、复制哈希 */
(function () {
  'use strict';
  var FEED_URL = 'https://raw.githubusercontent.com/huangyu623/xianbuzhushou/refs/heads/main/xianbu-update.json';
  var REPO_URL = 'https://github.com/huangyu623/xianbuzhushou';
  var FALLBACK = {
    version: '2.60',
    sha256: '062C7125A08A69D6D3B7F9668983E9E0F7136035C4D3AFE30831E1E37E4F0482',
    mobile_sha256: 'ABB11282CC051C51AB615870F8A1FC66F8AF15C95F8A54D128A6B9019707B973'
  };

  function $(selector) { return document.querySelector(selector); }
  function $all(selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); }
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function currentVersionText(version) {
    return 'v' + String(version || FALLBACK.version).replace(/^v/i, '');
  }

  function releaseUrl(version) {
    return REPO_URL + '/releases/tag/' + currentVersionText(version);
  }

  function hydrate(data) {
    var version = String(data.version || FALLBACK.version).replace(/^v/i, '');
    var v = currentVersionText(version);
    var zipName = 'xianbu-v' + version + '.zip';
    var zipUrl = data.download_url || (REPO_URL + '/releases/download/' + v + '/' + zipName);
    var jsUrl = data.mobile_url || (REPO_URL + '/releases/download/' + v + '/xianbu.user.js');
    var relUrl = data.release_url || releaseUrl(version);
    var zipHash = data.sha256 || FALLBACK.sha256;
    var jsHash = data.mobile_sha256 || FALLBACK.mobile_sha256;

    $all('[data-version]').forEach(function (el) { el.textContent = v; });
    $all('[data-zip-url]').forEach(function (el) { el.setAttribute('href', zipUrl); });
    $all('[data-js-url]').forEach(function (el) { el.setAttribute('href', jsUrl); });
    $all('[data-release-url]').forEach(function (el) { el.setAttribute('href', relUrl); });
    $all('[data-zip-name]').forEach(function (el) { el.textContent = zipName; });
    $all('[data-zip-hash]').forEach(function (el) { el.textContent = zipHash; });
    $all('[data-js-hash]').forEach(function (el) { el.textContent = jsHash; });

    if (data.changelog) {
      var entries = parseChangelog(data.changelog);
      if (entries.length) renderUpdates(entries, version);
    }
    return v;
  }

  function parseChangelog(text) {
    var lines = String(text || '').replace(/\r/g, '').split('\n');
    var entries = [];
    var current = null;
    lines.forEach(function (raw) {
      var line = raw.trim();
      if (!line) return;
      var heading = line.match(/^【v([^\s]+)\s+([^】]+)】$/);
      if (heading) {
        current = {
          version: 'v' + heading[1],
          title: heading[2].replace(/\s*·\s*当前版\s*$/, '').trim(),
          items: []
        };
        entries.push(current);
        return;
      }
      if (current && /^[•·-]\s*/.test(line)) {
        current.items.push(line.replace(/^[•·-]\s*/, ''));
      }
    });
    return entries.filter(function (entry) { return entry.items.length; });
  }

  function renderUpdates(entries, latestVersion) {
    var host = $('#update-list');
    if (!host) return;
    var shown = entries.slice(0, 3);
    host.innerHTML = shown.map(function (entry, index) {
      var isCurrent = index === 0 || entry.version === currentVersionText(latestVersion);
      return '<article class="update' + (isCurrent ? ' current' : '') + '">' +
        '<div class="update-ver"><strong>' + esc(entry.version) + '</strong>' +
          '<small>' + (isCurrent ? '最新' : '历史版本') + '</small>' +
          (isCurrent ? '<span class="new-tag">当前版</span>' : '') +
        '</div>' +
        '<div class="update-body"><h3>' + esc(entry.title) + '</h3><ul>' +
          entry.items.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('') +
        '</ul></div></article>';
    }).join('');
  }

  function setSync(text, warn) {
    var el = $('#sync-status');
    if (!el) return;
    el.classList.toggle('warn', !!warn);
    el.innerHTML = '<span class="pulse"></span><span>' + esc(text) + '</span>';
  }

  function toast(text) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () { el.classList.remove('show'); }, 1800);
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function copyHash(kind, btn) {
    var el = document.querySelector('[data-' + kind + '-hash]');
    var text = el ? (el.textContent || '').trim() : '';
    if (!text) return;
    var done = function () {
      btn.classList.add('copied');
      btn.textContent = '已复制';
      toast('SHA-256 已复制');
      setTimeout(function () { btn.classList.remove('copied'); btn.textContent = '复制'; }, 1500);
    };
    var fail = function () { toast('复制失败，请手动选择哈希'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        if (fallbackCopy(text)) done(); else fail();
      });
    } else if (fallbackCopy(text)) {
      done();
    } else {
      fail();
    }
  }

  function boot() {
    $all('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () { copyHash(btn.getAttribute('data-copy'), btn); });
    });

    setSync('正在同步 GitHub…', false);
    fetch(FEED_URL + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        var v = hydrate(data);
        setSync('已同步 GitHub · ' + v, false);
      })
      .catch(function () {
        var v = hydrate(FALLBACK);
        setSync('更新源暂不可用，显示内置 ' + v, true);
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
