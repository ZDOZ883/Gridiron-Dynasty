#!/bin/sh
# Rebuild index.html from src/head.html (markup + CSS) and src/game.js (all game logic).
(cat src/head.html; echo '<script>'; cat src/game.js; echo '</script></body></html>') > index.html
