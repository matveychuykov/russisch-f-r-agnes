"""Builds <site-dir>/welt.json: places of the „Welt“ tab (scene with choices, words for the mini game, a person to chat with).
Stress marks are added like everywhere else. Usage: python3 tools/build_welt.py <site-dir> <path-to-russian-dictionary>
Choice: [russian, ok, feedback_de] – several choices may be right; feedback explains a wrong one."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import stress, buehnen

P = [
 dict(id='cafe', ru='Кафе́ «Ёлка»', name='Café „Ёлка“', icon='☕', cost=0, lvl='A1', x=50, y=28,
  who='Ольга', role='Kellnerin im Café', persona='Olga, 25, freundliche Kellnerin in einem gemütlichen Café in Moskau. Sie empfiehlt gern Kuchen und plaudert über das Wetter und die Stadt.',
  scene=[
   ['Здравствуйте! Что вы будете?', 'Guten Tag! Was nehmen Sie?', [
     ['Мне, пожалуйста, капучи́но.', 1, ''],
     ['Я капучи́но.', 0, 'Das klingt wie „Ich bin ein Cappuccino“ 😄 Bestellen: „Мне, пожалуйста, …“ (mir bitte …).'],
     ['Спасибо, до свидания.', 0, 'Damit verabschiedest du dich – du willst aber bestellen.']]],
   ['С молоком или без?', 'Mit Milch oder ohne?', [
     ['С молоком, пожалуйста.', 1, ''],
     ['Без молоком.', 0, 'Nach без steht der Genitiv: без молока.'],
     ['Молоко нет.', 0, '„Kein …“ wäre нет + Genitiv (молока нет). Hier passt: С молоком / Без молока.']]],
   ['Что-нибудь ещё? У нас вкусные сырники.', 'Noch etwas? Wir haben leckere Syrniki (Topfenlaibchen).', [
     ['Да, давайте два сырника.', 1, ''],
     ['Да, два сырники.', 0, 'Nach два steht Genitiv Singular: два сырника.'],
     ['Нет, спасибо, я не голодный.', 0, 'Als Frau sagst du: я не голодная.']]],
   ['Здесь или с собой?', 'Hier oder zum Mitnehmen?', [
     ['Здесь, пожалуйста.', 1, ''],
     ['С собой, пожалуйста.', 1, ''],
     ['Где туалет?', 0, 'Gute Frage – aber sie wollte wissen: hier (здесь) oder zum Mitnehmen (с собой)?']]],
   ['С вас пятьсот рублей. Картой или наличными?', 'Das macht 500 Rubel. Mit Karte oder bar?', [
     ['Картой, пожалуйста.', 1, ''],
     ['Карта.', 0, 'Womit? → Instrumental: картой.'],
     ['Пятьсот, спасибо!', 0, 'Sie fragt nach der Zahlungsart: картой oder наличными.']]]],
  words=[['кофе', 'Kaffee'], ['чай', 'Tee'], ['молоко', 'Milch'], ['сахар', 'Zucker'], ['торт', 'Torte'], ['счёт', 'Rechnung'],
         ['чашка', 'Tasse'], ['вода', 'Wasser'], ['сок', 'Saft'], ['меню', 'Speisekarte'], ['вкусный', 'lecker'], ['официантка', 'Kellnerin'],
         ['пирожное', 'Törtchen'], ['ложка', 'Löffel'], ['салфетка', 'Serviette'], ['стакан', 'Glas'], ['завтрак', 'Frühstück'], ['обед', 'Mittagessen'], ['булочка', 'Semmel'], ['мороженое', 'Eis'], ['лимон', 'Zitrone'], ['горячий', 'heiß'], ['холодный', 'kalt'], ['сладкий', 'süß']]),
 dict(id='markt', ru='Ры́нок', name='Markt', icon='🥕', cost=0, lvl='A1', x=36, y=46,
  who='Тётя Галя', role='Marktfrau', persona='Tante Galja, 60, laute und herzliche Marktfrau, verkauft Gemüse, Obst und Honig vom eigenen Garten. Sie lobt ihre Ware übertrieben und nennt alle „девушка“ oder „дорогая“.',
  scene=[
   ['Девушка, подходи́те! Помидоры свежие!', 'Junge Frau, kommen Sie! Frische Tomaten!', [
     ['Сколько стоя́т помидоры?', 1, ''],
     ['Сколько стоит помидоры?', 0, 'помидоры ist Plural → стоят.'],
     ['Я помидор.', 0, 'Das heißt „Ich bin eine Tomate“ 🍅']]],
   ['Двести рублей за килограмм.', '200 Rubel pro Kilo.', [
     ['Дайте, пожалуйста, килограмм.', 1, ''],
     ['Дорого! А дешевле можно?', 1, ''],
     ['Дайте один килограмма.', 0, 'Nach один steht der Nominativ: один килограмм.']]],
   ['Что-нибудь ещё? Огурцы, я́блоки, мёд?', 'Noch etwas? Gurken, Äpfel, Honig?', [
     ['И ещё три яблока, пожалуйста.', 1, ''],
     ['И ещё три яблоки.', 0, 'Nach три steht Genitiv Singular: три яблока.'],
     ['Нет, огурцы.', 0, 'Unklar 🙂 Wenn du Gurken willst: Да, огурцы, пожалуйста.']]],
   ['Вам пакет нужен?', 'Brauchen Sie ein Sackerl?', [
     ['Нет, спасибо, у меня есть сумка.', 1, ''],
     ['Нет, у меня есть сумку.', 0, 'Nach у меня есть steht der Nominativ: сумка.'],
     ['Да, пакета.', 0, 'Einfach: Да, пакет, пожалуйста.']]],
   ['Всё вместе — триста пятьдесят.', 'Alles zusammen 350.', [
     ['Вот, пожалуйста. Спасибо!', 1, ''],
     ['Вот четыреста, сдачи не надо!', 1, ''],
     ['Триста пятьдесят что?', 0, 'Rubel natürlich 😉']]]],
  words=[['рынок', 'Markt'], ['помидор', 'Tomate'], ['огурец', 'Gurke'], ['яблоко', 'Apfel'], ['мёд', 'Honig'], ['картошка', 'Erdäpfel'],
         ['килограмм', 'Kilo'], ['дорого', 'teuer'], ['дёшево', 'billig'], ['пакет', 'Sackerl'], ['сумка', 'Tasche'], ['свежий', 'frisch'],
         ['груша', 'Birne'], ['лук', 'Zwiebel'], ['морковь', 'Karotte'], ['капуста', 'Kraut'], ['ягода', 'Beere'], ['клубника', 'Erdbeere'], ['виноград', 'Weintrauben'], ['яйцо', 'Ei'], ['сыр', 'Käse'], ['хлеб', 'Brot'], ['рыба', 'Fisch'], ['продавец', 'Verkäufer']]),
 dict(id='bahnhof', ru='Вокза́л', name='Bahnhof', icon='🚉', cost=20, lvl='A2', x=62, y=42,
  who='Кассир', role='Mann an der Bahnhofskassa', persona='Ein etwas müder, aber korrekter Kassier am Leningrader Bahnhof in Moskau. Er verkauft Zugtickets, fragt nach Datum, Platz und Pass und erklärt Abfahrtszeiten.',
  scene=[
   ['Следующий! Куда едете?', 'Der Nächste! Wohin fahren Sie?', [
     ['В Санкт-Петербург, пожалуйста.', 1, ''],
     ['В Санкт-Петербурге.', 0, 'Wohin? → в + Akkusativ: в Санкт-Петербург. (в Петербурге heißt „wo“.)'],
     ['Из Москвы.', 0, 'Er fragt, wohin – nicht woher.']]],
   ['На какое число?', 'Für welches Datum?', [
     ['На пятницу, на утро.', 1, ''],
     ['В пятницу утро.', 0, '„Für Freitag, für morgens“: на пятницу, на утро.'],
     ['Сегодня пятница.', 0, 'Das heißt „Heute ist Freitag“.']]],
   ['Есть поезд в девять тридцать. Вам место у окна?', 'Es gibt einen Zug um 9:30. Möchten Sie einen Fensterplatz?', [
     ['Да, у окна, пожалуйста.', 1, ''],
     ['Да, у окно.', 0, 'Nach у steht der Genitiv: у окна.'],
     ['Окно открыто?', 0, '„Ist das Fenster offen?“ – er fragt nach dem Platz.']]],
   ['Туда и обратно?', 'Hin und zurück?', [
     ['Нет, только туда.', 1, ''],
     ['Да, туда и обратно.', 1, ''],
     ['Обратно туда.', 0, 'Umgekehrt: туда и обратно = hin und zurück.']]],
   ['Пять тысяч рублей. Ваш паспорт, пожалуйста.', '5000 Rubel. Ihren Pass, bitte.', [
     ['Вот мой паспорт.', 1, ''],
     ['Вот моя паспорт.', 0, 'паспорт ist männlich → мой паспорт.'],
     ['У меня нет паспорт.', 0, 'Nach нет steht der Genitiv: нет паспорта – und ohne Pass gibt es keinen Fahrschein 😉']]]],
  words=[['вокзал', 'Bahnhof'], ['поезд', 'Zug'], ['билет', 'Fahrschein'], ['касса', 'Kassa'], ['место', 'Platz'], ['окно', 'Fenster'],
         ['туда', 'hin'], ['обратно', 'zurück'], ['паспорт', 'Pass'], ['вагон', 'Waggon'], ['платформа', 'Bahnsteig'], ['расписание', 'Fahrplan'],
         ['отправление', 'Abfahrt'], ['прибытие', 'Ankunft'], ['пассажир', 'Fahrgast'], ['чемодан', 'Koffer'], ['опоздание', 'Verspätung'], ['купе́', 'Abteil'], ['проводник', 'Schaffner'], ['остановка', 'Haltestelle'], ['рюкзак', 'Rucksack'], ['туалет', 'Toilette'], ['электричка', 'Regionalzug'], ['по́лка', 'Liegeplatz']]),
 dict(id='datscha', ru='Да́ча у ба́бушки', name='Datscha bei Oma', icon='🏡', cost=40, lvl='A2', x=14, y=60,
  who='Бабушка Нина', role='Oma auf der Datscha', persona='Oma Nina, 78, lebt im Sommer auf ihrer Datscha. Sie will alle füttern, fragt neugierig nach Uni, Freund und Hochzeit, erzählt von ihrem Garten und ihren Gurken.',
  scene=[
   ['Ой, вну́ченька приехала! Проходи, проходи! Голодная?', 'Oh, mein Enkelkind ist da! Komm rein! Hast du Hunger?', [
     ['Да, очень голодная!', 1, ''],
     ['Нет, спасибо, я уже поела.', 0, 'Bei der Oma gibt es kein „Nein“ – sie füttert dich trotzdem 😄'],
     ['Да, очень голодный!', 0, 'Als Frau: голодная.']]],
   ['Садись! Будешь борщ или пельмени?', 'Setz dich! Magst du Borschtsch oder Pelmeni?', [
     ['Пельмени, пожалуйста!', 1, ''],
     ['И то и другое!', 1, ''],
     ['Я буду пельменей.', 0, 'буду + Akkusativ: пельмени.']]],
   ['Ешь, ешь! Ты такая худенькая. Как дела в университете?', 'Iss, iss! Du bist so dünn. Wie läuft es an der Uni?', [
     ['Всё хорошо, я много учусь.', 1, ''],
     ['Всё хорошо, я много учу.', 0, 'учить braucht ein Objekt (учу слова). Allgemein „lernen, studieren“ = учиться: я много учусь.'],
     ['Университет хорошо.', 0, '„Die Uni gut“ – besser: Всё хорошо, спасибо.']]],
   ['А мальчик у тебя есть?', 'Und hast du einen Freund?', [
     ['Есть! Его зовут Матве́й.', 1, ''],
     ['Бабушка, ну хватит!', 1, ''],
     ['Да, у меня есть мальчика.', 0, 'у меня есть + Nominativ: мальчик.']]],
   ['Возьми с собой банку варенья!', 'Nimm ein Glas Marmelade mit!', [
     ['Спасибо, бабушка! Ты лучшая!', 1, ''],
     ['Спасибо, бабушка! Ты лучший!', 0, 'бабушка ist weiblich: ты лучшая.'],
     ['Нет, не надо.', 0, 'Oma lässt dich nicht ohne Marmelade gehen 😄']]]],
  words=[['бабушка', 'Oma'], ['дача', 'Datscha'], ['сад', 'Garten'], ['борщ', 'Borschtsch'], ['пельмени', 'Pelmeni'], ['варенье', 'Marmelade'],
         ['огород', 'Gemüsegarten'], ['банка', 'Glas'], ['голодный', 'hungrig'], ['вну́чка', 'Enkelin'], ['пирог', 'Kuchen'], ['баня', 'Sauna'],
         ['дрова', 'Brennholz'], ['грядка', 'Beet'], ['лопата', 'Schaufel'], ['ведро', 'Kübel'], ['цветы', 'Blumen'], ['малина', 'Himbeere'], ['самовар', 'Samowar'], ['печка', 'Ofen'], ['колодец', 'Brunnen'], ['комар', 'Gelse'], ['гамак', 'Hängematte'], ['крыльцо', 'Vortreppe']]),
 dict(id='apotheke', ru='Апте́ка', name='Apotheke', icon='💊', cost=80, lvl='B1', x=79, y=52,
  who='Фармацевт', role='Apothekerin', persona='Eine ruhige, kompetente Apothekerin in Sankt Petersburg. Sie fragt nach Symptomen, empfiehlt Mittel, erklärt die Einnahme und schickt bei Bedarf zum Arzt.',
  scene=[
   ['Добрый день. Чем могу помочь?', 'Guten Tag. Wie kann ich helfen?', [
     ['У меня болит горло.', 1, ''],
     ['У меня болят горло.', 0, 'горло ist Singular → болит.'],
     ['Я болею горло.', 0, '„Mir tut … weh“ = у меня болит + Nominativ.']]],
   ['Температура есть?', 'Haben Sie Fieber?', [
     ['Да, тридцать восемь.', 1, ''],
     ['Нет, температуры нет.', 1, ''],
     ['Да, температура есть холодно.', 0, 'Durcheinander 🙂 Einfach: Да, тридцать восемь.']]],
   ['Вот спрей для горла и таблетки. Принимайте три раза в день после еды.', 'Hier ein Halsspray und Tabletten. Dreimal täglich nach dem Essen.', [
     ['А сколько дней принимать?', 1, ''],
     ['Сколько раз в день после еда?', 0, 'Nach после steht der Genitiv: после еды.'],
     ['Спасибо, я не ем.', 0, 'Dann lieber trotzdem etwas essen 😉']]],
   ['Пять дней. Если не станет лучше, идите к врачу.', 'Fünf Tage. Wenn es nicht besser wird, gehen Sie zum Arzt.', [
     ['Хорошо, я поняла.', 1, ''],
     ['Хорошо, я понял.', 0, 'Als Frau: я поняла.'],
     ['Я иду к врача.', 0, 'к + Dativ: к врачу.']]],
   ['С вас восемьсот рублей. Выздоравливайте!', 'Das macht 800 Rubel. Gute Besserung!', [
     ['Спасибо! До свидания.', 1, ''],
     ['Спасибо, вам тоже выздоравливайте!', 0, 'Die Apothekerin ist nicht krank 😄 Einfach: Спасибо!'],
     ['Восемьсот? Я дам сто.', 0, 'In der Apotheke wird nicht gehandelt 😉']]]],
  words=[['аптека', 'Apotheke'], ['горло', 'Hals'], ['голова', 'Kopf'], ['таблетка', 'Tablette'], ['лекарство', 'Medikament'], ['температура', 'Fieber'],
         ['врач', 'Arzt'], ['рецепт', 'Rezept'], ['болеть', 'weh tun'], ['кашель', 'Husten'], ['насморк', 'Schnupfen'], ['здоровый', 'gesund'],
         ['витамины', 'Vitamine'], ['мазь', 'Salbe'], ['капли', 'Tropfen'], ['пластырь', 'Pflaster'], ['градусник', 'Fieberthermometer'], ['аллергия', 'Allergie'], ['живот', 'Bauch'], ['зуб', 'Zahn'], ['спина', 'Rücken'], ['простуда', 'Erkältung'], ['укол', 'Spritze'], ['больница', 'Krankenhaus']]),
 dict(id='taxi', ru='Такси́ в Москве́', name='Taxi in Moskau', icon='🚕', cost=100, lvl='B1', x=55, y=59,
  who='Гена', role='Taxifahrer in Moskau', persona='Gena, 50, gesprächiger Moskauer Taxifahrer. Er schimpft über Staus, erzählt Anekdoten über Moskau, fragt Fahrgäste aus und gibt ungefragt Tipps für Sehenswürdigkeiten und Essen.',
  scene=[
   ['Добрый вечер! Куда едем?', 'Guten Abend! Wohin fahren wir?', [
     ['На Красную площадь, пожалуйста.', 1, ''],
     ['На Красной площади.', 0, 'Wohin? → на + Akkusativ: на Красную площадь.'],
     ['В Красную площадь.', 0, 'Bei площадь sagt man на: на Красную площадь.']]],
   ['Первый раз в Москве? Откуда вы?', 'Zum ersten Mal in Moskau? Woher kommen Sie?', [
     ['Я из Австрии, из Клагенфу́рта.', 1, ''],
     ['Я из Австрия.', 0, 'из + Genitiv: из Австрии.'],
     ['Я в Австрии.', 0, 'Das heißt „Ich bin in Österreich“.']]],
   ['О, Австрия! Мо́царт, го́ры, шоколад! А где вы научились говорить по-русски?', 'Oh, Österreich! Mozart, Berge, Schokolade! Und wo haben Sie Russisch gelernt?', [
     ['Мой парень русский, он меня учит.', 1, ''],
     ['Я учусь на сайте „Russisch ok“!', 1, ''],
     ['Мой парень русская.', 0, 'парень ist männlich: русский.']]],
   ['Пробки сегодня ужасные. Поедем по набережной?', 'Der Stau ist heute schrecklich. Fahren wir den Kai entlang?', [
     ['Давайте, как быстрее.', 1, ''],
     ['Давайте поедем через набережная.', 0, 'по + Dativ: по набережной.'],
     ['Пробки? Я не пью.', 0, 'пробка heißt hier „Stau“, nicht „Korken“ 😄']]],
   ['Приехали! С вас девятьсот.', 'Wir sind da! 900, bitte.', [
     ['Вот тысяча, сдачи не надо.', 1, ''],
     ['Вот, спасибо! Хорошего вечера!', 1, ''],
     ['Девятьсот за пять минут?!', 0, 'Ehrlich, aber unhöflich 😄']]]],
  words=[['такси', 'Taxi'], ['водитель', 'Fahrer'], ['улица', 'Straße'], ['площадь', 'Platz'], ['пробка', 'Stau'], ['направо', 'rechts'],
         ['налево', 'links'], ['прямо', 'geradeaus'], ['быстро', 'schnell'], ['медленно', 'langsam'], ['остановиться', 'anhalten'], ['сдача', 'Wechselgeld'],
         ['светофор', 'Ampel'], ['перекрёсток', 'Kreuzung'], ['мост', 'Brücke'], ['набережная', 'Kai'], ['аэропорт', 'Flughafen'], ['гостиница', 'Hotel'], ['адрес', 'Adresse'], ['ремень', 'Gurt'], ['багажник', 'Kofferraum'], ['поворот', 'Abzweigung'], ['метро', 'U-Bahn'], ['тротуар', 'Gehsteig']]),
 dict(id='pc', ru='Компью́тер', name='Computer', icon='💻', cost=60, lvl='A2', x=80, y=10, kind='shop',
  who='Али́са', role='Kundenservice des Online-Shops „Ягодка“', persona='Alisa, Mitarbeiterin im Kundenservice des Online-Marktplatzes „Ягодка“. Sie hilft höflich (mit вы) bei Bestellungen, Lieferung, Abholpunkten, Rückgabe, Größen und Zahlungen und fragt nach der Bestellnummer.',
  scene=[['Здра́вствуйте! Служба поддержки «Ягодки». Чем могу помочь?', 'Guten Tag! Kundenservice von „Ягодка“. Wie kann ich helfen?', []]],
  words=[['корзина', 'Warenkorb'], ['заказ', 'Bestellung'], ['доставка', 'Lieferung'], ['оплата', 'Bezahlung'], ['цена', 'Preis'], ['скидка', 'Rabatt'],
         ['размер', 'Größe'], ['цвет', 'Farbe'], ['поиск', 'Suche'], ['о́тзыв', 'Bewertung'], ['возврат', 'Rückgabe'], ['курьер', 'Kurier'],
         ['товар', 'Ware'], ['покупатель', 'Käufer'], ['пароль', 'Passwort'], ['акка́унт', 'Konto'], ['отменить', 'stornieren'], ['оплатить', 'bezahlen'], ['посылка', 'Paket'], ['акция', 'Aktion'], ['бесплатно', 'gratis'], ['избранное', 'Favoriten'], ['кошелёк', 'Geldtasche'], ['пункт выдачи', 'Abholpunkt']],
  shop=dict(
   cats=[['Одежда', 'Kleidung'], ['Обувь', 'Schuhe'], ['Дом', 'Haushalt'], ['Электроника', 'Elektronik'], ['Красота', 'Kosmetik'], ['Детям', 'Für Kinder']],
   items=[
    dict(id='shapka', n='Ша́пка тёплая вя́заная', de='warme Strickmütze', cat='Одежда', price=790, r=4.8, icon='🧶', colors=['чёрный', 'серый', 'красный'], sizes=['S', 'M', 'L']),
    dict(id='sharf', n='Шарф шерстяно́й', de='Wollschal', cat='Одежда', price=990, r=4.7, icon='🧣', colors=['серый', 'си́ний'], sizes=[]),
    dict(id='kurtka', n='Ку́ртка зи́мняя', de='Winterjacke', cat='Одежда', price=5990, r=4.6, icon='🧥', colors=['чёрный', 'зелёный'], sizes=['S', 'M', 'L', 'XL']),
    dict(id='krossovki', n='Кроссо́вки для бе́га', de='Laufschuhe', cat='Обувь', price=3490, r=4.5, icon='👟', colors=['бе́лый', 'чёрный'], sizes=['38', '39', '40', '41']),
    dict(id='valenki', n='Ва́ленки', de='Filzstiefel', cat='Обувь', price=2490, r=4.9, icon='🥾', colors=['серый'], sizes=['37', '38', '39', '40']),
    dict(id='kruzhka', n='Кру́жка керами́ческая', de='Keramiktasse', cat='Дом', price=350, r=4.8, icon='☕', colors=['бе́лый', 'красный', 'си́ний'], sizes=[]),
    dict(id='pled', n='Плед мя́гкий', de='weiche Decke', cat='Дом', price=1290, r=4.7, icon='🛋️', colors=['бе́жевый', 'серый'], sizes=[]),
    dict(id='naushniki', n='Нау́шники беспроводны́е', de='kabellose Kopfhörer', cat='Электроника', price=2990, r=4.6, icon='🎧', colors=['бе́лый', 'чёрный', 'си́ний'], sizes=[]),
    dict(id='zaryadka', n='Заря́дка для телефо́на', de='Handy-Ladegerät', cat='Электроника', price=690, r=4.4, icon='🔌', colors=['бе́лый'], sizes=[]),
    dict(id='krem', n='Крем для рук', de='Handcreme', cat='Красота', price=290, r=4.8, icon='🧴', colors=[], sizes=[]),
    dict(id='shampun', n='Шампу́нь', de='Shampoo', cat='Красота', price=450, r=4.5, icon='🧴', colors=[], sizes=[]),
    dict(id='medved', n='Мя́гкая игру́шка «Медве́дь»', de='Kuscheltier Bär', cat='Детям', price=890, r=4.9, icon='🧸', colors=['кори́чневый', 'бе́лый'], sizes=[])],
   pvz=['ул. Ле́нина, 5', 'Не́вский проспе́кт, 28', 'ул. Пу́шкина, 10'],
   missions=[
    dict(ru='Тебе́ нужна́ тёплая ша́пка на зи́му: чёрная, разме́р M. Доста́вка в пункт вы́дачи на ул. Ле́нина, опла́та при получе́нии.', de='Du brauchst für den Winter eine warme Mütze: schwarz, Größe M. Lieferung an den Abholpunkt in der ул. Ленина, Bezahlung bei Abholung.',
         item='shapka', color='чёрный', size='M', qty=1, deliv='pvz', pvz=0, pay='cash'),
    dict(ru='Закажи́ две бе́лые кру́жки для ку́хни. Доста́вка курье́ром, опла́та ка́ртой онла́йн.', de='Bestell zwei weiße Tassen für die Küche. Lieferung mit dem Kurier, online mit Karte bezahlen.',
         item='kruzhka', color='бе́лый', size='', qty=2, deliv='kur', pvz=-1, pay='card'),
    dict(ru='Купи́ своему́ па́рню си́ние беспроводны́е нау́шники. Пункт вы́дачи на Не́вском проспе́кте, опла́та ка́ртой онла́йн.', de='Kauf deinem Freund blaue kabellose Kopfhörer. Abholpunkt am Невский проспект, online mit Karte bezahlen.',
         item='naushniki', color='си́ний', size='', qty=1, deliv='pvz', pvz=1, pay='card'),
    dict(ru='Для да́чи нужны́ ва́ленки 39-го разме́ра. Доста́вка курье́ром, опла́та при получе́нии.', de='Für die Datscha brauchst du Filzstiefel in Größe 39. Lieferung mit dem Kurier, Bezahlung bei Erhalt.',
         item='valenki', color='серый', size='39', qty=1, deliv='kur', pvz=-1, pay='cash'),
    dict(ru='Подари́ ребёнку кори́чневого плю́шевого медве́дя, а ма́ме – крем для рук. Пункт вы́дачи на ул. Пу́шкина, опла́та ка́ртой онла́йн.', de='Schenk einem Kind einen braunen Kuscheltier-Bären und dazu eine Handcreme für die Mama. Abholpunkt ул. Пушкина, online mit Karte bezahlen.',
         item='medved', color='кори́чневый', size='', qty=1, extra='krem', deliv='pvz', pvz=2, pay='card')])),

 dict(id='arzt', ru='Врач', name='Arzt', icon='🩺', cost=90, lvl='B1', x=85, y=75,
  who='До́ктор Ивано́в', role='Hausarzt in der Poliklinik', persona='Doktor Iwanow, 55, ruhiger, freundlicher Hausarzt in einer Moskauer Poliklinik. Er siezt immer, fragt genau nach Beschwerden und Fieber und empfiehlt gern Tee mit Honig und Bettruhe.',
  scene=[
   ['Здравствуйте, проходите, садитесь. На что жалуетесь?', 'Guten Tag, kommen Sie herein, setzen Sie sich. Was fehlt Ihnen?', [
     ['У меня болит горло.', 1, ''],
     ['У меня болят горло.', 0, 'горло ist Singular: у меня болит горло.'],
     ['Я жалуюсь на вас.', 0, '„Ich beschwere mich über Sie“ 😄 Er will deine Beschwerden wissen: У меня болит …']]],
   ['Температура есть?', 'Haben Sie Fieber?', [
     ['Да, вчера было тридцать восемь.', 1, ''],
     ['Нет, температуры нет.', 1, ''],
     ['Да, у меня есть температуру.', 0, 'Nach есть steht der Nominativ: у меня есть температура.']]],
   ['Откройте рот, скажите «а-а-а».', 'Öffnen Sie den Mund, sagen Sie „a-a-a“.', [
     ['А-а-а…', 1, ''],
     ['Открою рот завтра.', 0, 'Der Arzt wartet 😄 Einfach: А-а-а…'],
     ['Скажите «а-а-а».', 0, 'Das hat er gesagt – jetzt bist du dran: А-а-а…']]],
   ['Горло красное. Это простуда. Аллергия на лекарства есть?', 'Der Hals ist rot. Das ist eine Erkältung. Haben Sie eine Allergie gegen Medikamente?', [
     ['Нет, аллергии нет.', 1, ''],
     ['Да, на пенициллин.', 1, ''],
     ['Нет, аллергия нет.', 0, 'Nach нет steht der Genitiv: аллергии нет.']]],
   ['Пейте много чаю с мёдом и лежите три дня. Вот рецепт. Вам нужен больничный?', 'Trinken Sie viel Tee mit Honig und bleiben Sie drei Tage im Bett. Hier ist das Rezept. Brauchen Sie eine Krankmeldung?', [
     ['Да, пожалуйста, для университета.', 1, ''],
     ['Нет, спасибо, не нужен.', 1, ''],
     ['Да, нужна больничная.', 0, 'больничный (лист) ist männlich: да, нужен больничный.']]]],
  words=[['врач', 'Arzt'], ['больница', 'Krankenhaus'], ['поликлиника', 'Ambulanz'], ['рецепт', 'Rezept'], ['температура', 'Fieber'], ['горло', 'Hals'],
         ['голова', 'Kopf'], ['живот', 'Bauch'], ['спина', 'Rücken'], ['кашель', 'Husten'], ['насморк', 'Schnupfen'], ['простуда', 'Erkältung'],
         ['болеть', 'wehtun'], ['здоровый', 'gesund'], ['больной', 'krank'], ['укол', 'Spritze'], ['таблетка', 'Tablette'], ['медсестра', 'Krankenschwester'],
         ['приём', 'Sprechstunde'], ['давление', 'Blutdruck'], ['сердце', 'Herz'], ['аллергия', 'Allergie'], ['зуб', 'Zahn'], ['больничный', 'Krankenstand']]),
 dict(id='spb', ru='Петербу́рг', name='Petersburg', icon='🌉', cost=150, lvl='B2', x=60, y=79,
  who='Арка́дий Петро́вич', role='Stadtführer in Sankt Petersburg', persona='Arkadij Petrowitsch, 65, belesener Stadtführer in Sankt Petersburg. Erzählt gern von Peter dem Großen, den weißen Nächten, den Brücken über die Newa und der Eremitage, spricht etwas gehoben und siezt.',
  scene=[
   ['Добро пожаловать в Санкт-Петербург! Вы здесь впервые?', 'Willkommen in Sankt Petersburg! Sind Sie zum ersten Mal hier?', [
     ['Да, впервые. Город просто потрясающий!', 1, ''],
     ['Да, в первый раз.', 1, ''],
     ['Да, я здесь первая.', 0, '„Ich bin hier die Erste“ – gemeint ist: впервые / в первый раз.']]],
   ['Город основал Пётр Первый в тысяча семьсот третьем году. Вы знали?', 'Peter der Große hat die Stadt 1703 gegründet. Wussten Sie das?', [
     ['Нет, не знала. Как интересно!', 1, ''],
     ['Да, я читала об этом.', 1, ''],
     ['Да, я знал.', 0, 'Als Frau: я знала.']]],
   ['Сейчас белые ночи – солнце почти не садится. Хотите посмотреть, как разводят мосты?', 'Jetzt sind weiße Nächte – die Sonne geht fast nicht unter. Möchten Sie sehen, wie die Brücken hochgeklappt werden?', [
     ['Конечно! А во сколько?', 1, ''],
     ['Да, хочу посмотреть на мосты.', 1, ''],
     ['Да, хочу посмотреть мостами.', 0, 'посмотреть на + Akkusativ: посмотреть на мосты.']]],
   ['Около часа ночи. А днём советую сходить в Эрмитаж. Вы любите живопись?', 'Gegen ein Uhr nachts. Und tagsüber empfehle ich die Eremitage. Mögen Sie Malerei?', [
     ['Очень! Особенно импрессионистов.', 1, ''],
     ['Да, мне нравится живопись.', 1, ''],
     ['Я люблю живописи.', 0, 'любить + Akkusativ: я люблю живопись.']]],
   ['Тогда купите билеты заранее, там всегда очереди. Чем ещё могу помочь?', 'Dann kaufen Sie die Fahrscheine im Voraus, dort gibt es immer Schlangen. Womit kann ich noch helfen?', [
     ['Подскажите, где здесь можно попробовать пышки?', 1, ''],
     ['Спасибо, вы очень помогли!', 1, ''],
     ['Помогите ещё.', 0, 'Etwas schroff 😄 Höflicher: Подскажите, пожалуйста, …']]]],
  words=[['мост', 'Brücke'], ['река', 'Fluss'], ['канал', 'Kanal'], ['дворец', 'Palast'], ['музей', 'Museum'], ['собор', 'Kathedrale'],
         ['памятник', 'Denkmal'], ['экскурсия', 'Führung'], ['экскурсовод', 'Fremdenführer'], ['белые ночи', 'weiße Nächte'], ['развод мостов', 'Brückenöffnung'], ['царь', 'Zar'],
         ['императрица', 'Kaiserin'], ['история', 'Geschichte'], ['картина', 'Gemälde'], ['живопись', 'Malerei'], ['архитектура', 'Architektur'], ['площадь', 'Platz'],
         ['туман', 'Nebel'], ['дождь', 'Regen'], ['фонтан', 'Brunnen'], ['корабль', 'Schiff'], ['очередь', 'Schlange'], ['билет', 'Fahrschein']]),
 dict(id='party', ru='День рожде́ния', name='Geburtstagsparty', icon='🎉', cost=110, lvl='B1', x=30, y=88,
  who='Ди́ма', role='Gastgeber der Party', persona='Dima, 24, feiert Geburtstag in seiner Wohnung in Moskau. Locker und lustig, duzt alle, benutzt etwas Jugendslang (класс, круто, го), fragt nach Musik, Essen und bringt Trinksprüche.',
  scene=[
   ['О, привет! Проходи, раздевайся! Ты, наверное, подруга Ка́ти?', 'Oh, hallo! Komm rein, leg ab! Du bist sicher Katjas Freundin?', [
     ['Да, привет! С днём рождения!', 1, ''],
     ['Да, с днём рождением!', 0, 'Fester Ausdruck: с днём рождения (Genitiv).'],
     ['Нет, я подруга Кате.', 0, '„Freundin von Katja“ → Genitiv: подруга Кати.']]],
   ['Спасибо! Ой, это мне? Что там?', 'Danke! Oh, ist das für mich? Was ist drin?', [
     ['Небольшой подарок – открой!', 1, ''],
     ['Это тебе, маленький сюрприз.', 1, ''],
     ['Это мне подарок.', 0, '„Das ist ein Geschenk für mich“ – umgekehrt: Это тебе!']]],
   ['Класс, спасибо! Будешь что-нибудь пить? Есть сок, вино, лимонад.', 'Super, danke! Möchtest du etwas trinken? Es gibt Saft, Wein, Limonade.', [
     ['Мне сок, пожалуйста.', 1, ''],
     ['Давай немного вина.', 1, ''],
     ['Я буду пью сок.', 0, 'Futur: я буду + Infinitiv → я буду пить сок (oder einfach: мне сок).']]],
   ['Сейчас будем говорить тосты. Скажешь что-нибудь?', 'Gleich gibt es Trinksprüche. Sagst du auch etwas?', [
     ['Давай! Желаю тебе счастья и здоровья!', 1, ''],
     ['Желаю тебе счастье и здоровье!', 0, 'желать + Genitiv: желаю счастья и здоровья.'],
     ['Нет, я не говорю.', 0, 'Das heißt „Ich spreche nicht“ 😄 Trau dich: Желаю тебе счастья!']]],
   ['Ура! Слушай, уже поздно. Тебе вызвать такси?', 'Hurra! Hör mal, es ist schon spät. Soll ich dir ein Taxi rufen?', [
     ['Да, спасибо, было очень весело!', 1, ''],
     ['Не надо, меня заберут. Спасибо за вечер!', 1, ''],
     ['Да, позвони мне такси.', 0, 'Ein Taxi rufen heißt вызвать такси: Да, вызови, пожалуйста.']]]],
  words=[['праздник', 'Fest'], ['вечеринка', 'Party'], ['день рождения', 'Geburtstag'], ['подарок', 'Geschenk'], ['торт', 'Torte'], ['свеча', 'Kerze'],
         ['музыка', 'Musik'], ['танцевать', 'tanzen'], ['гость', 'Gast'], ['тост', 'Trinkspruch'], ['поздравлять', 'gratulieren'], ['весело', 'lustig'],
         ['друг', 'Freund'], ['подруга', 'Freundin'], ['шарик', 'Luftballon'], ['пицца', 'Pizza'], ['вино', 'Wein'], ['сок', 'Saft'],
         ['песня', 'Lied'], ['сюрприз', 'Überraschung'], ['приглашение', 'Einladung'], ['сосед', 'Nachbar'], ['громко', 'laut'], ['праздновать', 'feiern']]),
 dict(id='uni', ru='Университе́т', name='Universität', icon='🎓', cost=70, lvl='A2', x=14, y=10,
  who='Ма́ша', role='Studentin an der Uni', persona='Mascha, 20, studiert Philologie an der Uni in Moskau. Hilfsbereit und gesprächig, duzt sofort, erzählt von Vorlesungen, Prüfungen, dem Studentenheim und der Mensa.',
  scene=[
   ['Привет! Ты новенькая? Я тебя раньше не видела.', 'Hallo! Bist du neu? Ich habe dich noch nie gesehen.', [
     ['Да, я студентка по обмену из Австрии.', 1, ''],
     ['Да, я новый.', 0, 'Als Frau: я но́вая / я новенькая.'],
     ['Нет, я тебя не видела.', 0, 'Sie fragt, ob du neu bist – antworte mit да oder нет.']]],
   ['Здорово! А на каком ты факультете?', 'Cool! Und an welcher Fakultät bist du?', [
     ['На филологическом.', 1, ''],
     ['В филологический.', 0, 'Wo? → на + Präpositiv: на филологическом (факультете).'],
     ['Я учу факультет.', 0, '„Ich lerne die Fakultät“ 😄 Antwort: на … факультете.']]],
   ['У нас сейчас лекция по истории. Пойдём вместе?', 'Wir haben jetzt eine Vorlesung in Geschichte. Gehen wir zusammen?', [
     ['Давай! А в какой аудитории?', 1, ''],
     ['Давай, пойдём!', 1, ''],
     ['Давай пойдём в лекции.', 0, 'Wohin? → на + Akkusativ: пойдём на лекцию.']]],
   ['Ой, я забыла ручку. У тебя нет лишней?', 'Oh, ich habe meinen Kuli vergessen. Hast du einen übrig?', [
     ['Есть, держи!', 1, ''],
     ['Извини, у меня только одна ручка.', 1, ''],
     ['Да, у меня нет ручка.', 0, 'Nach нет steht der Genitiv: нет ручки.']]],
   ['После пар идём в столовую. Ты с нами?', 'Nach den Lehrveranstaltungen gehen wir in die Mensa. Kommst du mit?', [
     ['Конечно, с удовольствием!', 1, ''],
     ['Да, я с вами!', 1, ''],
     ['Я в столовой.', 0, 'Das heißt „Ich bin in der Mensa“. Sie fragt, ob du mitkommst: Да, с удовольствием!']]]],
  words=[['университет', 'Universität'], ['студент', 'Student'], ['лекция', 'Vorlesung'], ['экзамен', 'Prüfung'], ['преподаватель', 'Lehrender'], ['аудитория', 'Hörsaal'],
         ['общежитие', 'Studentenheim'], ['столовая', 'Mensa'], ['библиотека', 'Bibliothek'], ['учебник', 'Lehrbuch'], ['тетрадь', 'Heft'], ['ручка', 'Kuli'],
         ['факультет', 'Fakultät'], ['семинар', 'Seminar'], ['оценка', 'Note'], ['стипендия', 'Stipendium'], ['расписание', 'Stundenplan'], ['зачёт', 'Testat'],
         ['курс', 'Studienjahr'], ['сессия', 'Prüfungszeit'], ['конспект', 'Mitschrift'], ['задание', 'Aufgabe'], ['перерыв', 'Pause'], ['однокурсник', 'Studienkollege']]),
]

# „Aufträge“: small errands across several places; each step = [place, line, German, choices]
Q = [
 dict(id='med', title='Мёд для ба́бушки', de='Honig für Oma', reward=30, steps=[
  ['datscha', 'Внучка, у меня мёд закончился. Купишь на рынке банку?', 'Enkelin, mein Honig ist aus. Kaufst du am Markt ein Glas?', [
    ['Конечно, бабушка, куплю!', 1, ''], ['Конечно, куплю мёда банку.', 0, '„Ein Glas Honig“ = банка мёда → куплю банку мёда.'], ['Мёд? Я не люблю.', 0, 'Oma bittet dich um einen Gefallen 😉']]],
  ['markt', 'Мёд? Есть липовый и гречишный. Какой хотите?', 'Honig? Es gibt Linden- und Buchweizenhonig. Welchen möchten Sie?', [
    ['Липовый, пожалуйста, одну банку.', 1, ''], ['Гречишный, одну банку.', 1, ''], ['Одна банка липовую.', 0, 'Akkusativ: одну банку липового.']]],
  ['datscha', 'Ой, спасибо, внучка! Садись, будем пить чай с мёдом.', 'Oh, danke, Enkelin! Setz dich, wir trinken Tee mit Honig.', [
    ['С удовольствием!', 1, ''], ['Спасибо, бабушка!', 1, ''], ['Садись, бабушка.', 0, 'Oma lädt dich ein – antworte: С удовольствием!']]]]),
 dict(id='lek', title='Лека́рство для О́льги', de='Medizin für Olga', reward=40, steps=[
  ['cafe', 'Кхе-кхе… Простите, я заболела, а уйти с работы не могу. Можете купить мне что-нибудь от кашля?', 'Khe-khe … Entschuldigung, ich bin krank, kann aber nicht von der Arbeit weg. Können Sie mir etwas gegen Husten kaufen?', [
    ['Конечно, сейчас схожу в аптеку.', 1, ''], ['Конечно, схожу в аптеке.', 0, 'Wohin? → в + Akkusativ: в аптеку.'], ['Я тоже кашляю.', 0, 'Sie bittet um Hilfe 🙂 Antwort: Конечно, схожу в аптеку.']]],
  ['apotheke', 'Здравствуйте! Что вам?', 'Guten Tag! Was darf es sein?', [
    ['Что-нибудь от кашля, пожалуйста. Это для подруги.', 1, ''], ['Что-нибудь для кашля.', 0, '„Gegen“ Husten heißt от + Genitiv: от кашля.'], ['У меня болит кашель.', 0, 'Husten tut nicht weh 🙂 Sag: что-нибудь от кашля.']]],
  ['cafe', 'Вы мой ангел! Сколько я вам должна?', 'Sie sind mein Engel! Wie viel schulde ich Ihnen?', [
    ['Ничего, выздоравливайте!', 1, ''], ['Двести рублей, но не спешите.', 1, ''], ['Вы должен двести.', 0, 'Bei вы steht immer der Plural: вы должны.']]]]),
 dict(id='kosh', title='Забы́тый кошелёк', de='Die vergessene Geldtasche', reward=50, steps=[
  ['taxi', 'Слушай, тут пассажир кошелёк забыл. Говорил, что едет на вокзал. Отвезёшь туда?', 'Hör mal, ein Fahrgast hat seine Geldtasche vergessen. Er hat gesagt, er fährt zum Bahnhof. Bringst du sie hin?', [
    ['Давайте, отвезу!', 1, ''], ['Давайте, отвезу в вокзале.', 0, 'Wohin? → на + Akkusativ: на вокзал.'], ['Это не мой кошелёк.', 0, 'Stimmt 😄 aber er bittet dich, sie hinzubringen.']]],
  ['bahnhof', 'Кошелёк? Да, тут мужчина ищет кошелёк! Как он выглядит?', 'Eine Geldtasche? Ja, hier sucht ein Mann eine Geldtasche! Wie sieht sie aus?', [
    ['Чёрный, кожаный, с паспортом внутри.', 1, ''], ['Он чёрная.', 0, 'кошелёк ist männlich: он чёрный.'], ['Он выглядит хорошо.', 0, 'Gemeint ist das Aussehen: чёрный, кожаный …']]],
  ['bahnhof', 'Он вам очень благодарен! Вот, возьмите шоколадку от него.', 'Er ist Ihnen sehr dankbar! Hier, nehmen Sie eine Schokolade von ihm.', [
    ['Спасибо, не стоило!', 1, ''], ['Пожалуйста, всегда рада помочь.', 1, ''], ['Спасибо, я рад.', 0, 'Als Frau: я рада.']]]]),
 dict(id='konsp', title='Конспе́кт для Ди́мы', de='Mitschrift für Dima', reward=50, steps=[
  ['party', 'Слушай, ты же учишься с Машей? Попроси у неё конспект по истории, у меня завтра экзамен!', 'Hör mal, du studierst doch mit Mascha? Bitte sie um die Mitschrift in Geschichte, ich habe morgen Prüfung!', [
    ['Хорошо, попрошу!', 1, ''], ['Ладно, попрошу у Ма́ши.', 1, ''], ['Хорошо, попрошу у Маша.', 0, 'у + Genitiv: у Маши.']]],
  ['uni', 'Конспект для Димы? Опять он всё пропустил! Ладно, держи.', 'Die Mitschrift für Dima? Schon wieder hat er alles verpasst! Na gut, hier.', [
    ['Спасибо! Я верну завтра.', 1, ''], ['Спасибо, ты лучшая!', 1, ''], ['Спасибо, я вернусь завтра.', 0, 'вернуться = selbst zurückkommen; etwas zurückgeben = вернуть: я верну.']]],
  ['party', 'Ты меня спасла! С меня шоколадка.', 'Du hast mich gerettet! Ich schulde dir eine Schokolade.', [
    ['Удачи на экзамене!', 1, ''], ['Ни пуха ни пера!', 1, ''], ['Удачи на экзамен!', 0, 'на + Präpositiv: на экзамене.']]]]),
]

site = sys.argv[1]
P += buehnen.NEU
buehnen.check(buehnen.ST, f'{site}/img')
try: old = {p['id']: p for p in json.load(open(f'{site}/welt.json', encoding='utf-8'))['places']}
except FileNotFoundError: old = {}
stress.load(sys.argv[2])
for p in P:
    if p['id'] in buehnen.ST: p['st'] = buehnen.ST[p['id']]
    p['deco'] = buehnen.DECO[p['id']]
    assert (len(p['scene']) == 5 or p.get('kind') == 'shop' or p in buehnen.NEU) and len(p['words']) >= 20 and len({w[0] for w in p['words']}) == len(p['words']), p['id']
    for st in p['scene']:
        st[0] = stress.text(st[0])
        assert p.get('kind') == 'shop' or any(c[1] for c in st[2]) and all(c[1] or c[2] for c in st[2]), st
        for c in st[2]: c[0] = stress.text(c[0])
    p['who'] = stress.text(p['who'])
    for w in p['words']: w[0] = stress.text(w[0])
    if p.get('shop'):
        sh = p['shop']
        for it in sh['items']:
            for o in old.get(p['id'], {}).get('shop', {}).get('items', []):
                if o['id'] == it['id'] and 'imgs' in o: it['imgs'] = o['imgs']  # colour photos are added to welt.json by hand
            it['n'] = stress.text(it['n']); it['colors'] = [stress.text(c) for c in it['colors']]
        for m in sh['missions']:
            m['color'] = stress.text(m['color'])
            it = next(i for i in sh['items'] if i['id'] == m['item'])
            assert (not it['colors'] or m['color'] in it['colors']) and (not it['sizes'] or m['size'] in it['sizes']), m
        sh['cats'] = [[stress.text(a), b] for a, b in sh['cats']]
for q in Q:
    for st in q['steps']:
        assert any(x['id'] == st[0] for x in P) and any(c[1] for c in st[3]) and all(c[1] or c[2] for c in st[3]), st
        st[1] = stress.text(st[1])
        for c in st[3]: c[0] = stress.text(c[0])
json.dump(dict(places=P, quests=Q), open(f'{site}/welt.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f'welt.json: {len(P)} Orte', file=sys.stderr)
