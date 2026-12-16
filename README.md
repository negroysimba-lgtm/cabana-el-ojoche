# Cabaña El Ojoche

Sitio de alquiler directo de la cabaña de Junior en Balgüe, Isla de Ometepe, Nicaragua. Los textos y las diecinueve fotos salen de la ficha pública. Este sitio es propio. No forma parte de Booking.com.

Direct rental site for Junior’s cabin in Balgüe, Ometepe Island, Nicaragua. The words and the nineteen photos come from the public listing. This is his own site. It is not part of Booking.com.

Repositorio: [github.com/negroysimba-lgtm/cabana-el-ojoche](https://github.com/negroysimba-lgtm/cabana-el-ojoche)

## Español

En el sitio están la casa, Balgüe, los tours y el scooter de Junior, y una página para pedir las noches. Una solicitud no es una reserva. Al enviarla, el correo llega a Junior por Resend. También queda guardada en el navegador de quien la escribe.

### Verla en la computadora

```bash
git clone https://github.com/negroysimba-lgtm/cabana-el-ojoche.git
cd cabana-el-ojoche
npm install
cp .env.example .env.local
# Pega la API key de Resend en .env.local
npm run dev
```

Abre después [http://127.0.0.1:4327](http://127.0.0.1:4327). Hace falta Node 20 o más nuevo.

Las páginas son `/`, `/cabana-balgue`, `/balgue`, `/tours-ometepe` y `/reservar`.

### Correo con Resend

1. En [resend.com/api-keys](https://resend.com/api-keys) crea una API key en la cuenta de Junior.
2. Sin dominio propio: el remitente puede ser `onboarding@resend.dev`, y solo puedes enviar al correo con el que Junior abrió Resend (por ejemplo `negroysimba@gmail.com`).
3. Con dominio propio: en Resend → Domains agrega el dominio, copia los DNS, espera a que diga Verified, y cambia `EMAIL_FROM` a algo como `Cabaña El Ojoche <reservas@tu-dominio.com>`.
4. En Vercel → Project → Settings → Environment Variables agrega:
   - `RESEND_API_KEY`
   - `EMAIL_TO` = `negroysimba@gmail.com`
   - `EMAIL_FROM` = `Cabaña El Ojoche <onboarding@resend.dev>` (o el correo del dominio verificado)
5. Vuelve a desplegar el proyecto.

## English

The site has the house, Balgüe, Junior’s tours and scooter, and a page to ask for nights. A request is not a booking. When someone sends it, Junior gets an email through Resend. A copy also stays in that browser.

### Run it on a computer

```bash
git clone https://github.com/negroysimba-lgtm/cabana-el-ojoche.git
cd cabana-el-ojoche
npm install
cp .env.example .env.local
# Put Junior’s Resend API key in .env.local
npm run dev
```

Then open [http://127.0.0.1:4327](http://127.0.0.1:4327). You need Node 20 or newer.

### Email with Resend

1. Create an API key at [resend.com/api-keys](https://resend.com/api-keys) in Junior’s account.
2. Without a custom domain: use `onboarding@resend.dev` as the sender. You can only send to the email Junior used to sign up for Resend (for example `negroysimba@gmail.com`).
3. With a custom domain: add it in Resend → Domains, set the DNS records, wait until it is Verified, then set `EMAIL_FROM` to something like `Cabaña El Ojoche <bookings@your-domain.com>`.
4. In Vercel → Project → Settings → Environment Variables add:
   - `RESEND_API_KEY`
   - `EMAIL_TO` = `negroysimba@gmail.com`
   - `EMAIL_FROM` = `Cabaña El Ojoche <onboarding@resend.dev>` (or the verified-domain address)
5. Redeploy the project.
