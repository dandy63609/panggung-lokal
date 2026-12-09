const request = require('supertest');
const app = require('../app');
const db = require('../utils/db');
const Notification = require('../models/Notification');
const Report = require('../models/Report');
const User = require('../models/User');
const BandProfile = require('../models/BandProfile');
const Connection = require('../models/Connection');
const { hashPassword } = require('../utils/password');
const { resolveClientIp, clientKeyGenerator } = require('../middleware/rateLimiter');

describe('Production Health Regression Tests', () => {
  describe('API Cache-Control headers', () => {
    it('sets no-store Cache-Control on /api/* responses', async () => {
      const res = await request(app).get('/api/settings/public');
      expect(res.status).toBe(200);
      expect(res.headers['cache-control']).toMatch(/no-store/i);
      expect(res.headers['pragma']).toBe('no-cache');
    });
  });

  describe('Cloudflare-aware rate limiter IP resolution', () => {
    it('prefers cf-connecting-ip over x-forwarded-for and req.ip', () => {
      const req = {
        headers: {
          'cf-connecting-ip': '203.0.113.42',
          'x-forwarded-for': '198.51.100.9, 10.0.0.1',
        },
        ip: undefined,
      };
      expect(resolveClientIp(req)).toBe('203.0.113.42');
      expect(clientKeyGenerator(req)).toBe('203.0.113.42');
    });

    it('falls back cleanly when req.ip is undefined under Workers', () => {
      const req = { headers: {}, ip: undefined };
      expect(resolveClientIp(req)).toBe('');
      expect(clientKeyGenerator(req)).toBe('unknown');
    });
  });

  describe('Notification model queries match real schema columns', () => {
    let eoUser;
    let bandUser;
    let bandProfile;
    let reportRecord;

    beforeAll(async () => {
      const ts = Date.now();
      const pw = await hashPassword('TestPass123!');
      eoUser = await User.create(`eo-notif-${ts}@example.com`, pw, 'general');
      bandUser = await User.create(`band-notif-${ts}@example.com`, pw, 'band');
      bandProfile = await BandProfile.create({
        userId: bandUser.id,
        bandName: `Notif Test Band ${ts}`,
        genre: 'Indie',
        locationCity: 'Kota Semarang',
      });
      await Connection.create({
        organizerUserId: eoUser.id,
        bandProfileId: bandProfile.id,
        connectionType: 'whatsapp',
        eventName: 'Kampus Fest',
      });
      reportRecord = await Report.create({
        reporterUserId: eoUser.id,
        reportedEntityType: 'band_profile',
        reportedEntityId: bandProfile.id,
        reason: 'Kontak tidak aktif',
      });
    });

    afterAll(async () => {
      if (reportRecord?.id) {
        await db.query('DELETE FROM reports WHERE id = $1', [reportRecord.id]).catch(() => {});
      }
      if (bandProfile?.id) {
        await db.query('DELETE FROM connections WHERE band_profile_id = $1', [bandProfile.id]).catch(() => {});
        await db.query('DELETE FROM band_profiles WHERE id = $1', [bandProfile.id]).catch(() => {});
      }
      if (eoUser?.id) {
        await db.query('DELETE FROM users WHERE id = $1', [eoUser.id]).catch(() => {});
      }
      if (bandUser?.id) {
        await db.query('DELETE FROM users WHERE id = $1', [bandUser.id]).catch(() => {});
      }
    });

    it('loads admin report notifications without missing-column SQL errors', async () => {
      const result = await Notification.listForUser({ id: 'mock-admin', accountType: 'admin' });
      const found = result.items.find((item) => item.id === `report:${reportRecord.id}`);
      expect(found).toBeDefined();
      expect(found.title).toContain('band_profile');
      expect(found.message).toContain('Kontak tidak aktif');
    });

    it('loads organizer inquiry notifications without querying nonexistent bp.slug', async () => {
      const result = await Notification.listForUser({ id: eoUser.id, accountType: 'general' });
      const found = result.items.find((item) => item.type === 'booking_inquiry');
      expect(found).toBeDefined();
      expect(found.link).toBe(`/band/${bandProfile.id}`);
    });
  });
});
