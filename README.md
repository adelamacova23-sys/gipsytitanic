# Gipsytitanic

Jednoduchá webová aplikace pro dobrovolné pořízení a odeslání fotografie.

## Nasazení na Render
- Nahrajte obsah tohoto projektu do vlastního GitHub repozitáře.
- V Renderu vytvořte **New Web Service** a připojte repozitář.
- Runtime: Node
- Build Command: `npm install`
- Start Command: `npm start`

## E-mailové proměnné prostředí
V Render → Environment nastavte:
- `SMTP_HOST` – SMTP server poskytovatele e-mailu
- `SMTP_PORT` – obvykle 465 nebo 587 dle poskytovatele
- `SMTP_USER` – e-mailová schránka pro odesílání
- `SMTP_PASS` – heslo aplikace / SMTP heslo
- `EMAIL_FROM` – volitelné, adresa odesílatele

Fotografie se posílá na `denismaco1808@seznam.cz`. Hesla nikdy nevkládejte do zdrojových souborů ani veřejného repozitáře.

Kamera funguje pouze na HTTPS a po jasném souhlasu návštěvníka a povolení prohlížeče. Odeslání vyžaduje samostatné potvrzení.
