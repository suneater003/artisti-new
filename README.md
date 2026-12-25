<h1><picture><source media="(max-width: 600px)" srcset="docs/assets/banner-mobile.svg"><img src="docs/assets/banner.svg" width="100%" alt="Artisti, the art club of Sikkim Manipal Institute of Technology"></picture></h1>

Artisti is the art club at Sikkim Manipal Institute of Technology. This is its website: a wall for members' work, an introduction to the people who run the club, and a way to get in touch.

**[Visit the site](https://artisti-new.vercel.app)**

## Pick a colour

Each brush stroke opens one page of the site.

<details name="pages">
<summary><picture><source media="(max-width: 600px)" srcset="docs/assets/page-home-mobile.svg"><img src="docs/assets/page-home.svg" width="100%" alt="Home: lettering that changes as it crosses the picture"></picture></summary>

The words "State of the art" are drawn twice, once in white and once in black ("the" stays red). The page measures where the picture sits and trims the black copy to fit inside it, so each letter changes colour exactly at the picture's edge. The words fade out one after another as you scroll down and return as you scroll up.

Below that: what the club is, what it offers, and how to join.

<picture><img src="docs/assets/site-home.jpg" width="100%" alt="The home page, with the words State of the Art crossing a painting of a tattooed skeleton"></picture>

[Open the home page](https://artisti-new.vercel.app) and see [the code that does it](src/pages/herosection.js).

</details>

<details name="pages">
<summary><picture><source media="(max-width: 600px)" srcset="docs/assets/page-gallery-mobile.svg"><img src="docs/assets/page-gallery.svg" width="100%" alt="Gallery: 59 artworks, each with its artist's name"></picture></summary>

Members' drawings and paintings, in columns that fit the screen: four on a wide one, one on a phone. Pictures load as you reach them. Point at one to see its artist's name.

<picture><img src="docs/assets/site-gallery.jpg" width="100%" alt="The gallery page, showing members' drawings and paintings in four columns"></picture>

[Open the gallery](https://artisti-new.vercel.app/gallery). To add a piece, put the image in [public/assets/artwork](public/assets/artwork) and add its file name and artist to the list in [gallery.js](src/pages/gallery.js).

</details>

<details name="pages">
<summary><picture><source media="(max-width: 600px)" srcset="docs/assets/page-team-mobile.svg"><img src="docs/assets/page-team.svg" width="100%" alt="Team: the people who run the club"></picture></summary>

Coordinators, event managers, the media team and executive members, each with their role and links.

[Open the team page](https://artisti-new.vercel.app/team). When the committee changes, update the lists in [team.js](src/pages/team.js).

</details>

<details name="pages">
<summary><picture><source media="(max-width: 600px)" srcset="docs/assets/page-contact-mobile.svg"><img src="docs/assets/page-contact.svg" width="100%" alt="Contact: write to the club without leaving the page"></picture></summary>

Three boxes: name, email and message. If something goes wrong, the page says so and keeps what you typed.

<picture><img src="docs/assets/site-contact.jpg" width="100%" alt="The contact page, with boxes for name, email and message"></picture>

[Open the contact page](https://artisti-new.vercel.app/contact).

</details>

## Where a message goes

<picture><source media="(max-width: 600px)" srcset="docs/assets/message-mobile.svg"><img src="docs/assets/message.svg" width="100%" alt="A message goes from the form, to the server that checks every box is filled, to the database that keeps it marked unread"></picture>

The form sends the message to a small server, which also rejects badly formed email addresses and messages over 1,000 characters. The rest is saved in MongoDB as unread. There is no inbox screen yet, so the club reads messages in the database itself.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/suneater003/artisti-new.git
cd artisti-new
npm install
npm start
```

The site opens at `http://localhost:3000`. Everything except the contact form works at this point.

<details>
<summary><b>Turn on the contact form</b></summary>

<br>

You also need a MongoDB database, either on your computer or a free one from MongoDB Atlas.

1. Create a file called `backend/.env` containing your own database address:

   ```
   MONGODB_URI=your-mongodb-address
   ```

   This file holds a password, so Git is set to ignore it. Never commit it.

2. In a second terminal, start the server:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

It runs on port 5000, where the site looks for it by default. If it can't reach the database, it prints the likely reasons and stops.

</details>

<details>
<summary><b>Put it online</b></summary>

<br>

The site is hosted on Vercel and the contact server on Render.

| Where | Setting | Value |
|---|---|---|
| Vercel | `REACT_APP_API_URL` | The server's address, ending in `/api` |
| Render | `MONGODB_URI` | The database address |

[render.yaml](render.yaml) describes the server. Add the real database address in Render's dashboard, not in that file.

</details>

## Find your way around

| Folder | What's inside |
|---|---|
| [src/pages](src/pages) | The four pages and the sections of the home page |
| [src/components](src/components) | The menu and footer |
| [public/assets/artwork](public/assets/artwork) | The gallery's pictures |
| [backend](backend) | The contact server |

Built with React, React Router, Express and MongoDB.

## Still to do

- Make smaller copies of the artworks. Some are over 4 MB, which is slow on mobile data.
- Give the club a page for reading messages.
- Write real tests. The only one is the sample that comes with Create React App, and it doesn't match this site.

## Credits

Each artwork belongs to the artist named with it in the gallery. Please ask before using one. The code is available under the [MIT licence](LICENSE).

Say hello to the club on [Instagram](https://www.instagram.com/artistismit/) or [LinkedIn](https://www.linkedin.com/company/artisti-smit/).
