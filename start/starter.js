const assets={"knot":"../assets/knot.webp?v=9d0890b248","spark":"../assets/spark.webp?v=512f467622","logo":"../assets/logo.svg?v=bf68ac0bf1","appmenu":"codex-menu.png?v=66f8d34736","appprompt":"codex-prompt.png?v=4c99938ac0","appsetup":"codex-setup.png?v=b252780493"},files={"before":["Перед воркшопом — Codex и Qwen.pdf","application/pdf","../downloads/before-workshop.pdf?v=72b0e786e2",2348355],"slides":["Вайбкодинг — слайды 12 декабря.pdf","application/pdf","../downloads/slides.pdf?v=8edb1d1056",1094769],"brief":["Бриф — кассовый тренажёр.docx","application/vnd.openxmlformats-officedocument.wordprocessingml.document","../downloads/brief.docx?v=dcba056ada",41937],"skills":["Скиллы для проекта.zip","application/zip","../downloads/skills.zip?v=bdc25b6817",123500],"memory":["PROJECT.md","text/markdown","../downloads/PROJECT.md?v=a607cf8d87",2296],"cash":["index.html","text/html","PCFkb2N0eXBlIGh0bWw+CjxodG1sIGxhbmc9InJ1Ij48aGVhZD4KPG1ldGEgY2hhcnNldD0idXRmLTgiPjxtZXRhIG5hbWU9InZpZXdwb3J0IiBjb250ZW50PSJ3aWR0aD1kZXZpY2Utd2lkdGgsIGluaXRpYWwtc2NhbGU9MSI+Cjx0aXRsZT7QlNC+INC+0L/Qu9Cw0YLRiyDCtyDQlNCy0LUg0L/QvtC60YPQv9C60Lg8L3RpdGxlPgo8c3R5bGU+Cip7Ym94LXNpemluZzpib3JkZXItYm94fWJvZHl7bWFyZ2luOjA7Y29sb3I6IzE3MTcxNztiYWNrZ3JvdW5kOiNmMmYyZWY7Zm9udDoxN3B4LzEuMzUgLWFwcGxlLXN5c3RlbSxCbGlua01hY1N5c3RlbUZvbnQsIlNlZ29lIFVJIixzYW5zLXNlcmlmfW1haW57bWF4LXdpZHRoOjY3MHB4O21hcmdpbjphdXRvO3BhZGRpbmc6Y2xhbXAoMTZweCw0dncsMzBweCl9aGVhZGVyLC5saW5lLC5hY3Rpb25ze2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47Z2FwOjEycHh9aGVhZGVye2ZvbnQtd2VpZ2h0OjYwMDtsZXR0ZXItc3BhY2luZzotLjNweH0uY291bnRlcntmb250LXNpemU6MTRweDtjb2xvcjojNTU1fWgxe2ZvbnQtc2l6ZTpjbGFtcCgyM3B4LDV2dywyOXB4KTtsaW5lLWhlaWdodDoxLjEzO2xldHRlci1zcGFjaW5nOi0uOHB4O21hcmdpbjoyMXB4IDAgOHB4fXB7bWFyZ2luOjAgMCAxNnB4fS5zaGVldHttYXJnaW46MThweCAwO2JhY2tncm91bmQ6I2ZmZjtib3JkZXItcmFkaXVzOjEycHg7cGFkZGluZzoxOHB4O2JveC1zaGFkb3c6MCA2cHggMTJweCAtMTFweCAjMzMzODtmb250LXZhcmlhbnQtbnVtZXJpYzp0YWJ1bGFyLW51bXN9LmxpbmV7bWFyZ2luOjdweCAwfS5saW5lIHNwYW46bGFzdC1jaGlsZHt3aGl0ZS1zcGFjZTpub3dyYXB9c3Ryb25nLmxpbmV7cGFkZGluZy10b3A6MTJweDtib3JkZXItdG9wOjFweCBkYXNoZWQgI2JiYjttYXJnaW46MTRweCAwIDB9LmNhcHtmb250OjEzcHggbW9ub3NwYWNlO2xldHRlci1zcGFjaW5nOjFweDttYXJnaW46MCAwIDEzcHg7Y29sb3I6IzU2NTY1Nn1idXR0b257Zm9udDppbmhlcml0O2ZvbnQtd2VpZ2h0OjYwMDtmb250LXNpemU6MTVweDtjdXJzb3I6cG9pbnRlcjtiYWNrZ3JvdW5kOndoaXRlO2NvbG9yOiMxMTE7bWluLWhlaWdodDo0NHB4O2JvcmRlcjoxcHggc29saWQgI2NjYztwYWRkaW5nOjExcHggMTVweDtib3JkZXItcmFkaXVzOjEwcHh9YnV0dG9uOmhvdmVye2JvcmRlci1jb2xvcjojMjIyfWJ1dHRvbjpmb2N1cy12aXNpYmxle291dGxpbmU6M3B4IHNvbGlkICMzMTU3ZGU7b3V0bGluZS1vZmZzZXQ6M3B4fWJ1dHRvbi5kYXJre2NvbG9yOndoaXRlO2JhY2tncm91bmQ6IzE1MTUxNTtib3JkZXItY29sb3I6IzE1MTUxNX1idXR0b24ubGlua3tmb250LXNpemU6MTRweDtmb250LXdlaWdodDo1MDA7bWluLWhlaWdodDozMnB4O3BhZGRpbmc6MDtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2JvcmRlcjpub25lO3RleHQtZGVjb3JhdGlvbjp1bmRlcmxpbmU7dGV4dC11bmRlcmxpbmUtb2Zmc2V0OjNweH0uYWN0aW9uc3thbGlnbi1pdGVtczpzdHJldGNoO2ZsZXgtd3JhcDp3cmFwO2p1c3RpZnktY29udGVudDpzdHJldGNoO2dhcDo4cHh9LmFjdGlvbnMgYnV0dG9ue2ZsZXg6MSAxIDE2NXB4fS5xdHl7ZGlzcGxheTppbmxpbmUtZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjEzcHh9LnF0eSBidXR0b257Zm9udC1zaXplOjIycHg7d2lkdGg6NDRweDtsaW5lLWhlaWdodDoxO3BhZGRpbmc6MH0ucXR5IG91dHB1dHttaW4td2lkdGg6MTZweDt0ZXh0LWFsaWduOmNlbnRlcn0ucXR5IGJ1dHRvbjpkaXNhYmxlZHtvcGFjaXR5Oi4zNX1zbWFsbHtkaXNwbGF5OmJsb2NrO2NvbG9yOiM1NzU3NTc7Zm9udC1zaXplOjE0cHg7bWFyZ2luOjEzcHggMCAwfW1haW46Zm9jdXN7b3V0bGluZTpub25lfS5ub3Rle2JvcmRlci10b3A6MXB4IHNvbGlkICNjY2M7cGFkZGluZy10b3A6MTJweDttYXJnaW46MjBweCAwfWgye2ZvbnQtc2l6ZToyMHB4O21hcmdpbjowIDAgNnB4fUBtZWRpYShtYXgtd2lkdGg6NDEwcHgpey5zaGVldHtwYWRkaW5nOjE0cHggMTJweH0ubGluZXtmb250LXNpemU6MTVweH0ucXR5e2dhcDo3cHh9LnF0eSBidXR0b257d2lkdGg6MzhweDttaW4taGVpZ2h0OjQwcHh9fQo8L3N0eWxlPjwvaGVhZD4KPGJvZHk+PG1haW4gaWQ9InNob3AiIHRhYmluZGV4PSItMSIgYXJpYS1saXZlPSJwb2xpdGUiPjwvbWFpbj4KPHNjcmlwdD4KY29uc3QgYm94PWRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ21haW4nKTsKY29uc3QgY2FzZXM9Wwoge3RpdGxlOifQm9C40YjQvdC40Lkg0LrQvtGE0LU/JyxzYXk6J9Cf0L7QutGD0L/QsNGC0LXQu9GMINC30LDQvNC10YLQuNC7INCyINGH0LXQutC1INC00LLQtSDQv9Cw0YfQutC4INC60L7RhNC1LiDCq9Ca0LDQttC10YLRgdGPLCDQstGLINC/0YDQvtCx0LjQu9C4INC70LjRiNC90Y7RjsK7LicsbmFtZTon0JrQvtGE0LUnLHByaWNlOjI0OSxjb3VudDoyLHJlYWw6MSxzZWVuOifQndCwINC70LXQvdGC0LUg0L7QtNC90LAg0L/QsNGH0LrQsCDQutC+0YTQtS4g0J/QvtC60YPQv9Cw0YLQtdC70Ywg0L/QvtC00YLQstC10YDQttC00LDQtdGCLCDRh9GC0L4g0LHQtdGA0ZHRgiDRgtC+0LvRjNC60L4g0LXRkS4nLHdoeTon0KHQutCw0L3QtdGAINC00LLQsNC20LTRiyDRgdGH0LjRgtCw0Lsg0L7QtNC90YMg0L/QsNGH0LrRgy4g0KPQsdC10YDQuNGC0LUg0YLQvtC70YzQutC+INC70LjRiNC90Y7RjiDQtdC00LjQvdC40YbRgy4nfSwKIHt0aXRsZTon0J/QvtC60YPQv9Cw0YLQtdC70Ywg0YLQvtGA0L7Qv9C40YLRgdGPJyxzYXk6J8Kr0KMg0LzQtdC90Y8g0LLRgdC10LPQviDQvtC00L3QsCDQv9Cw0YDQsCDQudC+0LPRg9GA0YLQvtCyLiDQryDRg9C20LUg0LzQvtCz0YMg0L/Qu9Cw0YLQuNGC0Yw/wrsg0JIg0YfQtdC60LUg0LTQstCwINC50L7Qs9GD0YDRgtCwLicsbmFtZTon0JnQvtCz0YPRgNGCJyxwcmljZTo1OSxjb3VudDoyLHJlYWw6MixleHRyYTp0cnVlLHNlZW46J9Cd0LAg0LvQtdC90YLQtSDQtNCy0LAg0LnQvtCz0YPRgNGC0LAg0Lgg0L/QsNC60LXRgiDQvNC+0LvQvtC60LAg0LfQsCA4OSDigr0uINCf0L7QutGD0L/QsNGC0LXQu9GMINC30LDQsdC40YDQsNC10YIg0LLRgdGRLicsd2h5OifQlNCy0LAg0L7QtNC40L3QsNC60L7QstGL0YUg0YLQvtCy0LDRgNCwINC30LTQtdGB0Ywg0L3Rg9C20L3Riy4g0JIg0YfQtdC60LUg0L3QtSDRhdCy0LDRgtCw0LXRgiDQvNC+0LvQvtC60LAuINCU0L7QsdCw0LLRjNGC0LUg0LXQs9C+INC+0LTQuNC9INGA0LDQty4nfQpdOwpsZXQgaT0wLHE9MixtPTAsc2Vlbj1mYWxzZSxyZXN1bHQ9bnVsbCxmaXJzdD1bXSxhdHRlbXB0PTEsZmluYWw9ZmFsc2U7CmZ1bmN0aW9uIHJlc2V0KG4pe2k9bjtxPWNhc2VzW25dLmNvdW50O209MDtzZWVuPWZhbHNlO3Jlc3VsdD1udWxsO2F0dGVtcHQ9KGZpcnN0W2ldP2F0dGVtcHQrMToxKTtkcmF3KCl9CmZ1bmN0aW9uIGJ0bihhY3Rpb24sbGFiZWwsY2xzPScnLG9mZj1mYWxzZSl7cmV0dXJuICc8YnV0dG9uIGNsYXNzPSInK2NscysnIiBkYXRhLWE9IicrYWN0aW9uKyciICcrKG9mZj8nZGlzYWJsZWQnOicnKSsnPicrbGFiZWwrJzwvYnV0dG9uPid9CmZ1bmN0aW9uIHF1YW50aXR5KGEsbnVtLG5hbWUpe3JldHVybiAnPHNwYW4gY2xhc3M9InF0eSI+PGJ1dHRvbiBkYXRhLWE9IicrYSsnLSIgYXJpYS1sYWJlbD0i0KPQsdGA0LDRgtGMINC10LTQuNC90LjRhtGDINGC0L7QstCw0YDQsCDCqycrbmFtZSsnwrsiICcrKG51bT09PTA/J2Rpc2FibGVkJzonJykrJz7iiJI8L2J1dHRvbj48b3V0cHV0PicrbnVtKyc8L291dHB1dD48YnV0dG9uIGFyaWEtbGFiZWw9ItCU0L7QsdCw0LLQuNGC0Ywg0LXQtNC40L3QuNGG0YMg0YLQvtCy0LDRgNCwIMKrJytuYW1lKyfCuyIgZGF0YS1hPSInK2ErJysiICcrKG51bT09PTQ/J2Rpc2FibGVkJzonJykrJz4rPC9idXR0b24+PC9zcGFuPid9CmZ1bmN0aW9uIHJlcG9ydCgpe3JldHVybiBmaXJzdC5tYXAoKHgsaik9Pic8cD48Yj7Qn9C+0LrRg9C/0LrQsCAnKyhqKzEpKyc8L2I+PGJyPicreCsnPC9wPicpLmpvaW4oJycpfQpmdW5jdGlvbiBkcmF3KGZvY3VzKXsKY29uc3QgYz1jYXNlc1tpXSxzdW09cSpjLnByaWNlKzg5Km0sZ29vZD1jLnJlYWwqYy5wcmljZSs4OSooYy5leHRyYT8xOjApLGQ9c3VtLWdvb2Q7CmNvbnN0IGl0ZW09KG5hbWUscHJpY2UsY291bnQsa2V5KT0+JzxkaXYgY2xhc3M9ImxpbmUiPjxzcGFuPicrbmFtZSsnPGJyPicrcHJpY2UrJyDigr0gw5cgJytjb3VudCsnPC9zcGFuPicrKHNlZW4mJiFyZXN1bHQ/cXVhbnRpdHkoa2V5LGNvdW50LG5hbWUpOicnKSsnPHNwYW4+JytwcmljZSpjb3VudCsnIOKCvTwvc3Bhbj48L2Rpdj4nOwpsZXQgb3V0PSc8aGVhZGVyPjxzcGFuPtCj0YfQtdCx0L3QsNGPINC60LDRgdGB0LA8L3NwYW4+JytidG4oJ3N0YXJ0Jywn0J3QsNGH0LDRgtGMINC30LDQvdC+0LLQvicsJ2xpbmsnKSsnPC9oZWFkZXI+JzsKaWYoZmluYWwpb3V0Kz0nPGgxPtCf0LXRgNCy0YvQtSDQv9C+0L/Ri9GC0LrQuDwvaDE+PGRpdiBjbGFzcz0ic2hlZXQiPicrcmVwb3J0KCkrJzwvZGl2PjxwPtCh0LLQtdGA0LjRgtGMINGC0L7QstCw0YDRiyDQvNC+0LbQvdC+INC4INC90LAg0YDQsNCx0L7Rh9C10Lwg0LzQtdGB0YLQtS4g0K3RgtC+INGH0LDRgdGC0Ywg0YDQtdGI0LXQvdC40Y8uINCf0L7QstGC0L7RgCDQv9C+0YHQu9C1INGA0LDQt9Cx0L7RgNCwINC/0L7QutCw0LfRi9Cy0LDQtdGCLCDRg9C00LDQu9C+0YHRjCDQu9C4INC40YHQv9GA0LDQstC40YLRjCDQvtGI0LjQsdC60YMuPC9wPicrYnRuKCdzdGFydCcsJ9Cf0YDQvtC50YLQuCDQtdGJ0ZEg0YDQsNC3JywnZGFyaycpOwplbHNlewpvdXQrPSc8aDE+JytjLnRpdGxlKyc8L2gxPjxwPicrYy5zYXkrJzwvcD4nOwppZihzZWVuKW91dCs9JzxwPjxiPtCf0L7RgdC70LUg0YHQstC10YDQutC4LjwvYj4gJytjLnNlZW4rJzwvcD4nOwpvdXQrPSc8ZGl2IGNsYXNzPSJzaGVldCI+PGRpdiBjbGFzcz0iY2FwIj7Qp9CV0JogMCcrKGkrMSkrJyAvIDAyPC9kaXY+JytpdGVtKGMubmFtZSxjLnByaWNlLHEsJ3EnKSsoYy5leHRyYSYmc2Vlbj9pdGVtKCfQnNC+0LvQvtC60L4nLDg5LG0sJ20nKTonJykrJzxzdHJvbmcgY2xhc3M9ImxpbmUiPjxzcGFuPtCaINC+0L/Qu9Cw0YLQtTwvc3Bhbj48c3Bhbj4nK3N1bSsnIOKCvTwvc3Bhbj48L3N0cm9uZz48L2Rpdj4nOwppZihyZXN1bHQpewogb3V0Kz0nPHNlY3Rpb24gY2xhc3M9Im5vdGUiPjxoMj4nKyhyZXN1bHQ9PT0xPyfQp9C10Log0YHQvtCy0L/QsNC7INGBINC/0L7QutGD0L/QutC+0LknOihkPjA/J9Cf0LXRgNC10L/Qu9Cw0YLQsCDRgdC+0YHRgtCw0LLQuNGCICcrZCsnIOKCvSc6ZDwwPyfQkiDRh9C10LrQtSDQvdC1INGF0LLQsNGC0LDQtdGCICcrKC1kKSsnIOKCvSc6J9Ch0YPQvNC80LAg0YHQvtCy0L/QsNC70LAsINC90L4g0YLQvtCy0LDRgNGLINC90LUg0YHQstC10YDQtdC90YsnKSkrJzwvaDI+PHA+Jysoc2Vlbj8nJzpjLnNlZW4rJyAnKSsocmVzdWx0PT09MT8oaT8n0JLRiyDRgdC+0YXRgNCw0L3QuNC70Lgg0L7QsdCwINC50L7Qs9GD0YDRgtCwINC4INC00L7QsdCw0LLQuNC70Lgg0LzQvtC70L7QutC+Lic6J9Cf0L7QutGD0L/QsNGC0LXQu9GMINC30LDQv9C70LDRgtC40YIg0YDQvtCy0L3QviDQt9CwINC+0LTQvdGDINC/0LDRh9C60YMuJyk6Yy53aHkrJyDQn9GA0LDQstC40LvRjNC90LDRjyDRgdGD0LzQvNCwIOKAlCAnK2dvb2QrJyDigr0uJykrJzwvcD48L3NlY3Rpb24+JzsKIG91dCs9JzxkaXYgY2xhc3M9ImFjdGlvbnMiPicrKHJlc3VsdD09PTE/Jyc6YnRuKCdhZ2FpbicsJ9CY0YHQv9GA0LDQstC40YLRjCDRh9C10LonKSkrYnRuKCduZXh0JyxpPyfQn9C+0YHQvNC+0YLRgNC10YLRjCDRgNC10LfRg9C70YzRgtCw0YInOifQn9C10YDQtdC50YLQuCDQutC+INCy0YLQvtGA0L7QuSDQv9C+0LrRg9C/0LrQtScsJ2RhcmsnKSsnPC9kaXY+JzsKfWVsc2Ugb3V0Kz0nPGRpdiBjbGFzcz0iYWN0aW9ucyI+JysoIXNlZW4/YnRuKCdzZWUnLCfQodCy0LXRgNC40YLRjCDRgtC+0LLQsNGA0YsnLCdkYXJrJyk6JycpK2J0bigncGF5Jywn0J/QtdGA0LXQudGC0Lgg0Log0L7Qv9C70LDRgtC1JyxzZWVuPydkYXJrJzonJykrJzwvZGl2PjxzbWFsbD4nKyhzZWVuPyfQmNC30LzQtdC90LjRgtC1INC60L7Qu9C40YfQtdGB0YLQstC+INC60L3QvtC/0LrQsNC80LggwqviiJLCuyDQuCDCqyvCuywg0LXRgdC70Lgg0Y3RgtC+INC90YPQttC90L4uJzon0KDQtdGI0LjRgtC1LCDQs9C+0YLQvtCyINC70Lgg0YfQtdC6INC6INC+0L/Qu9Cw0YLQtS4g0JTQtdC90YzQs9C4INC90LUg0YHQv9C40YjRg9GC0YHRjy4nKSsnPC9zbWFsbD4nOwppZihmaXJzdFtpXSlvdXQrPSc8c21hbGw+0J/QtdGA0LLQsNGPINC/0L7Qv9GL0YLQutCwLiAnK2ZpcnN0W2ldKyc8L3NtYWxsPic7Cn0KYm94LmlubmVySFRNTD1vdXQ7CmlmKGZvY3VzKXtjb25zdCBlbD1ib3gucXVlcnlTZWxlY3RvcignW2RhdGEtYT0iJytmb2N1cysnIl0nKTtpZihlbCYmIWVsLmRpc2FibGVkKWVsLmZvY3VzKHtwcmV2ZW50U2Nyb2xsOnRydWV9KX0KaWYod2luZG93LnBhcmVudCE9PXdpbmRvdyl3aW5kb3cucGFyZW50LnBvc3RNZXNzYWdlKHtjYXNoSGVpZ2h0OmJveC5vZmZzZXRIZWlnaHQscGFzc2VkOmZpbmFsfSwnKicpOwp9CmJveC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsZT0+ewogY29uc3QgYT1lLnRhcmdldC5kYXRhc2V0LmE7aWYoIWEpcmV0dXJuOwogaWYoYT09PSdzdGFydCcpe2ZpcnN0PVtdO2ZpbmFsPWZhbHNlO3Jlc2V0KDApO3JldHVybn0KIGlmKGE9PT0nc2VlJylzZWVuPXRydWU7CiBpZihhPT09J2FnYWluJyl7cmVzZXQoaSk7cmV0dXJufQogaWYoYT09PSduZXh0Jyl7aWYoaT09PTApe3Jlc2V0KDEpO3JldHVybn1maW5hbD10cnVlfQogaWYoYT09PSdwYXknKXtjb25zdCBjPWNhc2VzW2ldO3Jlc3VsdD0oc2VlbiYmcT09PWMucmVhbCYmbT09PShjLmV4dHJhPzE6MCkpPzE6MjsKIGlmKCFmaXJzdFtpXSlmaXJzdFtpXT0oc2Vlbj8n0J/QvtGB0LvQtSDRgdCy0LXRgNC60LgnOifQkdC10Lcg0YHQstC10YDQutC4JykrJywgJysocSpjLnByaWNlKzg5Km0pKycg4oK9LiAnKyhyZXN1bHQ9PT0xPyfQp9C10Log0LLQtdGA0L3Ri9C5Lic6J9CV0YHRgtGMINC+0YjQuNCx0LrQsC4nKX0KIGlmKGFbMF09PT0ncScpcSs9YVsxXT09PScrJz8xOi0xOwogaWYoYVswXT09PSdtJyltKz1hWzFdPT09JysnPzE6LTE7CiBkcmF3KGEpOwp9KTsKZHJhdygpO2lmKHdpbmRvdy5wYXJlbnQhPT13aW5kb3cpbmV3IFJlc2l6ZU9ic2VydmVyKCgpPT53aW5kb3cucGFyZW50LnBvc3RNZXNzYWdlKHtjYXNoSGVpZ2h0OmJveC5vZmZzZXRIZWlnaHR9LCcqJykpLm9ic2VydmUoYm94KTsKPC9zY3JpcHQ+PC9ib2R5PjwvaHRtbD4K",7389],"better":["better-text.zip","application/zip","../downloads/better-text.zip?v=129ed8025f",14642],"draft":["draft.html","text/html","example/draft.html?v=810d4397d0",7951],"finished":["index.html","text/html","example/index.html?v=0bb3a16dfd",267138],"starter":["Первый тренажёр в Codex — гайд для новичков.html","text/html","../downloads/starter.html?v=cbeecf6b7c",7898774]},licenses="﻿Copyright (c) 2010, ParaType Ltd. (http://www.paratype.com/public),\nwith Reserved Font Names \"PT Sans\" and \"ParaType\".\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1 \nThis license is copied below, and is also available with a FAQ at: \nhttp://scripts.sil.org/OFL\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n\nCopyright 2024 The Montserrat.Git Project Authors (https://github.com/JulietaUla/Montserrat.git)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttps://openfontlicense.org\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.";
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
 ['!starter','Скачать гайд для новичков','HTML. Внутри обе версии тренажёра, скилл и материалы. Прогресс с сайта в файл не переносится.'],
 ['!slides','Презентация с воркшопа','PDF · 23 слайда. Сценарий «Нордмарта», схема задания агенту и критерии проверки.'],
 ['!before','Перед воркшопом','PDF · как установить Codex или Qwen и проверить первую кнопку.'],
 ['!brief','Бриф кассового тренажёра','DOCX · две роли, ситуации, план пилота и два теста.'],
 ['!skills','Три скилла из полного практикума','ZIP · learning-method-stack, better-text и fluid-functionalism.'],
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
const heads=(img,tag,title,sub)=>`<div class="pagehead"><div><div class="meta">${tag}</div><h1>${title}</h1><p class="lead">${sub}</p></div>${shelf()}</div>`;
const rowlink=(href,title,desc,kind='')=>{let b=`<span>${kind?'<span class="label">'+safe(kind)+'</span>':''}<b>${title}</b>${desc?'<span class="desc">'+desc+'</span>':''}</span>`;return href.startsWith('!')?btn('file:'+href.slice(1),b,'rowlink','download'):link(href,b,'rowlink')};

function feedbackBox(){return feedback?`<div class="darkstrip workshopSurvey"><div><h4>Как прошёл воркшоп?</h4><p>Что вы попробовали и где остановились? Можно ответить, даже если вы только смотрели запись. Анкета займёт около трёх минут.</p></div>${link(feedback,'Оставить отзыв','btn light')}</div>`:card('Как оставить отзыв',p('Вспомните один шаг, который попробовали. Что удалось? Где пришлось искать другой способ? Поделитесь наблюдением в чате воркшопа.'))}

const categories=['Все','После практики','Словарь','Запись','Приёмы','Запросы',...Object.keys(links)];
function resources(){
 let ok=t=>t.toLocaleLowerCase('ru').replaceAll('ё','е').includes(needle.trim().toLocaleLowerCase('ru').replaceAll('ё','е'));
 let out=lexicon.list(ok)+moreResources(ok)+lessonPrompts(ok);
 for(let cat of categories.slice(3)){
 if(filter!=='Все'&&filter!==cat)continue;
 let rows=[];
 if(cat==='Запись')rows=topics.filter(row=>ok(cat+' '+row.join(' '))).map(([t,name])=>a(videoUrl(t),`<span class="loc">${t}</span><span>${name}</span>${ico('play')}`,'jump'));
 else if(cat==='Приёмы')rows=advices.filter(r=>ok(cat+' '+r.join(' '))).map(([t,name,txt])=>info(name,p(txt)+actions(time(t))));
 else if(cat==='Запросы')rows=Object.keys(prompts).filter(k=>ok(cat+' '+prompts[k].join(' '))).map(k=>info(safe(prompts[k][0]),promptBox(k)));
 else rows=links[cat].filter(r=>ok(cat+' '+r.join(' '))).map(r=>rowlink(...r));
 if(rows.length){
 const many=['Запись','Запросы','Приёмы'].includes(cat),inline=['Запросы','Приёмы'].includes(cat)?'':'list';
 const name=cat==='Запись'?'Запись по минутам':cat==='Приёмы'?'Приёмы Даниила':cat==='Запросы'?'Запросы с воркшопа про кассу':cat;
 const sectionBody=`<div class="${inline}">${rows.join('')}</div>`;
 out+=`<section class="resource">${many&&filter==='Все'&&!needle?info(name+' ('+rows.length+')',sectionBody):'<h3>'+name+'</h3>'+sectionBody}</section>`
 }
 }
 return out||`<div class="call"><b>Ничего не нашлось</b>Попробуйте другое название или снимите фильтр.${actions(btn('all','Показать всё','btn light'))}</div>`
}
function library(){return `<div class="wrap library"><div class="libback">${backToLesson()}</div>${heads('fold','Библиотека','Материалы воркшопа','Здесь собраны файлы, запись и приёмы с воркшопа. Незнакомое слово можно найти через поиск или в разделе «Словарь».')}<div class="search">${ico('search')}<input type="search" aria-label="Поиск по материалам" id="search" value="${safe(needle)}" placeholder="Например, Agentation, скиллы или опрос"></div><div class="filters">${categories.map((s,i)=>`<button aria-pressed="${s===filter}" data-action="filter:${i}">${s}</button>`).join('')}</div><div class="darkstrip"><div><h4>Запись воркшопа</h4><p>2 ч 39 мин 54 с. Если плеер открыл начало, перемотайте к указанной минуте.</p></div>${link(video,'Смотреть','btn light')}</div><div id="results">${resources()}</div>${feedbackBox()}<div class="backlink">${backToLesson()}</div></div>`}

function typograph(root){
 const it=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t;
 while(t=it.nextNode()){if(t.parentElement.closest('pre,code,textarea,.output,input,button,.noTypo,.meta,.loc,.tag,.time'))continue;
 t.nodeValue=t.nodeValue.replace(/(^|[\s«(])((?:в|во|к|ко|и|а|с|со|у|за|о|об|от|до|из|на|под|для|по|не|но|без|или|при|из-за)) (?=[^\s])/giu,'$1$2\u00a0').replace(/ (\u20bd|мск)(?=[\s,.?!]|$)/g,'\u00a0$1')}
}

const bootstrap='https://getbootstrap.com/docs/5.3/components/progress/#how-it-works';
const appUrl='https://learn.chatgpt.com/docs/app';
const stages=[
 ['Задача',{why:'Зачем другой кейс',school:'Что попросила школа',case:'Как проходит диалог'}],
 ['Подготовка',{install:'Установить приложение',login:'Войти в аккаунт',folder:'Создать папку',app:'Открыть Codex',select:'Выбрать папку'}],
 ['Бриф',{brief:'Составить бриф','give-brief':'Отправить запрос',review:'Найти правило',trap:'Оценить ответ',fix:'Уточнить правило','give-fix':'Отправить правку',accept:'Сверить результат'}],
 ['Better Text',{skill:'Скачать скилл',move:'Перенести архив',unzip:'Подключить скилл','give-unzip':'Проверить установку',fresh:'Открыть новый чат',edit:'Применить скилл','give-edit':'Получить две редакции',words:'Сравнить тексты'}],
 ['Черновик',{build:'Собрать тренажёр','give-build':'Получить файл',file:'Открыть draft.html'}],
 ['Оформление',{component:'Выбрать индикатор',design:'Добавить компонент','give-design':'Получить index.html',compare:'Сравнить версии'}],
 ['Проверка',{thanks:'Вежливый ответ',handoff:'Передача в другой отдел',result:'Урок открыт'}],
 ['GitHub',{repo:'Зачем нужен GitHub',signup:'Зарегистрироваться',auth:'Подготовить GitHub CLI','give-auth':'Проверить вход',token:'Ввести одноразовый код',allow:'Разрешить доступ'}],
 ['Публикация',{publish:'Поручить публикацию Codex','give-publish':'Получить две ссылки',visit:'Найти ссылку на сайт',private:'Пройти без входа'}],
 ['Финиш',{finish:'Поделиться тренажёром'}]
];
const sets=stages.map(([title,group])=>[title,Object.keys(group)]);
const slugNames=stages.flatMap(([,group])=>Object.values(group));
const transfer=['who','rule','other','own-prompt','own-run','own-check'];
const trail=sets.flatMap(s=>s[1]);
const pathNames=['home',...trail,...transfer,'materials'];
const aliases={glossary:'materials',six:'thanks',eight:'handoff',eleven:'result',upload:'repo',commit:'repo',pages:'repo',root:'repo'};
const part=()=>{const name=location.hash.slice(1);return pathNames.includes(name)?name:Object.hasOwn(aliases,name)?aliases[name]:'home'};
const last=()=>pathNames.includes(st.last)&&st.last!=='materials'?st.last:'home';
const afterCopy=k=>k==='own-prompt'?'own-run':'give-'+k;

const full='https://imevstratov-pixel.github.io/vibecoding-practicum/';
const key='residency-codex-dialog-2026';
const init=()=>({last:'home',choice:'',fields:{},seen:[],again:''});
let st=init(),canSave=true,filter='Все',needle='',toastTimer;
try{const old=JSON.parse(localStorage.getItem(key));if(old?.fields&&Array.isArray(old.seen))Object.assign(st,old)}catch{canSave=false}
function save(){try{localStorage.setItem(key,JSON.stringify(st))}catch{canSave=false}}
const ownText=()=>`Создай автономный файл index.html с коротким упражнением для новичка. Открыв его в браузере, ученик должен принять рабочее решение.

${st.fields.who||''}

Правило для проверки
${st.fields.rule||''}

Во втором случае
${st.fields.other||''}

Дай ученику два правдоподобных действия. Не подсказывай решение до выбора. После действия покажи его последствие и объясни, какой факт повлиял на результат. Дай попробовать ещё раз.

Проверь оба случая. Если не хватает условия, сначала задай вопрос. Не придумывай правила. Один файл, без интернета и публикации.`;
function backToLesson(){return a('#'+last(),ico('back')+'Вернуться к практике','linkbtn')}
const extraLinks=[
 ['!better','Better Text для этого упражнения','ZIP с одним скиллом. Сохраните его в папку «Поддержка».'],
 ['!draft','Первая версия тренажёра','draft.html. Чёрно-белый диалог с ученицей онлайн-школы.'],
 ['!finished','Тренажёр «Почему снова „Купить“?»','index.html. Готовый пример для сравнения со своим проектом.'],
 [bootstrap,'Индикатор этапов из Bootstrap','Компонент Progress показывает, на каком этапе находится сотрудник.'],
 ['https://docs.github.com/ru/pages/getting-started-with-github-pages/creating-a-github-pages-site','Инструкция GitHub Pages','Как опубликовать сайт из репозитория.'],
 [full+'#step3','Как подключить скиллы','Инструкции для ИИ по методике, тексту и оформлению.'],
 [full+'#step6','Как оставить замечание на экране','Покажите, в каком месте и что нужно изменить.'],
 ['#repo','Как опубликовать тренажёр с помощью Codex','Войти в GitHub, дать доступ и получить ссылку.'],
 ['https://cli.github.com/','GitHub CLI','Программа, через которую Codex работает с GitHub.'],
 ['https://cli.github.com/manual/gh_auth_login','Вход в GitHub CLI','Как GitHub выдаёт программе токен и где она его хранит.'],
 ['https://github.com/settings/applications','Управление доступом','В настройках GitHub можно отозвать доступ GitHub CLI.'],
 [full+'#step8','Как обсудить результат с заказчиком','Проверьте, на что смотрит ученик перед выбором.'],
 [full+'#project-check','Чек-лист и сдача домашнего задания','Проверьте сайт и подготовьте сообщение для чата.'],
 [full,'Полный практикум с учебной кассой','Восемь шагов, от постановки задачи до публикации и разбора.']
];
function moreResources(ok){
 if(!['Все','После практики'].includes(filter))return '';
 const list=extraLinks.filter(row=>ok(row.join(' '))).map(row=>rowlink(...row));
 if(ok('Свой пример упражнение запрос проект'))list.unshift(rowlink('#who','Собрать запрос для своей задачи','Ответьте на три вопроса. Из ответов получится задание для Codex.'));
 return list.length?`<section class="resource"><h3>Файлы к упражнению и дополнительные материалы</h3><div class="list">${list.join('')}</div></section>`:''
}
const mainButton=(hash,title)=>link('#'+hash,title,'btn solid');
const little=(hash,title)=>a('#'+hash,title,'linkbtn');
const helpBtn=t=>btn('help',ico('help')+t,'quiet');
const next=(hash,title,help)=>`<div class="control">${mainButton(hash,title)}${help?helpBtn(help):''}</div>`;
const aside=(inner,cls='')=>`<figure class="inset ${cls}">${inner}</figure>`;
const promptCard=(text)=>aside(`<div class="ink"><span class="over">Запрос для Codex</span><div class="papertext noTypo">${safe(text)}</div></div>`,'textpanel');
const inApp=(type,alt,caption='')=>aside(`<div class="screen ${type}"><img alt="${safe(alt)}" src="${assets[type==='menu'?'appmenu':'appprompt']}"><span aria-hidden="true" class="focusMark"></span></div>${caption?`<figcaption>${caption}</figcaption>`:''}`,'screenbox');
function folderIcon(file=''){
 return aside(`<div class="folderArt" aria-hidden="true"><div class="folderBack"></div>${file?`<div class="docThumb"><div class="docDots"></div><div class="docline"></div><div class="docline"></div><span>${file.endsWith('zip')?'ZIP':file.endsWith('md')?'MD':'HTML'}</span></div>`:''}<div class="folderFront"></div></div><figcaption class="pathName">${file?'Поддержка / <b>'+file+'</b>':'Поддержка'}</figcaption>`,'folderDemo')
}
const illustration=k=>aside(photo(k),'chrome');
function screen(tag,name,desc,action,art='',cls=''){
 return `<article class="stage ${cls}"><div class="instructions"><div class="tagline">${tag}</div><h1>${name}</h1><div class="explain">${desc}</div><div class="interaction">${action}</div></div>${art}</article>`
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
 if(first)return screen('Своя задача','Закончите описание',p('Чтобы собрать запрос, нужны решение ученика, правило и пример с другим ответом.'),mainButton(first,'Продолжить'),pickList([['Кто принимает решение?','01'],['По какому правилу?','02'],['Что меняет ответ?','03']],-1,'Три вопроса к проекту'));
 return screen('Своя задача','Ваш запрос готов',p('Откройте в Codex новую пустую папку для этого упражнения. Так оба тренажёра останутся у вас.'),
 `<div class="control">${btn('sendcopy:own-prompt','Скопировать запрос','btn solid','copy')}${little('who','Изменить ответы')}</div>`,promptCard(ownText()),'requestStage ownResult')
}
const shortCopy=(key,title)=>btn('recopy:'+key,title,'btn','copy');
const setupLinks=()=>actions(fileBtn('before','Скачать гайд по установке'),link('https://learn.chatgpt.com/docs/app','Справка OpenAI','linkbtn'));


const opening='Я оплатила курс, а в кабинете опять «Купить». Мне платить второй раз?';
const replies={
 refresh:'Обновите страницу и зайдите в раздел «Мои курсы».',
 ask:'Снова платить не нужно. Почта в профиле та же, куда пришло письмо о доступе?',
 login:'Войдите с личной почтой и откройте «Мои курсы». Получилось зайти в первый урок?',
 escalate:'Назовите номер заказа. Я передам вопрос в отдел оплаты.'
};
const answers={refresh:'Спасибо, попробую.',ask:'Нет, письмо на личной почте, а вошла я с рабочей.',login:'Да, первый урок открылся!',escalate:'А долго ждать? Занятие уже начинается.'};
const artIcons={
 message:'M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10l-6 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 8h10M7 12h6',
 mail:'M3 5h18v14H3zM3 6l9 7 9-7',
 profile:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0zM4 21a8 7 0 0 1 16 0',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0M12 14v3',
 web:'M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM2 9h20M6 6h.1M9 6h.1',
 doc:'M5 2h10l4 4v16H5zM14 2v5h5M9 12h6M9 16h4',
 git:'M7 7v10M7 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 1 0 0 5zm0 15a2.5 2.5 0 1 0 0-5 2.5 2.5 0 1 0 0 5zm10-11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 1 0 0 5zm0 0v1a7 5 0 0 1-7 5H8',
 paperplane:'M2 10l20-8-7 20-4-9-9-3zm9 3L22 2',
};
Object.assign(icons,artIcons);
const headingBar=(name,sub,icon='message')=>`<div class="sampleHead"><span class="matte">${ico(icon)}</span><div><b>${name}</b><small>${sub}</small></div></div>`;
const message=(who,txt)=>`<div class="bubble ${who==='Вы'?'out':''}"><b>${who}</b><span>${txt}</span></div>`;
function chatArt(type){
 const transcript=type==='start'?message('Лена',opening)+`<button type="button" class="replyBox" data-action="demo:finished">Попробовать ответить Лене${ico('paperplane')}</button>`:message('Вы',replies[type])+message('Лена',answers[type]);
 return aside(`<div class="messenger">${headingBar('Школа «Кадр»','Чат поддержки')}${transcript}</div>`,'vis chatArt');
}
const rail=(rows,name='')=>aside(`<div class="rail">${name?`<span class="over">${name}</span>`:''}${rows.map(([ic,label,d],i)=>`<div class="railRow"><div class="metalTag">${ico(ic)}</div><div><b>${label}</b><span>${d}</span></div></div>`).join('')}</div>`,'vis railArt');
const summaryArt=()=>rail([['doc','Проверить задание','Что считать успехом в диалоге?'],['message','Собрать две версии','Черновик и оформленный чат'],['web','Опубликовать','Коллега пройдёт диалог по ссылке']],'Что вы повторите в Codex');
const accountArt=()=>aside(`<div class="accounts">${headingBar('Личный кабинет Лены','Один курс, два аккаунта','profile')}<div class="accountRow">${ico('mail')}<span>Личная почта</span><strong>Урок 1 ${ico('play')}</strong></div><div class="accountRow">${ico('mail')}<span>Рабочая почта</span><strong>Купить</strong></div><div class="contextTip">Лена купила курс с личной почты, а вошла с рабочей. Поэтому она снова видит «Купить».</div></div>`,'vis');
const setupArt=()=>aside(`<div class="setupCapture"><img src="${assets.appsetup}" alt="Под Download ChatGPT открыто меню для macOS и Windows"><span aria-hidden="true"></span></div><figcaption>Стрелка рядом с Download ChatGPT открывает список систем.</figcaption>`,'screenbox installScreen');
const revisionArt=(done=false)=>aside(`<div class="revSheet">${headingBar(done?'Разбор ответа':'Better Text',done?'Как можно объяснить ошибку':'Что увидит сотрудник','pen')}<div class="redline"><span>Было</span><del>Неверно. Попробуйте ещё раз.</del></div><div class="redline revised"><span>Стало</span><b>${done?'Лена поблагодарила вас, но мы ещё не знаем, открылся ли урок. Как это проверить?':'Лена сказала «спасибо». Как узнать, помог ли ей ваш совет?'}</b></div></div>`,'vis');
const githubArt=()=>rail([['doc','На вашем компьютере','index.html открывается у вас'],['git','В репозитории на GitHub','Codex сохранит копию index.html'],['web','На сайте GitHub Pages','Новичок откроет диалог по ссылке']],'Как файл станет сайтом');
const signupArt=()=>rail([['profile','Sign up','Создать личный аккаунт'],['mail','Verify email','Подтвердить почту по письму'],['ok','Sign in','Войти, если аккаунт уже есть']],'Подсказка к форме GitHub');
const terminalArt=()=>aside(`<div class="tty"><div><i></i><i></i><i></i><span>GitHub CLI</span></div><section><span>First copy your one-time code</span><b class="noTypo">••••-••••</b><span>Press Enter to open github.com</span></section></div><figcaption>Вместо точек вы увидите свой код.</figcaption>`,'vis terminalArt');
const permissionArt=()=>rail([['profile','Аккаунт','Ваш личный логин на GitHub'],['lock','GitHub CLI','Программа, которой вы даёте доступ'],['ok','Authorize','Подтвердите, если согласны с правами']],'Что проверить на github.com');
const siteArt=(small=false)=>aside(`<div class="siteSample">${headingBar('Пример ответа Codex','Вместо lena будет ваш логин','web')}<div class="urlRow"><span>Репозиторий с файлом</span><div class="noTypo">github.com/lena/support-chat</div></div><div class="urlRow publicUrl"><span>${ico('link')} Сайт для сотрудника</span><div class="noTypo">lena.<b>github.io</b>/support-chat/</div></div></div>`,'vis');
function shelf(){return `<div class="shelf" aria-hidden="true"><div class="folderArt"><div class="folderBack"></div><div class="archiveSheet">PDF</div><div class="archiveSheet frontSheet">HTML</div><div class="folderFront"></div></div></div>`}
function componentArt(){
 return aside(`<div class="barart"><span class="over">Bootstrap Progress</span><strong id="sumTime">Шаг 1 из 2</strong><div class="scaleWrap"><div class="meter" role="progressbar" aria-label="Шаг диалога" aria-valuenow="1" aria-valuemin="0" aria-valuemax="2"><i></i></div></div><div class="bartoggles">${btn('pick:1','Шаг 1','barpick')}${btn('pick:2','Шаг 2','barpick')}</div><span class="smalltip" id="leftTime" aria-live="polite"></span></div>`,'sheet barbox dialBar')
}
function choose(id){
 let n=Number(id);if(![1,2].includes(n))return;
 $('#sumTime').textContent='Шаг '+n+' из 2';$('#leftTime').textContent=n===1?'Выяснить причину':'Помочь открыть урок';
 $('.meter i').style.width=n*50+'%';$('.meter').setAttribute('aria-valuenow',String(n));
 $$('.barpick').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.action==='pick:'+n)))
}

const badRule='Засчитывать диалог, если ученица поблагодарила сотрудника.';
const jobs={
 brief:['Составьте бриф','Бриф — короткое описание задачи. Попросите Codex зафиксировать, кого учим, что он сделает и как проверить результат.',
 `Составь короткий бриф тренажёра для новичка в поддержке онлайн-школы «Кадр». Лена оплатила курс, но видит «Купить». Курс привязан к личной почте, а она вошла с рабочей.
Цель — выяснить причину и помочь открыть первый урок. Два хода, по два ответа на выбор. Вставь правило заказчика дословно. «${badRule}»
Сохрани в brief.md и покажи текст в чате. Пока без кода и правок.`,
 'Сохраните бриф','Вставьте запрос в чат папки «Поддержка» и нажмите стрелку вверх. Дождитесь текста брифа в ответе.','Вижу бриф'],
 fix:['Уточните критерий','Попросите Codex поменять условие успеха и показать, как теперь закончится диалог.',
 `Измени правило в brief.md. Сначала сотрудник уточняет, совпадают ли почта в профиле и почта, куда пришло письмо о доступе. Затем советует войти с личной почтой и проверить урок.
Засчитай диалог, только если Лена подтвердила, что урок открылся. «Спасибо, попробую» недостаточно. Покажи новое правило. Код пока не пиши.`,
 'Отправьте правку','Вставьте запрос в тот же чат. Нажмите стрелку вверх и дождитесь нового правила.','Правило обновлено'],
 unzip:['Подключите скилл','Codex положит инструкцию в папку, где ищет скиллы для этого проекта.',
 `Распакуй better-text.zip в .agents/skills/ этого проекта. Если архив уже распакован, скопируй туда папку better-text целиком. Не перезаписывай существующие файлы.
Проверь, что .agents/skills/better-text/SKILL.md и папка references на месте. Покажи, что нашёл.`,
 'Проверьте установку','Отправьте запрос в чат проекта. В ответе найдите подтверждение, что Codex видит SKILL.md и папку references.','Вижу оба названия'],
 edit:['Примените Better Text','Скилл поможет отредактировать реплики и объяснить последствия выбора. Попросите показать, как изменился текст.',
 `Прочитай brief.md. Примени скилл better-text из .agents/skills/better-text/SKILL.md к сценарию чата.
Первый выбор — обновить страницу или уточнить почту. На совет обновить страницу Лена ответит «Спасибо, попробую». Второй выбор — посоветовать войти с личной почтой или передать вопрос в отдел оплаты.
Напиши короткие реплики, реакцию Лены и разбор каждого ответа. Покажи разбор первой ошибки до и после правки. Сохрани итог в brief.md.`,
 'Получите две редакции','Отправьте запрос в новом чате папки «Поддержка». Найдите в ответе две версии разбора первой ошибки.','Вижу оба текста'],
 build:['Соберите черновик','В первой версии проверьте, как Лена реагирует на выбор сотрудника. Оформлением займёмся позже.',
 `По brief.md собери чёрно-белый диалоговый тренажёр в draft.html. Всё внутри файла. Используй готовые реплики без сервера и ИИ.
Покажи роль сотрудника, правило школы и сообщение Лены. На каждом ходу дай выбрать один из двух ответов. После выбора покажи реакцию Лены. При ошибке объясни последствие и добавь кнопку «Ответить иначе» для повтора этого хода. При успехе покажи итог. Добавь «Начать заново». Проверь все три исхода.`,
 'Попросите создать файл','Отправьте задание в чат проекта. Дождитесь сообщения, что Codex сохранил draft.html в папке «Поддержка».','Файл создан'],
 design:['Оформите чат','Codex возьмёт готовый индикатор из Bootstrap. Черновик останется в отдельном файле.',
 `Сделай из draft.html новую версию index.html. Сохрани черновик, реплики и логику. Оформи как переписку на телефоне. Раздели сообщения ученицы и сотрудника.
Возьми Progress из Bootstrap
${bootstrap}
Встрой .progress, .progress-bar, нужные стили и лицензию в HTML. Покажи «Шаг 1 из 2» и «Шаг 2 из 2». Проверь переход, повтор и сброс. Файл должен работать без сети. Покажи источник и фрагмент компонента.`,
 'Сохраните вторую версию','Отправьте запрос. Найдите в ответе название файла index.html и строку с progress-bar.','Вижу файл и компонент'],
 auth:['Подключите GitHub','GitHub CLI — программа, через которую Codex сможет опубликовать тренажёр от вашего имени. Попросите Codex проверить, готова ли она к работе.',
 `Проверь, есть ли GitHub CLI (gh). Если нет, помоги установить из официального источника для моей системы. Если вход уже выполнен, покажи только мой логин.
Иначе запусти в отдельном видимом мне окне Терминала или PowerShell команду
gh auth login --hostname github.com --git-protocol https --web
Я сам подтвержу вход. Не выводи в чат коды и токены. Пока ничего не публикуй.`,
 'Отправьте запрос в Codex','Подтвердите установку GitHub CLI, если она нужна. Когда откроется окно с кодом, переходите к входу. Если Codex уже назвал ваш логин, вход можно пропустить.','Вижу одноразовый код'],
 publish:['Поручите публикацию Codex','Репозиторий и сайт будут открыты всем. Публикуем только готовый index.html с вымышленным диалогом. Бриф и скилл останутся у вас.',
 `Через gh проверь мой логин и index.html. Если есть секреты или личные данные, остановись. В моём личном аккаунте создай новый публичный репозиторий support-chat. Если имя занято, согласуй другое со мной. Не изменяй существующие проекты.
Отправь в корень основной ветки только index.html из папки «Поддержка». Включи GitHub Pages из этой папки. При необходимости используй gh api. Дождись публикации и проверь, что открывается наш тренажёр. Верни ссылки на сайт и репозиторий. Не показывай токены.`,
 'Дождитесь двух ссылок','Отправьте запрос. Перед публикацией сверьте логин, название проекта и файл. Codex может упомянуть команды Git — «коммит» и «пуш». Сайт обычно появляется в течение десяти минут.','Получены обе ссылки']
};
const texts=Object.fromEntries(Object.entries(jobs).map(([k,j])=>[k,()=>j[2]]));
texts['own-prompt']=ownText;
texts.deliver=()=>`Попробуйте мой тренажёр для поддержки онлайн-школы «Кадр». Помогите Лене открыть оплаченный курс. Какой ответ вы выбрали первым? Что подсказала реакция Лены?\n${st.site}`;
const nextOf=k=>trail[trail.indexOf(k)+1];
const control=(...xs)=>`<div class="control">${xs.join('')}</div>`;
const demoBtn=(id='finished',t='Попробовать тренажёр')=>btn('demo:'+id,ico('play')+t,'quiet');
const ext=(url,t)=>link(url,t,'inlineGo');
const shot=(k)=>inApp(k,k==='menu'?'В списке режимов выделен Codex.':k==='picker'?'Вверху поля ввода выделен выбор папки.':'Кнопка отправки справа внизу.',k==='menu'?'Один из вариантов меню в приложении.':k==='picker'?'Вместо work появится название вашей папки.':'Вставить текст на Mac — ⌘ + V, на Windows — Ctrl + V.');
const note=(title,body,sub='')=>aside(`<div class="notepaper"><span class="over">${title}</span>${p(body)}${sub?`<div class="tinyline">${sub}</div>`:''}</div>`,'sheet');
const pickList=(items,selected=-1,title='',sm='')=>aside(`<div class="picklist">${title?`<span class="over">${title}</span>`:''}${items.map(([a,b],i)=>`<div class="item${i===selected?' focusitem':''}"><span>${a}</span><b>${b||''}</b></div>`).join('')}${sm?`<div class="smalltip">${sm}</div>`:''}</div>`,'sheet');
function lessonPrompts(ok){
 if(!['Все','Запросы'].includes(filter))return '';
 const list=Object.entries(jobs).filter(([id,[t,d,q]])=>ok('Запросы Codex '+t+' '+q)).map(([id,[title,d,s]])=>info(title,`<div class="rescue"><p class="fullText noTypo">${safe(s)}</p>${shortCopy(id,'Скопировать запрос')}</div>`)).join('');
 return list?`<section class="resource"><h3>Запросы для тренажёра поддержки</h3>${list}</section>`:''
}
function job(k){
 if(jobs[k]){
 const [title,desc,text]=jobs[k];
 return screen('Запрос для Codex',title,p(desc),control(btn('sendcopy:'+k,'Скопировать запрос','btn solid','copy'),little('give-'+k,'Уже скопировали?')),promptCard(text).replace('</figure>',btn('fullprompt:'+k,'Прочитать целиком','expandJob')+'</figure>'),'requestStage');
 }
 const id=k.slice(5), [,,,name,desc,done]=jobs[id];
 const auth=id==='auth';
 let buttons=control(mainButton(nextOf(k),done),auth?little('publish','Вижу свой логин'):helpBtn('Нужна помощь'));
 if(auth)buttons+=helpBtn('Окно не открылось');
 return screen('В Codex',name,p(desc),buttons+btn('recopy:'+id,'Скопировать ещё раз','reCopy','copy'),id==='publish'?rail([['profile','Ваш аккаунт','Личный логин на GitHub'],['git','support-chat','Новый открытый репозиторий'],['doc','index.html','Единственный файл для публикации']],'Что подтвердить'):shot('send'),'sendStage');
}
function home(){
 const active=last()!=='home';
 return screen('Вайбкодинг для методистов','Первый тренажёр<br>в Codex',p('Вы соберёте диалоговый тренажёр для службы поддержки онлайн-школы. Вместе с Codex проверите сценарий, оформите чат и опубликуете его по ссылке.'),control(mainButton(active?last():'why',active?'Продолжить':'Начать'),demoBtn())+btn('map','План практики','reCopy','menu'),illustration('knot'),'introStage')
}
function trap(){
 const yes=st.choice==='yes', voted=yes||st.choice==='no';
 return screen('Проверка брифа',voted?(yes?'Зачёт есть. А доступ?':'Вы нашли ошибку'):'Вопрос решён?',p(...(voted?['По правилу заказчика сотрудник получит зачёт. Но «спасибо» говорит только о том, что Лена прочитала совет.','Нужно проверить, удалось ли ей открыть урок.']:['Сотрудник предложил обновить страницу. Лена поблагодарила его.','Засчитали бы вы такой диалог новичку?'])),voted?control(mainButton('fix','Исправить правило'),btn('vote:clear','Ответить заново','quiet')):`<div class="choiceRow">${btn('vote:yes','Да, засчитаю')+btn('vote:no','Пока нет')}</div>`,chatArt('refresh'))
}
const testInfo={
 thanks:['Проверьте «спасибо»','Начните диалог заново. Посоветуйте Лене обновить страницу.','После «Спасибо, попробую» должен появиться разбор и возможность ответить ещё раз.','Можно исправить ответ','refresh'],
 handoff:['Передайте вопрос','Нажмите «Ответить иначе». Уточните почту Лены, затем выберите отдел оплаты.','При повторе второго хода ответ Лены про два адреса должен остаться в чате.','Повтор работает','escalate'],
 result:['Помогите открыть урок','Нажмите «Ответить иначе». Посоветуйте войти с личной почтой.','Зачёт должен появиться после того, как Лена подтвердила, что урок открылся.','Урок открылся','login']
};
function testPage(k){const [t,d,result,cta,id]=testInfo[k];return screen('В своём index.html',t,p(d,result),next(nextOf(k),cta,'Результат другой'),chatArt(id),'testing')}
function current(k){
 if(jobs[k])return job(k);
 if(k.startsWith('give-'))return job(k);
 if(testInfo[k])return testPage(k);
 if(ownQuestions[k])return transferPage(k);
 switch(k){
 case 'home':return home();
 case 'why':return screen('После воркшопа','Почему в этот раз без кассы?',p('На воркшопе мы делали тренажёр для обучения кассиров и администраторов сети продуктовых магазинов.','Те же приёмы мы попробуем на новой задаче. Создадим диалоговый тренажёр на два хода. Так новичку проще проверить каждый ответ и довести проект до публикации.'),control(mainButton('school','Что за задача?'),link(full,'Повторить кейс с кассой','linkbtn')),summaryArt());
 case 'school':return screen('Заказчик','Зачем школе тренажёр?',p('Представьте, что вы методист онлайн-школы «Кадр». Ученик пишет в поддержку, что оплатил курс, но не может его открыть. Новые сотрудники советуют обновить страницу и закрывают чат. А курс по-прежнему недоступен.','Руководитель поддержки просит научить новичков выяснять причину и проверять, что ученик открыл урок.'),mainButton('case','Как это отработать?'),chatArt('start'));
 case 'case':return screen('Пример из поддержки','Как пройдёт диалог',p('Перед сменой сотрудник откроет ссылку и потренируется отвечать клиенту. Сначала выяснит, с какой почтой клиент вошёл в аккаунт, затем поможет открыть урок.','На каждом ходу — две реплики на выбор. После ошибки — разбор и новая попытка.'),control(mainButton('install','Начать сборку'),demoBtn('finished','Попробовать за сотрудника')),accountArt());
 case 'install':return screen('На компьютере','Установите ChatGPT',p(`Codex можно открыть в приложении ChatGPT. На ${ext(appUrl,'сайте OpenAI')} выберите свою систему в разделе App quickstart. Откройте скачанный файл и следуйте подсказкам.`),next('login','Приложение установлено','Показать по шагам'),setupArt());
 case 'login':return screen('В приложении','Войдите в аккаунт',p('Откройте ChatGPT и нажмите Log in. Если вы впервые здесь, выберите Sign up и пройдите регистрацию.','Когда увидите окно чата, вернитесь к гайду.'),next('folder','Я в аккаунте','Не получается войти'),note('Кнопки в приложении','Log in — войти','Sign up — создать аккаунт'));
 case 'folder':return screen('На компьютере','Создайте папку «Поддержка»',p('На рабочем столе создайте пустую папку. Назовите её «Поддержка». Здесь Codex сохранит бриф и обе версии тренажёра.'),next('app','Папка есть','Как создать папку?'),folderIcon());
 case 'app':return screen('В приложении','Откройте чат в Codex',p('Выберите Codex в боковом меню ChatGPT или в списке режимов. Нажмите «Новый чат» или New chat.'),next('select','Чат открыт','Не вижу Codex'),shot('menu'),'appStage');
 case 'select':return screen('В Codex','Выберите папку «Поддержка»',p('Нажмите на значок папки рядом с полем сообщения. Выберите «На этом компьютере» и укажите папку «Поддержка» на рабочем столе.'),next('brief','Вижу «Поддержка»','Не вижу папку'),shot('picker'),'selectStage');
 case 'review':return screen('В ответе Codex','Найдите правило зачёта',p('Сравните правило зачёта с целью школы. Всегда ли они совпадают?','Если Codex уже исправил правило, проверьте вариант заказчика.'),next('trap','Проверить на примере','Брифа нет в чате'),note('Правило из брифа',badRule,'Цель школы — научить сотрудника выяснять причину и помогать ученику открыть урок.'));
 case 'trap':return trap();
 case 'accept':return screen('В ответе Codex','Сверьте новое правило',p('Проверьте, что теперь диалог заканчивается успешно, только когда сотрудник помог Лене попасть на курс. Одного «спасибо» недостаточно.'),control(mainButton('skill','Правило подходит'),little('fix','Повторить правку')),chatArt('login'));
 case 'skill':return screen('Скилл для Codex','Скачайте Better Text',p('Скилл — инструкция, которую Codex может применять много раз. Better Text поможет переписать реплики и объяснить сотруднику, в чём он ошибся.'),control(fileBtn('better','Скачать Better Text','btn solid')),revisionArt());
 case 'move':return screen('На компьютере','Перенесите архив в папку проекта',p('Откройте «Загрузки». Перетащите better-text.zip в папку «Поддержка» рядом с brief.md. Если вместо архива уже видите папку better-text, перенесите её целиком.'),next('unzip','Файлы рядом','Не вижу архив'),folderIcon('better-text.zip'));
 case 'fresh':return screen('В Codex','Начните новый чат',p('Откройте новый чат в той же папке «Поддержка». В ней уже есть бриф и скилл для работы с текстом.'),next('edit','Чат открыт','Как выбрать папку?'),shot('picker'),'selectStage');
 case 'words':return screen('После редактуры','Проверьте объяснение',p('Прочитайте разбор ответа «Спасибо, попробую». Понятно ли сотруднику, чего он пока не выяснил и что можно спросить дальше?'),next('build','Объяснение понятно','Текст не помогает'),revisionArt(true));
 case 'file':return screen('На компьютере','Откройте draft.html',p('Дважды нажмите на файл в папке «Поддержка». Выберите одну из двух реплик. В браузере должен появиться ответ Лены.'),control(mainButton('component','Вижу ответ Лены'),demoBtn('draft','Сравнить с примером'))+helpBtn('Не вижу тренажёр'),folderIcon('draft.html'));
 case 'component':return screen('Библиотека компонентов','Добавьте индикатор этапов',p(`В ${ext(bootstrap,'библиотеке Bootstrap')} есть готовый элемент Progress. Он покажет сотруднику, на каком этапе диалога тот находится.`,'Нажмите «Шаг 2» и посмотрите, как меняется индикатор.'),next('design','Взять индикатор','Зачем библиотека?'),componentArt());
 case 'compare':return screen('На компьютере','Откройте index.html',p('Откройте новый файл из папки «Поддержка». Уточните у Лены, с какой почтой она вошла. Индикатор должен перейти ко второму этапу.'),control(mainButton('thanks','Проверить диалог'),demoBtn('finished','Сравнить версии'))+helpBtn('Нет индикатора'),folderIcon('index.html'));
 case 'repo':return screen('Перед публикацией','Зачем нужен GitHub?',p('Пока тренажёр открывается у вас на компьютере. GitHub — сайт, где можно хранить файлы проекта. Папку проекта с историей изменений называют репозиторием.','GitHub Pages превратит файл в сайт. Репозиторий создаст Codex. От вас нужен аккаунт и разрешение.'),mainButton('signup','Перейти к регистрации'),githubArt());
 case 'signup':return screen('Личный аккаунт','Зарегистрируйтесь на GitHub',p(`Откройте ${ext('https://github.com/signup','регистрацию GitHub')}. Укажите почту, придумайте пароль и логин. Подтвердите адрес по письму от GitHub.`,`Если аккаунт уже есть, ${ext('https://github.com/login','войдите в него')}. Запомните свой логин.`),next('auth','Я в аккаунте','Не пришло письмо'),signupArt());
 case 'token':return screen('Вход через браузер','Введите одноразовый код',p(`Найдите код в окне терминала. Нажмите Enter и введите код на ${ext('https://github.com/login/device','github.com/login/device')}.`,'Подтверждайте только свой вход. Код в чат не отправляйте.'),next('allow','Код принят','Что делать в терминале?'),terminalArt());
 case 'allow':return screen('На сайте GitHub','Разрешите вход',p('Проверьте логин и права GitHub CLI. Доступ может затронуть другие проекты. Если согласны, нажмите Authorize.','GitHub выдаст программе токен — ключ доступа. Codex работает через неё. Токен в чат не отправляйте.'),next('publish','Вход подтверждён','Как проверить доступ?'),permissionArt());
 case 'visit':return screen('В ответе Codex','Выберите ссылку на сайт',p('По адресу github.com откроются файлы проекта. Для сотрудника нужна ссылка с github.io. Скопируйте полный адрес сайта из чата.'),next('private','Ссылка скопирована','Сайт не открылся'),siteArt());
 case 'private':return screen('В браузере','Пройдите как сотрудник',p('Откройте ссылку в приватном окне. Дойдите до подтверждения Лены, что урок открылся.','Убедитесь, что для этого не нужно входить в GitHub.'),next('finish','Всё работает','Как открыть приватное окно?'),chatArt('login'));
 case 'finish':return finish();
 case 'own-prompt':return ownResult();
 case 'own-run':return screen('В Codex','Отправьте свой запрос',p('Вставьте текст в чат новой папки и нажмите стрелку вверх.','Дождитесь сообщения, что index.html готов.'),`<div class="control">${mainButton('own-check','Файл создан')}${helpBtn('Что-то пошло не так')}</div>${btn('recopy:own-prompt','Скопировать ещё раз','reCopy','copy')}`,inApp('send','Стрелка отправки справа внизу.','Вставить текст на Mac — ⌘ + V, на Windows — Ctrl + V.'),'sendStage');
 case 'own-check':return screen('Свой пример','Проверьте оба случая',p('Откройте новый index.html в браузере. Попробуйте выбрать одно и то же действие в двух ситуациях.','Объяснение меняется вместе с условием? Тогда упражнение можно показать коллеге.'),`<div class="control">${mainButton('materials','Что дальше')}${little('who','Вернуться к задаче')}</div>`,rail([['help','Первая попытка','Почему выбран этот ответ?'],['pen','Изменённое условие','Второй случай требует другого решения'],['ok','Объяснение','Что изменилось и почему?']]));
 case 'materials':return library();
 }}
function validated(s){
 try{let u=new URL(s);return (u.protocol==='https:'&&/^[a-z0-9][a-z0-9-]*\.github\.io$/i.test(u.hostname)&&!u.port&&!u.username&&!u.password&&u.pathname!=='/')?u.origin+u.pathname:''}catch{return ''}
}
function finish(){
 const site=validated(st.site);
 const content=site?control(btn('recopy:deliver','Скопировать сообщение','btn solid','copy'),btn('editlink','Изменить ссылку','quiet')):`<form id="delivery"><label for="address">Адрес тренажёра на GitHub Pages</label><input id="address" inputmode="url" autocomplete="off" placeholder="https://lena.github.io/support-chat/" aria-describedby="linkError"><p id="linkError" role="alert"></p><button class="btn solid">Собрать сообщение${ico()}</button></form>`;
 return screen('Финиш',site?'Можно делиться':'Тренажёр готов',p(site?'Отправьте сообщение коллеге или в чат воркшопа. Дайте человеку пройти тренажёр без подсказок.':'Вставьте ссылку на сайт. Вы получите текст для чата воркшопа и сами решите, когда его отправить.'),content+`<div class="finishLinks">${little('who','Собрать свой пример')}${little('materials','Все материалы')}</div>`,site?aside(`<div class="ink"><span class="over">Сообщение для чата</span><div class="papertext noTypo">${safe(texts.deliver())}</div></div>`,'textpanel'):siteArt(),'finalPage')
}
function inspectLink(){
 const site=validated($('#address').value.trim());if(!site){$('#linkError').textContent='Нужна ссылка вида https://логин.github.io/support-chat/. Скопируйте адрес сайта из ответа Codex.';$('#address').focus();return}
 st.site=site;save();show('finish');$('#content').focus({preventScroll:true})
}
function track(k){
 const extra=transfer.includes(k), i=sets.findIndex(([,ks])=>ks.includes(k));
 const [t,keys]=extra?['Свой пример',transfer]:sets[i], n=keys.indexOf(k)+1;
 const prev=extra?(transfer[n-2]||'finish'):trail[trail.indexOf(k)-1]||'home';
 return `<div class="track">${a('#'+prev,ico('back')+'Назад','goBack')}<button type="button" class="howfar" data-action="map" aria-label="План практики. ${t}, экран ${n} из ${keys.length}"><span>${extra?'':num(i+1)+' / '}${t}</span><div class="tickline" aria-hidden="true">${keys.map((_,j)=>`<i class="${j<n?'marked':''}"></i>`).join('')}</div><span>${n} из ${keys.length}</span>${ico('menu')}</button></div>`;
}
function foot(k){
 let msg=canSave?'Ваш шаг сохранён в этом браузере.':'Шаг сохранится до закрытия вкладки.';
 if(k==='home')msg='Для практики понадобятся компьютер и интернет.';
 return `<div class="quietFoot"><span>${msg}</span>${k==='finish'||k==='own-check'?link(feedback,'Оставить отзыв','linkbtn'):k==='home'?link(full,'Полный практикум','linkbtn'):little('materials','Все материалы')}</div>`;
}
function mapMarkup(){
 const active=part()==='home'?last():part();
 return sets.map(([t,ks],i)=>`<details ${ks.includes(active)?'open':''}><summary>${num(i+1)}　${t}</summary><div class="detailsBody">${ks.map(k=>a('#'+k,`<span>${slugNames[trail.indexOf(k)]}</span>${active===k?'<span class="here">Вы здесь</span>':ico('arr')}`,'rowlink')).join('')}</div></details>`).join('')+actions(little('who','Свой пример'),little('materials','Материалы'),btn('newstart','С начала','quiet'));
}
function demo(id){
 openInfo('Пример тренажёра',`<div class="demoBar"><div>${btn('demoTab:draft','Черновик','demoTab')}${btn('demoTab:finished','Диалог','demoTab')}</div><div id="demoDownload"></div></div><iframe title="Тренажёр для сотрудника поддержки" sandbox="allow-scripts" id="exercise"></iframe>`);
 $('#modal').classList.add('showDemo');setDemo(id);
}
function setDemo(id){
 if(!['draft','finished'].includes(id))return;
 $$('.demoTab').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.action==='demoTab:'+id)));
 $('#exercise').src=files[id][2];$('#demoDownload').innerHTML=fileBtn(id,'Скачать','linkbtn');
}
function helpHere(k){
 if(testInfo[k]){
 const [,,expected,,id]=testInfo[k];
 const t=`Проверь index.html. Я выбираю реплику «${replies[id].replaceAll('«','„').replaceAll('»','“')}» или её аналог. Ожидаю такой результат. ${expected} Сверь логику с brief.md и исправь причину ошибки. Пройди все ветки, проверь повтор и сброс. Сохрани оформление и черновик.`;
 return ['Как попросить правку',p('Ваши реплики могут отличаться от примера. Если реакция или результат другие, отправьте эту правку.')+promptBox2('repair',t)+p('После правки обновите вкладку с index.html и повторите три проверки.')+actions(little('thanks','Начать с первой проверки'),demoBtn())]
 }
 switch(k){
 case 'install':case 'login':case 'app':return ['Как открыть Codex',p('Нажмите App quickstart на странице OpenAI. Выберите свою систему. После установки откройте ChatGPT и войдите в аккаунт. Выберите Codex в боковом меню или списке режимов.','В инструкции со снимками экрана откройте страницы 3 и 4. Названия пунктов в вашей версии могут отличаться.')+setupLinks()+actions(time('33:07','В записи с'))+info('Не получается войти',p('Пока можно пройти готовый пример. К сборке вернитесь, когда заработает вход.')+actions(demoBtn()))];
 case 'folder':return ['Как создать папку',p('<b>На Windows.</b> Нажмите правой кнопкой на пустом месте рабочего стола. Выберите «Создать» → «Папку».','<b>На Mac.</b> Нажмите на рабочий стол, затем Shift + ⌘ + N.','Назовите папку «Поддержка» и нажмите Enter. Оставьте её пустой.')];
 case 'fresh':case 'select':return ['Как выбрать папку',p('Нажмите New chat. Откройте список рядом с полем сообщения. Если видите Default environment, выберите «На этом компьютере». Нажмите «Открыть папку» и найдите «Поддержка».','Откройте только папку упражнения. Так рабочие документы останутся за пределами проекта.')+actions(time('33:31','В записи с'),time('34:22','Выбор компьютера с'))+setupLinks()];
 case 'review':case 'give-brief':case 'give-fix':return ['Где найти текст брифа',p('Проверьте, что в чате выбрана папка «Поддержка». Если в ответе есть только ссылка на файл, отправьте в тот же чат ещё одно сообщение.')+promptBox2('find','Покажи здесь весь текст brief.md. Если файла ещё нет, сохрани согласованный бриф в папке проекта. Правила пока не меняй.')];
 case 'move':return ['Где искать архив',p('Посмотрите в разделе «Загрузки» браузера. Если Mac уже распаковал архив, найдите папку better-text. В ней должны быть SKILL.md и references.')+actions(fileBtn('better','Скачать ещё раз'))];
 case 'give-unzip':case 'give-edit':return ['Если Codex не видит скилл',p('Убедитесь, что архив или папка better-text лежит рядом с brief.md. Откройте проект «Поддержка» заново. Отправьте проверку и повторите запрос, когда Codex найдёт скилл.')+promptBox2('findskill','Проверь в проекте папку .agents/skills/better-text/. Если внутри лишняя вложенная папка better-text, поправь структуру без удаления файлов. Покажи путь к SKILL.md и прочитай инструкцию.')+actions(link('https://learn.chatgpt.com/docs/build-skills','Справка о скиллах'))];
 case 'give-build':case 'file':case 'own-run':return ['Как открыть тренажёр',p('Проверьте выбранную папку. Иногда компьютер скрывает окончание .html. Если открывается код, нажмите на файл правой кнопкой и выберите «Открыть с помощью» → браузер.')+promptBox2('where',`Сохрани тренажёр в ${k==='own-run'?'index':'draft'}.html в текущей папке проекта. Если он уже есть, дай ссылку на этот файл и проверь, что при выборе меняется результат.`)+actions(demoBtn('draft','Открыть пример'))];
 case 'signup':return ['Как подтвердить адрес',p('Проверьте папку «Спам» и адрес при регистрации. В настройках аккаунта откройте Emails и запросите повторное письмо с подтверждением.')+actions(link('https://docs.github.com/en/account-and-profile/how-tos/account-management/managing-email-preferences/verifying-your-email-address','Справка GitHub'))];
 case 'words':return ['Запрос на редактуру',promptBox2('rewrite','Ещё раз примени better-text. Сотрудник посоветовал обновить страницу. Лена сказала «Спасибо, попробую», но мы пока не знаем, открыла ли она урок. Объясни это одной фразой и задай вопрос для новой попытки. Сохрани разбор в brief.md.')];
 case 'component':return ['Зачем нужна библиотека',p('Библиотека — набор готовых частей интерфейса. В Bootstrap есть кнопки, меню и индикаторы. Дайте Codex ссылку на нужный пример и объясните, что он должен показывать.','В нашем случае индикатор заполняется наполовину на первом ходу и целиком на втором. Это номер этапа. Сам результат диалога ученик увидит после ответа.')+actions(link(bootstrap,'Открыть Progress'))];
 case 'give-design':case 'compare':return ['Как проверить компонент',p('Попросите Codex показать, какой фрагмент он взял из библиотеки. Если индикатора нет, отправьте правку.')+promptBox2('bar',`Сверь index.html с ${bootstrap}
Покажи .progress и .progress-bar в коде. Встрой в файл нужные стили Bootstrap и лицензию. Проверь оба этапа без сети.`)+p('Если сайт библиотеки недоступен, скачайте пример из гайда. Положите его в папку проекта под именем example.html и попросите Codex взять индикатор оттуда.')+actions(fileBtn('finished','Скачать пример'))];
 case 'give-auth':case 'token':return ['Как войти в GitHub CLI',p('Терминал — окно для команд на компьютере. Если Codex не смог открыть его сам, откройте «Терминал» на Mac или PowerShell на Windows. После установки GitHub CLI может понадобиться перезапуск окна.','Вставьте команду в это окно и нажмите Enter.')+promptBox2('gh-login','gh auth login --hostname github.com --git-protocol https --web')+p('Если программа спросит «Authenticate Git with your GitHub credentials?», для работы через gh api выберите No. По подсказке в окне нажмите Enter. Введите одноразовый код на странице GitHub, которая откроется в браузере.')+info('Команда gh не найдена',p('Вернитесь в Codex и попросите завершить установку GitHub CLI. Если она уже установлена, заново откройте приложение и терминал.')+actions(link('https://cli.github.com/','Официальный сайт')))+actions(link('https://cli.github.com/manual/gh_auth_login','Справка GitHub CLI'))];
 case 'allow':return ['Проверка доступа',promptBox2('confirm','Через GitHub CLI проверь, что вход выполнен. Покажи только активный логин и сообщи, используется ли защищённое хранилище системы. Не выводи токен или коды. Ничего пока не публикуй.')+p('Если логин чужой, остановитесь и попросите Codex помочь подключить ваш аккаунт. Если gh предупреждает о хранении токена открытым текстом, сначала настройте защищённое хранилище.','Чтобы отозвать доступ после практики, откройте Authorized OAuth Apps, выберите GitHub CLI и нажмите Revoke. Это может отключить и другие подключения через GitHub CLI.')+actions(link('https://github.com/settings/applications','Открыть настройки GitHub'),link('https://cli.github.com/manual/gh_auth_login','Как хранится токен','linkbtn'))];
 case 'give-publish':case 'visit':return ['Если ссылка не открывается',p('Публикация может занять до десяти минут. Если имя support-chat занято, согласуйте с Codex свободное имя, например support-chat-2. Уже существующий проект оставьте без изменений.')+promptBox2('retry-pub','Проверь через gh, что в моём новом репозитории есть index.html и включён GitHub Pages из корня основной ветки. Проверь статус публикации. Если нужна моя авторизация, объясни, что подтвердить. Не запрашивай токен и не меняй другие проекты. Открой опубликованный тренажёр и пришли обе ссылки.')+actions(link('https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site','Справка GitHub'))];
 case 'private':return ['Приватное окно',p('В меню браузера выберите «Новое приватное окно» или «Новое окно в режиме инкогнито». Вставьте скопированный адрес. Если видите список файлов на github.com, найдите в ответе Codex ссылку с github.io.')+actions(little('visit','Найти адрес'))];
 default:return ['Нужна помощь',p('Запишите, чего вы ожидали и что увидели. Отправьте вопрос в чат воркшопа. Скройте на снимке личные данные и коды доступа.')+actions(link(full+'#help','Все подсказки'))]
 }}


// Сначала самые длинные названия. Подсказки работают и в автономном HTML.
const glossaryWords=[
 ['pages','GitHub Pages','GitHub Pages|Гитхаб Пейджес|Pages','Сервис GitHub, который превращает файлы проекта в сайт.','По ссылке с github.io сотрудник откроет сам тренажёр и сможет ответить Лене.'],
 ['cli','GitHub CLI','GitHub CLI|gh|CLI','Программа для работы с GitHub с компьютера. Её короткое имя — gh.','После вашего входа Codex сможет через неё создать репозиторий и отправить туда файл.'],
 ['actions','GitHub Actions','GitHub Actions|Actions','Сервис GitHub, который выполняет задания по заданным правилам.','Когда вы меняете файл, он может заново собрать и опубликовать сайт.'],
 ['github','GitHub','GitHub|гитхаб(?:а|е|у|ом)?','Сайт, где хранят проекты и историю их изменений.','По ссылке с github.com вы увидите файлы проекта. Готовый тренажёр откроется по ссылке с github.io.'],
 ['git','Git','git|гит(?:а|е|у|ом)?','Git читается как «гит». Эта программа помогает сохранять версии проекта и сравнивать их.','Git работает на компьютере. GitHub — сайт, куда можно отправить сохранённые версии.'],
 ['repo','Репозиторий','репозитори(?:й|я|ю|ем|и|ев|ях|ями|ям)|репо','Папка проекта с историей изменений. Можно посмотреть, кто и что поменял, и вернуться к прежней версии.','В нашем примере Codex создаст на GitHub репозиторий support-chat и положит туда index.html.'],
 ['commit','Коммит','коммит(?:а|у|е|ом|ы|ов|ам|ами|ах)?|commit','Сохранённая версия проекта с коротким описанием изменений.','Например, вы исправили ответ Лены. Codex может сохранить это изменение в Git с подписью «Уточнил ответ ученицы».'],
 ['push','Пуш','пуш(?:а|у|е|ем|и|ей|ами|ах)?|(?:за|от)?пуш(?:ить|ил|ила|или|ите|им|у|ит|ат|ь)|push','Отправка сохранённых версий проекта с компьютера на GitHub или другой сервер.','После пуша файлы уже на GitHub. Чтобы открыть тренажёр по ссылке, ещё нужна публикация сайта.'],
 ['branch','Ветка','(?:основн(?:ой|ую|ая)|главн(?:ой|ую|ая)) ветк(?:и|е|у|а)|ветк(?:а|е|и|у|ой|ах|ам)|main','Отдельная линия изменений проекта. Она позволяет попробовать правки, сохранив рабочую версию.','Главную ветку часто называют main. Из неё Codex может опубликовать тренажёр.'],
 ['root','Корень проекта','корень|корн(?:я|е|ю|ем)','Верхний уровень папки проекта. Здесь лежат файлы, которые видны сразу при её открытии.','В нашем случае index.html должен быть виден сразу, без перехода во вложенную папку.'],
 ['origin','origin','origin','Короткое имя, которым Git обычно обозначает адрес проекта на другом компьютере или сервере.','У нашего тренажёра это может быть адрес репозитория support-chat на GitHub.'],
 ['deploy','Деплой','депло(?:й|я|е|ю|ем|ить)|задеплоить|deploy(?:ment)?','Размещение новой версии проекта там, где ею смогут пользоваться. В нашем случае это публикация сайта.','После публикации можно отправить коллеге ссылку на работающий тренажёр.'],
 ['oauth','Одноразовый код','одноразов(?:ый|ого|ым|ом|ому) код(?:а|ом|е|у)?','Короткий код, который связывает программу на вашем компьютере со входом в браузере.','Введите его только на странице GitHub при входе, который вы сами начали. Никому его не пересылайте.'],
 ['token','Токен доступа','токен(?:ы|а|ов|е|у|ом|ам|ах|ами)?','Секретный ключ, с которым программа выполняет разрешённые действия от вашего имени.','GitHub выдаёт ключ программе GitHub CLI. Не вставляйте его в чат и не сохраняйте в файлах проекта.'],
 ['powershell','PowerShell','PowerShell','Программа, в которой можно давать компьютеру текстовые команды. В Windows она обычно уже установлена.','Здесь вы можете увидеть код, чтобы подтвердить вход в GitHub.'],
 ['terminal','Терминал','терминал(?:а|у|е|ом|ы|ов)?','Окно, в котором программа принимает команды и показывает результат.','Например, при подключении GitHub здесь появляется одноразовый код.'],
 ['private','Приватное окно','приватн(?:ое|ом|ого|ые|ым) ок(?:но|не|на|ном)|режим(?:е)? инкогнито','Отдельное окно браузера, где нет ваших обычных входов на сайты. Его ещё называют окном инкогнито.','Так удобно проверить, сможет ли коллега открыть тренажёр без вашего аккаунта.'],
 ['auth','Авторизация','авторизаци(?:я|и|ю|ей)|авторизоваться|Authorize','Вы разрешаете программе работать от вашего имени в пределах указанных прав.','На странице GitHub проверьте, какому приложению и к чему вы даёте доступ.'],
 ['account','Аккаунт','аккаунт(?:а|е|у|ом|ы|ов|ами|ах)?','Ваша учётная запись в сервисе. К ней привязаны ваши данные и доступы.','Лена вошла с рабочей почтой. В этом аккаунте покупки нет, потому что она купила курс с личной почты.'],
 ['login','Логин','логин(?:а|е|у|ом|ы|ов)?','Имя, по которому сервис узнаёт ваш аккаунт.','На GitHub логин виден в адресе проекта. В ссылке github.com/lena/support-chat это lena.'],
 ['local','Локальная версия','локальн(?:ая|ые|ой|ым|ом|ого|ый|ое|ую|ых|ыми|ым|о)(?: верси(?:я|ю|и|ей))?','Когда говорят «локально», имеют в виду работу на вашем компьютере.','Пока файл открывается только из вашей папки, коллега не сможет открыть его по тому же пути.'],
 ['url','URL','URL','Адрес страницы или файла в интернете.','Чтобы дать ссылку, скопируйте весь адрес из строки браузера.'],
 ['vibe','Вайбкодинг','вайб[-‑]?кодинг(?:а|у|е|ом)?','Способ создавать программы с помощью ИИ. Вы описываете, что должно получиться, проверяете результат и уточняете задачу.','В этом гайде код тренажёра пишет Codex. Вы решаете, какой ответ считать удачным.'],
 ['codex','Codex','Codex|Кодекс(?:а|у|ом|е)?','Помощник OpenAI, который может писать и проверять код, создавать и менять файлы в выбранной папке.','Например, вы присылаете ему сценарий, а он собирает из него тренажёр.'],
 ['gpt','ChatGPT','ChatGPT','Приложение OpenAI, в котором можно общаться с ИИ и работать над проектами.','Для этого упражнения откройте в приложении Codex и выберите папку проекта.'],
 ['ai','ИИ','ИИ|AI','Искусственный интеллект. В гайде так называют программы, которые по вашему запросу могут написать текст или код.','Результат стоит проверить. Например, убедиться, что тренажёр засчитывает только решённую проблему.'],
 ['agent','ИИ-агент','(?:ИИ[-‑ ]|AI[-‑ ])?агент(?:а|ом|ы|у|е|ов|ам|ами)?','Помощник, который может выполнить несколько действий ради поставленной цели.','По одному запросу Codex может создать файл, запустить его и проверить кнопки.'],
 ['brief','Бриф','бриф(?:а|ом|е|ы|ов|у|ам|ами|ах)?','Короткое описание задачи. В нём указано, для кого вы делаете тренажёр, что человек должен освоить и как это проверить.','У нас сотрудник поддержки узнаёт причину проблемы и помогает ученице открыть урок.'],
 ['prompt','Промпт','промп?т(?:а|е|ы|ов|у|ам|ом|ами|ах)?|prompt','Задание, которое вы пишете или диктуете ИИ.','В этом гайде такие задания называются запросами. Их можно скопировать в Codex.'],
 ['better','Better Text','Better Text|better-text','Готовая инструкция для редактирования текста. Помогает сделать фразы короче и понятнее.','Здесь мы с её помощью улучшим реплики и объяснения ошибок.'],
 ['skill','Скилл','скилл?(?:а|у|ом|ы|ов|е|ам|ами|ах)?|skills?(?!\\.md)','Набор инструкций, который можно подключить к Codex и использовать для повторяющихся задач.','Например, подключите Better Text один раз, а затем просите применить его к новым диалогам.'],
 ['archive','ZIP-архив','ZIP[-‑ ]архив(?:а|ом|е|у)?|ZIP|архив(?:а|е|ы|у|ом|ов)?','Файл, в который упаковано несколько файлов или папок. Чтобы работать с ними, архив распаковывают.','В better-text.zip лежат инструкция для Codex и примеры редактуры.'],
 ['guidefile','brief.md','brief\\.md','Текстовый файл с заданием для Codex. Окончание .md означает, что текст записан в формате Markdown.','Файл лежит в папке «Поддержка». Проверить его можно прямо в ответе Codex.'],
 ['skillfile','SKILL.md','SKILL\\.md','Главный файл скилла. В нём написано, когда и как Codex должен применять инструкцию.','Для Better Text это правила редактирования. Рядом с файлом лежит папка с примерами.'],
 ['draft','draft.html','draft\\.html','Черновая версия тренажёра, которую можно открыть в браузере.','В ней удобно проверить логику диалога до того, как вы попросите Codex доработать оформление.'],
 ['index','index.html','index\\.html','Главный файл сайта. Когда вы заходите на сайт, браузер обычно получает эту страницу первой.','В этом упражнении весь тренажёр помещается в один файл index.html. Его и опубликует Codex.'],
 ['html','HTML','HTML','Язык разметки веб-страниц. Он описывает, где на странице заголовок, текст, кнопка или картинка.','Файл с окончанием .html можно открыть в браузере.'],
 ['css','CSS','CSS','Правила оформления веб-страницы. Они задают шрифт, цвета, размеры и расстояния между элементами.','В нашем упражнении эти правила можно хранить в том же файле, что и сам тренажёр.'],
 ['js','JavaScript','JavaScript|JS','Язык программирования, который позволяет странице реагировать на действия пользователя.','Например, показывать ответ Лены после выбора реплики.'],
 ['prototype','Прототип','прототип(?:а|ом|е|у|ы|ов|ах|ами)?','Пробная версия продукта. Её можно показать коллеге, проверить идею и решить, что доработать.','В нашем прототипе сотрудник дважды выбирает, что ответить клиенту.'],
 ['wireframe','Вайрфрейм','ва[йи]рфрейм(?:а|у|ом|е|ы|ов)?|wireframe','Схематичный макет экрана. На нём видно, где находятся текст и кнопки.','В таком макете можно проверить порядок действий до работы над цветами и шрифтами.'],
 ['lib','Библиотека компонентов','библиотек(?:а|и|е|у|ой) компонент(?:ов|а)?','Коллекция готовых элементов интерфейса. Их можно взять для своего проекта.','Например, в Bootstrap можно найти готовый индикатор для двух шагов диалога.'],
 ['component','Компонент','компонент(?:а|у|ом|е|ы|ов|ам|ах|ами)?','Готовая часть интерфейса, которую можно встроить в свой проект.','У тренажёра таким элементом будет полоска, которая показывает текущий шаг.'],
 ['bootstrap','Bootstrap','Bootstrap','Библиотека готовых элементов для сайтов. В ней есть кнопки, меню и индикаторы.','Вы даёте Codex ссылку на нужный элемент и объясняете, как он должен работать.'],
 ['progress','Индикатор Progress','progress-bar|Progress|индикатор(?:а|е|ом|у|ы|ов)?(?: этапов)?','Полоска, которая показывает, как далеко человек продвинулся.','В нашем чате первый шаг заполняет половину полоски, второй — всю. Это номер шага, а не оценка.'],
 ['framework','Фреймворк','фреймворк(?:а|у|ом|е|и|ов|ах)?','Готовая структура, которая помогает решить задачу по определённым правилам.','В методике это может быть порядок проектирования урока, в разработке — основа приложения.'],
 ['stack','Стек','стек(?:а|у|ом|е|и|ов)?','Набор инструментов или подходов, которые используют вместе.','Например, HTML задаёт устройство страницы, CSS отвечает за вид, JavaScript — за действия.'],
 ['smoke','Смоук-тест','смоук[-‑ ]?тест(?:а|ы|у|е|ов|ом|ам)?|smoke[- ]?test','Быстрая проверка, что самые важные функции работают.','Откройте тренажёр, ответьте Лене и попробуйте начать заново.'],
 ['autotest','Автотест','автотест(?:а|ы|ов|е|у|ом|ами|ах)?','Проверка, которую программа выполняет сама. Она повторяет действия и сравнивает результат с ожидаемым.','Например, Codex может проверить, что после ошибки сотрудник сможет ответить ещё раз.'],
 ['agentation','Agentation','Agentation','Инструмент, с помощью которого можно оставить замечание прямо на элементе страницы.','Например, показать Codex, какая именно кнопка перекрывает текст на телефоне.'],
 ['server','Сервер','сервер(?:а|е|ы|ов|у|ом|ах)?','Компьютер или программа, которая принимает запросы и отправляет данные в ответ.','В нашем упражнении диалог работает прямо в браузере. Для его логики отдельный сервер не нужен.'],
 ['api','API','API','Способ, с помощью которого одна программа может попросить другую выполнить действие.','Например, через API GitHub программа может создать репозиторий.'],
 ['db','База данных','баз(?:а|е|у|ой|ы) данных','Место, где программа хранит записи и может быстро находить нужную.','Например, результаты тренировок разных сотрудников. В этом примере их не собираем.'],
 ['oauthprogram','OAuth','OAuth','Способ дать программе доступ к сервису, не передавая ей свой пароль.','Вы подтверждаете вход на сайте GitHub и видите, какие права получит программа.'],
 ['build','Сборка сайта','сборк(?:а|е|и|у|ой)(?: сайт(?:а|у))?','Подготовка работающей версии из файлов проекта.','Например, Codex может собрать из сценария и оформления один файл с тренажёром.']
];
glossaryWords.push(
 ['dialog','Диалоговый тренажёр','диалогов(?:ый|ого|ому|ом|ым) тренаж[ёе]р(?:а|у|е|ом)?','Учебная переписка, в которой вы выбираете ответ и видите, как на него реагирует собеседник.','Здесь новичок из поддержки помогает Лене открыть урок. Если не вышло, можно попробовать другой ответ.'],
 ['workshop','Воркшоп','воркшоп(?:а|е|у|ом|ы|ов)?','Практическое занятие, на котором ведущий показывает, как решить задачу.','На нашем воркшопе мы собирали тренажёр для магазина. В этом гайде вы сможете повторить приёмы на примере поддержки.'],
 ['browser','Браузер','браузер(?:е|а|у|ом|ы|ов|ах)?','Программа для просмотра сайтов. Например, Chrome, Safari или Firefox.','В браузере можно открыть и файл на вашем компьютере, и тренажёр по ссылке.'],
 ['request','Запрос к ИИ','запрос(?:а|е|у|ом|ы|ов|ах|ами)?','Задание, которое вы даёте ИИ. Его ещё называют промптом.','В гайде есть готовые запросы. Нажмите «Скопировать запрос» и вставьте текст в чат Codex.'],
 ['license','Лицензия','лицензи(?:я|ю|ей|и|онное соглашение)','Условия, на которых автор разрешает использовать свой код, шрифт или изображение.','У готового компонента могут быть требования к тому, что сохранить в файле при публикации.'],
 ['publish','Публикация','публикаци(?:я|и|ей|ю)','Размещение тренажёра на сайте, чтобы его можно было открыть по ссылке.','В этом гайде публикацией займётся Codex. Вы проверите ссылку в приватном окне.'],
 ['unzip','Распаковать архив','распаковать|распакуй(?:те)?|распакова[нл](?:а|ы|о|и)?','Достать файлы из архива, чтобы ими можно было пользоваться как обычной папкой.','Здесь достаточно положить архив в папку «Поддержка». Распаковать его можно поручить Codex.']
);
const lexicon=(()=>{
 const words=new Map(glossaryWords.map(r=>[r[0],r]));
 const rule='(?:https?://|www\\.)[^\\s<>]+|(?:github\\.com|github\\.io)/[^\\s<>]+|(?:gh auth login|git remote -v)\\b[^\\n]*|\\bgh api\\b|(?:[.\\w-]+/)+[.\\w-]+|better-text\\.zip|\\.progress(?:-bar)?';
 const candidates=new RegExp(rule+'|'+glossaryWords.map(r=>'('+r[2]+')').join('|'),'giu');
 const edge=/[\p{L}\p{N}_\-/.]/u;
 const touch=window.matchMedia('(max-width: 700px), (pointer: coarse)');
 const tip=document.createElement('div'),sheet=document.createElement('dialog');
 tip.id='word-tip';tip.setAttribute('role','tooltip');tip.hidden=true;tip.className='definitionBox';
 sheet.id='word-sheet';sheet.setAttribute('aria-labelledby','word-heading');sheet.setAttribute('aria-describedby','word-description');
 document.body.append(tip,sheet);
 let active,leaving,guardFocus=false;
 const showWord=(id,simple=false)=>{
  const [,word,,meaning,example]=words.get(id);
  return `<div class="wordTitle"><strong${simple?' id="word-heading"':''}>${safe(word)}</strong>${simple?`<button type="button" class="dismissWord" aria-label="Закрыть определение" autofocus>${ico('close')}</button>`:''}</div><div${simple?' id="word-description"':''}><p>${safe(meaning)}</p><p class="wordExample">${safe(example)}</p></div>`
 };
 function list(ok){
  if(filter!=='Словарь'&&!(filter==='Все'&&needle.trim()))return '';
  const xs=glossaryWords.filter(([id,w,rx,d,e])=>ok(w+' '+d+' '+e+' '+(id==='git'?'гит':id==='github'?'гитхаб гит':id==='push'?'запушить push':id==='commit'?'commit':id==='repo'?'репо репозитория репозитории репозиторием':id==='cli'?'gh':'').trim())||ok(w));
  if(!xs.length)return '';
  xs.sort((a,b)=>a[1].localeCompare(b[1],'ru'));
  return `<section class="resource dictionaryList" data-no-words><h3>Словарь</h3><div class="wordList">${xs.map(([id,w])=>`<button type="button" data-word="${id}" class="dictLink">${safe(w)}</button>`).join('')}</div></section>`
 }
 function annotate(root){
  if(!root||root.closest('.definitionBox,#word-sheet'))return;
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const items=[];
  for(let n; n=walk.nextNode();){
   const el=n.parentElement;
   if(!n.nodeValue.trim()||el.closest('a,button,input,label,textarea,select,script,style,svg,.wordTerm,[data-no-words],summary,.tag,.over,.tagline,.urlRow,.tty,.noWords,.sampleHead,.prompt .between,.howfar,.quietFoot,.pathName,.folderArt,.brand,.filters,.nav,.meta,.oneline,.ownResult .papertext,.finalPage .papertext'))continue;
   if(!el.closest('.stage,.library,#modal'))continue;
   items.push(n)
  }
  // Prefer prose over headings and examples. Every prompt remains one unaltered text when copied.
  const scopes=new WeakMap();
  function priority(el){return el.closest('h1,h2,h3,h4')?3:el.closest('figure:not(.textpanel)')?2:el.closest('.ink,pre,.rescue')?1:0}
  items.sort((a,b)=>priority(a.parentElement)-priority(b.parentElement));
  for(const node of items){
   const el=node.parentElement,scope=el.closest('.detailsBody,.explain,.papertext,.fullText,.rescue,pre,.stage,#modal,.resource')||root;
   let touched=scopes.get(scope);if(!touched){touched=new Set();scopes.set(scope,touched)}
   const str=node.nodeValue,fragment=document.createDocumentFragment();
   let pos=0;
   for(const hit of str.replace(/[\u00a0\u202f]/g,' ').matchAll(candidates)){
    const index=hit.findIndex((v,i)=>i&&v!==undefined)-1;
    if(index<0)continue;
    const id=glossaryWords[index][0],start=hit.index,last=start+hit[0].length;
    if(touched.has(id))continue;
    if(start>0&&edge.test(str[start-1])||last<str.length&&edge.test(str[last])&&!(str[last]==='.'&&!/[\p{L}\p{N}]/u.test(str[last+1]||'')))continue;
    if(id==='request'&&el.closest('.ink,pre,.rescue'))continue;
    if(id==='account'&&el.closest('.bubble,.accountRow,.contextTip'))continue;
    if(el.closest('h1,h2,h3,h4')&&el.closest('.stage')?.querySelector('[data-word="'+id+'"]'))continue;
    if(el.closest('.inset:not(.textpanel)')&&el.closest('.stage')?.querySelector('.explain [data-word="'+id+'"]'))continue;
    const t=document.createElement('span');
    t.className='wordTerm';t.setAttribute('role','button');t.tabIndex=0;
    t.dataset.word=id;t.textContent=str.slice(start,last);t.setAttribute('aria-label',hit[0]+'. Открыть пояснение');
    if(touch.matches)t.setAttribute('aria-haspopup','dialog');
    fragment.append(document.createTextNode(str.slice(pos,start)),t);pos=last;touched.add(id);
   }
   if(pos){fragment.append(document.createTextNode(str.slice(pos)));node.replaceWith(fragment)}
  }
 }
 function close(){
  clearTimeout(leaving);
  if(!active)return;
  const previous=active;active=null;
  previous.removeAttribute('aria-describedby');previous.removeAttribute('data-open');
  tip.hidden=true;
  if(sheet.open){guardFocus=true;sheet.close();guardFocus=false}
  if(tip.parentNode!==document.body)document.body.append(tip)
 }
 function later(){clearTimeout(leaving);leaving=setTimeout(()=>{if(!sheet.open&&!tip.matches(':hover')&&!active?.matches(':hover'))close()},140)}
 function desktop(el,point){
  if(el===active&&!tip.hidden){clearTimeout(leaving);return}
  close();active=el;el.dataset.open='true';
  const owner=el.closest('dialog[open]')||document.body;
  owner.appendChild(tip);tip.innerHTML=showWord(el.dataset.word);typograph(tip);
  tip.style.left='0px';tip.style.top='0px';tip.hidden=false;
  const boxes=[...el.getClientRects()];
  const box=point&&boxes.find(r=>point.clientY>=r.top&&point.clientY<=r.bottom)||boxes[0]||el.getBoundingClientRect();
  const tw=tip.offsetWidth,th=tip.offsetHeight,height=window.innerHeight,width=document.documentElement.clientWidth;
  const left=Math.round(Math.max(12,Math.min(box.left+box.width/2-tw/2,width-tw-12)));
  const top=box.top>=th+22?box.top-th-10:box.bottom+10;
  tip.style.left=left+'px';tip.style.top=Math.round(Math.min(height-th-10,Math.max(10,top)))+'px';
  el.setAttribute('aria-describedby',tip.id)
 }
 function openSheet(el){
  close();active=el;el.dataset.open='true';sheet.innerHTML=showWord(el.dataset.word,true);
  typograph(sheet);sheet.showModal();sheet.scrollTop=0
 }
 const which=target=>target?.closest?.('[data-word]');
 document.addEventListener('pointerover',e=>{
  if(touch.matches||e.pointerType==='touch'||sheet.open)return;
  if(tip.contains(e.target)){clearTimeout(leaving);return}
  const el=which(e.target);if(el)desktop(el,e)
 });
 document.addEventListener('pointerout',e=>{
  if(active&&!sheet.open&&(which(e.target)===active||tip.contains(e.target))){
   if(e.relatedTarget&&e.relatedTarget instanceof Node&&(tip.contains(e.relatedTarget)||active.contains(e.relatedTarget)))return;
   later()
  }
 });
 document.addEventListener('focusin',e=>{
  const el=which(e.target);if(!el||guardFocus||touch.matches||sheet.open)return;
  if(el.matches(':focus-visible'))desktop(el)
 });
 document.addEventListener('focusout',e=>{if(active&&!sheet.open&&e.target===active)close()});
 document.addEventListener('pointerdown',e=>{
  if(!active||sheet.open)return;
  if(!tip.contains(e.target)&&which(e.target)!==active)close()
 },true);
 document.addEventListener('click',e=>{
  if(sheet.open){
   const b=sheet.getBoundingClientRect();
   if(e.target.closest('.dismissWord')||e.target===sheet&&(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right))close();
   return
  }
  const el=which(e.target);
  if(!el)return;
  if(!window.getSelection()?.isCollapsed&&window.getSelection()?.containsNode(el,true))return;
  if(touch.matches||e.pointerType==='touch')openSheet(el);else desktop(el,e)
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&active){e.preventDefault();e.stopPropagation();close();return}
  if(e.key==='Tab'&&active&&!sheet.open)close();
  const el=which(e.target);
  if(!el||el.tagName==='BUTTON'||!['Enter',' '].includes(e.key))return;
  e.preventDefault();if(!e.repeat){if(touch.matches)openSheet(el);else desktop(el)}
 },true);
 sheet.addEventListener('cancel',e=>{e.preventDefault();close()});
 sheet.addEventListener('close',()=>{if(!sheet.open&&active&&tip.hidden)close()});
 document.addEventListener('scroll',e=>{if(active&&!sheet.open&&!tip.contains(e.target))close()},true);
 document.addEventListener('toggle',e=>{if(active&&e.target.tagName==='DETAILS'&&!e.target.open&&e.target.contains(active))close()},true);
 document.addEventListener('close',e=>{if(e.target.id==='modal'&&active&&!active.isConnected)close()},true);
 window.addEventListener('blur',()=>{if(!sheet.open)close()});
 window.addEventListener('resize',()=>{if(!sheet.open)close()});
 window.addEventListener('pagehide',close);
 return {annotate,close,list}
})();

function downloadFile(id){
 const [name,type,url]=files[id];
 if(id==='cash')saveBlob(unpack(id),name,type);
 else{const node=document.createElement('a');node.href=url;node.download=name;document.body.appendChild(node);node.click();node.remove()}
}
function promptBox2(k,text){texts[k]=()=>text;return `<div class="rescue"><p>${safe(text)}</p>${shortCopy(k,'Скопировать')}</div>`}

function openInfo(t,b){
 lexicon.close();
 $('#modal').classList.remove('showDemo');modal(t,b);$('#modal h3').id='modalHeading';$('#modal').scrollTop=0;typograph($('#modal'));lexicon.annotate($('#modal'))
}
function searchHint(){
 const input=$('#search');
 if(!input)return;
 input.dataset.general ||= input.placeholder;
 input.placeholder=filter==='Словарь'?'Например, Git, коммит или репозиторий':input.dataset.general;
 input.setAttribute('aria-label',filter==='Словарь'?'Поиск по словарю':'Поиск по материалам')
}
function show(k){
 lexicon.close();
 if($('#modal').open)$('#modal').close();
 if(k!=='home'&&k!=='materials'){st.last=k;if(!st.seen.includes(k))st.seen.push(k);save()}
 const m=k==='materials';
 if(m&&location.hash==='#glossary'){filter='Словарь';needle=''}
 else if(m&&filter==='Словарь'){filter='Все';needle=''}
 const item=(url,icon,t,active)=>a('#'+url,ico(icon)+t,active?'active':'');
 $('header').innerHTML=`<div class="wrap"><a class="brand" href="#home" aria-label="Резиденция обучения. На главную"><img alt="Резиденция обучения" src="${assets.logo}"></a><nav class="nav" aria-label="Разделы">${item(last(),'book','Практика',!m)}${item('materials','folder','Материалы',m)}</nav></div>`;
 $('#content').innerHTML=m?current(k):`<div class="wrap lesson ${k==='home'?'cover':''}" data-page="${k}">${k==='home'?'':track(k)}${current(k)}${foot(k)}</div>`;
 document.title=($('h1')?.innerText||'Первый тренажёр').replaceAll('\n',' ')+' — Резиденция обучения';
 if(m)searchHint();
 if(k==='component')choose('1');typograph($('#content'));lexicon.annotate($('#content'));window.scrollTo(0,0);
}
function move(k){if(part()===k)show(k);else location.hash=k}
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
 if(hash.startsWith('#')&&hash!=='#content'&&hash.slice(1)===k){if($('#modal').open)$('#modal').close();window.scrollTo(0,0)}
 }
 if(!target)return;
 const [action,id]=target.dataset.action.split(':');
 switch(action){
 case 'close':lexicon.close();$('#modal').close();break;
 case 'help':openInfo(...helpHere(k));break;
 case 'map':openInfo('План практики',mapMarkup());break;
 case 'file':{
  downloadFile(id);
  if(id==='better'&&k==='skill')move('move');
  break
 }
 case 'copy':copy(prompts[id][1],target);break;
 case 'sendcopy':case 'recopy':toBoard(id,action==='sendcopy',target);break;

 case 'vote':st.choice=id;save();show(k);$('#content').focus({preventScroll:true});break;
 case 'demo':demo(id);break;
 case 'demoTab':setDemo(id);break;
 case 'pick':choose(id);break;
 case 'fullprompt':openInfo('Запрос для Codex',`<p class="fullText noTypo">${safe(jobs[id][2])}</p>`+actions(btn('sendcopy:'+id,'Скопировать запрос','btn solid','copy')));break;
 case 'editlink':st.site='';save();show('finish');$('#address').focus();break;
 case 'newstart':st.choice='';st.site='';st.seen=[];save();move('why');break;
 case 'all':case 'filter':lexicon.close();filter=action==='all'?'Все':categories[Number(id)];if(action==='all'){$('#search').value='';needle=''}
 if(filter==='Словарь'||location.hash==='#glossary'){
  try{history.replaceState(history.state,'',filter==='Словарь'?'#glossary':'#materials')}catch{}
 }
 searchHint();
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter?'true':'false'));$('#results').innerHTML=resources();typograph($('#results'));lexicon.annotate($('#results'));break;
 }
});
document.addEventListener('input',e=>{

 if(e.target.id==='address')$('#linkError').textContent='';
 if(e.target.id==='mine'){st.fields[e.target.name]=e.target.value;$('#warn').textContent='';save()}
 if(e.target.id==='search'){lexicon.close();needle=e.target.value;$('#results').innerHTML=resources();typograph($('#results'));lexicon.annotate($('#results'))}
});
document.addEventListener('submit',e=>{

 if(e.target.id==='delivery'){e.preventDefault();inspectLink();return}
 if(e.target.id!=='personal')return;e.preventDefault();
 const f=$('#mine');
 if(!f.value.trim()){$('#warn').textContent='Напишите хотя бы одну фразу.';f.focus();return}
 st.fields[f.name]=f.value.trim();save();move(e.target.dataset.next);
});
window.addEventListener('hashchange',()=>{show(part());$('#content').focus({preventScroll:true})});
if('scrollRestoration'in history)history.scrollRestoration='manual';
show(part());
