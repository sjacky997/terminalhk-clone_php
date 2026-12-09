/**
 * Group 5 | 03CIT4053 Technology for Web Development | Final Project Part I
 * Members: Jacky Lo Mau Lam (23577648), James Mak Yiu Ting (25530933), Tsoi Kit (25525116)
 * Date: 8 December 2026
 * Assignment: Final Project Part I - TerminalHK front end
 *
 * Catalogue filter for products.html.
 * Part I has no server, so the keyword and the category are applied here in the
 * browser. The sidebar links and the page search form both use products.html,
 * and this file reads the query string (q / category) to decide what to show.
 */

(function () {
    'use strict';

    var grid = null;
    var counter = null;
    var notice = null;
    var keywordBox = null;

    /**
     * Read the searchable text of one product card.
     *
     * @param {HTMLElement} card One article.card element.
     * @returns {{text: string, category: string}} Card text and its category.
     */
    function readCard(card) {
        var badge = card.querySelector('.badge');
        var title = card.querySelector('.card-title');
        var desc = card.querySelector('.card-text');

        return {
            text: ((title ? title.textContent : '') + ' ' + (desc ? desc.textContent : '')).toLowerCase(),
            category: badge ? badge.textContent.trim() : ''
        };
    }

    /**
     * Show only the cards that match the keyword and the category.
     *
     * @param {string} keyword Text typed in the search box.
     * @param {string} category Category chosen in the sidebar, empty means all.
     */
    function applyFilter(keyword, category) {
        var cards = grid.querySelectorAll('article.card');
        var shown = 0;
        var word = keyword.trim().toLowerCase();

        Array.prototype.forEach.call(cards, function (card) {
            var info = readCard(card);
            var matchesWord = !word || info.text.indexOf(word) !== -1;
            var matchesCategory = !category || info.category === category;

            if (matchesWord && matchesCategory) {
                card.parentElement.style.display = '';
                shown += 1;
            } else {
                card.parentElement.style.display = 'none';
            }
        });

        counter.textContent = '共 ' + shown + ' 件商品';
        notice.hidden = shown !== 0;
    }

    /**
     * Read the query string of the page, for example
     * products.html?q=dell&category=Gaming+PC.
     *
     * @returns {{keyword: string, category: string}} The active filters.
     */
    function readQuery() {
        var params = new URLSearchParams(window.location.search);

        return {
            keyword: params.get('q') || '',
            category: params.get('category') || ''
        };
    }

    /**
     * Mirror the active filters in the search box and the sidebar, so the
     * visitor can see why the list is short.
     *
     * @param {string} keyword Active keyword.
     * @param {string} category Active category.
     */
    function syncControls(keyword, category) {
        if (keywordBox) {
            keywordBox.value = keyword;
        }

        Array.prototype.forEach.call(document.querySelectorAll('.category-menu a'), function (link) {
            var name = link.getAttribute('data-category') || '';
            var isAll = name === '';
            var active = category ? name === category : isAll;

            link.classList.toggle('fw-bold', active);
            link.classList.toggle('text-primary', active);
            link.classList.toggle('text-dark', !active);
        });
    }

    /**
     * Filter in place when a category is clicked or the page form is sent, and
     * keep the URL in step so the result can be reloaded or shared.
     */
    function wireControls() {
        Array.prototype.forEach.call(document.querySelectorAll('.category-menu a'), function (link) {
            link.addEventListener('click', function (event) {
                event.preventDefault();

                var category = link.getAttribute('data-category') || '';
                var keyword = keywordBox ? keywordBox.value : '';

                window.history.replaceState(null, '', link.href);
                syncControls(keyword, category);
                applyFilter(keyword, category);
            });
        });

        Array.prototype.forEach.call(document.querySelectorAll('form.search-form'), function (form) {
            form.addEventListener('submit', function (event) {
                event.preventDefault();

                var keyword = keywordBox ? keywordBox.value : '';
                var category = form.getAttribute('data-category') || '';
                var params = new URLSearchParams();

                if (keyword.trim()) {
                    params.set('q', keyword.trim());
                }
                if (category) {
                    params.set('category', category);
                }

                window.history.replaceState(null, '', 'products.html' + (params.toString() ? '?' + params.toString() : ''));
                applyFilter(keyword, category);
            });
        });
    }

    /**
     * Entry point. Everything below only runs on the item page, because the
     * other seven pages have no product grid and return here straight away.
     */
    function init() {
        grid = document.querySelector('.product-grid');
        if (!grid) {
            return;
        }

        counter = document.querySelector('[data-result-count]');
        notice = document.querySelector('[data-no-result]');
        keywordBox = document.querySelector('form.search-form input[name="q"]');

        var state = readQuery();
        syncControls(state.keyword, state.category);
        applyFilter(state.keyword, state.category);
        wireControls();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
