import {
  SRI_LANKA_DISTRICTS,
  ROLES,
  ROLE_KEYS,
  isValidIndexNo,
  normalizeSriLankanPhone,
  validateGroupMembers,
  checkStudentCompatibility,
  findMergeSuggestions
} from "./rules.js";
import { renderAppHtml } from "./html.js";
import { ICON_PNG_BASE64 } from "./icon.js";

let cachedIconBytes = null;
function getIconBytes() {
  if (!cachedIconBytes) {
    const bin = atob(ICON_PNG_BASE64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    cachedIconBytes = bytes;
  }
  return cachedIconBytes;
}

const enc = new TextEncoder();
const dec = new TextDecoder();

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer"
};

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...SECURITY_HEADERS,
      ...extraHeaders
    }
  });
}

function errorResponse(message, status = 400, details = undefined) {
  return jsonResponse(
    details ? { error: message, details } : { error: message },
    status
  );
}

function logEvent(level, event, data = {}) {
  const entry = {
    ts: new Date().toISOString(),
    level,
    event,
    ...data
  };
  if (level === "error") {
    console.error(JSON.stringify(entry));
  } else {
    console.log(JSON.stringify(entry));
  }
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function base64UrlEncode(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function sha256Bytes(str) {
  const digest = await crypto.subtle.digest("SHA-256", enc.encode(String(str)));
  return new Uint8Array(digest);
}

async function sha256Hex(str) {
  return bytesToHex(await sha256Bytes(str));
}

async function timingSafeEqualStr(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const [ha, hb] = await Promise.all([sha256Bytes(a), sha256Bytes(b)]);
  let diff = 0;
  for (let i = 0; i < ha.length; i++) {
    diff |= ha[i] ^ hb[i];
  }
  return diff === 0;
}

async function hashPin(pin) {
  const saltBytes = new Uint8Array(16);
  crypto.getRandomValues(saltBytes);
  const salt = bytesToHex(saltBytes);
  const digest = await sha256Hex(`${salt}:${pin}`);
  return `${salt}:${digest}`;
}

async function verifyPin(pin, storedHash) {
  if (typeof pin !== "string" || typeof storedHash !== "string") return false;
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedDigest] = parts;
  const actualDigest = await sha256Hex(`${salt}:${pin}`);
  return timingSafeEqualStr(actualDigest, expectedDigest);
}

async function getHmacKey(secret) {
  return crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function signSessionToken(payload, secret, ttlSeconds = 12 * 3600) {
  const fullPayload = {
    ...payload,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + ttlSeconds
  };
  const payloadB64 = base64UrlEncode(enc.encode(JSON.stringify(fullPayload)));
  const key = await getHmacKey(secret);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(payloadB64)));
  return `${payloadB64}.${base64UrlEncode(sig)}`;
}

async function verifySessionToken(token, secret) {
  if (!token || typeof token !== "string" || !secret) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  try {
    const key = await getHmacKey(secret);
    const sigBytes = base64UrlDecode(sigB64);
    const ok = await crypto.subtle.verify("HMAC", key, sigBytes, enc.encode(payloadB64));
    if (!ok) return null;
    const payload = JSON.parse(dec.decode(base64UrlDecode(payloadB64)));
    if (!payload || typeof payload.exp !== "number" || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

async function requireAuth(request, env, allowedRoles, missingMsg = "Authentication required.") {
  const authHeader = request.headers.get("Authorization") || "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return { ok: false, response: errorResponse(missingMsg, 401) };
  }
  const session = await verifySessionToken(match[1].trim(), env.SESSION_SECRET);
  if (!session || !allowedRoles.includes(session.role)) {
    return { ok: false, response: errorResponse("Forbidden or expired session.", 403) };
  }
  return { ok: true, session };
}

async function getOptionalStudentSession(request, env) {
  const authHeader = request.headers.get("Authorization") || "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  const session = await verifySessionToken(match[1].trim(), env.SESSION_SECRET);
  if (!session || session.role !== "student" || !session.profileId) return null;
  return session;
}

async function readJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function validatePinFormat(pin) {
  return typeof pin === "string" && /^\d{4}$/.test(pin.trim());
}

function sanitizeText(val, maxLen = 120) {
  return String(val ?? "").trim().slice(0, maxLen);
}

function sanitizeMembers(members) {
  if (!Array.isArray(members)) return [];
  return members.map((m) => {
    const clean = {
      name: sanitizeText(m?.name, 80),
      role: sanitizeText(m?.role, 10),
      district: sanitizeText(m?.district, 40)
    };
    const indexNo = sanitizeText(m?.index_no, 20);
    if (indexNo) clean.index_no = indexNo;
    return clean;
  });
}

function validateMemberIndexNumbers(members) {
  for (let i = 0; i < members.length; i++) {
    const idx = members[i]?.index_no;
    if (idx !== undefined && String(idx).trim() !== "" && !isValidIndexNo(String(idx))) {
      return `Member ${i + 1} index number must match 26XXXXA format (starts with 26, 4 digits, ends with CAPITAL letter).`;
    }
  }
  return null;
}

const INDEX_NO_ERROR_MSG =
  "Index number is mandatory and must be in format 26XXXXA (starts with 26, 4 digits, last character MUST be a CAPITAL letter, e.g. 264123A).";

async function getSettingsMap(db) {
  const { results } = await db.prepare("SELECT key, value FROM settings").all();
  const map = {
    announcement: "",
    official_form_url: "https://forms.gle/rF1bxH19BKzWCPiD6",
    official_sheet_url: "https://docs.google.com/spreadsheets/d/1LygRY5hyvoYGmAEKZdYoGP9ahyx0F54JyNPIJg7tChI/edit?usp=sharing",
    min_districts: "3",
    posting_enabled: "true",
    registration_enabled: "false",
    deadline_text: "December 17, 2026"
  };
  for (const row of results || []) {
    map[row.key] = row.value;
  }
  return map;
}

function formatProfilePublic(row) {
  return {
    id: row.id,
    index_no: row.index_no,
    name: row.name,
    role: row.role,
    district: row.district,
    whatsapp: row.whatsapp,
    skills: row.skills || "",
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

function formatStudentPublic(row) {
  return {
    id: row.id,
    profile_id: row.profile_id || null,
    name: row.name,
    index_no: row.index_no,
    role: row.role,
    district: row.district,
    whatsapp: row.whatsapp,
    skills: row.skills,
    note: row.note,
    status: row.status,
    matched_group_id: row.matched_group_id,
    verified_by_rep: Boolean(row.verified_by_rep),
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

function formatGroupPublic(row, minDistricts) {
  let members = [];
  try {
    members = JSON.parse(row.members_json || "[]");
  } catch {
    members = [];
  }
  const validation = validateGroupMembers(members, minDistricts);
  return {
    id: row.id,
    profile_id: row.profile_id || null,
    leader_index_no: row.leader_index_no || "",
    team_name: row.team_name,
    leader_name: row.leader_name,
    leader_whatsapp: row.leader_whatsapp,
    members,
    target_combo: row.target_combo,
    note: row.note,
    status: row.status,
    verified_by_rep: Boolean(row.verified_by_rep),
    created_at: row.created_at,
    updated_at: row.updated_at,
    validation
  };
}

async function getActiveRequestsForProfile(db, profileId, excludeType = null, excludeId = null) {
  if (!profileId) {
    return { hasActive: false, activeSolo: [], activeGroup: [], activeSummary: null };
  }
  const [soloRes, groupRes] = await Promise.all([
    db.prepare("SELECT id, status, created_at FROM students WHERE profile_id = ? AND status = 'looking'").bind(profileId).all(),
    db.prepare("SELECT id, team_name, status, created_at FROM groups WHERE profile_id = ? AND status = 'open'").bind(profileId).all()
  ]);
  const activeSolo = (soloRes.results || []).filter((s) => !(excludeType === "solo" && s.id === excludeId));
  const activeGroup = (groupRes.results || []).filter((g) => !(excludeType === "group" && g.id === excludeId));
  const hasActive = activeSolo.length > 0 || activeGroup.length > 0;
  let activeSummary = null;
  if (activeSolo.length > 0) {
    activeSummary = { type: "solo", id: activeSolo[0].id, label: "Solo Request (Looking for a Group)" };
  } else if (activeGroup.length > 0) {
    activeSummary = { type: "group", id: activeGroup[0].id, label: `Group Request (${activeGroup[0].team_name})` };
  }
  return { hasActive, activeSolo, activeGroup, activeSummary };
}

function computeStats(students, groups) {
  const soloByRole = { IT_M: 0, IT_F: 0, ITM_M: 0, ITM_F: 0 };
  let matchedStudents = 0;
  for (const s of students) {
    if (s.status === "looking" && soloByRole[s.role] !== undefined) {
      soloByRole[s.role] += 1;
    } else if (s.status === "matched") {
      matchedStudents += 1;
    }
  }

  const demandByRole = { IT_M: 0, IT_F: 0, ITM_M: 0, ITM_F: 0 };
  let openGroups = 0;
  let fullOrSubmittedGroups = 0;
  for (const g of groups) {
    if (g.status === "open") {
      openGroups += 1;
      for (const r of ROLE_KEYS) {
        demandByRole[r] += g.validation?.neededRolesUnion?.[r] || 0;
      }
    } else if (g.status === "full" || g.status === "submitted") {
      fullOrSubmittedGroups += 1;
    }
  }

  return {
    soloLookingTotal: Object.values(soloByRole).reduce((a, b) => a + b, 0),
    soloByRole,
    matchedStudents,
    openGroups,
    fullOrSubmittedGroups,
    demandByRole
  };
}

async function writeAuditLog(db, session, action, targetType, targetId, details = "") {
  await db
    .prepare(
      `INSERT INTO audit_logs (id, actor_role, actor_name, action, target_type, target_id, details, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      crypto.randomUUID(),
      session.role,
      session.name || session.role,
      action,
      targetType,
      targetId,
      sanitizeText(details, 300),
      new Date().toISOString()
    )
    .run();
}

function csvEscape(val) {
  let s = String(val ?? "");
  // Prevent CSV formula injection when opened in Excel/Sheets
  if (/^[=+\-@]/.test(s)) {
    s = "'" + s;
  }
  return `"${s.replace(/"/g, '""')}"`;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method.toUpperCase();

    try {
      // Serve Website Icon & Favicon
      if (method === "GET" && (pathname === "/favicon.ico" || pathname === "/favicon.png" || pathname === "/icon.png")) {
        return new Response(getIconBytes(), {
          status: 200,
          headers: {
            "Content-Type": "image/png",
            "Cache-Control": "public, max-age=86400",
            ...SECURITY_HEADERS
          }
        });
      }

      // Serve Frontend HTML
      if (method === "GET" && pathname === "/") {
        return new Response(renderAppHtml(), {
          status: 200,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-cache",
            ...SECURITY_HEADERS
          }
        });
      }

      // Public Bootstrap
      if (method === "GET" && pathname === "/api/bootstrap") {
        const settings = await getSettingsMap(env.DB);
        const minDistricts = Math.max(1, Math.min(5, Number(settings.min_districts) || 3));

        const [studentsRes, groupsRes] = await Promise.all([
          env.DB.prepare(
            "SELECT id, profile_id, name, index_no, role, district, whatsapp, skills, note, status, matched_group_id, verified_by_rep, created_at, updated_at FROM students WHERE status != 'archived' ORDER BY created_at DESC"
          ).all(),
          env.DB.prepare(
            "SELECT id, profile_id, leader_index_no, team_name, leader_name, leader_whatsapp, members_json, target_combo, note, status, verified_by_rep, created_at, updated_at FROM groups WHERE status != 'archived' ORDER BY created_at DESC"
          ).all()
        ]);

        const students = (studentsRes.results || []).map(formatStudentPublic);
        const groups = (groupsRes.results || []).map((g) => formatGroupPublic(g, minDistricts));
        const openGroups = groups.filter((g) => g.status === "open");
        const merges = findMergeSuggestions(openGroups, minDistricts);
        const stats = computeStats(students, groups);

        return jsonResponse({ settings, stats, students, groups, merges });
      }

      // Student Profile Registration
      if (method === "POST" && pathname === "/api/student-auth/register") {
        const settings = await getSettingsMap(env.DB);
        if (settings.registration_enabled !== "true") {
          return errorResponse(
            "New profile creation is currently blocked by Admin. Existing students can still sign in.",
            403
          );
        }

        const body = await readJsonBody(request);
        if (!body) return errorResponse("Invalid JSON body.");

        const rawIndex = typeof body.index_no === "string" ? body.index_no.trim() : "";
        if (!isValidIndexNo(rawIndex)) {
          return errorResponse(INDEX_NO_ERROR_MSG, 400);
        }
        const indexNo = rawIndex;
        const name = sanitizeText(body.name, 80);
        const role = sanitizeText(body.role, 10);
        const district = sanitizeText(body.district, 40);
        const whatsapp = normalizeSriLankanPhone(body.whatsapp);
        const skills = sanitizeText(body.skills, 140);
        const pin = String(body.pin || "").trim();

        if (!name || name.length < 2) return errorResponse("Please enter your full name.");
        if (!ROLE_KEYS.includes(role)) return errorResponse("Please select a valid role (IT/ITM Boy/Girl).");
        if (!SRI_LANKA_DISTRICTS.includes(district)) return errorResponse("Please select a valid Sri Lankan district.");
        if (!whatsapp) return errorResponse("Enter a valid Sri Lankan WhatsApp number (e.g. 0771234567).");
        if (!validatePinFormat(pin)) return errorResponse("Please create a 4-digit numeric PIN.");

        const existing = await env.DB.prepare("SELECT id FROM profiles WHERE index_no = ?").bind(indexNo).first();
        if (existing) {
          return errorResponse("A profile with this index number already exists. Please sign in with your PIN.", 409);
        }

        const id = crypto.randomUUID();
        const now = new Date().toISOString();
        const pinHash = await hashPin(pin);

        await env.DB.prepare(
          `INSERT INTO profiles (id, index_no, name, role, district, whatsapp, skills, pin_hash, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(id, indexNo, name, role, district, whatsapp, skills, pinHash, now, now)
          .run();

        const created = await env.DB.prepare(
          "SELECT id, index_no, name, role, district, whatsapp, skills, created_at, updated_at FROM profiles WHERE id = ?"
        )
          .bind(id)
          .first();

        const token = await signSessionToken(
          { role: "student", profileId: id, index_no: indexNo, name },
          env.SESSION_SECRET,
          7 * 24 * 3600
        );

        return jsonResponse({ token, profile: formatProfilePublic(created) }, 201);
      }

      // Student Profile Sign In
      if (method === "POST" && pathname === "/api/student-auth/login") {
        const body = await readJsonBody(request);
        if (!body) return errorResponse("Invalid JSON body.");

        const rawIndex = typeof body.index_no === "string" ? body.index_no.trim() : "";
        if (!isValidIndexNo(rawIndex)) {
          return errorResponse(INDEX_NO_ERROR_MSG, 400);
        }
        const pin = String(body.pin || "").trim();
        if (!validatePinFormat(pin)) {
          return errorResponse("Please enter your 4-digit numeric PIN.", 400);
        }

        const profile = await env.DB.prepare("SELECT * FROM profiles WHERE index_no = ?").bind(rawIndex).first();
        if (!profile || !(await verifyPin(pin, profile.pin_hash))) {
          return errorResponse("Invalid index number or 4-digit PIN.", 401);
        }

        const token = await signSessionToken(
          { role: "student", profileId: profile.id, index_no: profile.index_no, name: profile.name },
          env.SESSION_SECRET,
          7 * 24 * 3600
        );

        return jsonResponse({ token, profile: formatProfilePublic(profile) });
      }

      // Authenticated Student Profile & Requests Management
      if (pathname === "/api/my/profile") {
        const auth = await requireAuth(request, env, ["student"], "Please create or sign in to your Student Profile first.");
        if (!auth.ok) return auth.response;
        const { session } = auth;

        const profile = await env.DB.prepare("SELECT * FROM profiles WHERE id = ?").bind(session.profileId).first();
        if (!profile) return errorResponse("Student profile not found. Please sign in again.", 401);

        if (method === "GET") {
          const settings = await getSettingsMap(env.DB);
          const minDistricts = Math.max(1, Math.min(5, Number(settings.min_districts) || 3));
          const [soloRes, groupRes] = await Promise.all([
            env.DB.prepare(
              "SELECT id, profile_id, name, index_no, role, district, whatsapp, skills, note, status, matched_group_id, verified_by_rep, created_at, updated_at FROM students WHERE profile_id = ? ORDER BY created_at DESC"
            )
              .bind(profile.id)
              .all(),
            env.DB.prepare(
              "SELECT id, profile_id, leader_index_no, team_name, leader_name, leader_whatsapp, members_json, target_combo, note, status, verified_by_rep, created_at, updated_at FROM groups WHERE profile_id = ? ORDER BY created_at DESC"
            )
              .bind(profile.id)
              .all()
          ]);
          const soloRequests = (soloRes.results || []).map(formatStudentPublic);
          const groupRequests = (groupRes.results || []).map((g) => formatGroupPublic(g, minDistricts));
          const activeSolo = soloRequests.find((s) => s.status === "looking");
          const activeGroup = groupRequests.find((g) => g.status === "open");
          const hasActiveRequest = Boolean(activeSolo || activeGroup);
          const activeRequest = activeSolo
            ? { type: "solo", id: activeSolo.id, label: "Solo Request (Looking for a Group)" }
            : activeGroup
              ? { type: "group", id: activeGroup.id, label: `Group Request (${activeGroup.team_name})` }
              : null;

          return jsonResponse({
            profile: formatProfilePublic(profile),
            soloRequests,
            groupRequests,
            hasActiveRequest,
            activeRequest
          });
        }

        if (method === "PATCH") {
          const body = await readJsonBody(request);
          if (!body) return errorResponse("Invalid JSON body.");

          const name = body.name !== undefined ? sanitizeText(body.name, 80) : profile.name;
          const role = body.role !== undefined ? sanitizeText(body.role, 10) : profile.role;
          const district = body.district !== undefined ? sanitizeText(body.district, 40) : profile.district;
          const whatsapp = body.whatsapp !== undefined ? normalizeSriLankanPhone(body.whatsapp) : profile.whatsapp;
          const skills = body.skills !== undefined ? sanitizeText(body.skills, 140) : profile.skills;

          if (!name || name.length < 2) return errorResponse("Name cannot be empty.");
          if (!ROLE_KEYS.includes(role)) return errorResponse("Please select a valid role.");
          if (!SRI_LANKA_DISTRICTS.includes(district)) return errorResponse("Please select a valid Sri Lankan district.");
          if (!whatsapp) return errorResponse("Enter a valid Sri Lankan WhatsApp number (e.g. 0771234567).");

          let pinHash = profile.pin_hash;
          if (body.new_pin !== undefined && String(body.new_pin).trim() !== "") {
            const currentPin = String(body.current_pin || "").trim();
            if (!(await verifyPin(currentPin, profile.pin_hash))) {
              return errorResponse("Current 4-digit PIN is incorrect.", 403);
            }
            const newPin = String(body.new_pin).trim();
            if (!validatePinFormat(newPin)) {
              return errorResponse("New PIN must be 4 numeric digits.");
            }
            pinHash = await hashPin(newPin);
          }

          const now = new Date().toISOString();
          await env.DB.batch([
            env.DB.prepare(
              `UPDATE profiles SET name = ?, role = ?, district = ?, whatsapp = ?, skills = ?, pin_hash = ?, updated_at = ? WHERE id = ?`
            ).bind(name, role, district, whatsapp, skills, pinHash, now, profile.id),
            env.DB.prepare(
              `UPDATE students SET name = ?, role = ?, district = ?, whatsapp = ?, skills = ?, pin_hash = ?, updated_at = ? WHERE profile_id = ? AND status = 'looking'`
            ).bind(name, role, district, whatsapp, skills, pinHash, now, profile.id)
          ]);

          const updated = await env.DB.prepare(
            "SELECT id, index_no, name, role, district, whatsapp, skills, created_at, updated_at FROM profiles WHERE id = ?"
          )
            .bind(profile.id)
            .first();

          return jsonResponse({ profile: formatProfilePublic(updated) });
        }
      }

      // Create Solo Student Request (Profile Required + Single Active Request Lock)
      if (method === "POST" && pathname === "/api/students") {
        const auth = await requireAuth(request, env, ["student"], "Please create or sign in to your Student Profile first.");
        if (!auth.ok) return auth.response;
        const { session } = auth;

        const settings = await getSettingsMap(env.DB);
        if (settings.posting_enabled !== "true") {
          return errorResponse("New postings are currently paused by Admin.", 403);
        }

        const profile = await env.DB.prepare("SELECT * FROM profiles WHERE id = ?").bind(session.profileId).first();
        if (!profile) return errorResponse("Student profile not found. Please sign in again.", 401);
        if (!isValidIndexNo(profile.index_no)) return errorResponse(INDEX_NO_ERROR_MSG, 400);

        const activeCheck = await getActiveRequestsForProfile(env.DB, profile.id);
        if (activeCheck.hasActive) {
          return errorResponse(
            "You already have an active request in progress. Complete or cancel it in My Profile before creating a new request.",
            409
          );
        }

        const body = (await readJsonBody(request)) || {};
        const skills = body.skills !== undefined ? sanitizeText(body.skills, 140) : sanitizeText(profile.skills, 140);
        const note = sanitizeText(body.note, 250);

        const id = crypto.randomUUID();
        const now = new Date().toISOString();

        await env.DB.prepare(
          `INSERT INTO students (id, profile_id, name, index_no, role, district, whatsapp, skills, note, status, matched_group_id, pin_hash, verified_by_rep, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'looking', NULL, ?, 0, ?, ?)`
        )
          .bind(
            id,
            profile.id,
            profile.name,
            profile.index_no,
            profile.role,
            profile.district,
            profile.whatsapp,
            skills,
            note,
            profile.pin_hash,
            now,
            now
          )
          .run();

        const created = await env.DB.prepare(
          "SELECT id, profile_id, name, index_no, role, district, whatsapp, skills, note, status, matched_group_id, verified_by_rep, created_at, updated_at FROM students WHERE id = ?"
        )
          .bind(id)
          .first();

        return jsonResponse({ student: formatStudentPublic(created) }, 201);
      }

      // Edit or Archive Own Student Listing (Profile session or legacy PIN protected)
      const studentMatch = pathname.match(/^\/api\/students\/([^/]+)$/);
      if (studentMatch) {
        const studentId = studentMatch[1];
        const body = await readJsonBody(request);
        if (!body) return errorResponse("Invalid JSON body.");

        const existing = await env.DB.prepare("SELECT * FROM students WHERE id = ?").bind(studentId).first();
        if (!existing) return errorResponse("Student listing not found.", 404);

        const studentSession = await getOptionalStudentSession(request, env);
        const ownedBySession = Boolean(studentSession && existing.profile_id && existing.profile_id === studentSession.profileId);
        if (!ownedBySession) {
          const pinOk = await verifyPin(String(body.pin || "").trim(), existing.pin_hash);
          if (!pinOk) {
            return errorResponse(
              existing.profile_id ? "Sign in to your Student Profile or enter your 4-digit PIN to manage this request." : "Incorrect 4-digit Edit PIN.",
              403
            );
          }
        }

        if (method === "DELETE") {
          await env.DB.prepare("UPDATE students SET status = 'archived', updated_at = ? WHERE id = ?")
            .bind(new Date().toISOString(), studentId)
            .run();
          return jsonResponse({ ok: true, id: studentId, status: "archived" });
        }

        if (method === "PATCH") {
          const name = body.name !== undefined ? sanitizeText(body.name, 80) : existing.name;
          let indexNo = existing.index_no;
          if (body.index_no !== undefined) {
            const rawIdx = typeof body.index_no === "string" ? body.index_no.trim() : "";
            if (!isValidIndexNo(rawIdx)) return errorResponse(INDEX_NO_ERROR_MSG, 400);
            indexNo = rawIdx;
          }
          const role = body.role !== undefined ? sanitizeText(body.role, 10) : existing.role;
          const district = body.district !== undefined ? sanitizeText(body.district, 40) : existing.district;
          const whatsapp = body.whatsapp !== undefined ? normalizeSriLankanPhone(body.whatsapp) : existing.whatsapp;
          const skills = body.skills !== undefined ? sanitizeText(body.skills, 140) : existing.skills;
          const note = body.note !== undefined ? sanitizeText(body.note, 250) : existing.note;
          const status = body.status !== undefined ? sanitizeText(body.status, 15) : existing.status;

          if (!name || name.length < 2) return errorResponse("Name cannot be empty.");
          if (!ROLE_KEYS.includes(role)) return errorResponse("Invalid role.");
          if (!SRI_LANKA_DISTRICTS.includes(district)) return errorResponse("Invalid district.");
          if (!whatsapp) return errorResponse("Invalid Sri Lankan WhatsApp number.");
          if (!["looking", "matched"].includes(status)) return errorResponse("Invalid status.");

          if (status === "looking" && existing.status !== "looking" && existing.profile_id) {
            const activeCheck = await getActiveRequestsForProfile(env.DB, existing.profile_id, "solo", studentId);
            if (activeCheck.hasActive) {
              return errorResponse(
                "You already have another active request in progress. Complete or cancel it before reopening this request.",
                409
              );
            }
          }

          const now = new Date().toISOString();
          await env.DB.prepare(
            `UPDATE students SET name = ?, index_no = ?, role = ?, district = ?, whatsapp = ?, skills = ?, note = ?, status = ?, updated_at = ? WHERE id = ?`
          )
            .bind(name, indexNo, role, district, whatsapp, skills, note, status, now, studentId)
            .run();

          const updated = await env.DB.prepare(
            "SELECT id, profile_id, name, index_no, role, district, whatsapp, skills, note, status, matched_group_id, verified_by_rep, created_at, updated_at FROM students WHERE id = ?"
          )
            .bind(studentId)
            .first();

          return jsonResponse({ student: formatStudentPublic(updated) });
        }
      }

      // Create Group Request (Profile Required + Single Active Request Lock)
      if (method === "POST" && pathname === "/api/groups") {
        const auth = await requireAuth(request, env, ["student"], "Please create or sign in to your Student Profile first.");
        if (!auth.ok) return auth.response;
        const { session } = auth;

        const settings = await getSettingsMap(env.DB);
        if (settings.posting_enabled !== "true") {
          return errorResponse("New postings are currently paused by Admin.", 403);
        }
        const minDistricts = Math.max(1, Math.min(5, Number(settings.min_districts) || 3));

        const profile = await env.DB.prepare("SELECT * FROM profiles WHERE id = ?").bind(session.profileId).first();
        if (!profile) return errorResponse("Student profile not found. Please sign in again.", 401);
        if (!isValidIndexNo(profile.index_no)) return errorResponse(INDEX_NO_ERROR_MSG, 400);

        const activeCheck = await getActiveRequestsForProfile(env.DB, profile.id);
        if (activeCheck.hasActive) {
          return errorResponse(
            "You already have an active request in progress. Complete or cancel it in My Profile before creating a new request.",
            409
          );
        }

        const body = await readJsonBody(request);
        if (!body) return errorResponse("Invalid JSON body.");

        const teamName = sanitizeText(body.team_name, 80);
        const leaderName = sanitizeText(body.leader_name || profile.name, 80);
        const leaderWhatsapp = normalizeSriLankanPhone(body.leader_whatsapp || profile.whatsapp);
        const leaderIndexNo = profile.index_no;
        const note = sanitizeText(body.note, 280);
        const targetCombo = sanitizeText(body.target_combo || "AUTO", 20);
        const members = sanitizeMembers(body.members);

        if (!teamName || teamName.length < 2) return errorResponse("Please enter a team name.");
        if (!leaderName || leaderName.length < 2) return errorResponse("Please enter the leader's name.");
        if (!leaderWhatsapp) return errorResponse("Enter a valid Sri Lankan WhatsApp number (e.g. 0771234567).");

        const memberIdxErr = validateMemberIndexNumbers(members);
        if (memberIdxErr) return errorResponse(memberIdxErr, 400);

        const validation = validateGroupMembers(members, minDistricts);
        if (!validation.isValidPartial) {
          return errorResponse(validation.errors[0] || "Group members violate official rules.", 400, validation.errors);
        }

        const status = validation.isCompleteValid ? "full" : "open";
        const id = crypto.randomUUID();
        const now = new Date().toISOString();

        await env.DB.prepare(
          `INSERT INTO groups (id, profile_id, leader_index_no, team_name, leader_name, leader_whatsapp, members_json, target_combo, note, status, pin_hash, verified_by_rep, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`
        )
          .bind(
            id,
            profile.id,
            leaderIndexNo,
            teamName,
            leaderName,
            leaderWhatsapp,
            JSON.stringify(members),
            targetCombo,
            note,
            status,
            profile.pin_hash,
            now,
            now
          )
          .run();

        const created = await env.DB.prepare(
          "SELECT id, profile_id, leader_index_no, team_name, leader_name, leader_whatsapp, members_json, target_combo, note, status, verified_by_rep, created_at, updated_at FROM groups WHERE id = ?"
        )
          .bind(id)
          .first();

        return jsonResponse({ group: formatGroupPublic(created, minDistricts) }, 201);
      }

      // Edit or Archive Own Group (Profile session or legacy PIN protected)
      const groupMatch = pathname.match(/^\/api\/groups\/([^/]+)$/);
      if (groupMatch) {
        const groupId = groupMatch[1];
        const body = await readJsonBody(request);
        if (!body) return errorResponse("Invalid JSON body.");

        const existing = await env.DB.prepare("SELECT * FROM groups WHERE id = ?").bind(groupId).first();
        if (!existing) return errorResponse("Group not found.", 404);

        const studentSession = await getOptionalStudentSession(request, env);
        const ownedBySession = Boolean(studentSession && existing.profile_id && existing.profile_id === studentSession.profileId);
        if (!ownedBySession) {
          const pinOk = await verifyPin(String(body.pin || "").trim(), existing.pin_hash);
          if (!pinOk) {
            return errorResponse(
              existing.profile_id ? "Sign in to your Student Profile or enter your 4-digit PIN to manage this group." : "Incorrect 4-digit Edit PIN.",
              403
            );
          }
        }

        if (method === "DELETE") {
          await env.DB.prepare("UPDATE groups SET status = 'archived', updated_at = ? WHERE id = ?")
            .bind(new Date().toISOString(), groupId)
            .run();
          return jsonResponse({ ok: true, id: groupId, status: "archived" });
        }

        if (method === "PATCH") {
          const settings = await getSettingsMap(env.DB);
          const minDistricts = Math.max(1, Math.min(5, Number(settings.min_districts) || 3));

          const teamName = body.team_name !== undefined ? sanitizeText(body.team_name, 80) : existing.team_name;
          const leaderName = body.leader_name !== undefined ? sanitizeText(body.leader_name, 80) : existing.leader_name;
          const leaderWhatsapp =
            body.leader_whatsapp !== undefined ? normalizeSriLankanPhone(body.leader_whatsapp) : existing.leader_whatsapp;
          const note = body.note !== undefined ? sanitizeText(body.note, 280) : existing.note;
          const targetCombo = body.target_combo !== undefined ? sanitizeText(body.target_combo, 20) : existing.target_combo;
          const members =
            body.members !== undefined ? sanitizeMembers(body.members) : JSON.parse(existing.members_json || "[]");

          if (!teamName || teamName.length < 2) return errorResponse("Team name cannot be empty.");
          if (!leaderName || leaderName.length < 2) return errorResponse("Leader name cannot be empty.");
          if (!leaderWhatsapp) return errorResponse("Invalid Sri Lankan WhatsApp number.");

          const memberIdxErr = validateMemberIndexNumbers(members);
          if (memberIdxErr) return errorResponse(memberIdxErr, 400);

          const validation = validateGroupMembers(members, minDistricts);
          if (!validation.isValidPartial) {
            return errorResponse(validation.errors[0] || "Updated members violate official rules.", 400, validation.errors);
          }

          let status = body.status !== undefined ? sanitizeText(body.status, 15) : existing.status;
          if (!["open", "full", "submitted"].includes(status)) {
            return errorResponse("Invalid group status.");
          }
          if ((status === "full" || status === "submitted") && !validation.isCompleteValid) {
            return errorResponse("Group must have 5 valid members from enough districts before marking Full or Submitted.");
          }
          if (validation.isCompleteValid && status === "open") {
            status = "full";
          } else if (!validation.isCompleteValid && status !== "open") {
            status = "open";
          }

          if (status === "open" && existing.status !== "open" && existing.profile_id) {
            const activeCheck = await getActiveRequestsForProfile(env.DB, existing.profile_id, "group", groupId);
            if (activeCheck.hasActive) {
              return errorResponse(
                "You already have another active request in progress. Complete or cancel it before reopening this group.",
                409
              );
            }
          }

          const now = new Date().toISOString();
          await env.DB.prepare(
            `UPDATE groups SET team_name = ?, leader_name = ?, leader_whatsapp = ?, members_json = ?, target_combo = ?, note = ?, status = ?, updated_at = ? WHERE id = ?`
          )
            .bind(teamName, leaderName, leaderWhatsapp, JSON.stringify(members), targetCombo, note, status, now, groupId)
            .run();

          const updated = await env.DB.prepare(
            "SELECT id, profile_id, leader_index_no, team_name, leader_name, leader_whatsapp, members_json, target_combo, note, status, verified_by_rep, created_at, updated_at FROM groups WHERE id = ?"
          )
            .bind(groupId)
            .first();

          return jsonResponse({ group: formatGroupPublic(updated, minDistricts) });
        }
      }

      // Auth Login
      if (method === "POST" && pathname === "/api/auth/login") {
        const body = await readJsonBody(request);
        if (!body) return errorResponse("Invalid JSON body.");

        const role = sanitizeText(body.role, 10);
        const passcode = String(body.passcode || "").trim();
        if (!passcode) return errorResponse("Passcode is required.", 400);

        if (role === "admin") {
          const ok = await timingSafeEqualStr(passcode, env.ADMIN_PASSCODE || "");
          if (!ok) {
            logEvent("warn", "auth_failed", { role: "admin" });
            return errorResponse("Invalid Admin passcode.", 401);
          }
          const token = await signSessionToken({ role: "admin", name: "Super Admin" }, env.SESSION_SECRET);
          logEvent("info", "auth_success", { role: "admin" });
          return jsonResponse({ token, role: "admin", name: "Super Admin" });
        }

        if (role === "rep") {
          if (env.REP_PASSCODE && (await timingSafeEqualStr(passcode, env.REP_PASSCODE))) {
            const token = await signSessionToken({ role: "rep", name: "Batch Rep", repId: "master" }, env.SESSION_SECRET);
            logEvent("info", "auth_success", { role: "rep", name: "Batch Rep" });
            return jsonResponse({ token, role: "rep", name: "Batch Rep" });
          }

          const { results: activeReps } = await env.DB.prepare(
            "SELECT id, name, stream, code_hash FROM reps WHERE active = 1"
          ).all();

          for (const rep of activeReps || []) {
            if (await verifyPin(passcode, rep.code_hash)) {
              const token = await signSessionToken(
                { role: "rep", name: rep.name, repId: rep.id, stream: rep.stream },
                env.SESSION_SECRET
              );
              logEvent("info", "auth_success", { role: "rep", name: rep.name });
              return jsonResponse({ token, role: "rep", name: rep.name, repId: rep.id });
            }
          }

          logEvent("warn", "auth_failed", { role: "rep" });
          return errorResponse("Invalid Student Rep passcode.", 401);
        }

        return errorResponse("Role must be 'rep' or 'admin'.", 400);
      }

      if (method === "GET" && pathname === "/api/auth/me") {
        const auth = await requireAuth(request, env, ["rep", "admin"]);
        if (!auth.ok) return auth.response;
        return jsonResponse({ role: auth.session.role, name: auth.session.name });
      }

      // Rep & Admin Management Endpoints
      if (pathname.startsWith("/api/manage/")) {
        const auth = await requireAuth(request, env, ["rep", "admin"]);
        if (!auth.ok) return auth.response;
        const { session } = auth;

        if (method === "GET" && pathname === "/api/manage/overview") {
          const settings = await getSettingsMap(env.DB);
          const minDistricts = Math.max(1, Math.min(5, Number(settings.min_districts) || 3));
          const [studentsRes, groupsRes, profilesRes] = await Promise.all([
            env.DB.prepare(
              "SELECT id, profile_id, name, index_no, role, district, whatsapp, skills, note, status, matched_group_id, verified_by_rep, created_at, updated_at FROM students ORDER BY created_at DESC"
            ).all(),
            env.DB.prepare(
              "SELECT id, profile_id, leader_index_no, team_name, leader_name, leader_whatsapp, members_json, target_combo, note, status, verified_by_rep, created_at, updated_at FROM groups ORDER BY created_at DESC"
            ).all(),
            env.DB.prepare(
              "SELECT id, index_no, name, role, district, whatsapp, skills, created_at, updated_at FROM profiles ORDER BY created_at DESC"
            ).all()
          ]);
          const students = (studentsRes.results || []).map(formatStudentPublic);
          const groups = (groupsRes.results || []).map((g) => formatGroupPublic(g, minDistricts));
          const profiles = (profilesRes.results || []).map(formatProfilePublic);
          const stats = computeStats(students, groups);
          return jsonResponse({ settings, stats, students, groups, profiles });
        }

        const mProfile = pathname.match(/^\/api\/manage\/profiles\/([^/]+)$/);
        if (method === "PATCH" && mProfile) {
          const profileId = mProfile[1];
          const existing = await env.DB.prepare("SELECT * FROM profiles WHERE id = ?").bind(profileId).first();
          if (!existing) return errorResponse("Profile not found.", 404);

          const body = await readJsonBody(request);
          if (!body) return errorResponse("Invalid JSON body.");

          const name = body.name !== undefined ? sanitizeText(body.name, 80) : existing.name;
          let indexNo = existing.index_no;
          if (body.index_no !== undefined) {
            const rawIdx = typeof body.index_no === "string" ? body.index_no.trim() : "";
            if (!isValidIndexNo(rawIdx)) return errorResponse(INDEX_NO_ERROR_MSG, 400);
            indexNo = rawIdx;
          }
          const role = body.role !== undefined ? sanitizeText(body.role, 10) : existing.role;
          const district = body.district !== undefined ? sanitizeText(body.district, 40) : existing.district;
          const whatsapp = body.whatsapp !== undefined ? normalizeSriLankanPhone(body.whatsapp) : existing.whatsapp;
          const skills = body.skills !== undefined ? sanitizeText(body.skills, 140) : existing.skills;

          if (!name) return errorResponse("Name required.");
          if (!ROLE_KEYS.includes(role)) return errorResponse("Invalid role.");
          if (!SRI_LANKA_DISTRICTS.includes(district)) return errorResponse("Invalid district.");
          if (!whatsapp) return errorResponse("Invalid Sri Lankan WhatsApp number.");

          if (indexNo !== existing.index_no) {
            const dup = await env.DB.prepare("SELECT id FROM profiles WHERE index_no = ? AND id != ?")
              .bind(indexNo, profileId)
              .first();
            if (dup) return errorResponse("Another profile already uses that index number.", 409);
          }

          let pinHash = existing.pin_hash;
          let pinResetNote = "";
          if (body.new_pin !== undefined && String(body.new_pin).trim() !== "") {
            const newPin = String(body.new_pin).trim();
            if (!validatePinFormat(newPin)) return errorResponse("New PIN must be 4 digits.");
            pinHash = await hashPin(newPin);
            pinResetNote = " (PIN reset)";
          }

          await env.DB.prepare(
            `UPDATE profiles SET index_no = ?, name = ?, role = ?, district = ?, whatsapp = ?, skills = ?, pin_hash = ?, updated_at = ? WHERE id = ?`
          )
            .bind(indexNo, name, role, district, whatsapp, skills, pinHash, new Date().toISOString(), profileId)
            .run();

          await writeAuditLog(env.DB, session, "update_profile", "profile", profileId, `${name} (${indexNo})${pinResetNote}`);
          const updated = await env.DB.prepare(
            "SELECT id, index_no, name, role, district, whatsapp, skills, created_at, updated_at FROM profiles WHERE id = ?"
          )
            .bind(profileId)
            .first();
          return jsonResponse({ profile: formatProfilePublic(updated) });
        }

        const mStudent = pathname.match(/^\/api\/manage\/students\/([^/]+)$/);
        if (method === "PATCH" && mStudent) {
          const studentId = mStudent[1];
          const existing = await env.DB.prepare("SELECT * FROM students WHERE id = ?").bind(studentId).first();
          if (!existing) return errorResponse("Student not found.", 404);

          const body = await readJsonBody(request);
          if (!body) return errorResponse("Invalid JSON body.");

          const name = body.name !== undefined ? sanitizeText(body.name, 80) : existing.name;
          let indexNo = existing.index_no;
          if (body.index_no !== undefined && String(body.index_no).trim() !== "") {
            const rawIdx = String(body.index_no).trim();
            if (!isValidIndexNo(rawIdx)) return errorResponse(INDEX_NO_ERROR_MSG, 400);
            indexNo = rawIdx;
          }
          const role = body.role !== undefined ? sanitizeText(body.role, 10) : existing.role;
          const district = body.district !== undefined ? sanitizeText(body.district, 40) : existing.district;
          const whatsapp = body.whatsapp !== undefined ? normalizeSriLankanPhone(body.whatsapp) : existing.whatsapp;
          const skills = body.skills !== undefined ? sanitizeText(body.skills, 140) : existing.skills;
          const note = body.note !== undefined ? sanitizeText(body.note, 250) : existing.note;
          const status = body.status !== undefined ? sanitizeText(body.status, 15) : existing.status;
          const verifiedByRep =
            body.verified_by_rep !== undefined ? (body.verified_by_rep ? 1 : 0) : existing.verified_by_rep;

          if (!name) return errorResponse("Name required.");
          if (!ROLE_KEYS.includes(role)) return errorResponse("Invalid role.");
          if (!SRI_LANKA_DISTRICTS.includes(district)) return errorResponse("Invalid district.");
          if (!whatsapp) return errorResponse("Invalid Sri Lankan WhatsApp number.");
          if (!["looking", "matched", "archived"].includes(status)) return errorResponse("Invalid status.");

          let pinHash = existing.pin_hash;
          let pinResetNote = "";
          if (body.new_pin !== undefined && String(body.new_pin).trim() !== "") {
            const newPin = String(body.new_pin).trim();
            if (!validatePinFormat(newPin)) return errorResponse("New PIN must be 4 digits.");
            pinHash = await hashPin(newPin);
            pinResetNote = " (PIN reset)";
          }

          await env.DB.prepare(
            `UPDATE students SET name = ?, index_no = ?, role = ?, district = ?, whatsapp = ?, skills = ?, note = ?, status = ?, verified_by_rep = ?, pin_hash = ?, updated_at = ? WHERE id = ?`
          )
            .bind(name, indexNo, role, district, whatsapp, skills, note, status, verifiedByRep, pinHash, new Date().toISOString(), studentId)
            .run();

          await writeAuditLog(env.DB, session, "update_student", "student", studentId, `${name} -> ${status}${pinResetNote}`);
          const updated = await env.DB.prepare(
            "SELECT id, profile_id, name, index_no, role, district, whatsapp, skills, note, status, matched_group_id, verified_by_rep, created_at, updated_at FROM students WHERE id = ?"
          )
            .bind(studentId)
            .first();
          return jsonResponse({ student: formatStudentPublic(updated) });
        }

        const mGroup = pathname.match(/^\/api\/manage\/groups\/([^/]+)$/);
        if (method === "PATCH" && mGroup) {
          const groupId = mGroup[1];
          const existing = await env.DB.prepare("SELECT * FROM groups WHERE id = ?").bind(groupId).first();
          if (!existing) return errorResponse("Group not found.", 404);

          const body = await readJsonBody(request);
          if (!body) return errorResponse("Invalid JSON body.");

          const settings = await getSettingsMap(env.DB);
          const minDistricts = Math.max(1, Math.min(5, Number(settings.min_districts) || 3));

          const teamName = body.team_name !== undefined ? sanitizeText(body.team_name, 80) : existing.team_name;
          const leaderName = body.leader_name !== undefined ? sanitizeText(body.leader_name, 80) : existing.leader_name;
          const leaderWhatsapp =
            body.leader_whatsapp !== undefined ? normalizeSriLankanPhone(body.leader_whatsapp) : existing.leader_whatsapp;
          const note = body.note !== undefined ? sanitizeText(body.note, 280) : existing.note;
          const targetCombo = body.target_combo !== undefined ? sanitizeText(body.target_combo, 20) : existing.target_combo;
          const members =
            body.members !== undefined ? sanitizeMembers(body.members) : JSON.parse(existing.members_json || "[]");
          const status = body.status !== undefined ? sanitizeText(body.status, 15) : existing.status;
          const verifiedByRep =
            body.verified_by_rep !== undefined ? (body.verified_by_rep ? 1 : 0) : existing.verified_by_rep;

          if (!teamName || !leaderName || !leaderWhatsapp) return errorResponse("Invalid team or leader info.");
          if (!["open", "full", "submitted", "archived"].includes(status)) return errorResponse("Invalid group status.");

          const validation = validateGroupMembers(members, minDistricts);
          if (!body.force && status !== "archived" && !validation.isValidPartial) {
            return errorResponse(validation.errors[0] || "Members violate rules. Pass force=true to override.", 400, validation.errors);
          }

          let pinHash = existing.pin_hash;
          let pinResetNote = "";
          if (body.new_pin !== undefined && String(body.new_pin).trim() !== "") {
            const newPin = String(body.new_pin).trim();
            if (!validatePinFormat(newPin)) return errorResponse("New PIN must be 4 digits.");
            pinHash = await hashPin(newPin);
            pinResetNote = " (PIN reset)";
          }

          await env.DB.prepare(
            `UPDATE groups SET team_name = ?, leader_name = ?, leader_whatsapp = ?, members_json = ?, target_combo = ?, note = ?, status = ?, verified_by_rep = ?, pin_hash = ?, updated_at = ? WHERE id = ?`
          )
            .bind(
              teamName,
              leaderName,
              leaderWhatsapp,
              JSON.stringify(members),
              targetCombo,
              note,
              status,
              verifiedByRep,
              pinHash,
              new Date().toISOString(),
              groupId
            )
            .run();

          await writeAuditLog(env.DB, session, "update_group", "group", groupId, `${teamName} -> ${status}${pinResetNote}`);
          const updated = await env.DB.prepare(
            "SELECT id, profile_id, leader_index_no, team_name, leader_name, leader_whatsapp, members_json, target_combo, note, status, verified_by_rep, created_at, updated_at FROM groups WHERE id = ?"
          )
            .bind(groupId)
            .first();
          return jsonResponse({ group: formatGroupPublic(updated, minDistricts) });
        }

        if (method === "POST" && pathname === "/api/manage/assign") {
          const body = await readJsonBody(request);
          if (!body || !body.studentId || !body.groupId) {
            return errorResponse("studentId and groupId are required.");
          }
          const settings = await getSettingsMap(env.DB);
          const minDistricts = Math.max(1, Math.min(5, Number(settings.min_districts) || 3));

          const [student, group] = await Promise.all([
            env.DB.prepare("SELECT * FROM students WHERE id = ?").bind(body.studentId).first(),
            env.DB.prepare("SELECT * FROM groups WHERE id = ?").bind(body.groupId).first()
          ]);
          if (!student) return errorResponse("Student not found.", 404);
          if (!group) return errorResponse("Group not found.", 404);
          if (group.status !== "open") return errorResponse("Target group is not open.", 400);

          const members = JSON.parse(group.members_json || "[]");
          const compat = checkStudentCompatibility(student, members, minDistricts);
          if (!compat.compatible) {
            return errorResponse(compat.reasons[0] || "Student is not compatible with this group.", 400);
          }

          const updatedMembers = [...members, { name: student.name, role: student.role, district: student.district }];
          const afterValidation = validateGroupMembers(updatedMembers, minDistricts);
          const newStatus = afterValidation.isCompleteValid ? "full" : "open";
          const now = new Date().toISOString();

          await env.DB.batch([
            env.DB.prepare("UPDATE groups SET members_json = ?, status = ?, updated_at = ? WHERE id = ?").bind(
              JSON.stringify(updatedMembers),
              newStatus,
              now,
              group.id
            ),
            env.DB.prepare("UPDATE students SET status = 'matched', matched_group_id = ?, updated_at = ? WHERE id = ?").bind(
              group.id,
              now,
              student.id
            )
          ]);

          await writeAuditLog(
            env.DB,
            session,
            "assign_student",
            "group",
            group.id,
            `Assigned ${student.name} (${student.role}, ${student.district}) to ${group.team_name}`
          );

          return jsonResponse({ ok: true, groupId: group.id, studentId: student.id, newGroupStatus: newStatus });
        }

        if (method === "POST" && pathname === "/api/manage/merge") {
          const body = await readJsonBody(request);
          if (!body || !body.primaryGroupId || !body.secondaryGroupId || body.primaryGroupId === body.secondaryGroupId) {
            return errorResponse("Two distinct group IDs are required.");
          }
          const settings = await getSettingsMap(env.DB);
          const minDistricts = Math.max(1, Math.min(5, Number(settings.min_districts) || 3));

          const [primary, secondary] = await Promise.all([
            env.DB.prepare("SELECT * FROM groups WHERE id = ?").bind(body.primaryGroupId).first(),
            env.DB.prepare("SELECT * FROM groups WHERE id = ?").bind(body.secondaryGroupId).first()
          ]);
          if (!primary || !secondary) return errorResponse("Group not found.", 404);
          if (primary.status !== "open" || secondary.status !== "open") {
            return errorResponse("Both groups must be open to merge.", 400);
          }

          const combinedMembers = [
            ...JSON.parse(primary.members_json || "[]"),
            ...JSON.parse(secondary.members_json || "[]")
          ];
          const validation = validateGroupMembers(combinedMembers, minDistricts);
          if (!validation.isValidPartial) {
            return errorResponse(validation.errors[0] || "Merged group violates official rules.", 400);
          }

          const newStatus = validation.isCompleteValid ? "full" : "open";
          const now = new Date().toISOString();
          const mergedNote = [primary.note, `Merged with ${secondary.team_name} (Leader: ${secondary.leader_name})`]
            .filter(Boolean)
            .join(" | ")
            .slice(0, 280);

          await env.DB.batch([
            env.DB.prepare("UPDATE groups SET members_json = ?, status = ?, note = ?, updated_at = ? WHERE id = ?").bind(
              JSON.stringify(combinedMembers),
              newStatus,
              mergedNote,
              now,
              primary.id
            ),
            env.DB.prepare("UPDATE groups SET status = 'archived', updated_at = ? WHERE id = ?").bind(now, secondary.id)
          ]);

          await writeAuditLog(
            env.DB,
            session,
            "merge_groups",
            "group",
            primary.id,
            `Merged ${secondary.team_name} into ${primary.team_name}`
          );

          return jsonResponse({ ok: true, primaryGroupId: primary.id, archivedGroupId: secondary.id, newStatus });
        }

        if (method === "GET" && pathname === "/api/manage/export.csv") {
          const type = url.searchParams.get("type") === "students" ? "students" : "groups";
          if (type === "students") {
            const { results } = await env.DB.prepare("SELECT * FROM students ORDER BY created_at DESC").all();
            const header = ["ID", "Name", "Index No", "Role", "District", "WhatsApp", "Skills", "Status", "Verified", "Created At"];
            const lines = [header.map(csvEscape).join(",")];
            for (const s of results || []) {
              lines.push(
                [
                  s.id,
                  s.name,
                  s.index_no,
                  ROLES[s.role]?.label || s.role,
                  s.district,
                  s.whatsapp,
                  s.skills,
                  s.status,
                  s.verified_by_rep ? "Yes" : "No",
                  s.created_at
                ]
                  .map(csvEscape)
                  .join(",")
              );
            }
            return new Response(lines.join("\n"), {
              status: 200,
              headers: {
                "Content-Type": "text/csv; charset=utf-8",
                "Content-Disposition": 'attachment; filename="fit26-students.csv"',
                ...SECURITY_HEADERS
              }
            });
          } else {
            const settings = await getSettingsMap(env.DB);
            const minDistricts = Math.max(1, Math.min(5, Number(settings.min_districts) || 3));
            const { results } = await env.DB.prepare("SELECT * FROM groups ORDER BY created_at DESC").all();
            const header = [
              "ID",
              "Team Name",
              "Leader Name",
              "Leader WhatsApp",
              "Status",
              "Verified",
              "Member Count",
              "Districts",
              "Matched Combos",
              "Members"
            ];
            const lines = [header.map(csvEscape).join(",")];
            for (const row of results || []) {
              const g = formatGroupPublic(row, minDistricts);
              const membersSummary = g.members
                .map((m) => `${m.name} (${ROLES[m.role]?.short || m.role}, ${m.district})`)
                .join("; ");
              lines.push(
                [
                  g.id,
                  g.team_name,
                  g.leader_name,
                  g.leader_whatsapp,
                  g.status,
                  g.verified_by_rep ? "Yes" : "No",
                  g.members.length,
                  g.validation.uniqueDistricts.join(", "),
                  g.validation.reachableCombos.join(" / "),
                  membersSummary
                ]
                  .map(csvEscape)
                  .join(",")
              );
            }
            return new Response(lines.join("\n"), {
              status: 200,
              headers: {
                "Content-Type": "text/csv; charset=utf-8",
                "Content-Disposition": 'attachment; filename="fit26-groups.csv"',
                ...SECURITY_HEADERS
              }
            });
          }
        }
      }

      // Admin-Only Endpoints
      if (pathname.startsWith("/api/admin/")) {
        const auth = await requireAuth(request, env, ["admin"]);
        if (!auth.ok) return auth.response;
        const { session } = auth;

        if (method === "PUT" && pathname === "/api/admin/settings") {
          const body = await readJsonBody(request);
          if (!body) return errorResponse("Invalid JSON body.");

          const allowedKeys = [
            "announcement",
            "official_form_url",
            "official_sheet_url",
            "min_districts",
            "posting_enabled",
            "registration_enabled",
            "deadline_text"
          ];
          const stmts = [];
          for (const key of allowedKeys) {
            if (body[key] !== undefined) {
              let val = sanitizeText(body[key], 500);
              if (key === "min_districts") {
                const num = Math.max(1, Math.min(5, Number(val) || 3));
                val = String(num);
              } else if (key === "posting_enabled" || key === "registration_enabled") {
                val = val === "true" || body[key] === true ? "true" : "false";
              }
              stmts.push(
                env.DB.prepare(
                  "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
                ).bind(key, val)
              );
            }
          }

          if (stmts.length > 0) {
            await env.DB.batch(stmts);
            await writeAuditLog(env.DB, session, "update_settings", "settings", "global", "Updated platform settings");
          }
          return jsonResponse({ settings: await getSettingsMap(env.DB) });
        }

        if (method === "GET" && pathname === "/api/admin/reps") {
          const { results } = await env.DB.prepare(
            "SELECT id, name, stream, active, created_at FROM reps ORDER BY created_at DESC"
          ).all();
          return jsonResponse({ reps: (results || []).map((r) => ({ ...r, active: Boolean(r.active) })) });
        }

        if (method === "POST" && pathname === "/api/admin/reps") {
          const body = await readJsonBody(request);
          if (!body) return errorResponse("Invalid JSON body.");

          const name = sanitizeText(body.name, 80);
          const stream = sanitizeText(body.stream || "ALL", 10);
          const passcode = String(body.passcode || "").trim();
          if (!name || name.length < 2) return errorResponse("Rep name is required.");
          if (!["ALL", "IT", "ITM"].includes(stream)) return errorResponse("Stream must be ALL, IT, or ITM.");
          if (passcode.length < 4) return errorResponse("Rep passcode must be at least 4 characters.");

          const id = crypto.randomUUID();
          const codeHash = await hashPin(passcode);
          const now = new Date().toISOString();

          await env.DB.prepare("INSERT INTO reps (id, name, stream, code_hash, active, created_at) VALUES (?, ?, ?, ?, 1, ?)")
            .bind(id, name, stream, codeHash, now)
            .run();

          await writeAuditLog(env.DB, session, "create_rep", "rep", id, `Added rep ${name} (${stream})`);
          return jsonResponse({ rep: { id, name, stream, active: true, created_at: now } }, 201);
        }

        const repMatch = pathname.match(/^\/api\/admin\/reps\/([^/]+)$/);
        if (repMatch) {
          const repId = repMatch[1];
          const existing = await env.DB.prepare("SELECT * FROM reps WHERE id = ?").bind(repId).first();
          if (!existing) return errorResponse("Rep not found.", 404);

          if (method === "DELETE") {
            await env.DB.prepare("DELETE FROM reps WHERE id = ?").bind(repId).run();
            await writeAuditLog(env.DB, session, "delete_rep", "rep", repId, `Deleted rep ${existing.name}`);
            return jsonResponse({ ok: true, id: repId });
          }

          if (method === "PATCH") {
            const body = await readJsonBody(request);
            if (!body) return errorResponse("Invalid JSON body.");

            const active = body.active !== undefined ? (body.active ? 1 : 0) : existing.active;
            let codeHash = existing.code_hash;
            if (body.passcode !== undefined && String(body.passcode).trim() !== "") {
              const p = String(body.passcode).trim();
              if (p.length < 4) return errorResponse("Passcode must be at least 4 characters.");
              codeHash = await hashPin(p);
            }
            await env.DB.prepare("UPDATE reps SET active = ?, code_hash = ? WHERE id = ?")
              .bind(active, codeHash, repId)
              .run();
            await writeAuditLog(env.DB, session, "update_rep", "rep", repId, `Updated rep ${existing.name}`);
            return jsonResponse({ ok: true, id: repId, active: Boolean(active) });
          }
        }

        const delStudent = pathname.match(/^\/api\/admin\/students\/([^/]+)$/);
        if (method === "DELETE" && delStudent) {
          const id = delStudent[1];
          await env.DB.prepare("DELETE FROM students WHERE id = ?").bind(id).run();
          await writeAuditLog(env.DB, session, "delete_student", "student", id, "Permanently deleted student");
          return jsonResponse({ ok: true, id });
        }

        const delGroup = pathname.match(/^\/api\/admin\/groups\/([^/]+)$/);
        if (method === "DELETE" && delGroup) {
          const id = delGroup[1];
          await env.DB.prepare("DELETE FROM groups WHERE id = ?").bind(id).run();
          await writeAuditLog(env.DB, session, "delete_group", "group", id, "Permanently deleted group");
          return jsonResponse({ ok: true, id });
        }

        const delProfile = pathname.match(/^\/api\/admin\/profiles\/([^/]+)$/);
        if (method === "DELETE" && delProfile) {
          const id = delProfile[1];
          await env.DB.prepare("DELETE FROM profiles WHERE id = ?").bind(id).run();
          await writeAuditLog(env.DB, session, "delete_profile", "profile", id, "Permanently deleted student profile");
          return jsonResponse({ ok: true, id });
        }

        if (method === "GET" && pathname === "/api/admin/audit-logs") {
          const { results } = await env.DB.prepare(
            "SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100"
          ).all();
          return jsonResponse({ logs: results || [] });
        }
      }

      return errorResponse("Not found.", 404);
    } catch (err) {
      logEvent("error", "unhandled_exception", {
        path: pathname,
        method,
        message: err?.message || String(err)
      });
      return errorResponse("Internal server error.", 500);
    }
  }
};
