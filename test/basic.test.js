import test from 'node:test';
import assert from 'node:assert/strict';

process.env.NODE_ENV = 'test';
const { default: app } = await import('../src/server.js');

test('health endpoint returns status ok', async () => {
  const server = app.listen(0);
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 3000;

  try {
    const response = await fetch(`http://127.0.0.1:${port}/health`);
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.equal(payload.status, 'ok');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('petugas validation fails on missing fields', async () => {
  const server = app.listen(0);
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 3000;

  try {
    const token = await loginAsAdmin(port);
    const response = await fetch(`http://127.0.0.1:${port}/api/v1/petugas`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({})
    });
    const payload = await response.json();

    assert.equal(response.status, 400);
    assert.equal(payload.code, 'BAD_REQUEST');
    assert.ok(typeof payload.message === 'string' && payload.message.includes('Field wajib diisi'));
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('petugas numeric validation fails for non-numeric idUser', async () => {
  const server = app.listen(0);
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 3000;

  try {
    const token = await loginAsAdmin(port);
    const uniqueKode = `PTG_VAL_${Date.now()}`;
    const response = await fetch(`http://127.0.0.1:${port}/api/v1/petugas`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ idUser: 'not-a-number', kodePetugas: uniqueKode, namaPetugas: 'Invalid Numeric' })
    });
    const payload = await response.json();

    assert.equal(response.status, 400);
    assert.equal(payload.code, 'BAD_REQUEST');
    assert.ok(typeof payload.message === 'string' && payload.message.includes('Field numerik tidak valid'));
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('docs routes serve openapi.json and swagger UI', async () => {
  const server = app.listen(0);
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 3000;

  try {
    const openapiRes = await fetch(`http://127.0.0.1:${port}/api/v1/openapi.json`);
    const openapi = await openapiRes.json();
    assert.equal(openapiRes.status, 200);
    assert.equal(openapi.openapi, '3.0.3');

    const docsRes = await fetch(`http://127.0.0.1:${port}/api/v1/docs`);
    const docsText = await docsRes.text();
    assert.equal(docsRes.status, 200);
    assert.ok(docsText.includes('swagger-ui'));
    assert.ok(docsText.includes('/api/v1/openapi.json'));
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

const loginAsAdmin = async (port) => {
  const response = await fetch(`http://127.0.0.1:${port}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username: 'admin', password: 'admin123' })
  });
  const payload = await response.json();
  assert.equal(response.status, 200);
  assert.ok(payload.token);
  return payload.token;
};

test('login returns a token for valid credentials', async () => {
  const server = app.listen(0);
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 3000;

  try {
    await loginAsAdmin(port);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('absensi check-in and check-out work', async () => {
  const server = app.listen(0);
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 3000;

  try {
    const token = await loginAsAdmin(port);
    const checkInResponse = await fetch(`http://127.0.0.1:${port}/api/v1/mobile/absensi/check-in`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ idPetugas: 1, latitude: -5.145, longitude: 119.432 })
    });

    const checkInPayload = await checkInResponse.json();
    assert.equal(checkInResponse.status, 201);
    assert.equal(checkInPayload.absensi.status, 'CHECKED_IN');

    const checkOutResponse = await fetch(`http://127.0.0.1:${port}/api/v1/mobile/absensi/check-out`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ idPetugas: 1 })
    });

    const checkOutPayload = await checkOutResponse.json();
    assert.equal(checkOutResponse.status, 200);
    assert.equal(checkOutPayload.absensi.status, 'CHECKED_OUT');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('setoran endpoint accepts cash deposit', async () => {
  const server = app.listen(0);
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 3000;

  try {
    const token = await loginAsAdmin(port);
    const response = await fetch(`http://127.0.0.1:${port}/api/v1/setoran`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ idPetugas: 1, jumlah: 250000 })
    });

    const payload = await response.json();
    assert.equal(response.status, 201);
    assert.equal(payload.setoran.status, 'TERKIRIM');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('dashboard and laporan endpoints return database summaries', async () => {
  const server = app.listen(0);
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 3000;

  try {
    const token = await loginAsAdmin(port);
    const dashboardResponse = await fetch(`http://127.0.0.1:${port}/api/v1/dashboard/today`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const dashboardPayload = await dashboardResponse.json();

    assert.equal(dashboardResponse.status, 200);
    assert.equal(dashboardPayload.success, true);
    assert.ok(typeof dashboardPayload.summary.totalPasar === 'number');
    assert.ok(typeof dashboardPayload.summary.totalTransaksi === 'number');
    assert.ok(typeof dashboardPayload.summary.totalSetoran === 'number');

    const laporanResponse = await fetch(`http://127.0.0.1:${port}/api/v1/laporan/pad`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const laporanPayload = await laporanResponse.json();

    assert.equal(laporanResponse.status, 200);
    assert.equal(laporanPayload.success, true);
    assert.ok(Array.isArray(laporanPayload.laporan));
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('petugas CRUD endpoints work with admin token', async () => {
  const server = app.listen(0);
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 3000;

  try {
    const token = await loginAsAdmin(port);

    const uniqueKode = `PTG_TEST_${Date.now()}`;
    const createResponse = await fetch(`http://127.0.0.1:${port}/api/v1/petugas`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ idUser: 1, kodePetugas: uniqueKode, namaPetugas: 'Petugas Test' })
    });
    const createPayload = await createResponse.json();

    assert.equal(createResponse.status, 201);
    assert.equal(createPayload.success, true);
    assert.ok(createPayload.data, 'Expected create response to include data');
    assert.equal(createPayload.data.kode_petugas, uniqueKode);
    assert.equal(createPayload.data.nama_petugas, 'Petugas Test');
    assert.ok(createPayload.data.id_petugas, 'Expected petugas ID to be present');

    const petugasId = Number(createPayload.data.id_petugas);

    const listResponse = await fetch(`http://127.0.0.1:${port}/api/v1/petugas`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const listPayload = await listResponse.json();

    assert.equal(listResponse.status, 200);
    assert.equal(listPayload.success, true);
    assert.ok(Array.isArray(listPayload.data));
    assert.ok(listPayload.data.some((item) => Number(item.id_petugas) === petugasId));

    const detailResponse = await fetch(`http://127.0.0.1:${port}/api/v1/petugas/${petugasId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const detailPayload = await detailResponse.json();

    assert.equal(detailResponse.status, 200);
    assert.equal(detailPayload.success, true);
    assert.equal(Number(detailPayload.data.id_petugas), petugasId);

    const updateResponse = await fetch(`http://127.0.0.1:${port}/api/v1/petugas/${petugasId}`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ namaPetugas: 'Petugas Test Updated' })
    });
    const updatePayload = await updateResponse.json();

    assert.equal(updateResponse.status, 200);
    assert.equal(updatePayload.success, true);
    assert.equal(updatePayload.data.nama_petugas, 'Petugas Test Updated');

    const deleteResponse = await fetch(`http://127.0.0.1:${port}/api/v1/petugas/${petugasId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    const deletePayload = await deleteResponse.json();

    assert.equal(deleteResponse.status, 200);
    assert.equal(deletePayload.success, true);
    assert.equal(Number(deletePayload.data.id_petugas), petugasId);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
