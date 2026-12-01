fx_version "cerulean"
game "gta5"
lua54 "yes"

name "piercer_killdoor"
author "PIERCER / FrameZero"
description "Scanner de segurança e detecção de backdoors / Security and backdoor scanner"
version "1.0.0"

ui_page "web/index.html"

files {
    "web/index.html",
    "web/css/style.css",
    "web/js/app.js"
}

shared_scripts {
    "config/general.lua",
    "locales/pt.lua",
    "locales/en.lua",
    "locales/es.lua",
    "locales/fr.lua",
    "locales/pl.lua",
    "shared/locale.lua"
}

client_scripts {
    "client/main.lua"
}

server_scripts {
    "@framezero_bridge/import.lua",
    "config/server.js",
    "server/framework.lua",
    "server/scanner.js"
}

dependencies {
    "/onesync",
    "framezero_bridge"
}

escrow_ignore {
    "config/*.lua",
    "config/*.js",
    "locales/*.lua",
    "README.md",
    "README.pt-BR.md",
    "LICENSE.md"
}
