import request from "supertest";
import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "../server.js";
import User from "../models/User.js";
import Profile from "../models/Profile.js";
import Interest from "../models/Interest.js";

dotenv.config();

describe("ShreeMatch API end-to-end", () => {
  let server;

  beforeAll(async () => {
    const mongoUri =
      process.env.MONGO_URI_TEST || "mongodb://localhost:27017/shree_match_test";
    await mongoose.connect(mongoUri);
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });

  beforeEach(async () => {
    await Promise.all([User.deleteMany({}), Profile.deleteMany({}), Interest.deleteMany({})]);
  });

  const registerUser = async (overrides = {}) => {
    const payload = {
      name: "Test User",
      email: "test@example.com",
      password: "Password123",
      ...overrides
    };
    const res = await request(app).post("/api/auth/register").send(payload);
    return res.body;
  };

  const loginUser = async ({ email, password }) => {
    const res = await request(app).post("/api/auth/login").send({ email, password });
    return res.body;
  };

  it("should register and login a user (auth)", async () => {
    const registerRes = await request(app).post("/api/auth/register").send({
      name: "Auth User",
      email: "auth@example.com",
      password: "Password123"
    });
    expect(registerRes.status).toBe(201);
    expect(registerRes.body.token).toBeDefined();
    expect(registerRes.body.user.email).toBe("auth@example.com");

    const loginRes = await request(app).post("/api/auth/login").send({
      email: "auth@example.com",
      password: "Password123"
    });
    expect(loginRes.status).toBe(200);
    expect(loginRes.body.token).toBeDefined();
  });

  it("should perform profile CRUD for a user", async () => {
    const { token, user } = await registerUser({
      email: "profile@example.com"
    });

    const createRes = await request(app)
      .post("/api/profile")
      .set("Authorization", `Bearer ${token}`)
      .send({
        gender: "female",
        dob: "1995-01-01",
        age: 29,
        height: 165,
        religion: "Hindu",
        city: "Delhi"
      });
    expect(createRes.status).toBe(201);
    const profileId = createRes.body._id;

    const meRes = await request(app)
      .get("/api/profile/me")
      .set("Authorization", `Bearer ${token}`);
    expect(meRes.status).toBe(200);
    expect(meRes.body._id).toBe(profileId);

    const updateRes = await request(app)
      .put(`/api/profile/${profileId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ city: "Mumbai" });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.city).toBe("Mumbai");

    const publicRes = await request(app).get("/api/profile").query({ gender: "female" });
    expect(publicRes.status).toBe(200);
    expect(publicRes.body.pagination).toBeDefined();
  });

  it("should handle interest send/accept/reject and matches", async () => {
    const { token: tokenA, user: userA } = await registerUser({
      email: "a@example.com"
    });
    const { token: tokenB, user: userB } = await registerUser({
      email: "b@example.com"
    });

    const sendRes = await request(app)
      .post("/api/interest/send")
      .set("Authorization", `Bearer ${tokenA}`)
      .send({ toUserId: userB.id || userB._id });
    expect(sendRes.status).toBe(201);
    const interestId = sendRes.body._id;

    const receivedRes = await request(app)
      .get("/api/interest/received")
      .set("Authorization", `Bearer ${tokenB}`);
    expect(receivedRes.status).toBe(200);
    expect(receivedRes.body.length).toBe(1);

    const acceptRes = await request(app)
      .put(`/api/interest/${interestId}/accept`)
      .set("Authorization", `Bearer ${tokenB}`);
    expect(acceptRes.status).toBe(200);
    expect(acceptRes.body.status).toBe("accepted");

    const matchesResA = await request(app)
      .get("/api/interest/matches")
      .set("Authorization", `Bearer ${tokenA}`);
    expect(matchesResA.status).toBe(200);
    expect(matchesResA.body.length).toBe(1);

    const matchesResB = await request(app)
      .get("/api/interest/matches")
      .set("Authorization", `Bearer ${tokenB}`);
    expect(matchesResB.status).toBe(200);
    expect(matchesResB.body.length).toBe(1);
  });

  it("should enforce role-based access for admin operations", async () => {
    const userPayload = await registerUser({ email: "useronly@example.com" });
    const userToken = userPayload.token;

    const adminUser = await User.create({
      name: "Admin",
      email: "admin@test.com",
      password: "hashed",
      role: "admin"
    });

    const jwt = (await import("jsonwebtoken")).default;
    const adminToken = jwt.sign(
      { id: adminUser._id, role: "admin" },
      process.env.JWT_SECRET || "devsecret"
    );

    const userRes = await request(app)
      .get("/api/admin/users")
      .set("Authorization", `Bearer ${userToken}`);
    expect(userRes.status).toBe(403);

    const adminRes = await request(app)
      .get("/api/admin/users")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(adminRes.status).toBe(200);
    expect(adminRes.body.data).toBeDefined();
  });
});

