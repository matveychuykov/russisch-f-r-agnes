"""Austrian/Carinthian words in games and exercises (dictionary and texts keep the standard German word)."""
import re
R = [(r'\b(mit|von|zu|aus|bei|nach) Kartoffeln\b', r'\1 Erdäpfeln'), (r'Kartoffeln\b', 'Erdäpfel'), (r'Kartoffel', 'Erdapfel'),
     (r'Ich habe schon ein Ticket', 'Ich habe schon eine Karte'), (r'Ich habe kein Ticket', 'Ich habe keine Karte'),
     (r'kostet das Ticket', 'kostet der Fahrschein'), (r'kostet die Fahrkarte', 'kostet der Fahrschein'), (r'dieses Ticket', 'dieser Fahrschein'),
     (r'\bkein Ticket', 'keinen Fahrschein'), (r'\bein Ticket', 'einen Fahrschein'), (r'Tickets\b', 'Fahrscheine'), (r'\bTicket\b', 'Fahrschein'),
     (r'\bKasse\b', 'Kassa'), (r'\bSesseln\b', 'Fauteuils'), (r'\bSessel\b', 'Fauteuil'), (r'Stühlen\b', 'Sesseln'), (r'Stühle\b', 'Sessel'), (r'\bStuhl\b', 'Sessel'),
     (r'Treppenpodest', 'Podest'), (r'Treppe', 'Stiege'),
     (r'seiner Tüte\b', 'seinem Sackerl'), (r'Tüten\b', 'Sackerl'), (r'\bTüte\b', 'Sackerl'),
     (r'Dieser Pilz\b', 'Dieses Schwammerl'), (r'\bPilze\b', 'Schwammerl'), (r'\bPilz\b', 'Schwammerl'),
     (r'\bJanuar\b', 'Jänner'), (r'Geldbörse', 'Geldtasche'), (r'\bMöhren\b', 'Karotten'), (r'\bSahne\b', 'Obers')]


def at(s):
    for a, b in R:
        s = re.sub(a, b, s)
    return s


if __name__ == '__main__':
    assert at('Der Stuhl und der Sessel.') == 'Der Sessel und der Fauteuil.'
    assert at('Wie viel kostet das Ticket? Dieser Pilz ist riesig. Säcke mit Kartoffeln.') == 'Wie viel kostet der Fahrschein? Dieses Schwammerl ist riesig. Säcke mit Erdäpfeln.'
