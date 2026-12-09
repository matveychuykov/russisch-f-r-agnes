"""Builds <site-dir>/welt.json: places of the „Welt“ tab (scene with choices, words for the mini game, a person to chat with).
Stress marks are added like everywhere else. Usage: python3 tools/build_welt.py <site-dir> <path-to-russian-dictionary>
Choice: [russian, ok, feedback_de] – several choices may be right; feedback explains a wrong one."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import stress

P = [
 dict(id='cafe', name='Café „Ёлка“', icon='☕', cost=0, lvl='A1', x=22, y=30,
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
 dict(id='markt', name='Markt', icon='🥕', cost=0, lvl='A1', x=70, y=24,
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
  words=[['рынок', 'Markt'], ['помидор', 'Tomate'], ['огурец', 'Gurke'], ['яблоко', 'Apfel'], ['мёд', 'Honig'], ['картошка', 'Kartoffeln'],
         ['килограмм', 'Kilo'], ['дорого', 'teuer'], ['дёшево', 'billig'], ['пакет', 'Sackerl'], ['сумка', 'Tasche'], ['свежий', 'frisch'],
         ['груша', 'Birne'], ['лук', 'Zwiebel'], ['морковь', 'Karotte'], ['капуста', 'Kraut'], ['ягода', 'Beere'], ['клубника', 'Erdbeere'], ['виноград', 'Weintrauben'], ['яйцо', 'Ei'], ['сыр', 'Käse'], ['хлеб', 'Brot'], ['рыба', 'Fisch'], ['продавец', 'Verkäufer']]),
 dict(id='bahnhof', name='Bahnhof', icon='🚉', cost=20, lvl='A2', x=48, y=52,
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
     ['У меня нет паспорт.', 0, 'Nach нет steht der Genitiv: нет паспорта – und ohne Pass gibt es kein Ticket 😉']]]],
  words=[['вокзал', 'Bahnhof'], ['поезд', 'Zug'], ['билет', 'Ticket'], ['касса', 'Kassa'], ['место', 'Platz'], ['окно', 'Fenster'],
         ['туда', 'hin'], ['обратно', 'zurück'], ['паспорт', 'Pass'], ['вагон', 'Waggon'], ['платформа', 'Bahnsteig'], ['расписание', 'Fahrplan'],
         ['отправление', 'Abfahrt'], ['прибытие', 'Ankunft'], ['пассажир', 'Fahrgast'], ['чемодан', 'Koffer'], ['опоздание', 'Verspätung'], ['купе́', 'Abteil'], ['проводник', 'Schaffner'], ['остановка', 'Haltestelle'], ['рюкзак', 'Rucksack'], ['туалет', 'Toilette'], ['электричка', 'Regionalzug'], ['по́лка', 'Liegeplatz']]),
 dict(id='datscha', name='Datscha bei Oma', icon='🏡', cost=40, lvl='A2', x=16, y=68,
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
 dict(id='apotheke', name='Apotheke', icon='💊', cost=80, lvl='B1', x=78, y=60,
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
 dict(id='taxi', name='Taxi in Moskau', icon='🚕', cost=100, lvl='B1', x=52, y=84,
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
 dict(id='pc', name='Computer', icon='💻', cost=60, lvl='A2', x=86, y=82, kind='shop',
  who='Али́са', role='Kundenservice des Online-Shops „Ягодка“', persona='Alisa, Mitarbeiterin im Kundenservice des Online-Marktplatzes „Ягодка“. Sie hilft höflich (mit вы) bei Bestellungen, Lieferung, Abholpunkten, Rückgabe, Größen und Zahlungen und fragt nach der Bestellnummer.',
  scene=[['Здра́вствуйте! Служба поддержки «Ягодки». Чем могу помочь?', 'Guten Tag! Kundenservice von „Ягодка“. Wie kann ich helfen?', []]],
  words=[['корзина', 'Warenkorb'], ['заказ', 'Bestellung'], ['доставка', 'Lieferung'], ['оплата', 'Bezahlung'], ['цена', 'Preis'], ['скидка', 'Rabatt'],
         ['размер', 'Größe'], ['цвет', 'Farbe'], ['поиск', 'Suche'], ['о́тзыв', 'Bewertung'], ['возврат', 'Rückgabe'], ['курьер', 'Kurier'],
         ['товар', 'Ware'], ['покупатель', 'Käufer'], ['пароль', 'Passwort'], ['акка́унт', 'Konto'], ['отменить', 'stornieren'], ['оплатить', 'bezahlen'], ['посылка', 'Paket'], ['акция', 'Aktion'], ['бесплатно', 'gratis'], ['избранное', 'Favoriten'], ['кошелёк', 'Geldbörse'], ['пункт выдачи', 'Abholpunkt']],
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
    dict(de='Du brauchst für den Winter eine warme Mütze: schwarz, Größe M. Lieferung an den Abholpunkt in der ул. Ленина, Bezahlung bei Abholung.',
         item='shapka', color='чёрный', size='M', qty=1, deliv='pvz', pvz=0, pay='cash'),
    dict(de='Bestell zwei weiße Tassen für die Küche. Lieferung mit dem Kurier, online mit Karte bezahlen.',
         item='kruzhka', color='бе́лый', size='', qty=2, deliv='kur', pvz=-1, pay='card'),
    dict(de='Kauf deinem Freund blaue kabellose Kopfhörer. Abholpunkt am Невский проспект, online mit Karte bezahlen.',
         item='naushniki', color='си́ний', size='', qty=1, deliv='pvz', pvz=1, pay='card'),
    dict(de='Für die Datscha brauchst du Filzstiefel in Größe 39. Lieferung mit dem Kurier, Bezahlung bei Erhalt.',
         item='valenki', color='серый', size='39', qty=1, deliv='kur', pvz=-1, pay='cash'),
    dict(de='Schenk einem Kind einen braunen Kuscheltier-Bären und dazu eine Handcreme für die Mama. Abholpunkt ул. Пушкина, online mit Karte bezahlen.',
         item='medved', color='кори́чневый', size='', qty=1, extra='krem', deliv='pvz', pvz=2, pay='card')])),
]

site = sys.argv[1]
stress.load(sys.argv[2])
for p in P:
    assert (len(p['scene']) == 5 or p.get('kind') == 'shop') and len(p['words']) >= 20 and len({w[0] for w in p['words']}) == len(p['words']), p['id']
    for st in p['scene']:
        st[0] = stress.text(st[0])
        assert p.get('kind') == 'shop' or any(c[1] for c in st[2]) and all(c[1] or c[2] for c in st[2]), st
        for c in st[2]: c[0] = stress.text(c[0])
    p['who'] = stress.text(p['who'])
    for w in p['words']: w[0] = stress.text(w[0])
    if p.get('shop'):
        sh = p['shop']
        for it in sh['items']:
            it['n'] = stress.text(it['n']); it['colors'] = [stress.text(c) for c in it['colors']]
        for m in sh['missions']:
            m['color'] = stress.text(m['color'])
            it = next(i for i in sh['items'] if i['id'] == m['item'])
            assert (not it['colors'] or m['color'] in it['colors']) and (not it['sizes'] or m['size'] in it['sizes']), m
        sh['cats'] = [[stress.text(a), b] for a, b in sh['cats']]
json.dump(P, open(f'{site}/welt.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f'welt.json: {len(P)} Orte', file=sys.stderr)
