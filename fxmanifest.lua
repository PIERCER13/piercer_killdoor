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
    "web/style.css",
    "web/app.js"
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
    "config/*.js",
    "README.md",
    "README.pt-BR.md",
    "LICENSE.md"
}
