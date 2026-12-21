from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox'])
 for w in (390,1360):
  t=b.new_page(viewport={'width':w,'height':850})
  t.set_default_timeout(2000)
  t.on('pageerror',lambda e:print(e))
  t.goto(Path(__file__).with_name('index.html').resolve().as_uri())
  t.fill('#brand','Aurora')
  t.click('button')
  t.evaluate("parse('id;status;valor;horas\\nA;aberta;1;2\\nA;aberta;1;3')")
  assert 'duplicado' in t.inner_text('#err')
  t.get_by_text('Usar amostra').click()
  assert '2 para revisar' in t.inner_text('body')
  t.get_by_text('Criar campanha').click()
  t.get_by_text('Gerar rascunho').click()
  assert t.is_disabled('#publish')
  t.check('#ok');t.click('#publish')
  assert 'concluída' in t.inner_text('#result')
  with t.expect_download() as d:t.get_by_text('Baixar PNG').click()
  assert d.value.path().stat().st_size>5000
  t.get_by_text('Estúdio',exact=True).click();t.fill('#cost','500');t.get_by_text('Gerar rascunho').click()
  assert t.is_disabled('#publish')
  print(w,'OK')
