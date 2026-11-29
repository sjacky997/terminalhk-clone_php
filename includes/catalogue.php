<?php
declare(strict_types=1);
/**
 * Group: 5
 * Members: Jacky (23577648), James (25530933), Tsoi Kit (25525116)
 * Date: 2026-11-27
 * Assignment: Final Project Part II - TerminalHK
 *
 * Catalogue layer (added on top of the original files, nothing replaced).
 *
 * The original catalogue lives in data/items.xml. The parts used by the
 * 砌機組合 builder (build.php) were missing from the shelf, so they now live
 * in a separate file, data/parts.xml, with exactly the same <item> structure.
 *
 * catalogue() merges both files into one <items> root, so every page keeps
 * calling the same helpers (all_items(), find_item(), search_items(), ...)
 * and a part can be opened and added to the cart like any other product.
 *
 * Pages only need to swap load_xml(ITEMS_XML) for catalogue().
 */

require_once __DIR__ . '/xml.php';

const PARTS_XML = DATA_DIR . '/parts.xml';

/**
 * The product catalogue: data/items.xml plus data/parts.xml, merged.
 *
 * @return SimpleXMLElement|null Merged <items> root, or null when items.xml is unreadable.
 */
function catalogue(): ?SimpleXMLElement
{
    static $merged = false;

    if ($merged !== false) {
        return $merged;
    }

    if (!is_file(ITEMS_XML) || !is_readable(ITEMS_XML)) {
        return $merged = null;
    }

    libxml_use_internal_errors(true);

    $main = new DOMDocument();
    if (!$main->load(ITEMS_XML)) {
        libxml_clear_errors();
        return $merged = null;
    }

    if (is_file(PARTS_XML) && is_readable(PARTS_XML)) {
        $parts = new DOMDocument();
        if ($parts->load(PARTS_XML) && $parts->documentElement !== null) {
            foreach ($parts->documentElement->childNodes as $node) {
                if ($node->nodeType === XML_ELEMENT_NODE) {
                    $main->documentElement->appendChild($main->importNode($node, true));
                }
            }
        }
    }

    libxml_clear_errors();

    $xml = simplexml_import_dom($main);

    return $merged = ($xml instanceof SimpleXMLElement ? $xml : null);
}
