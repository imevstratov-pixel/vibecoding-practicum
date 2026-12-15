const assets={"wave":"../assets/wave.webp?v=0cc8b96061","knot":"../assets/knot.webp?v=9d0890b248","fold":"../assets/fold.webp?v=20e6c613cb","spark":"../assets/spark.webp?v=512f467622","logo":"../assets/logo.svg?v=bf68ac0bf1","appmenu":"codex-menu.png?v=66f8d34736","appprompt":"codex-prompt.png?v=4c99938ac0"},files={"before":["Перед воркшопом — Codex и Qwen.pdf","application/pdf","../downloads/before-workshop.pdf?v=72b0e786e2",2348355],"slides":["Вайбкодинг — слайды 12 декабря.pdf","application/pdf","../downloads/slides.pdf?v=8edb1d1056",1094769],"brief":["Бриф — кассовый тренажёр.docx","application/vnd.openxmlformats-officedocument.wordprocessingml.document","../downloads/brief.docx?v=dcba056ada",41937],"skills":["Скиллы для проекта.zip","application/zip","../downloads/skills.zip?v=bdc25b6817",123500],"memory":["PROJECT.md","text/markdown","../downloads/PROJECT.md?v=a607cf8d87",2296],"cash":["index.html","text/html","PCFkb2N0eXBlIGh0bWw+CjxodG1sIGxhbmc9InJ1Ij48aGVhZD4KPG1ldGEgY2hhcnNldD0idXRmLTgiPjxtZXRhIG5hbWU9InZpZXdwb3J0IiBjb250ZW50PSJ3aWR0aD1kZXZpY2Utd2lkdGgsIGluaXRpYWwtc2NhbGU9MSI+Cjx0aXRsZT7QlNC+INC+0L/Qu9Cw0YLRiyDCtyDQlNCy0LUg0L/QvtC60YPQv9C60Lg8L3RpdGxlPgo8c3R5bGU+Cip7Ym94LXNpemluZzpib3JkZXItYm94fWJvZHl7bWFyZ2luOjA7Y29sb3I6IzE3MTcxNztiYWNrZ3JvdW5kOiNmMmYyZWY7Zm9udDoxN3B4LzEuMzUgLWFwcGxlLXN5c3RlbSxCbGlua01hY1N5c3RlbUZvbnQsIlNlZ29lIFVJIixzYW5zLXNlcmlmfW1haW57bWF4LXdpZHRoOjY3MHB4O21hcmdpbjphdXRvO3BhZGRpbmc6Y2xhbXAoMTZweCw0dncsMzBweCl9aGVhZGVyLC5saW5lLC5hY3Rpb25ze2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47Z2FwOjEycHh9aGVhZGVye2ZvbnQtd2VpZ2h0OjYwMDtsZXR0ZXItc3BhY2luZzotLjNweH0uY291bnRlcntmb250LXNpemU6MTRweDtjb2xvcjojNTU1fWgxe2ZvbnQtc2l6ZTpjbGFtcCgyM3B4LDV2dywyOXB4KTtsaW5lLWhlaWdodDoxLjEzO2xldHRlci1zcGFjaW5nOi0uOHB4O21hcmdpbjoyMXB4IDAgOHB4fXB7bWFyZ2luOjAgMCAxNnB4fS5zaGVldHttYXJnaW46MThweCAwO2JhY2tncm91bmQ6I2ZmZjtib3JkZXItcmFkaXVzOjEycHg7cGFkZGluZzoxOHB4O2JveC1zaGFkb3c6MCA2cHggMTJweCAtMTFweCAjMzMzODtmb250LXZhcmlhbnQtbnVtZXJpYzp0YWJ1bGFyLW51bXN9LmxpbmV7bWFyZ2luOjdweCAwfS5saW5lIHNwYW46bGFzdC1jaGlsZHt3aGl0ZS1zcGFjZTpub3dyYXB9c3Ryb25nLmxpbmV7cGFkZGluZy10b3A6MTJweDtib3JkZXItdG9wOjFweCBkYXNoZWQgI2JiYjttYXJnaW46MTRweCAwIDB9LmNhcHtmb250OjEzcHggbW9ub3NwYWNlO2xldHRlci1zcGFjaW5nOjFweDttYXJnaW46MCAwIDEzcHg7Y29sb3I6IzU2NTY1Nn1idXR0b257Zm9udDppbmhlcml0O2ZvbnQtd2VpZ2h0OjYwMDtmb250LXNpemU6MTVweDtjdXJzb3I6cG9pbnRlcjtiYWNrZ3JvdW5kOndoaXRlO2NvbG9yOiMxMTE7bWluLWhlaWdodDo0NHB4O2JvcmRlcjoxcHggc29saWQgI2NjYztwYWRkaW5nOjExcHggMTVweDtib3JkZXItcmFkaXVzOjEwcHh9YnV0dG9uOmhvdmVye2JvcmRlci1jb2xvcjojMjIyfWJ1dHRvbjpmb2N1cy12aXNpYmxle291dGxpbmU6M3B4IHNvbGlkICMzMTU3ZGU7b3V0bGluZS1vZmZzZXQ6M3B4fWJ1dHRvbi5kYXJre2NvbG9yOndoaXRlO2JhY2tncm91bmQ6IzE1MTUxNTtib3JkZXItY29sb3I6IzE1MTUxNX1idXR0b24ubGlua3tmb250LXNpemU6MTRweDtmb250LXdlaWdodDo1MDA7bWluLWhlaWdodDozMnB4O3BhZGRpbmc6MDtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2JvcmRlcjpub25lO3RleHQtZGVjb3JhdGlvbjp1bmRlcmxpbmU7dGV4dC11bmRlcmxpbmUtb2Zmc2V0OjNweH0uYWN0aW9uc3thbGlnbi1pdGVtczpzdHJldGNoO2ZsZXgtd3JhcDp3cmFwO2p1c3RpZnktY29udGVudDpzdHJldGNoO2dhcDo4cHh9LmFjdGlvbnMgYnV0dG9ue2ZsZXg6MSAxIDE2NXB4fS5xdHl7ZGlzcGxheTppbmxpbmUtZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjEzcHh9LnF0eSBidXR0b257Zm9udC1zaXplOjIycHg7d2lkdGg6NDRweDtsaW5lLWhlaWdodDoxO3BhZGRpbmc6MH0ucXR5IG91dHB1dHttaW4td2lkdGg6MTZweDt0ZXh0LWFsaWduOmNlbnRlcn0ucXR5IGJ1dHRvbjpkaXNhYmxlZHtvcGFjaXR5Oi4zNX1zbWFsbHtkaXNwbGF5OmJsb2NrO2NvbG9yOiM1NzU3NTc7Zm9udC1zaXplOjE0cHg7bWFyZ2luOjEzcHggMCAwfW1haW46Zm9jdXN7b3V0bGluZTpub25lfS5ub3Rle2JvcmRlci10b3A6MXB4IHNvbGlkICNjY2M7cGFkZGluZy10b3A6MTJweDttYXJnaW46MjBweCAwfWgye2ZvbnQtc2l6ZToyMHB4O21hcmdpbjowIDAgNnB4fUBtZWRpYShtYXgtd2lkdGg6NDEwcHgpey5zaGVldHtwYWRkaW5nOjE0cHggMTJweH0ubGluZXtmb250LXNpemU6MTVweH0ucXR5e2dhcDo3cHh9LnF0eSBidXR0b257d2lkdGg6MzhweDttaW4taGVpZ2h0OjQwcHh9fQo8L3N0eWxlPjwvaGVhZD4KPGJvZHk+PG1haW4gaWQ9InNob3AiIHRhYmluZGV4PSItMSIgYXJpYS1saXZlPSJwb2xpdGUiPjwvbWFpbj4KPHNjcmlwdD4KY29uc3QgYm94PWRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ21haW4nKTsKY29uc3QgY2FzZXM9Wwoge3RpdGxlOifQm9C40YjQvdC40Lkg0LrQvtGE0LU/JyxzYXk6J9Cf0L7QutGD0L/QsNGC0LXQu9GMINC30LDQvNC10YLQuNC7INCyINGH0LXQutC1INC00LLQtSDQv9Cw0YfQutC4INC60L7RhNC1LiDCq9Ca0LDQttC10YLRgdGPLCDQstGLINC/0YDQvtCx0LjQu9C4INC70LjRiNC90Y7RjsK7LicsbmFtZTon0JrQvtGE0LUnLHByaWNlOjI0OSxjb3VudDoyLHJlYWw6MSxzZWVuOifQndCwINC70LXQvdGC0LUg0L7QtNC90LAg0L/QsNGH0LrQsCDQutC+0YTQtS4g0J/QvtC60YPQv9Cw0YLQtdC70Ywg0L/QvtC00YLQstC10YDQttC00LDQtdGCLCDRh9GC0L4g0LHQtdGA0ZHRgiDRgtC+0LvRjNC60L4g0LXRkS4nLHdoeTon0KHQutCw0L3QtdGAINC00LLQsNC20LTRiyDRgdGH0LjRgtCw0Lsg0L7QtNC90YMg0L/QsNGH0LrRgy4g0KPQsdC10YDQuNGC0LUg0YLQvtC70YzQutC+INC70LjRiNC90Y7RjiDQtdC00LjQvdC40YbRgy4nfSwKIHt0aXRsZTon0J/QvtC60YPQv9Cw0YLQtdC70Ywg0YLQvtGA0L7Qv9C40YLRgdGPJyxzYXk6J8Kr0KMg0LzQtdC90Y8g0LLRgdC10LPQviDQvtC00L3QsCDQv9Cw0YDQsCDQudC+0LPRg9GA0YLQvtCyLiDQryDRg9C20LUg0LzQvtCz0YMg0L/Qu9Cw0YLQuNGC0Yw/wrsg0JIg0YfQtdC60LUg0LTQstCwINC50L7Qs9GD0YDRgtCwLicsbmFtZTon0JnQvtCz0YPRgNGCJyxwcmljZTo1OSxjb3VudDoyLHJlYWw6MixleHRyYTp0cnVlLHNlZW46J9Cd0LAg0LvQtdC90YLQtSDQtNCy0LAg0LnQvtCz0YPRgNGC0LAg0Lgg0L/QsNC60LXRgiDQvNC+0LvQvtC60LAg0LfQsCA4OSDigr0uINCf0L7QutGD0L/QsNGC0LXQu9GMINC30LDQsdC40YDQsNC10YIg0LLRgdGRLicsd2h5OifQlNCy0LAg0L7QtNC40L3QsNC60L7QstGL0YUg0YLQvtCy0LDRgNCwINC30LTQtdGB0Ywg0L3Rg9C20L3Riy4g0JIg0YfQtdC60LUg0L3QtSDRhdCy0LDRgtCw0LXRgiDQvNC+0LvQvtC60LAuINCU0L7QsdCw0LLRjNGC0LUg0LXQs9C+INC+0LTQuNC9INGA0LDQty4nfQpdOwpsZXQgaT0wLHE9MixtPTAsc2Vlbj1mYWxzZSxyZXN1bHQ9bnVsbCxmaXJzdD1bXSxhdHRlbXB0PTEsZmluYWw9ZmFsc2U7CmZ1bmN0aW9uIHJlc2V0KG4pe2k9bjtxPWNhc2VzW25dLmNvdW50O209MDtzZWVuPWZhbHNlO3Jlc3VsdD1udWxsO2F0dGVtcHQ9KGZpcnN0W2ldP2F0dGVtcHQrMToxKTtkcmF3KCl9CmZ1bmN0aW9uIGJ0bihhY3Rpb24sbGFiZWwsY2xzPScnLG9mZj1mYWxzZSl7cmV0dXJuICc8YnV0dG9uIGNsYXNzPSInK2NscysnIiBkYXRhLWE9IicrYWN0aW9uKyciICcrKG9mZj8nZGlzYWJsZWQnOicnKSsnPicrbGFiZWwrJzwvYnV0dG9uPid9CmZ1bmN0aW9uIHF1YW50aXR5KGEsbnVtLG5hbWUpe3JldHVybiAnPHNwYW4gY2xhc3M9InF0eSI+PGJ1dHRvbiBkYXRhLWE9IicrYSsnLSIgYXJpYS1sYWJlbD0i0KPQsdGA0LDRgtGMINC10LTQuNC90LjRhtGDINGC0L7QstCw0YDQsCDCqycrbmFtZSsnwrsiICcrKG51bT09PTA/J2Rpc2FibGVkJzonJykrJz7iiJI8L2J1dHRvbj48b3V0cHV0PicrbnVtKyc8L291dHB1dD48YnV0dG9uIGFyaWEtbGFiZWw9ItCU0L7QsdCw0LLQuNGC0Ywg0LXQtNC40L3QuNGG0YMg0YLQvtCy0LDRgNCwIMKrJytuYW1lKyfCuyIgZGF0YS1hPSInK2ErJysiICcrKG51bT09PTQ/J2Rpc2FibGVkJzonJykrJz4rPC9idXR0b24+PC9zcGFuPid9CmZ1bmN0aW9uIHJlcG9ydCgpe3JldHVybiBmaXJzdC5tYXAoKHgsaik9Pic8cD48Yj7Qn9C+0LrRg9C/0LrQsCAnKyhqKzEpKyc8L2I+PGJyPicreCsnPC9wPicpLmpvaW4oJycpfQpmdW5jdGlvbiBkcmF3KGZvY3VzKXsKY29uc3QgYz1jYXNlc1tpXSxzdW09cSpjLnByaWNlKzg5Km0sZ29vZD1jLnJlYWwqYy5wcmljZSs4OSooYy5leHRyYT8xOjApLGQ9c3VtLWdvb2Q7CmNvbnN0IGl0ZW09KG5hbWUscHJpY2UsY291bnQsa2V5KT0+JzxkaXYgY2xhc3M9ImxpbmUiPjxzcGFuPicrbmFtZSsnPGJyPicrcHJpY2UrJyDigr0gw5cgJytjb3VudCsnPC9zcGFuPicrKHNlZW4mJiFyZXN1bHQ/cXVhbnRpdHkoa2V5LGNvdW50LG5hbWUpOicnKSsnPHNwYW4+JytwcmljZSpjb3VudCsnIOKCvTwvc3Bhbj48L2Rpdj4nOwpsZXQgb3V0PSc8aGVhZGVyPjxzcGFuPtCj0YfQtdCx0L3QsNGPINC60LDRgdGB0LA8L3NwYW4+JytidG4oJ3N0YXJ0Jywn0J3QsNGH0LDRgtGMINC30LDQvdC+0LLQvicsJ2xpbmsnKSsnPC9oZWFkZXI+JzsKaWYoZmluYWwpb3V0Kz0nPGgxPtCf0LXRgNCy0YvQtSDQv9C+0L/Ri9GC0LrQuDwvaDE+PGRpdiBjbGFzcz0ic2hlZXQiPicrcmVwb3J0KCkrJzwvZGl2PjxwPtCh0LLQtdGA0LjRgtGMINGC0L7QstCw0YDRiyDQvNC+0LbQvdC+INC4INC90LAg0YDQsNCx0L7Rh9C10Lwg0LzQtdGB0YLQtS4g0K3RgtC+INGH0LDRgdGC0Ywg0YDQtdGI0LXQvdC40Y8uINCf0L7QstGC0L7RgCDQv9C+0YHQu9C1INGA0LDQt9Cx0L7RgNCwINC/0L7QutCw0LfRi9Cy0LDQtdGCLCDRg9C00LDQu9C+0YHRjCDQu9C4INC40YHQv9GA0LDQstC40YLRjCDQvtGI0LjQsdC60YMuPC9wPicrYnRuKCdzdGFydCcsJ9Cf0YDQvtC50YLQuCDQtdGJ0ZEg0YDQsNC3JywnZGFyaycpOwplbHNlewpvdXQrPSc8aDE+JytjLnRpdGxlKyc8L2gxPjxwPicrYy5zYXkrJzwvcD4nOwppZihzZWVuKW91dCs9JzxwPjxiPtCf0L7RgdC70LUg0YHQstC10YDQutC4LjwvYj4gJytjLnNlZW4rJzwvcD4nOwpvdXQrPSc8ZGl2IGNsYXNzPSJzaGVldCI+PGRpdiBjbGFzcz0iY2FwIj7Qp9CV0JogMCcrKGkrMSkrJyAvIDAyPC9kaXY+JytpdGVtKGMubmFtZSxjLnByaWNlLHEsJ3EnKSsoYy5leHRyYSYmc2Vlbj9pdGVtKCfQnNC+0LvQvtC60L4nLDg5LG0sJ20nKTonJykrJzxzdHJvbmcgY2xhc3M9ImxpbmUiPjxzcGFuPtCaINC+0L/Qu9Cw0YLQtTwvc3Bhbj48c3Bhbj4nK3N1bSsnIOKCvTwvc3Bhbj48L3N0cm9uZz48L2Rpdj4nOwppZihyZXN1bHQpewogb3V0Kz0nPHNlY3Rpb24gY2xhc3M9Im5vdGUiPjxoMj4nKyhyZXN1bHQ9PT0xPyfQp9C10Log0YHQvtCy0L/QsNC7INGBINC/0L7QutGD0L/QutC+0LknOihkPjA/J9Cf0LXRgNC10L/Qu9Cw0YLQsCDRgdC+0YHRgtCw0LLQuNGCICcrZCsnIOKCvSc6ZDwwPyfQkiDRh9C10LrQtSDQvdC1INGF0LLQsNGC0LDQtdGCICcrKC1kKSsnIOKCvSc6J9Ch0YPQvNC80LAg0YHQvtCy0L/QsNC70LAsINC90L4g0YLQvtCy0LDRgNGLINC90LUg0YHQstC10YDQtdC90YsnKSkrJzwvaDI+PHA+Jysoc2Vlbj8nJzpjLnNlZW4rJyAnKSsocmVzdWx0PT09MT8oaT8n0JLRiyDRgdC+0YXRgNCw0L3QuNC70Lgg0L7QsdCwINC50L7Qs9GD0YDRgtCwINC4INC00L7QsdCw0LLQuNC70Lgg0LzQvtC70L7QutC+Lic6J9Cf0L7QutGD0L/QsNGC0LXQu9GMINC30LDQv9C70LDRgtC40YIg0YDQvtCy0L3QviDQt9CwINC+0LTQvdGDINC/0LDRh9C60YMuJyk6Yy53aHkrJyDQn9GA0LDQstC40LvRjNC90LDRjyDRgdGD0LzQvNCwIOKAlCAnK2dvb2QrJyDigr0uJykrJzwvcD48L3NlY3Rpb24+JzsKIG91dCs9JzxkaXYgY2xhc3M9ImFjdGlvbnMiPicrKHJlc3VsdD09PTE/Jyc6YnRuKCdhZ2FpbicsJ9CY0YHQv9GA0LDQstC40YLRjCDRh9C10LonKSkrYnRuKCduZXh0JyxpPyfQn9C+0YHQvNC+0YLRgNC10YLRjCDRgNC10LfRg9C70YzRgtCw0YInOifQn9C10YDQtdC50YLQuCDQutC+INCy0YLQvtGA0L7QuSDQv9C+0LrRg9C/0LrQtScsJ2RhcmsnKSsnPC9kaXY+JzsKfWVsc2Ugb3V0Kz0nPGRpdiBjbGFzcz0iYWN0aW9ucyI+JysoIXNlZW4/YnRuKCdzZWUnLCfQodCy0LXRgNC40YLRjCDRgtC+0LLQsNGA0YsnLCdkYXJrJyk6JycpK2J0bigncGF5Jywn0J/QtdGA0LXQudGC0Lgg0Log0L7Qv9C70LDRgtC1JyxzZWVuPydkYXJrJzonJykrJzwvZGl2PjxzbWFsbD4nKyhzZWVuPyfQmNC30LzQtdC90LjRgtC1INC60L7Qu9C40YfQtdGB0YLQstC+INC60L3QvtC/0LrQsNC80LggwqviiJLCuyDQuCDCqyvCuywg0LXRgdC70Lgg0Y3RgtC+INC90YPQttC90L4uJzon0KDQtdGI0LjRgtC1LCDQs9C+0YLQvtCyINC70Lgg0YfQtdC6INC6INC+0L/Qu9Cw0YLQtS4g0JTQtdC90YzQs9C4INC90LUg0YHQv9C40YjRg9GC0YHRjy4nKSsnPC9zbWFsbD4nOwppZihmaXJzdFtpXSlvdXQrPSc8c21hbGw+0J/QtdGA0LLQsNGPINC/0L7Qv9GL0YLQutCwLiAnK2ZpcnN0W2ldKyc8L3NtYWxsPic7Cn0KYm94LmlubmVySFRNTD1vdXQ7CmlmKGZvY3VzKXtjb25zdCBlbD1ib3gucXVlcnlTZWxlY3RvcignW2RhdGEtYT0iJytmb2N1cysnIl0nKTtpZihlbCYmIWVsLmRpc2FibGVkKWVsLmZvY3VzKHtwcmV2ZW50U2Nyb2xsOnRydWV9KX0KaWYod2luZG93LnBhcmVudCE9PXdpbmRvdyl3aW5kb3cucGFyZW50LnBvc3RNZXNzYWdlKHtjYXNoSGVpZ2h0OmJveC5vZmZzZXRIZWlnaHQscGFzc2VkOmZpbmFsfSwnKicpOwp9CmJveC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsZT0+ewogY29uc3QgYT1lLnRhcmdldC5kYXRhc2V0LmE7aWYoIWEpcmV0dXJuOwogaWYoYT09PSdzdGFydCcpe2ZpcnN0PVtdO2ZpbmFsPWZhbHNlO3Jlc2V0KDApO3JldHVybn0KIGlmKGE9PT0nc2VlJylzZWVuPXRydWU7CiBpZihhPT09J2FnYWluJyl7cmVzZXQoaSk7cmV0dXJufQogaWYoYT09PSduZXh0Jyl7aWYoaT09PTApe3Jlc2V0KDEpO3JldHVybn1maW5hbD10cnVlfQogaWYoYT09PSdwYXknKXtjb25zdCBjPWNhc2VzW2ldO3Jlc3VsdD0oc2VlbiYmcT09PWMucmVhbCYmbT09PShjLmV4dHJhPzE6MCkpPzE6MjsKIGlmKCFmaXJzdFtpXSlmaXJzdFtpXT0oc2Vlbj8n0J/QvtGB0LvQtSDRgdCy0LXRgNC60LgnOifQkdC10Lcg0YHQstC10YDQutC4JykrJywgJysocSpjLnByaWNlKzg5Km0pKycg4oK9LiAnKyhyZXN1bHQ9PT0xPyfQp9C10Log0LLQtdGA0L3Ri9C5Lic6J9CV0YHRgtGMINC+0YjQuNCx0LrQsC4nKX0KIGlmKGFbMF09PT0ncScpcSs9YVsxXT09PScrJz8xOi0xOwogaWYoYVswXT09PSdtJyltKz1hWzFdPT09JysnPzE6LTE7CiBkcmF3KGEpOwp9KTsKZHJhdygpO2lmKHdpbmRvdy5wYXJlbnQhPT13aW5kb3cpbmV3IFJlc2l6ZU9ic2VydmVyKCgpPT53aW5kb3cucGFyZW50LnBvc3RNZXNzYWdlKHtjYXNoSGVpZ2h0OmJveC5vZmZzZXRIZWlnaHR9LCcqJykpLm9ic2VydmUoYm94KTsKPC9zY3JpcHQ+PC9ib2R5PjwvaHRtbD4K",7389],"starter":["Первый тренажёр в Codex — гайд для новичков.html","text/html","../downloads/starter.html?v=eb699b594b",7619079]},licenses="﻿Copyright (c) 2010, ParaType Ltd. (http://www.paratype.com/public),\nwith Reserved Font Names \"PT Sans\" and \"ParaType\".\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1 \nThis license is copied below, and is also available with a FAQ at: \nhttp://scripts.sil.org/OFL\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n\nCopyright 2024 The Montserrat.Git Project Authors (https://github.com/JulietaUla/Montserrat.git)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttps://openfontlicense.org\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.";
const video='https://drive.google.com/file/d/1ljqpQBQZjH7gxMNNN1ubGbqiYPVV3U4U/view', git='https://github.com/', user='imevstratov-pixel/', repo=git+user+'checkout-training-simulator-dev',pages='https://imevstratov-pixel.github.io/',live=pages+'checkout-training-simulator-dev/', nord=pages+'nordmart-academy/',dan='https://danilevstratov.ru/',free=dan+'free/',skill=free+'kak-sdelat-produkt-kotoryj-uchit/',docs='https://learn.chatgpt.com/docs/',agent='https://www.agentation.com/',githubHelp='https://docs.github.com/en/pages/getting-started-with-github-pages/',feedback='https://docs.google.com/forms/d/e/1FAIpQLSeOj3ThZP697U2u465kZkgPnG0jsi0DdaxI1LIB7DKHHS9wpw/viewform';
const steps=[
['Выберите действие','Пройдите две покупки и найдите разницу','22:03','fold','Я могу показать, какой факт меняет решение кассира.'],
['Откройте проект','Настройте Codex и проверьте доступ к папке','33:07','wave','Агент видит учебную папку, или я открыл пример без Codex.'],
['Составьте бриф','Сформулируйте задачу и подключите скиллы','40:43','knot','В брифе есть действие, два случая, критерий и проверка.'],
['Создайте репозиторий','Свяжите папку проекта с GitHub','57:11','spark','Я проверил адрес своего репозитория и знаю, кто увидит файлы.'],
['Соберите макет','Пройдите путь ученика до первого разбора','1:03:47','fold','Обе покупки работают, а первая ошибка сохраняется после повтора.'],
['Внесите правки','Оставьте комментарий и проверьте результат','1:18:35','wave','После правки изменился нужный элемент. Обе покупки по-прежнему работают.'],
['Опубликуйте тренажёр','Проверьте сборку и откройте ссылку без входа','1:20:27','knot','Я открыл сайт в приватном окне и прошёл обе покупки.'],
['Разберите результат','Прочитайте отчёт и подготовьте проект к разбору','2:24:35','spark','Я могу объяснить, что показала первая попытка и что проверю на работе.']
];
const prompts={
 folder:['Проверить папку','Покажи имя папки проекта и какие файлы ты в ней видишь. Ничего не меняй. Если у тебя нет доступа к локальным файлам, скажи об этом прямо.'],
 brief:['Продиктовать задачу',`Руководитель сети магазинов попросил сделать обучение для новичков. Через неделю я покажу директору по персоналу работающий прототип на телефоне. Кассиры иногда сканируют товар дважды или пропускают его. Хотим, чтобы больше 90% покупок проходило без ошибок. Текущего показателя пока нет.

Сначала задай мне вопросы, от которых зависит решение. Какое действие должен освоить новичок? Как проверим его на двух разных покупках? Составь короткий бриф и план. Код пока не пиши.

Опиши, что увидят сотрудник и заказчик. Предложи способ сохранить первую попытку отдельно от повторов, вопрос для обратной связи и два смоук-теста. Для будущего пилота опиши закрытый отчёт для меня и заказчика. В этой версии используй только вымышленные данные и локальное хранение.`],
 rule:['Ответить на вопросы агента',`В нашем учебном магазине до оплаты кассир может менять количество и сверять товар с покупателем. После оплаты поправки делает администратор по регламенту. Для первой версии берём только кассира до оплаты.

В первой покупке на ленте одна пачка кофе, в чеке две. Во второй в чеке нет молока, а два одинаковых йогурта действительно есть. Разреши уйти к оплате с неверным чеком и покажи последствие. Подсказка и рабочая сверка — разные события. Исправь бриф, пометь предположения и сохрани его в папке проекта.`],
 setup:['Проверить скиллы',`Проверь архив «Скиллы для проекта.zip» в этой папке. Покажи, что внутри, и предупреди, если нужно заменить существующие файлы. Если конфликтов нет, распакуй в корень проекта. Не запускай скрипты. Проверь, что у learning-method-stack, better-text и fluid-functionalism есть файл .agents/skills/<название>/SKILL.md и доступны материалы, на которые он ссылается. Ничего не отправляй на GitHub.`],
 method:['Запрос с экрана · 53:47',`теперь примени скилл learning-method-stack и выбери методологический стек и фреймворки, объясни логику решения под контекст задачи`],
 method2:['Проверить пользу методики',`Примени $learning-method-stack к нашему брифу. Для каждого метода назови одно решение, которое он меняет. Покажи конкретный экран или действие и способ проверки. Если не хватает фактов, задай вопрос. Убери методы, которые дублируют друг друга.`],
 own:['Создать свой скилл',`Мы несколько раз удачно решили похожую задачу. Сравни эти результаты. Выдели повторяемые правила, типичные ошибки и два примера. Предложи скилл для следующего такого случая. Покажи, на какой новой задаче проверим его пользу. Убери личные данные и детали заказчиков.`],
 git:['Подготовить GitHub',`Проверь, как можно подключить мой GitHub к этой папке. Если нужен вход, открой официальный способ авторизации и дождись, пока я войду сам. Покажи имя аккаунта. Проверь, есть ли здесь Git и адрес origin. Пока ничего не меняй и не публикуй.`],
 repo:['Создать пустой репозиторий',`Создай в моём аккаунте пустой публичный репозиторий checkout-practice для вымышленного учебного примера. Если такое имя занято, предложи другое. Свяжи эту папку с ним через origin. Если здесь уже есть другой origin, остановись и покажи адрес. Проверь git remote -v и название ветки. Пока ничего не отправляй на GitHub.`],
 wire:['Собрать чёрно-белую версию',`Собери по согласованному брифу работающий чёрно-белый прототип для телефона. Отобрази весь путь кассира от первой покупки до отчёта. Сверить товар, поменять количество и перейти к оплате можно по-настоящему. До решения не раскрывай верный ответ. Покажи последствие для покупателя и разреши повтор. Сохрани первый ответ отдельно. Дай оставить отзыв.

Начни с простого статического сайта. Сложный дизайн отложим. Данные вымышленные, всё остаётся в этом браузере. Подготовь папку docs с index.html и нужными файлами для GitHub Pages. Публиковать пока рано.

Открой рабочий просмотр. Проведи два смоук-теста из брифа, проверь неверный путь отдельно. Раскритикуй результат глазами новичка и методиста. Исправь ошибки, повтори проверки и покажи, что наблюдал. Если проверить что-то не удалось, укажи это отдельно.`],
 alt:['Собрать один файл без сборки',`Сделай автономный index.html. Внутри размести весь HTML, CSS и JavaScript без библиотек и сервера. Это тренажёр кассира до оплаты. Дай сверить товары, изменить количество и решить, готов ли чек. Сначала в чеке две пачки кофе по 249 ₽, покупатель берёт одну. Затем в чеке два йогурта по 59 ₽, оба действительно есть, но пропущено молоко за 89 ₽. Только сверка открывает фактический состав покупки. До решения не показывай ответ. После него объясни последствие в рублях. Дай исправить ошибку. В конце покажи отдельно первые решения. Проверь на узком экране. Верни целый файл.`],
 critique:['Попросить независимую проверку',`Пусть один агент пройдёт тренажёр как новичок и отметит, где ответ можно угадать по оформлению. Второй пусть сверит поведение с брифом и проверит обе покупки на телефоне. Не меняйте код одновременно. Верните шаг, наблюдение и ожидаемый результат. Если агенты недоступны, проведи проверки по очереди.`],
 text:['Сделать обратную связь полезной',`Примени $better-text к подсказкам и разбору. До оплаты не выдавай ответ. После ошибки покажи, что изменилось для покупателя, какой факт кассир пропустил и что можно сделать при повторе. Избегай оценок человека. Покажи старую и новую реплику рядом, с суммой из текущего чека.`],
 visual:['Настроить оформление',`Сохрани логику и порядок шагов. Сначала предложи два варианта оформления и объясни, что в каждом заметит кассир на экране шириной 360 пикселей. Примени $fluid-functionalism к одному компоненту, например переключателю между моими попытками и примером группы. Проверь по документации, совместим ли он с нашим проектом. Если нет, повтори принцип на обычных элементах без смены технологий. Покажи состояния до выбора, после выбора и при управлении клавиатурой.`],
 panel:['Подключить Agentation',`Проверь, можно ли подключить Agentation к текущей версии проекта по https://www.agentation.com/install. Мне нужно отметить элемент на экране, написать комментарий и скопировать его в Codex. Подключи панель только для локального просмотра, без отправки данных. Покажи, как её открыть и закрыть. Если это потребует переделки всего проекта, остановись и предложи способ оставить правку по скриншоту.`],
 edit:['Пример точечной правки',`На экране с чеком замените надпись «Применить решение» на «Обновить чек», если кнопка пересчитывает сумму. Если кнопка сразу ведёт к оплате, сохраните «Перейти к оплате». Не меняйте расчёт суммы. Проверьте с одной и двумя пачками и покажите результат на узком экране.`],
 smoke:['Проверить перед показом',`Запусти локальную версию и проверь путь на экране 360 пикселей и на компьютере. 1. Убери дубль кофе, оплати одну пачку. Обнови страницу — в отчёте по-прежнему одна попытка. 2. Сохрани два йогурта, добавь молоко один раз. Сумма должна соответствовать товарам. Отдельно оплати ошибочный чек и исправь при повторе. Первый ответ должен остаться ошибочным.

Для каждого теста верни действия, ожидаемый и фактический результат, статус и подтверждение. Исправь сбои и повтори оба теста. Если открыть браузер не можешь, дай мне точные шаги ручной проверки. Ничего не публикуй.`],
 safe:['Проверить файлы',`Подготовь статическую сборку в docs с index.html на верхнем уровне. Проверь, что ресурсы откроются по адресу с именем репозитория в пути. Выведи аккаунт, адрес origin, ветку, список файлов к публикации и результат проверки. Исключи секреты, личные данные, рабочие брифы, служебные папки, скиллы и черновики. Проверь, нет ли их в истории, которую собираешься отправить. Если заметишь риск, остановись. Дождись моего решения.`],
 push:['Отправить проверенную версию',`Сохрани только проверенные файлы учебного проекта в коммите и отправь согласованную версию в мой репозиторий, в ветку main. Не перезаписывай чужую историю. Помоги настроить GitHub Pages из main, папка /docs. Дай две ссылки — на исходники и на опубликованный сайт. Проверь, что опубликована именно эта версия. Если нужна моя авторизация, дождись моего действия.`],
 fix:['Разобрать сбой',`Опишу, что сделал, что ожидал и что увидел. Прилагаю снимок экрана. Сначала воспроизведи сбой в этой версии и объясни причину. Если данных не хватает, задай один вопрос. Предложи минимальную правку, повтори тот же путь и проверь соседнюю покупку. Покажи, что изменилось.`],
 survey:['Проверить вопросы по книге',`Проверь опрос по принципам книги Роба Фицпатрика «Спроси маму». Предложи три коротких вопроса о последней попытке. Какую задачу человек решал, что сделал, где остановился и как обошёл затруднение? Убери просьбы похвалить продукт и предсказать будущее поведение. Покажи, какое решение я смогу принять по каждому ответу.`]
};
const topics=[
 ['00:55','Как устроены практика и разборы'],['04:49','С чего начать разговор с заказчиком'],['08:46','Портфолио, матрица компетенций и личный практикум'],['11:12','Готовый пример и данные тренажёра'],['14:00','Что делает браузер и зачем нужен сервер'],['17:03','Конфиденциальность и ограничения прототипа'],['22:03','Заказ от сети магазинов'],['25:03','Четыре части задания для ИИ'],['29:14','Синхронная работа с группой'],['33:07','Локальный проект в Codex'],['35:12','Доступ, модель и голосовой ввод'],['37:27','Вместо папки открывается облако'],['40:43','Диктовка первого брифа'],['44:42','Когда делить задачу между агентами'],['46:44','Как прочитать и проверить план'],['49:24','Как устроены скиллы'],['52:09','Выбор методики и запрос на экране'],['53:41','Что делать, если LMS не показывает видео'],['57:11','Репозиторий и вход в GitHub'],['1:01:37','Пустой репозиторий без публикации'],['1:03:47','Первый чёрно-белый макет']
];


Object.assign(prompts,{
 remote:['Связать с существующим репозиторием',`Вот адрес моего пустого репозитория. Проверь текущую папку. Если Git ещё не инициализирован, подготовь его и ветку main. Если origin отсутствует, добавь этот адрес. Если уже есть другая привязка, ничего не меняй. Покажи результат git remote -v. Не отправляй файлы. Адрес: `],
 rice:['Уточнить действие с рисом',`На экране покупки я вижу, что пробито две пачки риса вместо одной. Мне не пришло в голову нажать на название товара. Сделай у каждой строки одинаково заметную кнопку изменения количества. Не отмечай, какой товар ошибочный. Проверь, что на телефоне я могу исправить одну строку и что сумма меняется без потери остальных товаров.`],
 memory:['Оставить историю проекта',`После каждого согласованного изменения обновляй PROJECT.md в корне проекта. Запиши текущую версию, что мы решили и почему, какой вариант отвергли, что проверили, результаты, открытые вопросы и следующий шаг. Не включай личные данные и секреты. В начале следующей сессии прочти последнюю запись и кратко восстанови контекст. Не меняй прошлые результаты задним числом.`],
 issue:['Объединить комментарии',`Собери мои замечания со всех экранов и из указанной задачи GitHub в единый список. Объедини дубли, сохрани название экрана и ожидаемый результат. Отдельно отметь противоречия и вопросы к автору. Сначала покажи список, затем после согласования внеси правки и повтори оба теста. Не публикуй комментарии от моего имени.`],
 grill:['Проверить спорную идею',`Разбери мою идею как требовательный коллега. Задавай по одному вопросу о том, что может изменить решение. После каждого ответа перепроверяй исходное предположение. Сначала выясни, как люди решают эту задачу сейчас. В конце укажи самый рискованный вывод и предложи дешёвую проверку на одном примере.`],
 source:['Проверить источники',`Найди первоисточник подхода и два примера его применения в похожих условиях. В обсуждениях найди возражения и неудачные попытки. Для каждой рекомендации покажи источник, чем наша аудитория и задача похожи на пример и где аналогия перестаёт работать. Отделяй факты от догадок. Не придумывай содержание книг, к которым нет доступа.`],
 designReview:['Проверить дизайн',`Проверь весь путь на телефоне и компьютере. Видно ли первое действие без объяснений? Чек похож на чек, а прилавок — на прилавок? Можно ли закончить покупку без горизонтальной прокрутки? Убери декоративные стрелки и боковые линии, если они не помогают действовать. Попроси разных агентов проверить понятность, вёрстку и работу кнопок. Для каждой проблемы покажи экран, действие и способ повторной проверки.`],
 data:['Спланировать отчёт',`Для каждого кейса предложи минимальный набор событий. Отдельно зафиксируй первую попытку, сверку с покупателем, запрос учебной подсказки, изменение количества и повтор. Покажи расчёт на вымышленных данных с числителем и знаменателем. Отметь, что останется только на устройстве, кому нужен доступ в пилоте и как его проверять. Не подключай внешнее хранилище.`]
});
topics.push(
['1:06:24','Перерыв. Практика продолжается с 1:16:10'],['1:16:10','Первая версия и две роли'],['1:17:59','Почему не нашли изменение количества риса'],['1:19:09','Agentation и Ask for changes'],['1:20:27','Ссылка на сайт через GitHub Pages'],['1:22:32','Кофе, молоко и подсказка без ответа'],['1:24:19','Идея участницы и геймификация'],['1:28:25','3D, Tripo AI и Blender'],['1:30:25','Вопрос о Tilda'],['1:32:32','Можно ли поменять методику в процессе'],['1:34:31','Комментарии на опубликованной странице'],['1:39:21','Где искать скиллы и как их выбирать'],['1:41:24','Опрос на телефоне и «Спроси маму»'],['1:46:07','Как подсказка может подменить действие'],['1:48:13','Обратная связь на языке сотрудника'],['1:49:56','Как собрать замечания со всех страниц'],['1:53:55','Как проверить идею игры до разработки'],['1:56:08','Скилл grill-me и вопросы к идее'],['1:59:31','Как сохранять решения между сессиями'],['2:02:31','Проверка мобильной версии'],['2:05:32','Касса, опрос и лишние элементы дизайна'],['2:07:12','Правки через GitHub Issues'],['2:07:57','Дизайн, компоненты и проверка агентами'],['2:10:16','Где искать визуальные примеры'],['2:13:45','Когда достаточно браузера'],['2:15:27','Railway для работы с группой'],['2:18:55','Портфолио и итерации'],['2:19:47','Повторный прогон тестов'],['2:24:35','Вторая покупка в «Нордмарте»'],['2:28:35','Восстановить путь по памяти'],['2:35:28','Самостоятельная практика'],['2:36:21','Встреча и общий чат'],['2:37:31','Что прислать организаторам']);
const links={
 'Для повтора':[
 ['!starter','Скачать гайд для новичков','HTML · 7,3 МБ. Упражнение и материалы для работы без интернета. Ответы с сайта в файл не переносятся.'],
 ['!slides','Презентация с воркшопа','PDF · 23 слайда. Сценарий «Нордмарта», схема задания агенту и критерии проверки.'],
 ['!before','Перед воркшопом','PDF · как установить Codex или Qwen и проверить первую кнопку.'],
 ['!brief','Бриф кассового тренажёра','DOCX · две роли, ситуации, план пилота и два теста.'],
 ['!skills','Три скилла для проекта','ZIP · learning-method-stack, better-text и fluid-functionalism.'],
 ['!cash','Мини-касса из практикума','HTML · две покупки. Скачайте и откройте index.html в браузере.'],
 ['!memory','Журнал решений для агента','Markdown · заполненный пример и заготовка для следующего изменения.'],
 [live,'Учебная касса','Проект эфира с последующими доработками.'],
 [repo,'Код учебной кассы','На GitHub. Бриф, файлы и инструкции по запуску.'],
 [live+'?review=1','Режим замечаний','Отметьте элемент через Agentation и посмотрите черновик.'],
 [live+'?review=1&example=report','Пример отчёта','Демонстрационные данные.'],
 [repo+'/tree/59dc4141af08f7e4787ad678ab0504118f486fe9','Версия на 13:33','Снимок исходных файлов на GitHub.'],
 [repo+'/tree/5d08e49803b592b1b18648988852ee9913d897cf','Версия на 14:26','Можно сопоставить поздние изменения с показом.'],
 [nord+'#map','Нордмарт · карта','Семь модулей, один подробно.'],[nord+'#play','Нордмарт · тренажёр','Две спорные покупки с кофе и чаем.'],[nord+'#report','Нордмарт · отчёт','Свои попытки и учебная группа.'],[git+user+'nordmart-academy','Нордмарт · исходники','Проект из слайдов.']
 ],
 'Скиллы':[
 [docs+'build-skills','Как устроены скиллы','Структура папки и файл SKILL.md.'],
 [skill+'#tier-list','Learning Method Stack','Как выбрать методику. Сам скилл лежит в архиве.'],
 [git+user+'better-text-skill','Better Text','Правила и примеры редактуры из авторского репозитория.'],
 [git+'mickadesign/fluid-functionalism','Fluid Functionalism','Репозиторий библиотеки компонентов.'],
 [agent,'Agentation','Панель комментариев к элементам интерфейса.'],[agent+'install','Установка Agentation','Проверьте совместимость со своим проектом.'],
 [git+'benjitaylor/agentation/blob/main/skills/agentation/SKILL.md','Agentation · отдельный скилл','Инструкция для агента. Не входит в архив трёх скиллов.'],
 [git+'mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md','grill-me · Мэтт Покок','Проверка идеи через серию вопросов.'],['https://www.skills.sh/mattpocock/skills/grill-me','grill-me на skills.sh','Страница скилла и способ подключения.']
 ],
 'Инструменты':[
 [docs+'app','ChatGPT и Codex','Локальный проект и интерфейс приложения.'],[docs+'models','Модели','Как выбрать режим для задания.'],[docs+'agent-configuration/subagents','Дополнительные агенты','Как разделить проверки.'],['https://qwen.ai/download','Установить Qwen','Приложение на компьютер.'],['https://chat.qwen.ai/','Qwen в браузере','Откройте Web Dev для предпросмотра, если режим доступен.'],
 [git+'signup','Регистрация на GitHub','Создать личный аккаунт.'],[git+'new','Новый репозиторий','После входа в аккаунт.'],['https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github','Связать локальную папку с GitHub','Проверить адрес origin и отправку файлов.'],[githubHelp+'configuring-a-publishing-source-for-your-github-pages-site','GitHub Pages','Настроить публикацию из ветки и папки.'],
 ['https://railway.com/','Railway','Размещение своего приложения, сервера и базы для общей сессии. Игровую логику и экран ведущего нужно создать отдельно.'],['https://www.tripo3d.ai/','Tripo AI','3D-модели для игровых примеров.'],['https://www.blender.org/','Blender','Работа со сценой и 3D-моделями.'],['https://godotengine.org/','Godot','Игровой движок.'],['https://tilda.cc/ru/','Tilda','Сайт для размещения материалов и ссылки на упражнение.']
 ],
 'Дизайн':[
 ['https://www.fluidfunctionalism.com/docs/radio-group','Fluid Functionalism · Radio Group','Выбор одного состояния из нескольких.'],['https://ui.shadcn.com/','shadcn/ui','Второй источник компонентов для проекта.'],['https://www.pinterest.com/','Pinterest','Собрать визуальные примеры.'],['https://www.behance.net/','Behance','Посмотреть проекты целиком.'],['https://dribbble.com/','Dribbble','Найти отдельные взаимодействия и состояния.'],['https://austinkleon.com/steal/','«Кради как художник»','Остин Клеон. Как перерабатывать идеи из разных источников.']
 ],
 'Методика':[
 [skill+'#worksheet','Как сделать продукт, который учит','Рабочий лист Даниила.'],['https://s3.amazonaws.com/cathymooremedia/action-map-job-aid-A4.pdf','Action Mapping · Кэти Мур','Отделить навык от помех в процессе. PDF.'],['https://blog.alleninteractions.com/4-lenses-to-bring-elearning-instructional-design-into-focus-part-2','CCAF · Allen Interactions','Ситуация, вызов, действие и обратная связь.'],['https://www.worklearning.com/LTEM/','LTEM · Уилл Талхаймер','Отличить решение в упражнении от применения на работе.'],['https://www.momtestbook.com/','«Спроси маму» · Роб Фицпатрик','Как спрашивать о прошлом опыте и получать конкретные примеры.'],['https://doi.org/10.1080/00220970209599510','От примера к самостоятельной задаче','Исследование о постепенном снятии подсказок. Так выстроен этот практикум.'],
 ['https://jaymctighe.com/wp-content/uploads/2020/06/UbD-White-Paper.pdf','Understanding by Design','Начать с того, как будет выглядеть успешная работа. Обзор, PDF.'],['https://ptgmedia.pearsoncmg.com/images/9780134211282/samplepages/9780134211282.pdf','Джули Дирксен · Design for How People Learn','Ознакомительный фрагмент книги.'],['https://jeffgothelf.com/blog/how-to-use-the-lean-ux-canvas/','Lean UX Canvas','Как зафиксировать продуктовую гипотезу.'],['https://developer.mozilla.org/en-US/docs/Glossary/Smoke_Test','Смоук-тест','Определение и назначение проверки.']
 ],
 'Проекты Даниила':[
 [dan,'Портфолио Даниила Евстратова','Услуги, кейсы и бесплатные материалы.'],[free+'ai-stroit-bystro.pdf#page=5','Как я работаю с ИИ','Авторский гайд, с. 5.'],[free+'matritsa-kompetentsij-metodista/','Матрица компетенций','Интерактивный пример из начала встречи.'],[dan+'cases/staff-c1/','EdTech-стартап','Кейс из презентации.'],[dan+'cases/staff-c4/','Eduson Academy','Пересборка программы.'],[dan+'cases/ai-prompt-trainer/','Telegram-тренажёр','Практика постановки задач.'],[dan+'cases/ai-agent-language-course/','ИИ-агент для курса','Проверка сценария и выбор правки.'],[pages+'skrizhal/','«Скрижаль»','Пример игры, собранной с ИИ.']
 ],
 'Каналы':[
 ['https://t.me/mikhailnaer','Миша Наер','Telegram'],['https://t.me/its_capitan','Короче, капитан','Telegram'],['https://t.me/getrichortech','Разбогатей или IT','Telegram'],
 ...['di.sukharev','aironzak','roman_falkin','nmiac1','paul.molyanov'].map(n=>['https://www.instagram.com/'+n+'/','@'+n,'Instagram'+(n==='di.sukharev'?' · автор из ответа на вопрос в 20:09':'')])
 ]
};

links['Каналы'].splice(3,0,['https://www.youtube.com/@studioigor','Студия Игор','YouTube · разработка игр'],['https://t.me/+B3UQ79xtlW9lYzAy','Даниил Шишко · AI в дизайне','Telegram · приглашение в канал']);
const problems=[
['Не хватает лимита или нет подписки','Начните с мини-кассы в первом шаге. Скачайте index.html и пройдите покупки без сети. Составьте бриф и правку для агента. Когда появится доступ, продолжите с нужного шага.',1],
['Вижу облачный рабочий стол, папки на компьютере нет','Откройте новый чат в Codex на компьютере и проверьте выбор места работы. Если пункта с локальной папкой по-прежнему нет, пришлите в чат скриншот меню. Укажите версию приложения и операционную систему.',2],
['Не вижу скилл через $','Внутри папки проекта должен быть путь .agents/skills/имя-скилла/SKILL.md. Проверьте вложенность после распаковки архива. Откройте проект в новом чате и попросите прочитать инструкцию по этому пути.',3],
['Репозиторий создался, а сайт не появился','Перейдите на GitHub, проверьте последний коммит и наличие index.html в выбранной папке. Откройте Settings → Pages и проверьте main и /docs или /(root). Статус сборки есть в Actions.',7],
['На сайте предыдущая версия или пустая страница','Сравните последнюю версию в Actions с коммитом на GitHub. Откройте Visit site в приватном окне. Пусть агент проверит относительные пути к стилям и скриптам с учётом подпапки проекта.',7],
['Как дать правку, если Agentation не появился?','Приложите снимок проблемного экрана в Codex или попробуйте Ask for changes. Укажите шаг, надпись и ожидаемое поведение. Комментарии с разных страниц соберите в одно сообщение.',6],
['Прототип сообщает правильный ответ до решения','Проверьте цвет кнопок, подсветку строк и формулировку подсказки. Ученик должен видеть данные и способ сверки. Конкретное расхождение он находит сам.',5],
['ИИ пишет, что всё проверил, а кнопка не работает','Спросите, какую версию он открыл, куда нажал и что увидел. Приложите снимок, ширину экрана и шаги для повтора. Если браузер ему недоступен, выполните тест сами.',5],
['LMS открывает урок, но не показывает видео','Назовите платформу, формат загрузки и то, где лежат ролики. Дайте структуру папок и пример ссылки без приватных параметров. В примере эфира помог отдельный каталог для видео. У вашей LMS могут быть другие требования.',5],
['У меня в отчёте нет результатов коллеги','Статическая демоверсия хранит данные отдельно на каждом устройстве. Для общей группы понадобится сервер и хранилище с подходящими правами. Пример группы предназначен для обсуждения вида отчёта.',8],
['Не могу открыть файл из чата или скопировать запрос','Сохраните HTML на компьютер и откройте в браузере. Встроенный просмотрщик мессенджера может отключать кнопки и скрипты. Любой запрос можно выделить и скопировать вручную.',2]
];

prompts.stack=['Подобрать технологии', 'Сначала спроси, что участники делают, с каких устройств заходят, сколько их одновременно, кто видит результаты и где это будет размещено. Сравни самый простой вариант и вариант для будущего пилота. Укажи, что работает прямо в браузере, для чего нужен сервер, какие библиотеки совместимы между собой и где появятся расходы. Не подключай платные сервисы.'];
links['Инструменты'].push(['https://react.dev/','React','Для интерфейсов с общими компонентами.'],['https://unity.com/','Unity','Игровой движок.'],['https://yukaichou.com/gamification-examples/octalysis-complete-gamification-framework/','Octalysis','Ю-Кай Чоу. Какие мотивы могут поддержать игру.']);
topics.push(['2:23:14','Эскиз на бумаге вместо длинного объяснения'],['2:23:40','Отчёт по магазинам и кассирам'],['2:27:27','Финальная проверка текста'],['2:29:05','Как выбрать технологии для задачи'],['2:31:42','Что можно сдать на разбор'],['2:32:58','Новый срок для подробного разбора'],['2:33:30','Какую ссылку отправить в чат']);
topics.sort((a,b)=>a[0].split(':').reduce((s,c)=>s*60+Number(c),0)-b[0].split(':').reduce((s,c)=>s*60+Number(c),0));
problems.push(['Где проверить идею игры до разработки?','Попробуйте провести один ход на бумаге без оформления. Что заставляет участников выбирать, обсуждать и спорить? Что потеряется при переносе в онлайн? Попросите найти удачные и провальные аналоги, оценить геймдизайн и проверить основную гипотезу на одном ходе. Подбирайте игровые приёмы с учётом аудитории, сроков и бюджета.',5]);

const advices=[
 ['06:21','Сначала решите, зачем пользоваться продуктом','Начните с того, что заказчик попробует на первой встрече. Например, откроет покупку с дублем, исправит её и выберет магазин для проверки.'],
 ['09:12','Берите знакомый ученику пример','В личном практикуме Даниил подошёл к заданиям через таксономию Блума. Ученик сначала разбирался с функцией чата, затем применял её к своим реальным делам. Вспомните, что ваш ученик делал вчера.'],
 ['14:00','Отделяйте экран от общей базы','Фронтенд — то, что видит человек и с чем взаимодействует. Бэкенд — работа сервера, например приём попыток всей группы. Сайт с кнопками может работать без общего отчёта.'],
 ['19:02','Сформулируйте риск до выбора технологии','Опишите масштаб, какие сведения нельзя раскрывать и что будет, если участник увидит чужой результат. Попросите сравнить способы защиты, укажите, где проверить ограничения. Перед реальным запуском обсудите решение с разработчиком.'],
 ['25:03','Диктуйте результат, критерии, источники и проверку','Представьте готовое упражнение. Объясните, кто его откроет, что сможет сделать и что вы посчитаете удачной попыткой. Затем попросите агента пройти путь самому.'],
 ['27:56','Ищите и возражения','Попросите сравнить опыт из Reddit, X и профессиональных сообществ с условиями своей задачи. Найдите пример, где тот же способ не сработал, и выясните почему.'],
 ['35:39','Меняйте глубину рассуждения под задачу','Потратьте больше времени на план, если вариантов много. Для точечной правки в согласованном плане обычно хватает обычного режима. Помните о лимите.'],
 ['41:16','Сначала проверьте механику','Оставьте чёрно-белый макет. Если без цвета непонятно, как поменять количество, найдите причину до визуальной доработки.'],
 ['44:42','Дайте проверяющим разные роли','Один агент проходит путь новичка, второй сверяет сценарий с брифом. При необходимости третий проверяет экран телефона. Сначала соберите замечания в одно место, чтобы правки не конфликтовали.'],
 ['46:53','Перепроверьте сроки','Если задать агенту неделю, он может разложить по ней почти любую работу. Сравните с последней похожей задачей и добавьте время на получение материалов и проверку.'],
 ['49:52','Превращайте удачные повторы в скиллы','После нескольких успешных работ попросите выделить общие решения и показать два примера. Испытайте получившуюся инструкцию на новом случае.'],
 ['52:51','Пишите на удобном языке','Продиктуйте длинную постановку, а редкие названия скиллов, суммы и технические термины уточните текстом. На воркшопе слово «вайрфрейм» пришлось поправить после диктовки.'],
 ['1:18:14','Разделяйте две причины ошибки','Если кассир не заметил вторую пачку, проверьте подсказку. Если заметил, но не смог изменить чек, проверьте интерфейс. Не выдавайте решение цветом.'],
 ['1:23:27','Подсказывайте способ проверки','«Сравните количество в чеке с товарами на прилавке» оставляет решение ученику. Фраза «уберите одну пачку» уже решает задачу за него.'],
 ['1:24:42','Выбирайте игру по задаче','Баллы и сюжет помогают, если меняют действия ученика в нужную сторону. До выбора Octalysis или другой модели оцените аудиторию, срок, бюджет и саму механику.'],
 ['1:32:32','Пересмотрите методику по ходу работы','Если первая версия учит нажимать нужный ответ, вернитесь к условию и результату. Попросите агента сравнить два способа практики, сохранив уже работающие части.'],
 ['1:39:21','Проверяйте автора и результат скилла','Число звёзд говорит о популярности. Прочитайте инструкцию, проверьте разрешения и сравните один и тот же пример до и после.'],
 ['1:41:47','Начните опрос с простого действия','На телефоне предложите одно касание и короткий вопрос о конкретной попытке. Собирайте отзыв в конце серии, если просьба после каждого шага отвлекает от задания.'],
 ['1:46:59','Дайте вспомнить самостоятельно','После разбора закройте подсказку. Спросите, на что кассир посмотрит в следующий раз. Измените один существенный факт и проверьте решение без подсказки.'],
 ['1:48:13','Объясняйте последствия языком сотрудника','Вместо общих рассуждений о потере клиентов покажите, какую сумму придётся исправить и что для этого нужно сверить.'],
 ['1:50:47','Соберите замечания со всех страниц','Передайте по одной пробной правке с двух разных экранов. Проверьте, что агент получил обе. При необходимости пройдите все страницы, скопируйте комментарии и разделите блоки заголовками.'],
 ['1:54:08','Проверьте перенос игры в онлайн','Если настолку держит живой спор, попробуйте один раунд дистанционно. Найдите успешные и неудачные переносы похожей механики. Обсудите, что теряется при смене формата.'],
 ['1:56:08','Попросите оспорить замысел','Скилл grill-me Мэтта Покока задаёт уточняющие вопросы. Для начала используйте его, чтобы найти одно предположение, из-за которого проект может оказаться бесполезным.'],
 ['1:59:31','Ведите журнал решений','Попросите агента сохранять в PROJECT.md версию, варианты, выбранное решение, причины, тесты и следующий шаг. В новом чате начните с последней записи.'],
 ['2:05:59','Убирайте лишние детали','Проверьте, помогает ли боковая линия читать чек и нужно ли прятать главное действие в раскрывающийся блок. Выделите одну основную кнопку.'],
 ['2:10:16','Разберите референс на части','Отметьте, где нравится шрифт, где контраст, а где смена состояний. Дайте агенту примеры с пояснениями. Если анимация важна, добавьте короткую запись экрана.'],
 ['2:20:13','Проверяйте дважды','Повторите каждый критический сценарий два раза подряд. Автотест проверит переход по кнопке. Наблюдение за новичком покажет, нашёл ли он её.'],
 ['2:23:14','Нарисуйте экран от руки','Если трудно описать расположение чека и товаров, нарисуйте его на листе или планшете и передайте фото. Уточните, что останется видно при прокрутке.'],
 ['2:24:54','Отметьте границу готовности','Мобильная версия на эфире ещё требовала доработки. Концепцию уже можно обсуждать. Перед рабочим запуском отдельно проверьте права, хранение, удобство и правила действий.'],
 ['2:30:30','Предложите заказчику попробовать','Сначала молча наблюдайте. После попытки спросите, где он ожидал другой реакции. Откройте отчёт и договоритесь о проверке на новой покупке.']
];

problems.push(['Я веду курс на Tilda. Куда положить упражнение?','Для первой пробы дайте на странице обычную ссылку на опубликованный тренажёр. Если нужен встроенный блок, проверьте настройки Tilda и возможность встраивания страницы. Отдельно решите, где будут храниться попытки. Само встраивание не передаёт их в вашу LMS.',7]);
links['Инструменты'].push(['https://help-ru.tilda.cc/html','Вставка HTML на Tilda','Как добавить свой код на страницу.'],['https://github.com/benjitaylor/agentation','Agentation на GitHub','Репозиторий панели и материалы для настройки.']);
links['Методика'].push(['https://alpinabook.ru/catalog/book-sprosi-mamu/','«Спроси маму» на русском','Страница русского издания.'],['https://www.mann-ivanov-ferber.ru/catalog/product/steal-artist/','«Кради как художник» на русском','Страница русского издания.']);

const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q)), safe=t=>String(t??'').replace(/[<>"'&]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),num=n=>String(n).padStart(2,'0');
const icons={
arr:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',link:'M5 19 19 5M6 5h13v13',play:'M6 4v16l13-8Z',download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',ok:'m4 12 5 5L20 6',copy:'M9 8h11v13H9zM5 16H3V3h11v2',close:'M5 5l14 14m0-14L5 19',book:'M12 6C8 3 4 4 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-2 0-6-1-10 2v14',folder:'M2 5h7l3 3h10v12H2z',pen:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',menu:'M4 6h16M4 12h16M4 18h16',help:'M12 17v-.1m-3-7a3 3 0 1 1 4 2.4q-1 .4-1 1.8M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0'};
const ico=(k='arr')=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const photo=(type='knot')=>`<img src="${assets[type]}" alt="" draggable="false">`;
const a=(href,t,cls='')=>`<a href="${safe(href)}" ${cls?'class="'+cls+'"':''} ${!href.startsWith('#')?'target="_blank" rel="noopener noreferrer"':''}>${t}</a>`;
const btn=(action,title,cls='btn',icon='')=>`<button type="button" class="${cls}" data-action="${action}">${title}${icon?ico(icon):''}</button>`;
const link=(href,title,cls='btn')=>a(href,title+ico(href.startsWith('#')?'arr':'link'),cls);
const fileBtn=(id,title,cls='btn')=>btn('file:'+id,title,cls,'download');
const videoUrl=t=>video+'?t='+t.split(':').reduce((s,c)=>s*60+Number(c),0)+'s';
const time=(t,txt='В записи')=>a(videoUrl(t),ico('play')+txt+' '+t,'time');
const section=(title,body)=>`<section class="section"><h3>${title}</h3>${body}</section>`;
const card=(title,body,cls='call')=>`<div class="${cls}"><b>${title}</b>${body}</div>`;
const tip=(title,body,t='')=>`<div class="tip"><span class="tag">Приём Даниила${t?' / '+a(videoUrl(t),t):''}</span><b>${title}</b><p>${body}</p></div>`;
const p=(...texts)=>texts.map(t=>'<p>'+t+'</p>').join('');
const ol=(...steps)=>'<ol>'+steps.map(i=>'<li>'+i+'</li>').join('')+'</ol>';
const actions=(...items)=>'<div class="actions">'+items.join('')+'</div>';
const info=(title,body)=>`<details><summary>${title}</summary><div class="detailsBody">${body}</div></details>`;
const reveal=(title,body)=>info(title,p(body));
const promptBox=(k)=>`<div class="prompt"><div class="between"><span class="tag">${safe(prompts[k][0])}</span>${btn('copy:'+k,ico('copy')+'Скопировать','copy')}</div><pre>${safe(prompts[k][1])}</pre></div>`;
function showToast(t){let x=$('#toast');clearTimeout(toastTimer);x.textContent=t;x.classList.add('show');toastTimer=setTimeout(()=>x.classList.remove('show'),2500)}
function modal(t,b){let d=$('#modal');d.innerHTML=`<div class="between"><h3>${t}</h3><button data-action="close" class="close" aria-label="Закрыть">${ico('close')}</button></div>${b}`;d.showModal()}
async function copy(txt,el){
 let copied=false;
 try{await navigator.clipboard.writeText(txt);copied=true}catch(e){
 let input=document.createElement('textarea');input.value=txt;input.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.appendChild(input);input.select();
 try{copied=document.execCommand('copy')}catch(e){}input.remove();el?.focus({preventScroll:true})
 }
 if(copied){showToast('Скопировано');if(el&&!el.dataset.busy){const h=el.innerHTML;el.dataset.busy='1';el.innerHTML=ico('ok')+'Скопировано';setTimeout(()=>{el.innerHTML=h;delete el.dataset.busy},1600)}}else{modal('Скопируйте текст вручную','<textarea readonly>'+safe(txt)+'</textarea>');$('#modal textarea').select()}
}
function saveBlob(data,name,type){const href=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),60000)}
function unpack(k){const s=atob(files[k][2]);const buf=new Uint8Array(s.length);for(let i=0;i<s.length;i++)buf[i]=s.charCodeAt(i);return buf}
const heads=(img,tag,title,sub)=>`<div class="pagehead"><div><div class="meta">${tag}</div><h1>${title}</h1><p class="lead">${sub}</p></div>${photo(img)}</div>`;
const rowlink=(href,title,desc,kind='')=>{let b=`<span>${kind?'<span class="label">'+safe(kind)+'</span>':''}<b>${title}</b>${desc?'<span class="desc">'+desc+'</span>':''}</span>`;return href.startsWith('!')?btn('file:'+href.slice(1),b,'rowlink','download'):link(href,b,'rowlink')};

function feedbackBox(){return feedback?`<div class="darkstrip workshopSurvey"><div><h4>Как прошёл воркшоп?</h4><p>Что вы попробовали и где остановились? Можно ответить, даже если вы только смотрели запись. Анкета займёт около трёх минут.</p></div>${link(feedback,'Оставить отзыв','btn light')}</div>`:card('Как оставить отзыв',p('Вспомните один шаг, который попробовали. Что удалось? Где пришлось искать другой способ? Поделитесь наблюдением в чате воркшопа.'))}

const categories=['Все','После практики','Запись','Приёмы','Запросы',...Object.keys(links)];
function resources(){
 let ok=t=>t.toLocaleLowerCase('ru').replaceAll('ё','е').includes(needle.trim().toLocaleLowerCase('ru').replaceAll('ё','е'));
 let out=moreResources(ok);
 for(let cat of categories.slice(2)){
 if(filter!=='Все'&&filter!==cat)continue;
 let rows=[];
 if(cat==='Запись')rows=topics.filter(row=>ok(cat+' '+row.join(' '))).map(([t,name])=>a(videoUrl(t),`<span class="loc">${t}</span><span>${name}</span>${ico('play')}`,'jump'));
 else if(cat==='Приёмы')rows=advices.filter(r=>ok(cat+' '+r.join(' '))).map(([t,name,txt])=>info(name,p(txt)+actions(time(t))));
 else if(cat==='Запросы')rows=Object.keys(prompts).filter(k=>ok(cat+' '+prompts[k].join(' '))).map(k=>info(safe(prompts[k][0]),promptBox(k)));
 else rows=links[cat].filter(r=>ok(cat+' '+r.join(' '))).map(r=>rowlink(...r));
 if(rows.length){
 const many=['Запись','Запросы','Приёмы'].includes(cat),inline=['Запросы','Приёмы'].includes(cat)?'':'list';
 const name=cat==='Запись'?'Запись по минутам':cat==='Приёмы'?'Приёмы Даниила':cat;
 const sectionBody=`<div class="${inline}">${rows.join('')}</div>`;
 out+=`<section class="resource">${many&&filter==='Все'&&!needle?info(name+' ('+rows.length+')',sectionBody):'<h3>'+name+'</h3>'+sectionBody}</section>`
 }
 }
 return out||`<div class="call"><b>Ничего не нашлось</b>Попробуйте другое название или снимите фильтр.${actions(btn('all','Показать всё','btn light'))}</div>`
}
function library(){return `<div class="wrap library"><div class="libback">${backToLesson()}</div>${heads('fold','Библиотека','Материалы воркшопа','Здесь собраны файлы, запись и приёмы с воркшопа. К практике можно вернуться с того же шага.')}<div class="search">${ico('search')}<input type="search" aria-label="Поиск по материалам" id="search" value="${safe(needle)}" placeholder="Например, Agentation, скиллы или опрос"></div><div class="filters">${categories.map((s,i)=>`<button aria-pressed="${s===filter}" data-action="filter:${i}">${s}</button>`).join('')}</div><div class="darkstrip"><div><h4>Запись воркшопа</h4><p>2 ч 39 мин 54 с. Если плеер открыл начало, перемотайте к указанной минуте.</p></div>${link(video,'Смотреть','btn light')}</div><div id="results">${resources()}</div>${feedbackBox()}<div class="backlink">${backToLesson()}</div></div>`}

function typograph(root){
 const it=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t;
 while(t=it.nextNode()){if(t.parentElement.closest('pre,code,textarea,.output,input,button,.noTypo,.meta,.loc,.tag,.time'))continue;
 t.nodeValue=t.nodeValue.replace(/(^|[\s«(])((?:в|во|к|ко|и|а|с|со|у|за|о|об|от|до|из|на|под|для|по|не|но|без|или|при|из-за)) (?=[^\s])/giu,'$1$2\u00a0').replace(/ (\u20bd|мск)(?=[\s,.?!]|$)/g,'\u00a0$1')}
}

const full='https://imevstratov-pixel.github.io/vibecoding-practicum/';
const key='residency-codex-first-v2';
const init=()=>({last:'home',choice:'',fields:{},seen:[],again:''});
let st=init(),canSave=true,filter='Все',needle='',toastTimer;
try{const old=JSON.parse(localStorage.getItem(key));if(old?.fields&&Array.isArray(old.seen))Object.assign(st,old)}catch{canSave=false}
function save(){try{localStorage.setItem(key,JSON.stringify(st))}catch{canSave=false}}
const mainRoutes=['folder','app','select','request','send','file','check'];
const revision=['edit','send-edit','reload','second'];
const transfer=['who','rule','other','own-prompt','own-run','own-check'];
const pathNames=['home','demo','sample',...mainRoutes,'ready',...revision,'finish',...transfer,'materials'];
const part=()=>pathNames.includes(location.hash.slice(1))?location.hash.slice(1):'home';
const last=()=>pathNames.includes(st.last)&&st.last!=='materials'?st.last:'home';
const startText=`Создай в этой папке файл index.html с упражнением для координатора.

В зале 4 места. Придут 6 человек. Дай выбрать «Забронировать» или «Искать другой зал».

Объясни, хватит ли мест и почему, только после выбора. Дай повторить попытку.

Один файл, без интернета и публикации.`;
const changeText=`В том же файле index.html измени вместимость зала с 4 до 6 мест. Участников по-прежнему 6. Проверь, как изменился ответ на «Забронировать». Сохрани файл и сообщи, когда закончишь.`;
const repair1='Проверь index.html. До выбора ответ должен быть скрыт. Если на встречу идут 6 человек, а мест 4, после нажатия «Забронировать» нужно объяснить, что двоим не хватит мест. Исправь этот случай и проверь оба действия. Не меняй остальные условия.';
const repair2='Проверь в index.html, как сравниваются число участников и число мест. Когда участников 6 и мест тоже 6, зал подходит. Если мест 4, двоим не хватает места. Исправь и проверь оба случая. В готовом файле оставь зал на 6 мест.';
const locate='Найди index.html в текущей папке проекта. Если он есть, напиши, где именно он лежит и как его открыть в браузере. Если файла нет, скажи об этом. Ничего не меняй.';
const ownText=()=>`Создай автономный файл index.html с коротким упражнением для новичка. Открыв его в браузере, ученик должен принять рабочее решение.

${st.fields.who||''}

Правило для проверки
${st.fields.rule||''}

Во втором случае
${st.fields.other||''}

Дай ученику два правдоподобных действия. Не подсказывай решение до выбора. После действия покажи его последствие и объясни, какой факт повлиял на результат. Дай попробовать ещё раз.

Проверь оба случая. Если не хватает условия, сначала задай вопрос. Не придумывай правила. Один файл, без интернета и публикации.`;
const texts={'request':()=>startText,'edit':()=>changeText,'own-prompt':ownText,'locate':()=>locate,'repair1':()=>repair1,'repair2':()=>repair2};
function backToLesson(){return a('#'+last(),ico('back')+'Вернуться к практике','linkbtn')}
const extraLinks=[
 [full+'#step3','Как подключить скиллы','Инструкции для ИИ по методике, тексту и оформлению.'],
 [full+'#step6','Как оставить замечание на экране','Покажите, в каком месте и что нужно изменить.'],
 [full+'#project-build','Как показать прототип по ссылке','Откройте раздел «Опубликуйте тренажёр». Загрузите на GitHub Pages свой index.html из папки с проектом.'],
 [full+'#step8','Как обсудить результат с заказчиком','Проверьте, на что смотрит ученик перед выбором.'],
 [full+'#project-check','Чек-лист и сдача домашнего задания','Проверьте сайт и подготовьте сообщение для чата.'],
 [full,'Полный практикум с учебной кассой','Восемь шагов, от постановки задачи до публикации и разбора.']
];
function moreResources(ok){
 if(!['Все','После практики'].includes(filter))return '';
 const list=extraLinks.filter(row=>ok(row.join(' '))).map(row=>rowlink(...row));
 if(ok('Свой пример упражнение запрос проект'))list.unshift(rowlink('#who','Собрать запрос для своей задачи','Ответьте на три вопроса. Из ответов получится задание для Codex.'));
 return list.length?`<section class="resource"><h3>После первой практики</h3><div class="list">${list.join('')}</div></section>`:''
}
const mainButton=(hash,title)=>link('#'+hash,title,'btn solid');
const little=(hash,title)=>a('#'+hash,title,'linkbtn');
const helpBtn=t=>btn('help',ico('help')+t,'quiet');
const next=(hash,title,help)=>`<div class="control">${mainButton(hash,title)}${help?helpBtn(help):''}</div>`;
const aside=(inner,cls='')=>`<figure class="inset ${cls}">${inner}</figure>`;
const promptCard=(text)=>aside(`<div class="ink"><span class="over">Запрос для Codex</span><div class="papertext noTypo">${safe(text)}</div></div>`,'textpanel');
const inApp=(type,alt,caption='')=>aside(`<div class="screen ${type}"><img alt="${safe(alt)}" src="${assets[type==='menu'?'appmenu':'appprompt']}"><span aria-hidden="true" class="focusMark"></span></div>${caption?`<figcaption>${caption}</figcaption>`:''}`,'screenbox');
function folderIcon(file=false){
 return aside(`<div class="folderArt" aria-hidden="true"><div class="folderBack"></div>${file?'<div class="docThumb"><div class="docDots"></div><div class="docline"></div><div class="docline"></div><span>HTML</span></div>':''}<div class="folderFront"></div></div><figcaption class="pathName">${file?'Урок / <b>index.html</b>':'Урок'}</figcaption>`,'folderDemo')
}
function seating(n,selected=false){
 const cx=n===6?[86,180,274]:[121,239];
 let seats=cx.flatMap(x=>[44,226].map((y,i)=>`<g transform="translate(${x} ${y}) rotate(${i?180:0})"><rect x="-29" y="-25" width="58" height="50" rx="17" fill="url(#c)" stroke="#858582" stroke-width="1"/><path d="M-29 1V-11Q-29 -27 -12 -27H12Q29 -27 29 -11V1" fill="none" stroke="#363635" stroke-width="6" stroke-linecap="round"/><circle r="10" cy="3" fill="#222221"/></g>`)).join('');
 return aside(`<svg aria-hidden="true" viewBox="0 0 360 270" class="seats"><defs>
 <linearGradient id="top" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fefefe"/><stop offset="1" stop-color="#e0e0dd"/></linearGradient>
 <linearGradient id="c" x2=".95" y2=".43"><stop stop-color="#969696"/><stop offset=".2" stop-color="#e1e1e1"/><stop offset=".6" stop-color="#fefefe"/><stop offset=".94" stop-color="#c1c1c1"/></linearGradient>
 </defs>${seats}<rect x="34" y="71" width="292" height="134" rx="35" fill="#cbcbc8"/><rect x="34" y="67" width="292" height="134" rx="35" fill="url(#top)" stroke="#c1c1bd"/>
 <text x="180" y="146" font-family="Montserrat,Arial" text-anchor="middle" font-weight="600" font-size="32" fill="#191919" letter-spacing="-1">${n} мест${n===4?'а':''}</text></svg><figcaption class="seatCaption">${selected?(n===4?'Двум участникам негде сесть':'Все шесть участников поместятся'):'Участников — 6'}</figcaption>`,'room')
}
const illustration=k=>aside(photo(k),'chrome');
function screen(tag,name,desc,action,art='',cls=''){
 return `<article class="stage ${cls}"><div class="instructions"><div class="tagline">${tag}</div><h1>${name}</h1><div class="explain">${desc}</div><div class="interaction">${action}</div></div>${art}</article>`
}
const firstOnly='Для практики понадобится Codex на компьютере.';
function home(){
 const active=last()!=='home';
 return screen('Вайбкодинг для методистов','Первый тренажёр<br>в Codex',p('Вы дадите задание ИИ, откроете готовый файл и проверите, как тренажёр реагирует на ошибку. Сначала попробуйте его в роли ученика.'),`<div class="control">${mainButton(active?last():'sample',active?'Продолжить':'Пройти упражнение')}${active?little('sample','К примеру'):helpBtn('Как установить Codex?')}</div>`,illustration('knot'),'introStage');
}
function sample(demo=false){
 const chosen=st.choice, right=chosen==='find';
 const question='Вам поручили найти зал для шести человек. Сейчас свободен зал на четыре места.';
 return screen('Пример упражнения',chosen?(right?'Нужен зал побольше':'Двум не хватит мест'):'Забронируете зал?',p(chosen?(right?'Вы решили поискать другой зал. В этом за столом поместятся только четверо из шести.':'Вы забронировали зал. Пришли шесть человек, а сесть смогли только четверо.'):question),chosen?`<div class="control">${demo?mainButton(last(),'Вернуться к практике'):mainButton('folder','Собрать в Codex')}${btn('sample:clear','Выбрать заново','quiet')}</div>`:`<div class="choiceRow">${btn('sample:book','Забронировать','btn light')}${btn('sample:find','Искать другой зал','btn light')}</div>`,seating(4,!!chosen),'sampleStage');
}
const copyTask=(name,desc,key,help)=>screen('В гайде',name,p(desc),`<div class="control">${btn('sendcopy:'+key,'Скопировать запрос','btn solid','copy')}${helpBtn(help)}</div>`,promptCard(texts[key]()),'requestStage');
function sending(edit){
 const when=edit?'Файл обновлён':'Файл создан';
 const code=edit?'edit':'request';
 return screen('В Codex',edit?'Отправьте правку в тот же чат':'Отправьте запрос в Codex',
 p(`Вставьте текст и нажмите кнопку со стрелкой вверх. ${edit?'Дождитесь сообщения, что файл обновлён.':'Дождитесь сообщения, что файл <b>index.html</b> создан.'}`),
 `<div class="control">${mainButton(edit?'reload':'file',when)}${helpBtn('Что-то пошло не так')}</div>${btn('recopy:'+code,'Скопировать ещё раз','reCopy','copy')}`,
 inApp('send','Поле сообщения Codex. Справа внизу выделена стрелка отправки.','Вставить текст на Mac — ⌘ + V, на Windows — Ctrl + V.'),'sendStage')
}
function testPage(after){
 return screen('Во вкладке с упражнением',after?'Снова нажмите «Забронировать»':'Нажмите «Забронировать»',p(after?'Теперь мест шесть. Если правило работает, тренажёр подтвердит, что все поместятся.':'В своём упражнении выберите зал на четверых. Тренажёр должен объяснить, что двоим из шести не хватит мест.'),
 next(after?'finish':'ready',after?'Всем хватило мест':'Вижу объяснение','Ответ другой'),seating(after?6:4,false),'testStage')
}
function checkpoint(){
 return screen('Первая версия готова','У вас есть тренажёр',p('Его можно показать коллеге. Для этого откройте <b>index.html</b> из папки «Урок».','Хотите проверить, учитывает ли тренажёр условия задачи? Оставим шесть участников, но добавим два места.'),
 `<div class="control">${mainButton('edit','Изменить условие')}${little('finish','На этом закончу')}</div>`,illustration('spark'),'checkpoint')
}
function finish(){
 const both=st.agreed;
 return screen('Практика завершена',both?'Ответ зависит от условия':'Первый файл готов',
 p(both?'Вы дважды нажали «Забронировать». Сначала двоим не хватило мест. После правки поместились все шестеро.':'Вы создали упражнение, в котором ученик видит последствие своего решения.',
 'Чтобы повторить это на своей задаче, выберите одно решение и один факт, от которого оно зависит.'),
 `<div class="control">${mainButton('who','Взять свою задачу')}${little('materials','Материалы воркшопа')}</div>`,
 both?aside(`<div class="pairs"><div><b>4 места</b>Зал мал</div><div><b>6 мест</b>Зал подходит</div></div><figcaption class="seatCaption">В обоих случаях 6 участников</figcaption>`,'comparison'):illustration('wave'),'finishStage')
}

const ownQuestions={
 who:['Кому нужна практика?','Опишите одной фразой, что человек решает на работе. Используйте вымышленные данные.','Куратор решает, продлить ли студенту доступ к курсу.','Кто и что решает?','rule'],
 rule:['По какому правилу он решает?','Напишите, что должен проверить ученик и как ему поступить.','В нашей школе доступ можно бесплатно продлить один раз. Студент просит впервые, поэтому куратор продлевает доступ.','Условие и верное действие','other'],
 other:['Когда нужно поступить иначе?','Измените один факт. Объясните, как он повлияет на решение ученика.','Студент уже использовал продление. Теперь куратор передаёт запрос руководителю.','Что изменилось и что делать?','own-prompt']
};
function transferPage(key){
 let [name,desc,example,label,go]=ownQuestions[key];
 return screen('Своя задача',name,p(desc),
 `<form id="personal" data-next="${go}"><label for="mine">${label}</label><textarea rows="3" maxlength="700" id="mine" name="${key}" required placeholder="Напишите своими словами">${safe(st.fields[key])}</textarea><p class="note" role="status" id="warn"></p><button class="btn solid">${key==='other'?'Собрать запрос':'Дальше'}${ico()}</button></form>`,
 aside(`<span class="over">Пример из онлайн-школы</span>${p(example)}`,'ownSample'),'personalPage')
}
function ownResult(){
 const first=Object.keys(ownQuestions).find(k=>!st.fields[k]?.trim());
 if(first)return screen('Своя задача','Закончите описание',p('Чтобы собрать запрос, нужны решение ученика, правило и пример с другим ответом.'),mainButton(first,'Продолжить'),illustration('fold'));
 return screen('Своя задача','Ваш запрос готов',p('Откройте в Codex новую пустую папку для этого упражнения. Так оба тренажёра останутся у вас.'),
 `<div class="control">${btn('sendcopy:own-prompt','Скопировать запрос','btn solid','copy')}${little('who','Изменить ответы')}</div>`,promptCard(ownText()),'requestStage ownResult')
}
function current(k){
 switch(k){
 case 'home':return home();
 case 'sample':return sample();
 case 'demo':return sample(true);
 case 'folder':return screen('На компьютере','Создайте папку «Урок»',p('На рабочем столе создайте пустую папку. Назовите её «Урок». Сюда Codex сохранит ваш тренажёр.'),next('app','Папка есть','Как создать папку?'),folderIcon());
 case 'app':return screen('В приложении','Откройте чат в Codex',p('В ChatGPT выберите <b>Codex</b> в боковом меню или в списке режимов. Нажмите «Новый чат» или New chat.'),next('select','Чат открыт','Не вижу Codex'),inApp('menu','В списке под ChatGPT выделен режим Codex.','Вариант со списком режимов.'),'appStage');
 case 'select':return screen('В Codex','Выберите папку «Урок»',p('В чате нажмите значок папки. Выберите «На этом компьютере» и укажите папку «Урок» на рабочем столе.'),next('request','Вижу «Урок»','Не вижу свою папку'),inApp('picker','Над строкой ввода выделен выбор папки.','На снимке выбрана папка work. У вас здесь появится «Урок».'),'selectStage');
 case 'request':return copyTask('Скопируйте задание','На следующем шаге вставьте этот текст в Codex.','request','Что здесь важно?');
 case 'send':return sending(false);
 case 'file':return screen('На компьютере','Откройте index.html',p('В папке «Урок» дважды щёлкните по файлу <b>index.html</b>. Упражнение откроется в браузере.','Оставьте гайд открытым. Когда увидите упражнение, вернитесь сюда.'),next('check','Упражнение открылось','Не вижу файл или вижу код'),folderIcon(true));
 case 'check':return testPage(false);
 case 'ready':return checkpoint();
 case 'edit':return copyTask('Скопируйте правку','Изменим одну деталь. Если мест станет шесть, что должно произойти при том же выборе?','edit','Зачем менять число?');
 case 'send-edit':return sending(true);
 case 'reload':return screen('В браузере','Обновите вкладку с упражнением',p('Откройте вкладку с <b>index.html</b> и обновите её. На Mac нажмите ⌘ + R, на Windows — Ctrl + R.','В зале теперь должно быть шесть мест.'),next('second','Вижу 6 мест','Всё ещё 4 места'),aside(`<div class="updateArt"><span>4</span>${ico()}<strong>6</strong></div><figcaption class="seatCaption">Мест в зале</figcaption>`,'updateDemo'));
 case 'second':return testPage(true);
 case 'finish':return finish();
 case 'who':case 'rule':case 'other':return transferPage(k);
 case 'own-prompt':return ownResult();
 case 'own-run':return screen('В Codex','Отправьте свой запрос',p('Вставьте текст в чат новой папки и нажмите стрелку вверх.','Дождитесь сообщения, что index.html готов.'),`<div class="control">${mainButton('own-check','Файл создан')}${helpBtn('Что-то пошло не так')}</div>${btn('recopy:own-prompt','Скопировать ещё раз','reCopy','copy')}`,inApp('send','Стрелка отправки справа внизу.','Вставить текст на Mac — ⌘ + V, на Windows — Ctrl + V.'),'sendStage');
 case 'own-check':return screen('Свой пример','Проверьте оба случая',p('Откройте новый index.html в браузере. Попробуйте выбрать одно и то же действие в двух ситуациях.','Объяснение меняется вместе с условием? Тогда упражнение можно показать коллеге.'),`<div class="control">${mainButton('materials','Что дальше')}${little('who','Вернуться к задаче')}</div>`,illustration('wave'));

 case 'materials':return library();
 }
}
const prior={sample:'home',folder:'sample',app:'folder',select:'app',request:'select',send:'request',file:'send',check:'file',ready:'check',edit:'ready','send-edit':'edit',reload:'send-edit',second:'reload',finish:'ready',who:'finish',rule:'who',other:'rule','own-prompt':'other','own-run':'own-prompt','own-check':'own-run'};
function progressBar(k){
 let [ls,t]=mainRoutes.includes(k)?[mainRoutes,'Первая версия']:revision.includes(k)?[revision,'Вторая проверка']:transfer.includes(k)?[transfer,'Свой пример']:[[],''];
 const i=ls.indexOf(k);
 if(i<0)return '';
 return `<button type="button" class="howfar" data-action="map" aria-label="Все шаги. ${t} — ${i+1} из ${ls.length}"><span>${t}</span><div class="tickline" aria-hidden="true">${ls.map((x,j)=>`<i class="${j<=i?'marked':''}"></i>`).join('')}</div><span>${i+1} из ${ls.length}</span>${ico('menu')}</button>`
}
function track(k){
 const prev=k==='demo'?last():k==='finish'&&st.agreed?'second':prior[k];
 return `<div class="track">${a('#'+(prev||'home'),ico('back')+'Назад','goBack')}${progressBar(k)}</div>`
}
function foot(k){
 let part1=canSave?'Ваш шаг сохранён в этом браузере.':'Прогресс сохранится только до закрытия вкладки.';
 if(k==='home')part1=firstOnly;
 if(k==='sample'||k==='demo')part1='Пример в гайде. Настоящая бронь не создаётся.';
 return `<div class="quietFoot"><span>${part1}</span>${k==='finish'||k==='own-check'?link(feedback,'Оставить отзыв','linkbtn'):k==='home'||k==='sample'?link(full,'Полный практикум','linkbtn'):little('materials','Все материалы')}</div>`;
}
const names={sample:'Пройти упражнение',folder:'Создать папку',app:'Открыть чат в Codex',select:'Выбрать папку',request:'Скопировать задание',send:'Отправить запрос',file:'Открыть файл',check:'Проверить ошибку',ready:'Итог первой сборки',edit:'Скопировать правку','send-edit':'Отправить правку',reload:'Обновить упражнение',second:'Проверить новое условие',finish:'Итог практики',who:'Действие ученика',rule:'Правило',other:'Новая ситуация','own-prompt':'Запрос на своём примере','own-run':'Отправить свой запрос','own-check':'Проверить оба случая'};
function mapMarkup(){
 const group=(title,keys)=>`<section class="section"><h4>${title}</h4>${keys.map(k=>a('#'+k,`<span>${names[k]}</span>${k===part()?'<span class="here">Вы здесь</span>':ico('arr')}`,'rowlink')).join('')}</section>`
 return group('Первый тренажёр',['sample',...mainRoutes,'ready'])+group('Ещё одна проверка',[...revision,'finish'])+group('Свой пример',transfer)+link('#materials','К материалам','btn')
}
const shortCopy=(key,title)=>btn('recopy:'+key,title,'btn','copy');
const setupLinks=()=>actions(fileBtn('before','Скачать гайд по установке'),link('https://learn.chatgpt.com/docs/app','Справка OpenAI','linkbtn'));
function helpHere(k){
 switch(k){
 case 'home': case 'app':return ['Где найти Codex',p('Откройте приложение на компьютере и войдите в аккаунт. Если видите обычный чат, найдите Codex в боковом меню или нажмите на название режима вверху.','В гайде по установке на страницах 3 и 4 есть снимки экрана. В вашей версии названия могут отличаться.')+setupLinks()+actions(time('33:07','В записи с'))+info('Не получается войти',p('Пока можно пройти пример прямо в гайде. К сборке вы вернётесь, когда заработает вход.')+actions(little('demo','Открыть пример')))];
 case 'folder':return ['Как создать папку',p('<b>На Windows.</b> Нажмите правой кнопкой мыши на пустом месте рабочего стола. Выберите «Создать» → «Папку».','<b>На Mac.</b> Нажмите на рабочий стол, затем нажмите Shift + ⌘ + N.','Назовите папку «Урок» и нажмите Enter. Оставьте её пустой.')];
 case 'select':return ['Как выбрать папку на компьютере',p('Нажмите «Новый чат» или New chat. Найдите значок папки или название текущего проекта рядом с полем сообщения.','Если видите облако или Default environment, откройте список и поищите «На этом компьютере». Выберите «Открыть папку» и найдите «Урок» на рабочем столе.','Если такого пункта нет, проверьте, что вы в приложении на компьютере. Не открывайте для этого задания всю папку с документами.')+actions(time('33:31','Показ с'),time('34:22','Выбор компьютера с'))+setupLinks()];
 case 'request':return ['Как устроено задание',p('Сначала задайте действие ученика. Координатор выбирает зал.','Дальше укажите факт, от которого зависит решение. В зале четыре места, а на встречу придут шестеро.','Наконец, опишите, как проверить результат. Если ученик подтвердит бронь, он узнает, что двоим не хватит мест.')];
 case 'edit':return ['Что покажет вторая проверка',p('Если тренажёр всегда отвечает «Двоим не хватило мест», первая проверка всё равно пройдёт. Теперь посадите шестерых за стол с шестью местами. Увидите, сравнивает ли тренажёр числа.')];
 case 'send': case 'send-edit':case 'own-run':return ['Что произошло в Codex?',info('Запрос не вставляется',p('Закройте эту подсказку и нажмите «Скопировать ещё раз». Затем нажмите на поле для сообщений в Codex и вставьте текст. Если неудобно копировать, вернитесь на предыдущий экран и выделите запрос вручную.'))+info('В ответ пришёл только код',p('Проверьте, что открыли папку «Урок» в Codex. Если чату доступна папка, отправьте короткую просьбу.')+promptBox2('savefile','Сохрани упражнение как index.html в текущей папке. Оставь все стили и логику внутри этого файла. Укажи, где он лежит.'))+info('Программа просит разрешение',p('Проверьте название папки и действие. Здесь достаточно записи файла в «Урок». Для этого задания не нужно публиковать проект или устанавливать программы.'))+info('Закончились запросы',p('Сохраните этот гайд и продолжите позже. Пока можно пройти готовый пример.')+actions(little('demo','Пройти упражнение')))];
 case 'file':return ['Как открыть упражнение',p('Если видите файл index без окончания, попробуйте открыть его в браузере. Некоторые компьютеры скрывают .html.','Если вместо упражнения виден код, нажмите на файл правой кнопкой. Выберите «Открыть с помощью» и укажите браузер.','Файла совсем нет? Спросите в том же чате, куда он сохранился.')+actions(shortCopy('locate','Скопировать вопрос'))];
 case 'reload':return ['Проверьте, что открылось',p('Возможно, вы открыли другую копию. Снова откройте index.html из папки «Урок». Если там всё ещё четыре места, отправьте уточнение в тот же чат.')+actions(shortCopy('repair2','Скопировать уточнение'))];
 case 'check':case 'second':{
 const id=k==='check'?'repair1':'repair2';
 return ['Если ответ другой',p('Формулировка может отличаться. Важно, чтобы объяснение совпадало с числом мест. Если смысл другой или кнопка не работает, отправьте правку в тот же чат.')+promptBox2(id,texts[id]())+p('После правки обновите вкладку с упражнением и попробуйте ещё раз.')]}
 default:return ['Помощь',p('Назовите экран, на котором остановились. Опишите, что вы ожидали увидеть и что появилось. Этот вопрос можно отправить в чат воркшопа. Личные данные лучше скрыть.')+actions(link(full+'#help','Все подсказки'),fileBtn('before','Установка Codex'))]
 }
}
function promptBox2(k,text){texts[k]=()=>text;return `<div class="rescue"><p>${safe(text)}</p>${shortCopy(k,'Скопировать')}</div>`}

function openInfo(t,b){
 modal(t,b);$('#modal h3').id='modalHeading';$('#modal').scrollTop=0;typograph($('#modal'))
}
function show(k){
 if($('#modal').open)$('#modal').close();
 if(k!=='home'&&k!=='materials'&&k!=='demo'){st.last=k;if(!st.seen.includes(k))st.seen.push(k);save()}
 const m=k==='materials';
 const item=(url,icon,t,active)=>a('#'+url,ico(icon)+t,active?'active':'');
 $('header').innerHTML=`<div class="wrap"><a class="brand" href="#home" aria-label="Резиденция обучения. На главную"><img alt="Резиденция обучения" src="${assets.logo}"></a><nav class="nav" aria-label="Разделы">${item(last(),'book','Практика',!m)}${item('materials','folder','Материалы',m)}</nav></div>`;
 $('#content').innerHTML=m?current(k):`<div class="wrap lesson ${k==='home'?'cover':''}" data-page="${k}">${k==='home'?'':track(k)}${current(k)}${foot(k)}</div>`;
 document.title=($('h1')?.innerText||'Первый тренажёр').replaceAll('\n',' ')+' — Резиденция обучения';
 typograph($('#content'));window.scrollTo(0,0);
}
function move(k){if(part()===k)show(k);else location.hash=k}
const afterCopy=k=>k==='own-prompt'?'own-run':k==='edit'?'send-edit':'send';
async function toBoard(k,advance,b){
 const text=texts[k]();
 let success=false;
 try{await navigator.clipboard.writeText(text);success=true}catch{
 const el=document.createElement('textarea');el.value=text;el.setAttribute('readonly','');el.style.cssText='position:fixed;left:2px;top:2px;opacity:0';($('#modal').open?$('#modal'):document.body).appendChild(el);el.select();
 try{success=document.execCommand('copy')}catch{}el.remove()
 }
 if(success){
  if(advance&&part()===k){move(afterCopy(k));showToast('Запрос скопирован')}
  else {showToast('Скопировано');if(b&&b.isConnected){let v=b.innerHTML;b.innerHTML=ico('ok')+'Скопировано';setTimeout(()=>{if(b.isConnected)b.innerHTML=v},1500)}}
 }else{
 if($('#modal').open)$('#modal').close();
 openInfo('Скопируйте текст вручную',p('Выделите текст и нажмите ⌘ C на Mac или Ctrl C на Windows.')+'<textarea readonly>'+safe(text)+'</textarea>'+actions(advance?mainButton(afterCopy(k),'Текст скопирован'):btn('close','Закрыть','btn solid')));
 $('#modal textarea').select()
 }
}
document.addEventListener('click',e=>{
 let target=e.target.closest('[data-action]'), anchor=e.target.closest('a'), k=part();
 if(anchor){
 const hash=anchor.getAttribute('href');
 if(hash==='#materials'&&k!=='materials'){filter='Все';needle=''}
 if(k==='second'&&hash==='#finish'){st.agreed=true;save()}
 if(k==='ready'&&hash==='#finish'){st.agreed=false;save()}
 if((hash==='#sample'||hash==='#demo')&&k!==hash.slice(1)){st.choice='';save()}
 if(hash.startsWith('#')&&hash!=='#content'&&hash.slice(1)===k){if($('#modal').open)$('#modal').close();window.scrollTo(0,0)}
 }
 if(!target)return;
 const [action,id]=target.dataset.action.split(':');
 switch(action){
 case 'close':$('#modal').close();break;
 case 'help':openInfo(...helpHere(k));break;
 case 'map':openInfo('Все шаги',mapMarkup());break;
 case 'file':{
  const [name,type,url]=files[id];
  if(id==='cash')saveBlob(unpack(id),name,type);
  else{const node=document.createElement('a');node.href=url;node.download=name;document.body.appendChild(node);node.click();node.remove()}
  break
 }
 case 'copy':copy(prompts[id][1],target);break;
 case 'sample':st.choice=id==='clear'?'':id;save();show(k);$('#content').focus({preventScroll:true});break;
 case 'sendcopy':case 'recopy':toBoard(id,action==='sendcopy',target);break;
 case 'all':case 'filter':filter=action==='all'?'Все':categories[Number(id)];if(action==='all'){$('#search').value='';needle=''}
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter?'true':'false'));$('#results').innerHTML=resources();typograph($('#results'));break;
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='mine'){st.fields[e.target.name]=e.target.value;$('#warn').textContent='';save()}
 if(e.target.id==='search'){needle=e.target.value;$('#results').innerHTML=resources();typograph($('#results'))}
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='personal')return;e.preventDefault();
 const f=$('#mine');
 if(!f.value.trim()){$('#warn').textContent='Напишите хотя бы одну фразу.';f.focus();return}
 st.fields[f.name]=f.value.trim();save();move(e.target.dataset.next);
});
window.addEventListener('hashchange',()=>{show(part());$('#content').focus({preventScroll:true})});
if('scrollRestoration'in history)history.scrollRestoration='manual';
show(part());

