-- Escolhe o idioma de Config.Locale (ou Config.Language). Idioma desconhecido cai no português.
local aliases = { ptbr = "pt-br", pt = "pt-br", ["pt-br"] = "pt-br", eng = "en", ["en-us"] = "en" }
local wanted = tostring(Config.Locale or Config.Language or "pt-br"):lower()
Config.Text = Locales[aliases[wanted] or wanted] or Locales["pt-br"]
