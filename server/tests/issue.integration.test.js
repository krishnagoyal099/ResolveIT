import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';
import connectDB from '../config/db.js';
import Issue from '../models/Issue.js';

// ---------------------------------------------------------------------------
// Test database wiring
// ---------------------------------------------------------------------------
// app.js loads `server/.env` via dotenv when it is imported (imports are
// hoisted, so app.js executes first). We then repoint process.env.MONGODB_URI
// at the TEST database. connectDB() reads MONGODB_URI at CALL time and caches
// the connection on global.mongoose, so every request flowing through the /api
// middleware in app.js reuses this cached connection to the TEST database.
const TEST_URI = process.env.MONGODB_TEST_URI;
const TEST_DB_NAME = 'resolveit_test';

// Guard: never fall back silently to MONGODB_URI — that is the DEV database,
// and beforeEach() wipes whatever database this suite is connected to.
if (!TEST_URI) {
  throw new Error(
    'MONGODB_TEST_URI is not set. Add it to server/.env, pointing at a dedicated ' +
      'test database (e.g. ...mongodb.net/resolveit_test?retryWrites=true&w=majority). ' +
      'Never point it at your development database — these tests delete all issues ' +
      'before every test case.'
  );
}

process.env.MONGODB_URI = TEST_URI;
process.env.NODE_ENV = 'test';

const HOUR = 60 * 60 * 1000;

// ---------------------------------------------------------------------------
// Deterministic seed data (12 documents)
// ---------------------------------------------------------------------------
// Totals:            Pending 5 | In Progress 3 | Resolved 4
// Priorities:        Low 3 | Medium 5 | High 4
// Categories:        Electrical 2 | Plumbing 3 | Internet 2 | Furniture 2 | Cleaning 1 | Other 2
// resolutionRate:    4 / 12 = 33.3
//
// Explicit createdAt values are preserved by Mongoose, so newest-first order is:
// [12, 11, 10, 9, 8] [7, 6, 5, 4, 3] [2, 1]   (index = row number below)
const buildSeedIssues = () => {
  const now = Date.now();
  const at = (hoursAgo) => new Date(now - hoursAgo * HOUR);

  const rows = [
    // [title, description, category, priority, status, hoursAgo]
    ['Ceiling lights flickering in Room 101', 'Three fluorescent ceiling panels in Room 101 flicker continuously and cause eye strain during evening study sessions.', 'Electrical', 'Medium', 'Pending', 264],
    ['Water leak under kitchen sink', 'A steady drip from the P-trap under the pantry sink has formed a puddle on the floor and needs urgent resealing.', 'Plumbing', 'High', 'In Progress', 240],
    ['Wi-Fi keeps disconnecting in study hall', 'The access point serving the main study hall drops client connections every few minutes during evening peak usage.', 'Internet', 'Medium', 'Pending', 216],
    ['Broken chair in meeting room', 'One office chair in meeting room 2 has a failed gas lift cylinder and sinks to the lowest height whenever someone sits down.', 'Furniture', 'Low', 'Resolved', 192],
    ['Corridor cleaning not scheduled', 'The second floor corridor has not been mopped this week and dust is accumulating along the skirting near the stairwell.', 'Cleaning', 'Medium', 'Resolved', 168],
    ['Power outlet sparking in Lab 3', 'A wall socket in Lab 3 produced visible sparks when a projector was plugged in. The circuit needs immediate inspection.', 'Electrical', 'High', 'Pending', 144],
    ['Blocked drain in restroom 2B', 'The floor drain in restroom 2B is completely blocked and water is pooling around the wash basins after every use.', 'Plumbing', 'Medium', 'In Progress', 120],
    ['Ethernet port dead at workstation 12', 'The RJ45 wall jack at workstation 12 shows no link light on any laptop tested. The patch cable was already replaced.', 'Internet', 'High', 'Resolved', 96],
    ['Wobbly desk in library corner', 'The study desk in the northeast corner of the library rocks noticeably when leaned on and needs its feet re-leveled.', 'Furniture', 'Low', 'Pending', 72],
    ['Water fountain leaking in gym', 'The drinking fountain near the gym entrance leaks from the base and leaves a slippery patch on the tiled floor.', 'Plumbing', 'Medium', 'Resolved', 48],
    ['Projector remote batteries dead', 'The ceiling projector remote in lecture hall B has completely dead batteries and cannot power the unit on.', 'Other', 'Low', 'Pending', 24],
    ['Server room AC not cooling', 'The dedicated air conditioner in the server room is running but only blows warm air, putting the equipment at risk of overheating.', 'Other', 'High', 'In Progress', 12],
  ];

  return rows.map(([title, description, category, priority, status, hoursAgo]) => ({
    title,
    description,
    category,
    priority,
    status,
    createdAt: at(hoursAgo),
    updatedAt: at(hoursAgo),
  }));
};

let seededIssues = [];

describe('ResolveIt API — MongoDB Integration Suite', () => {
  beforeAll(async () => {
    await connectDB();

    // Safety guard: hard-refuse to run against anything except the test DB.
    if (mongoose.connection.name !== TEST_DB_NAME) {
      await mongoose.connection.close();
      throw new Error(
        `Integration tests refuse to run against database "${mongoose.connection.name}". ` +
          `Expected "${TEST_DB_NAME}". Fix MONGODB_TEST_URI in server/.env.`
      );
    }
  }, 30000);

  beforeEach(async () => {
    await Issue.deleteMany({});
    seededIssues = await Issue.insertMany(buildSeedIssues());
  });

  afterAll(async () => {
    if (mongoose.connection.readyState === 1) {
      await Issue.deleteMany({});
      await mongoose.connection.close();
    }
  });

  // ------------------------------------------------------------------ POST --
  it('POST /api/issues persists a new issue and applies schema defaults (201)', async () => {
    const res = await request(app).post('/api/issues').send({
      title: 'Fire alarm panel chirping in east stairwell',
      description: 'The fire alarm panel in the east stairwell emits a single chirp every forty seconds overnight.',
      category: 'Other',
      priority: 'High',
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data._id).toBeDefined();
    expect(res.body.data.status).toBe('Pending'); // schema default applied
    expect(res.body.data.createdAt).toBeDefined();

    // Verify it was genuinely persisted in MongoDB, not just echoed back.
    const doc = await Issue.findById(res.body.data._id).lean();
    expect(doc).not.toBeNull();
    expect(doc.title).toBe('Fire alarm panel chirping in east stairwell');
  });

  it('POST /api/issues rejects an invalid payload (400) without writing to the database', async () => {
    const res = await request(app).post('/api/issues').send({
      title: 'Bad',
      description: 'Nope',
      category: 'NotACategory',
      priority: 'Urgent',
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors).toHaveLength(4); // title, description, category, priority

    const count = await Issue.countDocuments({ title: 'Bad' });
    expect(count).toBe(0);
  });

  it('a newly created issue is immediately reflected in the dashboard statistics', async () => {
    const createRes = await request(app).post('/api/issues').send({
      title: 'Elevator door stuck on floor 3',
      description: 'The east elevator door refuses to close fully and keeps reopening whenever it reaches floor 3.',
      category: 'Other',
      priority: 'Low',
      status: 'Resolved',
    });
    expect(createRes.statusCode).toBe(201);

    const statsRes = await request(app).get('/api/issues/stats');
    expect(statsRes.statusCode).toBe(200);
    expect(statsRes.body.data.total).toBe(13);          // 12 seeded + 1 new
    expect(statsRes.body.data.statusCounts.Resolved).toBe(5);
    expect(statsRes.body.data.resolutionRate).toBe(38.5); // 5 / 13
    expect(statsRes.body.data.recentIssues[0].title).toBe('Elevator door stuck on floor 3');
  });

  // ------------------------------------------------- GET list / query params --
  it('GET /api/issues returns every seeded issue with pagination metadata', async () => {
    const res = await request(app).get('/api/issues?limit=100');

    expect(res.statusCode).toBe(200);
    expect(res.body.data).toHaveLength(12);
    expect(res.body.meta).toMatchObject({ total: 12, page: 1, limit: 100, pages: 1 });
  });

  it('GET /api/issues?search= performs a case-insensitive title match', async () => {
    const res = await request(app).get('/api/issues?search=water&limit=100');

    expect(res.statusCode).toBe(200);
    expect(res.body.meta.total).toBe(2);
    const titles = res.body.data.map((i) => i.title);
    expect(titles).toContain('Water leak under kitchen sink');
    expect(titles).toContain('Water fountain leaking in gym');
  });

  it('GET /api/issues?status= filters by status', async () => {
    const res = await request(app).get('/api/issues?status=Resolved&limit=100');

    expect(res.statusCode).toBe(200);
    expect(res.body.meta.total).toBe(4);
    expect(res.body.data.every((i) => i.status === 'Resolved')).toBe(true);
  });

  it('GET /api/issues?priority= filters by priority', async () => {
    const res = await request(app).get('/api/issues?priority=High&limit=100');

    expect(res.statusCode).toBe(200);
    expect(res.body.meta.total).toBe(4);
    expect(res.body.data.every((i) => i.priority === 'High')).toBe(true);
  });

  it('GET /api/issues?category= filters by category', async () => {
    const res = await request(app).get('/api/issues?category=Electrical&limit=100');

    expect(res.statusCode).toBe(200);
    expect(res.body.meta.total).toBe(2);
    expect(res.body.data.every((i) => i.category === 'Electrical')).toBe(true);
  });

  it('combined filters intersect correctly', async () => {
    const res = await request(app).get('/api/issues?status=Resolved&priority=Low&limit=100');

    expect(res.statusCode).toBe(200);
    expect(res.body.meta.total).toBe(1);
    expect(res.body.data[0].title).toBe('Broken chair in meeting room');
  });

  it('sort=oldest returns the oldest seeded issue first', async () => {
    const res = await request(app).get('/api/issues?sort=oldest&limit=100');

    expect(res.statusCode).toBe(200);
    expect(res.body.data[0].title).toBe('Ceiling lights flickering in Room 101'); // 264h old
  });

  it('sort=newest (the default) returns the newest seeded issue first', async () => {
    const res = await request(app).get('/api/issues?sort=newest&limit=100');

    expect(res.statusCode).toBe(200);
    expect(res.body.data[0].title).toBe('Server room AC not cooling'); // 12h old
  });

  it('pagination returns the correct page slice and metadata', async () => {
    const res = await request(app).get('/api/issues?page=2&limit=5');

    expect(res.statusCode).toBe(200);
    expect(res.body.data).toHaveLength(5);
    expect(res.body.meta).toMatchObject({ total: 12, page: 2, limit: 5, pages: 3 });
    // Newest-first order: [12,11,10,9,8] [7,6,5,4,3] [2,1] -> page 2 starts at row 7
    expect(res.body.data[0].title).toBe('Blocked drain in restroom 2B');
    expect(res.body.data[4].title).toBe('Wi-Fi keeps disconnecting in study hall');
  });

  // ------------------------------------------------------------ GET single --
  it('GET /api/issues/:id returns one seeded issue', async () => {
    const target = seededIssues[0];
    const res = await request(app).get(`/api/issues/${target._id}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe('Ceiling lights flickering in Room 101');
    expect(res.body.data.category).toBe('Electrical');
  });

  it('GET /api/issues/:id returns 404 for a valid but unknown ObjectId', async () => {
    const unknownId = new mongoose.Types.ObjectId().toHexString();
    const res = await request(app).get(`/api/issues/${unknownId}`);

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/Issue not found/);
  });

  it('GET /api/issues/:id returns 400 for a malformed ObjectId', async () => {
    const res = await request(app).get('/api/issues/not-an-object-id');

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/Invalid issue ID format/);
  });

  // ------------------------------------------------------------------- PUT --
  it('PUT /api/issues/:id updates fields and refreshes updatedAt (200)', async () => {
    const target = seededIssues[0]; // seeded 264 hours ago
    const res = await request(app).put(`/api/issues/${target._id}`).send({
      title: 'Ceiling lights fully replaced in Room 101',
      description: 'All three fluorescent panels in Room 101 were swapped for new LED panels and verified working.',
      category: 'Electrical',
      priority: 'Low',
      status: 'Resolved',
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe('Ceiling lights fully replaced in Room 101');
    expect(res.body.data.status).toBe('Resolved');
    expect(res.body.data.priority).toBe('Low');

    // Verify persistence in MongoDB + timestamps were bumped.
    const stored = await Issue.findById(target._id).lean();
    expect(stored.status).toBe('Resolved');
    expect(new Date(stored.updatedAt).getTime()).toBeGreaterThan(
      new Date(stored.createdAt).getTime()
    );
  });

  it('PUT /api/issues/:id rejects an invalid enum value (400)', async () => {
    const res = await request(app)
      .put(`/api/issues/${seededIssues[0]._id}`)
      .send({ priority: 'Urgent' });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors).toContain('Priority must be one of: Low, Medium, High');
  });

  it('PUT /api/issues/:id returns 404 for a nonexistent issue', async () => {
    const unknownId = new mongoose.Types.ObjectId().toHexString();
    const res = await request(app)
      .put(`/api/issues/${unknownId}`)
      .send({ status: 'Resolved' });

    expect(res.statusCode).toBe(404);
  });

  // ---------------------------------------------------------------- DELETE --
  it('DELETE /api/issues/:id removes the issue; follow-up GET and DELETE return 404', async () => {
    const target = seededIssues[1];

    const delRes = await request(app).delete(`/api/issues/${target._id}`);
    expect(delRes.statusCode).toBe(200);
    expect(delRes.body.data.id).toBe(String(target._id));

    const getRes = await request(app).get(`/api/issues/${target._id}`);
    expect(getRes.statusCode).toBe(404);

    const delAgain = await request(app).delete(`/api/issues/${target._id}`);
    expect(delAgain.statusCode).toBe(404);
  });

  // ----------------------------------------------------------------- STATS --
  it('GET /api/issues/stats returns counts aggregated live from MongoDB', async () => {
    const res = await request(app).get('/api/issues/stats');

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);

    const data = res.body.data;
    expect(data.total).toBe(12);
    expect(data.statusCounts).toEqual({ Pending: 5, 'In Progress': 3, Resolved: 4 });
    expect(data.priorityCounts).toEqual({ Low: 3, Medium: 5, High: 4 });
    expect(data.categoryCounts).toEqual({
      Electrical: 2,
      Plumbing: 3,
      Internet: 2,
      Furniture: 2,
      Cleaning: 1,
      Other: 2,
    });
    expect(data.resolutionRate).toBe(33.3);
    expect(data.recentIssues).toHaveLength(5);
    expect(data.recentIssues[0].title).toBe('Server room AC not cooling');
  });
});