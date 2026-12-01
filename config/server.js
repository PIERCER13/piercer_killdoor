/*
    PIERCER KILLDOOR - CONFIGURAÇÃO DO SERVIDOR / SERVER CONFIGURATION

    [PT] Arquivo aberto (fora do Escrow, carregado apenas no servidor).
         Configure comandos, permissões e regras de detecção de backdoors.
    [EN] Open file (outside Escrow, server-only).
         Configure commands, permissions and backdoor detection rules.
*/

const KillDoorConfig = {
    // Comando no jogo para abrir o Painel NUI / In-game command to open the NUI panel
    InGameCommand: 'killdoor',

    // Comando no Console do Servidor / Server Console / txAdmin command (killdoor report | killdoor clean)
    ConsoleCommand: 'killdoor',

    // Varredura automática (apenas relatório) ao iniciar / Auto report-only scan on resource start
    AutoScanOnStart: true,

    // Backup automático em quarentena antes de limpar / Automatic quarantine backup before cleaning
    EnableQuarantine: true,

    // Escanear __resource.lua legado além de fxmanifest.lua / Also scan legacy __resource.lua
    ScanLegacyResourceLua: true,

    // Escanear arquivos Lua (.lua) além de JavaScript (.js) / Also scan Lua (.lua) files
    ScanLuaFiles: true,

    Permissions: {
        // Permissão ACE nativa (ex: add_ace group.admin killdoor.admin allow) / Native FiveM ACE
        AcePermissions: [
            'killdoor.admin',
            'command',
            'admin'
        ],

        // Identificadores liberados diretamente (ex: 'license:...', 'discord:...') / Direct identifiers
        AdminIdentifiers: [],

        // Grupos/Permissões em vRP / vRPex / Creative / TNet
        VRPPermissions: [
            'admin.permissao',
            'owner.permissao',
            'developer.permissao',
            'diretor.permissao',
            'god.permissao',
            'Admin',
            'Owner',
            'Developer',
            'God',
            'CEO'
        ],

        // Grupos em QBCore / QBox / ESX
        FrameworkGroups: [
            'god',
            'admin',
            'superadmin',
            'owner',
            'dev',
            'developer'
        ]
    },

    Detection: {
        // Pastas protegidas contra remoção automática por XOR isolado / Protected folders
        ProtectedFolders: [
            'artifacts',
            'citizen',
            'system_resources',
            'monitor',
            'screenshot-basic',
            'yarn',
            'webpack'
        ],

        // Dotfiles legítimos do ecossistema JS/Node / Legitimate JS/Node dotfiles
        SafeDotFiles: [
            '.eslintrc.js',
            '.prettierrc.js',
            '.babelrc.js',
            '.rollup.config.js',
            '.vite.config.js',
            '.webpack.config.js',
            '.stylelintrc.js',
            '.postcssrc.js',
            '.commitlintrc.js',
            '.jest.config.js'
        ],

        // Nomes falsos clássicos usados por backdoors / Classic decoy backdoor filenames
        SuspiciousFileNames: [
            '.env.local.js',
            'gitignore.js',
            'gitattributes.js',
            '.npmrc.js',
            '.htaccess.js'
        ],

        // Subpastas comumente usadas para esconder scripts maliciosos / Common hiding subfolders
        SuspiciousSubfolders: [
            'helpers',
            'middleware',
            'cache',
            'logs',
            'public',
            'src',
            'fonts',
            'data',
            'html/lib',
            'html/js'
        ],

        // Expressões Regulares de XOR e Ofuscação em JavaScript / JS XOR & obfuscation patterns
        XorPatterns: [
            String.raw`x=\(e,k=3\)=>\[\.\.\.e\]\.map\(c=>String\.fromCharCode\(c\.charCodeAt\(\).*\^.*k\)\)`,
            String.raw`x=s=>eval\(s\.replace\(/\\\\u\(\[0-9a-f\]\{4\}\)/g`,
            String.raw`globalThis\[x\(`,
            String.raw`/\*\s*\[.*?\]\s*\*/\s*[\r\n]+.*?(eval|fromCharCode|charCodeAt)`,
            String.raw`for\s*\(.*\)\s*\{[^}]*String\.fromCharCode\([^)]*\^[^)]*\)`,
            String.raw`const\s+\w+\s*=\s*\[\s*\d{2,3}\s*,\s*\d{2,3}[\s\S]{40,}String\.fromCharCode`,
            String.raw`function\s+\w{6,}\s*\(\s*\w+\s*,\s*\w+\s*\)\s*\{[^}]*String\.fromCharCode\([^)]*\^\s*\w+\s*\)`,
            String.raw`eval\s*\(\s*\w+\s*\(\s*\w+\s*,\s*\d+\s*\)\s*\)`
        ],

        // Regex de injeção oculta em fxmanifest.lua / __resource.lua
        ManifestInjectPattern: String.raw`--\[\[.*?\]\]\s{5,}['"](.*?\.(?:js|lua))['"]`,

        LuaPatterns: [
            {
                name: 'Lua RCE Dropper (assert + load/loadstring)',
                regex: String.raw`assert\s*\(\s*(?:load|loadstring)\s*\(`,
                severity: 'critical',
                description: 'Execução de código remoto via assert(load/loadstring)'
            },
            {
                name: 'PerformHttpRequest Payload Exec Sink',
                regex: String.raw`PerformHttpRequest\s*\([^,]+,\s*(?:function\s*\([^)]*\))?[\s\S]{0,120}?(?:assert|load|loadstring)\s*\(`,
                severity: 'critical',
                description: 'Download HTTP com execução direta do corpo da resposta'
            },
            {
                name: 'Painel C2 Conhecido (Cipher / Blum / Webhook Dropper)',
                regex: String.raw`(?:cipher-panel|blumpanel|kekhack|antibackdoor\.(?:cc|xyz|net)|api\.ipify\.org.*?webhook)`,
                severity: 'critical',
                description: 'Comunicação com servidores de comando e controle conhecidos (Cipher/Blum)'
            },
            {
                name: 'Infector de Manifest (SaveResourceFile infector)',
                regex: String.raw`SaveResourceFile\s*\([^,]+,\s*['"][^'"]*(?:fxmanifest|__resource)\.lua['"]`,
                severity: 'critical',
                description: 'Script tentando sobrescrever manifests de outras resources'
            },
            {
                name: 'Ofuscação Hexadecimal Contínua',
                regex: String.raw`(?:\\x[0-9a-fA-F]{2}){8,}`,
                severity: 'warning',
                description: 'Cadeia extensa de bytes hexadecimais ofuscados'
            },
            {
                name: 'Cadeia Longa de string.char ofuscada',
                regex: String.raw`string\.char\s*\(\s*\d+\s*(?:,\s*\d+\s*){8,}`,
                severity: 'warning',
                description: 'Construção dinâmica de payload através de dezenas de números ASCII'
            },
            {
                name: 'Acesso a Shell do SO (os.execute / io.popen)',
                regex: String.raw`\b(?:os\.execute|io\.popen)\s*\(`,
                severity: 'warning',
                description: 'Chamada direta ao terminal do sistema operacional via script Lua'
            }
        ]
    }
};

if (typeof global !== 'undefined') {
    global.KillDoorConfig = KillDoorConfig;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = KillDoorConfig;
}
