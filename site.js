const $=s=>document.querySelector(s)
const icons={
chip:'M5 3.5h14q1.5 0 1.5 1.5v14q0 1.5-1.5 1.5H5q-1.5 0-1.5-1.5V5q0-1.5 1.5-1.5M8 1v2m4-2v2m4-2v2M8 21v2m4-2v2m4-2v2M1 8h2m-2 4h2m-2 4h2M21 8h2m-2 4h2m-2 4h2M13.6 6.5 8 13h4l-1.4 4.5L16 11h-4z',
phone:'M6 3H3q-1 0-1 2c1 9 8 16 17 17q2 0 2-2v-3l-5-2-2 2q-5-2-7-7l2-2-2-5z',
wa:'M3 21l1.3-4.7A9.5 9.5 0 1 1 8 20Z M8 7.5q-2 2 1 6t6 3l1.3-1.5-3-1.5-1 1q-2-1-3-3l1-1-1.5-3Z',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l6 6M6 11h2l2-4 2 7 1-3h2',
home:'M2 10l10-8 10 8M5 9v12h5v-7h4v7h5V9',
shield:'M12 2q5 3 9 3c0 9-2 13-9 17C5 18 3 14 3 5q4 0 9-3zM8 12l3 3 5-6',
fan:'M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M10 11Q2 2 13 2q5 0 0 8M13 10q9-8 9 3 0 5-8 0M14 13q8 9-3 9-5 0 0-8M11 14Q2 22 2 11q0-5 8 0',
win:'M3 5l18-3v20L3 19zM11 4v16M3 12h18',screen:'M2 4h20v13H2zM12 17v4m-5 0h10',battery:'M2 6h17v12H2zM22 10v4M6 10v4m4-4v4',
tool:'M21 5a6 6 0 0 1-7 8L6 21a2 2 0 0 1-3-3l8-8a6 6 0 0 1 8-7l-5 4 3 3z',
ig:'M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M17.5 6.5h.1',
pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('.brand').forEach(a=>a.innerHTML=icon('chip')+'<span>Rem<em>Service</em></span>')
const wa=(msg='Хочу уточнить стоимость ремонта.')=>'https://wa.me/77067415919?text='+encodeURIComponent('Здравствуйте! '+msg)
const phone='tel:+77067415919'
document.querySelector("#call").setAttribute("aria-label","Позвонить +7 706 741 59 19");document.querySelector("#call").href=phone
$('#call').innerHTML=icon('phone')+'+7 706 741 59 19'
$('#primary').href=wa()
$('#primary').innerHTML=icon('wa')+'Написать в WhatsApp'
$('#secondary').href='#prices'
$('#secondary').textContent='Услуги и цены'
$('.features').innerHTML=[['search','Бесплатная диагностика','При ремонте техники'],['home','Выезд на дом','По Шымкенту'],['shield','Гарантия','На все виды работ']].map(([i,a,b])=>'<div class="feature">'+icon(i)+'<div><b>'+a+'</b><p>'+b+'</p></div></div>').join('')
const services=[
['search','Диагностика при ремонте','0 ₸','Проверим устройство и выясним причину неисправности. Если ремонт не потребуется, заранее уточните стоимость проверки.'],
['fan','Чистка и замена термопасты','от 2 500 ₸','Очистим от пыли вентиляторы и радиаторы, заменим термопасту. Подходит, если устройство греется и сильно шумит.'],
['win','Установка Windows и драйверов','от 2 000 ₸','Установим систему и драйверы для вашего оборудования. Если нужно сохранить файлы или установить дополнительные программы, сообщите об этом заранее.'],
['chip','Апгрейд ПК и ноутбуков','от 2 500 ₸','Подберём совместимый SSD или оперативную память и установим в устройство. Возможность замены видеокарты уточняйте по модели.'],
['screen','Замена экрана ноутбука','от 2 000 ₸','Подберём и установим матрицу. Для подбора пришлите точную модель ноутбука и фото повреждения.'],
['battery','Замена батареи или клавиатуры','от 1 500 ₸','Заменим изношенный аккумулятор или неисправную клавиатуру. Стоимость работы зависит от конструкции ноутбука.'],
['tool','Пайка и сложный ремонт','После диагностики','Проверим плату и определим, какие компоненты можно восстановить или заменить.']]
services.forEach(([i,name,price,desc])=>$('#prices').insertAdjacentHTML('beforeend','<details><summary>'+icon(i)+name+'<em>'+price+'</em></summary><p>'+desc+'</p><a href="'+wa('Меня интересует услуга «'+name+'». Можно записаться?')+'">Уточнить в WhatsApp</a></details>'))
$('#contacts').innerHTML=$('#primary').outerHTML.replace('id="primary"','')+'<a class="btn dark" href="'+phone+'">'+icon('phone')+'+7 706 741 59 19</a>'
$('#social').innerHTML='<a href="https://www.instagram.com/remservice_nout.shym/">'+icon('ig')+'@Remservice_nout.shym</a><a href="https://2gis.kz/shymkent/geo/22659371323739123/69.586681,42.323581">'+icon('pin')+'Открыть в 2ГИС</a>'
function toggle(open){$('#nav').classList.toggle('show',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('show'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
