-- [PT] Seleciona o idioma definido em Config.Locale (padrão: pt).
-- [EN] Selects the language set in Config.Locale (default: pt).
local aliases = { ptbr = "pt", ["pt-br"] = "pt", eng = "en", ["en-us"] = "en" }
local wanted = tostring((Config and (Config.Locale or Config.Language)) or "pt"):lower()
Config = Config or {}
Config.Text = Locales[aliases[wanted] or wanted] or Locales["pt"]
