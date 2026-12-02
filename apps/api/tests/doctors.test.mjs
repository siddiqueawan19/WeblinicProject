import {test} from "node:test";
import assert from "node:assert/strict";

const BASE_URL = "http://localhost:4000/api/v1/doctors";

test("Should retrieve an existing active doctor", async ()=>{

    const response = await fetch(
        `${BASE_URL}/test-doctor-001`
    );

    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.data.id,"test-doctor-001");
    assert.equal(body.data.firstName,"Amina");
})


test("Should return 404 for a nonexistent doctor", async () => {
  const response = await fetch(
    `${BASE_URL}/nonexistent-test-doctor`
  );

  const body = await response.json();

  assert.equal(response.status, 404);
  assert.equal(body.success, false);
});

test("Should not expose an inactive doctor", async () => {
  const response = await fetch(
    `${BASE_URL}/test-doctor-003`
  );

  assert.equal(response.status, 404);
});

test("Should return only active matching doctors", async () => {
  const response = await fetch(
    `${BASE_URL}?search=WeblinicTest`
  );

  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.data.doctors.length, 2);
  assert.equal(body.data.pagination.total, 2);

  assert.deepEqual(
    body.data.doctors.map((doctor) => doctor.id),
    ["test-doctor-001", "test-doctor-002"]
  );
});

test("Should filter doctors by specialty", async () => {
  const response = await fetch(
    `${BASE_URL}?search=WeblinicTest&specialty=cardiology`
  );

  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.data.doctors.length, 1);
  assert.equal(body.data.doctors[0].id, "test-doctor-001");
});

test("Should paginate doctor records correctly", async () => {
  const response = await fetch(
    `${BASE_URL}?search=WeblinicTest&page=2&limit=1`
  );

  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.data.doctors.length, 1);
  assert.equal(body.data.doctors[0].id, "test-doctor-002");
  assert.equal(body.data.pagination.total, 2);
  assert.equal(body.data.pagination.totalPages, 2);
  assert.equal(body.data.pagination.hasNextPage, false);
});

test("Should reject an invalid page number", async () => {
  const response = await fetch(
    `${BASE_URL}?page=0`
  );

  assert.equal(response.status, 400);
});

test("Should reject an excessive page limit", async () => {
  const response = await fetch(
    `${BASE_URL}?limit=100`
  );

  assert.equal(response.status, 400);
});
