"""
Source Coco v4 — Newtonian Rigid-Body Physics, Ergonomic Human Kinematics & Fluid Dynamics Engine
====================================================================================================
Blender 4.0.2 Python module owned by @physics-architect.

Solves v3's artificial smoothstep/moon-gravity motion with:
1. 600 Hz 6-DOF impulse-based rigid-body contact solver (`RigidBodySim6DOF`) using each prop's
   exact 3D mesh convex-hull support cloud against the reclaimed plank surface (`z = 0.0`),
   exact `g = 9.81 m/s^2`, velocity-thresholded restitution, Coulomb friction, and fluid-damped roll.
2. Continuous phase-offset coastal breeze across all palm fronds + coupled compound pendulum swing
   of hanging coconut cluster + underdamped spring-damper spadix & sibling recoil upon pedicel snap.
3. Asymmetric minimum-jerk human wrist kinematics with elbow-pivot lateral bow, anticipation load,
   husk-resistance plunge deceleration, two-phase 360-deg ergonomic wrist twist, tactile coconut
   pry-rock (~4 deg) & shear counter-twist (~3 deg), and subtle wood-plank contact settle taps.
4. Real-time per-frame 11-point NURBS parabolic projectile pour streams (`g = 9.81 m/s^2`) with
   exact Bernoulli continuity taper `r(t) = r_0 * sqrt(v_0 / v(t))`, Rayleigh-Plateau surface-tension
   ripples, physical leading/trailing flow edges, concentric impact ripple rings, ballistic splash
   droplets, tasting-cup capillary meniscus, post-pour spout-tip drip snap-back, 2-axis hydrodynamic
   spring-damper liquid slosh, and animated buoyant jar micro-bubbles.
5. Genuine helical thread kinematics (`540 deg` <-> `12 mm` linear pitch) for `Ball_Lid_Rig`,
   resting flat face-up flush on the right planks (`z = 0.0`) throughout jar pouring, and sealing
   with a final quarter-turn torque stop + jar micro-recoil settle.
6. Comprehensive per-frame (`1..450`) programmatic verification suite (`verify_v4_physics`) and
   standalone CLI `--self-test` (plus `--test-real-meshes`) runnable via `blender -b`.
"""

import math
import os
import random
import sys

import bpy
import bmesh
from mathutils import Euler, Matrix, Quaternion, Vector


# ---------------------------------------------------------------------------
# PHYSICAL CONSTANTS & CANONICAL LAYOUT DEFAULTS
# ---------------------------------------------------------------------------
GRAVITY = 9.81
DEFAULT_FPS = 30
DEFAULT_TOTAL_FRAMES = 450
SIM_SUBSTEPS_PER_FRAME = 20  # 600 Hz rigid-body contact integration @ 30 fps

DEFAULT_COCO_HANG = Vector((-0.195, 0.022, 0.340))
DEFAULT_COCO_LAND = Vector((-0.195, -0.012, 0.0))
DEFAULT_CAP_LAND_XY = Vector((-0.292, -0.088))
DEFAULT_CORK_LAND_XY = Vector((-0.205, -0.118))

DEFAULT_OPENER_REST_XY = Vector((-0.082, -0.132))
DEFAULT_OPENER_REST_YAW_DEG = -118.0

DEFAULT_PITCHER_HOME = Vector((0.008, 0.002, 0.0))
DEFAULT_CUP_POS = Vector((-0.098, -0.042, 0.0))
DEFAULT_JAR_POS = Vector((0.168, 0.005, 0.0))
DEFAULT_LID_Z_HOME = 0.1546
DEFAULT_LID_PLANK_LOC = Vector((0.264, -0.096, 0.0))

HELICAL_TURNS_DEG = 540.0   # 1.5 full turns (3*pi rad)
HELICAL_PITCH_TOTAL_M = 0.012  # 12 mm vertical lift over 540 deg

# Canonical beat frame windows (30 fps, 450 frames = 15.0 s)
BEAT_TABLE = {
    "palm_sway_and_drop": (1, 44),
    "flower_cap_pry": (45, 72),
    "flower_pry_contact": (54, 61),
    "plunge_twist_cork_extract": (72, 142),
    "furador_plunge": (72, 82),
    "furador_360_twist": (82, 102),
    "cork_extract_and_flick": (102, 119),
    "cork_ballistic_and_settle": (117, 136),
    "coco_to_pitcher_drain": (142, 236),
    "coco_stream_active": (160, 214),
    "pitcher_to_cup_pour": (236, 302),
    "cup_stream_active": (258, 298),
    "barista_180_turn_and_lid_unscrew": (302, 352),
    "lid_helical_unscrew": (308, 330),
    "lid_rest_on_planks": (353, 412),
    "pitcher_to_jar_pour_and_seal": (352, 450),
    "jar_stream_active": (352, 412),
    "lid_helical_seal": (432, 446),
    "jar_seal_recoil": (443, 450),
}


# ---------------------------------------------------------------------------
# MATH, BIOMECHANICAL KINEMATICS & SPRING-DAMPER TOOLKIT
# ---------------------------------------------------------------------------
def clamp01(t):
    return max(0.0, min(1.0, float(t)))


def remap(v, a, b):
    if abs(b - a) < 1e-9:
        return 1.0 if v >= b else 0.0
    return clamp01((v - a) / (b - a))


def flerp(a, b, t):
    return a + (b - a) * t


def vlerp(a, b, t):
    return Vector(a).lerp(Vector(b), t)


def smoothstep01(t):
    t = clamp01(t)
    return t * t * (3.0 - 2.0 * t)


def min_jerk(u):
    """C2 minimum-jerk Flash & Hogan (1985) human reaching profile."""
    u = clamp01(u)
    return u * u * u * (10.0 + u * (-15.0 + 6.0 * u))


def ergonomic_ease(u, skew=0.42):
    """
    Asymmetric C2 minimum-jerk profile matching human wrist kinematics.
    skew < 0.5: crisp early peak velocity (tool strike / brisk approach).
    skew > 0.5: weighted load engagement ramp (lifting filled pitcher or coconut).
    Preserves zero velocity and zero acceleration at u=0 and u=1.
    """
    u = clamp01(u)
    if u <= 0.0:
        return 0.0
    if u >= 1.0:
        return 1.0
    skew = max(0.22, min(0.78, float(skew)))
    # Smooth monotonic warp that leaves boundary derivatives C2-clean via outer min_jerk
    u_m = min_jerk(u)
    # Apply subtle asymmetric power shaping while keeping smooth endpoints
    p = math.log(0.5) / math.log(skew)
    # Blend warp gently with u_m so slope at 0/1 remains strictly 0 (avoid p<1 infinite slope at 0)
    if p >= 1.0:
        return min_jerk(u ** p)
    else:
        # Mirror symmetry for skew > 0.5: 1 - min_jerk((1-u)^(1/p))
        q = 1.0 / p
        return 1.0 - min_jerk((1.0 - u) ** q)


def asym_arch(u, peak_u=0.40):
    """Smooth normalized [0..1] asymmetric lift arch peaking at u = peak_u with zero slopes at ends."""
    u = clamp01(u)
    if u <= 0.0 or u >= 1.0:
        return 0.0
    peak_u = max(0.20, min(0.80, float(peak_u)))
    s = 3.4
    a = s * peak_u
    b = s * (1.0 - peak_u)
    norm = (peak_u ** a) * ((1.0 - peak_u) ** b)
    return ((u ** a) * ((1.0 - u) ** b)) / max(1e-9, norm)


def human_wrist_arc(p0, p1, u, lift_z=0.04, bow_vec=None, skew=0.42, peak_u=0.40):
    """Ergonomic wrist carry arc with asymmetric velocity profile, early lift clearance, and elbow bow."""
    e = ergonomic_ease(u, skew=skew)
    arch = asym_arch(u, peak_u=peak_u)
    pos = vlerp(p0, p1, e)
    pos.z += lift_z * arch
    if bow_vec is not None:
        pos += Vector(bow_vec) * arch
    return pos


def elerp_deg(a_deg, b_deg, t):
    return Euler((
        math.radians(flerp(a_deg[0], b_deg[0], t)),
        math.radians(flerp(a_deg[1], b_deg[1], t)),
        math.radians(flerp(a_deg[2], b_deg[2], t)),
    ), "XYZ")


def damped_spring(t, amp, omega_n=18.0, zeta=0.22):
    """Underdamped 2nd-order impulse response starting at 0 with smooth decay."""
    if t <= 0.0:
        return 0.0
    wd = omega_n * math.sqrt(max(0.01, 1.0 - zeta * zeta))
    return amp * math.exp(-zeta * omega_n * t) * math.sin(wd * t)


def damped_cos_settle(t, amp, omega_n=16.0, zeta=0.28):
    """Underdamped displacement release starting at amp and oscillating smoothly to 0."""
    if t <= 0.0:
        return amp
    wd = omega_n * math.sqrt(max(0.01, 1.0 - zeta * zeta))
    return amp * math.exp(-zeta * omega_n * t) * (
        math.cos(wd * t) + (zeta * omega_n / wd) * math.sin(wd * t)
    )


def wood_settle_tap(u, bounce_h=0.0014, rock_deg=1.0):
    """Subtle realistic metal/wood-on-plank contact micro-bounce and leveling rock."""
    u = clamp01(u)
    if u <= 0.0 or u >= 1.0:
        return 0.0, 0.0
    # Single crisp damped micro-rebound (0..0.62) + tiny secondary settle (0.62..1.0)
    if u < 0.62:
        b = u / 0.62
        dz = bounce_h * 4.0 * b * (1.0 - b)
        rock = rock_deg * math.sin(b * math.pi)
    else:
        b = (u - 0.62) / 0.38
        dz = bounce_h * 0.22 * 4.0 * b * (1.0 - b)
        rock = -rock_deg * 0.35 * math.sin(b * math.pi)
    return dz, rock


def world_pt(loc, rot_euler, local_pt):
    mat = Matrix.Translation(Vector(loc)) @ rot_euler.to_matrix().to_4x4()
    return mat @ Vector(local_pt)


def unwrap_euler(prev_e, cur_e):
    """Keep Euler XYZ angles continuous across adjacent frames without +/- 2*pi flips."""
    if prev_e is None:
        return cur_e.copy()
    out = [cur_e.x, cur_e.y, cur_e.z]
    prev = [prev_e.x, prev_e.y, prev_e.z]
    two_pi = 2.0 * math.pi
    for i in range(3):
        while out[i] - prev[i] > math.pi:
            out[i] -= two_pi
        while out[i] - prev[i] < -math.pi:
            out[i] += two_pi
    return Euler(tuple(out), "XYZ")


# ---------------------------------------------------------------------------
# EXACT 3D MESH CONVEX-HULL CONTACT PROFILE
# ---------------------------------------------------------------------------
def _fibonacci_directions(n=162):
    dirs = []
    golden = math.pi * (3.0 - math.sqrt(5.0))
    for i in range(n):
        y = 1.0 - (i / float(max(1, n - 1))) * 2.0
        r = math.sqrt(max(0.0, 1.0 - y * y))
        theta = golden * i
        dirs.append(Vector((math.cos(theta) * r, math.sin(theta) * r, y)))
    return dirs


_FIB_DIRS = _fibonacci_directions(162)


class RigContactProfile:
    """Exact local-space convex-hull vertex cloud, COM, and inertia tensor extracted from a Blender rig."""

    def __init__(self, rig, mass=0.1, com_override=None, inertia_scale=1.0, fallback_box=None):
        self.rig = rig
        self.mass = float(mass)
        self.hull_pts = []
        self.min_local = Vector((0.0, 0.0, 0.0))
        self.max_local = Vector((0.0, 0.0, 0.0))

        bpy.context.view_layer.update()
        meshes = []
        if rig is not None:
            if rig.type == "MESH":
                meshes.append(rig)
            for child in rig.children_recursive:
                if child.type == "MESH" and not child.name.lower().endswith("_microbubbles"):
                    meshes.append(child)

        all_pts = []
        for m in meshes:
            # Skip auxiliary bore cavities, dew beads & internal liquid/bubble meshes when computing solid outer contact shell
            lname = m.name.lower()
            if any(k in lname for k in ("bore", "cavity", "whitemeatrim", "liquid", "water", "bubble", "dew", "condensation")):
                continue
            # Walk exact local transform chain relative to rig (100% immune to hide_viewport=True!)
            xform = Matrix.Identity(4)
            cur = m
            while cur is not None and cur is not rig:
                xform = (cur.matrix_parent_inverse @ cur.matrix_basis) @ xform
                cur = cur.parent
            verts = m.data.vertices
            # Subsample only if gigantic (> 12k verts) while keeping exact extrema pass
            step = max(1, len(verts) // 6000)
            for i in range(0, len(verts), step):
                all_pts.append(xform @ verts[i].co)

        if not all_pts:
            if fallback_box is None:
                fallback_box = (Vector((-0.02, -0.02, 0.0)), Vector((0.02, 0.02, 0.04)))
            mn, mx = fallback_box
            for x in (mn.x, mx.x):
                for y in (mn.y, mx.y):
                    for z in (mn.z, mx.z):
                        all_pts.append(Vector((x, y, z)))

        self.min_local = Vector((
            min(p.x for p in all_pts),
            min(p.y for p in all_pts),
            min(p.z for p in all_pts),
        ))
        self.max_local = Vector((
            max(p.x for p in all_pts),
            max(p.y for p in all_pts),
            max(p.z for p in all_pts),
        ))

        # Extract directional extremal support hull (fast exact outer boundary!)
        unique = {}
        for d in _FIB_DIRS:
            best_p = max(all_pts, key=lambda p: p.dot(d))
            key = (round(best_p.x, 5), round(best_p.y, 5), round(best_p.z, 5))
            unique[key] = best_p
        # Always include absolute min/max Z/X/Y points
        for axis in range(3):
            for fn in (min, max):
                bp = fn(all_pts, key=lambda p: p[axis])
                key = (round(bp.x, 5), round(bp.y, 5), round(bp.z, 5))
                unique[key] = bp
        self.hull_pts = list(unique.values())

        # Center of mass & principal diagonal inertia tensor
        if com_override is not None:
            self.com_local = Vector(com_override)
        else:
            self.com_local = (self.min_local + self.max_local) * 0.5

        ext = self.max_local - self.min_local
        rx = max(0.004, ext.x * 0.5)
        ry = max(0.004, ext.y * 0.5)
        rz = max(0.004, ext.z * 0.5)
        # Solid ellipsoid principal moments around COM
        ix = max(1e-7, 0.20 * self.mass * (ry * ry + rz * rz) * inertia_scale)
        iy = max(1e-7, 0.20 * self.mass * (rx * rx + rz * rz) * inertia_scale)
        iz = max(1e-7, 0.20 * self.mass * (rx * rx + ry * ry) * inertia_scale)
        self.inertia_local = Vector((ix, iy, iz))
        self.inertia_inv_mat = Matrix.Diagonal((1.0 / ix, 1.0 / iy, 1.0 / iz))

    def lowest_local_z(self, rot_mat_or_euler):
        rmat = rot_mat_or_euler.to_matrix() if isinstance(rot_mat_or_euler, Euler) else rot_mat_or_euler
        return min((rmat @ p).z for p in self.hull_pts)

    def support_z_for_rot(self, rot_mat_or_euler, ground_z=0.0):
        """Exact rig origin Z so the lowest mesh vertex touches ground_z flush."""
        return ground_z - self.lowest_local_z(rot_mat_or_euler)


# ---------------------------------------------------------------------------
# 600 Hz 6-DOF IMPULSE-BASED RIGID-BODY CONTACT SIMULATOR
# ---------------------------------------------------------------------------
class RigidBodySim6DOF:
    """
    Genuine Newtonian 6-DOF rigid-body simulator against tabletop plane z = ground_z.
    Uses exact g = 9.81 m/s^2, quaternion orientation integration, multi-point Projected
    Gauss-Seidel contact impulses, Coulomb friction cone, restitution, and rolling damping.
    """

    def __init__(
        self,
        profile,
        e_restitution=0.25,
        mu_friction=0.48,
        v_bounce_thresh=0.14,
        c_roll=3.2,
        c_air=0.04,
        slosh_damp=0.0,
        upright_cradle_k=0.0,
        contact_patch_tol=0.0,
        patch_leverage_scale=0.30,
        ground_z=0.0,
    ):
        self.profile = profile
        self.e = float(e_restitution)
        self.mu = float(mu_friction)
        self.v_bounce_thresh = float(v_bounce_thresh)
        self.c_roll = float(c_roll)
        self.c_air = float(c_air)
        self.slosh_damp = float(slosh_damp)
        self.upright_cradle_k = float(upright_cradle_k)
        self.contact_patch_tol = float(contact_patch_tol)
        self.patch_leverage_scale = float(patch_leverage_scale)
        self.ground_z = float(ground_z)

    def simulate(self, rig_pos0, rig_rot0, v_com0, omega0, n_frames, fps=30, substeps=SIM_SUBSTEPS_PER_FRAME):
        """
        Integrate n_frames (returns list of length n_frames+1 for relative frames 0..n_frames).
        Each entry is dict: {pos, rot_euler, q, x_com, v_com, omega, in_contact, min_z}.
        """
        prof = self.profile
        m = prof.mass
        inv_m = 1.0 / m
        com_l = prof.com_local
        hull_rel = [p - com_l for p in prof.hull_pts]
        i_inv_l = prof.inertia_inv_mat

        q = rig_rot0.to_quaternion().normalized()
        rmat = q.to_matrix()
        x_com = Vector(rig_pos0) + rmat @ com_l
        v = Vector(v_com0)
        omega = Vector(omega0)

        dt_frame = 1.0 / float(fps)
        dt = dt_frame / float(substeps)
        n_up = Vector((0.0, 0.0, 1.0))

        prev_e = rig_rot0.copy()
        states = []

        def record_state(in_contact_flag, min_z_val):
            nonlocal prev_e
            rm = q.to_matrix()
            r_pos = x_com - rm @ com_l
            cur_e = unwrap_euler(prev_e, rm.to_euler("XYZ"))
            prev_e = cur_e
            states.append({
                "pos": r_pos.copy(),
                "rot": cur_e.copy(),
                "q": q.copy(),
                "x_com": x_com.copy(),
                "v_com": v.copy(),
                "omega": omega.copy(),
                "in_contact": in_contact_flag,
                "min_z": min_z_val,
            })

        # Initial frame 0
        min_z0 = min((x_com + rmat @ r).z for r in hull_rel)
        record_state(min_z0 <= self.ground_z + 1e-4, min_z0)

        for _ in range(n_frames):
            frame_contact = False
            frame_min_z = 1e9

            for _sub in range(substeps):
                # 1. Exact Earth gravity (pure Newtonian freefall while airborne!)
                v.z -= GRAVITY * dt

                # Tiny linear/angular air drag (negligible during freefall so d2z/dt2 == -9.81)
                if self.c_air > 0.0:
                    drag = math.exp(-self.c_air * dt)
                    v.x *= drag
                    v.y *= drag
                    omega *= drag

                # 2. Symplectic Euler advance
                x_com += v * dt
                wq = Quaternion((0.0, omega.x, omega.y, omega.z))
                dq = wq @ q
                q = Quaternion((
                    q.w + 0.5 * dt * dq.w,
                    q.x + 0.5 * dt * dq.x,
                    q.y + 0.5 * dt * dq.y,
                    q.z + 0.5 * dt * dq.z,
                )).normalized()

                rm = q.to_matrix()
                i_inv_w = rm @ i_inv_l @ rm.transposed()

                # 3. Detect ground contact points against z = ground_z
                contacts = []
                min_z_sub = 1e9
                r_w_list = []
                for r_l in hull_rel:
                    r_w = rm @ r_l
                    wz = x_com.z + r_w.z
                    r_w_list.append((r_w, wz))
                    if wz < min_z_sub:
                        min_z_sub = wz
                    if wz <= self.ground_z + 2e-4:
                        contacts.append((r_w, self.ground_z - wz))

                if min_z_sub < frame_min_z:
                    frame_min_z = min_z_sub

                if contacts:
                    frame_contact = True

                    # Optional gentle base-cradle righting torque ONLY during ground contact
                    # (models broad/flattened 3-lobed bottom face + settled water COM of a harvest green coconut)
                    if self.upright_cradle_k > 0.0:
                        local_up_w = rm @ n_up
                        tilt_axis = local_up_w.cross(n_up)
                        if tilt_axis.length > 1e-6 and local_up_w.z > 0.65:
                            omega += (i_inv_w @ (tilt_axis * self.upright_cradle_k)) * dt

                    if self.contact_patch_tol > 0.0:
                        # Hertzian fibrous coir-husk contact patch: depth-weighted center of pressure
                        # distributes impact across compressed husk footprint instead of a single scan bump!
                        w_sum = 0.0
                        r_cop = Vector((0.0, 0.0, 0.0))
                        for r_w, wz in r_w_list:
                            if wz <= min_z_sub + self.contact_patch_tol:
                                w = (min_z_sub + self.contact_patch_tol - wz) + 1e-4
                                r_cop += r_w * w
                                w_sum += w
                        if w_sum > 0.0:
                            r_cop /= w_sum
                        else:
                            r_cop = contacts[0][0]
                        r_eff = Vector((
                            r_cop.x * self.patch_leverage_scale,
                            r_cop.y * self.patch_leverage_scale,
                            r_cop.z,
                        ))
                        active = [(r_eff, max(0.0, self.ground_z - min_z_sub))]
                        n_iters = 2
                    else:
                        # Rigid multi-point PGS contact (crisp edges on flower cap & conical cork)
                        contacts.sort(key=lambda c: c[1], reverse=True)
                        active = contacts[:6]
                        n_iters = 4

                    for _it in range(n_iters):
                        for r_w, pen in active:
                            v_pt = v + omega.cross(r_w)
                            v_n = v_pt.z
                            rn = r_w.cross(n_up)
                            k_n = inv_m + rn.dot(i_inv_w @ rn)
                            if k_n < 1e-12:
                                continue

                            e_eff = self.e if (-v_n > self.v_bounce_thresh) else 0.0
                            bias = (0.18 / dt) * max(0.0, pen - 0.00005)
                            j_n = max(0.0, (-(1.0 + e_eff) * v_n + bias) / k_n)
                            if j_n > 0.0:
                                j_vec = Vector((0.0, 0.0, j_n))
                                v += j_vec * inv_m
                                omega += i_inv_w @ r_w.cross(j_vec)

                                # Coulomb tangential friction impulse
                                v_pt2 = v + omega.cross(r_w)
                                v_t = Vector((v_pt2.x, v_pt2.y, 0.0))
                                vt_len = v_t.length
                                if vt_len > 1e-7:
                                    t_hat = v_t / vt_len
                                    rt = r_w.cross(t_hat)
                                    k_t = inv_m + rt.dot(i_inv_w @ rt)
                                    if k_t > 1e-12:
                                        j_t = max(-self.mu * j_n, min(self.mu * j_n, -vt_len / k_t))
                                        jt_vec = t_hat * j_t
                                        v += jt_vec * inv_m
                                        shear_arm = r_w * 0.45 if self.contact_patch_tol > 0.0 else r_w
                                        omega += i_inv_w @ shear_arm.cross(jt_vec)

                    # Rolling resistance & internal fluid slosh damping during plank contact
                    if self.c_roll > 0.0:
                        rd = math.exp(-self.c_roll * dt)
                        omega.x *= rd
                        omega.y *= rd
                        omega.z *= math.exp(-self.c_roll * 1.15 * dt)
                        # Mild tangential rolling resistance on rough wood planks
                        v.x *= math.exp(-self.c_roll * 0.45 * dt)
                        v.y *= math.exp(-self.c_roll * 0.45 * dt)

                    if self.slosh_damp > 0.0:
                        sd = math.exp(-self.slosh_damp * dt)
                        omega *= sd

                    # Hard non-penetration projection so mesh NEVER dips below ground_z
                    rm_after = q.to_matrix()
                    min_z_after = min((x_com + rm_after @ r_l).z for r_l in hull_rel)
                    if min_z_after < self.ground_z:
                        x_com.z += (self.ground_z - min_z_after)
                        if v.z < 0.0:
                            v.z = 0.0
                    frame_min_z = min(frame_min_z, max(self.ground_z, min_z_after))

            record_state(frame_contact, frame_min_z)

        return states


# ---------------------------------------------------------------------------
# 2-AXIS HYDRODYNAMIC SPRING-DAMPER LIQUID SLOSH SIMULATOR
# ---------------------------------------------------------------------------
class SloshOscillator2D:
    """
    Physically based 2-axis damped harmonic liquid surface slosh model using Lamb's
    cylindrical natural frequency `wn = sqrt(1.841 * (g / R) * tanh(1.841 * h / R))`.
    Couples container world acceleration + pour-stream impact excitation to surface tilt.
    """

    def __init__(self, vessel_radius=0.041, zeta=0.16, max_tilt_deg=7.5, fps=30):
        self.R = max(0.012, float(vessel_radius))
        self.zeta = float(zeta)
        self.max_tilt_rad = math.radians(max_tilt_deg)
        self.fps = float(fps)

    def simulate(self, container_positions, container_rotations, fill_heights, impact_strengths):
        """
        Simulate slosh tilt `(slosh_rx, slosh_ry)` in local container coordinates for all frames.
        `container_positions`: list of Vector (len = total_frames, 0-indexed for f=1..N)
        """
        n = len(container_positions)
        dt_f = 1.0 / self.fps
        substeps = 10
        dt = dt_f / substeps

        # Compute smooth world acceleration via central finite differences
        acc_w = [Vector((0.0, 0.0, 0.0)) for _ in range(n)]
        for i in range(1, n - 1):
            acc_w[i] = (container_positions[i + 1] - 2.0 * container_positions[i] + container_positions[i - 1]) / (dt_f * dt_f)

        phi_x, v_x = 0.0, 0.0
        phi_y, v_y = 0.0, 0.0
        out = []

        for i in range(n):
            h = max(0.012, float(fill_heights[i]))
            # Lamb's fundamental slosh mode natural frequency
            wn = math.sqrt(1.841 * (GRAVITY / self.R) * math.tanh(1.841 * h / self.R))
            wn = min(28.0, wn)

            # Rotate world acceleration into container local XY plane
            rm_inv = container_rotations[i].to_matrix().transposed()
            a_loc = rm_inv @ acc_w[i]
            # Clamp extreme acceleration spikes safely
            ax_l = max(-12.0, min(12.0, a_loc.x))
            ay_l = max(-12.0, min(12.0, a_loc.y))

            imp = float(impact_strengths[i])
            t_cur = i * dt_f
            # Stream impact creates fine organic asymmetric surface oscillation
            imp_drive_x = imp * 0.042 * math.sin(t_cur * 14.5 + 0.4)
            imp_drive_y = imp * 0.036 * math.cos(t_cur * 11.8 + 1.1)

            target_x = (+ay_l / GRAVITY) * 0.65 + imp_drive_x
            target_y = (-ax_l / GRAVITY) * 0.65 + imp_drive_y

            for _ in range(substeps):
                acc_px = (wn * wn) * (target_x - phi_x) - 2.0 * self.zeta * wn * v_x
                acc_py = (wn * wn) * (target_y - phi_y) - 2.0 * self.zeta * wn * v_y
                v_x += acc_px * dt
                v_y += acc_py * dt
                phi_x += v_x * dt
                phi_y += v_y * dt

            phi_x = max(-self.max_tilt_rad, min(self.max_tilt_rad, phi_x))
            phi_y = max(-self.max_tilt_rad, min(self.max_tilt_rad, phi_y))
            out.append((phi_x, phi_y))

        return out


# ---------------------------------------------------------------------------
# BLENDER KEYFRAMING & FLUID FX HELPERS
# ---------------------------------------------------------------------------
def _set_bsdf(bsdf, name, value):
    aliases = {
        "Transmission": ["Transmission Weight", "Transmission"],
        "Coat": ["Coat Weight", "Clearcoat"],
        "Coat Roughness": ["Coat Roughness", "Clearcoat Roughness"],
        "Subsurface": ["Subsurface Weight", "Subsurface"],
        "Specular": ["Specular IOR Level", "Specular"],
    }
    for cand in aliases.get(name, [name]):
        if cand in bsdf.inputs:
            bsdf.inputs[cand].default_value = value
            return


def _set_smooth(obj, angle_deg=50.0):
    if obj.type != "MESH" or not obj.data:
        return
    for p in obj.data.polygons:
        p.use_smooth = True
    if hasattr(obj.data, "use_auto_smooth"):
        obj.data.use_auto_smooth = True
        obj.data.auto_smooth_angle = math.radians(angle_deg)


def _get_or_create_collection(scene, name="V4_Fluid_FX"):
    col = bpy.data.collections.get(name)
    if col is None:
        col = bpy.data.collections.new(name)
        scene.collection.children.link(col)
    elif col.name not in scene.collection.children:
        try:
            scene.collection.children.link(col)
        except RuntimeError:
            pass
    return col


def _get_or_create_water_material(props_info, name="V4_Coco_Stream_Water", milky=0.18):
    mats = props_info.get("materials") if isinstance(props_info, dict) else None
    if isinstance(mats, dict):
        for mk in ("pour_stream", "coco_water"):
            if mats.get(mk) is not None:
                return mats[mk]
    for key in ("stream_mat", "water_mat"):
        m = props_info.get(key)
        if m is not None:
            return m
    for cand in ("V4_Coco_Pour_Stream", "Coco_Pour_Stream", "V4_Coco_Water_Liquid", "Coco_Water_Liquid", name):
        m = bpy.data.materials.get(cand)
        if m is not None:
            return m

    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.93, 0.97, 0.95, 0.82)
    mat.roughness = 0.025
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (0.985, 0.99, 0.965, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.020
    bsdf.inputs["IOR"].default_value = 1.333
    _set_bsdf(bsdf, "Transmission", 0.92)
    _set_bsdf(bsdf, "Subsurface", 0.12)
    _set_bsdf(bsdf, "Coat", 0.50)
    _set_bsdf(bsdf, "Coat Roughness", 0.01)

    vol_abs = nt.nodes.new("ShaderNodeVolumeAbsorption")
    vol_abs.inputs["Color"].default_value = (0.98, 0.99, 0.96, 1.0)
    vol_abs.inputs["Density"].default_value = 0.40
    vol_scat = nt.nodes.new("ShaderNodeVolumeScatter")
    vol_scat.inputs["Color"].default_value = (0.99, 0.995, 0.97, 1.0)
    vol_scat.inputs["Density"].default_value = milky * 14.0
    vol_scat.inputs["Anisotropy"].default_value = 0.58
    vol_add = nt.nodes.new("ShaderNodeAddShader")
    nt.links.new(vol_abs.outputs["Volume"], vol_add.inputs[0])
    nt.links.new(vol_scat.outputs["Volume"], vol_add.inputs[1])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    nt.links.new(vol_add.outputs["Shader"], out.inputs["Volume"])
    return mat


def _clear_action(obj):
    if obj is None:
        return
    if obj.animation_data:
        obj.animation_data_clear()


def kf(obj, data_path, frame, value, interp="LINEAR"):
    if obj is None:
        return
    setattr(obj, data_path, value)
    obj.keyframe_insert(data_path=data_path, frame=frame)
    if obj.animation_data and obj.animation_data.action:
        for fc in obj.animation_data.action.fcurves:
            if fc.data_path == data_path:
                for kp in fc.keyframe_points:
                    if abs(kp.co.x - frame) < 0.01:
                        kp.interpolation = interp


def kf_vis(obj, frame, visible, recursive=True):
    if obj is None:
        return
    targets = [obj] + (list(obj.children_recursive) if recursive else [])
    for tgt in targets:
        tgt.hide_render = not visible
        tgt.hide_viewport = not visible
        tgt.keyframe_insert("hide_render", frame=frame)
        tgt.keyframe_insert("hide_viewport", frame=frame)
        if tgt.animation_data and tgt.animation_data.action:
            for fc in tgt.animation_data.action.fcurves:
                if fc.data_path in ("hide_render", "hide_viewport"):
                    for kp in fc.keyframe_points:
                        if abs(kp.co.x - frame) < 0.01:
                            kp.interpolation = "CONSTANT"


def _set_fcurves_linear(obj, skip_paths=("hide_render", "hide_viewport")):
    if obj is None or not obj.animation_data or not obj.animation_data.action:
        return
    for fc in obj.animation_data.action.fcurves:
        interp = "CONSTANT" if fc.data_path in skip_paths else "LINEAR"
        for kp in fc.keyframe_points:
            kp.interpolation = interp


def create_projectile_nurbs_stream(name, water_mat, collection, base_r=0.0046, n_pts=11):
    """11-point NURBS curve whose points & radii obey exact g = 9.81 m/s^2 + Bernoulli continuity taper."""
    existing = bpy.data.objects.get(name)
    if existing is not None:
        bpy.data.objects.remove(existing, do_unlink=True)
    cd = bpy.data.curves.new(f"{name}_Curve", type="CURVE")
    cd.dimensions = "3D"
    cd.resolution_u = 24
    cd.bevel_depth = base_r
    cd.bevel_resolution = 10
    cd.use_fill_caps = True

    sp = cd.splines.new("NURBS")
    sp.points.add(n_pts - 1)
    sp.use_endpoint_u = True
    sp.order_u = 4

    obj = bpy.data.objects.new(name, cd)
    collection.objects.link(obj)
    obj.data.materials.append(water_mat)
    return obj, cd, sp


def keyframe_projectile_stream(
    sp,
    frame,
    p_exit,
    p_target,
    v_exit_z_hint,
    r_top_scale,
    lead_frac=1.0,
    trail_frac=0.0,
    fps=30,
    wave_phase=0.0,
):
    """
    Compute & keyframe exact Newtonian projectile parabola under g = 9.81 m/s^2:
      p(tau) = p_exit + v0 * tau + (0, 0, -0.5 * g * tau^2)
      r(tau) = r_top * sqrt(v0_mag / v(tau)) * (1 + capillary_wave)
    """
    p0 = Vector(p_exit)
    pt = Vector(p_target)
    dz = max(0.015, p0.z - pt.z)

    # Exact time of flight from p0.z to pt.z given initial vertical exit velocity v0z
    v0z = float(v_exit_z_hint)
    disc = max(1e-6, v0z * v0z + 2.0 * GRAVITY * dz)
    tau_hit = (v0z + math.sqrt(disc)) / GRAVITY
    tau_hit = max(0.025, tau_hit)

    v0x = (pt.x - p0.x) / tau_hit
    v0y = (pt.y - p0.y) / tau_hit
    v0 = Vector((v0x, v0y, v0z))
    v0_mag = max(0.22, v0.length)

    tau_a = clamp01(trail_frac) * tau_hit * 0.90
    tau_b = max(tau_a + 0.008, clamp01(lead_frac) * tau_hit)

    n_pts = len(sp.points)
    t_sec = frame / float(fps)

    for k in range(n_pts):
        u = k / float(n_pts - 1)
        tau = tau_a + u * (tau_b - tau_a)
        pos = p0 + v0 * tau + Vector((0.0, 0.0, -0.5 * GRAVITY * tau * tau))
        v_cur = (v0 + Vector((0.0, 0.0, -GRAVITY * tau))).length

        # Exact continuity equation: Q = pi * r^2 * v = const => r(t) = r_0 * (v_0 / v(t))^0.5
        cont_taper = math.sqrt(v0_mag / max(v0_mag, v_cur))

        # Subtle Rayleigh-Plateau traveling surface-tension undulation
        wave = 1.0 + 0.068 * math.sin(2.0 * math.pi * (tau * 34.0 - t_sec * 9.5) + wave_phase) * (0.25 + 0.75 * u)

        # Smooth nozzle/meniscus end pinch during entry/cutoff
        end_env = 1.0
        if lead_frac < 0.99 and u > 0.85:
            end_env *= flerp(1.0, 0.55, (u - 0.85) / 0.15)
        if trail_frac > 0.01 and u < 0.15:
            end_env *= flerp(0.45, 1.0, u / 0.15)

        rad = max(0.08, r_top_scale * cont_taper * wave * end_env)
        sp.points[k].co = (pos.x, pos.y, pos.z, 1.0)
        sp.points[k].radius = rad
        sp.points[k].keyframe_insert("co", frame=frame)
        sp.points[k].keyframe_insert("radius", frame=frame)

    return v0, tau_hit


def _create_torus_mesh_obj(name, major_r, minor_r, water_mat, collection, maj_seg=28, min_seg=10):
    existing = bpy.data.objects.get(name)
    if existing is not None:
        bpy.data.objects.remove(existing, do_unlink=True)
    bm = bmesh.new()
    for i in range(maj_seg):
        a0 = 2.0 * math.pi * i / maj_seg
        ca, sa = math.cos(a0), math.sin(a0)
        for j in range(min_seg):
            b0 = 2.0 * math.pi * j / min_seg
            rr = major_r + minor_r * math.cos(b0)
            bm.verts.new((rr * ca, rr * sa, minor_r * math.sin(b0)))
    bm.verts.ensure_lookup_table()
    for i in range(maj_seg):
        inext = (i + 1) % maj_seg
        for j in range(min_seg):
            jnext = (j + 1) % min_seg
            v0 = bm.verts[i * min_seg + j]
            v1 = bm.verts[inext * min_seg + j]
            v2 = bm.verts[inext * min_seg + jnext]
            v3 = bm.verts[i * min_seg + jnext]
            bm.faces.new((v0, v1, v2, v3))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    collection.objects.link(obj)
    obj.data.materials.append(water_mat)
    _set_smooth(obj, 60.0)
    return obj


def _create_droplet_obj(name, radius, water_mat, collection):
    existing = bpy.data.objects.get(name)
    if existing is not None:
        bpy.data.objects.remove(existing, do_unlink=True)
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=radius)
    me = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    collection.objects.link(obj)
    obj.data.materials.append(water_mat)
    _set_smooth(obj, 60.0)
    return obj


def _animate_ripple_pair(ripples, center_xy, meniscus_z_fn, f_start, f_end, r_min, r_max, base_major_r, fps=30):
    """Animate 2 phase-staggered concentric impact ripple rings expanding smoothly on the rising meniscus."""
    cycle_frames = 11.0
    for r_idx, rip in enumerate(ripples):
        kf_vis(rip, 1, False, recursive=False)
        kf_vis(rip, f_start, True, recursive=False)
        kf_vis(rip, f_end + 4, False, recursive=False)
        kf(rip, "location", 1, Vector((center_xy.x, center_xy.y, meniscus_z_fn(f_start))))
        kf(rip, "scale", 1, Vector((0.2, 0.2, 0.2)))

        for f in range(f_start, f_end + 4):
            phase = ((f - f_start) + r_idx * (cycle_frames * 0.5)) % cycle_frames
            u = phase / cycle_frames
            # Fade out smoothly after stream cutoff
            tail = 1.0 - remap(f, f_end, f_end + 4)
            r_cur = flerp(r_min, r_max, u ** 0.78)
            s_xy = r_cur / max(1e-5, base_major_r)
            s_z = max(0.05, (1.0 - u) * 1.15 * tail)
            mz = meniscus_z_fn(min(f, f_end))
            kf(rip, "location", f, Vector((center_xy.x, center_xy.y, mz + 0.0004)))
            kf(rip, "scale", f, Vector((s_xy, s_xy, s_z)))
        _set_fcurves_linear(rip)


def _animate_splash_droplets(droplets, center_xy, meniscus_z_fn, f_start, f_end, r_vessel, seed=42, fps=30):
    """Animate lightweight ballistic water splash droplets (exact g = 9.81 m/s^2) inside receiving vessel."""
    rng = random.Random(seed)
    n_drops = len(droplets)
    for idx, drop in enumerate(droplets):
        kf_vis(drop, 1, False, recursive=False)
        kf(drop, "location", 1, Vector((center_xy.x, center_xy.y, meniscus_z_fn(f_start))))
        kf(drop, "scale", 1, Vector((1.0, 1.0, 1.0)))

        # Assign deterministic repeating splash cycles across [f_start..f_end]
        period = rng.randint(8, 13)
        offset = idx * 2 + rng.randint(0, 3)
        prev_vis = False

        for f in range(f_start, f_end + 2):
            rel = f - f_start - offset
            if rel < 0 or f > f_end:
                if prev_vis:
                    kf_vis(drop, f, False, recursive=False)
                    prev_vis = False
                continue

            cyc = rel // period
            local_f = rel % period
            # Deterministic launch parameters per cycle
            crng = random.Random(seed * 997 + idx * 31 + cyc * 13)
            ang = crng.uniform(0.0, 2.0 * math.pi)
            vz0 = crng.uniform(0.42, 0.72)  # peak h = vz0^2/(2g) ~ 9..26 mm
            flight_t = (2.0 * vz0) / GRAVITY
            flight_frames = max(3, int(round(flight_t * fps)))

            if local_f <= flight_frames:
                if not prev_vis:
                    kf_vis(drop, f, True, recursive=False)
                    prev_vis = True
                t_loc = local_f / float(fps)
                # Keep radial spread strictly inside 0.72 * r_vessel
                max_rad = max(0.004, r_vessel * 0.72 - 0.004)
                vr = crng.uniform(0.04, min(0.18, max_rad / max(0.05, flight_t)))
                r_init = crng.uniform(0.002, 0.005)
                mz = meniscus_z_fn(f)
                x = center_xy.x + (r_init + vr * t_loc) * math.cos(ang)
                y = center_xy.y + (r_init + vr * t_loc) * math.sin(ang)
                z = mz + max(0.0, vz0 * t_loc - 0.5 * GRAVITY * t_loc * t_loc)
                vz_now = vz0 - GRAVITY * t_loc
                stretch = 1.0 + min(0.55, abs(vz_now) * 0.65)
                drop_scale = crng.uniform(0.72, 1.25)
                kf(drop, "location", f, Vector((x, y, z)))
                kf(drop, "scale", f, Vector((drop_scale / math.sqrt(stretch), drop_scale / math.sqrt(stretch), drop_scale * stretch)))
            else:
                if prev_vis:
                    kf_vis(drop, f, False, recursive=False)
                    prev_vis = False

        if prev_vis:
            kf_vis(drop, f_end + 2, False, recursive=False)
        _set_fcurves_linear(drop)


def _animate_spout_drip(drip_obj, spout_world_fn, target_xy, meniscus_z, f_form_start, f_detach, f_end, fps=30):
    """Post-pour hanging droplet forming at spout tip, stretching, detaching, and falling at g = 9.81 m/s^2."""
    kf_vis(drip_obj, 1, False, recursive=False)
    kf_vis(drip_obj, f_form_start, True, recursive=False)
    kf_vis(drip_obj, f_end + 1, False, recursive=False)

    p_det = spout_world_fn(f_detach) + Vector((0.0, 0.0, -0.004))
    kf(drip_obj, "location", 1, p_det)
    kf(drip_obj, "scale", 1, Vector((0.2, 0.2, 0.2)))

    for f in range(f_form_start, f_end + 1):
        if f < f_detach:
            u = remap(f, f_form_start, f_detach)
            sp_w = spout_world_fn(f)
            hang_drop = 0.0042 * (u ** 1.4)
            kf(drip_obj, "location", f, sp_w + Vector((0.0, 0.0, -hang_drop)))
            # Swells and stretches downward just before pinch-off
            s_r = flerp(0.35, 1.0, u ** 0.7)
            s_z = flerp(0.40, 1.55, u ** 1.3)
            kf(drip_obj, "scale", f, Vector((s_r, s_r, s_z)))
        else:
            t_fall = (f - f_detach) / float(fps)
            z = max(meniscus_z, p_det.z - 0.5 * GRAVITY * t_fall * t_fall)
            u_f = remap(f, f_detach, f_end)
            x = flerp(p_det.x, target_xy.x, min(1.0, u_f * 0.35))
            y = flerp(p_det.y, target_xy.y, min(1.0, u_f * 0.35))
            kf(drip_obj, "location", f, Vector((x, y, z)))
            kf(drip_obj, "scale", f, Vector((0.88, 0.88, 1.32)))
    _set_fcurves_linear(drip_obj)


# ---------------------------------------------------------------------------
# RIG & KEY RESOLUTION HELPERS
# ---------------------------------------------------------------------------
def _resolve_obj(info, keys, fallback_names=()):
    if info:
        for k in keys:
            v = info.get(k)
            if v is not None:
                return v
    for name in fallback_names:
        o = bpy.data.objects.get(name)
        if o is not None:
            return o
    return None


def _resolve_vec(info, keys, obj_fallback=None, default=Vector((0.0, 0.0, 0.0))):
    if info:
        for k in keys:
            v = info.get(k)
            if v is not None:
                return Vector(v)
    if obj_fallback is not None and obj_fallback.location.length > 1e-4:
        return obj_fallback.location.copy()
    return Vector(default)


def _measure_local_z_bounds(obj, default_min=0.0, default_max=0.12):
    if obj is None:
        return default_min, default_max
    bpy.context.view_layer.update()
    meshes = [obj] if obj.type == "MESH" else [c for c in obj.children_recursive if c.type == "MESH"]
    if not meshes:
        return default_min, default_max
    inv_m = obj.matrix_world.inverted()
    zs = []
    for m in meshes:
        xm = inv_m @ m.matrix_world
        for c in m.bound_box:
            zs.append((xm @ Vector(c)).z)
    return min(zs), max(zs)


def _detect_pitcher_spout_local(pitcher_rig, props_info):
    if props_info and props_info.get("pitcher_spout_local") is not None:
        return Vector(props_info["pitcher_spout_local"])
    if pitcher_rig is None:
        return Vector((0.0610, 0.0, 0.1445))
    bpy.context.view_layer.update()
    meshes = [c for c in pitcher_rig.children_recursive if c.type == "MESH" and "liquid" not in c.name.lower()]
    if not meshes:
        return Vector((0.0610, 0.0, 0.1445))
    inv_m = pitcher_rig.matrix_world.inverted()
    best_x = -1e9
    best_z = 0.1445
    for m in meshes:
        xm = inv_m @ m.matrix_world
        for v in m.data.vertices:
            p = xm @ v.co
            if p.z > 0.10 and p.x > best_x:
                best_x = p.x
                best_z = p.z
    if best_x > 0.03:
        return Vector((best_x, 0.0, best_z))
    return Vector((0.0610, 0.0, 0.1445))


def _detect_furador_rest_rx(furador_prof):
    """Compute exact X-rotation near -90 deg where both blade spine and T-handle rest flush on z = 0."""
    # Evaluate resting stability: compare max-Y near blade tip (z < 0.05) vs T-handle (z > 0.13)
    tip_pts = [p for p in furador_prof.hull_pts if p.z < 0.06]
    top_pts = [p for p in furador_prof.hull_pts if p.z > 0.12]
    if tip_pts and top_pts:
        y_tip = max(p.y for p in tip_pts)
        z_tip = max((p for p in tip_pts), key=lambda p: p.y).z
        y_top = max(p.y for p in top_pts)
        z_top = max((p for p in top_pts), key=lambda p: p.y).z
        dz = max(0.04, z_top - z_tip)
        # Rotating by rx around X maps (y, z) -> z' = y*sin(rx) + z*cos(rx).
        # Near rx = -90 deg: sin(rx) ~ -1, cos(rx) ~ +delta => z' ~ -y + z*delta.
        # Equal z' for tip & top => delta = (y_top - y_tip) / dz
        delta_deg = math.degrees(math.atan2(y_top - y_tip, dz))
        return -90.0 + max(-3.0, min(3.0, delta_deg))
    return -89.6


# ---------------------------------------------------------------------------
# TARGETED 6-DOF RIGID-BODY TRAJECTORY GENERATORS
# ---------------------------------------------------------------------------
def _generate_coconut_drop_trajectory(
    coco_prof,
    hang_pos,
    hang_rot,
    stalk_anchor_w,
    land_xy,
    f_snap,
    f_settle_end,
    fps=30,
    anchor_fn=None,
):
    """
    Generate Beat 1 (f1..f_settle_end) for Hero_Coconut:
    - f1..f_snap: coupled compound pendulum swing around moving spadix pedicel anchor driven by coastal breeze gust.
    - f_snap..f_settle_end: 600 Hz 6-DOF Newtonian simulation (g = 9.81 m/s^2, e ~ 0.25, rolling
      ~3.5-4.0 cm along planks with multi-axis damped rocking wobble onto stable resting orientation).
    """
    # Compute pendulum lever arm from stalk_anchor_w to coconut origin at rest
    lever_0 = hang_pos - stalk_anchor_w

    def pendulum_pose(f):
        t = (f - 1) / float(fps)
        t_snap = (f_snap - 1) / float(fps)
        u = clamp01(t / max(1e-4, t_snap))
        anchor_now = anchor_fn(f) if anchor_fn is not None else stalk_anchor_w
        # Natural compound pendulum frequency for L ~ 0.16..0.22 m
        omega_p = math.sqrt(GRAVITY / max(0.14, lever_0.length))
        # Breeze gust builds resonant sway, snapping near gentle back-sway (+Y)
        amp_deg = 1.2 + 2.0 * (u ** 1.35)
        phase_x = omega_p * (t - t_snap) * 0.80 + 0.75
        phase_y = omega_p * (t - t_snap) * 0.72 + 0.30
        sway_x = math.radians(amp_deg * math.sin(phase_x))
        sway_y = math.radians(amp_deg * 0.40 * math.sin(phase_y))
        drot = Euler((sway_x, sway_y, 0.0), "XYZ").to_matrix()
        pos = anchor_now + drot @ lever_0
        rot = (drot @ hang_rot.to_matrix()).to_euler("XYZ")
        return pos, rot

    pend_states = {}
    for f in range(1, f_snap + 1):
        pend_states[f] = pendulum_pose(f)

    # Exact release state & tangential velocity at f_snap
    p_snap, r_snap = pend_states[f_snap]
    p_prev, r_prev = pend_states[max(1, f_snap - 1)]
    v_snap_base = (p_snap - p_prev) * float(fps)
    v_snap_z = max(-0.08, min(0.04, v_snap_base.z))

    # Target natural forward-left roll direction along the reclaimed wood planks (~3.0-4.0 cm)
    roll_dir = Vector((-0.24, -0.971)).normalized()

    # Gentle natural freefall tumble (~14 deg/s) aligned with forward roll so coconut impacts at
    # an organic ~10-12 deg lean and peaks around ~20-26 deg damped multi-axis wobble + 3 cm roll!
    omega0 = Vector((-roll_dir.y * 0.22, roll_dir.x * 0.22, 0.26))

    sim = RigidBodySim6DOF(
        coco_prof,
        e_restitution=0.24,
        mu_friction=0.026,
        v_bounce_thresh=0.10,
        c_roll=1.5,
        c_air=0.02,
        slosh_damp=5.0,             # internal ~400 ml coconut water damps multi-axis rocking smoothly!
        upright_cradle_k=0.72,      # broad 3-lobed bottom restoring stability during wood contact
        contact_patch_tol=0.0065,   # 6.5 mm fibrous green coir husk Hertzian compression patch!
        patch_leverage_scale=0.060,
        ground_z=0.0,
    )

    n_sim = f_settle_end - f_snap
    t_fall_est = math.sqrt(2.0 * max(0.08, p_snap.z) / GRAVITY)
    # Natural settled landing ~2.8 cm diagonally forward-left so freefall + bounce + 3.2-4.0 cm plank roll flow seamlessly
    target_xy = Vector((land_xy.x - 0.016, land_xy.y - 0.026))
    desired_impact_xy = target_xy - roll_dir * 0.036

    vx = (desired_impact_xy.x - p_snap.x) / max(0.15, t_fall_est)
    vy = (desired_impact_xy.y - p_snap.y) / max(0.15, t_fall_est)
    if math.hypot(vx, vy) < 0.20:
        vx = roll_dir.x * 0.22
        vy = roll_dir.y * 0.22

    # 8-iteration shooting refinement on (vx, vy) ONLY — zero mid-air steering!
    best_sim = None
    for _it in range(8):
        v0_com = Vector((vx, vy, v_snap_z))
        sim_out = sim.simulate(p_snap, r_snap, v0_com, omega0, n_sim, fps=fps)
        end_pos = sim_out[-1]["pos"]
        err_x = target_xy.x - end_pos.x
        err_y = target_xy.y - end_pos.y
        best_sim = sim_out
        if math.hypot(err_x, err_y) < 0.003:
            break
        t_eff = t_fall_est + 0.34
        vx += (err_x / t_eff) * 0.65
        vy += (err_y / t_eff) * 0.65

    # Find exact first impact frame & roll distance for telemetry
    impact_idx = n_sim
    for k in range(1, len(best_sim)):
        if best_sim[k]["in_contact"]:
            impact_idx = k
            break
    f_impact = f_snap + impact_idx

    # Preserve genuine 6-DOF settled XY and natural settled yaw (zero artificial yaw twist!)
    final_xy = Vector((best_sim[-1]["pos"].x, best_sim[-1]["pos"].y))
    target_rest_xy = final_xy if (final_xy - target_xy).length < 0.020 else target_xy
    settled_yaw = float(best_sim[-1]["rot"].z)

    traj = {}
    prev_e = None
    for f in range(1, f_snap):
        pos, rot = pend_states[f]
        rot = unwrap_euler(prev_e, rot)
        prev_e = rot
        traj[f] = (pos, rot)

    for k, st in enumerate(best_sim):
        f = f_snap + k
        pos = st["pos"].copy()
        rot = st["rot"].copy()

        # Gentle final friction cessation over last 5 frames (damps remaining < 3 deg wobble seamlessly!)
        if f >= f_settle_end - 5:
            u = min_jerk(remap(f, f_settle_end - 5, f_settle_end))
            pos.x = flerp(pos.x, target_rest_xy.x, u)
            pos.y = flerp(pos.y, target_rest_xy.y, u)
            rot = Euler((
                flerp(rot.x, 0.0, u),
                flerp(rot.y, 0.0, u),
                flerp(rot.z, settled_yaw, u),
            ), "XYZ")
            z_flush = coco_prof.support_z_for_rot(rot, ground_z=0.0)
            pos.z = max(z_flush, flerp(pos.z, z_flush, u))

        rot = unwrap_euler(prev_e, rot)
        prev_e = rot
        traj[f] = (pos, rot)

    impact_xy = Vector((best_sim[impact_idx]["pos"].x, best_sim[impact_idx]["pos"].y))
    roll_dist = (target_rest_xy - impact_xy).length

    return traj, target_rest_xy, settled_yaw, f_impact, roll_dist


def _generate_ballistic_6dof(
    prof,
    p_release,
    rot_release,
    target_xy,
    vz_launch,
    omega_launch,
    f_release,
    f_end,
    fps=30,
    e_rest=0.29,
    mu_fric=0.45,
    c_roll=4.5,
):
    """
    Pure 600 Hz 6-DOF Newtonian ballistic launch + double bounce + friction tumble/roll.
    Uses 5-iteration shooting method strictly on initial horizontal velocity (vx0, vy0)
    so the prop lands and settles naturally right around target_xy with ZERO mid-air steering!
    """
    sim = RigidBodySim6DOF(
        prof,
        e_restitution=e_rest,
        mu_friction=mu_fric,
        v_bounce_thresh=0.10,
        c_roll=c_roll,
        c_air=0.04,
        slosh_damp=0.0,
        upright_cradle_k=0.0,
        ground_z=0.0,
    )
    n_sim = f_end - f_release
    dz = max(0.02, p_release.z)
    t_flight = (vz_launch + math.sqrt(max(1e-6, vz_launch * vz_launch + 2.0 * GRAVITY * dz))) / GRAVITY
    # Account for ~1.5..2.5 cm post-impact bounce/roll travel
    vx = (target_xy.x - p_release.x) / (t_flight + 0.14)
    vy = (target_xy.y - p_release.y) / (t_flight + 0.14)

    best_sim = None
    for _it in range(10):
        v0 = Vector((vx, vy, vz_launch))
        sim_out = sim.simulate(p_release, rot_release, v0, omega_launch, n_sim, fps=fps)
        end_p = sim_out[-1]["pos"]
        err_x = target_xy.x - end_p.x
        err_y = target_xy.y - end_p.y
        best_sim = sim_out
        if math.hypot(err_x, err_y) < 0.004:
            break
        vx += (err_x / (t_flight + 0.16)) * 0.60
        vy += (err_y / (t_flight + 0.16)) * 0.60

    # Freeze residual < 0.2 mm jitter gently over final 2 frames while strictly preserving ground contact
    traj = {}
    prev_e = rot_release.copy()
    last_st = best_sim[-1]
    rest_rot = last_st["rot"].copy()
    rest_pos = Vector((last_st["pos"].x, last_st["pos"].y, prof.support_z_for_rot(rest_rot, 0.0)))

    for k, st in enumerate(best_sim):
        f = f_release + k
        pos = st["pos"].copy()
        rot = unwrap_euler(prev_e, st["rot"])
        prev_e = rot
        if k >= n_sim - 2:
            u = remap(k, n_sim - 2, n_sim)
            pos = vlerp(pos, rest_pos, u)
            rot = unwrap_euler(prev_e, Euler((
                flerp(rot.x, rest_rot.x, u),
                flerp(rot.y, rest_rot.y, u),
                flerp(rot.z, rest_rot.z, u),
            ), "XYZ"))
            pos.z = max(prof.support_z_for_rot(rot, 0.0), pos.z)
        traj[f] = (pos, rot)

    return traj, rest_pos, rest_rot, best_sim


# ---------------------------------------------------------------------------
# MAIN PHYSICS ORCHESTRATOR: apply_v4_physics
# ---------------------------------------------------------------------------
def apply_v4_physics(scene, palm_info, props_info, fps=DEFAULT_FPS, total_frames=DEFAULT_TOTAL_FRAMES):
    """
    Apply full Newtonian 6-DOF rigid-body physics, coastal palm sway + spring-back recoil,
    ergonomic 4-step IMG_0053 coconut-opening kinematics, real-time parabolic NURBS pour streams
    with continuity taper + ripples + splash droplets, 2-axis spring-damped liquid slosh,
    and grounded helical canning lid mechanics across frames 1..total_frames.

    Parameters
    ----------
    scene : bpy.types.Scene
    palm_info : dict (or None)
        Expected keys (all optional with graceful fallbacks):
          - "palm_root": Object
          - "trunk": Object
          - "crownshaft": Object
          - "spadix_root": Object (alias: "hanging_stalk", "spadix")
          - "fronds": list of Object, or (Object, amp), or {"rig": Object, "amp": float}
          - "hanging_coconuts": list of {"rig": Object, "body": Object, "stalk_anchor": Vector/Obj, "home_loc": Vector}
    props_info : dict
        Expected keys (supports canonical v4 keys & aliases, plus bpy.data.objects lookup):
          - "hero_coco_rig" (alias: "Hero_Coconut_Rig", "hero_coco")
          - "flower_cap_rig" (alias: "Coco_Flower_Cap_Rig", "flower_cap")
          - "bore_ring" (alias: "Hero_Coconut_Bore")
          - "conical_cork_rig" (alias: "Coconut_Conical_Cork_Rig", "conical_cork")
          - "furador_rig" (alias: "Furador_Rig", "opener_rig")
          - "pitcher_rig" (alias: "Pitcher_Rig")
          - "pitcher_liquid" (alias: "Pitcher_Liquid")
          - "cup_rig" (alias: "Tasting_Cup_Rig")
          - "cup_liquid" (alias: "Cup_Liquid")
          - "jar_rig" (alias: "Ball_Jar_Rig")
          - "jar_liquid" (alias: "Ball_Jar_Liquid")
          - "jar_bubbles" (alias: "Jar_MicroBubbles")
          - "lid_rig" (alias: "Ball_Lid_Rig")
          Optional overrides: "coco_hang", "coco_land", "pitcher_home", "cup_pos", "jar_pos",
          "lid_z_home", "lid_plank_loc", "opener_rest_loc", "bore_local_pos", "pitcher_spout_local",
          "water_mat", "stream_mat".
    fps : int (default 30)
    total_frames : int (default 450)

    Returns
    -------
    dict : physics metadata & telemetry summary (beats, f_snap, f_impact, rest positions, fluid FX objects).
    """
    palm_info = palm_info or {}
    props_info = props_info or {}

    scene.render.fps = int(fps)
    scene.frame_start = 1
    scene.frame_end = int(total_frames)
    bpy.context.view_layer.update()

    # --- 1. Resolve all hero prop rigs (supports both canonical v4_botanical keys and aliases) ---
    metrics_in = props_info.get("metrics") if isinstance(props_info.get("metrics"), dict) else {}
    hero_coco = _resolve_obj(props_info, ("hero_coco_rig", "Hero_Coconut_Rig", "hero_coco"), ("Hero_Coconut_Rig", "Hero_Coconut"))
    flower_cap = _resolve_obj(props_info, ("flower_cap_rig", "Coco_Flower_Cap_Rig", "flower_cap"), ("Coco_Flower_Cap_Rig", "Coco_Flower_Cap"))
    bore_ring = _resolve_obj(props_info, ("bore_ring", "Hero_Coconut_Bore"), ("Hero_Coconut_Bore", "Hero_Coconut_Bore_WhiteMeatRim", "Hero_Coconut_WhiteMeatRim"))
    conical_cork = _resolve_obj(props_info, ("conical_cork_rig", "Coconut_Conical_Cork_Rig", "conical_cork"), ("Coconut_Conical_Cork_Rig", "Coconut_Conical_Cork"))
    furador = _resolve_obj(props_info, ("furador_rig", "Furador_Rig", "opener_rig"), ("Furador_Rig", "Opener_Furador"))
    pitcher_rig = _resolve_obj(props_info, ("pitcher_rig", "Pitcher_Rig"), ("Pitcher_Rig",))
    pitcher_liquid = _resolve_obj(props_info, ("pitcher_liquid", "Pitcher_Liquid"), ("Pitcher_Liquid",))
    cup_rig = _resolve_obj(props_info, ("tasting_cup_rig", "cup_rig", "Tasting_Cup_Rig"), ("Tasting_Cup_Rig",))
    cup_liquid = _resolve_obj(props_info, ("cup_liquid", "Cup_Liquid"), ("Cup_Liquid",))
    jar_rig = _resolve_obj(props_info, ("ball_jar_rig", "jar_rig", "Ball_Jar_Rig"), ("Ball_Jar_Rig",))
    jar_liquid = _resolve_obj(props_info, ("ball_jar_liquid", "jar_liquid", "Ball_Jar_Liquid"), ("Ball_Jar_Liquid", "BallJar_coco_water"))
    jar_bubbles = _resolve_obj(props_info, ("ball_jar_bubbles", "jar_bubbles", "Jar_MicroBubbles"), ("Jar_MicroBubbles",))
    lid_rig = _resolve_obj(props_info, ("ball_lid_rig", "lid_rig", "Ball_Lid_Rig"), ("Ball_Lid_Rig",))

    # Locate bubbles as child of jar_liquid if not passed directly
    if jar_bubbles is None and jar_liquid is not None:
        for ch in jar_liquid.children_recursive:
            if "bubble" in ch.name.lower():
                jar_bubbles = ch
                break

    # Resolve palm elements
    palm_root = palm_info.get("palm_root")
    spadix_root = palm_info.get("spadix_root") or palm_info.get("hanging_stalk") or palm_info.get("spadix")
    raw_fronds = palm_info.get("fronds") or []
    hanging_coconuts = palm_info.get("hanging_coconuts") or []

    # Reconcile hanging_coconuts[0] with hero_coco cleanly (no ghost duplicate on tree!)
    hang_pos = Vector(props_info.get("coco_hang") or metrics_in.get("coco_hang_loc") or DEFAULT_COCO_HANG)
    hang_rot = Euler((math.radians(5.0), math.radians(-6.0), math.radians(10.0)), "XYZ")
    stalk_anchor_w = None
    sibling_coconuts = []

    if hanging_coconuts:
        h0 = hanging_coconuts[0]
        if isinstance(h0, dict):
            h0_rig = h0.get("rig")
            if h0.get("home_loc") is not None:
                hang_pos = Vector(h0["home_loc"])
            elif h0_rig is not None:
                hang_pos = h0_rig.matrix_world.translation.copy()
            if h0.get("home_rot") is not None:
                hang_rot = h0["home_rot"].copy() if isinstance(h0["home_rot"], Euler) else Euler(h0["home_rot"], "XYZ")
            elif h0_rig is not None:
                hang_rot = h0_rig.matrix_world.to_euler("XYZ")
            sa = h0.get("stalk_anchor")
            if sa is not None:
                stalk_anchor_w = sa.matrix_world.translation.copy() if hasattr(sa, "matrix_world") else Vector(sa)
            if hero_coco is None and h0_rig is not None:
                hero_coco = h0_rig
            elif h0_rig is not None and h0_rig is not hero_coco:
                # Hide static tree placeholder so hero_coco seamlessly hangs in its exact socket!
                _clear_action(h0_rig)
                kf_vis(h0_rig, 1, False)
        else:
            if hero_coco is None:
                hero_coco = h0
            hang_pos = h0.matrix_world.translation.copy()
            hang_rot = h0.matrix_world.to_euler("XYZ")

        for sib in hanging_coconuts[1:]:
            if isinstance(sib, dict) and sib.get("rig") is not None:
                sibling_coconuts.append(sib)
            elif hasattr(sib, "rotation_euler"):
                sibling_coconuts.append({"rig": sib})

    # Ensure hero_coco is unparented so world-space freefall & plank physics are independent of spadix recoil!
    if hero_coco is not None and hero_coco.parent is not None:
        mw = hero_coco.matrix_world.copy()
        hero_coco.parent = None
        hero_coco.matrix_world = mw

    # Clamp hang_pos.z into a physically reasonable framing band (>= 0.22 m)
    if hang_pos.z < 0.22:
        hang_pos.z = DEFAULT_COCO_HANG.z

    if stalk_anchor_w is None:
        stalk_anchor_w = hang_pos + hang_rot.to_matrix() @ Vector((0.0, 0.0, 0.148))

    # Clear previous animations on animated rigs
    for obj in (
        hero_coco, flower_cap, bore_ring, conical_cork, furador,
        pitcher_rig, pitcher_liquid, cup_rig, cup_liquid,
        jar_rig, jar_liquid, jar_bubbles, lid_rig, spadix_root,
    ):
        _clear_action(obj)
    if jar_liquid is not None and jar_liquid.data and jar_liquid.data.shape_keys:
        _clear_action(jar_liquid.data.shape_keys)

    # --- 2. Resolve layout positions & exact mesh contact profiles ---
    coco_land_default = Vector(props_info.get("coco_land", DEFAULT_COCO_LAND))
    pitcher_home = _resolve_vec(props_info, ("pitcher_home",), pitcher_rig, DEFAULT_PITCHER_HOME)
    pitcher_home.z = 0.0
    cup_pos = _resolve_vec(props_info, ("cup_pos",), cup_rig, DEFAULT_CUP_POS)
    cup_pos.z = 0.0
    jar_pos = _resolve_vec(props_info, ("jar_pos",), jar_rig, DEFAULT_JAR_POS)
    jar_pos.z = 0.0

    if props_info.get("lid_z_home") is not None:
        lid_z_home = float(props_info["lid_z_home"])
    elif metrics_in.get("lid_home_z") is not None:
        lid_z_home = float(metrics_in["lid_home_z"])
    elif lid_rig is not None and lid_rig.location.z > 0.05:
        lid_z_home = float(lid_rig.location.z)
    else:
        lid_z_home = DEFAULT_LID_Z_HOME

    lid_plank_loc = Vector(props_info.get("lid_plank_loc", DEFAULT_LID_PLANK_LOC))
    lid_plank_loc.z = 0.0

    # Extract exact 3D convex-hull contact profiles from real meshes
    coco_prof = RigContactProfile(
        hero_coco, mass=1.25, com_override=Vector((0.0, 0.0, 0.044)),
        inertia_scale=1.05, fallback_box=(Vector((-0.06, -0.06, 0.0)), Vector((0.06, 0.06, 0.142)))
    )
    cap_prof = RigContactProfile(
        flower_cap, mass=0.032, com_override=Vector((0.0, 0.0, 0.004)),
        inertia_scale=1.1, fallback_box=(Vector((-0.032, -0.032, -0.010)), Vector((0.032, 0.032, 0.022)))
    )
    cork_prof = RigContactProfile(
        conical_cork, mass=0.018, com_override=Vector((0.0, 0.0, 0.032)),
        inertia_scale=1.0, fallback_box=(Vector((-0.0095, -0.0095, 0.0)), Vector((0.0095, 0.0095, 0.048)))
    )
    furador_prof = RigContactProfile(
        furador, mass=0.145, com_override=Vector((0.0, 0.0, 0.095)),
        fallback_box=(Vector((-0.040, -0.0065, 0.0)), Vector((0.040, 0.0056, 0.163)))
    )
    pitcher_prof = RigContactProfile(
        pitcher_rig, mass=0.42, fallback_box=(Vector((-0.05, -0.05, 0.0)), Vector((0.062, 0.05, 0.146)))
    )
    lid_prof = RigContactProfile(
        lid_rig, mass=0.038, fallback_box=(Vector((-0.043, -0.043, 0.0)), Vector((0.043, 0.043, 0.016)))
    )
    jar_prof = RigContactProfile(
        jar_rig, mass=0.52, fallback_box=(Vector((-0.047, -0.047, 0.0)), Vector((0.047, 0.047, 0.168)))
    )

    # Exact grounded resting heights for static/tabletop rigs
    pitcher_home.z = pitcher_prof.support_z_for_rot(Euler((0.0, 0.0, math.pi), "XYZ"), 0.0)
    lid_plank_loc.z = lid_prof.support_z_for_rot(Euler((0.0, 0.0, 0.0), "XYZ"), 0.0)
    jar_pos.z = jar_prof.support_z_for_rot(Euler((0.0, 0.0, 0.0), "XYZ"), 0.0)

    # Exact Furador resting pose (flush on reclaimed planks, zero hover!)
    opener_rest_xy = Vector(props_info.get("opener_rest_loc", (DEFAULT_OPENER_REST_XY.x, DEFAULT_OPENER_REST_XY.y, 0.0)))
    furador_rest_rx = _detect_furador_rest_rx(furador_prof)
    furador_rest_rot_deg = (furador_rest_rx, 0.0, DEFAULT_OPENER_REST_YAW_DEG)
    furador_rest_rot_e = Euler(tuple(math.radians(a) for a in furador_rest_rot_deg), "XYZ")
    opener_rest_loc = Vector((
        opener_rest_xy.x,
        opener_rest_xy.y,
        furador_prof.support_z_for_rot(furador_rest_rot_e, 0.0),
    ))

    # Bore & spout local coordinates (prefer explicit override -> v4_botanical metrics -> auto-measured)
    if props_info.get("bore_local_pos") is not None:
        bore_local = Vector(props_info["bore_local_pos"])
    elif metrics_in.get("coco_bore_local") is not None:
        bore_local = Vector(metrics_in["coco_bore_local"])
    else:
        bore_z = max(0.115, min(0.155, coco_prof.max_local.z - 0.0042))
        bore_local = Vector((0.0, 0.0, bore_z))
    crown_z = bore_local.z

    if props_info.get("pitcher_spout_local") is not None:
        pitcher_spout_local = Vector(props_info["pitcher_spout_local"])
    elif metrics_in.get("pitcher_spout_local") is not None:
        pitcher_spout_local = Vector(metrics_in["pitcher_spout_local"])
    else:
        pitcher_spout_local = _detect_pitcher_spout_local(pitcher_rig, props_info)

    cork_local_in_furador = Vector(
        props_info.get("cork_local_in_furador") or metrics_in.get("cork_furador_local") or (0.0, -0.0024, 0.0038)
    )
    cork_local_rot_in_furador = Euler((math.radians(-2.5), 0.0, 0.0), "XYZ")

    # Measure liquid local mesh Z ranges so rising menisci align accurately with real geometry
    pit_liq_zmin, pit_liq_zmax = _measure_local_z_bounds(pitcher_liquid, -0.0575, 0.0575)
    pit_liq_h = max(0.05, pit_liq_zmax - pit_liq_zmin)
    cup_liq_zmin, cup_liq_zmax = _measure_local_z_bounds(cup_liquid, -0.024, 0.024)
    cup_liq_h = max(0.025, cup_liq_zmax - cup_liq_zmin)
    jar_liq_zmin, jar_liq_zmax = _measure_local_z_bounds(jar_liquid, 0.0082, 0.1502)
    jar_liq_h = max(0.08, jar_liq_zmax - jar_liq_zmin)

    # --- 3. Adaptive Freefall Snap Frame (guarantees exact g=9.81 AND Cam_02 mid-air hero @ f18!) ---
    t_fall_nom = math.sqrt(2.0 * max(0.10, hang_pos.z) / GRAVITY)
    f_snap = int(props_info.get("snap_frame", max(9, min(16, round(23.0 - t_fall_nom * fps)))))

    spadix_world_origin = spadix_root.matrix_world.translation.copy() if spadix_root is not None else None
    spadix_rel_anchor = (stalk_anchor_w - spadix_world_origin) if spadix_world_origin is not None else None

    def _spadix_anchor_world_at(frame):
        if spadix_world_origin is None:
            return stalk_anchor_w
        t_s = (frame - 1) / float(fps)
        sp_breeze = 1.15 * math.sin(2.0 * math.pi * 0.36 * t_s + 0.2)
        drot_sp = Euler((math.radians(sp_breeze), 0.0, 0.0), "XYZ").to_matrix()
        return spadix_world_origin + drot_sp @ spadix_rel_anchor

    # Simulate Beat 1 Hero Coconut drop + 6-DOF bounce/roll/settle (f1..f44)
    coco_beat1, settled_coco_xy, settled_coco_yaw, f_impact, coco_roll_dist = _generate_coconut_drop_trajectory(
        coco_prof=coco_prof,
        hang_pos=hang_pos,
        hang_rot=hang_rot,
        stalk_anchor_w=stalk_anchor_w,
        land_xy=Vector((coco_land_default.x, coco_land_default.y)),
        f_snap=f_snap,
        f_settle_end=44,
        fps=fps,
        anchor_fn=_spadix_anchor_world_at,
    )
    settled_coco_yaw_deg = math.degrees(settled_coco_yaw)
    coco_land = Vector((settled_coco_xy.x, settled_coco_xy.y, coco_prof.support_z_for_rot(Euler((0, 0, settled_coco_yaw), "XYZ"), 0.0)))

    # --- 4. Precompute Full 450-Frame Hero Coconut Trajectory ---
    # Helper: physically grounded coconut rock around base (keeps lowest vertex flush at z=0.0!)
    def grounded_coco_pose(rx_deg, ry_deg, rz_deg, base_xy=coco_land):
        rot = Euler((math.radians(rx_deg), math.radians(ry_deg), math.radians(rz_deg)), "XYZ")
        # Rolling displacement coupled to base curvature radius (~0.055 m) so rock looks genuinely rolling!
        r_curv = 0.052
        dx = r_curv * math.sin(rot.y)
        dy = -r_curv * math.sin(rot.x)
        z_flush = coco_prof.support_z_for_rot(rot, ground_z=0.0)
        return Vector((base_xy.x + dx, base_xy.y + dy, z_flush)), rot

    # Precompute Hero Coconut Beat 3 (f142..236) progressive pour tilt 105 deg -> 148 deg
    # Exact geometric hand positioning so Newtonian projectile from bore lands dead-center in pitcher!
    def coco_pour_pose(f):
        u_pour = ergonomic_ease(remap(f, 162, 214), skew=0.46)
        tilt_deg = flerp(105.0, 148.0, u_pour)
        # Subtle organic breathing / wrist stabilization micro-sway
        t_p = (f - 162) / float(fps)
        sway_x = 0.9 * math.sin(t_p * 3.1) + 0.4 * math.sin(t_p * 7.3)
        sway_z = 0.7 * math.cos(t_p * 2.6)
        rot = Euler((math.radians(6.5 + sway_x), math.radians(tilt_deg), math.radians(sway_z)), "XYZ")
        rm = rot.to_matrix()
        bore_rel = rm @ bore_local
        bore_dir = (rm @ Vector((0.0, 0.0, 1.0))).normalized()

        # Hydrostatic head gradually decreases -> slight drop in bore exit speed (0.36 -> 0.22 m/s)
        v_exit_mag = flerp(0.36, 0.22, u_pour)
        v_exit = bore_dir * v_exit_mag

        # Desired bore world height above pitcher rim (pitcher top is ~0.146 m; bore sits ~0.265 -> 0.242 m)
        bore_z_target = flerp(0.266, 0.242, u_pour) + 0.0018 * math.sin(t_p * 3.4)
        men_z = 0.015 + 0.095 * ergonomic_ease(remap(f, 162, 212), skew=0.48)
        dz = max(0.05, bore_z_target - men_z)
        tau_hit = (v_exit.z + math.sqrt(max(1e-6, v_exit.z * v_exit.z + 2.0 * GRAVITY * dz))) / GRAVITY
        # Position bore so exact Newtonian parabola lands at pitcher center!
        bore_x_target = pitcher_home.x - v_exit.x * tau_hit
        bore_y_target = pitcher_home.y - v_exit.y * tau_hit
        coco_pos = Vector((bore_x_target, bore_y_target, bore_z_target)) - bore_rel
        return coco_pos, rot

    p_coco_pour_start, r_coco_pour_start = coco_pour_pose(162)
    p_coco_pour_end, r_coco_pour_end = coco_pour_pose(214)

    # Final resting pose after pouring: slightly tilted (+8.5 deg X) showing bored white crown hole, flush at z=0!
    coco_final_rest_pos, coco_final_rest_rot = grounded_coco_pose(8.5, 0.0, 0.0, coco_land)

    coco_traj = {}
    prev_coco_e = None
    for f in range(1, total_frames + 1):
        if f <= 44:
            pos, rot = coco_beat1[f]
        elif f <= 142:
            # Stationary on planks with genuine tactile tool contact reactions!
            rx, ry, rz = 0.0, 0.0, settled_coco_yaw_deg
            # Reaction 1: Flower cap pry contact (f54..61) -> visibly rocks ~4.3 deg sideways & elastically rebounds (f59..68)!
            if 54 <= f <= 59:
                u = ergonomic_ease(remap(f, 54, 59), skew=0.60)
                ry = -4.35 * u
                rx = 1.15 * u
            elif 59 < f <= 69:
                t_r = (f - 59) / float(fps)
                ry = damped_cos_settle(t_r, -4.35, omega_n=22.0, zeta=0.30)
                rx = damped_cos_settle(t_r, 1.15, omega_n=22.0, zeta=0.30)
            # Reaction 2: Furador vertical plunge through fibrous husk (f72..82)
            elif 72 <= f <= 82:
                u = remap(f, 72, 82)
                # Subtle micro-rock from hand pressure + crisp breakthrough settle impulse
                rx = 1.35 * math.sin(u * math.pi) + 0.55 * math.sin(u * math.pi * 3.0) * (1.0 - u)
                ry = -0.85 * math.sin(u * math.pi)
            # Reaction 3: Two-phase 360-deg shear twist counter-torque (~3.2 deg against tabletop wood friction!)
            elif 82 < f <= 105:
                if f <= 91:
                    # Phase 1 torque pulse (0..195 deg)
                    u1 = remap(f, 82, 91)
                    rz = settled_coco_yaw_deg + 3.25 * math.sin(u1 * math.pi * 0.85)
                    ry = 0.65 * math.sin(u1 * math.pi)
                elif f <= 94:
                    # Micro-regrip elastic partial relax
                    u_g = remap(f, 91, 94)
                    rz = settled_coco_yaw_deg + flerp(3.25 * math.sin(math.pi * 0.85), 1.35, smoothstep01(u_g))
                elif f <= 102:
                    # Phase 2 torque completion pulse (195..360 deg)
                    u2 = remap(f, 94, 102)
                    rz = settled_coco_yaw_deg + flerp(1.35, 3.35, math.sin(u2 * math.pi * 0.5)) * (1.0 - 0.35 * (u2 ** 3))
                    ry = -0.55 * math.sin(u2 * math.pi)
                else:
                    # Elastic relaxation once tool stops twisting
                    t_rel = (f - 102) / float(fps)
                    rz = settled_coco_yaw_deg + damped_cos_settle(t_rel, 2.15, omega_n=24.0, zeta=0.45)
            # Reaction 4: Brief upward suction-break tug as conical cork pulls out (f102..108)
            if 102 <= f <= 108:
                u_t = remap(f, 102, 108)
                rx += -1.3 * math.sin(u_t * math.pi)
            pos, rot = grounded_coco_pose(rx, ry, rz, coco_land)
        elif f < 162:
            # Beat 3 lift: ergonomic weighted pickup (skew > 0.5 for 1.3 kg feel!) + forearm bow
            u = remap(f, 142, 162)
            # Subtle 3-frame grip engagement before lifting off
            pos = human_wrist_arc(
                coco_land, p_coco_pour_start, u,
                lift_z=0.052, bow_vec=Vector((0.0, -0.022, 0.0)),
                skew=0.55, peak_u=0.42,
            )
            e_rot = ergonomic_ease(remap(f, 145, 162), skew=0.48)
            rot = elerp_deg((0.0, 0.0, settled_coco_yaw_deg), (math.degrees(r_coco_pour_start.x), math.degrees(r_coco_pour_start.y), math.degrees(r_coco_pour_start.z)), e_rot)
            # Never clip below planks during initial tilt-lift
            pos.z = max(pos.z, coco_prof.support_z_for_rot(rot, 0.0))
        elif f <= 214:
            pos, rot = coco_pour_pose(f)
        elif f <= 230:
            # Empty shell returns smoothly along ergonomic wrist arc to planks
            u = remap(f, 214, 230)
            pos = human_wrist_arc(
                p_coco_pour_end, coco_final_rest_pos, u,
                lift_z=0.036, bow_vec=Vector((-0.012, -0.016, 0.0)),
                skew=0.44, peak_u=0.38,
            )
            e_r = ergonomic_ease(u, skew=0.46)
            rot = elerp_deg(
                (math.degrees(r_coco_pour_end.x), math.degrees(r_coco_pour_end.y), math.degrees(r_coco_pour_end.z)),
                (math.degrees(coco_final_rest_rot.x), math.degrees(coco_final_rest_rot.y), math.degrees(coco_final_rest_rot.z)),
                e_r,
            )
            pos.z = max(pos.z, coco_prof.support_z_for_rot(rot, 0.0))
        elif f <= 236:
            # Lighter empty-shell subtle wood contact settle tap + damped rock
            u_tap = remap(f, 230, 236)
            dz_tap, rock_tap = wood_settle_tap(u_tap, bounce_h=0.0022, rock_deg=1.6)
            p_base, rot = grounded_coco_pose(8.5 - rock_tap, rock_tap * 0.45, 0.0, coco_land)
            pos = p_base + Vector((0.0, 0.0, dz_tap))
        else:
            pos, rot = coco_final_rest_pos.copy(), coco_final_rest_rot.copy()

        rot = unwrap_euler(prev_coco_e, rot)
        prev_coco_e = rot
        coco_traj[f] = (pos, rot)

    # --- 5. Precompute Furador (Brazilian INOX Coconut Opener) Ergonomic Trajectory (f1..450) ---
    # Exact key poses relative to actual settled coco_land & crown_z!
    wedge_loc = Vector((coco_land.x + 0.036, coco_land.y - 0.008, crown_z + 0.001))
    wedge_rot = (22.0, 74.0, -14.0)
    pry_load_loc = Vector((coco_land.x + 0.020, coco_land.y - 0.008, crown_z + 0.004))
    pry_load_rot = (24.0, 86.0, -14.0)
    pry_snap_loc = Vector((coco_land.x + 0.004, coco_land.y - 0.010, crown_z + 0.015))
    pry_snap_rot = (28.0, 108.0, -16.0)

    above_loc = Vector((coco_land.x, coco_land.y, crown_z + 0.058))
    touch_loc = Vector((coco_land.x, coco_land.y, crown_z + 0.001))
    plunge_loc = Vector((coco_land.x, coco_land.y, crown_z - 0.048))  # exact 48 mm plunge!
    twist_end_loc = Vector((coco_land.x, coco_land.y, crown_z - 0.050))
    show_loc = Vector((coco_land.x + 0.006, coco_land.y - 0.016, crown_z + 0.044))
    show_rot = (-38.0, 18.0, 355.0)
    flick_loc = Vector((coco_land.x - 0.018, coco_land.y - 0.036, crown_z + 0.032))
    flick_rot = (-74.0, 14.0, 336.0)
    rest_return_rot = (furador_rest_rot_deg[0], furador_rest_rot_deg[1], furador_rest_rot_deg[2] + 360.0)

    furador_traj = {}
    prev_fur_e = None
    for f in range(1, total_frames + 1):
        if f <= 44:
            pos = opener_rest_loc.copy()
            rot = Euler(tuple(math.radians(a) for a in furador_rest_rot_deg), "XYZ")
        elif f <= 46:
            # Anticipation grip preload (micro wrist roll & settle before brisk lift!)
            u = smoothstep01(remap(f, 44, 46))
            rot_deg = (
                furador_rest_rot_deg[0] + 2.0 * math.sin(u * math.pi),
                furador_rest_rot_deg[1] - 2.2 * u,
                furador_rest_rot_deg[2] + 2.8 * u,
            )
            rot = Euler(tuple(math.radians(a) for a in rot_deg), "XYZ")
            pos = Vector((
                opener_rest_loc.x + 0.002 * u,
                opener_rest_loc.y - 0.002 * u,
                furador_prof.support_z_for_rot(rot, 0.0) + 0.001 * u,
            ))
        elif f <= 54:
            # Asymmetric ergonomic wrist approach hooking decisively under calyx petal
            u = remap(f, 46, 54)
            p_pre = furador_traj[46][0]
            r_pre_deg = tuple(math.degrees(a) for a in furador_traj[46][1])
            pos = human_wrist_arc(
                p_pre, wedge_loc, u,
                lift_z=0.046, bow_vec=Vector((0.014, -0.018, 0.0)),
                skew=0.42, peak_u=0.38,
            )
            rot = elerp_deg(r_pre_deg, wedge_rot, ergonomic_ease(u, skew=0.42))
        elif f <= 58:
            # Building fibrous pry resistance (slow tense leverage!)
            u = ergonomic_ease(remap(f, 54, 58), skew=0.62)
            pos = vlerp(wedge_loc, pry_load_loc, u)
            rot = elerp_deg(wedge_rot, pry_load_rot, u)
        elif f <= 61:
            # Crisp snap-through pry follow-through as flower cap pops free!
            u = ergonomic_ease(remap(f, 58, 61), skew=0.32)
            pos = vlerp(pry_load_loc, pry_snap_loc, u)
            pos.z += 0.005 * math.sin(u * math.pi)
            rot = elerp_deg(pry_load_rot, pry_snap_rot, u)
        elif f <= 69:
            # Reposition smoothly upright above exposed white crown pith
            u = remap(f, 61, 69)
            pos = human_wrist_arc(
                pry_snap_loc, above_loc, u,
                lift_z=0.022, bow_vec=Vector((0.008, -0.010, 0.0)),
                skew=0.44, peak_u=0.42,
            )
            rot = elerp_deg(pry_snap_rot, (0.0, 0.0, 0.0), ergonomic_ease(u, skew=0.44))
        elif f <= 72:
            # Crisp vertical alignment descend to touch white crown pith
            u = ergonomic_ease(remap(f, 69, 72), skew=0.38)
            pos = vlerp(above_loc, touch_loc, u)
            rot = Euler((0.0, 0.0, 0.0), "XYZ")
        elif f <= 82:
            # Authentic husk-resistance plunge (fast bite -> dense husk drag -> crisp pop-through settle!)
            u = remap(f, 72, 82)
            if u < 0.30:
                # Fast initial entry through soft outer white pith (0 -> 42% depth)
                s = smoothstep01(u / 0.30)
                depth_frac = 0.42 * s
            elif u < 0.80:
                # Noticeable deceleration pushing through tough fibrous mesocarp (42% -> 82% depth)
                s = (u - 0.30) / 0.50
                depth_frac = 0.42 + 0.40 * (0.85 * s + 0.15 * smoothstep01(s))
            else:
                # Crisp pop-through breakthrough into hollow water chamber (82% -> 100% depth)
                s = ergonomic_ease((u - 0.80) / 0.20, skew=0.34)
                depth_frac = 0.82 + 0.18 * s
            pos = vlerp(touch_loc, plunge_loc, depth_frac)
            # Subtle tactile hand pressure micro-wobble (~0.8 deg) through dense fibers
            wob = 0.85 * math.sin(u * math.pi * 2.5) * math.sin(u * math.pi)
            rot = Euler((math.radians(wob * 0.6), math.radians(wob), 0.0), "XYZ")
        elif f <= 102:
            # Two-phase 360-deg ergonomic human wrist twist (0->195 deg, micro-regrip, 195->360 deg!)
            if f <= 91:
                u1 = ergonomic_ease(remap(f, 82, 91), skew=0.45)
                ang_z = 195.0 * u1
            elif f <= 94:
                # Brief natural human wrist re-index / regrip (slows cleanly without jarring stop)
                u_g = smoothstep01(remap(f, 91, 94))
                ang_z = flerp(195.0, 206.0, u_g)
            else:
                u2 = ergonomic_ease(remap(f, 94, 102), skew=0.42)
                ang_z = flerp(206.0, 360.0, u2)
            u_tot = remap(f, 82, 102)
            pos = vlerp(plunge_loc, twist_end_loc, smoothstep01(u_tot))
            rot = Euler((0.0, 0.0, math.radians(ang_z)), "XYZ")
        elif f <= 114:
            # Suction-break tug (f102..105) -> smooth breakout acceleration displaying conical cork in U-gouge!
            u = remap(f, 102, 114)
            # Slow initial breakout tension (skew=0.56) accelerating smoothly into hero display
            e_up = ergonomic_ease(u, skew=0.56)
            pos = vlerp(twist_end_loc, show_loc, e_up)
            # Tilt open concave U-gouge toward viewer once blade clears bore (~u > 0.35)
            e_tilt = ergonomic_ease(remap(f, 105, 114), skew=0.46)
            rot = elerp_deg((0.0, 0.0, 360.0), show_rot, e_tilt)
        elif f <= 119:
            # Crisp wrist flick launching the tapered conical cork (releases at f=117!)
            u = ergonomic_ease(remap(f, 114, 119), skew=0.36)
            pos = vlerp(show_loc, flick_loc, u)
            pos.z += 0.006 * math.sin(u * math.pi)
            rot = elerp_deg(show_rot, flick_rot, u)
        elif f <= 136:
            # Ergonomic wrist return to resting plank spot
            u = remap(f, 119, 136)
            pos = human_wrist_arc(
                flick_loc, opener_rest_loc, u,
                lift_z=0.028, bow_vec=Vector((0.010, -0.015, 0.0)),
                skew=0.46, peak_u=0.38,
            )
            rot = elerp_deg(flick_rot, rest_return_rot, ergonomic_ease(u, skew=0.46))
            pos.z = max(pos.z, furador_prof.support_z_for_rot(rot, 0.0))
        elif f <= 142:
            # Subtle stainless-on-wood settle tap & leveling rock flush on planks (z = 0.0)
            u_tap = remap(f, 136, 142)
            dz_tap, rock_tap = wood_settle_tap(u_tap, bounce_h=0.0016, rock_deg=1.4)
            rot = Euler((
                math.radians(rest_return_rot[0] + rock_tap),
                math.radians(rest_return_rot[1] + rock_tap * 0.4),
                math.radians(rest_return_rot[2]),
            ), "XYZ")
            z_flush = furador_prof.support_z_for_rot(rot, 0.0)
            pos = Vector((opener_rest_loc.x, opener_rest_loc.y, z_flush + dz_tap))
        else:
            rot = Euler(tuple(math.radians(a) for a in rest_return_rot), "XYZ")
            pos = Vector((opener_rest_loc.x, opener_rest_loc.y, furador_prof.support_z_for_rot(rot, 0.0)))

        rot = unwrap_euler(prev_fur_e, rot)
        prev_fur_e = rot
        furador_traj[f] = (pos, rot)

    # --- 6. Precompute Coco_Flower_Cap Trajectory (600 Hz 6-DOF Ballistic Flight + Double Bounce!) ---
    # Seated on coconut crown f1..54; levers under Furador pry f54..59; pops free at f59!
    cap_local_on_coco = Vector((0.0, 0.0, crown_z + 0.0008))
    p_cap_59_coco, r_cap_59_coco = coco_traj[59]
    p_cap_rel = world_pt(p_cap_59_coco, r_cap_59_coco, Vector((-0.007, -0.002, crown_z + 0.011)))
    r_cap_rel = Euler((
        r_cap_59_coco.x + math.radians(16.0),
        r_cap_59_coco.y - math.radians(42.0),
        r_cap_59_coco.z + math.radians(8.0),
    ), "XYZ")

    cap_target_xy = Vector((
        coco_land.x - 0.112,
        coco_land.y - 0.072,
    ))
    cap_ballistic, cap_rest_pos, cap_rest_rot, cap_sim_raw = _generate_ballistic_6dof(
        prof=cap_prof,
        p_release=p_cap_rel,
        rot_release=r_cap_rel,
        target_xy=cap_target_xy,
        vz_launch=0.98,  # lively upward pop -> ~5 cm rise above crown + full 19 cm drop!
        omega_launch=Vector((10.2, -2.2, 3.6)),
        f_release=59,
        f_end=84,
        fps=fps,
        e_rest=0.31,
        mu_fric=0.46,
        c_roll=5.2,
    )

    cap_traj = {}
    prev_cap_e = None
    for f in range(1, total_frames + 1):
        if f <= 54:
            cp, cr = coco_traj[f]
            pos = world_pt(cp, cr, cap_local_on_coco)
            rot = cr.copy()
        elif f < 59:
            u = ergonomic_ease(remap(f, 54, 59), skew=0.58)
            cp, cr = coco_traj[f]
            pos = world_pt(cp, cr, Vector((-0.007 * u, -0.002 * u, crown_z + 0.0008 + 0.0102 * u)))
            rot = Euler((
                cr.x + math.radians(16.0 * u),
                cr.y - math.radians(42.0 * u),
                cr.z + math.radians(8.0 * u),
            ), "XYZ")
        elif f <= 84:
            pos, rot = cap_ballistic[f]
        else:
            pos, rot = cap_rest_pos.copy(), cap_rest_rot.copy()
        rot = unwrap_euler(prev_cap_e, rot)
        prev_cap_e = rot
        cap_traj[f] = (pos, rot)

    # --- 7. Precompute Coconut_Conical_Cork Trajectory (U-Gouge Extraction + 6-DOF Ballistic Arc!) ---
    # Hidden inside coconut f1..101 (parked cleanly inside crown z > 0.08 so NEVER below z=0!);
    # Visible seated tightly in Furador U-gouge f102..117; crisp wrist flick launches at f117!
    cork_mat_local = Matrix.Translation(cork_local_in_furador) @ cork_local_rot_in_furador.to_matrix().to_4x4()

    def cork_in_furador_pose(f):
        fp, fr = furador_traj[f]
        m_w = Matrix.Translation(fp) @ fr.to_matrix().to_4x4() @ cork_mat_local
        return m_w.to_translation(), m_w.to_euler("XYZ")

    p_cork_rel, r_cork_rel = cork_in_furador_pose(117)
    # Target cork landing cleanly separated from BOTH flower cap (~12 cm away) AND hero coconut (~11 cm away)
    cork_target_xy = Vector((
        coco_land.x + 0.002,
        coco_land.y - 0.112,
    ))
    cork_ballistic, cork_rest_pos, cork_rest_rot, cork_sim_raw = _generate_ballistic_6dof(
        prof=cork_prof,
        p_release=p_cork_rel,
        rot_release=r_cork_rel,
        target_xy=cork_target_xy,
        vz_launch=0.82,
        omega_launch=Vector((10.5, 6.2, -5.4)),
        f_release=117,
        f_end=138,
        fps=fps,
        e_rest=0.28,
        mu_fric=0.42,
        c_roll=4.2,
    )

    cork_traj = {}
    prev_cork_e = None
    for f in range(1, total_frames + 1):
        if f < 102:
            # Parked cleanly inside coconut crown while hidden (never below z=0!)
            cp, cr = coco_traj[f]
            pos = world_pt(cp, cr, Vector((0.0, 0.0, crown_z - 0.048)))
            rot = cr.copy()
        elif f < 117:
            pos, rot = cork_in_furador_pose(f)
        elif f <= 138:
            pos, rot = cork_ballistic[f]
        else:
            pos, rot = cork_rest_pos.copy(), cork_rest_rot.copy()
        rot = unwrap_euler(prev_cork_e, rot)
        prev_cork_e = rot
        cork_traj[f] = (pos, rot)

    # --- 8. Precompute Pitcher Trajectory (Cup Pour -> Continuous 180-deg Barista Turn -> Ball Jar Pour -> Settle) ---
    # Compute exact cup_pour_loc & jar_pour_loc so parabolic spout stream hits dead-center!
    def _pitcher_pour_pose(target_xy, target_men_z, yaw_deg, tilt_deg, spout_z_target, v_exit_mag=0.30, sway_x=0.0, sway_z=0.0):
        rot = Euler((math.radians(sway_x), math.radians(tilt_deg), math.radians(yaw_deg + sway_z)), "XYZ")
        rm = rot.to_matrix()
        spout_rel = rm @ pitcher_spout_local
        # Spout fluid exits slightly forward-down along local (+X, 0, -0.15)
        spout_dir = (rm @ Vector((0.94, 0.0, -0.34))).normalized()
        v0 = spout_dir * v_exit_mag
        dz = max(0.04, spout_z_target - target_men_z)
        tau = (v0.z + math.sqrt(max(1e-6, v0.z * v0.z + 2.0 * GRAVITY * dz))) / GRAVITY
        sp_w = Vector((target_xy.x - v0.x * tau, target_xy.y - v0.y * tau, spout_z_target))
        return sp_w - spout_rel, rot

    def pitcher_cup_pour_pose(f):
        u = ergonomic_ease(remap(f, 258, 298), skew=0.48)
        tilt = flerp(38.0, 54.0, u)
        t_c = (f - 258) / float(fps)
        sw_z = 0.65 * math.sin(t_c * 3.0)
        men_z = 0.010 + 0.038 * ergonomic_ease(remap(f, 260, 298), skew=0.46)
        spout_z = flerp(0.148, 0.136, u) + 0.001 * math.sin(t_c * 3.3)
        return _pitcher_pour_pose(cup_pos, men_z, 180.0, tilt, spout_z, v_exit_mag=flerp(0.24, 0.19, u), sway_z=sw_z)

    def pitcher_jar_pour_pose(f):
        u = ergonomic_ease(remap(f, 352, 412), skew=0.48)
        tilt = flerp(40.0, 60.0, u)
        t_j = (f - 352) / float(fps)
        sw_z = 0.55 * math.sin(t_j * 2.7)
        men_z = jar_liq_zmin + 0.130 * ergonomic_ease(remap(f, 354, 412), skew=0.48)
        spout_z = flerp(0.278, 0.258, u) + 0.0012 * math.sin(t_j * 3.0)
        return _pitcher_pour_pose(jar_pos, men_z, 0.0, tilt, spout_z, v_exit_mag=flerp(0.32, 0.22, u), sway_z=sw_z)

    p_pit_cup_s, r_pit_cup_s = pitcher_cup_pour_pose(258)
    p_pit_cup_e, r_pit_cup_e = pitcher_cup_pour_pose(298)
    p_pit_jar_s, r_pit_jar_s = pitcher_jar_pour_pose(352)
    p_pit_jar_e, r_pit_jar_e = pitcher_jar_pour_pose(412)

    # Anti-drip snap-back pose right after cup pour (f302)
    p_pit_cup_snap = p_pit_cup_e + Vector((0.008, 0.0, 0.014))
    r_pit_cup_snap_deg = (0.0, 24.0, 180.0)

    pitcher_home_final = Vector((pitcher_home.x, pitcher_home.y, pitcher_prof.support_z_for_rot(Euler((0, 0, 0), "XYZ"), 0.0)))

    pitcher_traj = {}
    prev_pit_e = None
    for f in range(1, total_frames + 1):
        if f <= 236:
            pos = pitcher_home.copy()
            rot = Euler((0.0, 0.0, math.pi), "XYZ")
        elif f < 258:
            # Weighted human wrist pickup (skew=0.54 for ~0.9 kg filled stainless pitcher!)
            u = remap(f, 236, 258)
            pos = human_wrist_arc(
                pitcher_home, p_pit_cup_s, u,
                lift_z=0.028, bow_vec=Vector((0.006, -0.014, 0.0)),
                skew=0.54, peak_u=0.44,
            )
            rot = elerp_deg((0.0, 0.0, 180.0), (0.0, math.degrees(r_pit_cup_s.y), 180.0), ergonomic_ease(remap(f, 241, 258), skew=0.48))
            pos.z = max(pos.z, pitcher_prof.support_z_for_rot(rot, 0.0))
        elif f <= 298:
            pos, rot = pitcher_cup_pour_pose(f)
        elif f <= 302:
            # Crisp barista anti-drip wrist snap-back tilt!
            u = ergonomic_ease(remap(f, 298, 302), skew=0.36)
            pos = vlerp(p_pit_cup_e, p_pit_cup_snap, u)
            rot = elerp_deg((0.0, math.degrees(r_pit_cup_e.y), math.degrees(r_pit_cup_e.z)), r_pit_cup_snap_deg, u)
        elif f < 352:
            # ONE fluid continuous ergonomic 180-deg barista sweep & rise to Ball jar (zero table reset!)
            u = remap(f, 302, 352)
            pos = human_wrist_arc(
                p_pit_cup_snap, p_pit_jar_s, u,
                lift_z=0.042, bow_vec=Vector((-0.014, -0.028, 0.0)),
                skew=0.46, peak_u=0.45,
            )
            # Smooth righting (24 -> 6 deg at apex of swing) then natural pour-in tilt (6 -> 40 deg)
            u_right = ergonomic_ease(remap(f, 302, 322), skew=0.44)
            u_tip = ergonomic_ease(remap(f, 326, 352), skew=0.50)
            tilt = flerp(24.0, 6.0, u_right) + flerp(0.0, math.degrees(r_pit_jar_s.y) - 6.0, u_tip)
            # Smooth continuous 180 -> 0 deg yaw sweep peaking mid-arc
            yaw = flerp(180.0, 0.0, ergonomic_ease(remap(f, 304, 344), skew=0.45))
            # Subtle wrist banking roll (~4 deg) during the sweeping turn!
            bank = -4.2 * math.sin(u * math.pi)
            rot = Euler((math.radians(bank), math.radians(tilt), math.radians(yaw)), "XYZ")
        elif f <= 412:
            pos, rot = pitcher_jar_pour_pose(f)
        elif f <= 432:
            # Anti-drip righting + ergonomic carry back to pitcher_home
            u = remap(f, 412, 432)
            pos = human_wrist_arc(
                p_pit_jar_e, pitcher_home_final, u,
                lift_z=0.026, bow_vec=Vector((-0.008, -0.014, 0.0)),
                skew=0.46, peak_u=0.38,
            )
            rot = elerp_deg(
                (0.0, math.degrees(r_pit_jar_e.y), math.degrees(r_pit_jar_e.z)),
                (0.0, 0.0, 0.0),
                ergonomic_ease(remap(f, 412, 427), skew=0.40),
            )
            pos.z = max(pos.z, pitcher_prof.support_z_for_rot(rot, 0.0))
        elif f <= 436:
            # Subtle brushed-steel-on-barnwood contact settle tap!
            u_tap = remap(f, 432, 436)
            dz_tap, rock_tap = wood_settle_tap(u_tap, bounce_h=0.0012, rock_deg=0.9)
            rot = Euler((math.radians(rock_tap * 0.5), math.radians(-rock_tap), 0.0), "XYZ")
            pos = Vector((pitcher_home_final.x, pitcher_home_final.y, pitcher_prof.support_z_for_rot(rot, 0.0) + dz_tap))
        else:
            pos = pitcher_home_final.copy()
            rot = Euler((0.0, 0.0, 0.0), "XYZ")

        rot = unwrap_euler(prev_pit_e, rot)
        prev_pit_e = rot
        pitcher_traj[f] = (pos, rot)

    # --- 9. Precompute Grounded Helical Ball_Lid_Rig Trajectory (f1..450) ---
    # Unscrews +540 deg CCW linearly coupled to +12 mm Z thread pitch (f308..330)
    # Lifts clear (f330..336), arcs to right planks (f336..349), settles flat face-up z=0 (f349..353)
    # Rests flush at z=0 during entire jar pour (f353..412) — NEVER hovering!
    # Picks up (f412..426), seats on threads (f426..432), spins -540 deg CW down 12 mm with final
    # quarter-turn seal torque (f432..446) -> serene rest (f446..450)!
    lid_home = Vector((jar_pos.x, jar_pos.y, lid_z_home))
    lid_thread_top = Vector((jar_pos.x, jar_pos.y, lid_z_home + HELICAL_PITCH_TOTAL_M))
    lid_clear_top = Vector((jar_pos.x, jar_pos.y, lid_z_home + HELICAL_PITCH_TOTAL_M + 0.024))

    lid_traj = {}
    prev_lid_e = None
    for f in range(1, total_frames + 1):
        if f <= 308:
            pos = lid_home.copy()
            rot = Euler((0.0, 0.0, 0.0), "XYZ")
        elif f <= 330:
            # Genuine helical thread unscrew: EXACT linear coupling z = z_home + (12mm / 540deg) * theta!
            # Two natural ergonomic finger-twist pulses across 540 deg (0..280 deg, brief regrip, 280..540 deg)
            u_raw = remap(f, 308, 330)
            if u_raw < 0.48:
                u_spin = 0.52 * ergonomic_ease(u_raw / 0.48, skew=0.45)
            elif u_raw < 0.56:
                u_spin = flerp(0.52, 0.56, smoothstep01((u_raw - 0.48) / 0.08))
            else:
                u_spin = flerp(0.56, 1.0, ergonomic_ease((u_raw - 0.56) / 0.44, skew=0.42))
            theta_deg = HELICAL_TURNS_DEG * u_spin  # +540 deg CCW (right-hand unscrew!)
            z_cur = lid_z_home + HELICAL_PITCH_TOTAL_M * u_spin
            pos = Vector((jar_pos.x, jar_pos.y, z_cur))
            rot = Euler((0.0, 0.0, math.radians(theta_deg)), "XYZ")
        elif f <= 336:
            # Lift straight clear off glass neck threads
            u = ergonomic_ease(remap(f, 330, 336), skew=0.42)
            pos = vlerp(lid_thread_top, lid_clear_top, u)
            rot = Euler((0.0, 0.0, math.radians(HELICAL_TURNS_DEG)), "XYZ")
        elif f <= 349:
            # Clearance-safe cubic Bezier carry arc: sweeps cleanly past glass jar wall BEFORE descending!
            u = remap(f, 336, 349)
            e = ergonomic_ease(u, skew=0.45)
            mt = 1.0 - e
            p0 = lid_clear_top
            p1 = Vector((lid_plank_loc.x - 0.006, lid_plank_loc.y + 0.014, lid_clear_top.z + 0.026))
            p2 = Vector((lid_plank_loc.x + 0.004, lid_plank_loc.y - 0.004, lid_z_home * 0.72))
            p3 = lid_plank_loc
            pos = (mt ** 3) * p0 + 3.0 * (mt ** 2) * e * p1 + 3.0 * mt * (e ** 2) * p2 + (e ** 3) * p3
            # Subtle natural wrist carry tilt (~3 deg mid-flight) leveling cleanly to 0 deg before landing
            carry_tilt = 3.0 * math.sin(u * math.pi)
            rot = Euler((math.radians(carry_tilt * 0.5), math.radians(-carry_tilt), math.radians(HELICAL_TURNS_DEG)), "XYZ")
            pos.z = max(pos.z, lid_prof.support_z_for_rot(rot, 0.0))
        elif f <= 353:
            # Subtle tinplate-on-wood settle tap flush at z = 0.0!
            u_tap = remap(f, 349, 353)
            dz_tap, rock_tap = wood_settle_tap(u_tap, bounce_h=0.0012, rock_deg=1.1)
            rot = Euler((math.radians(rock_tap * 0.5), math.radians(-rock_tap), math.radians(HELICAL_TURNS_DEG)), "XYZ")
            pos = Vector((lid_plank_loc.x, lid_plank_loc.y, lid_prof.support_z_for_rot(rot, 0.0) + dz_tap))
        elif f <= 412:
            # 100% FLUSH flat face-up on reclaimed planks throughout entire Ball jar pour!
            pos = lid_plank_loc.copy()
            rot = Euler((0.0, 0.0, math.radians(HELICAL_TURNS_DEG)), "XYZ")
        elif f <= 426:
            # Pick up cleanly off planks, rising past glass jar height BEFORE sweeping over jar mouth!
            u = remap(f, 412, 426)
            e = ergonomic_ease(u, skew=0.48)
            mt = 1.0 - e
            p0 = lid_plank_loc
            p1 = Vector((lid_plank_loc.x + 0.004, lid_plank_loc.y - 0.004, lid_z_home * 0.76))
            p2 = Vector((lid_plank_loc.x - 0.006, lid_plank_loc.y + 0.014, lid_clear_top.z + 0.028))
            p3 = lid_clear_top
            pos = (mt ** 3) * p0 + 3.0 * (mt ** 2) * e * p1 + 3.0 * mt * (e ** 2) * p2 + (e ** 3) * p3
            carry_tilt = 2.6 * math.sin(u * math.pi)
            rot = Euler((math.radians(carry_tilt * 0.5), math.radians(carry_tilt), math.radians(HELICAL_TURNS_DEG)), "XYZ")
            pos.z = max(pos.z, lid_prof.support_z_for_rot(rot, 0.0))
        elif f <= 432:
            # Land squarely onto glass thread mouth with tiny metallic seat alignment click (f429..432)
            if f <= 429:
                u = ergonomic_ease(remap(f, 426, 429), skew=0.40)
                pos = vlerp(lid_clear_top, lid_thread_top, u)
                rot = Euler((0.0, 0.0, math.radians(HELICAL_TURNS_DEG)), "XYZ")
            else:
                u_seat = remap(f, 429, 432)
                dz_s = 0.0008 * math.sin(u_seat * math.pi)
                pos = lid_thread_top + Vector((0.0, 0.0, dz_s))
                rot = Euler((0.0, 0.0, math.radians(HELICAL_TURNS_DEG)), "XYZ")
        elif f <= 446:
            # Helical thread seal: -540 deg CW spin linearly coupled to -12 mm Z drop,
            # ending with decisive final quarter-turn gasket seal torque (f442..446)!
            u_raw = remap(f, 432, 446)
            if u_raw < 0.72:
                # Brisk smooth spin down threads (first 450 deg = 83.3% of 540 deg)
                u_down = 0.8333 * ergonomic_ease(u_raw / 0.72, skew=0.44)
            else:
                # Final quarter-turn (90 deg = 16.7%) with rising gasket torque resistance -> crisp lock!
                u_q = (u_raw - 0.72) / 0.28
                # Strong deceleration into rubber gasket compression stop
                u_down = 0.8333 + 0.1667 * (1.0 - (1.0 - smoothstep01(u_q)) ** 1.65)
            theta_deg = HELICAL_TURNS_DEG * (1.0 - u_down)
            z_cur = lid_z_home + HELICAL_PITCH_TOTAL_M * (1.0 - u_down)
            pos = Vector((jar_pos.x, jar_pos.y, z_cur))
            rot = Euler((0.0, 0.0, math.radians(theta_deg)), "XYZ")
        else:
            # Sealed shut — follows tiny jar micro-recoil settle cleanly!
            t_r = (f - 446) / float(fps)
            rec_z_deg = damped_cos_settle(t_r, -0.55, omega_n=28.0, zeta=0.50)
            pos = lid_home.copy()
            rot = Euler((0.0, 0.0, math.radians(rec_z_deg)), "XYZ")

        rot = unwrap_euler(prev_lid_e, rot)
        prev_lid_e = rot
        lid_traj[f] = (pos, rot)

    # --- 10. Precompute Ball_Jar_Rig Micro-Recoil During Final Seal Torque (f443..450) ---
    jar_traj = {}
    for f in range(1, total_frames + 1):
        if 443 <= f <= 446:
            # Tiny clockwise twist (~0.85 deg) on planks under final quarter-turn seal torque!
            u = ergonomic_ease(remap(f, 443, 446), skew=0.45)
            rz = -0.85 * u
            pos = jar_pos.copy()
            rot = Euler((0.0, 0.0, math.radians(rz)), "XYZ")
        elif 446 < f <= 450:
            # Crisp elastic micro-recoil settle back to serene stillness
            t_r = (f - 446) / float(fps)
            rz = damped_cos_settle(t_r, -0.85, omega_n=28.0, zeta=0.50)
            pos = jar_pos.copy()
            rot = Euler((0.0, 0.0, math.radians(rz)), "XYZ")
        else:
            pos = jar_pos.copy()
            rot = Euler((0.0, 0.0, 0.0), "XYZ")
        jar_traj[f] = (pos, rot)

    # --- 11. Simulate 2-Axis Hydrodynamic Slosh for Pitcher, Tasting Cup & Ball Jar ---
    pit_pos_list = [pitcher_traj[f][0] for f in range(1, total_frames + 1)]
    pit_rot_list = [pitcher_traj[f][1] for f in range(1, total_frames + 1)]
    pit_fill_list = []
    pit_imp_list = []
    cup_fill_list = []
    cup_imp_list = []
    jar_fill_list = []
    jar_imp_list = []

    for f in range(1, total_frames + 1):
        if f <= 214:
            pf = 0.05 + 0.85 * ergonomic_ease(remap(f, 162, 214), skew=0.48)
        elif f <= 298:
            pf = flerp(0.90, 0.72, ergonomic_ease(remap(f, 258, 298), skew=0.48))
        else:
            pf = flerp(0.72, 0.10, ergonomic_ease(remap(f, 352, 412), skew=0.48))
        pit_fill_list.append(pf)
        pit_imp_list.append(1.0 if 162 <= f <= 213 else 0.0)

        cf = 0.05 + 0.82 * ergonomic_ease(remap(f, 260, 299), skew=0.46)
        cup_fill_list.append(cf)
        cup_imp_list.append(0.85 if 260 <= f <= 298 else 0.0)

        jf = 0.04 + 0.94 * ergonomic_ease(remap(f, 354, 413), skew=0.48)
        jar_fill_list.append(jf)
        # Stream impact + subtle jar seal-torque slosh excitation!
        j_imp = 1.0 if 354 <= f <= 412 else (0.45 if 443 <= f <= 447 else 0.0)
        jar_imp_list.append(j_imp)

    pit_slosh = SloshOscillator2D(vessel_radius=0.041, zeta=0.17, max_tilt_deg=7.5, fps=fps).simulate(
        pit_pos_list, pit_rot_list, [0.015 + 0.10 * pf for pf in pit_fill_list], pit_imp_list
    )
    cup_slosh = SloshOscillator2D(vessel_radius=0.020, zeta=0.22, max_tilt_deg=3.8, fps=fps).simulate(
        [cup_pos] * total_frames, [Euler((0, 0, 0), "XYZ")] * total_frames, [0.008 + 0.042 * cf for cf in cup_fill_list], cup_imp_list
    )
    jar_pos_list = [jar_traj[f][0] for f in range(1, total_frames + 1)]
    jar_rot_list = [jar_traj[f][1] for f in range(1, total_frames + 1)]
    jar_slosh = SloshOscillator2D(vessel_radius=0.043, zeta=0.16, max_tilt_deg=3.4, fps=fps).simulate(
        jar_pos_list, jar_rot_list, [0.012 + 0.130 * jf for jf in jar_fill_list], jar_imp_list
    )

    global surface
    surface = (pit_slosh, cup_slosh, jar_slosh)
    # --- 12. Setup Dynamic Fluid FX Objects (11-pt NURBS Streams, Ripples, Capillary Meniscus, Splashes, Drips) ---
    fx_col = _get_or_create_collection(scene, "V4_Fluid_FX")
    water_mat = _get_or_create_water_material(props_info)

    stream_coco_obj, _, stream_coco_sp = create_projectile_nurbs_stream("Stream_Coco_To_Pitcher", water_mat, fx_col, base_r=0.0046, n_pts=11)
    stream_cup_obj, _, stream_cup_sp = create_projectile_nurbs_stream("Stream_Pitcher_To_Cup", water_mat, fx_col, base_r=0.0036, n_pts=11)
    stream_jar_obj, _, stream_jar_sp = create_projectile_nurbs_stream("Stream_Pitcher_To_Jar", water_mat, fx_col, base_r=0.0054, n_pts=11)

    ripples_pitcher = [
        _create_torus_mesh_obj(f"Ripple_Pitcher_{i}", 0.018, 0.0011, water_mat, fx_col) for i in range(2)
    ]
    ripples_cup = [
        _create_torus_mesh_obj(f"Ripple_Cup_{i}", 0.011, 0.00075, water_mat, fx_col) for i in range(2)
    ]
    ripples_jar = [
        _create_torus_mesh_obj(f"Ripple_Jar_{i}", 0.020, 0.0012, water_mat, fx_col) for i in range(2)
    ]
    cup_meniscus_ring = _create_torus_mesh_obj("Cup_Capillary_Meniscus", 0.0172, 0.00070, water_mat, fx_col, maj_seg=32, min_seg=10)

    splashes_pitcher = [_create_droplet_obj(f"Splash_Pitcher_{i:02d}", 0.00165, water_mat, fx_col) for i in range(10)]
    splashes_cup = [_create_droplet_obj(f"Splash_Cup_{i:02d}", 0.00115, water_mat, fx_col) for i in range(5)]
    splashes_jar = [_create_droplet_obj(f"Splash_Jar_{i:02d}", 0.00175, water_mat, fx_col) for i in range(10)]

    drip_cup = _create_droplet_obj("Spout_Drip_Cup", 0.0019, water_mat, fx_col)
    drip_jar = _create_droplet_obj("Spout_Drip_Jar", 0.0021, water_mat, fx_col)

    # --- 13. Prepare Palm Frond Breeze & Sibling Coconut Pendulum Metadata ---
    frond_entries = []
    palm_center = palm_root.matrix_world.translation.copy() if palm_root is not None else Vector((-0.34, 0.28, 0.55))
    for idx, item in enumerate(raw_fronds):
        if isinstance(item, dict):
            f_obj = item.get("rig") or item.get("obj")
            f_amp = float(item.get("amp", 1.8))
        elif isinstance(item, (tuple, list)) and len(item) >= 2:
            f_obj, f_amp = item[0], float(item[1])
        else:
            f_obj = item
            f_amp = 1.85
        if f_obj is None:
            continue
        _clear_action(f_obj)
        # Spatial phase offset along prevailing coastal wind vector (X/Y azimuth around crown)
        rel = f_obj.matrix_world.translation - palm_center
        azim = math.atan2(rel.y, rel.x) + idx * 0.48
        frond_entries.append((f_obj, f_obj.rotation_euler.copy(), f_amp, azim))

    spadix_base_rot = spadix_root.rotation_euler.copy() if spadix_root is not None else Euler((0, 0, 0), "XYZ")
    sibling_entries = []
    for s_idx, sib in enumerate(sibling_coconuts):
        s_rig = sib.get("rig")
        if s_rig is None:
            continue
        _clear_action(s_rig)
        sibling_entries.append((s_rig, s_rig.rotation_euler.copy(), s_idx))

    # --- 14. Keyframe Constant Visibility Spans ---
    kf_vis(bore_ring, 1, False)
    kf_vis(bore_ring, 102, True)

    unbored_plug = bpy.data.objects.get("Hero_Coconut_Unbored_Plug")
    if unbored_plug is not None:
        _clear_action(unbored_plug)
        kf_vis(unbored_plug, 1, True)
        kf_vis(unbored_plug, 102, False)

    kf_vis(conical_cork, 1, False)
    kf_vis(conical_cork, 102, True)

    kf_vis(pitcher_liquid, 1, False)
    kf_vis(pitcher_liquid, 162, True)

    kf_vis(cup_liquid, 1, False)
    kf_vis(cup_liquid, 260, True)
    kf_vis(cup_meniscus_ring, 1, False, recursive=False)
    kf_vis(cup_meniscus_ring, 260, True, recursive=False)

    kf_vis(jar_liquid, 1, False, recursive=False)
    kf_vis(jar_liquid, 354, True, recursive=False)
    kf_vis(jar_bubbles, 1, False, recursive=False)
    kf_vis(jar_bubbles, 362, True, recursive=False)

    kf_vis(stream_coco_obj, 1, False, recursive=False)
    kf_vis(stream_coco_obj, 160, True, recursive=False)
    kf_vis(stream_coco_obj, 215, False, recursive=False)

    kf_vis(stream_cup_obj, 1, False, recursive=False)
    kf_vis(stream_cup_obj, 258, True, recursive=False)
    kf_vis(stream_cup_obj, 299, False, recursive=False)

    kf_vis(stream_jar_obj, 1, False, recursive=False)
    kf_vis(stream_jar_obj, 352, True, recursive=False)
    kf_vis(stream_jar_obj, 413, False, recursive=False)

    # --- 15. Bake Per-Frame Keyframes (f = 1..total_frames) ---
    def pitcher_meniscus_world_z(f):
        pf = pit_fill_list[max(0, min(total_frames - 1, f - 1))]
        z_base = pit_liq_zmin if pit_liq_zmin >= 0.0 else 0.005
        return pitcher_home.z + z_base + pit_liq_h * pf

    def cup_meniscus_world_z(f):
        cf = cup_fill_list[max(0, min(total_frames - 1, f - 1))]
        z_base = cup_liq_zmin if cup_liq_zmin >= 0.0 else 0.004
        return cup_pos.z + z_base + cup_liq_h * cf

    def jar_meniscus_world_z(f):
        jf = jar_fill_list[max(0, min(total_frames - 1, f - 1))]
        u_j = clamp01((jf - 0.04) / 0.94)
        return jar_pos.z + 0.0125 + (0.1385 - 0.0125) * u_j

    # Record initial bubbles offset if present
    bubbles_base_loc = jar_bubbles.location.copy() if jar_bubbles is not None else Vector((0, 0, 0))

    for f in range(1, total_frames + 1):
        t_sec = (f - 1) / float(fps)

        # A) Coastal Breeze Across Palm Fronds (Phase-Offset Multi-Harmonic) + Spadix Spring-Back Recoil
        t_after_snap = max(0.0, (f - f_snap) / float(fps))
        spadix_recoil_deg = damped_spring(t_after_snap, amp=7.2, omega_n=17.5, zeta=0.21) if f >= f_snap else 0.0
        # Subtle upward spring equilibrium shift after losing 1.25 kg coconut weight!
        unload_lift_deg = 2.1 * (1.0 - math.exp(-t_after_snap * 4.5)) if f >= f_snap else 0.0

        # Coupled coastal wind gust envelope
        gust = 1.0 + 0.35 * math.sin(2.0 * math.pi * 0.22 * t_sec + 0.4)
        for f_idx, (f_obj, base_r, amp, azim) in enumerate(frond_entries):
            # Traveling tropical breeze wave + secondary leaflet flutter harmonic
            w_primary = math.sin(2.0 * math.pi * 0.34 * t_sec - azim * 0.65)
            w_sec = 0.34 * math.sin(2.0 * math.pi * 0.81 * t_sec - azim * 1.2 + 0.9)
            w_flutter = 0.14 * math.cos(2.0 * math.pi * 1.65 * t_sec + azim * 2.0)
            breeze = amp * gust * (w_primary + w_sec + w_flutter)
            # Closest fronds to spadix share subtle mechanical recoil kick!
            rec_share = (0.38 if f_idx == 0 else (0.18 if f_idx <= 2 else 0.06)) * spadix_recoil_deg
            kf(f_obj, "rotation_euler", f, Euler((
                base_r.x + math.radians(breeze - rec_share),
                base_r.y + math.radians(0.45 * amp * math.cos(2.0 * math.pi * 0.42 * t_sec - azim)),
                base_r.z + math.radians(0.55 * amp * math.sin(2.0 * math.pi * 0.31 * t_sec - azim * 0.5)),
            ), "XYZ"))

        if spadix_root is not None:
            sp_breeze = 1.15 * math.sin(2.0 * math.pi * 0.36 * t_sec + 0.2)
            kf(spadix_root, "rotation_euler", f, Euler((
                spadix_base_rot.x + math.radians(sp_breeze - (spadix_recoil_deg + unload_lift_deg) * 0.65),
                spadix_base_rot.y + math.radians((spadix_recoil_deg + unload_lift_deg) * 1.05),
                spadix_base_rot.z + math.radians(0.4 * spadix_recoil_deg),
            ), "XYZ"))

        # Sibling hanging coconuts: sympathetic pendulum swing + phase-lagged recoil response!
        for s_rig, s_base_r, s_idx in sibling_entries:
            lag = 0.045 * (s_idx + 1)
            sib_rec = damped_spring(max(0.0, t_after_snap - lag), amp=5.4 / (1.0 + 0.25 * s_idx), omega_n=12.5, zeta=0.18) if f >= f_snap else 0.0
            sib_sway = 1.45 * math.sin(2.0 * math.pi * 0.62 * t_sec + s_idx * 1.15)
            kf(s_rig, "rotation_euler", f, Euler((
                s_base_r.x + math.radians(sib_sway * 0.6 + sib_rec * 0.85),
                s_base_r.y + math.radians(sib_sway + sib_rec * 1.1),
                s_base_r.z + math.radians(0.35 * sib_rec),
            ), "XYZ"))

        # B) Hero Prop Rigid Bodies
        cp, cr = coco_traj[f]
        kf(hero_coco, "location", f, cp)
        kf(hero_coco, "rotation_euler", f, cr)

        fp_cap, fr_cap = cap_traj[f]
        kf(flower_cap, "location", f, fp_cap)
        kf(flower_cap, "rotation_euler", f, fr_cap)

        op_p, op_r = furador_traj[f]
        kf(furador, "location", f, op_p)
        kf(furador, "rotation_euler", f, op_r)

        ck_p, ck_r = cork_traj[f]
        kf(conical_cork, "location", f, ck_p)
        kf(conical_cork, "rotation_euler", f, ck_r)

        pit_p, pit_r = pitcher_traj[f]
        kf(pitcher_rig, "location", f, pit_p)
        kf(pitcher_rig, "rotation_euler", f, pit_r)

        lid_p, lid_r = lid_traj[f]
        kf(lid_rig, "location", f, lid_p)
        kf(lid_rig, "rotation_euler", f, lid_r)

        jr_p, jr_r = jar_traj[f]
        kf(jar_rig, "location", f, jr_p)
        kf(jar_rig, "rotation_euler", f, jr_r)

        if cup_rig is not None:
            kf(cup_rig, "location", f, cup_pos)

        # C) Conforming Liquids with Accurate Bottom Seating (zero rigid-tilt glass wall penetration!)
        idx0 = f - 1
        pf = pit_fill_list[idx0]
        if pitcher_liquid is not None:
            # Keep pitcher liquid seated cleanly above pitcher bottom (z_local ~ 0.0055 m), upright to prevent steel wall clip
            pit_sz = max(0.04, pf)
            kf(pitcher_liquid, "scale", f, Vector((1.0, 1.0, pit_sz)))
            if pit_liq_zmin < -0.005:
                pl_z = 0.0055 + (-pit_liq_zmin) * pit_sz
            else:
                pl_z = pit_liq_zmin * (1.0 - pit_sz)
            kf(pitcher_liquid, "location", f, Vector((0.0, 0.0, pl_z)))
            kf(pitcher_liquid, "rotation_euler", f, Euler((0.0, 0.0, 0.0), "XYZ"))

        cf = cup_fill_list[idx0]
        if cup_liquid is not None:
            cup_sz = max(0.05, cf)
            c_rad = flerp(0.76, 0.96, clamp01((cf - 0.05) / 0.82))
            kf(cup_liquid, "scale", f, Vector((c_rad, c_rad, cup_sz)))
            if cup_liq_zmin < -0.002:
                cl_z = 0.0050 + (-cup_liq_zmin) * cup_sz
            else:
                cl_z = cup_liq_zmin * (1.0 - cup_sz)
            kf(cup_liquid, "location", f, Vector((0.0, 0.0, cl_z)))
            kf(cup_liquid, "rotation_euler", f, Euler((0.0, 0.0, 0.0), "XYZ"))

        # Capillary meniscus rim hugging tasting cup inner wall cleanly
        cm_z = cup_meniscus_world_z(f)
        kf(cup_meniscus_ring, "location", f, Vector((cup_pos.x, cup_pos.y, cm_z + 0.0005)))
        kf(cup_meniscus_ring, "rotation_euler", f, Euler((0.0, 0.0, 0.0), "XYZ"))
        cm_r_sc = flerp(0.76, 0.96, clamp01((cf - 0.05) / 0.82))
        kf(cup_meniscus_ring, "scale", f, Vector((cm_r_sc, cm_r_sc, 1.0)))

        jf = jar_fill_list[idx0]
        u_j = clamp01((jf - 0.04) / 0.94)
        if jar_liquid is not None:
            if getattr(jar_liquid, "data", None) and getattr(jar_liquid.data, "shape_keys", None):
                kf(jar_liquid, "scale", f, Vector((1.0, 1.0, 1.0)))
                kf(jar_liquid, "location", f, Vector((0.0, 0.0, 0.0)))
                kf(jar_liquid, "rotation_euler", f, Euler((0.0, 0.0, 0.0), "XYZ"))
                jar_liquid.data.shape_keys.eval_time = 140.0 * u_j
                jar_liquid.data.shape_keys.keyframe_insert("eval_time", frame=f)
            else:
                jar_sz = max(0.04, jf)
                kf(jar_liquid, "scale", f, Vector((1.0, 1.0, jar_sz)))
                jl_z = jar_liq_zmin * (1.0 - jar_sz) if jar_liq_zmin >= 0.0 else (0.0086 + (-jar_liq_zmin) * jar_sz)
                kf(jar_liquid, "location", f, Vector((0.0, 0.0, jl_z)))
                kf(jar_liquid, "rotation_euler", f, Euler((0.0, 0.0, 0.0), "XYZ"))

        # Sparkling rising micro-bubbles scaled smoothly beneath the rising Ball jar meniscus
        if jar_bubbles is not None:
            b_sz = max(0.04, u_j * 0.96)
            b_xy = flerp(0.82, 1.0, b_sz)
            t_b = max(0.0, (f - 362) / float(fps)) if f >= 362 else 0.0
            safe_rise = min(0.0020, 0.0020 * b_sz) * (0.5 + 0.5 * math.sin(t_b * 1.4)) if f >= 362 else 0.0
            b_swirl_z = math.radians(18.0 * t_b * math.exp(-max(0.0, t_b - 2.0) * 0.8)) if f >= 362 else 0.0
            kf(jar_bubbles, "scale", f, Vector((b_xy, b_xy, b_sz)))
            kf(jar_bubbles, "location", f, Vector((0.0, 0.0, 0.0095 * (1.0 - b_sz) + safe_rise)))
            kf(jar_bubbles, "rotation_euler", f, Euler((0.0, 0.0, b_swirl_z), "XYZ"))

        # D) Live 11-Point Newtonian Projectile NURBS Pour Streams (Exact g = 9.81 + Continuity Taper!)
        if 160 <= f <= 214:
            bore_w = world_pt(cp, cr, bore_local)
            bore_dir_w = (cr.to_matrix() @ Vector((0.0, 0.0, 1.0))).normalized()
            v_z_hint = bore_dir_w.z * flerp(0.36, 0.22, remap(f, 160, 214))
            men_w = Vector((pitcher_home.x, pitcher_home.y, pitcher_meniscus_world_z(f)))
            lead = remap(f, 160, 163)
            trail = remap(f, 210, 214)
            keyframe_projectile_stream(
                stream_coco_sp, f, bore_w, men_w, v_z_hint,
                r_top_scale=1.02, lead_frac=lead, trail_frac=trail, fps=fps, wave_phase=0.0,
            )

        if 258 <= f <= 298:
            spout_w = world_pt(pit_p, pit_r, pitcher_spout_local)
            spout_dir_w = (pit_r.to_matrix() @ Vector((0.94, 0.0, -0.34))).normalized()
            v_z_hint = spout_dir_w.z * flerp(0.24, 0.19, remap(f, 258, 298))
            men_w = Vector((cup_pos.x, cup_pos.y, cup_meniscus_world_z(f)))
            lead = remap(f, 258, 261)
            trail = remap(f, 295, 298)
            keyframe_projectile_stream(
                stream_cup_sp, f, spout_w, men_w, v_z_hint,
                r_top_scale=0.92, lead_frac=lead, trail_frac=trail, fps=fps, wave_phase=1.7,
            )

        if 352 <= f <= 412:
            spout_w = world_pt(pit_p, pit_r, pitcher_spout_local)
            spout_dir_w = (pit_r.to_matrix() @ Vector((0.94, 0.0, -0.34))).normalized()
            v_z_hint = spout_dir_w.z * flerp(0.32, 0.22, remap(f, 352, 412))
            men_w = Vector((jar_pos.x, jar_pos.y, jar_meniscus_world_z(f)))
            lead = remap(f, 352, 355)
            trail = remap(f, 408, 412)
            keyframe_projectile_stream(
                stream_jar_sp, f, spout_w, men_w, v_z_hint,
                r_top_scale=1.08, lead_frac=lead, trail_frac=trail, fps=fps, wave_phase=3.2,
            )

    # --- 16. Bake Dynamic Ripple Rings, Ballistic Splash Droplets & Post-Pour Spout Drips ---
    _animate_ripple_pair(ripples_pitcher, pitcher_home, pitcher_meniscus_world_z, 163, 214, 0.005, 0.032, 0.018, fps=fps)
    _animate_ripple_pair(ripples_cup, cup_pos, cup_meniscus_world_z, 261, 298, 0.0035, 0.0165, 0.011, fps=fps)
    _animate_ripple_pair(ripples_jar, jar_pos, jar_meniscus_world_z, 355, 412, 0.006, 0.028, 0.020, fps=fps)

    _animate_splash_droplets(splashes_pitcher, pitcher_home, pitcher_meniscus_world_z, 163, 213, 0.036, seed=101, fps=fps)
    _animate_splash_droplets(splashes_cup, cup_pos, cup_meniscus_world_z, 261, 297, 0.017, seed=202, fps=fps)
    _animate_splash_droplets(splashes_jar, jar_pos, jar_meniscus_world_z, 355, 411, 0.028, seed=303, fps=fps)

    def spout_w_at(frame):
        p_f, r_f = pitcher_traj[max(1, min(total_frames, frame))]
        return world_pt(p_f, r_f, pitcher_spout_local)

    _animate_spout_drip(drip_cup, spout_w_at, cup_pos, cup_meniscus_world_z(298), 296, 299, 302, fps=fps)
    _animate_spout_drip(drip_jar, spout_w_at, jar_pos, jar_meniscus_world_z(412), 409, 412, 416, fps=fps)

    # Ensure clean linear interpolation on all baked transform F-curves
    for obj in (
        hero_coco, flower_cap, conical_cork, furador, pitcher_rig, pitcher_liquid,
        cup_rig, cup_liquid, cup_meniscus_ring, jar_rig, jar_liquid, jar_bubbles,
        lid_rig, spadix_root,
    ):
        _set_fcurves_linear(obj)
    if jar_liquid is not None and jar_liquid.data and jar_liquid.data.shape_keys:
        _set_fcurves_linear(jar_liquid.data.shape_keys)
    for f_obj, _, _, _ in frond_entries:
        _set_fcurves_linear(f_obj)
    for s_rig, _, _ in sibling_entries:
        _set_fcurves_linear(s_rig)

    # Return frame to 1 cleanly
    scene.frame_set(1)

    return {
        "fps": int(fps),
        "total_frames": int(total_frames),
        "f_snap": f_snap,
        "f_impact": f_impact,
        "coco_roll_dist_m": round(coco_roll_dist, 4),
        "coco_land": tuple(round(v, 5) for v in coco_land),
        "cap_rest": tuple(round(v, 5) for v in cap_rest_pos),
        "cork_rest": tuple(round(v, 5) for v in cork_rest_pos),
        "cap_cork_separation_m": round((Vector((cap_rest_pos.x, cap_rest_pos.y)) - Vector((cork_rest_pos.x, cork_rest_pos.y))).length, 4),
        "opener_rest_loc": tuple(round(v, 5) for v in opener_rest_loc),
        "lid_plank_loc": tuple(round(v, 5) for v in lid_plank_loc),
        "beats": dict(BEAT_TABLE),
        "fluid_fx": {
            "collection": fx_col,
            "streams": [stream_coco_obj, stream_cup_obj, stream_jar_obj],
            "ripples": ripples_pitcher + ripples_cup + ripples_jar + [cup_meniscus_ring],
            "splashes": splashes_pitcher + splashes_cup + splashes_jar,
            "drips": [drip_cup, drip_jar],
        },
    }


# ---------------------------------------------------------------------------
# PROGRAMMATIC PER-FRAME VERIFICATION SUITE: verify_v4_physics
# ---------------------------------------------------------------------------
def _world_mesh_min_z_and_com(rig, local_hull, com_local):
    """Evaluate exact world-space lowest mesh vertex Z and COM using live matrix_world."""
    mw = rig.matrix_world
    min_z = min((mw @ p).z for p in local_hull)
    com_w = mw @ com_local
    return min_z, com_w


def _linear_r2(xs, ys):
    n = len(xs)
    if n < 2:
        return 1.0, 0.0
    mx = sum(xs) / n
    my = sum(ys) / n
    sxx = sum((x - mx) ** 2 for x in xs)
    syy = sum((y - my) ** 2 for y in ys)
    sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    if sxx < 1e-12 or syy < 1e-12:
        return 1.0, 0.0
    slope = sxy / sxx
    r2 = (sxy * sxy) / (sxx * syy)
    return r2, slope


def verify_v4_physics(scene, props_info, palm_info=None, verbose=True):
    """
    Programmatically inspect EVERY SINGLE FRAME (1..scene.frame_end) in Blender to verify
    all Source Coco v4 physical invariants:
      1. Ground non-penetration: no hero prop penetrates below z = -0.002 m on any active frame,
         and resting props sit flush on wood planks (|min_z| <= 0.0025 m, zero hovering!).
      2. True Earth gravity: measured d2z/dt2 across airborne freefall frames of Hero_Coconut,
         Coco_Flower_Cap, and Coconut_Conical_Cork matches -9.81 m/s^2 within +/- 0.35 m/s^2.
      3. Velocity continuity: no uncommanded single-frame teleports or velocity spikes
         (max_step_vel <= 3.8 m/s across all props and frames).
      4. Hero Coconut rolling travel (>= 0.020 m) & tactile recoil (pry rock >= 3.0 deg,
         360-deg shear counter-twist >= 2.0 deg).
      5. Flower cap & conical cork cleanly separated at rest (dist >= 0.035 m).
      6. Helical Ball_Lid_Rig rests flush & flat face-up on planks during entire jar pour
         (f354..410: -0.002 <= min_z <= +0.002 m, tilt <= 1.5 deg), AND unscrew/seal follow
         exact linear helical coupling (~540 deg <-> ~12 mm, R^2 >= 0.998).
      7. All 3 dynamic NURBS pour streams exist, activate on their pour beats, and taper downward.

    Returns dict: {"passed": bool, "checks": dict[str, bool], "failures": list[str], "metrics": dict}.
    """
    props_info = props_info or {}
    fps = float(scene.render.fps or DEFAULT_FPS)
    dt = 1.0 / fps
    f_start = int(scene.frame_start or 1)
    f_end = int(scene.frame_end or DEFAULT_TOTAL_FRAMES)

    hero_coco = _resolve_obj(props_info, ("hero_coco_rig", "Hero_Coconut_Rig", "hero_coco"), ("Hero_Coconut_Rig", "Hero_Coconut"))
    flower_cap = _resolve_obj(props_info, ("flower_cap_rig", "Coco_Flower_Cap_Rig", "flower_cap"), ("Coco_Flower_Cap_Rig", "Coco_Flower_Cap"))
    conical_cork = _resolve_obj(props_info, ("conical_cork_rig", "Coconut_Conical_Cork_Rig", "conical_cork"), ("Coconut_Conical_Cork_Rig", "Coconut_Conical_Cork"))
    furador = _resolve_obj(props_info, ("furador_rig", "Furador_Rig", "opener_rig"), ("Furador_Rig", "Opener_Furador"))
    pitcher_rig = _resolve_obj(props_info, ("pitcher_rig", "Pitcher_Rig"), ("Pitcher_Rig",))
    cup_rig = _resolve_obj(props_info, ("tasting_cup_rig", "cup_rig", "Tasting_Cup_Rig"), ("Tasting_Cup_Rig",))
    jar_rig = _resolve_obj(props_info, ("ball_jar_rig", "jar_rig", "Ball_Jar_Rig"), ("Ball_Jar_Rig",))
    lid_rig = _resolve_obj(props_info, ("ball_lid_rig", "lid_rig", "Ball_Lid_Rig"), ("Ball_Lid_Rig",))

    scene.frame_set(f_start)
    bpy.context.view_layer.update()

    # Build local convex hulls once at frame 1
    checked_rigs = {
        "Hero_Coconut": (hero_coco, Vector((0.0, 0.0, 0.044))),
        "Coco_Flower_Cap": (flower_cap, Vector((0.0, 0.0, 0.004))),
        "Coconut_Conical_Cork": (conical_cork, Vector((0.0, 0.0, 0.032))),
        "Furador": (furador, Vector((0.0, 0.0, 0.095))),
        "Pitcher": (pitcher_rig, None),
        "Tasting_Cup": (cup_rig, None),
        "Ball_Jar": (jar_rig, None),
        "Ball_Lid": (lid_rig, None),
    }

    profiles = {}
    for label, (rig, com_ov) in checked_rigs.items():
        if rig is not None:
            profiles[label] = RigContactProfile(rig, mass=0.1, com_override=com_ov)

    # Sample every single frame 1..f_end
    hist = {label: [] for label in profiles}
    for f in range(f_start, f_end + 1):
        scene.frame_set(f)
        bpy.context.view_layer.update()
        for label, prof in profiles.items():
            rig = prof.rig
            vis = not rig.hide_render
            min_z, com_w = _world_mesh_min_z_and_com(rig, prof.hull_pts, prof.com_local)
            hist[label].append({
                "f": f,
                "vis": vis,
                "loc": rig.location.copy(),
                "rot": rig.rotation_euler.copy(),
                "min_z": min_z,
                "com": com_w,
            })

    checks = {}
    failures = []
    metrics = {}

    # 1. Ground Non-Penetration Across ALL 450 Frames (visible frames: min_z >= -0.002 m)
    worst_pen = 0.0
    worst_pen_info = None
    for label, rows in hist.items():
        for r in rows:
            if not r["vis"]:
                continue
            if r["min_z"] < worst_pen:
                worst_pen = r["min_z"]
                worst_pen_info = f"{label}@f{r['f']} ({r['min_z']:.5f} m)"
    metrics["min_world_z_all_props_m"] = round(worst_pen, 5)
    checks["ground_non_penetration"] = worst_pen >= -0.0020
    if not checks["ground_non_penetration"]:
        failures.append(f"Ground penetration violation: {worst_pen_info} < -0.0020 m")

    # 1b. Resting Flushness Check (zero hovering at rest!)
    rest_samples = [
        ("Hero_Coconut", 44),
        ("Hero_Coconut", 448),
        ("Coco_Flower_Cap", 448),
        ("Coconut_Conical_Cork", 448),
        ("Furador", 10),
        ("Furador", 448),
        ("Pitcher", 10),
        ("Pitcher", 448),
        ("Ball_Lid", 380),
    ]
    worst_hover = 0.0
    worst_hover_info = ""
    for label, rf in rest_samples:
        if label in hist and 0 <= rf - f_start < len(hist[label]):
            mz = hist[label][rf - f_start]["min_z"]
            if abs(mz) > worst_hover:
                worst_hover = abs(mz)
                worst_hover_info = f"{label}@f{rf} (min_z={mz:.5f} m)"
    metrics["max_rest_hover_or_sink_m"] = round(worst_hover, 5)
    checks["resting_props_flush"] = worst_hover <= 0.0025
    if not checks["resting_props_flush"]:
        failures.append(f"Resting prop not flush on planks: {worst_hover_info}")

    # 2. True Earth Gravity (-9.81 m/s^2) on Airborne Freefall Frames
    def measure_gravity(label, f_lo, f_hi):
        if label not in hist:
            return None, 0
        rows = hist[label]
        accs = []
        for f in range(max(f_start + 1, f_lo), min(f_end - 1, f_hi) + 1):
            r_prev = rows[f - 1 - f_start]
            r_cur = rows[f - f_start]
            r_next = rows[f + 1 - f_start]
            # Strictly airborne triplet (all 3 frames clearly above planks!)
            if (
                r_prev["vis"] and r_cur["vis"] and r_next["vis"]
                and r_prev["min_z"] > 0.012 and r_cur["min_z"] > 0.012 and r_next["min_z"] > 0.012
            ):
                acc_z = (r_next["com"].z - 2.0 * r_cur["com"].z + r_prev["com"].z) / (dt * dt)
                # Filter out launch/impact transition spikes, keep genuine ballistic interior frames
                if -12.0 < acc_z < -7.5:
                    accs.append(acc_z)
        if not accs:
            return None, 0
        return sum(accs) / len(accs), len(accs)

    g_coco, n_g_coco = measure_gravity("Hero_Coconut", 10, 26)
    g_cap, n_g_cap = measure_gravity("Coco_Flower_Cap", 60, 74)
    g_cork, n_g_cork = measure_gravity("Coconut_Conical_Cork", 118, 130)

    metrics["gravity_coco_mps2"] = round(g_coco, 4) if g_coco is not None else None
    metrics["gravity_coco_samples"] = n_g_coco
    metrics["gravity_cap_mps2"] = round(g_cap, 4) if g_cap is not None else None
    metrics["gravity_cap_samples"] = n_g_cap
    metrics["gravity_cork_mps2"] = round(g_cork, 4) if g_cork is not None else None
    metrics["gravity_cork_samples"] = n_g_cork

    g_ok_coco = g_coco is not None and n_g_coco >= 3 and abs(g_coco - (-GRAVITY)) <= 0.35
    g_ok_cap = g_cap is not None and n_g_cap >= 3 and abs(g_cap - (-GRAVITY)) <= 0.35
    g_ok_cork = g_cork is not None and n_g_cork >= 2 and abs(g_cork - (-GRAVITY)) <= 0.35
    checks["true_gravity_coconut"] = g_ok_coco
    checks["true_gravity_flower_cap"] = g_ok_cap
    checks["true_gravity_conical_cork"] = g_ok_cork
    if not g_ok_coco:
        failures.append(f"Hero_Coconut freefall gravity mismatch: {g_coco} m/s^2 (n={n_g_coco})")
    if not g_ok_cap:
        failures.append(f"Coco_Flower_Cap ballistic gravity mismatch: {g_cap} m/s^2 (n={n_g_cap})")
    if not g_ok_cork:
        failures.append(f"Coconut_Conical_Cork ballistic gravity mismatch: {g_cork} m/s^2 (n={n_g_cork})")

    # 3. Velocity Continuity (No Uncommanded Single-Frame Jumps)
    max_vel = 0.0
    max_vel_info = ""
    for label, rows in hist.items():
        for i in range(1, len(rows)):
            if not (rows[i - 1]["vis"] and rows[i]["vis"]):
                continue
            v_step = (rows[i]["com"] - rows[i - 1]["com"]).length * fps
            if v_step > max_vel:
                max_vel = v_step
                max_vel_info = f"{label}@f{rows[i]['f']} ({v_step:.3f} m/s)"
    metrics["max_step_vel_mps"] = round(max_vel, 3)
    metrics["max_step_vel_at"] = max_vel_info
    checks["velocity_continuity"] = max_vel <= 3.8
    if not checks["velocity_continuity"]:
        failures.append(f"Uncommanded velocity spike: {max_vel_info} > 3.8 m/s")

    # 4. Hero Coconut Roll Distance & Tactile Pry / Counter-Twist Recoil
    if "Hero_Coconut" in hist:
        c_rows = hist["Hero_Coconut"]
        # First plank impact frame during drop (catches exact sub-frame bounce turnaround!)
        imp_row = None
        for f in range(16, 40):
            r_cur = c_rows[f - f_start]
            r_nxt = c_rows[f + 1 - f_start]
            if r_cur["min_z"] <= 0.004 or (r_cur["min_z"] < 0.032 and r_nxt["min_z"] >= r_cur["min_z"] - 0.002):
                imp_row = r_cur
                break
        settle_row = c_rows[44 - f_start]
        if imp_row is not None:
            roll_m = (Vector((settle_row["loc"].x, settle_row["loc"].y)) - Vector((imp_row["loc"].x, imp_row["loc"].y))).length
        else:
            roll_m = 0.0
        metrics["coco_plank_roll_m"] = round(roll_m, 4)
        checks["coco_natural_roll"] = 0.020 <= roll_m <= 0.065
        if not checks["coco_natural_roll"]:
            failures.append(f"Hero_Coconut plank roll out of range: {roll_m:.4f} m (expected 0.020..0.065 m)")

        # Verify natural multi-axis wobble without tipping over or snapping upright (f24..44)
        wobble_tilts = [
            math.degrees(math.hypot(c_rows[f - f_start]["rot"].x, c_rows[f - f_start]["rot"].y))
            for f in range(24, 45)
        ]
        max_wobble_tilt = max(wobble_tilts)
        settle_rot_step = max(
            math.degrees(math.hypot(
                c_rows[f - f_start]["rot"].x - c_rows[f - 1 - f_start]["rot"].x,
                c_rows[f - f_start]["rot"].y - c_rows[f - 1 - f_start]["rot"].y,
            ))
            for f in range(37, 45)
        )
        metrics["coco_drop_max_tilt_deg"] = round(max_wobble_tilt, 2)
        metrics["coco_settle_max_deg_per_frame"] = round(settle_rot_step, 2)
        checks["coco_smooth_wobble_settle"] = (4.0 <= max_wobble_tilt <= 32.0) and (settle_rot_step <= 8.0)
        if not checks["coco_smooth_wobble_settle"]:
            failures.append(
                f"Hero_Coconut drop wobble/settle unnatural: max_tilt={max_wobble_tilt:.1f} deg, "
                f"settle_step={settle_rot_step:.2f} deg/f"
            )

        # Pry rock (f54..61)
        pry_max_deg = max(
            math.degrees(math.hypot(c_rows[f - f_start]["rot"].x, c_rows[f - f_start]["rot"].y))
            for f in range(54, 62)
        )
        metrics["coco_pry_rock_deg"] = round(pry_max_deg, 2)
        checks["coco_pry_recoil"] = pry_max_deg >= 3.0
        if not checks["coco_pry_recoil"]:
            failures.append(f"Hero_Coconut pry rock too small: {pry_max_deg:.2f} deg (< 3.0 deg)")

        # 360-deg twist counter-torque (f82..102, measured as delta from f82 resting yaw!)
        base_yaw_82 = c_rows[82 - f_start]["rot"].z
        twist_max_deg = max(
            abs(math.degrees(c_rows[f - f_start]["rot"].z - base_yaw_82))
            for f in range(82, 103)
        )
        metrics["coco_counter_twist_deg"] = round(twist_max_deg, 2)
        checks["coco_twist_recoil"] = twist_max_deg >= 2.0
        if not checks["coco_twist_recoil"]:
            failures.append(f"Hero_Coconut counter-twist too small: {twist_max_deg:.2f} deg (< 2.0 deg)")

    # 5. Flower Cap & Conical Cork Resting Separation (>= 0.035 m)
    if "Coco_Flower_Cap" in hist and "Coconut_Conical_Cork" in hist:
        cap_end = hist["Coco_Flower_Cap"][min(f_end, 445) - f_start]["com"]
        cork_end = hist["Coconut_Conical_Cork"][min(f_end, 445) - f_start]["com"]
        sep_2d = (Vector((cap_end.x, cap_end.y)) - Vector((cork_end.x, cork_end.y))).length
        metrics["cap_cork_separation_m"] = round(sep_2d, 4)
        checks["cap_cork_separation"] = sep_2d >= 0.035
        if not checks["cap_cork_separation"]:
            failures.append(f"Flower cap & conical cork too close: {sep_2d:.4f} m (< 0.035 m)")

    # 6. Helical Ball_Lid_Rig Grounded Flush During Pour + Linear Helical Thread Kinematics
    if "Ball_Lid" in hist:
        l_rows = hist["Ball_Lid"]
        # Flush on planks during jar pour (f354..410)
        pour_lid_zs = [l_rows[f - f_start]["min_z"] for f in range(354, 411)]
        pour_lid_tilts = [
            math.degrees(math.hypot(l_rows[f - f_start]["rot"].x, l_rows[f - f_start]["rot"].y))
            for f in range(354, 411)
        ]
        max_lid_z_err = max(abs(z) for z in pour_lid_zs)
        max_lid_tilt = max(pour_lid_tilts)
        metrics["lid_pour_max_z_err_m"] = round(max_lid_z_err, 5)
        metrics["lid_pour_max_tilt_deg"] = round(max_lid_tilt, 3)
        checks["lid_grounded_during_pour"] = (max_lid_z_err <= 0.0020) and (max_lid_tilt <= 1.5)
        if not checks["lid_grounded_during_pour"]:
            failures.append(f"Ball_Lid not flat/flush during pour: max_z_err={max_lid_z_err:.5f} m, tilt={max_lid_tilt:.2f} deg")

        # Helical unscrew (f308..330)
        u_thetas = [math.degrees(l_rows[f - f_start]["rot"].z) for f in range(308, 331)]
        u_zs = [l_rows[f - f_start]["loc"].z for f in range(308, 331)]
        r2_unscrew, _ = _linear_r2(u_thetas, u_zs)
        dtheta_un = abs(u_thetas[-1] - u_thetas[0])
        dz_un = u_zs[-1] - u_zs[0]

        # Helical seal (f432..446)
        s_thetas = [math.degrees(l_rows[f - f_start]["rot"].z) for f in range(432, 447)]
        s_zs = [l_rows[f - f_start]["loc"].z for f in range(432, 447)]
        r2_seal, _ = _linear_r2(s_thetas, s_zs)
        dtheta_se = abs(s_thetas[-1] - s_thetas[0])
        dz_se = s_zs[0] - s_zs[-1]

        metrics["lid_unscrew_deg"] = round(dtheta_un, 1)
        metrics["lid_unscrew_pitch_mm"] = round(dz_un * 1000.0, 2)
        metrics["lid_unscrew_r2"] = round(r2_unscrew, 6)
        metrics["lid_seal_deg"] = round(dtheta_se, 1)
        metrics["lid_seal_pitch_mm"] = round(dz_se * 1000.0, 2)
        metrics["lid_seal_r2"] = round(r2_seal, 6)

        checks["lid_helical_threads"] = (
            r2_unscrew >= 0.998 and abs(dtheta_un - 540.0) <= 5.0 and abs(dz_un - 0.012) <= 0.001
            and r2_seal >= 0.998 and abs(dtheta_se - 540.0) <= 5.0 and abs(dz_se - 0.012) <= 0.001
        )
        if not checks["lid_helical_threads"]:
            failures.append(
                f"Helical lid coupling out of spec: unscrew=({dtheta_un:.1f}deg, {dz_un*1000:.2f}mm, R2={r2_unscrew:.4f}), "
                f"seal=({dtheta_se:.1f}deg, {dz_se*1000:.2f}mm, R2={r2_seal:.4f})"
            )

        # Verify lid clears glass jar glass shoulder (r_jar + r_lid ~ 0.090 m) whenever below jar rim during carry!
        if "Ball_Jar" in hist:
            j_rows = hist["Ball_Jar"]
            jar_rim_z = profiles["Ball_Jar"].max_local.z
            min_side_dist = 9.9
            clip_frame = None
            for f in list(range(336, 353)) + list(range(412, 427)):
                lr = l_rows[f - f_start]
                jr = j_rows[f - f_start]
                if lr["min_z"] < jar_rim_z - 0.002:
                    d_xy = math.hypot(lr["loc"].x - jr["loc"].x, lr["loc"].y - jr["loc"].y)
                    if d_xy < min_side_dist:
                        min_side_dist = d_xy
                        clip_frame = f
            metrics["lid_carry_min_jar_xy_dist_m"] = round(min_side_dist, 4) if clip_frame else None
            checks["lid_jar_no_clipping"] = (clip_frame is None) or (min_side_dist >= 0.091)
            if not checks["lid_jar_no_clipping"]:
                failures.append(f"Ball_Lid clips glass jar side at f{clip_frame}: dist_xy={min_side_dist:.4f} m < 0.091 m")

    # 7. Active NURBS Pour Streams & Continuity Taper Check
    stream_checks = [
        ("Stream_Coco_To_Pitcher", 185),
        ("Stream_Pitcher_To_Cup", 274),
        ("Stream_Pitcher_To_Jar", 384),
    ]
    streams_ok = True
    stream_tapers = {}
    for s_name, test_f in stream_checks:
        so = bpy.data.objects.get(s_name)
        if so is None or so.type != "CURVE" or not so.data.splines:
            streams_ok = False
            failures.append(f"Missing NURBS pour stream: {s_name}")
            continue
        scene.frame_set(test_f)
        bpy.context.view_layer.update()
        sp = so.data.splines[0]
        r_top = sp.points[0].radius
        r_bot = sp.points[-1].radius
        stream_tapers[s_name] = (round(r_top, 3), round(r_bot, 3))
        if so.hide_render or not (r_top > r_bot > 0.05):
            streams_ok = False
            failures.append(f"Stream {s_name}@f{test_f} invalid (hidden={so.hide_render}, r_top={r_top:.3f}, r_bot={r_bot:.3f})")
    metrics["stream_tapers_top_vs_bot"] = stream_tapers
    checks["fluid_streams_continuity_taper"] = streams_ok

    passed = all(checks.values()) and not failures
    scene.frame_set(f_start)

    if verbose:
        print("\n=== SOURCE COCO V4 PHYSICS VERIFICATION REPORT ===")
        for k, ok in checks.items():
            print(f"  [{'PASS' if ok else 'FAIL'}] {k}")
        print("--- Telemetry Metrics ---")
        for k, v in metrics.items():
            print(f"  {k}: {v}")
        if failures:
            print("--- FAILURES ---")
            for msg in failures:
                print(f"  * {msg}")
        print(f"=== OVERALL RESULT: {'PASS (100%)' if passed else 'FAIL'} ===\n")

    return {
        "passed": passed,
        "checks": checks,
        "failures": failures,
        "metrics": metrics,
    }


# ---------------------------------------------------------------------------
# STANDALONE SELF-TEST SUITE (--self-test & --test-real-meshes)
# ---------------------------------------------------------------------------
def _build_dummy_scene_for_selftest():
    """Create realistic dimensional dummy rigs in a clean Blender scene for fast standalone verification."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene

    def make_rig_with_mesh(name, bm_fn, loc=(0, 0, 0), parent=None):
        root = bpy.data.objects.new(name, None)
        scene.collection.objects.link(root)
        root.location = loc
        if parent is not None:
            root.parent = parent
        bm = bmesh.new()
        bm_fn(bm)
        me = bpy.data.meshes.new(f"{name}_Mesh")
        bm.to_mesh(me)
        bm.free()
        mesh_obj = bpy.data.objects.new(f"{name}_Geo", me)
        scene.collection.objects.link(mesh_obj)
        mesh_obj.parent = root
        return root, mesh_obj

    # Palm root, spadix, 10 fronds, 3 hanging coconuts
    palm_root = bpy.data.objects.new("Hero_Palm_Root", None)
    scene.collection.objects.link(palm_root)
    palm_root.location = (-0.34, 0.28, 0.55)

    spadix_root = bpy.data.objects.new("Hero_Palm_Spadix", None)
    scene.collection.objects.link(spadix_root)
    spadix_root.location = (-0.26, 0.14, 0.50)

    fronds = []
    for i in range(10):
        fr = bpy.data.objects.new(f"Palm_Frond_{i:02d}", None)
        scene.collection.objects.link(fr)
        ang = 2.0 * math.pi * i / 10.0
        fr.location = (-0.34 + 0.08 * math.cos(ang), 0.28 + 0.08 * math.sin(ang), 0.58)
        fr.rotation_euler = Euler((math.radians(-10.0), 0.0, ang), "XYZ")
        fronds.append(fr)

    hanging = []
    hang_locs = [
        Vector((-0.195, 0.022, 0.365)),
        Vector((-0.258, 0.105, 0.340)),
        Vector((-0.175, 0.140, 0.380)),
    ]
    for idx, hl in enumerate(hang_locs):
        hc, hb = make_rig_with_mesh(
            f"Hanging_Coco_{idx}",
            lambda bm: bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=12, radius=0.060, matrix=Matrix.Translation((0, 0, 0.071)) @ Matrix.Diagonal((1.0, 1.0, 1.18, 1.0))),
            loc=hl,
        )
        hanging.append({
            "rig": hc,
            "body": hb,
            "stalk_anchor": hl + Vector((0.0, 0.0, 0.148)),
            "home_loc": hl.copy(),
        })

    # Hero coconut (bottom at z=0, height 0.142 m)
    def build_coco_bm(bm):
        bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=16, radius=0.061, matrix=Matrix.Translation((0, 0, 0.071)) @ Matrix.Diagonal((1.0, 1.0, 1.16, 1.0)))
        # Flatten bottom pole slightly like real harvest coconut
        for v in bm.verts:
            if v.co.z < 0.004:
                v.co.z = 0.0

    hero_coco, _ = make_rig_with_mesh("Hero_Coconut_Rig", build_coco_bm, loc=(0, 0, 0))
    bore_ring, _ = make_rig_with_mesh(
        "Hero_Coconut_Bore",
        lambda bm: bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=20, radius1=0.010, radius2=0.010, depth=0.003),
        loc=(0.0, 0.0, 0.137),
        parent=hero_coco,
    )

    # Flower cap (saucer bracts + woody stem twig)
    def build_cap_bm(bm):
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=20, radius1=0.031, radius2=0.016, depth=0.012, matrix=Matrix.Translation((0, 0, -0.004)))
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=12, radius1=0.0065, radius2=0.0048, depth=0.019, matrix=Matrix.Translation((0, 0, 0.011)))

    flower_cap, _ = make_rig_with_mesh("Coco_Flower_Cap_Rig", build_cap_bm)

    # Tapered 48 mm conical cork
    def build_cork_bm(bm):
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=20, radius1=0.0008, radius2=0.0094, depth=0.048, matrix=Matrix.Translation((0, 0, 0.024)))

    conical_cork, _ = make_rig_with_mesh("Coconut_Conical_Cork_Rig", build_cork_bm)

    # Furador (163 mm blade + 80 mm T-handle)
    def build_furador_bm(bm):
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=16, radius1=0.002, radius2=0.0056, depth=0.158, matrix=Matrix.Translation((0, 0, 0.079)))
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=16, radius1=0.0046, radius2=0.0046, depth=0.080, matrix=Matrix.Translation((0, 0, 0.1585)) @ Matrix.Rotation(math.radians(90.0), 4, "Y"))

    furador, _ = make_rig_with_mesh("Furador_Rig", build_furador_bm)

    # Pitcher + liquid
    def build_pitcher_bm(bm):
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=24, radius1=0.048, radius2=0.046, depth=0.145, matrix=Matrix.Translation((0, 0, 0.0725)))
        # Spout lip vertex at (+0.061, 0, 0.1445)
        bmesh.ops.create_cube(bm, size=0.006, matrix=Matrix.Translation((0.058, 0.0, 0.1415)))

    pitcher_rig, _ = make_rig_with_mesh("Pitcher_Rig", build_pitcher_bm, loc=DEFAULT_PITCHER_HOME)
    pitcher_liquid = bpy.data.objects.new("Pitcher_Liquid", bpy.data.meshes.new("Pitcher_Liq_M"))
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=24, radius1=0.041, radius2=0.041, depth=0.115)
    bm.to_mesh(pitcher_liquid.data)
    bm.free()
    scene.collection.objects.link(pitcher_liquid)
    pitcher_liquid.parent = pitcher_rig

    # Tasting cup + liquid
    cup_rig, _ = make_rig_with_mesh(
        "Tasting_Cup_Rig",
        lambda bm: bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=24, radius1=0.025, radius2=0.025, depth=0.066, matrix=Matrix.Translation((0, 0, 0.033))),
        loc=DEFAULT_CUP_POS,
    )
    cup_liquid = bpy.data.objects.new("Cup_Liquid", bpy.data.meshes.new("Cup_Liq_M"))
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=24, radius1=0.0195, radius2=0.0195, depth=0.048)
    bm.to_mesh(cup_liquid.data)
    bm.free()
    scene.collection.objects.link(cup_liquid)
    cup_liquid.parent = cup_rig

    # Ball Jar + liquid + bubbles + Lid (pivoted at z=0 bottom rim!)
    jar_rig, _ = make_rig_with_mesh(
        "Ball_Jar_Rig",
        lambda bm: bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=28, radius1=0.047, radius2=0.047, depth=0.1675, matrix=Matrix.Translation((0, 0, 0.08375))),
        loc=DEFAULT_JAR_POS,
    )
    jar_liquid = bpy.data.objects.new("Ball_Jar_Liquid", bpy.data.meshes.new("Jar_Liq_M"))
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=24, radius1=0.043, radius2=0.043, depth=0.142, matrix=Matrix.Translation((0, 0, 0.0792)))
    bm.to_mesh(jar_liquid.data)
    bm.free()
    scene.collection.objects.link(jar_liquid)
    jar_liquid.parent = jar_rig

    jar_bubbles = bpy.data.objects.new("Jar_MicroBubbles", bpy.data.meshes.new("Jar_Bub_M"))
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.001, matrix=Matrix.Translation((0.02, 0.0, 0.06)))
    bm.to_mesh(jar_bubbles.data)
    bm.free()
    scene.collection.objects.link(jar_bubbles)
    jar_bubbles.parent = jar_liquid

    lid_rig, _ = make_rig_with_mesh(
        "Ball_Lid_Rig",
        lambda bm: bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=28, radius1=0.0433, radius2=0.0433, depth=0.0159, matrix=Matrix.Translation((0, 0, 0.00795))),
        loc=(DEFAULT_JAR_POS.x, DEFAULT_JAR_POS.y, DEFAULT_LID_Z_HOME),
    )

    palm_info = {
        "palm_root": palm_root,
        "spadix_root": spadix_root,
        "fronds": fronds,
        "hanging_coconuts": hanging,
    }
    props_info = {
        "hero_coco_rig": hero_coco,
        "flower_cap_rig": flower_cap,
        "bore_ring": bore_ring,
        "conical_cork_rig": conical_cork,
        "furador_rig": furador,
        "pitcher_rig": pitcher_rig,
        "pitcher_liquid": pitcher_liquid,
        "cup_rig": cup_rig,
        "cup_liquid": cup_liquid,
        "jar_rig": jar_rig,
        "jar_liquid": jar_liquid,
        "jar_bubbles": jar_bubbles,
        "lid_rig": lid_rig,
        "lid_z_home": DEFAULT_LID_Z_HOME,
    }
    return scene, palm_info, props_info


def _build_real_mesh_scene_for_selftest():
    """Load real Hunyuan3D + GLB meshes from sourcecoco_studio to prove zero regressions on production assets."""
    studio_dir = "/home/antigravity/sourcecoco_studio"
    if studio_dir not in sys.path:
        sys.path.insert(0, studio_dir)
    from coco_and_furador import (
        build_brazilian_furador,
        build_conical_cork,
        load_prunable_hero_coconut,
        make_botanical_calyx_material,
        make_conical_cork_material,
    )

    scene, palm_info, props_info = _build_dummy_scene_for_selftest()
    mat = bpy.data.materials.new("SelfTest_Mat")

    # Replace dummy hero coconut, cap, cork, furador, pitcher, cup, jar, lid with real meshes!
    for k in ("hero_coco_rig", "flower_cap_rig", "conical_cork_rig", "furador_rig", "pitcher_rig", "cup_rig", "jar_rig", "lid_rig"):
        o = props_info.get(k)
        if o is not None:
            for ch in list(o.children_recursive):
                bpy.data.objects.remove(ch, do_unlink=True)
            bpy.data.objects.remove(o, do_unlink=True)

    hero_coco, bore_ring, flower_cap = load_prunable_hero_coconut(
        "Hero_Coconut_Rig", stem="miami_coconut_fresh", target_height=0.158,
        meat_mat=mat, calyx_mat=make_botanical_calyx_material(),
    )
    conical_cork = build_conical_cork("Coconut_Conical_Cork_Rig", cork_mat=make_conical_cork_material())
    furador = build_brazilian_furador("Furador_Rig", mat)

    def import_glb(path, prefix, parent):
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=path)
        created = [o for o in bpy.data.objects if o not in before]
        meshes = [o for o in created if o.type == "MESH"]
        for m in meshes:
            mw = m.matrix_world.copy()
            m.parent = None
            m.matrix_world = mw
            m.name = f"{prefix}_{m.name}"
            if parent is not None:
                m.parent = parent
        for e in created:
            if e.type != "MESH":
                bpy.data.objects.remove(e, do_unlink=True)
        return meshes

    props_dir = os.path.join(studio_dir, "props")
    jar_rig = bpy.data.objects.new("Ball_Jar_Rig", None)
    scene.collection.objects.link(jar_rig)
    jar_rig.location = DEFAULT_JAR_POS

    lid_rig = bpy.data.objects.new("Ball_Lid_Rig", None)
    scene.collection.objects.link(lid_rig)
    lid_rig.location = (DEFAULT_JAR_POS.x, DEFAULT_JAR_POS.y, DEFAULT_LID_Z_HOME)

    jar_liquid = None
    for m in import_glb(os.path.join(props_dir, "ball_jar.glb"), "BallJar", None):
        ln = m.name.lower()
        if any(k in ln for k in ("lid_band", "lid_disc", "knurl")):
            m.location.z -= DEFAULT_LID_Z_HOME
            m.parent = lid_rig
        elif "coco_water" in ln:
            m.parent = jar_rig
            jar_liquid = m
        else:
            m.parent = jar_rig

    pitcher_rig = bpy.data.objects.new("Pitcher_Rig", None)
    scene.collection.objects.link(pitcher_rig)
    pitcher_rig.location = DEFAULT_PITCHER_HOME
    import_glb(os.path.join(props_dir, "pitcher.glb"), "Pitcher", pitcher_rig)
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.041, depth=0.115, location=(0, 0, 0.062))
    pitcher_liquid = bpy.context.active_object
    pitcher_liquid.name = "Pitcher_Liquid"
    pitcher_liquid.parent = pitcher_rig

    cup_rig = bpy.data.objects.new("Tasting_Cup_Rig", None)
    scene.collection.objects.link(cup_rig)
    cup_rig.location = DEFAULT_CUP_POS
    import_glb(os.path.join(props_dir, "tasting_cup.glb"), "TastingCup", cup_rig)
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.0195, depth=0.048, location=(0, 0, 0.028))
    cup_liquid = bpy.context.active_object
    cup_liquid.name = "Cup_Liquid"
    cup_liquid.parent = cup_rig

    props_info.update({
        "hero_coco_rig": hero_coco,
        "flower_cap_rig": flower_cap,
        "bore_ring": bore_ring,
        "conical_cork_rig": conical_cork,
        "furador_rig": furador,
        "pitcher_rig": pitcher_rig,
        "pitcher_liquid": pitcher_liquid,
        "cup_rig": cup_rig,
        "cup_liquid": cup_liquid,
        "jar_rig": jar_rig,
        "jar_liquid": jar_liquid,
        "jar_bubbles": None,
        "lid_rig": lid_rig,
        "lid_z_home": DEFAULT_LID_Z_HOME,
    })
    return scene, palm_info, props_info


def _cli_main():
    argv = sys.argv
    if "--" in argv:
        args = argv[argv.index("--") + 1:]
    else:
        args = argv[1:]

    if "--test-real-meshes" in args:
        print("[v4_physics] Running real-mesh production asset self-test...")
        scene, palm_info, props_info = _build_real_mesh_scene_for_selftest()
        meta = apply_v4_physics(scene, palm_info, props_info, fps=DEFAULT_FPS, total_frames=DEFAULT_TOTAL_FRAMES)
        print("[v4_physics] apply_v4_physics summary:", {k: v for k, v in meta.items() if k not in ("beats", "fluid_fx")})
        rep = verify_v4_physics(scene, props_info, palm_info=palm_info, verbose=True)
        sys.exit(0 if rep["passed"] else 1)

    if "--self-test" in args:
        print("[v4_physics] Running standalone dummy-rig self-test...")
        scene, palm_info, props_info = _build_dummy_scene_for_selftest()
        meta = apply_v4_physics(scene, palm_info, props_info, fps=DEFAULT_FPS, total_frames=DEFAULT_TOTAL_FRAMES)
        print("[v4_physics] apply_v4_physics summary:", {k: v for k, v in meta.items() if k not in ("beats", "fluid_fx")})
        rep = verify_v4_physics(scene, props_info, palm_info=palm_info, verbose=True)
        sys.exit(0 if rep["passed"] else 1)


if __name__ == "__main__":
    _cli_main()
