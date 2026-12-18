# Akshara Sethu Tuition Classes (MERN)

React (Vite) website with an Express and MongoDB backend that saves parent enquiries.

```
akshara-sethu-mern/
  client/   React website (Vite)
  server/   Express API + MongoDB (Mongoose)
```

## Run on your computer

You need Node.js 18 or newer and a MongoDB database (local, or a free MongoDB Atlas cluster).

```bash
npm run install:all
cp server/.env.example server/.env     # then open server/.env and fill in the values
npm run dev
```

Open http://localhost:5173

## Change your details

Open `client/src/data.js`. Phone number, address, teacher name and all subject lists are there.

## See the enquiries

Every enquiry from the website form is saved in MongoDB. To read them, call the API with your `ADMIN_KEY`:

```bash
curl -H "x-admin-key: YOUR_ADMIN_KEY" http://localhost:5000/api/enquiries
curl -H "x-admin-key: YOUR_ADMIN_KEY" "http://localhost:5000/api/enquiries?status=new"

# mark one as contacted or joined
curl -X PATCH -H "x-admin-key: YOUR_ADMIN_KEY" -H "Content-Type: application/json" \
  -d '{"status":"contacted"}' http://localhost:5000/api/enquiries/ENQUIRY_ID
```

## Put it online (one server for everything)

1. Create a free MongoDB Atlas cluster and copy its connection string.
2. Push this folder to a GitHub repository.
3. On a host such as Render, create a Web Service from the repository:
   - Build command: `npm run build`
   - Start command: `npm start`
   - Environment variables: `NODE_ENV=production`, `MONGODB_URI=<your Atlas string>`, `ADMIN_KEY=<long random secret>`
4. The host gives you a public link. Parents can open it without any account.
5. To use your own address such as aksharasethu.in, buy the domain and connect it in the host's settings.

## API

| Method | Path | Who | What |
| --- | --- | --- | --- |
| POST | `/api/enquiries` | parents | Save an enquiry (name, phone, syllabus, classLevel, message) |
| GET | `/api/enquiries` | owner | List enquiries, newest first |
| PATCH | `/api/enquiries/:id` | owner | Set status to new, contacted or joined |
| GET | `/api/health` | anyone | Check the server is running |
