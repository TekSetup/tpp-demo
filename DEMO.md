# Demo walkthrough (about 5 minutes)

Use this path to show the client everything that matters. Start from a fresh state (Profile, then "Restablecer datos de la demo", or open the app in a private window).

1. **Welcome.** Tagline, three value points, logo. Try the language bar (ES, FR, IT, EN, 中文): everything, including the mock data, switches. Tap **Empezar** / **Start**.
2. **Sign up.** Show that only email OR mobile is asked, with no ID document. Enter an email, tap **Enviar código**. Point out the inline error if the field is left empty. With **Móvil**, the country is preselected from the phone's region and the prefix shows in front of the number; typing a number that starts with +57 (or 0057) switches to that country. The country is saved with the account and shows in Profile, so we know where people sign up from.
3. **Verify.** Enter any 6 digits (for example 123456). Then pick **Madrid** (or use "Usar mi ubicación"). Three screens after the welcome, as the brief requires.
3b. **Guided tour.** The first time the user lands on Discover a 9-step spotlight tour explains the app. Show it, then skip it. It can be replayed from Profile.
4. **Discover.** Search "romana", toggle chips ("Abierto ahora", "Vegana"), open **Filtros**, switch to **Mapa** and tap a pin. Change city with the selector at the top.
5. **Pizzería detail.** Open **Forno Lavapiés**. Tap the heart (favorite). Open **Fotos** and **Reseñas**.
6. **Review = points.** Tap **Escribir reseña**, pick stars, write 10+ characters, publish. Toast shows **+20 puntos**. Then **Hice check-in** for **+10**.
7. **Recommend.** Back on Discover, tap **Recomendar**. Send a pizzería from another city. It shows "En validación", then about 6 seconds later a toast confirms **+25 puntos**.
8. **Learn.** Aprender, then Podcast. Every episode is real audio from the client (a short preview and six episodes of 5–7 minutes, in Spanish). Open one and tap **Reproducir**, or **Saltar al final** to award the points at once. Each episode is saved for offline use the first time it plays. Complete 5 episodes to hit the **50 point cap** and see the friendly message.
9. **Jobs.** Empleo, filter by "Pizzaiolo", open a vacancy, **Solicitar este empleo**. Show the job-alert switch.
10. **My TPP.** The core screen: balance, level progress, caps per activity, then **Premios**, then **Canjear** a discount and show the code. Check **Historial**.
11. **Level up.** Profile, then "Añadir 100 puntos de prueba" a couple of times to cross Plata (150) and Oro (400). Show the level-up celebration and the locked rewards that open up.
12. **Theme.** Profile, then Apariencia, then **Oscuro**. Everything switches, including the map.
13. **Events and community.** From Discover, the green "Eventos pizzeros" card. Tap **Me apunto**. Show the Comunidad tab.
14. **Guest mode.** Log out, choose **Explorar como invitado**, try to favorite or review. The sign-up prompt appears.
15. **TPP Business (the vision).** Discover, last card "TPP Business" (also in Profile). Walk through the roadmap, then **Para pizzerías** (dashboard: views, favourites, reviews, chart, reply to a review, toggle a promotion) and **Proveedores** (filter by Hornos or Vending, open a product, raise the quantity, **Solicitar presupuesto**). Every screen says "Vista previa · Próximamente": it is a future stage, not Stage 1.
16. **Installed and offline.** Show the app icon on the home screen and open it in airplane mode.

## Before a trip (China or any unreliable network)

The shortest path: on a laptop, open the demo and scan the QR code next to the phone frame. On the phone a banner appears: Android, tap **Instalar**; iPhone, follow the three numbered steps it shows (Safari, Share, "Add to Home Screen"). Open the new icon once online: when it says **"Lista para usar sin conexión"** it is ready. Preview any banner with `?installui=ios`, `?installui=android` or `?installui=inapp` in the URL.

In detail, on the phone you will present from, with a good connection, the day before:

1. Open the demo URL in the phone's own browser (Safari on iPhone, Chrome on Android).
2. Install it. iPhone: Share, "Add to Home Screen". Android: Chrome menu, "Install app". Profile, "Instalar la app" shows the same steps.
3. Open it **from the new home screen icon**, still online, and wait about 10 seconds. The installed app keeps its own copy of the files (on iPhone it does not share storage with Safari), so this first launch is what saves it for offline use.
4. Turn on airplane mode, close the app completely and open it again from the icon. If it opens, it will work anywhere.
5. Inside the installed app, pick the language in Profile (简体中文 for a Chinese audience) and reset the demo data so it starts clean.

`*.vercel.app` and Google services are often blocked in mainland China, so do not rely on opening the link there for the first time. The Chinese translation is a draft: a native speaker should review it before it is shown widely.

## Known simplifications (say these out loud in the demo)

- Pizzerías, reviews, jobs and events are fictitious example data.
- Pizzería pictures are real CC0 stock photos, not photos of the (fictitious) venues. The same photo set is reused for recipes, courses, events and rewards, and the map is schematic.
- Point values, level thresholds and rewards are provisional until the client confirms them.
- There is no real backend: verification codes, validation of referrals and media playback are simulated.
