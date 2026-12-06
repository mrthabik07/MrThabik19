from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1280,'height':720})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(15000)
    for i,y in enumerate([0,1200,6000,12000,17000]):
        pg.evaluate(f'scrollTo(0,{y})'); pg.wait_for_timeout(500); pg.screenshot(path=f'/tmp/pv/s{i}.jpg',quality=60,type='jpeg')
    print(errs); b.close()
