/* ============================================================
   Tag filtering for the blog ledger.
   - Click a tag to show only matching rows.
   - Syncs ?tag= in the URL so filtered views are shareable.
   - Hides year groups (and their hairlines) that end up empty.
   - Progressive enhancement: without JS the full list still shows.
   ============================================================ */
(function () {
  "use strict";

  var bar = document.getElementById("tagbar");
  var ledger = document.getElementById("ledger");
  if (!bar || !ledger) return;

  var buttons = Array.prototype.slice.call(bar.querySelectorAll(".tagbar__tag"));
  var clearBtn = bar.querySelector(".tagbar__clear");
  var rows = Array.prototype.slice.call(ledger.querySelectorAll(".idx-row"));
  var groups = Array.prototype.slice.call(ledger.querySelectorAll(".year-group"));
  var noMatches = document.getElementById("no-matches");

  function rowTags(row) {
    return (row.getAttribute("data-tags") || "").split(/\s+/).filter(Boolean);
  }

  function apply(tag) {
    tag = (tag || "*").toLowerCase();
    var matched = 0;

    rows.forEach(function (row) {
      // A row's dek line is the next sibling; move it with the row.
      var dek = row.nextElementSibling;
      var hasDek = dek && dek.classList.contains("idx-dek");
      var show = tag === "*" || rowTags(row).indexOf(tag) !== -1;
      row.classList.toggle("is-hidden", !show);
      if (hasDek) dek.classList.toggle("is-hidden", !show);
      if (show) matched++;
    });

    // Hide year groups whose rows are all filtered out.
    groups.forEach(function (group) {
      var visible = group.querySelectorAll(".idx-row:not(.is-hidden)").length;
      group.classList.toggle("is-hidden", visible === 0);
    });

    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-tag") === tag ? "true" : "false");
    });
    if (clearBtn) clearBtn.hidden = tag === "*";
    if (noMatches) noMatches.hidden = matched !== 0;
  }

  function selectTag(tag, pushState) {
    apply(tag);
    var url = new URL(window.location.href);
    if (tag && tag !== "*") url.searchParams.set("tag", tag);
    else url.searchParams.delete("tag");
    if (pushState) history.pushState({ tag: tag }, "", url);
  }

  bar.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-tag]");
    if (!btn) return;
    selectTag(btn.getAttribute("data-tag"), true);
  });

  window.addEventListener("popstate", function () {
    apply(new URL(window.location.href).searchParams.get("tag") || "*");
  });

  // Honor ?tag= on first load (shareable/reloadable).
  var initial = new URL(window.location.href).searchParams.get("tag");
  if (initial) apply(initial);
})();
